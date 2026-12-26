import { env } from 'cloudflare:workers';
import { ImageExtractionSchema, OcrRequestSchema } from '@/features/input/domain/ocr-schema';
import { IMAGE_EXTRACTION_JSON_SCHEMA } from '@/shared/ai/json-schema';
import { generateStructuredObject } from '@/shared/ai/llm-client';
import { attachGuestCookie, resolveGuestLearner } from '@/shared/auth/resolve-learner';
import { createDb } from '@/shared/db/client';
import { AppError, createRequestId, toProblemResponse } from '@/shared/errors/app-error';
import { logInfo } from '@/shared/logging/logger';
import { enforceDailyRateLimit } from '@/shared/security/rate-limit';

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

    await enforceDailyRateLimit({
      d1: env.DB,
      scope: 'ocr',
      identifier: learner.learnerId,
      maxPerDay: 15,
    });

    // Image is processed strictly in-memory and never persisted to DB or storage
    const extracted = await generateStructuredObject({
      systemPrompt:
        'あなたはノートや問題集の写真から中学数学の問題文と生徒の途中式を正確に文字起こしするアシスタントです。氏名・学校名・顔など個人情報が写っている場合は containsPersonalInfoWarning を true にして、テキストには含めないでください。JSONのみ返してください。',
      userPrompt: 'この画像に写っている数学の問題文と途中式（あれば）を文字起こししてください。',
      schema: ImageExtractionSchema,
      jsonSchema: IMAGE_EXTRACTION_JSON_SCHEMA as unknown as Record<string, unknown>,
      maxOutputTokens: 800,
      timeoutMs: 20_000,
      imageDataUrl: parsed.data.imageDataUrl,
    });

    logInfo({
      event: 'ocr_extracted',
      requestId,
      learnerId: learner.learnerId,
      model: extracted.modelName,
      latencyMs: extracted.latencyMs,
    });

    const response = Response.json(extracted.data, {
      headers: { 'x-request-id': requestId },
    });
    return attachGuestCookie(response, learner.setCookieHeader);
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
