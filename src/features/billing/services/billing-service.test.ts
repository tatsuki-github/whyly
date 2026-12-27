import { isSubscriptionCancelScheduled } from '@/features/billing/infrastructure/stripe-client';
import type Stripe from 'stripe';
import { describe, expect, it } from 'vitest';
import {
  type BillingStore,
  type BillingStripeGateway,
  type StripeSubscriptionSnapshot,
  handleStripeWebhookEvent,
  startCheckoutSession,
  startPortalSession,
} from './billing-service';

function createFakeStore() {
  const customers = new Map<string, string>();
  const learnerByCustomer = new Map<string, string>();
  const events = new Set<string>();
  const upserts: Array<{
    stripeSubscriptionId: string;
    learnerId: string;
    status: string;
    tosAcceptedAt?: string | null;
  }> = [];

  let failNextUpsert = false;

  const store: BillingStore = {
    async getStripeCustomerIdByLearnerId(learnerId) {
      return customers.get(learnerId) ?? null;
    },
    async getLearnerIdByStripeCustomerId(customerId) {
      return learnerByCustomer.get(customerId) ?? null;
    },
    async saveStripeCustomer(learnerId, customerId) {
      customers.set(learnerId, customerId);
      learnerByCustomer.set(customerId, learnerId);
    },
    async claimWebhookEvent(eventId) {
      if (events.has(eventId)) return false;
      events.add(eventId);
      return true;
    },
    async releaseWebhookEvent(eventId) {
      events.delete(eventId);
    },
    async upsertSubscriptionAndSyncPlanTier(params) {
      if (failNextUpsert) {
        failNextUpsert = false;
        throw new Error('simulated D1 outage');
      }
      upserts.push({
        stripeSubscriptionId: params.stripeSubscriptionId,
        learnerId: params.learnerId,
        status: params.status,
        tosAcceptedAt: params.tosAcceptedAt,
      });
      return params.status === 'active' || params.status === 'trialing' ? 'plus' : 'free';
    },
  };

  return {
    store,
    customers,
    events,
    upserts,
    failOnce: () => {
      failNextUpsert = true;
    },
  };
}

function createFakeGateway(snapshot: StripeSubscriptionSnapshot) {
  let createCustomerCalls = 0;
  let lastCheckoutArgs: Parameters<BillingStripeGateway['createCheckoutSession']>[0] | null = null;
  let retrieveCalls = 0;

  const gateway: BillingStripeGateway = {
    async createCustomer() {
      createCustomerCalls += 1;
      return 'cus_new_123';
    },
    async createCheckoutSession(params) {
      lastCheckoutArgs = params;
      return 'https://checkout.stripe.com/c/pay/cs_test_123';
    },
    async createPortalSession() {
      return 'https://billing.stripe.com/p/session/bps_test_123';
    },
    async retrieveSubscription() {
      retrieveCalls += 1;
      return snapshot;
    },
  };

  return {
    gateway,
    getCreateCustomerCalls: () => createCustomerCalls,
    getLastCheckoutArgs: () => lastCheckoutArgs,
    getRetrieveCalls: () => retrieveCalls,
  };
}

const ACTIVE_SNAPSHOT: StripeSubscriptionSnapshot = {
  id: 'sub_123',
  customerId: 'cus_123',
  priceId: 'price_plus_480',
  status: 'active',
  currentPeriodEnd: '2027-01-27T00:00:00.000Z',
  cancelAtPeriodEnd: false,
  metadataLearnerId: 'learner-1',
};

describe('billing service', () => {
  it('creates customer once and sanitizes returnPath for checkout', async () => {
    const fake = createFakeStore();
    const gw = createFakeGateway(ACTIVE_SNAPSHOT);

    const url = await startCheckoutSession({
      store: fake.store,
      gateway: gw.gateway,
      learnerId: 'learner-1',
      priceId: 'price_plus_480',
      appOrigin: 'https://whyly.dev',
      returnPath: 'https://evil.example/steal',
    });

    expect(url).toBe('https://checkout.stripe.com/c/pay/cs_test_123');
    expect(gw.getCreateCustomerCalls()).toBe(1);
    expect(gw.getLastCheckoutArgs()?.cancelUrl).toBe('https://whyly.dev/pricing');
    expect(gw.getLastCheckoutArgs()?.successUrl).toBe(
      'https://whyly.dev/pricing/success?session_id={CHECKOUT_SESSION_ID}',
    );
  });

  it('rejects portal request with 404 when learner has no Stripe customer', async () => {
    const fake = createFakeStore();
    const gw = createFakeGateway(ACTIVE_SNAPSHOT);

    await expect(
      startPortalSession({
        store: fake.store,
        gateway: gw.gateway,
        learnerId: 'unknown-learner',
        appOrigin: 'https://whyly.dev',
      }),
    ).rejects.toMatchObject({ status: 404, code: 'NOT_FOUND' });
  });

  it('processes checkout.session.completed idempotently and records ToS acceptance', async () => {
    const fake = createFakeStore();
    await fake.store.saveStripeCustomer('learner-1', 'cus_123');
    const gw = createFakeGateway(ACTIVE_SNAPSHOT);

    const event = {
      id: 'evt_checkout_1',
      type: 'checkout.session.completed',
      data: {
        object: {
          subscription: 'sub_123',
          client_reference_id: 'learner-1',
          consent: { terms_of_service: 'accepted' },
          metadata: { learner_id: 'learner-1' },
        },
      },
    } as unknown as Stripe.Event;

    const first = await handleStripeWebhookEvent({
      store: fake.store,
      gateway: gw.gateway,
      event,
      requestId: 'req-1',
    });
    const second = await handleStripeWebhookEvent({
      store: fake.store,
      gateway: gw.gateway,
      event,
      requestId: 'req-2',
    });

    expect(first).toEqual({
      handled: true,
      duplicate: false,
      eventType: 'checkout.session.completed',
    });
    expect(second).toEqual({
      handled: false,
      duplicate: true,
      eventType: 'checkout.session.completed',
    });
    expect(gw.getRetrieveCalls()).toBe(1);
    expect(fake.upserts).toHaveLength(1);
    expect(fake.upserts[0]?.tosAcceptedAt).toBeTruthy();
  });

  it('retrieves latest subscription state to defeat out-of-order events', async () => {
    const fake = createFakeStore();
    await fake.store.saveStripeCustomer('learner-1', 'cus_123');
    const gw = createFakeGateway({
      ...ACTIVE_SNAPSHOT,
      status: 'canceled',
    });

    const staleActiveEvent = {
      id: 'evt_sub_old',
      type: 'customer.subscription.updated',
      data: {
        object: {
          id: 'sub_123',
          customer: 'cus_123',
          status: 'active',
        },
      },
    } as unknown as Stripe.Event;

    await handleStripeWebhookEvent({
      store: fake.store,
      gateway: gw.gateway,
      event: staleActiveEvent,
      requestId: 'req-3',
    });

    expect(fake.upserts[0]?.status).toBe('canceled');
  });

  it('releases claimed event id on DB failure so Stripe retries can succeed', async () => {
    const fake = createFakeStore();
    await fake.store.saveStripeCustomer('learner-1', 'cus_123');
    fake.failOnce();
    const gw = createFakeGateway(ACTIVE_SNAPSHOT);

    const event = {
      id: 'evt_retry_1',
      type: 'customer.subscription.created',
      data: { object: { id: 'sub_123', customer: 'cus_123', status: 'active' } },
    } as unknown as Stripe.Event;

    await expect(
      handleStripeWebhookEvent({
        store: fake.store,
        gateway: gw.gateway,
        event,
        requestId: 'req-4',
      }),
    ).rejects.toThrow('simulated D1 outage');
    expect(fake.events.has('evt_retry_1')).toBe(false);

    const retry = await handleStripeWebhookEvent({
      store: fake.store,
      gateway: gw.gateway,
      event,
      requestId: 'req-5',
    });
    expect(retry.duplicate).toBe(false);
    expect(fake.upserts).toHaveLength(1);
  });

  it('detects scheduled cancellation under both legacy cancel_at_period_end and flexible billing cancel_at', () => {
    expect(
      isSubscriptionCancelScheduled({
        status: 'active',
        cancel_at_period_end: false,
        cancel_at: 1801017831,
      }),
    ).toBe(true);
    expect(
      isSubscriptionCancelScheduled({
        status: 'trialing',
        cancel_at_period_end: false,
        cancel_at: 1801017831,
      }),
    ).toBe(true);
    expect(
      isSubscriptionCancelScheduled({
        status: 'active',
        cancel_at_period_end: true,
        cancel_at: null,
      }),
    ).toBe(true);
    expect(
      isSubscriptionCancelScheduled({
        status: 'active',
        cancel_at_period_end: false,
        cancel_at: null,
      }),
    ).toBe(false);
  });
});
