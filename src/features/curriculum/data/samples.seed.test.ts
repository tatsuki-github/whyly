import { WhylyExplanationSchema } from '@/features/explanation/domain/schema';
import {
  detectSpoilerLeaks,
  validateLatexExpressions,
} from '@/features/explanation/domain/spoiler-guard';
import { describe, expect, it } from 'vitest';
import { SAMPLE_PROBLEMS_SEED } from './samples.seed';
import { UNITS_SEED } from './units.seed';

describe('SAMPLE_PROBLEMS_SEED quality gate', () => {
  const unitIds = new Set(UNITS_SEED.map((u) => u.id));

  it('has 6 distinct diagram kinds across all 30 curated samples', () => {
    const kinds = new Set(
      SAMPLE_PROBLEMS_SEED.map((s) => s.explanation.whyExplanations.visual.diagram.kind),
    );
    expect(kinds).toEqual(
      new Set([
        'number_line',
        'balance_scale',
        'coordinate_plane',
        'step_flow',
        'compare_table',
        'timeline',
      ]),
    );
    expect(SAMPLE_PROBLEMS_SEED).toHaveLength(30);
  });

  for (const sample of SAMPLE_PROBLEMS_SEED) {
    it(`passes schema, unit reference, spoiler, and KaTeX checks for ${sample.id}`, () => {
      const parsed = WhylyExplanationSchema.safeParse(sample.explanation);
      expect(parsed.success).toBe(true);
      expect(unitIds.has(sample.unitId)).toBe(true);
      expect(unitIds.has(sample.explanation.identifiedUnitId)).toBe(true);
      expect(detectSpoilerLeaks(sample.explanation)).toEqual([]);
      expect(validateLatexExpressions(sample.explanation)).toEqual([]);
    });
  }
});
