import { getDailyLimitForPlan } from '@/features/billing/domain/entitlements';
import { getLearnerPlanTier } from '@/features/billing/repositories/billing-repository';
import type { PrerequisiteTraceItem } from '@/features/curriculum/domain/dag';
import { type SubjectId, getDefaultUnitIdForSubject } from '@/features/curriculum/domain/subjects';
import {
  getPrerequisiteTrace,
  getUnitById,
  listUnitsBySubject,
} from '@/features/curriculum/repositories/unit-repository';
import { computeExplanationCacheKey } from '@/features/explanation/domain/cache-key';
import type {
  CreateSessionRequest,
  PublicExplanation,
  WhylyExplanation,
} from '@/features/explanation/domain/schema';
import { WhylyExplanationSchema } from '@/features/explanation/domain/schema';
import { detectSpoilerLeaks } from '@/features/explanation/domain/spoiler-guard';
import {
  WHY_CARD_PROMPT_VERSION,
  buildWhyCardSystemPrompt,
  buildWhyCardUserPrompt,
} from '@/features/explanation/prompts/why-card.v1';
import { WHYLY_EXPLANATION_JSON_SCHEMA } from '@/shared/ai/json-schema';
import { generateStructuredObject } from '@/shared/ai/llm-client';
import { sanitizeExplanationArtifacts } from '@/shared/ai/providers';
import type { WhylyDb } from '@/shared/db/client';
import { explanationCache, learningSessions, stumbleLogs } from '@/shared/db/schema';
import { logInfo, logWarn } from '@/shared/logging/logger';
import { enforceAiCallGuardrails } from '@/shared/security/ai-guardrails';
import { detectAndMaskPii } from '@/shared/security/pii-guard';
import { and, eq, gt, sql } from 'drizzle-orm';

export function stripAnswerPath(full: WhylyExplanation): PublicExplanation {
  const { answerPath: _hidden, ...publicPart } = full;
  return publicPart;
}

export interface CreatedSessionResult {
  readonly sessionId: string;
  readonly cacheHit: boolean;
  readonly latencyMs: number;
  readonly piiMasked: boolean;
  readonly unitId: string;
  readonly prerequisites: readonly PrerequisiteTraceItem[];
}

function sanitizeSpoilersIfNeeded(
  explanation: WhylyExplanation,
  requestId: string,
  subjectId: SubjectId = 'math',
): WhylyExplanation {
  const leaks = detectSpoilerLeaks(explanation);
  if (leaks.length === 0) return explanation;

  logWarn({
    event: 'spoiler_leak_detected',
    requestId,
    unitId: explanation.identifiedUnitId,
    detail: leaks.map((l) => `${l.location}: ${l.reason}`).join('; '),
  });

  // Safe deterministic softening for card fields flagged by the guard
  const leakedLocations = new Set(leaks.map((l) => l.location));
  const hasLeak = (prefix: string): boolean =>
    [...leakedLocations].some((loc) => loc === prefix || loc.startsWith(`${prefix}.`));
  const isMath = subjectId === 'math';

  return {
    ...explanation,
    misconceptionDiagnosis: hasLeak('misconceptionDiagnosis')
      ? {
          ...explanation.misconceptionDiagnosis,
          gapSummary: isMath
            ? '途中での符号や関係の捉え方を、次のカードで一緒に確認してみよう。'
            : 'ポイントの整理や条件の見分け方を、次のカードで一緒に確認してみよう。',
        }
      : explanation.misconceptionDiagnosis,
    keyFocusPoints: explanation.keyFocusPoints.map((pt, idx) =>
      leakedLocations.has(`keyFocusPoints[${idx}].explanation`) ||
      leakedLocations.has(`keyFocusPoints[${idx}].title`)
        ? {
            title: 'ルールやしくみを見直そう',
            explanation: '答えを先に追わず、どのルールや背景が関わっているかを1つ確かめよう。',
          }
        : pt,
    ),
    whyExplanations: {
      analogy: hasLeak('whyExplanations.analogy')
        ? {
            title: '身近なイメージで考えてみよう',
            body: isMath
              ? '天秤のように左右のつり合いを保ちながら、同じ操作をくり返すと見通しがよくなるよ。'
              : '身近な場面や役割分担に置き換えてみると、仕組みがつながりやすくなるよ。',
          }
        : explanation.whyExplanations.analogy,
      visual: hasLeak('whyExplanations.visual')
        ? {
            ...explanation.whyExplanations.visual,
            body: '下の図や表を見ながら、ポイントの違いをイメージしてみよう。',
          }
        : explanation.whyExplanations.visual,
      textbook: {
        ...explanation.whyExplanations.textbook,
        body: leakedLocations.has('whyExplanations.textbook.body')
          ? '基本のルールや定義を一般的な形で確認してから、自分の問題にあてはめてみよう。'
          : explanation.whyExplanations.textbook.body,
        formulaTex: leakedLocations.has('whyExplanations.textbook.formulaTex')
          ? null
          : explanation.whyExplanations.textbook.formulaTex,
      },
    },
    nextStepHint: hasLeak('nextStepHint')
      ? {
          firstAction: '上の「なぜ？」の考え方を使って、自分で最初のポイントを選んでみよう。',
          checkQuestion: '問題文の条件に合っているか、もう1回確かめてみない？',
        }
      : explanation.nextStepHint,
  };
}

export async function createExplanationSession(params: {
  readonly d1: D1Database;
  readonly db: WhylyDb;
  readonly learnerId: string;
  readonly ipHash: string;
  readonly requestId: string;
  readonly input: CreateSessionRequest;
}): Promise<CreatedSessionResult> {
  const startedAt = Date.now();
  const piiProblem = detectAndMaskPii(params.input.problemText);
  const piiAttempt = params.input.learnerAttemptText
    ? detectAndMaskPii(params.input.learnerAttemptText)
    : null;

  const cleanProblemText = piiProblem.maskedText;
  const cleanAttemptText = piiAttempt?.maskedText ?? null;
  // Ephemeral in-memory image for diagram/graph problems; NEVER persisted to DB, cache, or logs.
  const diagramImageDataUrl = params.input.diagramImageDataUrl;
  const hasDiagramImage = Boolean(diagramImageDataUrl);

  const cacheKey = await computeExplanationCacheKey({
    subjectId: params.input.subjectId,
    problemText: cleanProblemText,
    stuckType: params.input.stuckType,
    promptVersion: WHY_CARD_PROMPT_VERSION,
  });

  const nowIso = new Date().toISOString();
  // Skip cache read/write when an image is attached so identical texts with different diagrams never collide.
  const cached = hasDiagramImage
    ? undefined
    : await params.db
        .select()
        .from(explanationCache)
        .where(and(eq(explanationCache.cacheKey, cacheKey), gt(explanationCache.expiresAt, nowIso)))
        .get();

  let fullExplanation: WhylyExplanation;
  let modelName: string;
  let cacheHit = false;
  let latencyMs: number;
  let estimatedCostMicrousd = 0;

  if (cached) {
    const parsed = WhylyExplanationSchema.safeParse(JSON.parse(cached.payloadJson));
    if (parsed.success) {
      fullExplanation = parsed.data;
      modelName = cached.modelName;
      cacheHit = true;
      latencyMs = Date.now() - startedAt;

      await params.db
        .update(explanationCache)
        .set({ hitCount: sql`${explanationCache.hitCount} + 1` })
        .where(eq(explanationCache.cacheKey, cacheKey));
    } else {
      throw new Error('Cached explanation failed schema validation');
    }
  } else {
    // Only count non-cached LLM calls against the learner's daily limit
    const planTier = await getLearnerPlanTier(params.db, params.learnerId);
    await enforceAiCallGuardrails({
      d1: params.d1,
      scope: 'explain',
      learnerId: params.learnerId,
      ipHash: params.ipHash,
      planTier,
      learnerMaxPerDay: getDailyLimitForPlan('explain', planTier),
      requestId: params.requestId,
    });

    const catalogUnits = await listUnitsBySubject(params.db, params.input.subjectId);
    const validUnitIds = new Set(catalogUnits.map((u) => u.id));
    const systemPrompt = buildWhyCardSystemPrompt(catalogUnits, params.input.subjectId);
    const userPrompt = buildWhyCardUserPrompt({
      problemText: cleanProblemText,
      stuckType: params.input.stuckType,
      learnerAttemptText: cleanAttemptText ?? undefined,
      hasAttachedImage: hasDiagramImage,
    });

    const generated = await generateStructuredObject({
      systemPrompt,
      userPrompt,
      schema: WhylyExplanationSchema,
      jsonSchema: WHYLY_EXPLANATION_JSON_SCHEMA as unknown as Record<string, unknown>,
      maxOutputTokens: 2500,
      timeoutMs: hasDiagramImage ? 20_000 : 12_000,
      imageDataUrl: diagramImageDataUrl,
      subjectId: params.input.subjectId,
    });

    // Guard: ensure identifiedUnitId exists in DB units catalog for the selected subject
    const fallbackUnitId = getDefaultUnitIdForSubject(params.input.subjectId);
    const safeUnitId = validUnitIds.has(generated.data.identifiedUnitId)
      ? generated.data.identifiedUnitId
      : fallbackUnitId;

    const artifactClean = sanitizeExplanationArtifacts({
      ...generated.data,
      identifiedUnitId: safeUnitId,
    });
    if (artifactClean.sanitizedFields.length > 0) {
      logWarn({
        event: 'explanation_artifact_sanitized',
        requestId: params.requestId,
        unitId: safeUnitId,
        detail: artifactClean.sanitizedFields.join(', '),
      });
    }

    fullExplanation = sanitizeSpoilersIfNeeded(
      artifactClean.explanation,
      params.requestId,
      params.input.subjectId,
    );
    modelName = generated.modelName;
    latencyMs = generated.latencyMs;
    estimatedCostMicrousd = generated.estimatedCostMicrousd;

    if (!hasDiagramImage) {
      const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString();
      await params.db
        .insert(explanationCache)
        .values({
          cacheKey,
          subjectId: params.input.subjectId,
          identifiedUnitId: fullExplanation.identifiedUnitId,
          promptVersion: WHY_CARD_PROMPT_VERSION,
          modelName,
          payloadJson: JSON.stringify(fullExplanation),
          hitCount: 0,
          createdAt: nowIso,
          expiresAt,
        })
        .onConflictDoNothing();
    }

    logInfo({
      event: 'explanation_generated',
      requestId: params.requestId,
      learnerId: params.learnerId,
      unitId: fullExplanation.identifiedUnitId,
      model: modelName,
      promptVersion: WHY_CARD_PROMPT_VERSION,
      cacheHit: false,
      latencyMs,
      inputTokens: generated.inputTokens,
      outputTokens: generated.outputTokens,
      estimatedCostMicrousd,
      ...(hasDiagramImage ? { detail: 'hasDiagramImage=true' } : {}),
    });
  }

  const unitExists = await getUnitById(params.db, fullExplanation.identifiedUnitId);
  const identifiedUnitId = unitExists
    ? unitExists.id
    : getDefaultUnitIdForSubject(params.input.subjectId);
  const prerequisites = await getPrerequisiteTrace(params.d1, identifiedUnitId, 3);

  const sessionId = crypto.randomUUID();
  const publicPayload = stripAnswerPath({ ...fullExplanation, identifiedUnitId });

  await params.db.insert(learningSessions).values({
    id: sessionId,
    learnerId: params.learnerId,
    subjectId: params.input.subjectId,
    sampleProblemId: params.input.sampleProblemId ?? null,
    inputMode: params.input.inputMode,
    problemText: cleanProblemText,
    stuckType: params.input.stuckType,
    learnerAttemptText: cleanAttemptText,
    identifiedUnitId,
    explanationPayload: JSON.stringify(publicPayload),
    answerPathPayload: JSON.stringify(fullExplanation.answerPath),
    maxRevealedStep: 1,
    preferredStyle: null,
    revealedAnswerPath: 0,
    promptVersion: WHY_CARD_PROMPT_VERSION,
    modelName,
    cacheHit: cacheHit ? 1 : 0,
    latencyMs,
    estimatedCostMicrousd,
    createdAt: nowIso,
    updatedAt: nowIso,
  });

  if (prerequisites.length > 0 && !fullExplanation.isOutOfScope) {
    const primaryPrereq = prerequisites[0];
    if (primaryPrereq) {
      await params.db.insert(stumbleLogs).values({
        id: crypto.randomUUID(),
        learnerId: params.learnerId,
        sessionId,
        currentUnitId: identifiedUnitId,
        rootCauseUnitId: primaryPrereq.id,
        stuckType: params.input.stuckType,
        resolved: 0,
        createdAt: nowIso,
      });
    }
  }

  if (cacheHit) {
    logInfo({
      event: 'explanation_cache_hit',
      requestId: params.requestId,
      learnerId: params.learnerId,
      sessionId,
      unitId: identifiedUnitId,
      model: modelName,
      promptVersion: WHY_CARD_PROMPT_VERSION,
      cacheHit: true,
      latencyMs,
    });
  }

  return {
    sessionId,
    cacheHit,
    latencyMs,
    piiMasked: piiProblem.hasPotentialPii || Boolean(piiAttempt?.hasPotentialPii),
    unitId: identifiedUnitId,
    prerequisites,
  };
}
