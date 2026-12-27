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

  it('covers 100% of junior-high units across all 5 subjects (168 units / 504 problems) with 6 diagram kinds', () => {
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
    expect(SAMPLE_PROBLEMS_SEED).toHaveLength(504);

    const coveredUnits = new Set(SAMPLE_PROBLEMS_SEED.map((s) => s.unitId));
    const juniorHighUnits = UNITS_SEED.filter((u) => u.gradeLevel >= 7);
    expect(juniorHighUnits).toHaveLength(168);
    const missing = juniorHighUnits.filter((u) => !coveredUnits.has(u.id)).map((u) => u.id);
    expect(missing).toEqual([]);

    const expectedBySubject = {
      math: { units: 35, problems: 105, knowledge: 35 },
      english: { units: 33, problems: 99, knowledge: 33 },
      science: { units: 34, problems: 102, knowledge: 34 },
      social: { units: 33, problems: 99, knowledge: 33 },
      japanese: { units: 33, problems: 99, knowledge: 33 },
    } as const;
    for (const subj of ['math', 'english', 'science', 'social', 'japanese'] as const) {
      const expected = expectedBySubject[subj];
      const subUnits = juniorHighUnits.filter((u) => u.subjectId === subj);
      const subProblems = SAMPLE_PROBLEMS_SEED.filter((s) => s.subjectId === subj);
      expect(subUnits).toHaveLength(expected.units);
      expect(subProblems).toHaveLength(expected.problems);
      expect(subProblems.filter((s) => s.mextAspect === 'knowledge')).toHaveLength(
        expected.knowledge,
      );
    }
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
