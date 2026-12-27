import { env } from 'cloudflare:workers';
import { getDailyLimitForPlan } from '@/features/billing/domain/entitlements';
import { createStripeClient } from '@/features/billing/infrastructure/stripe-client';
import { getLearnerPlanTier } from '@/features/billing/repositories/billing-repository';
import {
  createD1BillingStore,
  createStripeGateway,
  startCheckoutSession,
} from '@/features/billing/services/billing-service';
import { attachGuestCookie, resolveGuestLearner } from '@/shared/auth/resolve-learner';
import { requireStripeConfig } from '@/shared/config/runtime-env';
import { createDb } from '@/shared/db/client';
import { AppError, createRequestId, toProblemResponse } from '@/shared/errors/app-error';
import { enforceDailyRateLimit } from '@/shared/security/rate-limit';
import { z } from 'zod';

const CheckoutRequestSchema = z
  .object({
    returnPath: z.string().max(200).optional(),
  })
  .optional();

export async function POST(request: Request): Promise<Response> {
  const requestId = createRequestId();
  try {
    const config = requireStripeConfig(request.url);
    const body = await request.json().catch(() => ({}));
    const parsed = CheckoutRequestSchema.safeParse(body);
    if (!parsed.success) {
      throw new AppError({
        code: 'VALIDATION_ERROR',
        status: 400,
        title: '入力形式を確認してください',
        detail: 'もう一度ボタンからお試しください。',
      });
    }

    const db = createDb(env.DB);
    const learner = await resolveGuestLearner(request, db);
    const planTier = await getLearnerPlanTier(db, learner.learnerId);

    await enforceDailyRateLimit({
      d1: env.DB,
      scope: 'billing_checkout',
      identifier: learner.learnerId,
      maxPerDay: getDailyLimitForPlan('billing_checkout', planTier),
      planTier,
    });

    const stripe = createStripeClient(config.secretKey);
    const url = await startCheckoutSession({
      store: createD1BillingStore(env.DB, db),
      gateway: createStripeGateway(stripe),
      learnerId: learner.learnerId,
      priceId: config.priceId,
      appOrigin: config.appOrigin,
      returnPath: parsed.data?.returnPath,
    });

    const response = Response.json(
      { url },
      { headers: { 'x-request-id': requestId, 'cache-control': 'private, no-store' } },
    );
    return attachGuestCookie(response, learner.setCookieHeader);
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
