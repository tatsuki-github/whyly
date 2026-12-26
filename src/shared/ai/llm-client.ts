import { env } from 'cloudflare:workers';
import { getOptionalSecrets } from '@/shared/config/runtime-env';
import { AppError } from '@/shared/errors/app-error';
import type { z } from 'zod';

export interface StructuredGenerationResult<T> {
  readonly data: T;
  readonly modelName: string;
  readonly latencyMs: number;
  readonly inputTokens: number;
  readonly outputTokens: number;
  readonly estimatedCostMicrousd: number;
}

function extractJsonObject(rawText: string): unknown {
  const trimmed = rawText.trim();
  const fencedMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fencedMatch?.[1] ? fencedMatch[1].trim() : trimmed;
  try {
    return JSON.parse(candidate);
  } catch {
    const start = candidate.indexOf('{');
    const end = candidate.lastIndexOf('}');
    if (start >= 0 && end > start) {
      return JSON.parse(candidate.slice(start, end + 1));
    }
    throw new Error('Response did not contain valid JSON');
  }
}

function estimateCostMicrousd(
  modelName: string,
  inputTokens: number,
  outputTokens: number,
): number {
  if (modelName.startsWith('gemini-2.5-flash')) {
    return Math.round(inputTokens * 0.3 + outputTokens * 2.5);
  }
  if (modelName.startsWith('gpt-4o-mini')) {
    return Math.round(inputTokens * 0.15 + outputTokens * 0.6);
  }
  // Workers AI cost estimate placeholder (neurons are billed per account quota)
  return Math.round((inputTokens + outputTokens) * 0.05);
}

async function callGeminiJson(params: {
  readonly apiKey: string;
  readonly systemPrompt: string;
  readonly userPrompt: string;
  readonly maxOutputTokens: number;
  readonly timeoutMs: number;
  readonly imageBase64?: { readonly mimeType: string; readonly data: string };
}): Promise<{ text: string; modelName: string; inputTokens: number; outputTokens: number }> {
  const modelName = 'gemini-2.5-flash';
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent`;

  const userParts: unknown[] = [{ text: params.userPrompt }];
  if (params.imageBase64) {
    userParts.push({
      inline_data: {
        mime_type: params.imageBase64.mimeType,
        data: params.imageBase64.data,
      },
    });
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-goog-api-key': params.apiKey,
    },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: params.systemPrompt }] },
      contents: [{ role: 'user', parts: userParts }],
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: params.maxOutputTokens,
        responseMimeType: 'application/json',
      },
    }),
    signal: AbortSignal.timeout(params.timeoutMs),
  });

  if (!res.ok) {
    throw new AppError({
      code: 'EXTERNAL_ERROR',
      status: 502,
      title: 'AIサービスの呼び出しに失敗しました',
      detail: `Gemini HTTP ${res.status}`,
    });
  }

  const json = (await res.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
    usageMetadata?: { promptTokenCount?: number; candidatesTokenCount?: number };
  };

  const text = json.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new AppError({
      code: 'LLM_INVALID_OUTPUT',
      status: 502,
      title: 'AIからの応答を読み取れませんでした',
      detail: 'Empty response from Gemini',
    });
  }

  return {
    text,
    modelName,
    inputTokens: json.usageMetadata?.promptTokenCount ?? 0,
    outputTokens: json.usageMetadata?.candidatesTokenCount ?? 0,
  };
}

async function callOpenAiJson(params: {
  readonly apiKey: string;
  readonly systemPrompt: string;
  readonly userPrompt: string;
  readonly maxOutputTokens: number;
  readonly timeoutMs: number;
  readonly imageDataUrl?: string;
}): Promise<{ text: string; modelName: string; inputTokens: number; outputTokens: number }> {
  const modelName = 'gpt-4o-mini';
  const userContent = params.imageDataUrl
    ? [
        { type: 'text', text: params.userPrompt },
        { type: 'image_url', image_url: { url: params.imageDataUrl } },
      ]
    : params.userPrompt;

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${params.apiKey}`,
    },
    body: JSON.stringify({
      model: modelName,
      temperature: 0.3,
      max_tokens: params.maxOutputTokens,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: params.systemPrompt },
        { role: 'user', content: userContent },
      ],
    }),
    signal: AbortSignal.timeout(params.timeoutMs),
  });

  if (!res.ok) {
    throw new AppError({
      code: 'EXTERNAL_ERROR',
      status: 502,
      title: 'AIサービスの呼び出しに失敗しました',
      detail: `OpenAI HTTP ${res.status}`,
    });
  }

  const json = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
    usage?: { prompt_tokens?: number; completion_tokens?: number };
  };
  const text = json.choices?.[0]?.message?.content;
  if (!text) {
    throw new AppError({
      code: 'LLM_INVALID_OUTPUT',
      status: 502,
      title: 'AIからの応答を読み取れませんでした',
      detail: 'Empty response from OpenAI',
    });
  }

  return {
    text,
    modelName,
    inputTokens: json.usage?.prompt_tokens ?? 0,
    outputTokens: json.usage?.completion_tokens ?? 0,
  };
}

async function callWorkersAiJson(params: {
  readonly systemPrompt: string;
  readonly userPrompt: string;
  readonly jsonSchema: Record<string, unknown>;
  readonly maxOutputTokens: number;
  readonly useLooseJsonObject?: boolean;
}): Promise<{ text: string; modelName: string; inputTokens: number; outputTokens: number }> {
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

export async function generateStructuredObject<T>(params: {
  readonly systemPrompt: string;
  readonly userPrompt: string;
  readonly schema: z.ZodType<T>;
  readonly jsonSchema: Record<string, unknown>;
  readonly maxOutputTokens?: number;
  readonly timeoutMs?: number;
  readonly imageDataUrl?: string;
}): Promise<StructuredGenerationResult<T>> {
  const startedAt = Date.now();
  const secrets = getOptionalSecrets();
  const geminiKey = secrets.GEMINI_API_KEY ?? secrets.GOOGLE_GENERATIVE_AI_API_KEY;
  const openAiKey = secrets.OPENAI_API_KEY;
  const maxOutputTokens = params.maxOutputTokens ?? 1800;
  const timeoutMs = params.timeoutMs ?? 25_000;

  let imageBase64: { mimeType: string; data: string } | undefined;
  if (params.imageDataUrl) {
    const match = params.imageDataUrl.match(/^data:(image\/(?:jpeg|png|webp));base64,(.+)$/);
    if (match?.[1] && match?.[2]) {
      imageBase64 = { mimeType: match[1], data: match[2] };
    }
  }

  // Bounded retry (max 2 attempts total) on schema mismatch
  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const promptForAttempt =
        attempt === 0
          ? params.userPrompt
          : `${params.userPrompt}\n\n[重要] 前回の出力はJSONスキーマ不一致でした。必ず必須フィールドを全て満たし、余分なテキストなしで有効なJSONオブジェクトのみ返してください。`;

      let result: { text: string; modelName: string; inputTokens: number; outputTokens: number };

      if (geminiKey) {
        result = await callGeminiJson({
          apiKey: geminiKey,
          systemPrompt: params.systemPrompt,
          userPrompt: promptForAttempt,
          maxOutputTokens,
          timeoutMs,
          imageBase64,
        });
      } else if (openAiKey) {
        result = await callOpenAiJson({
          apiKey: openAiKey,
          systemPrompt: params.systemPrompt,
          userPrompt: promptForAttempt,
          maxOutputTokens,
          timeoutMs,
          imageDataUrl: params.imageDataUrl,
        });
      } else if (params.imageDataUrl) {
        throw new AppError({
          code: 'EXTERNAL_ERROR',
          status: 503,
          title: '画像読み取り機能は準備中です',
          detail:
            '現在、マルチモーダルAPIキー（GEMINI_API_KEY または OPENAI_API_KEY）が未設定のため、テキストで問題を入力してね！',
        });
      } else {
        result = await callWorkersAiJson({
          systemPrompt: params.systemPrompt,
          userPrompt: promptForAttempt,
          jsonSchema: params.jsonSchema,
          maxOutputTokens,
          useLooseJsonObject: attempt > 0,
        });
      }

      const rawJson = extractJsonObject(result.text);
      const parsed = params.schema.parse(rawJson);
      const latencyMs = Date.now() - startedAt;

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
      if (err instanceof DOMException && err.name === 'TimeoutError') {
        throw new AppError({
          code: 'LLM_TIMEOUT',
          status: 504,
          title: '解説の作成に時間がかかりすぎました',
          detail: '少しだけ時間をおいてもう一度試してね。サンプル問題はすぐに体験できるよ！',
        });
      }
      console.warn(
        JSON.stringify({
          level: 'warn',
          event: 'llm_attempt_failed',
          attempt,
          errorMessage:
            err instanceof Error ? err.message.slice(0, 400) : String(err).slice(0, 400),
        }),
      );
      lastError = err;
    }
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
