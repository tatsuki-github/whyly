import { SAMPLE_PROBLEMS_SEED } from '@/features/curriculum/data/samples.seed';
import { CURATED_TWINS_BY_SAMPLE_ID } from '@/features/twin-challenge/data/curated-twins';
import { TwinChallengeGeneratedSchema } from '@/features/twin-challenge/domain/schema';
import katex from 'katex';
import { describe, expect, it } from 'vitest';

function extractMathExpressions(text: string): string[] {
  const results: string[] = [];
  const regex = /\$([^$\n]+)\$/g;
  for (let m = regex.exec(text); m !== null; m = regex.exec(text)) {
    if (m[1]) results.push(m[1].trim());
  }
  return results;
}

describe('CURATED_TWINS_BY_SAMPLE_ID quality gate', () => {
  it('covers every single curated library problem (495/495)', () => {
    for (const sp of SAMPLE_PROBLEMS_SEED) {
      expect(CURATED_TWINS_BY_SAMPLE_ID[sp.id], `Missing twin for ${sp.id}`).toBeDefined();
    }
    expect(Object.keys(CURATED_TWINS_BY_SAMPLE_ID)).toHaveLength(SAMPLE_PROBLEMS_SEED.length);
  });

  for (const [sampleId, twin] of Object.entries(CURATED_TWINS_BY_SAMPLE_ID)) {
    it(`passes schema, KaTeX, and hint no-spoiler checks for ${sampleId}`, () => {
      const parsed = TwinChallengeGeneratedSchema.safeParse(twin);
      expect(parsed.success).toBe(true);

      const allTex = [
        ...extractMathExpressions(twin.problemText),
        ...extractMathExpressions(twin.hintText),
        ...twin.answerPath.steps.flatMap(extractMathExpressions),
        twin.answerPath.finalAnswerTex,
      ];
      for (const tex of allTex) {
        expect(() => katex.renderToString(tex, { throwOnError: true, trust: false })).not.toThrow();
      }

      // Hint must never embed the exact finalAnswerTex string
      expect(twin.hintText.replace(/\s+/g, '')).not.toContain(
        twin.answerPath.finalAnswerTex.replace(/\s+/g, ''),
      );
    });
  }
});
