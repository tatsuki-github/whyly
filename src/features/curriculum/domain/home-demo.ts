import type { SubjectId } from '@/features/curriculum/domain/subjects';
import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';

export const HOME_MATH_DEMO_IDS = [
  'sample_j1_signed_sub',
  'sample_j1_linear_eq',
  'sample_j2_linear_func',
  'sample_j3_quadratic_eq',
] as const;

export function selectHomeDemoSamples(
  allSamples: readonly SampleProblemRecord[],
  subjectId: SubjectId,
  maxCount = 4,
): readonly SampleProblemRecord[] {
  const bySubject = allSamples.filter((s) => s.subjectId === subjectId);
  if (subjectId === 'math') {
    const idSet = new Set<string>(HOME_MATH_DEMO_IDS);
    const curated = bySubject.filter((s) => idSet.has(s.id));
    if (curated.length > 0) {
      return curated.slice(0, maxCount);
    }
  }
  return bySubject.slice(0, maxCount);
}
