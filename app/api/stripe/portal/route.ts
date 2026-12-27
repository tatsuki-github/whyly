import { env } from 'cloudflare:workers';
import { createStripeClient } from '@/features/billing/infrastructure/stripe-client';
import {
  createD1BillingStore,
  createStripeGateway,
  startPortalSession,
} from '@/features/billing/services/billing-service';
import { findGuestLearnerIdReadOnly } from '@/shared/auth/resolve-learner';
import { requireStripeConfig } from '@/shared/config/runtime-env';
import { createDb } from '@/shared/db/client';
import { AppError, createRequestId, toProblemResponse } from '@/shared/errors/app-error';
import { z } from 'zod';

const PortalRequestSchema = z
  .object({
    returnPath: z.string().max(200).optional(),
  })
  .optional();

export async function POST(request: Request): Promise<Response> {
  const requestId = createRequestId();
  try {
    const config = requireStripeConfig(request.url, { requireCheckoutEnabled: false });
    const body = await request.json().catch(() => ({}));
    const parsed = PortalRequestSchema.safeParse(body);

    const db = createDb(env.DB);
    const learnerId = await findGuestLearnerIdReadOnly(request.headers.get('cookie'), db);
    if (!learnerId) {
      throw new AppError({
        code: 'NOT_FOUND',
        status: 404,
        title: '契約情報が見つかりません',
        detail:
          'この端末には Whyly Plus の契約情報が見つかりませんでした。別端末で申し込まれた場合は「端末間ひきつぎコード」で記録を引き継いでからご確認ください。',
      });
    }

    const stripe = createStripeClient(config.secretKey);
    const url = await startPortalSession({
      store: createD1BillingStore(env.DB, db),
      gateway: createStripeGateway(stripe),
      learnerId,
      appOrigin: config.appOrigin,
      returnPath: parsed.success ? parsed.data?.returnPath : undefined,
    });

    return Response.json(
      { url },
      { headers: { 'x-request-id': requestId, 'cache-control': 'private, no-store' } },
    );
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
