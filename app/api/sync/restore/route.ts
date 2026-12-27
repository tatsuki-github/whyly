import { env } from 'cloudflare:workers';
import {
  buildGuestCookieHeader,
  generateGuestToken,
  hashGuestToken,
  signGuestToken,
} from '@/shared/auth/guest-session';
import { attachGuestCookie } from '@/shared/auth/resolve-learner';
import {
  getHashedClientIpIdentifier,
  hashSyncCode,
  normalizeSyncCode,
} from '@/shared/auth/sync-and-share';
import { requireSessionSecret } from '@/shared/config/runtime-env';
import { createDb } from '@/shared/db/client';
import { learnerDeviceTokens, learnerSyncCodes, learningSessions } from '@/shared/db/schema';
import { AppError, createRequestId, toProblemResponse } from '@/shared/errors/app-error';
import { enforceDailyRateLimit } from '@/shared/security/rate-limit';
import { count, eq } from 'drizzle-orm';
import { z } from 'zod';

const RestoreSyncSchema = z.object({
  syncCode: z.string().min(4).max(64),
});

export async function POST(request: Request): Promise<Response> {
  const requestId = createRequestId();
  try {
    const ipHash = await getHashedClientIpIdentifier(request);
    await enforceDailyRateLimit({
      d1: env.DB,
      scope: 'sync_restore',
      identifier: ipHash,
      maxPerDay: 10,
    });

    const body = await request.json().catch(() => null);
    const parsed = RestoreSyncSchema.safeParse(body);
    if (!parsed.success) {
      throw new AppError({
        code: 'VALIDATION_ERROR',
        status: 400,
        title: '引き継ぎコードの形式を確認してね',
        detail: 'WHLY-XXXX-XXXX-XXXX-XXXX の形式で入力してください。',
      });
    }

    const normalized = normalizeSyncCode(parsed.data.syncCode);
    if (!normalized) {
      throw new AppError({
        code: 'UNAUTHORIZED',
        status: 401,
        title: '引き継ぎコードが見つかりません',
        detail: 'コードが間違っているか、すでに再発行で無効化されています。',
      });
    }

    const db = createDb(env.DB);
    const codeHash = await hashSyncCode(normalized);
    const syncRow = await db
      .select({ learnerId: learnerSyncCodes.learnerId })
      .from(learnerSyncCodes)
      .where(eq(learnerSyncCodes.codeHash, codeHash))
      .get();

    if (!syncRow) {
      throw new AppError({
        code: 'UNAUTHORIZED',
        status: 401,
        title: '引き継ぎコードが見つかりません',
        detail: 'コードが間違っているか、すでに再発行で無効化されています。',
      });
    }

    const now = new Date().toISOString();
    const newToken = generateGuestToken();
    const newTokenHash = await hashGuestToken(newToken);
    const secret = requireSessionSecret();
    const signed = await signGuestToken(newToken, secret);
    const isSecure = new URL(request.url).protocol === 'https:';

    const [, , countRow] = await Promise.all([
      db.insert(learnerDeviceTokens).values({
        tokenHash: newTokenHash,
        learnerId: syncRow.learnerId,
        createdAt: now,
        lastActiveAt: now,
      }),
      db
        .update(learnerSyncCodes)
        .set({ lastUsedAt: now })
        .where(eq(learnerSyncCodes.learnerId, syncRow.learnerId)),
      db
        .select({ total: count() })
        .from(learningSessions)
        .where(eq(learningSessions.learnerId, syncRow.learnerId))
        .get(),
    ]);

    const response = Response.json(
      {
        restored: true,
        sessionCount: countRow?.total ?? 0,
      },
      { headers: { 'x-request-id': requestId, 'cache-control': 'private, no-store' } },
    );
    return attachGuestCookie(response, buildGuestCookieHeader(signed, isSecure));
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
