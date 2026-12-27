import { env } from 'cloudflare:workers';
import type { SubjectId } from '@/features/curriculum/domain/subjects';
import {
  DEFAULT_GEMINI_JUDGE_MODEL,
  DEFAULT_GEMINI_MODEL,
  DEFAULT_OPENAI_MODEL,
  type ProviderCallResult,
  callGeminiJson,
  callOpenAiJson,
  estimateCostMicrousd,
  extractJsonObject,
  normalizeCompareTablePayload,
  normalizeOutOfScopeExplanation,
} from '@/shared/ai/providers';
import { getOptionalSecrets } from '@/shared/config/runtime-env';
import { AppError } from '@/shared/errors/app-error';
import { logWarn } from '@/shared/logging/logger';
import type { z } from 'zod';

export interface StructuredGenerationResult<T> {
  readonly data: T;
  readonly modelName: string;
  readonly latencyMs: number;
  readonly inputTokens: number;
  readonly outputTokens: number;
  readonly estimatedCostMicrousd: number;
}

async function callWorkersAiJson(params: {
  readonly systemPrompt: string;
  readonly userPrompt: string;
  readonly jsonSchema: Record<string, unknown>;
  readonly maxOutputTokens: number;
  readonly useLooseJsonObject?: boolean;
}): Promise<ProviderCallResult> {
  const modelName = env.WORKERS_AI_MODEL || '@cf/meta/llama-3.3-70b-instruct-fp8-fast';
  const runner = env.AI as unknown as {
    run: (model: string, input: Record<string, unknown>) => Promise<unknown>;
  };

  const responseFormat = params.useLooseJsonObject
    ? { type: 'json_object' }
    : { type: 'json_schema', json_schema: params.jsonSchema };

  const raw = await runner.run(modelName, {
    messages: [
      { role: 'system', content: params.systemPrompt },
      { role: 'user', content: params.userPrompt },
    ],
    max_tokens: params.maxOutputTokens,
    temperature: 0.25,
    response_format: responseFormat,
  });

  const payload = raw as {
    response?: unknown;
    usage?: { prompt_tokens?: number; completion_tokens?: number };
  };
  const text =
    typeof payload?.response === 'string'
      ? payload.response
      : payload?.response !== undefined
        ? JSON.stringify(payload.response)
        : '';

  if (!text) {
    throw new AppError({
      code: 'LLM_INVALID_OUTPUT',
      status: 502,
      title: 'AIからの応答を読み取れませんでした',
      detail: 'Empty response from Workers AI',
    });
  }

  return {
    text,
    modelName,
    inputTokens: payload.usage?.prompt_tokens ?? 0,
    outputTokens: payload.usage?.completion_tokens ?? 0,
  };
}

interface ProviderAttempt {
  readonly label: string;
  readonly run: (userPrompt: string) => Promise<ProviderCallResult>;
}

export async function generateStructuredObject<T>(params: {
  readonly systemPrompt: string;
  readonly userPrompt: string;
  readonly schema: z.ZodType<T>;
  readonly jsonSchema: Record<string, unknown>;
  readonly maxOutputTokens?: number;
  readonly timeoutMs?: number;
  readonly imageDataUrl?: string;
  readonly subjectId?: SubjectId;
}): Promise<StructuredGenerationResult<T>> {
  const startedAt = Date.now();
  const secrets = getOptionalSecrets();
  const geminiKey = secrets.GEMINI_API_KEY ?? secrets.GOOGLE_GENERATIVE_AI_API_KEY;
  const openAiKey = secrets.OPENAI_API_KEY;
  const maxOutputTokens = params.maxOutputTokens ?? 2500;
  const timeoutMs = params.timeoutMs ?? (params.imageDataUrl ? 20_000 : 12_000);

  let imageBase64: { mimeType: string; data: string } | undefined;
  if (params.imageDataUrl) {
    const match = params.imageDataUrl.match(/^data:(image\/(?:jpeg|png|webp));base64,(.+)$/);
    if (match?.[1] && match?.[2]) {
      imageBase64 = { mimeType: match[1], data: match[2] };
    }
  }

  const attempts: ProviderAttempt[] = [];

  if (geminiKey) {
    const primaryModel: string = env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL;
    attempts.push({
      label: `gemini:${primaryModel}`,
      run: (userPrompt) =>
        callGeminiJson({
          apiKey: geminiKey,
          modelName: primaryModel,
          systemPrompt: params.systemPrompt,
          userPrompt,
          maxOutputTokens,
          thinkingLevel: 'MINIMAL',
          thinkingBudget: 0,
          timeoutMs,
          imageBase64,
        }),
    });

    if (primaryModel !== DEFAULT_GEMINI_JUDGE_MODEL) {
      attempts.push({
        label: `gemini:${DEFAULT_GEMINI_JUDGE_MODEL}`,
        run: (userPrompt) =>
          callGeminiJson({
            apiKey: geminiKey,
            modelName: DEFAULT_GEMINI_JUDGE_MODEL,
            systemPrompt: params.systemPrompt,
            userPrompt,
            maxOutputTokens,
            thinkingLevel: 'LOW',
            timeoutMs,
            imageBase64,
          }),
      });
    }
  }

  if (openAiKey) {
    attempts.push({
      label: `openai:${DEFAULT_OPENAI_MODEL}`,
      run: (userPrompt) =>
        callOpenAiJson({
          apiKey: openAiKey,
          modelName: DEFAULT_OPENAI_MODEL,
          systemPrompt: params.systemPrompt,
          userPrompt,
          maxOutputTokens,
          timeoutMs,
          imageDataUrl: params.imageDataUrl,
        }),
    });
  }

  if (!params.imageDataUrl) {
    attempts.push({
      label: 'workers-ai:json_schema',
      run: (userPrompt) =>
        callWorkersAiJson({
          systemPrompt: params.systemPrompt,
          userPrompt,
          jsonSchema: params.jsonSchema,
          maxOutputTokens: Math.min(maxOutputTokens, 1800),
          useLooseJsonObject: false,
        }),
    });
    attempts.push({
      label: 'workers-ai:json_object',
      run: (userPrompt) =>
        callWorkersAiJson({
          systemPrompt: params.systemPrompt,
          userPrompt,
          jsonSchema: params.jsonSchema,
          maxOutputTokens: Math.min(maxOutputTokens, 1800),
          useLooseJsonObject: true,
        }),
    });
  } else if (attempts.length === 0) {
    throw new AppError({
      code: 'EXTERNAL_ERROR',
      status: 503,
      title: '画像読み取り機能は準備中です',
      detail:
        '現在、マルチモーダルAPIキー（GEMINI_API_KEY または OPENAI_API_KEY）が未設定のため、テキストで問題を入力してね！',
    });
  }

  let lastError: unknown;
  const failedProviders: string[] = [];
  for (let i = 0; i < attempts.length; i += 1) {
    const step = attempts[i];
    if (!step) continue;
    const attemptStartedAt = Date.now();

    try {
      const promptForAttempt =
        i === 0
          ? params.userPrompt
          : `${params.userPrompt}\n\n[重要] 必ず必須フィールドを全て満たし、余分なテキストなしで有効なJSONオブジェクトのみ返してください。`;

      const result = await step.run(promptForAttempt);
      const rawJson = normalizeCompareTablePayload(
        normalizeOutOfScopeExplanation(extractJsonObject(result.text), params.subjectId),
      );
      const parsed = params.schema.parse(rawJson);
      const latencyMs = Date.now() - startedAt;

      if (failedProviders.length > 0) {
        logWarn({
          event: 'llm_fallback_used',
          requestId: 'internal',
          model: result.modelName,
          latencyMs,
          detail: `failed=${failedProviders.join(',')}`,
        });
      }

      return {
        data: parsed,
        modelName: result.modelName,
        latencyMs,
        inputTokens: result.inputTokens,
        outputTokens: result.outputTokens,
        estimatedCostMicrousd: estimateCostMicrousd(
          result.modelName,
          result.inputTokens,
          result.outputTokens,
        ),
      };
    } catch (err) {
      if (err instanceof AppError && (err.status === 503 || err.status === 429)) {
        throw err;
      }
      const errMsg = err instanceof Error ? err.message.slice(0, 400) : String(err).slice(0, 400);
      const reason =
        err instanceof DOMException && err.name === 'TimeoutError'
          ? 'timeout'
          : /HTTP 429/i.test(errMsg)
            ? 'http_429'
            : /HTTP 5\d\d/i.test(errMsg)
              ? 'http_5xx'
              : /HTTP 4\d\d/i.test(errMsg)
                ? 'http_4xx'
                : err instanceof Error && err.name === 'ZodError'
                  ? 'schema'
                  : /JSON/i.test(errMsg)
                    ? 'json'
                    : 'other';
      failedProviders.push(`${step.label}(${reason})`);
      console.warn(
        JSON.stringify({
          level: 'warn',
          event: 'llm_attempt_failed',
          attempt: i,
          provider: step.label,
          reason,
          elapsedMs: Date.now() - attemptStartedAt,
          errorMessage: errMsg,
        }),
      );
      lastError = err;
    }
  }

  if (lastError instanceof DOMException && lastError.name === 'TimeoutError') {
    throw new AppError({
      code: 'LLM_TIMEOUT',
      status: 504,
      title: '解説の作成に時間がかかりすぎました',
      detail: '少しだけ時間をおいてもう一度試してね。サンプル問題はすぐに体験できるよ！',
    });
  }

  throw new AppError({
    code: 'LLM_INVALID_OUTPUT',
    status: 502,
    title: 'うまく解説を組み立てられませんでした',
    detail:
      lastError instanceof Error
        ? '別の書き方でもう一度送ってみてね。'
        : 'AIの出力検証に失敗しました。',
  });
}
