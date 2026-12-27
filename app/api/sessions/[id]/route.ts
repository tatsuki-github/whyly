import { env } from 'cloudflare:workers';
import { getSpacedRecommendationsForProblem } from '@/features/curriculum/repositories/spaced-recommendation-repository';
import {
  getActiveSampleProblemById,
  getPrerequisiteTrace,
  getUnitById,
  getUnitLearningNav,
} from '@/features/curriculum/repositories/unit-repository';
import {
  type RephraseMode,
  type RephraseOutput,
  RephraseOutputSchema,
} from '@/features/explanation/domain/rephrase';
import {
  AnswerPathSchema,
  PublicExplanationSchema,
  UpdateSessionProgressSchema,
} from '@/features/explanation/domain/schema';
import type { ExplanationFeedbackPublic } from '@/features/feedback/domain/feedback';
import { MiniTeacherFeedbackSchema } from '@/features/mini-teacher/domain/schema';
import { getTwinChallengePublic } from '@/features/twin-challenge/services/twin-challenge-service';
import { attachGuestCookie, resolveGuestLearner } from '@/shared/auth/resolve-learner';
import { createDb } from '@/shared/db/client';
import {
  explanationFeedback,
  learningSessions,
  miniTeacherAttempts,
  sessionRephrases,
} from '@/shared/db/schema';
import { AppError, createRequestId, toProblemResponse } from '@/shared/errors/app-error';
import { and, desc, eq } from 'drizzle-orm';

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
): Promise<Response> {
  const requestId = createRequestId();
  try {
    const { id } = await context.params;
    const db = createDb(env.DB);
    const learner = await resolveGuestLearner(request, db);

    const session = await db
      .select()
      .from(learningSessions)
      .where(and(eq(learningSessions.id, id), eq(learningSessions.learnerId, learner.learnerId)))
      .get();

    if (!session) {
      throw new AppError({
        code: 'NOT_FOUND',
        status: 404,
        title: '学習カードが見つかりません',
        detail: 'この学習カードは見つからないか、別の端末で作成されたものです。',
      });
    }

    const [
      unit,
      sampleProblem,
      prerequisites,
      unitNav,
      latestAttempt,
      twinChallenge,
      rephraseRows,
      feedbackRow,
    ] = await Promise.all([
      getUnitById(db, session.identifiedUnitId),
      session.sampleProblemId
        ? getActiveSampleProblemById(db, session.sampleProblemId)
        : Promise.resolve(null),
      getPrerequisiteTrace(env.DB, session.identifiedUnitId, 3),
      getUnitLearningNav(db, session.identifiedUnitId, session.subjectId, 2),
      db
        .select()
        .from(miniTeacherAttempts)
        .where(
          and(
            eq(miniTeacherAttempts.sessionId, id),
            eq(miniTeacherAttempts.learnerId, learner.learnerId),
          ),
        )
        .orderBy(desc(miniTeacherAttempts.createdAt))
        .get(),
      getTwinChallengePublic(db, learner.learnerId, id),
      db
        .select({
          mode: sessionRephrases.mode,
          payloadJson: sessionRephrases.payloadJson,
        })
        .from(sessionRephrases)
        .where(
          and(
            eq(sessionRephrases.sessionId, id),
            eq(sessionRephrases.learnerId, learner.learnerId),
          ),
        )
        .all(),
      db
        .select({
          rating: explanationFeedback.rating,
          reasonTag: explanationFeedback.reasonTag,
          commentMasked: explanationFeedback.commentMasked,
          updatedAt: explanationFeedback.updatedAt,
        })
        .from(explanationFeedback)
        .where(
          and(
            eq(explanationFeedback.sessionId, id),
            eq(explanationFeedback.learnerId, learner.learnerId),
          ),
        )
        .get(),
    ]);

    const rephrases: Partial<Record<RephraseMode, RephraseOutput>> = {};
    for (const row of rephraseRows) {
      const parsedRephrase = RephraseOutputSchema.safeParse(JSON.parse(row.payloadJson));
      if (parsedRephrase.success) {
        rephrases[row.mode] = parsedRephrase.data;
      }
    }

    const explanation = PublicExplanationSchema.parse(JSON.parse(session.explanationPayload));
    const revealedAnswerPath =
      session.revealedAnswerPath === 1
        ? AnswerPathSchema.parse(JSON.parse(session.answerPathPayload))
        : null;
    const latestMiniTeacher = latestAttempt
      ? {
          explanationText: latestAttempt.explanationText,
          feedback: MiniTeacherFeedbackSchema.parse(JSON.parse(latestAttempt.feedbackJson)),
          createdAt: latestAttempt.createdAt,
        }
      : null;
    const latestFeedback: ExplanationFeedbackPublic | null = feedbackRow
      ? {
          rating: feedbackRow.rating,
          reasonTag: feedbackRow.reasonTag,
          commentMasked: feedbackRow.commentMasked,
          updatedAt: feedbackRow.updatedAt,
        }
      : null;

    const spacedNext = await getSpacedRecommendationsForProblem({
      d1: env.DB,
      db,
      learnerId: learner.learnerId,
      currentSampleId: sampleProblem?.id ?? null,
      currentUnitId: session.identifiedUnitId,
      currentSubjectId: session.subjectId,
      currentGradeLevel: unit?.gradeLevel ?? 7,
      currentAspect: sampleProblem?.mextAspect,
      unitNav,
      limit: 3,
    });

    const response = Response.json(
      {
        id: session.id,
        subjectId: session.subjectId,
        sampleProblemId: sampleProblem?.id ?? null,
        sampleProblemTitle: sampleProblem?.title ?? null,
        problemText: session.problemText,
        stuckType: session.stuckType,
        learnerAttemptText: session.learnerAttemptText,
        inputMode: session.inputMode,
        unit,
        explanation,
        prerequisites,
        unitNav,
        spacedNext,
        rephrases,
        maxRevealedStep: session.maxRevealedStep,
        preferredStyle: session.preferredStyle,
        revealedAnswerPath,
        latestMiniTeacher,
        latestFeedback,
        twinChallenge,
        cacheHit: session.cacheHit === 1,
        modelName: session.modelName,
        latencyMs: session.latencyMs,
        createdAt: session.createdAt,
      },
      { headers: { 'x-request-id': requestId } },
    );

    return attachGuestCookie(response, learner.setCookieHeader);
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
): Promise<Response> {
  const requestId = createRequestId();
  try {
    const { id } = await context.params;
    const body = await request.json().catch(() => null);
    const parsed = UpdateSessionProgressSchema.safeParse(body);
    if (!parsed.success) {
      throw new AppError({
        code: 'VALIDATION_ERROR',
        status: 422,
        title: '更新データが正しくありません',
        detail: parsed.error.issues[0]?.message ?? 'Validation failed',
      });
    }

    const db = createDb(env.DB);
    const learner = await resolveGuestLearner(request, db);

    const existing = await db
      .select({ id: learningSessions.id, maxRevealedStep: learningSessions.maxRevealedStep })
      .from(learningSessions)
      .where(and(eq(learningSessions.id, id), eq(learningSessions.learnerId, learner.learnerId)))
      .get();

    if (!existing) {
      throw new AppError({
        code: 'NOT_FOUND',
        status: 404,
        title: '学習カードが見つかりません',
        detail: '指定された学習カードは見つかりませんでした。',
      });
    }

    const nextStep =
      parsed.data.maxRevealedStep !== undefined
        ? Math.max(existing.maxRevealedStep, parsed.data.maxRevealedStep)
        : existing.maxRevealedStep;

    await db
      .update(learningSessions)
      .set({
        maxRevealedStep: nextStep,
        ...(parsed.data.preferredStyle ? { preferredStyle: parsed.data.preferredStyle } : {}),
        updatedAt: new Date().toISOString(),
      })
      .where(and(eq(learningSessions.id, id), eq(learningSessions.learnerId, learner.learnerId)));

    const response = Response.json(
      { ok: true, maxRevealedStep: nextStep },
      { headers: { 'x-request-id': requestId } },
    );

    return attachGuestCookie(response, learner.setCookieHeader);
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
