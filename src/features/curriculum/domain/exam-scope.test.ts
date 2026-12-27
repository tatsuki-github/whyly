import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';
import { describe, expect, it } from 'vitest';
import {
  MAX_PINNED_UNITS,
  MAX_SHARED_SCOPE_UNITS,
  buildExamScopeSharePath,
  computeExamCountdown,
  isValidExamDate,
  mergePinnedUnitIds,
  parsePinnedUnitIds,
  parseSharedScopeParams,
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

describe('exam countdown and shareable scope links', () => {
  it('validates real calendar YYYY-MM-DD dates and computes calm countdown states', () => {
    expect(isValidExamDate('2027-01-20')).toBe(true);
    expect(isValidExamDate('2028-02-29')).toBe(true);
    expect(isValidExamDate('2027-02-29')).toBe(false);
    expect(isValidExamDate('2027-13-01')).toBe(false);
    expect(isValidExamDate('not-a-date')).toBe(false);

    expect(computeExamCountdown('2027-01-10', '2026-12-27')).toEqual({
      kind: 'upcoming',
      daysLeft: 14,
      label: 'あと 14 日',
    });
    expect(computeExamCountdown('2026-12-27', '2026-12-27')).toEqual({
      kind: 'today',
      daysLeft: 0,
      label: '今日がテスト日',
    });
    expect(computeExamCountdown('2026-12-25', '2026-12-27')).toEqual({
      kind: 'past',
      daysPast: 2,
      label: 'テストおつかれさま',
    });
    expect(computeExamCountdown('invalid', '2026-12-27')).toBeNull();
  });

  it('builds and parses /scope URLs safely with deduplication and cap', () => {
    const path = buildExamScopeSharePath(
      ['j2_linear_function', '../evil', 'j2_linear_function', 'sci_j1_pressure'],
      '2027-01-20',
    );
    expect(path).toBe('/scope?units=j2_linear_function%2Csci_j1_pressure&exam=2027-01-20');

    const parsed = parseSharedScopeParams({
      units: 'j2_linear_function,BAD,sci_j1_pressure,j2_linear_function',
      exam: '2027-01-20',
    });
    expect(parsed).toEqual({
      unitIds: ['j2_linear_function', 'sci_j1_pressure'],
      examDate: '2027-01-20',
    });

    const tooMany = Array.from({ length: MAX_SHARED_SCOPE_UNITS + 5 }, (_, i) => `u_${i}`);
    expect(parseSharedScopeParams({ units: tooMany.join(',') }).unitIds).toHaveLength(
      MAX_SHARED_SCOPE_UNITS,
    );
    expect(
      parseSharedScopeParams({ units: 'j2_box_plot', exam: '2027-02-30' }).examDate,
    ).toBeNull();
    expect(buildExamScopeSharePath([])).toBe('/practice');
  });

  it('merges incoming unit IDs without overwriting existing pins', () => {
    expect(mergePinnedUnitIds(['a', 'b'], ['b', 'c', '../x'])).toEqual(['a', 'b', 'c']);
    const full = Array.from({ length: MAX_PINNED_UNITS }, (_, i) => `existing_${i}`);
    expect(mergePinnedUnitIds(full, ['new_one'])).toHaveLength(MAX_PINNED_UNITS);
  });
});
