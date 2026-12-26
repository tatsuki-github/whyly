import { describe, expect, it } from 'vitest';
import { computeExplanationCacheKey, normalizeMathText } from './cache-key';

describe('normalizeMathText', () => {
  it('normalizes full-width digits, symbols, and whitespace', () => {
    expect(normalizeMathText('　３ｘ　−　５　＝　１０  ')).toBe('3x - 5 = 10');
  });

  it('handles empty or whitespace-only input safely', () => {
    expect(normalizeMathText('   \n\t  ')).toBe('');
  });

  it('unifies multiplication and division symbols', () => {
    expect(normalizeMathText('6 × 4 ÷ 2')).toBe('6 * 4 / 2');
  });
});

describe('computeExplanationCacheKey', () => {
  it('produces identical hash for full-width vs half-width equivalent problems', async () => {
    const k1 = await computeExplanationCacheKey({
      subjectId: 'math',
      problemText: '2x + 3 = 11',
      stuckType: 'stuck_midway',
      promptVersion: 'why-card-v1',
    });
    const k2 = await computeExplanationCacheKey({
      subjectId: 'math',
      problemText: '  ２Ｘ ＋ ３ ＝ １１ ',
      stuckType: 'stuck_midway',
      promptVersion: 'why-card-v1',
    });
    expect(k1).toBe(k2);
    expect(k1).toMatch(/^[0-9a-f]{64}$/);
  });

  it('changes hash when stuckType or promptVersion differs', async () => {
    const base = {
      subjectId: 'math',
      problemText: '2x + 3 = 11',
      stuckType: 'stuck_midway' as const,
      promptVersion: 'why-card-v1',
    };
    const kBase = await computeExplanationCacheKey(base);
    const kOtherStuck = await computeExplanationCacheKey({
      ...base,
      stuckType: 'dont_understand_problem',
    });
    const kOtherVersion = await computeExplanationCacheKey({
      ...base,
      promptVersion: 'why-card-v2',
    });
    expect(kBase).not.toBe(kOtherStuck);
    expect(kBase).not.toBe(kOtherVersion);
  });
});
