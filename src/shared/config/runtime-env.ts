import { env } from 'cloudflare:workers';
import { isBillingCheckoutFlagEnabled } from '@/features/billing/domain/plans';
import { AppError } from '@/shared/errors/app-error';

interface OptionalSecrets {
  readonly SESSION_SECRET?: string;
  readonly GEMINI_API_KEY?: string;
  readonly GOOGLE_GENERATIVE_AI_API_KEY?: string;
  readonly OPENAI_API_KEY?: string;
  readonly STRIPE_SECRET_KEY?: string;
  readonly STRIPE_WEBHOOK_SECRET?: string;
  readonly STRIPE_PRICE_ID?: string;
  readonly BILLING_CHECKOUT_ENABLED?: string;
  readonly APP_ORIGIN?: string;
}

export interface StripeRuntimeConfig {
  readonly secretKey: string;
  readonly webhookSecret: string;
  readonly priceId: string;
  readonly appOrigin: string;
}

export function getOptionalSecrets(): OptionalSecrets {
  const raw = env as unknown as Record<string, unknown>;
  const readStr = (key: string): string | undefined => {
    const v = raw[key];
    return typeof v === 'string' && v.trim().length > 0 ? v.trim() : undefined;
  };
  return {
    SESSION_SECRET: readStr('SESSION_SECRET'),
    GEMINI_API_KEY: readStr('GEMINI_API_KEY'),
    GOOGLE_GENERATIVE_AI_API_KEY: readStr('GOOGLE_GENERATIVE_AI_API_KEY'),
    OPENAI_API_KEY: readStr('OPENAI_API_KEY'),
    STRIPE_SECRET_KEY: readStr('STRIPE_SECRET_KEY'),
    STRIPE_WEBHOOK_SECRET: readStr('STRIPE_WEBHOOK_SECRET'),
    STRIPE_PRICE_ID: readStr('STRIPE_PRICE_ID'),
    BILLING_CHECKOUT_ENABLED: readStr('BILLING_CHECKOUT_ENABLED'),
    APP_ORIGIN: readStr('APP_ORIGIN'),
  };
}

/**
 * Explicit opt-in flag (`BILLING_CHECKOUT_ENABLED === "true"`) keeps Stripe test keys
 * inactive on public /pricing until live review approval and live key swap.
 */
export function isStripeBillingConfigured(): boolean {
  const secrets = getOptionalSecrets();
  return (
    isBillingCheckoutFlagEnabled(secrets.BILLING_CHECKOUT_ENABLED) &&
    Boolean(secrets.STRIPE_SECRET_KEY && secrets.STRIPE_WEBHOOK_SECRET && secrets.STRIPE_PRICE_ID)
  );
}

export function resolveAllowedAppOrigin(requestUrl: string): string {
  const configured = getOptionalSecrets().APP_ORIGIN;
  if (configured) return configured.replace(/\/+$/, '');
  const parsed = new URL(requestUrl);
  if (parsed.hostname === '127.0.0.1' || parsed.hostname === 'localhost') {
    return parsed.origin;
  }
  return 'https://whyly.dev';
}

export function requireStripeConfig(
  requestUrl: string,
  options?: { readonly requireCheckoutEnabled?: boolean },
): StripeRuntimeConfig {
  const secrets = getOptionalSecrets();
  const requireCheckout = options?.requireCheckoutEnabled ?? true;
  if (
    (requireCheckout && !isBillingCheckoutFlagEnabled(secrets.BILLING_CHECKOUT_ENABLED)) ||
    !secrets.STRIPE_SECRET_KEY ||
    !secrets.STRIPE_WEBHOOK_SECRET ||
    !secrets.STRIPE_PRICE_ID
  ) {
    throw new AppError({
      code: 'EXTERNAL_ERROR',
      status: 503,
      title: '決済機能は現在準備中です',
      detail:
        'まもなくご利用いただけるよう設定を進めています。無料プランはそのままお使いいただけます。',
    });
  }
  return {
    secretKey: secrets.STRIPE_SECRET_KEY,
    webhookSecret: secrets.STRIPE_WEBHOOK_SECRET,
    priceId: secrets.STRIPE_PRICE_ID,
    appOrigin: resolveAllowedAppOrigin(requestUrl),
  };
}

export function requireSessionSecret(): string {
  const secret = getOptionalSecrets().SESSION_SECRET;
  if (!secret || secret.length < 24) {
    throw new AppError({
      code: 'INTERNAL_ERROR',
      status: 500,
      title: 'サーバー設定が不足しています',
      detail: 'SESSION_SECRET が未設定です。管理者に確認してください。',
    });
  }
  return secret;
}

export function getActiveLlmProviderName(): 'gemini' | 'openai' | 'workers-ai' {
  const secrets = getOptionalSecrets();
  if (secrets.GEMINI_API_KEY || secrets.GOOGLE_GENERATIVE_AI_API_KEY) return 'gemini';
  if (secrets.OPENAI_API_KEY) return 'openai';
  return 'workers-ai';
}
