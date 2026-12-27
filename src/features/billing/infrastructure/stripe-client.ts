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
