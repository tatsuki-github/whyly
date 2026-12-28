import { AppError } from '@/shared/errors/app-error';
import { logWarn } from '@/shared/logging/logger';
import { enforceDailyRateLimit } from '@/shared/security/rate-limit';

export type AiGuardrailScope = 'explain' | 'ocr' | 'rephrase' | 'mini_teacher' | 'twin_challenge';

export interface AiGuardrailConfig {
  readonly perIpFree: number;
  readonly perIpPlus: number;
  readonly globalDaily: number;
}

/**
 * Multi-layer AI cost protection reusing `rate_limit_buckets` (zero schema migration):
 * 1) Per-learner limit (caller supplies plan-aware `learnerMaxPerDay`)
 * 2) Per-IP hash limit (stops cookie-wipe abuse while allowing shared home/school Wi-Fi)
 * 3) Global daily circuit breaker (caps worst-case daily spend on viral spikes)
 *
 * Cached curated sample problems MUST return before calling this helper.
 */
export const AI_GUARDRAIL_LIMITS: Readonly<Record<AiGuardrailScope, AiGuardrailConfig>> = {
  explain: { perIpFree: 20, perIpPlus: 150, globalDaily: 500 },
  ocr: { perIpFree: 20, perIpPlus: 150, globalDaily: 400 },
  rephrase: { perIpFree: 60, perIpPlus: 150, globalDaily: 800 },
  mini_teacher: { perIpFree: 60, perIpPlus: 200, globalDaily: 800 },
  twin_challenge: { perIpFree: 40, perIpPlus: 150, globalDaily: 600 },
};

const IP_LIMIT_DETAIL =
  '同じネットワークからのAI利用が本日の上限に到達しました。明日またご利用いただけます。収録504問のカード・図解・履歴はいつでも無制限で見られるよ！';
const GLOBAL_LIMIT_DETAIL =
  '本日のAI質問枠がサービス全体の上限に到達しました。明日またご利用いただけます。収録504問のカード・図解・履歴は引き続き無制限で使えます！';

export async function enforceAiCallGuardrails(params: {
  readonly d1: D1Database;
  readonly scope: AiGuardrailScope;
  readonly learnerId: string;
  readonly ipHash: string;
  readonly planTier: 'free' | 'plus';
  readonly learnerMaxPerDay: number;
  readonly requestId: string;
}): Promise<void> {
  const limits = AI_GUARDRAIL_LIMITS[params.scope];

  // 1) Per-learner quota first so single-user retries never burn shared IP/global budgets
  await enforceDailyRateLimit({
    d1: params.d1,
    scope: params.scope,
    identifier: params.learnerId,
    maxPerDay: params.learnerMaxPerDay,
    planTier: params.planTier,
  });

  // 2) Per-IP hash guard to stop cookie-wipe bypasses
  const ipMaxPerDay = params.planTier === 'plus' ? limits.perIpPlus : limits.perIpFree;
  try {
    await enforceDailyRateLimit({
      d1: params.d1,
      scope: `ai_ip_${params.scope}`,
      identifier: params.ipHash,
      maxPerDay: ipMaxPerDay,
      planTier: params.planTier,
      customTitle: 'きょうのAI利用上限に到達しました',
      customDetail: IP_LIMIT_DETAIL,
    });
  } catch (err) {
    if (err instanceof AppError && err.code === 'RATE_LIMITED') {
      logWarn({
        event: 'ai_guardrail_triggered',
        requestId: params.requestId,
        errorCode: 'RATE_LIMITED',
        detail: `${params.scope}:ip:${params.planTier}`,
      });
    }
    throw err;
  }

  // 3) Global daily circuit breaker across all users
  try {
    await enforceDailyRateLimit({
      d1: params.d1,
      scope: `ai_global_${params.scope}`,
      identifier: 'all',
      maxPerDay: limits.globalDaily,
      planTier: params.planTier,
      customTitle: '本日のAI質問枠が上限に達しました',
      customDetail: GLOBAL_LIMIT_DETAIL,
    });
  } catch (err) {
    if (err instanceof AppError && err.code === 'RATE_LIMITED') {
      logWarn({
        event: 'ai_guardrail_triggered',
        requestId: params.requestId,
        errorCode: 'RATE_LIMITED',
        detail: `${params.scope}:global`,
      });
    }
    throw err;
  }
}
