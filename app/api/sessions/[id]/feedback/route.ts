import { env } from 'cloudflare:workers';
import {
  ExplanationFeedbackInputSchema,
  normalizeFeedbackInput,
} from '@/features/feedback/domain/feedback';
import { attachGuestCookie, resolveGuestLearner } from '@/shared/auth/resolve-learner';
import { createDb } from '@/shared/db/client';
import { explanationFeedback, learningSessions } from '@/shared/db/schema';
import { AppError, createRequestId, toProblemResponse } from '@/shared/errors/app-error';
import { logInfo } from '@/shared/logging/logger';
import { enforceDailyRateLimit } from '@/shared/security/rate-limit';
import { and, eq } from 'drizzle-orm';

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
): Promise<Response> {
  const requestId = createRequestId();
  try {
    const { id } = await context.params;
    const body = await request.json().catch(() => null);
    const parsed = ExplanationFeedbackInputSchema.safeParse(body);
    if (!parsed.success) {
      throw new AppError({
        code: 'VALIDATION_ERROR',
        status: 422,
        title: 'フィードバックの形式が正しくありません',
        detail: parsed.error.issues[0]?.message ?? '入力内容を確認してね。',
      });
    }

    const db = createDb(env.DB);
    const learner = await resolveGuestLearner(request, db);

    // IDOR check + derive authoritative metadata server-side (never trust client IDs/source)
    const session = await db
      .select({
        id: learningSessions.id,
        subjectId: learningSessions.subjectId,
        identifiedUnitId: learningSessions.identifiedUnitId,
        sampleProblemId: learningSessions.sampleProblemId,
        cacheHit: learningSessions.cacheHit,
        modelName: learningSessions.modelName,
      })
      .from(learningSessions)
      .where(and(eq(learningSessions.id, id), eq(learningSessions.learnerId, learner.learnerId)))
      .get();

    if (!session) {
      throw new AppError({
        code: 'NOT_FOUND',
        status: 404,
        title: '学習カードが見つかりません',
        detail: '指定された学習カードは見つかりませんでした。',
      });
    }

    await enforceDailyRateLimit({
      d1: env.DB,
      scope: 'feedback',
      identifier: learner.learnerId,
      maxPerDay: 30,
    });

    const normalized = normalizeFeedbackInput(parsed.data);
    const nowIso = new Date().toISOString();
    const source = session.cacheHit === 1 ? 'cache' : 'ai';

    await db
      .insert(explanationFeedback)
      .values({
        sessionId: session.id,
        learnerId: learner.learnerId,
        subjectId: session.subjectId,
        unitId: session.identifiedUnitId,
        sampleProblemId: session.sampleProblemId,
        source,
        modelName: session.modelName,
        rating: normalized.rating,
        reasonTag: normalized.reasonTag,
        commentMasked: normalized.commentMasked,
        hasPotentialPii: normalized.hasPotentialPii ? 1 : 0,
        createdAt: nowIso,
        updatedAt: nowIso,
      })
      .onConflictDoUpdate({
        target: explanationFeedback.sessionId,
        set: {
          rating: normalized.rating,
          reasonTag: normalized.reasonTag,
          commentMasked: normalized.commentMasked,
          hasPotentialPii: normalized.hasPotentialPii ? 1 : 0,
          updatedAt: nowIso,
        },
      });

    logInfo({
      event: 'explanation_feedback_saved',
      requestId,
      learnerId: learner.learnerId,
      sessionId: session.id,
      detail: `${normalized.rating}:${normalized.reasonTag ?? 'none'}:${source}`,
    });

    const response = Response.json(
      {
        ok: true,
        feedback: {
          rating: normalized.rating,
          reasonTag: normalized.reasonTag,
          commentMasked: normalized.commentMasked,
          updatedAt: nowIso,
        },
        piiMasked: normalized.hasPotentialPii,
      },
      { headers: { 'x-request-id': requestId, 'cache-control': 'private, no-store' } },
    );

    return attachGuestCookie(response, learner.setCookieHeader);
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
