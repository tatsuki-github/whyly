import type { StuckType } from './schema';

/**
 * Normalizes math problem text for deterministic cache keys:
 * - NFKC converts full-width digits/letters/symbols to half-width
 * - Unifies minus/dash variants and collapses whitespace
 */
export function normalizeMathText(input: string): string {
  return input
    .normalize('NFKC')
    .replace(/[−ー―–—]/g, '-')
    .replace(/[×✕]/g, '*')
    .replace(/[÷]/g, '/')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function computeExplanationCacheKey(params: {
  readonly subjectId: string;
  readonly problemText: string;
  readonly stuckType: StuckType;
  readonly promptVersion: string;
}): Promise<string> {
  const canonical = [
    params.subjectId,
    normalizeMathText(params.problemText),
    params.stuckType,
    params.promptVersion,
  ].join('|');
  return sha256Hex(canonical);
}
