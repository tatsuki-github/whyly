import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';
import { describe, expect, it } from 'vitest';
import { countByGrade, filterPracticeProblems } from './practice-filter';

const MOCK_ITEMS: readonly SampleProblemRecord[] = [
  {
    id: 'p1',
    subjectId: 'math',
    unitId: 'j1_linear_equations',
    unitTitle: '一次方程式と移項',
    gradeLevel: 7,
    domainCategory: '数と式',
    title: '中1方程式',
    problemText: '2x + 3 = 11',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: null,
    displayOrder: 1,
  },
  {
    id: 'p2',
    subjectId: 'math',
    unitId: 'j2_probability',
    unitTitle: '確率と樹形図',
    gradeLevel: 8,
    domainCategory: 'データの活用',
    title: '中2確率',
    problemText: 'さいころ2個',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: null,
    displayOrder: 2,
  },
  {
    id: 'p3',
    subjectId: 'math',
    unitId: 'j3_pythagorean',
    unitTitle: '三平方の定理',
    gradeLevel: 9,
    domainCategory: '図形',
    title: '中3三平方',
    problemText: '3cm と 4cm',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: null,
    displayOrder: 3,
  },
];

describe('filterPracticeProblems', () => {
  it('returns all items when grade and category are all', () => {
    expect(filterPracticeProblems(MOCK_ITEMS, 'all', 'all')).toHaveLength(3);
  });

  it('filters by grade level', () => {
    expect(filterPracticeProblems(MOCK_ITEMS, 7, 'all').map((i) => i.id)).toEqual(['p1']);
    expect(filterPracticeProblems(MOCK_ITEMS, 8, 'all').map((i) => i.id)).toEqual(['p2']);
  });

  it('filters by grade and domain category together, returning empty array when no match', () => {
    expect(filterPracticeProblems(MOCK_ITEMS, 9, '図形').map((i) => i.id)).toEqual(['p3']);
    expect(filterPracticeProblems(MOCK_ITEMS, 7, 'データの活用')).toEqual([]);
  });

  it('counts items per grade level', () => {
    expect(countByGrade(MOCK_ITEMS)).toEqual({ all: 3, 7: 1, 8: 1, 9: 1 });
  });
});
