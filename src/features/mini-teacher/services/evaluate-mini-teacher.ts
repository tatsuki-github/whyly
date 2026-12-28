import { getDailyLimitForPlan } from '@/features/billing/domain/entitlements';
import { getLearnerPlanTier } from '@/features/billing/repositories/billing-repository';
import { getUnitById } from '@/features/curriculum/repositories/unit-repository';
import { PublicExplanationSchema } from '@/features/explanation/domain/schema';
import type { MiniTeacherFeedback } from '@/features/mini-teacher/domain/schema';
import { MiniTeacherFeedbackSchema } from '@/features/mini-teacher/domain/schema';
import {
  buildMiniTeacherSystemPrompt,
  buildMiniTeacherUserPrompt,
} from '@/features/mini-teacher/prompts/mini-teacher.v1';
import { MINI_TEACHER_JSON_SCHEMA } from '@/shared/ai/json-schema';
import { generateStructuredObject } from '@/shared/ai/llm-client';
import type { WhylyDb } from '@/shared/db/client';
import { learningSessions, miniTeacherAttempts, stumbleLogs } from '@/shared/db/schema';
import { AppError } from '@/shared/errors/app-error';
import { logInfo } from '@/shared/logging/logger';
import { enforceAiCallGuardrails } from '@/shared/security/ai-guardrails';
import { detectAndMaskPii } from '@/shared/security/pii-guard';
import { and, eq } from 'drizzle-orm';

export async function evaluateMiniTeacherAttempt(params: {
  readonly d1: D1Database;
  readonly db: WhylyDb;
  readonly learnerId: string;
  readonly ipHash: string;
  readonly sessionId: string;
  readonly explanationText: string;
  readonly requestId: string;
}): Promise<MiniTeacherFeedback> {
  // IDOR check: enforce learner_id boundary
  const session = await params.db
    .select()
    .from(learningSessions)
    .where(
      and(
        eq(learningSessions.id, params.sessionId),
        eq(learningSessions.learnerId, params.learnerId),
      ),
    )
    .get();

  if (!session) {
    throw new AppError({
      code: 'NOT_FOUND',
      status: 404,
      title: '学習カードが見つかりません',
      detail: 'URLを確認してもう一度開いてみてね。',
    });
  }

  const planTier = await getLearnerPlanTier(params.db, params.learnerId);
  await enforceAiCallGuardrails({
    d1: params.d1,
    scope: 'mini_teacher',
    learnerId: params.learnerId,
    ipHash: params.ipHash,
    planTier,
    learnerMaxPerDay: getDailyLimitForPlan('mini_teacher', planTier),
    requestId: params.requestId,
  });

  const unit = await getUnitById(params.db, session.identifiedUnitId);
  const publicExp = PublicExplanationSchema.parse(JSON.parse(session.explanationPayload));
  const safeExplanationText = detectAndMaskPii(params.explanationText).maskedText;

  let feedback: MiniTeacherFeedback;
  try {
    const generated = await generateStructuredObject({
      systemPrompt: buildMiniTeacherSystemPrompt(),
      userPrompt: buildMiniTeacherUserPrompt({
        problemText: session.problemText,
        unitTitle: unit?.title ?? session.identifiedUnitId,
        keyConcept: publicExp.whyExplanations.analogy.body,
        explanationText: safeExplanationText,
      }),
      schema: MiniTeacherFeedbackSchema,
      jsonSchema: MINI_TEACHER_JSON_SCHEMA as unknown as Record<string, unknown>,
      maxOutputTokens: 500,
      timeoutMs: 15_000,
    });
    feedback = generated.data;

    logInfo({
      event: 'mini_teacher_evaluated',
      requestId: params.requestId,
      learnerId: params.learnerId,
      sessionId: params.sessionId,
      model: generated.modelName,
      latencyMs: generated.latencyMs,
      estimatedCostMicrousd: generated.estimatedCostMicrousd,
    });
  } catch {
    // Graceful non-blocking feedback so the learner always gets a positive Peak-End completion
    const len = params.explanationText.trim().length;
    feedback = {
      understandingLevel: len >= 20 ? 'almost' : 'needs_review',
      praise: '自分の言葉にしようとして書いてくれたのが本当にえらいよ！',
      gentleTip:
        '「なぜそうなるの？」のカードをもう1回だけ見て、理由のキーワードを1つ足してみよう。',
      summaryNote: unit?.summary30s ?? '理由まで言えるようになると忘れにくくなるよ。',
    };
  }

  const nowIso = new Date().toISOString();
  await params.db.insert(miniTeacherAttempts).values({
    id: crypto.randomUUID(),
    sessionId: params.sessionId,
    learnerId: params.learnerId,
    explanationText: safeExplanationText,
    understandingLevel: feedback.understandingLevel,
    feedbackJson: JSON.stringify(feedback),
    createdAt: nowIso,
  });

  if (feedback.understandingLevel === 'mastered') {
    await params.db
      .update(stumbleLogs)
      .set({ resolved: 1 })
      .where(
        and(
          eq(stumbleLogs.sessionId, params.sessionId),
          eq(stumbleLogs.learnerId, params.learnerId),
        ),
      );
  }

  await params.db
    .update(learningSessions)
    .set({ maxRevealedStep: 5, updatedAt: nowIso })
    .where(
      and(
        eq(learningSessions.id, params.sessionId),
        eq(learningSessions.learnerId, params.learnerId),
      ),
    );

  return feedback;
}
