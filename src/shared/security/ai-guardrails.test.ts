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
  it('blocks a single learner before consuming IP or global budgets and omits /pricing', async () => {
    const fake = createFakeRateLimitD1();
    const learnerMax = AI_GUARDRAIL_LIMITS.explain.perLearnerDaily;
    for (let i = 0; i < learnerMax; i += 1) {
      await enforceAiCallGuardrails({
        d1: fake.d1,
        scope: 'explain',
        learnerId: 'learner-a',
        ipHash: 'ip-1',
        requestId: `req-${i}`,
      });
    }

    let caught: unknown;
    try {
      await enforceAiCallGuardrails({
        d1: fake.d1,
        scope: 'explain',
        learnerId: 'learner-a',
        ipHash: 'ip-1',
        requestId: 'req-over',
      });
    } catch (err) {
      caught = err;
    }

    expect(caught).toBeInstanceOf(AppError);
    expect((caught as AppError).status).toBe(429);
    expect((caught as AppError).message).not.toContain('/pricing');
    expect((caught as AppError).message).toContain('安定運用');
    expect(fake.sumByPrefix('rl:ai_ip_explain:')).toBe(learnerMax);
    expect(fake.sumByPrefix('rl:ai_global_explain:')).toBe(learnerMax);
  });

  it('stops cookie-wipe bots at the per-IP ceiling without burning global budget', async () => {
    const fake = createFakeRateLimitD1();
    const ipCap = AI_GUARDRAIL_LIMITS.explain.perIpDaily;

    for (let i = 0; i < ipCap; i += 1) {
      await enforceAiCallGuardrails({
        d1: fake.d1,
        scope: 'explain',
        learnerId: `bot-cookie-${i}`,
        ipHash: 'ip-bot',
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

  it('trips the global daily circuit breaker even with fresh learner IDs and IPs', async () => {
    const fake = createFakeRateLimitD1();
    const globalCap = AI_GUARDRAIL_LIMITS.ocr.globalDaily;

    for (let i = 0; i < globalCap; i += 1) {
      await enforceAiCallGuardrails({
        d1: fake.d1,
        scope: 'ocr',
        learnerId: `user-${i}`,
        ipHash: `ip-${i}`,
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
      expect(limits.perIpDaily).toBeGreaterThanOrEqual(limits.perLearnerDaily);
      expect(limits.globalDaily).toBeGreaterThanOrEqual(limits.perIpDaily);
    }
  });
});
