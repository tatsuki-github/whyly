import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';
import { describe, expect, it } from 'vitest';
import {
  MAX_PINNED_UNITS,
  parsePinnedUnitIds,
  pickDailyReviewQueue,
  togglePinnedUnit,
} from './exam-scope';

function makeSample(
  id: string,
  unitId: string,
  subjectId: string,
  displayOrder: number,
): SampleProblemRecord {
  return {
    id,
    subjectId,
    unitId,
    unitTitle: `単元 ${unitId}`,
    gradeLevel: 8,
    domainCategory: '関数',
    title: `問題 ${id}`,
    problemText: `本文 ${id}`,
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: null,
    mextAspect: 'thinking',
    difficulty: 2,
    displayOrder,
  };
}

describe('exam-scope persistence helpers', () => {
  it('parses valid unit IDs safely, deduplicates, drops invalid tokens, and enforces max limit', () => {
    expect(parsePinnedUnitIds(null)).toEqual([]);
    expect(parsePinnedUnitIds('{invalid-json')).toEqual([]);
    expect(parsePinnedUnitIds('{"not":"array"}')).toEqual([]);
    expect(
      parsePinnedUnitIds(
        JSON.stringify([
          'j2_linear_function',
          'j2_linear_function',
          '../evil',
          123,
          'sci_j2_ohms_law',
        ]),
      ),
    ).toEqual(['j2_linear_function', 'sci_j2_ohms_law']);

    const many = Array.from({ length: MAX_PINNED_UNITS + 10 }, (_, i) => `unit_${i}`);
    expect(parsePinnedUnitIds(JSON.stringify(many))).toHaveLength(MAX_PINNED_UNITS);
  });

  it('toggles pinned unit IDs immutably and caps at MAX_PINNED_UNITS', () => {
    const start = ['j1_proportion'];
    const added = togglePinnedUnit(start, 'sci_j2_ohms_law');
    expect(added).toEqual(['j1_proportion', 'sci_j2_ohms_law']);
    expect(start).toEqual(['j1_proportion']);

    const removed = togglePinnedUnit(added, 'j1_proportion');
    expect(removed).toEqual(['sci_j2_ohms_law']);
  });
});

describe('pickDailyReviewQueue', () => {
  const samples = [
    makeSample('p_math_a1', 'u_math_a', 'math', 1),
    makeSample('p_math_a2', 'u_math_a', 'math', 2),
    makeSample('p_sci_b1', 'u_sci_b', 'science', 3),
    makeSample('p_eng_c1', 'u_eng_c', 'english', 4),
    makeSample('p_soc_d1', 'u_soc_d', 'social', 5),
    makeSample('p_jpn_e1', 'u_jpn_e', 'japanese', 6),
  ];

  it('returns empty list when there is no review/in-progress item and no pinned units', () => {
    expect(pickDailyReviewQueue(samples, {}, [])).toEqual([]);
    expect(
      pickDailyReviewQueue(samples, { p_math_a1: 'completed', p_sci_b1: 'completed' }, []),
    ).toEqual([]);
  });

  it('prioritizes exam-scoped needs_review, then needs_review, then exam in_progress/unstarted, spreading across units', () => {
    const queue = pickDailyReviewQueue(
      samples,
      {
        p_math_a1: 'needs_review',
        p_math_a2: 'needs_review',
        p_sci_b1: 'needs_review',
        p_eng_c1: 'in_progress',
        p_soc_d1: 'completed',
      },
      ['u_sci_b', 'u_jpn_e'],
      3,
    );

    expect(queue.map((q) => q.sample.id)).toEqual(['p_sci_b1', 'p_math_a1', 'p_eng_c1']);
    expect(queue[0]?.reason).toBe('exam_review');
    expect(queue[1]?.reason).toBe('needs_review');
    expect(queue[2]?.reason).toBe('in_progress');
  });

  it('fills queue from pinned exam-scope unstarted units when learner has no review logs yet', () => {
    const queue = pickDailyReviewQueue(samples, {}, ['u_math_a', 'u_sci_b', 'u_jpn_e'], 3);
    expect(queue.map((q) => q.sample.id)).toEqual(['p_math_a1', 'p_sci_b1', 'p_jpn_e1']);
    expect(queue.every((q) => q.reason === 'exam_unstarted')).toBe(true);
  });
});
