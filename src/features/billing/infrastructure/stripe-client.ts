import Stripe from 'stripe';

export const WHYLY_STRIPE_API_VERSION = '2026-12-16.endive' as const;

/**
 * Cloudflare Workers-compatible Stripe SDK client.
 * Explicitly uses fetch HTTP client (no Node https/net dependency).
 */
export function createStripeClient(secretKey: string): Stripe {
  return new Stripe(secretKey, {
    apiVersion: WHYLY_STRIPE_API_VERSION,
    httpClient: Stripe.createFetchHttpClient(),
    maxNetworkRetries: 1,
    timeout: 15_000,
  });
}

/**
 * Cloudflare Workers-compatible async webhook signature verification using WebCrypto.
 * Never use synchronous `constructEvent()` on Workers.
 */
export async function verifyStripeWebhookEvent(params: {
  readonly rawBody: string;
  readonly signature: string;
  readonly webhookSecret: string;
  readonly stripe: Stripe;
}): Promise<Stripe.Event> {
  const cryptoProvider = Stripe.createSubtleCryptoProvider();
  return params.stripe.webhooks.constructEventAsync(
    params.rawBody,
    params.signature,
    params.webhookSecret,
    undefined,
    cryptoProvider,
  );
}

/**
 * In Stripe API 2025-06-30+ / 2026-12-16.endive, `current_period_end` lives on SubscriptionItem.
 */
export function extractSubscriptionPeriodEndIso(subscription: {
  readonly items?: { readonly data?: ReadonlyArray<{ readonly current_period_end?: number }> };
}): string | null {
  const firstPeriodEnd = subscription.items?.data?.[0]?.current_period_end;
  if (typeof firstPeriodEnd !== 'number' || !Number.isFinite(firstPeriodEnd)) {
    return null;
  }
  return new Date(firstPeriodEnd * 1000).toISOString();
}

/**
 * Flexible Billing (`billing_mode.type = "flexible"`) sets `cancel_at` while keeping
 * `cancel_at_period_end` as `false` when canceled via Customer Portal.
 */
export function isSubscriptionCancelScheduled(subscription: {
  readonly status: string;
  readonly cancel_at_period_end?: boolean;
  readonly cancel_at?: number | null;
}): boolean {
  if (subscription.cancel_at_period_end) return true;
  if (subscription.status === 'active' || subscription.status === 'trialing') {
    return typeof subscription.cancel_at === 'number' && Number.isFinite(subscription.cancel_at);
  }
  return false;
}
