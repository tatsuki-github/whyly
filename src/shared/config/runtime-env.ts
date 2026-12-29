import { env } from 'cloudflare:workers';
import { AppError } from '@/shared/errors/app-error';

interface OptionalSecrets {
  readonly SESSION_SECRET?: string;
  readonly GEMINI_API_KEY?: string;
  readonly GOOGLE_GENERATIVE_AI_API_KEY?: string;
  readonly OPENAI_API_KEY?: string;
}

export function getOptionalSecrets(): OptionalSecrets {
  const raw = env as unknown as Record<string, unknown>;
  const readStr = (key: string): string | undefined => {
    const v = raw[key];
    return typeof v === 'string' && v.trim().length > 0 ? v.trim() : undefined;
  };
  return {
    SESSION_SECRET: readStr('SESSION_SECRET'),
    GEMINI_API_KEY: readStr('GEMINI_API_KEY'),
    GOOGLE_GENERATIVE_AI_API_KEY: readStr('GOOGLE_GENERATIVE_AI_API_KEY'),
    OPENAI_API_KEY: readStr('OPENAI_API_KEY'),
  };
}

export function requireSessionSecret(): string {
  const secret = getOptionalSecrets().SESSION_SECRET;
  if (!secret || secret.length < 24) {
    throw new AppError({
      code: 'INTERNAL_ERROR',
      status: 500,
      title: 'サーバー設定が不足しています',
      detail: 'SESSION_SECRET が未設定です。管理者に確認してください。',
    });
  }
  return secret;
}

export function getActiveLlmProviderName(): 'gemini' | 'openai' | 'workers-ai' {
  const secrets = getOptionalSecrets();
  if (secrets.GEMINI_API_KEY || secrets.GOOGLE_GENERATIVE_AI_API_KEY) return 'gemini';
  if (secrets.OPENAI_API_KEY) return 'openai';
  return 'workers-ai';
}
