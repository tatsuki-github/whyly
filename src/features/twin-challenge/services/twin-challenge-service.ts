import { getDailyLimitForPlan } from '@/features/billing/domain/entitlements';
import { getLearnerPlanTier } from '@/features/billing/repositories/billing-repository';
import { getSubjectMeta } from '@/features/curriculum/domain/subjects';
import { getUnitById } from '@/features/curriculum/repositories/unit-repository';
import { AnswerPathSchema } from '@/features/explanation/domain/schema';
import type { AnswerPath } from '@/features/explanation/domain/schema';
import { CURATED_TWINS_BY_SAMPLE_ID } from '@/features/twin-challenge/data/curated-twins';
import {
  TwinChallengeGeneratedSchema,
  type TwinChallengePublic,
  type TwinSelfCheck,
} from '@/features/twin-challenge/domain/schema';
import {
  TWIN_CHALLENGE_PROMPT_VERSION,
  buildTwinChallengeSystemPrompt,
  buildTwinChallengeUserPrompt,
} from '@/features/twin-challenge/prompts/twin-challenge.v1';
import { TWIN_CHALLENGE_JSON_SCHEMA } from '@/shared/ai/json-schema';
import { generateStructuredObject } from '@/shared/ai/llm-client';
import type { WhylyDb } from '@/shared/db/client';
import { learningSessions, stumbleLogs, twinChallenges } from '@/shared/db/schema';
import { AppError } from '@/shared/errors/app-error';
import { logInfo } from '@/shared/logging/logger';
import { enforceAiCallGuardrails } from '@/shared/security/ai-guardrails';
import { and, eq } from 'drizzle-orm';

function toPublicTwin(row: typeof twinChallenges.$inferSelect): TwinChallengePublic {
  const revealed = row.revealed === 1;
  return {
    id: row.id,
    sessionId: row.sessionId,
    unitId: row.unitId,
    problemText: row.problemText,
    hintText: row.hintText,
    revealed,
    selfCheck: row.selfCheck ?? null,
    revealedAnswerPath: revealed ? AnswerPathSchema.parse(JSON.parse(row.answerPayload)) : null,
    source: row.source,
  };
}

export async function getTwinChallengePublic(
  db: WhylyDb,
  learnerId: string,
  sessionId: string,
): Promise<TwinChallengePublic | null> {
  const row = await db
    .select()
    .from(twinChallenges)
    .where(and(eq(twinChallenges.sessionId, sessionId), eq(twinChallenges.learnerId, learnerId)))
    .get();
  return row ? toPublicTwin(row) : null;
}

export async function createOrGetTwinChallenge(params: {
  readonly d1: D1Database;
  readonly db: WhylyDb;
  readonly learnerId: string;
  readonly ipHash: string;
  readonly sessionId: string;
  readonly requestId: string;
}): Promise<TwinChallengePublic> {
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

  const existing = await params.db
    .select()
    .from(twinChallenges)
    .where(
      and(
        eq(twinChallenges.sessionId, params.sessionId),
        eq(twinChallenges.learnerId, params.learnerId),
      ),
    )
    .get();

  if (existing) return toPublicTwin(existing);

  const curated = session.sampleProblemId
    ? CURATED_TWINS_BY_SAMPLE_ID[session.sampleProblemId]
    : undefined;

  let problemText: string;
  let hintText: string;
  let answerPath: AnswerPath;
  let source: 'curated' | 'llm';
  let modelName: string;

  if (curated) {
    problemText = curated.problemText;
    hintText = curated.hintText;
    answerPath = curated.answerPath;
    source = 'curated';
    modelName = 'curated-twin-v1';
  } else {
    const planTier = await getLearnerPlanTier(params.db, params.learnerId);
    await enforceAiCallGuardrails({
      d1: params.d1,
      scope: 'twin_challenge',
      learnerId: params.learnerId,
      ipHash: params.ipHash,
      planTier,
      learnerMaxPerDay: getDailyLimitForPlan('twin_challenge', planTier),
      requestId: params.requestId,
    });

    const unit = await getUnitById(params.db, session.identifiedUnitId);
    const subjectMeta = getSubjectMeta(session.subjectId);
    const generated = await generateStructuredObject({
      systemPrompt: buildTwinChallengeSystemPrompt(),
      userPrompt: buildTwinChallengeUserPrompt({
        subjectName: subjectMeta.name,
        problemText: session.problemText,
        unitTitle: unit?.title ?? session.identifiedUnitId,
      }),
      schema: TwinChallengeGeneratedSchema,
      jsonSchema: TWIN_CHALLENGE_JSON_SCHEMA as unknown as Record<string, unknown>,
      maxOutputTokens: 900,
      timeoutMs: 20_000,
    });

    problemText = generated.data.problemText;
    hintText = generated.data.hintText;
    answerPath = generated.data.answerPath;
    source = 'llm';
    modelName = generated.modelName;

    logInfo({
      event: 'twin_challenge_generated',
      requestId: params.requestId,
      learnerId: params.learnerId,
      sessionId: params.sessionId,
      unitId: session.identifiedUnitId,
      model: modelName,
      promptVersion: TWIN_CHALLENGE_PROMPT_VERSION,
      latencyMs: generated.latencyMs,
      inputTokens: generated.inputTokens,
      outputTokens: generated.outputTokens,
      estimatedCostMicrousd: generated.estimatedCostMicrousd,
    });
  }

  const nowIso = new Date().toISOString();
  const id = crypto.randomUUID();
  await params.db
    .insert(twinChallenges)
    .values({
      id,
      sessionId: params.sessionId,
      learnerId: params.learnerId,
      unitId: session.identifiedUnitId,
      problemText,
      hintText,
      answerPayload: JSON.stringify(answerPath),
      revealed: 0,
      selfCheck: null,
      source,
      modelName,
      createdAt: nowIso,
      updatedAt: nowIso,
    })
    .onConflictDoNothing({ target: twinChallenges.sessionId });

  const saved = await params.db
    .select()
    .from(twinChallenges)
    .where(
      and(
        eq(twinChallenges.sessionId, params.sessionId),
        eq(twinChallenges.learnerId, params.learnerId),
      ),
    )
    .get();

  if (!saved) {
    throw new AppError({
      code: 'INTERNAL_ERROR',
      status: 500,
      title: '類題の保存に失敗しました',
      detail: 'もう一度タップして試してね。',
    });
  }

  return toPublicTwin(saved);
}

export async function revealTwinChallengeAnswer(params: {
  readonly db: WhylyDb;
  readonly learnerId: string;
  readonly sessionId: string;
}): Promise<AnswerPath> {
  const existing = await params.db
    .select()
    .from(twinChallenges)
    .where(
      and(
        eq(twinChallenges.sessionId, params.sessionId),
        eq(twinChallenges.learnerId, params.learnerId),
      ),
    )
    .get();

  if (!existing) {
    throw new AppError({
      code: 'NOT_FOUND',
      status: 404,
      title: '類題が見つかりません',
      detail: '先に「類題でもう1問チャレンジする」を開いてね。',
    });
  }

  if (existing.revealed !== 1) {
    await params.db
      .update(twinChallenges)
      .set({ revealed: 1, updatedAt: new Date().toISOString() })
      .where(
        and(eq(twinChallenges.id, existing.id), eq(twinChallenges.learnerId, params.learnerId)),
      );
  }

  return AnswerPathSchema.parse(JSON.parse(existing.answerPayload));
}

export async function updateTwinSelfCheck(params: {
  readonly db: WhylyDb;
  readonly learnerId: string;
  readonly sessionId: string;
  readonly selfCheck: TwinSelfCheck;
}): Promise<TwinChallengePublic> {
  const existing = await params.db
    .select()
    .from(twinChallenges)
    .where(
      and(
        eq(twinChallenges.sessionId, params.sessionId),
        eq(twinChallenges.learnerId, params.learnerId),
      ),
    )
    .get();

  if (!existing) {
    throw new AppError({
      code: 'NOT_FOUND',
      status: 404,
      title: '類題が見つかりません',
      detail: '先に類題を開いてからチェックしてね。',
    });
  }

  const nowIso = new Date().toISOString();
  await params.db
    .update(twinChallenges)
    .set({ selfCheck: params.selfCheck, updatedAt: nowIso })
    .where(and(eq(twinChallenges.id, existing.id), eq(twinChallenges.learnerId, params.learnerId)));

  if (params.selfCheck === 'solved') {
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

  const updated = await params.db
    .select()
    .from(twinChallenges)
    .where(and(eq(twinChallenges.id, existing.id), eq(twinChallenges.learnerId, params.learnerId)))
    .get();

  if (!updated) {
    throw new AppError({
      code: 'NOT_FOUND',
      status: 404,
      title: '類題が見つかりません',
      detail: 'もう一度ページを開き直してみてね。',
    });
  }

  return toPublicTwin(updated);
}
