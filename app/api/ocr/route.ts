import { env } from 'cloudflare:workers';
import { getDailyLimitForPlan } from '@/features/billing/domain/entitlements';
import { getLearnerPlanTier } from '@/features/billing/repositories/billing-repository';
import {
  ImageExtractionSchema,
  OcrRequestSchema,
  postProcessOcrExtraction,
} from '@/features/input/domain/ocr-schema';
import {
  OCR_PROMPT_VERSION,
  buildOcrSystemPrompt,
  buildOcrUserPrompt,
} from '@/features/input/prompts/ocr.v1';
import { IMAGE_EXTRACTION_JSON_SCHEMA } from '@/shared/ai/json-schema';
import { generateStructuredObject } from '@/shared/ai/llm-client';
import { attachGuestCookie, resolveGuestLearner } from '@/shared/auth/resolve-learner';
import { getHashedClientIpIdentifier } from '@/shared/auth/sync-and-share';
import { createDb } from '@/shared/db/client';
import { AppError, createRequestId, toProblemResponse } from '@/shared/errors/app-error';
import { logInfo } from '@/shared/logging/logger';
import { enforceAiCallGuardrails } from '@/shared/security/ai-guardrails';

export async function POST(request: Request): Promise<Response> {
  const requestId = createRequestId();
  try {
    const body = await request.json().catch(() => null);
    const parsed = OcrRequestSchema.safeParse(body);
    if (!parsed.success) {
      throw new AppError({
        code: 'VALIDATION_ERROR',
        status: 422,
        title: '画像を確認してね',
        detail: parsed.error.issues[0]?.message ?? '画像の形式が正しくありません。',
      });
    }

    const db = createDb(env.DB);
    const learner = await resolveGuestLearner(request, db);

    const planTier = await getLearnerPlanTier(db, learner.learnerId);
    const ipHash = await getHashedClientIpIdentifier(request);
    await enforceAiCallGuardrails({
      d1: env.DB,
      scope: 'ocr',
      learnerId: learner.learnerId,
      ipHash,
      planTier,
      learnerMaxPerDay: getDailyLimitForPlan('ocr', planTier),
      requestId,
    });

    // Image is processed strictly in-memory and never persisted to DB or storage
    const extracted = await generateStructuredObject({
      systemPrompt: buildOcrSystemPrompt(parsed.data.subjectId),
      userPrompt: buildOcrUserPrompt(parsed.data.subjectId),
      schema: ImageExtractionSchema,
      jsonSchema: IMAGE_EXTRACTION_JSON_SCHEMA as unknown as Record<string, unknown>,
      maxOutputTokens: 800,
      timeoutMs: 20_000,
      imageDataUrl: parsed.data.imageDataUrl,
    });

    const processed = postProcessOcrExtraction(extracted.data);

    // Log operational metrics only — never log image bytes or extracted text/PII
    logInfo({
      event: 'ocr_extracted',
      requestId,
      learnerId: learner.learnerId,
      model: extracted.modelName,
      promptVersion: OCR_PROMPT_VERSION,
      latencyMs: extracted.latencyMs,
      inputTokens: extracted.inputTokens,
      outputTokens: extracted.outputTokens,
      estimatedCostMicrousd: extracted.estimatedCostMicrousd,
      detail: `isEmpty=${processed.isEmpty},lowConf=${processed.isLowConfidence},hasDiagram=${processed.hasDiagram},piiWarn=${processed.containsPersonalInfoWarning},piiMasked=${processed.piiMasked}`,
    });

    const response = Response.json(
      {
        extractedProblemText: processed.extractedProblemText,
        extractedLearnerAttempt: processed.extractedLearnerAttempt,
        hasDiagram: processed.hasDiagram,
        confidence: processed.confidence,
        containsPersonalInfoWarning: processed.containsPersonalInfoWarning,
        isEmpty: processed.isEmpty,
        isLowConfidence: processed.isLowConfidence,
      },
      { headers: { 'x-request-id': requestId } },
    );
    return attachGuestCookie(response, learner.setCookieHeader);
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
