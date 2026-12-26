import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';
import { describe, expect, it } from 'vitest';
import {
  countByGrade,
  countBySubject,
  filterPracticeProblems,
  getCategoryOptionsForSubject,
} from './practice-filter';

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
    subjectId: 'english',
    unitId: 'eng_j2_gerund',
    unitTitle: '動名詞',
    gradeLevel: 8,
    domainCategory: '文法',
    title: 'enjoy',
    problemText: 'I enjoy reading.',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: null,
    displayOrder: 2,
  },
  {
    id: 'p3',
    subjectId: 'social',
    unitId: 'soc_j2_meiji_restoration',
    unitTitle: '明治維新',
    gradeLevel: 8,
    domainCategory: '歴史',
    title: '廃藩置県',
    problemText: '廃藩置県の目的',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: null,
    displayOrder: 3,
  },
];

describe('filterPracticeProblems', () => {
  it('returns all items when subject, grade, and category are all', () => {
    expect(filterPracticeProblems(MOCK_ITEMS, 'all', 'all', 'all')).toHaveLength(3);
  });

  it('filters by subject, grade, and category together', () => {
    expect(filterPracticeProblems(MOCK_ITEMS, 'all', 'all', 'english').map((i) => i.id)).toEqual([
      'p2',
    ]);
    expect(filterPracticeProblems(MOCK_ITEMS, 8, '歴史', 'social').map((i) => i.id)).toEqual([
      'p3',
    ]);
    expect(filterPracticeProblems(MOCK_ITEMS, 7, '歴史', 'social')).toEqual([]);
  });

  it('counts items per subject and grade level', () => {
    expect(countBySubject(MOCK_ITEMS)).toEqual({
      all: 3,
      math: 1,
      english: 1,
      science: 0,
      social: 1,
      japanese: 0,
    });
    expect(countByGrade(MOCK_ITEMS)).toEqual({ all: 3, 7: 1, 8: 2, 9: 0 });
  });

  it('returns dynamic category options for selected subject', () => {
    expect(getCategoryOptionsForSubject(MOCK_ITEMS, 'english')).toEqual([
      'all',
      '文法',
      '読解・表現',
    ]);
    expect(getCategoryOptionsForSubject(MOCK_ITEMS, 'social')).toEqual([
      'all',
      '地理',
      '歴史',
      '公民',
    ]);
  });
});
