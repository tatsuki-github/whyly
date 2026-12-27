import { env } from 'cloudflare:workers';
import { MAX_PINNED_UNITS, parsePinnedUnitIds } from '@/features/curriculum/domain/exam-scope';
import {
  attachGuestCookie,
  findGuestLearnerIdReadOnly,
  resolveGuestLearner,
} from '@/shared/auth/resolve-learner';
import { createDb } from '@/shared/db/client';
import { learnerExamScopes } from '@/shared/db/schema';
import { AppError, createRequestId, toProblemResponse } from '@/shared/errors/app-error';
import { eq } from 'drizzle-orm';
import { z } from 'zod';

const UpdateExamScopeSchema = z.object({
  unitIds: z.array(z.string().regex(/^[a-z0-9_]{1,80}$/)).max(MAX_PINNED_UNITS),
});

export async function GET(request: Request): Promise<Response> {
  const requestId = createRequestId();
  try {
    const db = createDb(env.DB);
    const learnerId = await findGuestLearnerIdReadOnly(request.headers.get('cookie'), db);
    if (!learnerId) {
      return Response.json(
        { unitIds: [] },
        { headers: { 'x-request-id': requestId, 'cache-control': 'private, no-store' } },
      );
    }

    const row = await db
      .select({ unitIdsJson: learnerExamScopes.unitIdsJson })
      .from(learnerExamScopes)
      .where(eq(learnerExamScopes.learnerId, learnerId))
      .get();

    return Response.json(
      { unitIds: parsePinnedUnitIds(row?.unitIdsJson ?? null) },
      { headers: { 'x-request-id': requestId, 'cache-control': 'private, no-store' } },
    );
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}

export async function PUT(request: Request): Promise<Response> {
  const requestId = createRequestId();
  try {
    const body = await request.json().catch(() => null);
    const parsed = UpdateExamScopeSchema.safeParse(body);
    if (!parsed.success) {
      throw new AppError({
        code: 'VALIDATION_ERROR',
        status: 400,
        title: 'テスト範囲のデータ形式が不正です',
        detail: `単元IDは最大${MAX_PINNED_UNITS}件まで指定できます。`,
      });
    }

    const db = createDb(env.DB);
    const learner = await resolveGuestLearner(request, db);
    const normalized = parsePinnedUnitIds(JSON.stringify(parsed.data.unitIds));
    const now = new Date().toISOString();

    await db
      .insert(learnerExamScopes)
      .values({
        learnerId: learner.learnerId,
        unitIdsJson: JSON.stringify(normalized),
        updatedAt: now,
      })
      .onConflictDoUpdate({
        target: learnerExamScopes.learnerId,
        set: { unitIdsJson: JSON.stringify(normalized), updatedAt: now },
      });

    const response = Response.json(
      { unitIds: normalized, updatedAt: now },
      { headers: { 'x-request-id': requestId, 'cache-control': 'private, no-store' } },
    );
    return attachGuestCookie(response, learner.setCookieHeader);
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
