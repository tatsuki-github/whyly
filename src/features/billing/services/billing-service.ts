import {
  CHECKOUT_TOS_MESSAGE,
  type PlanTier,
  type SubscriptionStatus,
  normalizeStripeSubscriptionStatus,
  sanitizeReturnPath,
} from '@/features/billing/domain/plans';
import {
  extractSubscriptionPeriodEndIso,
  isSubscriptionCancelScheduled,
} from '@/features/billing/infrastructure/stripe-client';
import {
  claimStripeWebhookEvent,
  getLearnerIdByStripeCustomerId,
  getStripeCustomerIdByLearnerId,
  releaseStripeWebhookEvent,
  saveStripeCustomer,
  upsertSubscriptionAndSyncPlanTier,
} from '@/features/billing/repositories/billing-repository';
import type { WhylyDb } from '@/shared/db/client';
import { AppError } from '@/shared/errors/app-error';
import { logInfo, logWarn } from '@/shared/logging/logger';
import type Stripe from 'stripe';

export interface StripeSubscriptionSnapshot {
  readonly id: string;
  readonly customerId: string;
  readonly priceId: string;
  readonly status: Exclude<SubscriptionStatus, 'none'>;
  readonly currentPeriodEnd: string | null;
  readonly cancelAtPeriodEnd: boolean;
  readonly metadataLearnerId: string | null;
}

export interface BillingStripeGateway {
  createCustomer(learnerId: string): Promise<string>;
  createCheckoutSession(params: {
    readonly customerId: string;
    readonly learnerId: string;
    readonly priceId: string;
    readonly successUrl: string;
    readonly cancelUrl: string;
  }): Promise<string | null>;
  createPortalSession(params: {
    readonly customerId: string;
    readonly returnUrl: string;
  }): Promise<string>;
  retrieveSubscription(subscriptionId: string): Promise<StripeSubscriptionSnapshot>;
}

export interface BillingStore {
  getStripeCustomerIdByLearnerId(learnerId: string): Promise<string | null>;
  getLearnerIdByStripeCustomerId(stripeCustomerId: string): Promise<string | null>;
  saveStripeCustomer(learnerId: string, stripeCustomerId: string): Promise<void>;
  claimWebhookEvent(eventId: string, eventType: string): Promise<boolean>;
  releaseWebhookEvent(eventId: string): Promise<void>;
  upsertSubscriptionAndSyncPlanTier(params: {
    readonly stripeSubscriptionId: string;
    readonly learnerId: string;
    readonly stripeCustomerId: string;
    readonly priceId: string;
    readonly status: Exclude<SubscriptionStatus, 'none'>;
    readonly currentPeriodEnd: string | null;
    readonly cancelAtPeriodEnd: boolean;
    readonly tosAcceptedAt?: string | null;
  }): Promise<PlanTier>;
}

function toSnapshot(sub: Stripe.Subscription): StripeSubscriptionSnapshot {
  const customerId = typeof sub.customer === 'string' ? sub.customer : sub.customer.id;
  const priceId = sub.items.data[0]?.price?.id ?? '';
  const metadataLearnerId =
    typeof sub.metadata?.learner_id === 'string' && sub.metadata.learner_id.trim().length > 0
      ? sub.metadata.learner_id.trim()
      : null;

  return {
    id: sub.id,
    customerId,
    priceId,
    status: normalizeStripeSubscriptionStatus(sub.status),
    currentPeriodEnd: extractSubscriptionPeriodEndIso(sub),
    cancelAtPeriodEnd: isSubscriptionCancelScheduled(sub),
    metadataLearnerId,
  };
}

export function createStripeGateway(stripe: Stripe): BillingStripeGateway {
  return {
    async createCustomer(learnerId: string): Promise<string> {
      const customer = await stripe.customers.create(
        {
          metadata: { source: 'whyly', learner_id: learnerId },
        },
        { idempotencyKey: `whyly-customer-${learnerId}` },
      );
      return customer.id;
    },
    async createCheckoutSession(params): Promise<string | null> {
      const session = await stripe.checkout.sessions.create({
        customer: params.customerId,
        client_reference_id: params.learnerId,
        mode: 'subscription',
        managed_payments: { enabled: false },
        line_items: [{ price: params.priceId, quantity: 1 }],
        success_url: params.successUrl,
        cancel_url: params.cancelUrl,
        locale: 'ja',
        allow_promotion_codes: false,
        billing_address_collection: 'auto',
        consent_collection: {
          terms_of_service: 'required',
        },
        custom_text: {
          submit: {
            message:
              '月額¥480（税込・毎月自動更新）／決済後すぐ利用可／次回更新日時の前までに /pricing から解約可／日割り返金なし',
          },
          terms_of_service_acceptance: {
            message: CHECKOUT_TOS_MESSAGE,
          },
        },
        metadata: {
          source: 'whyly',
          learner_id: params.learnerId,
        },
        subscription_data: {
          metadata: {
            source: 'whyly',
            learner_id: params.learnerId,
          },
        },
      });
      return session.url;
    },
    async createPortalSession(params): Promise<string> {
      const portal = await stripe.billingPortal.sessions.create({
        customer: params.customerId,
        return_url: params.returnUrl,
      });
      return portal.url;
    },
    async retrieveSubscription(subscriptionId: string): Promise<StripeSubscriptionSnapshot> {
      const sub = await stripe.subscriptions.retrieve(subscriptionId);
      return toSnapshot(sub);
    },
  };
}

export function createD1BillingStore(d1: D1Database, db: WhylyDb): BillingStore {
  return {
    getStripeCustomerIdByLearnerId: (learnerId) => getStripeCustomerIdByLearnerId(db, learnerId),
    getLearnerIdByStripeCustomerId: (customerId) => getLearnerIdByStripeCustomerId(db, customerId),
    saveStripeCustomer: (learnerId, customerId) => saveStripeCustomer(db, learnerId, customerId),
    claimWebhookEvent: (eventId, eventType) => claimStripeWebhookEvent(d1, eventId, eventType),
    releaseWebhookEvent: (eventId) => releaseStripeWebhookEvent(d1, eventId),
    upsertSubscriptionAndSyncPlanTier: (params) => upsertSubscriptionAndSyncPlanTier(db, params),
  };
}

export async function startCheckoutSession(params: {
  readonly store: BillingStore;
  readonly gateway: BillingStripeGateway;
  readonly learnerId: string;
  readonly priceId: string;
  readonly appOrigin: string;
  readonly returnPath?: unknown;
}): Promise<string> {
  let customerId = await params.store.getStripeCustomerIdByLearnerId(params.learnerId);
  if (!customerId) {
    customerId = await params.gateway.createCustomer(params.learnerId);
    await params.store.saveStripeCustomer(params.learnerId, customerId);
  }

  const safeReturnPath = sanitizeReturnPath(params.returnPath, '/pricing');
  const checkoutUrl = await params.gateway.createCheckoutSession({
    customerId,
    learnerId: params.learnerId,
    priceId: params.priceId,
    successUrl: `${params.appOrigin}/pricing/success?session_id={CHECKOUT_SESSION_ID}`,
    cancelUrl: `${params.appOrigin}${safeReturnPath}`,
  });

  if (!checkoutUrl) {
    throw new AppError({
      code: 'EXTERNAL_ERROR',
      status: 502,
      title: '決済画面の準備に失敗しました',
      detail: '時間をおいてもう一度お試しください。',
    });
  }
  return checkoutUrl;
}

export async function startPortalSession(params: {
  readonly store: BillingStore;
  readonly gateway: BillingStripeGateway;
  readonly learnerId: string;
  readonly appOrigin: string;
  readonly returnPath?: unknown;
}): Promise<string> {
  const customerId = await params.store.getStripeCustomerIdByLearnerId(params.learnerId);
  if (!customerId) {
    throw new AppError({
      code: 'NOT_FOUND',
      status: 404,
      title: '契約情報が見つかりません',
      detail:
        'この端末には Whyly Plus の契約情報が見つかりませんでした。別端末で申し込まれた場合は「端末間ひきつぎコード」で記録を引き継いでからご確認ください。',
    });
  }

  const safeReturnPath = sanitizeReturnPath(params.returnPath, '/pricing');
  return params.gateway.createPortalSession({
    customerId,
    returnUrl: `${params.appOrigin}${safeReturnPath}`,
  });
}

function extractSubscriptionIdFromInvoice(invoice: Stripe.Invoice): string | null {
  const ref = invoice.parent?.subscription_details?.subscription;
  if (typeof ref === 'string' && ref.length > 0) return ref;
  if (ref && typeof ref === 'object' && 'id' in ref && typeof ref.id === 'string') {
    return ref.id;
  }
  return null;
}

async function resolveLearnerForSubscription(params: {
  readonly store: BillingStore;
  readonly snapshot: StripeSubscriptionSnapshot;
  readonly fallbackLearnerId?: string | null;
}): Promise<string | null> {
  const fromCustomer = await params.store.getLearnerIdByStripeCustomerId(
    params.snapshot.customerId,
  );
  if (fromCustomer) return fromCustomer;
  if (params.snapshot.metadataLearnerId) return params.snapshot.metadataLearnerId;
  return params.fallbackLearnerId ?? null;
}

export interface WebhookProcessResult {
  readonly handled: boolean;
  readonly duplicate: boolean;
  readonly eventType: string;
}

export async function handleStripeWebhookEvent(params: {
  readonly store: BillingStore;
  readonly gateway: BillingStripeGateway;
  readonly event: Stripe.Event;
  readonly requestId: string;
}): Promise<WebhookProcessResult> {
  const { event, store, gateway, requestId } = params;

  const claimed = await store.claimWebhookEvent(event.id, event.type);
  if (!claimed) {
    return { handled: false, duplicate: true, eventType: event.type };
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        const subId =
          typeof session.subscription === 'string'
            ? session.subscription
            : (session.subscription?.id ?? null);
        if (!subId) {
          return { handled: true, duplicate: false, eventType: event.type };
        }
        const snapshot = await gateway.retrieveSubscription(subId);
        const fallbackLearnerId =
          session.client_reference_id ??
          (typeof session.metadata?.learner_id === 'string' ? session.metadata.learner_id : null);
        const learnerId = await resolveLearnerForSubscription({
          store,
          snapshot,
          fallbackLearnerId,
        });
        if (!learnerId) {
          logWarn({
            event: 'stripe_webhook_orphan_customer',
            requestId,
            detail: event.type,
          });
          return { handled: true, duplicate: false, eventType: event.type };
        }
        const tosAcceptedAt =
          session.consent?.terms_of_service === 'accepted' ? new Date().toISOString() : null;
        await store.upsertSubscriptionAndSyncPlanTier({
          stripeSubscriptionId: snapshot.id,
          learnerId,
          stripeCustomerId: snapshot.customerId,
          priceId: snapshot.priceId,
          status: snapshot.status,
          currentPeriodEnd: snapshot.currentPeriodEnd,
          cancelAtPeriodEnd: snapshot.cancelAtPeriodEnd,
          tosAcceptedAt,
        });
        logInfo({
          event: 'stripe_checkout_synced',
          requestId,
          learnerId,
          detail: snapshot.status,
        });
        return { handled: true, duplicate: false, eventType: event.type };
      }

      case 'customer.subscription.created':
      case 'customer.subscription.updated':
      case 'customer.subscription.deleted': {
        const sub = event.data.object as Stripe.Subscription;
        // Always retrieve latest state from Stripe to protect against out-of-order delivery
        const snapshot = await gateway.retrieveSubscription(sub.id);
        const learnerId = await resolveLearnerForSubscription({ store, snapshot });
        if (!learnerId) {
          logWarn({
            event: 'stripe_webhook_orphan_customer',
            requestId,
            detail: event.type,
          });
          return { handled: true, duplicate: false, eventType: event.type };
        }
        await store.upsertSubscriptionAndSyncPlanTier({
          stripeSubscriptionId: snapshot.id,
          learnerId,
          stripeCustomerId: snapshot.customerId,
          priceId: snapshot.priceId,
          status: snapshot.status,
          currentPeriodEnd: snapshot.currentPeriodEnd,
          cancelAtPeriodEnd: snapshot.cancelAtPeriodEnd,
        });
        logInfo({
          event: 'stripe_subscription_synced',
          requestId,
          learnerId,
          detail: `${event.type}:${snapshot.status}`,
        });
        return { handled: true, duplicate: false, eventType: event.type };
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice;
        const subId = extractSubscriptionIdFromInvoice(invoice);
        if (!subId) {
          return { handled: true, duplicate: false, eventType: event.type };
        }
        const snapshot = await gateway.retrieveSubscription(subId);
        const learnerId = await resolveLearnerForSubscription({ store, snapshot });
        if (learnerId) {
          await store.upsertSubscriptionAndSyncPlanTier({
            stripeSubscriptionId: snapshot.id,
            learnerId,
            stripeCustomerId: snapshot.customerId,
            priceId: snapshot.priceId,
            status: snapshot.status,
            currentPeriodEnd: snapshot.currentPeriodEnd,
            cancelAtPeriodEnd: snapshot.cancelAtPeriodEnd,
          });
          logWarn({
            event: 'stripe_invoice_payment_failed',
            requestId,
            learnerId,
            detail: snapshot.status,
          });
        }
        return { handled: true, duplicate: false, eventType: event.type };
      }

      default:
        return { handled: false, duplicate: false, eventType: event.type };
    }
  } catch (err) {
    // Allow Stripe retries to recover if a transient DB/network failure happened
    await store.releaseWebhookEvent(event.id);
    throw err;
  }
}
