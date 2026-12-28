import { env } from 'cloudflare:workers';
import { getDailyLimitForPlan } from '@/features/billing/domain/entitlements';
import { getLearnerPlanTier } from '@/features/billing/repositories/billing-repository';
import { getSubjectMeta } from '@/features/curriculum/domain/subjects';
import {
  REPHRASE_JSON_SCHEMA,
  type RephraseOutput,
  RephraseOutputSchema,
  RephraseRequestSchema,
  detectRephraseSpoiler,
} from '@/features/explanation/domain/rephrase';
import { AnswerPathSchema, PublicExplanationSchema } from '@/features/explanation/domain/schema';
import { buildRephrasePrompts } from '@/features/explanation/prompts/rephrase.v1';
import { generateStructuredObject } from '@/shared/ai/llm-client';
import { attachGuestCookie, resolveGuestLearner } from '@/shared/auth/resolve-learner';
import { getHashedClientIpIdentifier } from '@/shared/auth/sync-and-share';
import { createDb } from '@/shared/db/client';
import { learningSessions, sessionRephrases } from '@/shared/db/schema';
import { AppError, createRequestId, toProblemResponse } from '@/shared/errors/app-error';
import { enforceAiCallGuardrails } from '@/shared/security/ai-guardrails';
import { and, eq } from 'drizzle-orm';

const SAFE_FALLBACK_REPHRASE: RephraseOutput = {
  title: 'もういちど手がかりを整理しよう',
  body: '答えはまだ秘密にしておこう。問題文に出てくる数字やキーワードを1つずつ書き出して、上の図解と照らし合わせると次の一歩が見えやすいよ。',
  checkPrompt: 'いちばん最初に確認すべき条件はどれかな？',
};

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
): Promise<Response> {
  const requestId = createRequestId();
  try {
    const { id } = await context.params;
    const body = await request.json().catch(() => null);
    const parsed = RephraseRequestSchema.safeParse(body);
    if (!parsed.success) {
      throw new AppError({
        code: 'VALIDATION_ERROR',
        status: 400,
        title: 'かみ砕きモードの指定が不正です',
        detail: '用意された3つのボタンから選んでね。',
      });
    }

    const db = createDb(env.DB);
    const learner = await resolveGuestLearner(request, db);
    const mode = parsed.data.mode;

    const session = await db
      .select({
        id: learningSessions.id,
        subjectId: learningSessions.subjectId,
        problemText: learningSessions.problemText,
        explanationPayload: learningSessions.explanationPayload,
        answerPathPayload: learningSessions.answerPathPayload,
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

    // Instant cached hit (zero LLM cost, does not consume rate limit)
    const cached = await db
      .select({
        payloadJson: sessionRephrases.payloadJson,
        modelName: sessionRephrases.modelName,
      })
      .from(sessionRephrases)
      .where(and(eq(sessionRephrases.sessionId, id), eq(sessionRephrases.mode, mode)))
      .get();

    if (cached) {
      const output = RephraseOutputSchema.parse(JSON.parse(cached.payloadJson));
      const response = Response.json(
        { mode, ...output, cached: true, modelName: cached.modelName },
        { headers: { 'x-request-id': requestId } },
      );
      return attachGuestCookie(response, learner.setCookieHeader);
    }

    const planTier = await getLearnerPlanTier(db, learner.learnerId);
    const ipHash = await getHashedClientIpIdentifier(request);
    await enforceAiCallGuardrails({
      d1: env.DB,
      scope: 'rephrase',
      learnerId: learner.learnerId,
      ipHash,
      planTier,
      learnerMaxPerDay: getDailyLimitForPlan('rephrase', planTier),
      requestId,
    });

    const subject = getSubjectMeta(session.subjectId);
    const explanation = PublicExplanationSchema.parse(JSON.parse(session.explanationPayload));
    const answerPath = AnswerPathSchema.parse(JSON.parse(session.answerPathPayload));

    const firstPrompts = buildRephrasePrompts({
      subjectId: subject.id,
      mode,
      problemText: session.problemText,
      existingAnalogyTitle: explanation.whyExplanations.analogy.title,
      existingAnalogyBody: explanation.whyExplanations.analogy.body,
      existingTextbookBody: explanation.whyExplanations.textbook.body,
    });

    let result = await generateStructuredObject({
      systemPrompt: firstPrompts.systemPrompt,
      userPrompt: firstPrompts.userPrompt,
      schema: RephraseOutputSchema,
      jsonSchema: REPHRASE_JSON_SCHEMA,
      maxOutputTokens: 600,
      timeoutMs: 18_000,
      subjectId: subject.id,
    });

    let finalOutput: RephraseOutput = result.data;
    let finalModelName = result.modelName;

    if (detectRephraseSpoiler(finalOutput, answerPath.finalAnswerTex)) {
      const retryPrompts = buildRephrasePrompts({
        subjectId: subject.id,
        mode,
        problemText: session.problemText,
        existingAnalogyTitle: explanation.whyExplanations.analogy.title,
        existingAnalogyBody: explanation.whyExplanations.analogy.body,
        existingTextbookBody: explanation.whyExplanations.textbook.body,
        stricterNoSpoiler: true,
      });
      result = await generateStructuredObject({
        systemPrompt: retryPrompts.systemPrompt,
        userPrompt: retryPrompts.userPrompt,
        schema: RephraseOutputSchema,
        jsonSchema: REPHRASE_JSON_SCHEMA,
        maxOutputTokens: 600,
        timeoutMs: 18_000,
        subjectId: subject.id,
      });
      if (detectRephraseSpoiler(result.data, answerPath.finalAnswerTex)) {
        finalOutput = SAFE_FALLBACK_REPHRASE;
        finalModelName = 'spoiler-guard-fallback';
      } else {
        finalOutput = result.data;
        finalModelName = result.modelName;
      }
    }

    await db
      .insert(sessionRephrases)
      .values({
        sessionId: id,
        mode,
        learnerId: learner.learnerId,
        payloadJson: JSON.stringify(finalOutput),
        modelName: finalModelName,
        createdAt: new Date().toISOString(),
      })
      .onConflictDoNothing();

    const response = Response.json(
      { mode, ...finalOutput, cached: false, modelName: finalModelName },
      { headers: { 'x-request-id': requestId } },
    );
    return attachGuestCookie(response, learner.setCookieHeader);
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
