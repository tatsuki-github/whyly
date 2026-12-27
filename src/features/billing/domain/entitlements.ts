import type { BillingRateLimitScope, PlanTier, SummaryWindowDays } from './plans';

const DAILY_LIMITS: Readonly<Record<BillingRateLimitScope, Readonly<Record<PlanTier, number>>>> = {
  explain: { free: 10, plus: 100 },
  ocr: { free: 15, plus: 100 },
  rephrase: { free: 20, plus: 100 },
  mini_teacher: { free: 25, plus: 150 },
  twin_challenge: { free: 20, plus: 100 },
  sync_code: { free: 10, plus: 10 },
  sync_restore: { free: 10, plus: 10 },
  share_links: { free: 10, plus: 10 },
  billing_checkout: { free: 15, plus: 15 },
};

export function getDailyLimitForPlan(scope: BillingRateLimitScope, planTier: PlanTier): number {
  return DAILY_LIMITS[scope][planTier];
}

export function getSummaryWindowOptions(planTier: PlanTier): readonly SummaryWindowDays[] {
  return planTier === 'plus' ? [7, 30, 90] : [7];
}

export function clampSummaryWindowDays(raw: unknown, planTier: PlanTier): SummaryWindowDays {
  if (planTier !== 'plus') return 7;
  const n = typeof raw === 'number' ? raw : Number(raw);
  if (n === 30) return 30;
  if (n === 90) return 90;
  return 7;
}
