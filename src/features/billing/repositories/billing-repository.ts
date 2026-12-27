import {
  type PlanTier,
  type SubscriptionStatus,
  mapStripeStatusToPlanTier,
  normalizeStripeSubscriptionStatus,
} from '@/features/billing/domain/plans';
import type { WhylyDb } from '@/shared/db/client';
import { learners, stripeCustomers, stripeSubscriptions } from '@/shared/db/schema';
import { desc, eq } from 'drizzle-orm';

export interface StoredSubscriptionSummary {
  readonly planTier: PlanTier;
  readonly status: SubscriptionStatus;
  readonly currentPeriodEnd: string | null;
  readonly cancelAtPeriodEnd: boolean;
}

export async function getLearnerPlanTier(db: WhylyDb, learnerId: string): Promise<PlanTier> {
  const row = await db
    .select({ planTier: learners.planTier })
    .from(learners)
    .where(eq(learners.id, learnerId))
    .get();
  return row?.planTier === 'plus' ? 'plus' : 'free';
}

export async function getStripeCustomerIdByLearnerId(
  db: WhylyDb,
  learnerId: string,
): Promise<string | null> {
  const row = await db
    .select({ stripeCustomerId: stripeCustomers.stripeCustomerId })
    .from(stripeCustomers)
    .where(eq(stripeCustomers.learnerId, learnerId))
    .get();
  return row?.stripeCustomerId ?? null;
}

export async function getLearnerIdByStripeCustomerId(
  db: WhylyDb,
  stripeCustomerId: string,
): Promise<string | null> {
  const row = await db
    .select({ learnerId: stripeCustomers.learnerId })
    .from(stripeCustomers)
    .where(eq(stripeCustomers.stripeCustomerId, stripeCustomerId))
    .get();
  return row?.learnerId ?? null;
}

export async function saveStripeCustomer(
  db: WhylyDb,
  learnerId: string,
  stripeCustomerId: string,
): Promise<void> {
  await db
    .insert(stripeCustomers)
    .values({
      learnerId,
      stripeCustomerId,
      createdAt: new Date().toISOString(),
    })
    .onConflictDoNothing({ target: stripeCustomers.learnerId });
}

export async function getStoredSubscriptionSummary(
  db: WhylyDb,
  learnerId: string,
): Promise<StoredSubscriptionSummary> {
  const [learnerRow, subRow] = await Promise.all([
    db
      .select({ planTier: learners.planTier })
      .from(learners)
      .where(eq(learners.id, learnerId))
      .get(),
    db
      .select({
        status: stripeSubscriptions.status,
        currentPeriodEnd: stripeSubscriptions.currentPeriodEnd,
        cancelAtPeriodEnd: stripeSubscriptions.cancelAtPeriodEnd,
      })
      .from(stripeSubscriptions)
      .where(eq(stripeSubscriptions.learnerId, learnerId))
      .orderBy(desc(stripeSubscriptions.updatedAt))
      .limit(1)
      .get(),
  ]);

  if (!subRow) {
    return {
      planTier: learnerRow?.planTier === 'plus' ? 'plus' : 'free',
      status: 'none',
      currentPeriodEnd: null,
      cancelAtPeriodEnd: false,
    };
  }

  return {
    planTier: learnerRow?.planTier === 'plus' ? 'plus' : 'free',
    status: normalizeStripeSubscriptionStatus(subRow.status),
    currentPeriodEnd: subRow.currentPeriodEnd,
    cancelAtPeriodEnd: subRow.cancelAtPeriodEnd === 1,
  };
}

/**
 * Atomic idempotency claim using SQLite INSERT OR IGNORE.
 * Returns true if this worker is the first to process eventId.
 */
export async function claimStripeWebhookEvent(
  d1: D1Database,
  eventId: string,
  eventType: string,
): Promise<boolean> {
  const res = await d1
    .prepare(
      `INSERT OR IGNORE INTO stripe_webhook_events (event_id, event_type, processed_at)
       VALUES (?1, ?2, ?3)`,
    )
    .bind(eventId, eventType, new Date().toISOString())
    .run();
  return (res.meta?.changes ?? 0) === 1;
}

/**
 * Releases a claimed event id on unexpected DB error so Stripe retries can recover.
 */
export async function releaseStripeWebhookEvent(d1: D1Database, eventId: string): Promise<void> {
  await d1.prepare('DELETE FROM stripe_webhook_events WHERE event_id = ?1').bind(eventId).run();
}

export async function upsertSubscriptionAndSyncPlanTier(
  db: WhylyDb,
  params: {
    readonly stripeSubscriptionId: string;
    readonly learnerId: string;
    readonly stripeCustomerId: string;
    readonly priceId: string;
    readonly status: Exclude<SubscriptionStatus, 'none'>;
    readonly currentPeriodEnd: string | null;
    readonly cancelAtPeriodEnd: boolean;
    readonly tosAcceptedAt?: string | null;
  },
): Promise<PlanTier> {
  const nowIso = new Date().toISOString();
  const planTier = mapStripeStatusToPlanTier(params.status);

  await saveStripeCustomer(db, params.learnerId, params.stripeCustomerId);

  const existing = await db
    .select({ tosAcceptedAt: stripeSubscriptions.tosAcceptedAt })
    .from(stripeSubscriptions)
    .where(eq(stripeSubscriptions.stripeSubscriptionId, params.stripeSubscriptionId))
    .get();

  const tosAcceptedAt = params.tosAcceptedAt ?? existing?.tosAcceptedAt ?? null;

  await db
    .insert(stripeSubscriptions)
    .values({
      stripeSubscriptionId: params.stripeSubscriptionId,
      learnerId: params.learnerId,
      stripeCustomerId: params.stripeCustomerId,
      priceId: params.priceId,
      status: params.status,
      currentPeriodEnd: params.currentPeriodEnd,
      cancelAtPeriodEnd: params.cancelAtPeriodEnd ? 1 : 0,
      tosAcceptedAt,
      updatedAt: nowIso,
    })
    .onConflictDoUpdate({
      target: stripeSubscriptions.stripeSubscriptionId,
      set: {
        priceId: params.priceId,
        status: params.status,
        currentPeriodEnd: params.currentPeriodEnd,
        cancelAtPeriodEnd: params.cancelAtPeriodEnd ? 1 : 0,
        tosAcceptedAt,
        updatedAt: nowIso,
      },
    });

  await db
    .update(learners)
    .set({ planTier, lastActiveAt: nowIso })
    .where(eq(learners.id, params.learnerId));

  return planTier;
}
