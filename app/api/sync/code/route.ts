import { env } from 'cloudflare:workers';
import {
  attachGuestCookie,
  findGuestLearnerIdReadOnly,
  resolveGuestLearner,
} from '@/shared/auth/resolve-learner';
import { generateSyncCode, hashSyncCode } from '@/shared/auth/sync-and-share';
import { createDb } from '@/shared/db/client';
import { learnerSyncCodes, learningSessions } from '@/shared/db/schema';
import { createRequestId, toProblemResponse } from '@/shared/errors/app-error';
import { enforceDailyRateLimit } from '@/shared/security/rate-limit';
import { count, eq } from 'drizzle-orm';

export async function GET(request: Request): Promise<Response> {
  const requestId = createRequestId();
  try {
    const db = createDb(env.DB);
    const learnerId = await findGuestLearnerIdReadOnly(request.headers.get('cookie'), db);
    if (!learnerId) {
      return Response.json(
        { hasActiveCode: false, createdAt: null, lastUsedAt: null, sessionCount: 0 },
        { headers: { 'x-request-id': requestId, 'cache-control': 'private, no-store' } },
      );
    }

    const [syncRow, countRow] = await Promise.all([
      db
        .select({
          createdAt: learnerSyncCodes.createdAt,
          lastUsedAt: learnerSyncCodes.lastUsedAt,
        })
        .from(learnerSyncCodes)
        .where(eq(learnerSyncCodes.learnerId, learnerId))
        .get(),
      db
        .select({ total: count() })
        .from(learningSessions)
        .where(eq(learningSessions.learnerId, learnerId))
        .get(),
    ]);

    return Response.json(
      {
        hasActiveCode: Boolean(syncRow),
        createdAt: syncRow?.createdAt ?? null,
        lastUsedAt: syncRow?.lastUsedAt ?? null,
        sessionCount: countRow?.total ?? 0,
      },
      { headers: { 'x-request-id': requestId, 'cache-control': 'private, no-store' } },
    );
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}

export async function POST(request: Request): Promise<Response> {
  const requestId = createRequestId();
  try {
    const db = createDb(env.DB);
    const learner = await resolveGuestLearner(request, db);

    await enforceDailyRateLimit({
      d1: env.DB,
      scope: 'sync_code_issue',
      identifier: learner.learnerId,
      maxPerDay: 10,
    });

    const syncCode = generateSyncCode();
    const codeHash = await hashSyncCode(syncCode);
    const now = new Date().toISOString();

    await db
      .insert(learnerSyncCodes)
      .values({
        learnerId: learner.learnerId,
        codeHash,
        createdAt: now,
        lastUsedAt: null,
      })
      .onConflictDoUpdate({
        target: learnerSyncCodes.learnerId,
        set: { codeHash, createdAt: now, lastUsedAt: null },
      });

    const response = Response.json(
      { syncCode, createdAt: now },
      {
        status: 201,
        headers: { 'x-request-id': requestId, 'cache-control': 'private, no-store' },
      },
    );
    return attachGuestCookie(response, learner.setCookieHeader);
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
