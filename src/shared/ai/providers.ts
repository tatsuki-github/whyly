import type { WhylyExplanation } from '@/features/explanation/domain/schema';
import { AppError } from '@/shared/errors/app-error';

export interface ProviderCallResult {
  readonly text: string;
  readonly modelName: string;
  readonly inputTokens: number;
  readonly outputTokens: number;
}

export interface GeminiCallParams {
  readonly apiKey: string;
  readonly modelName?: string;
  readonly systemPrompt: string;
  readonly userPrompt: string;
  readonly maxOutputTokens: number;
  readonly temperature?: number;
  readonly thinkingBudget?: number;
  readonly thinkingLevel?: 'MINIMAL' | 'LOW' | 'MEDIUM' | 'HIGH';
  readonly timeoutMs: number;
  readonly imageBase64?: { readonly mimeType: string; readonly data: string };
}

export interface OpenAiCallParams {
  readonly apiKey: string;
  readonly modelName?: string;
  readonly systemPrompt: string;
  readonly userPrompt: string;
  readonly maxOutputTokens: number;
  readonly temperature?: number;
  readonly timeoutMs: number;
  readonly imageDataUrl?: string;
}

export const DEFAULT_GEMINI_MODEL = 'gemini-3.5-flash-lite';
export const DEFAULT_GEMINI_JUDGE_MODEL = 'gemini-3.8-flash';
export const DEFAULT_OPENAI_MODEL = 'gpt-4o-mini';
export const DEFAULT_OPENAI_JUDGE_MODEL = 'gpt-4o';

export function extractJsonObject(rawText: string): unknown {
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

export function estimateCostMicrousd(
  modelName: string,
  inputTokens: number,
  outputTokens: number,
): number {
  if (modelName.startsWith('gemini-3.8-flash')) {
    // Introductory 2026 rates ($0.75 / $3.75 per 1M tokens)
    return Math.round(inputTokens * 0.75 + outputTokens * 3.75);
  }
  if (modelName.startsWith('gemini-3.5-flash-lite') || modelName.startsWith('gemini-2.5-flash')) {
    return Math.round(inputTokens * 0.3 + outputTokens * 2.5);
  }
  if (modelName.startsWith('gemini-2.5-pro')) {
    return Math.round(inputTokens * 1.25 + outputTokens * 10);
  }
  if (modelName.startsWith('gpt-4o-mini')) {
    return Math.round(inputTokens * 0.15 + outputTokens * 0.6);
  }
  if (modelName.startsWith('gpt-4o')) {
    return Math.round(inputTokens * 2.5 + outputTokens * 10);
  }
  // Workers AI cost estimate placeholder (neurons are billed per account quota)
  return Math.round((inputTokens + outputTokens) * 0.05);
}

export function isCorruptedArtifactText(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed.length === 0) return true;
  if (/^[{}[\]`,.;:]+$/.test(trimmed)) return true;
  if (trimmed.includes('```')) return true;
  return false;
}

export function sanitizeExplanationArtifacts(explanation: WhylyExplanation): {
  readonly explanation: WhylyExplanation;
  readonly sanitizedFields: readonly string[];
} {
  const sanitizedFields: string[] = [];

  const cleanText = (field: string, value: string, fallback: string): string => {
    const normalized = value.replace(/```(?:json)?/gi, '').trim();
    if (isCorruptedArtifactText(normalized)) {
      sanitizedFields.push(field);
      return fallback;
    }
    return normalized;
  };

  const next: WhylyExplanation = {
    ...explanation,
    misconceptionDiagnosis: {
      empathyMessage: cleanText(
        'misconceptionDiagnosis.empathyMessage',
        explanation.misconceptionDiagnosis.empathyMessage,
        'いいところに気づけたね！一緒に確認してみよう。',
      ),
      gapSummary: cleanText(
        'misconceptionDiagnosis.gapSummary',
        explanation.misconceptionDiagnosis.gapSummary,
        '途中での符号や式の見方を、次のカードで整理してみよう。',
      ),
    },
    whyExplanations: {
      analogy: {
        title: cleanText(
          'whyExplanations.analogy.title',
          explanation.whyExplanations.analogy.title,
          '身近なイメージで考えてみよう',
        ),
        body: cleanText(
          'whyExplanations.analogy.body',
          explanation.whyExplanations.analogy.body,
          '日常の場面に置きかえると、式の動きが見えやすくなるよ。',
        ),
      },
      visual: {
        ...explanation.whyExplanations.visual,
        title: cleanText(
          'whyExplanations.visual.title',
          explanation.whyExplanations.visual.title,
          '図で見てみよう',
        ),
        body: cleanText(
          'whyExplanations.visual.body',
          explanation.whyExplanations.visual.body,
          '下の図を見ながら、考え方のイメージをつかんでみよう。',
        ),
      },
      textbook: {
        ...explanation.whyExplanations.textbook,
        title: cleanText(
          'whyExplanations.textbook.title',
          explanation.whyExplanations.textbook.title,
          '教科書のルールで確認',
        ),
        body: cleanText(
          'whyExplanations.textbook.body',
          explanation.whyExplanations.textbook.body,
          '基本のきまりに当てはめて、一歩ずつ確かめてみよう。',
        ),
      },
    },
    nextStepHint: {
      firstAction: cleanText(
        'nextStepHint.firstAction',
        explanation.nextStepHint.firstAction,
        'まずは「なぜ？」の考え方を使って、最初の1行を書いてみよう。',
      ),
      checkQuestion: cleanText(
        'nextStepHint.checkQuestion',
        explanation.nextStepHint.checkQuestion,
        '元の問題に当てはめたとき、条件に合っているか確かめてみよう。',
      ),
    },
  };

  return { explanation: next, sanitizedFields };
}

export async function callGeminiJson(params: GeminiCallParams): Promise<ProviderCallResult> {
  const modelName = params.modelName ?? DEFAULT_GEMINI_MODEL;
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent`;

  const userParts: unknown[] = [{ text: params.userPrompt }];
  if (params.imageBase64) {
    userParts.push({
      inline_data: {
        mime_type: params.imageBase64.mimeType,
        data: params.imageBase64.data,
      },
    });
  }

  const generationConfig: Record<string, unknown> = {
    temperature: params.temperature ?? 0.25,
    maxOutputTokens: params.maxOutputTokens,
    responseMimeType: 'application/json',
  };

  if (params.thinkingLevel && !modelName.startsWith('gemini-2.5')) {
    generationConfig.thinkingConfig = { thinkingLevel: params.thinkingLevel };
  } else if (params.thinkingBudget !== undefined && modelName.startsWith('gemini-2.5')) {
    generationConfig.thinkingConfig = { thinkingBudget: params.thinkingBudget };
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
      generationConfig,
    }),
    signal: AbortSignal.timeout(params.timeoutMs),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    const safeDetail = errText.replace(/\s+/g, ' ').slice(0, 220);
    throw new AppError({
      code: 'EXTERNAL_ERROR',
      status: 502,
      title: 'AIサービスの呼び出しに失敗しました',
      detail: `Gemini HTTP ${res.status} (${modelName}): ${safeDetail}`,
    });
  }

  const json = (await res.json()) as {
    candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[];
    usageMetadata?: { promptTokenCount?: number; candidatesTokenCount?: number };
  };

  // Prefer non-thought text parts in case thinking mode is active
  const parts = json.candidates?.[0]?.content?.parts ?? [];
  const textPart = parts.find((p) => !p.thought && typeof p.text === 'string')?.text;
  const text = textPart ?? parts.find((p) => typeof p.text === 'string')?.text;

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

export async function callOpenAiJson(params: OpenAiCallParams): Promise<ProviderCallResult> {
  const modelName = params.modelName ?? DEFAULT_OPENAI_MODEL;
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
      temperature: params.temperature ?? 0.25,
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
