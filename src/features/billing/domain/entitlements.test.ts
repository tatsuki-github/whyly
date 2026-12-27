import { describe, expect, it } from 'vitest';
import {
  clampSummaryWindowDays,
  getDailyLimitForPlan,
  getSummaryWindowOptions,
} from './entitlements';
import {
  formatJpy,
  isBillingCheckoutFlagEnabled,
  isEntitledStatus,
  mapStripeStatusToPlanTier,
  sanitizeReturnPath,
} from './plans';

describe('billing domain plans & entitlements', () => {
  it('grants plus tier only for active and trialing statuses', () => {
    expect(isEntitledStatus('active')).toBe(true);
    expect(isEntitledStatus('trialing')).toBe(true);
    expect(mapStripeStatusToPlanTier('active')).toBe('plus');
    expect(mapStripeStatusToPlanTier('trialing')).toBe('plus');

    for (const status of [
      'past_due',
      'canceled',
      'unpaid',
      'incomplete',
      'incomplete_expired',
      'paused',
      'none',
    ] as const) {
      expect(isEntitledStatus(status)).toBe(false);
      expect(mapStripeStatusToPlanTier(status)).toBe('free');
    }
  });

  it('rejects open redirects in sanitizeReturnPath', () => {
    expect(sanitizeReturnPath('/summary')).toBe('/summary');
    expect(sanitizeReturnPath('/pricing?ref=summary')).toBe('/pricing?ref=summary');
    expect(sanitizeReturnPath('https://evil.example/phish')).toBe('/pricing');
    expect(sanitizeReturnPath('//evil.example/phish')).toBe('/pricing');
    expect(sanitizeReturnPath('/\\evil.example')).toBe('/pricing');
    expect(sanitizeReturnPath('')).toBe('/pricing');
    expect(sanitizeReturnPath(null)).toBe('/pricing');
  });

  it('formats JPY prices cleanly', () => {
    expect(formatJpy(0)).toBe('¥0');
    expect(formatJpy(480)).toBe('¥480');
    expect(formatJpy(1200)).toBe('¥1,200');
  });

  it('returns differentiated daily rate limits while preserving abuse caps', () => {
    expect(getDailyLimitForPlan('explain', 'free')).toBe(3);
    expect(getDailyLimitForPlan('explain', 'plus')).toBe(100);
    expect(getDailyLimitForPlan('ocr', 'free')).toBe(3);
    expect(getDailyLimitForPlan('ocr', 'plus')).toBe(100);
    expect(getDailyLimitForPlan('rephrase', 'free')).toBe(10);
    expect(getDailyLimitForPlan('rephrase', 'plus')).toBe(100);
    expect(getDailyLimitForPlan('mini_teacher', 'free')).toBe(10);
    expect(getDailyLimitForPlan('mini_teacher', 'plus')).toBe(150);
    expect(getDailyLimitForPlan('twin_challenge', 'free')).toBe(5);
    expect(getDailyLimitForPlan('twin_challenge', 'plus')).toBe(100);
    expect(getDailyLimitForPlan('sync_restore', 'plus')).toBe(10);
    expect(getDailyLimitForPlan('billing_checkout', 'free')).toBe(15);
  });

  it('enables checkout strictly when BILLING_CHECKOUT_ENABLED is true', () => {
    expect(isBillingCheckoutFlagEnabled('true')).toBe(true);
    expect(isBillingCheckoutFlagEnabled(' true ')).toBe(true);
    expect(isBillingCheckoutFlagEnabled('false')).toBe(false);
    expect(isBillingCheckoutFlagEnabled(undefined)).toBe(false);
    expect(isBillingCheckoutFlagEnabled('1')).toBe(false);
  });

  it('clamps summary window strictly to 7 days for free learners', () => {
    expect(getSummaryWindowOptions('free')).toEqual([7]);
    expect(getSummaryWindowOptions('plus')).toEqual([7, 30, 90]);
    expect(clampSummaryWindowDays(90, 'free')).toBe(7);
    expect(clampSummaryWindowDays(30, 'free')).toBe(7);
    expect(clampSummaryWindowDays('90', 'plus')).toBe(90);
    expect(clampSummaryWindowDays('30', 'plus')).toBe(30);
    expect(clampSummaryWindowDays('365', 'plus')).toBe(7);
    expect(clampSummaryWindowDays(undefined, 'plus')).toBe(7);
  });
});
