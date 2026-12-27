import { env } from 'cloudflare:workers';
import {
  createStripeClient,
  verifyStripeWebhookEvent,
} from '@/features/billing/infrastructure/stripe-client';
import {
  createD1BillingStore,
  createStripeGateway,
  handleStripeWebhookEvent,
} from '@/features/billing/services/billing-service';
import { getOptionalSecrets } from '@/shared/config/runtime-env';
import { createDb } from '@/shared/db/client';
import { AppError, createRequestId, toProblemResponse } from '@/shared/errors/app-error';

export const dynamic = 'force-dynamic';

export async function POST(request: Request): Promise<Response> {
  const requestId = createRequestId();
  try {
    const secrets = getOptionalSecrets();
    if (!secrets.STRIPE_SECRET_KEY || !secrets.STRIPE_WEBHOOK_SECRET) {
      throw new AppError({
        code: 'EXTERNAL_ERROR',
        status: 503,
        title: 'Webhook is not configured',
        detail: 'Stripe webhook secrets are not configured on this environment.',
      });
    }

    const signature = request.headers.get('stripe-signature');
    if (!signature) {
      throw new AppError({
        code: 'VALIDATION_ERROR',
        status: 400,
        title: 'Missing stripe-signature header',
        detail: 'Stripe signature header is required.',
      });
    }

    const rawBody = await request.text();
    const stripe = createStripeClient(secrets.STRIPE_SECRET_KEY);

    let event: Awaited<ReturnType<typeof verifyStripeWebhookEvent>>;
    try {
      event = await verifyStripeWebhookEvent({
        rawBody,
        signature,
        webhookSecret: secrets.STRIPE_WEBHOOK_SECRET,
        stripe,
      });
    } catch {
      throw new AppError({
        code: 'VALIDATION_ERROR',
        status: 400,
        title: 'Invalid webhook signature',
        detail: 'Signature verification failed.',
      });
    }

    const db = createDb(env.DB);
    const result = await handleStripeWebhookEvent({
      store: createD1BillingStore(env.DB, db),
      gateway: createStripeGateway(stripe),
      event,
      requestId,
    });

    return Response.json(
      { received: true, ...result },
      { headers: { 'x-request-id': requestId, 'cache-control': 'no-store' } },
    );
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
