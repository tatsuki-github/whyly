import { getDailyLimitForPlan } from '@/features/billing/domain/entitlements';
import { AppError } from '@/shared/errors/app-error';
import { describe, expect, it } from 'vitest';
import { AI_GUARDRAIL_LIMITS, enforceAiCallGuardrails } from './ai-guardrails';

function createFakeRateLimitD1() {
  const counts = new Map<string, number>();
  const d1 = {
    prepare() {
      let bucketKey = '';
      let maxPerDay = 0;
      return {
        bind(...args: unknown[]) {
          bucketKey = String(args[0]);
          maxPerDay = Number(args[2]);
          return {
            async first<T>(): Promise<T | null> {
              const current = counts.get(bucketKey) ?? 0;
              if (current >= maxPerDay) return null;
              const next = current + 1;
              counts.set(bucketKey, next);
              return { request_count: next } as T;
            },
          };
        },
      };
    },
  } as unknown as D1Database;

  const sumByPrefix = (prefix: string): number => {
    let total = 0;
    for (const [k, v] of counts.entries()) {
      if (k.startsWith(prefix)) total += v;
    }
    return total;
  };

  return { d1, counts, sumByPrefix };
}

describe('AI call guardrails (learner -> IP -> global)', () => {
  it('blocks a single free learner before consuming IP or global budgets', async () => {
    const fake = createFakeRateLimitD1();
    const learnerMax = getDailyLimitForPlan('explain', 'free');
    for (let i = 0; i < learnerMax; i += 1) {
      await enforceAiCallGuardrails({
        d1: fake.d1,
        scope: 'explain',
        learnerId: 'learner-a',
        ipHash: 'ip-1',
        planTier: 'free',
        learnerMaxPerDay: learnerMax,
        requestId: `req-${i}`,
      });
    }

    await expect(
      enforceAiCallGuardrails({
        d1: fake.d1,
        scope: 'explain',
        learnerId: 'learner-a',
        ipHash: 'ip-1',
        planTier: 'free',
        learnerMaxPerDay: learnerMax,
        requestId: 'req-over',
      }),
    ).rejects.toMatchObject({ status: 429, code: 'RATE_LIMITED' });

    expect(fake.sumByPrefix('rl:ai_ip_explain:')).toBe(learnerMax);
    expect(fake.sumByPrefix('rl:ai_global_explain:')).toBe(learnerMax);
  });

  it('stops cookie-wipe bots at the per-IP free ceiling without burning global budget', async () => {
    const fake = createFakeRateLimitD1();
    const ipCap = AI_GUARDRAIL_LIMITS.explain.perIpFree;

    for (let i = 0; i < ipCap; i += 1) {
      await enforceAiCallGuardrails({
        d1: fake.d1,
        scope: 'explain',
        learnerId: `bot-cookie-${i}`,
        ipHash: 'ip-bot',
        planTier: 'free',
        learnerMaxPerDay: 3,
        requestId: `req-${i}`,
      });
    }

    let caught: unknown;
    try {
      await enforceAiCallGuardrails({
        d1: fake.d1,
        scope: 'explain',
        learnerId: 'bot-cookie-fresh',
        ipHash: 'ip-bot',
        planTier: 'free',
        learnerMaxPerDay: 3,
        requestId: 'req-bot-over',
      });
    } catch (err) {
      caught = err;
    }

    expect(caught).toBeInstanceOf(AppError);
    expect((caught as AppError).status).toBe(429);
    expect((caught as AppError).message).toContain('同じネットワーク');
    expect(fake.sumByPrefix('rl:ai_global_explain:')).toBe(ipCap);
  });

  it('allows Plus learners on a shared IP to exceed the free IP ceiling', async () => {
    const fake = createFakeRateLimitD1();
    const freeIpCap = AI_GUARDRAIL_LIMITS.ocr.perIpFree;

    for (let i = 0; i < freeIpCap; i += 1) {
      await enforceAiCallGuardrails({
        d1: fake.d1,
        scope: 'ocr',
        learnerId: `free-${i}`,
        ipHash: 'ip-home',
        planTier: 'free',
        learnerMaxPerDay: 3,
        requestId: `free-${i}`,
      });
    }

    await expect(
      enforceAiCallGuardrails({
        d1: fake.d1,
        scope: 'ocr',
        learnerId: 'plus-parent',
        ipHash: 'ip-home',
        planTier: 'plus',
        learnerMaxPerDay: getDailyLimitForPlan('ocr', 'plus'),
        requestId: 'plus-1',
      }),
    ).resolves.toBeUndefined();
  });

  it('trips the global daily circuit breaker even with fresh learner IDs and IPs', async () => {
    const fake = createFakeRateLimitD1();
    const globalCap = AI_GUARDRAIL_LIMITS.ocr.globalDaily;

    for (let i = 0; i < globalCap; i += 1) {
      await enforceAiCallGuardrails({
        d1: fake.d1,
        scope: 'ocr',
        learnerId: `user-${i}`,
        ipHash: `ip-${i}`,
        planTier: 'free',
        learnerMaxPerDay: 3,
        requestId: `g-${i}`,
      });
    }

    let caught: unknown;
    try {
      await enforceAiCallGuardrails({
        d1: fake.d1,
        scope: 'ocr',
        learnerId: 'user-final',
        ipHash: 'ip-final',
        planTier: 'plus',
        learnerMaxPerDay: 100,
        requestId: 'g-over',
      });
    } catch (err) {
      caught = err;
    }

    expect(caught).toBeInstanceOf(AppError);
    expect((caught as AppError).status).toBe(429);
    expect((caught as AppError).message).toContain('サービス全体の上限');
  });

  it('keeps layer limits monotonic for every AI scope', () => {
    for (const scope of ['explain', 'ocr', 'rephrase', 'mini_teacher', 'twin_challenge'] as const) {
      const limits = AI_GUARDRAIL_LIMITS[scope];
      expect(limits.perIpFree).toBeGreaterThanOrEqual(getDailyLimitForPlan(scope, 'free'));
      expect(limits.perIpPlus).toBeGreaterThanOrEqual(getDailyLimitForPlan(scope, 'plus'));
      expect(limits.globalDaily).toBeGreaterThanOrEqual(limits.perIpPlus);
    }
  });
});
