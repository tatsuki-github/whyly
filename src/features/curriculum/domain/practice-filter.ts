import { SUBJECT_IDS, SUBJECT_META, type SubjectId } from '@/features/curriculum/domain/subjects';
import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';

export type SubjectFilter = 'all' | SubjectId;
export type GradeFilter = 'all' | 7 | 8 | 9;
export type DomainCategoryFilter = string;

export const SUBJECT_FILTER_OPTIONS: readonly {
  readonly value: SubjectFilter;
  readonly label: string;
}[] = [
  { value: 'all', label: '全教科' },
  ...SUBJECT_IDS.map((id) => ({ value: id, label: SUBJECT_META[id].shortName })),
];

export const GRADE_FILTER_OPTIONS: readonly {
  readonly value: GradeFilter;
  readonly label: string;
}[] = [
  { value: 'all', label: 'すべて' },
  { value: 7, label: '中1' },
  { value: 8, label: '中2' },
  { value: 9, label: '中3' },
];

export function getCategoryOptionsForSubject(
  items: readonly SampleProblemRecord[],
  subject: SubjectFilter,
): readonly string[] {
  if (subject !== 'all') {
    return ['all', ...SUBJECT_META[subject].domainCategories];
  }
  const seen = new Set<string>();
  for (const item of items) {
    seen.add(item.domainCategory);
  }
  return ['all', ...seen];
}

export function filterPracticeProblems(
  items: readonly SampleProblemRecord[],
  grade: GradeFilter,
  category: DomainCategoryFilter,
  subject: SubjectFilter = 'all',
): readonly SampleProblemRecord[] {
  return items.filter((item) => {
    if (subject !== 'all' && item.subjectId !== subject) return false;
    if (grade !== 'all' && item.gradeLevel !== grade) return false;
    if (category !== 'all' && item.domainCategory !== category) return false;
    return true;
  });
}

export function countBySubject(
  items: readonly SampleProblemRecord[],
): Readonly<Record<SubjectFilter, number>> {
  const counts: Record<SubjectFilter, number> = {
    all: items.length,
    math: 0,
    english: 0,
    science: 0,
    social: 0,
    japanese: 0,
  };
  for (const item of items) {
    if (item.subjectId in counts) {
      counts[item.subjectId as SubjectId] += 1;
    }
  }
  return counts;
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
