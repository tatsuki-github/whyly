import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';

export type GradeFilter = 'all' | 7 | 8 | 9;
export type DomainCategoryFilter = 'all' | '数と式' | '関数' | '図形' | 'データの活用';

export const GRADE_FILTER_OPTIONS: readonly {
  readonly value: GradeFilter;
  readonly label: string;
}[] = [
  { value: 'all', label: 'すべて' },
  { value: 7, label: '中1' },
  { value: 8, label: '中2' },
  { value: 9, label: '中3' },
];

export const CATEGORY_FILTER_OPTIONS: readonly {
  readonly value: DomainCategoryFilter;
  readonly label: string;
}[] = [
  { value: 'all', label: '全分野' },
  { value: '数と式', label: '数と式' },
  { value: '関数', label: '関数' },
  { value: '図形', label: '図形' },
  { value: 'データの活用', label: 'データの活用' },
];

export function filterPracticeProblems(
  items: readonly SampleProblemRecord[],
  grade: GradeFilter,
  category: DomainCategoryFilter,
): readonly SampleProblemRecord[] {
  return items.filter((item) => {
    if (grade !== 'all' && item.gradeLevel !== grade) return false;
    if (category !== 'all' && item.domainCategory !== category) return false;
    return true;
  });
}

export function countByGrade(
  items: readonly SampleProblemRecord[],
): Readonly<Record<GradeFilter, number>> {
  let g7 = 0;
  let g8 = 0;
  let g9 = 0;
  for (const item of items) {
    if (item.gradeLevel === 7) g7 += 1;
    else if (item.gradeLevel === 8) g8 += 1;
    else if (item.gradeLevel === 9) g9 += 1;
  }
  return { all: items.length, 7: g7, 8: g8, 9: g9 };
}
