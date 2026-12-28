import { AppError } from '@/shared/errors/app-error';

export async function enforceDailyRateLimit(params: {
  readonly d1: D1Database;
  readonly scope: string;
  readonly identifier: string;
  readonly maxPerDay: number;
  readonly planTier?: 'free' | 'plus';
  readonly customTitle?: string;
  readonly customDetail?: string;
}): Promise<void> {
  const now = new Date();
  const dayKey = now.toISOString().slice(0, 10);
  const bucketKey = `rl:${params.scope}:${params.identifier}:${dayKey}`;
  const windowEnd = `${dayKey}T23:59:59.999Z`;

  // Atomic check-and-increment using SQLite conditional upsert
  const row = await params.d1
    .prepare(
      `INSERT INTO rate_limit_buckets (bucket_key, request_count, window_end)
       VALUES (?1, 1, ?2)
       ON CONFLICT(bucket_key) DO UPDATE SET request_count = request_count + 1
       WHERE rate_limit_buckets.request_count < ?3
       RETURNING request_count`,
    )
    .bind(bucketKey, windowEnd, params.maxPerDay)
    .first<{ request_count: number }>();

  if (!row) {
    const detail =
      params.customDetail ??
      (params.planTier === 'plus'
        ? `安全保護のため1日${params.maxPerDay}回の上限に到達しました。明日またご利用いただけます。収録504問のサンプルや履歴はいつでも閲覧できます。`
        : `無料ゲスト枠では1日${params.maxPerDay}回までご利用いただけます。収録504問や履歴はいつでも無制限で見られるよ！（上限を広げたい保護者の方は /pricing をご覧ください）`);
    throw new AppError({
      code: 'RATE_LIMITED',
      status: 429,
      title: params.customTitle ?? 'きょうの回数上限に到達しました',
      detail,
    });
  }
}
