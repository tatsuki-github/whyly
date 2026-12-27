import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';
import { describe, expect, it } from 'vitest';
import { formatElapsedTimer, selectStudySetProblems } from './plus-study';

function makeSample(
  id: string,
  unitId: string,
  subjectId: string,
  gradeLevel: number,
  displayOrder: number,
): SampleProblemRecord {
  return {
    id,
    unitId,
    unitTitle: `単元 ${unitId}`,
    subjectId,
    gradeLevel,
    domainCategory: '分野',
    title: `問題 ${id}`,
    problemText: `本文 ${id}`,
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: null,
    mextAspect: 'thinking',
    difficulty: 2,
    displayOrder,
  };
}

describe('plus-study domain helpers', () => {
  const samples = [
    makeSample('m1', 'u_m1', 'math', 8, 1),
    makeSample('m2', 'u_m1', 'math', 8, 2),
    makeSample('m3', 'u_m2', 'math', 8, 3),
    makeSample('s1', 'u_s1', 'science', 8, 4),
    makeSample('e1', 'u_e1', 'english', 7, 5),
    makeSample('j1', 'u_j1', 'japanese', 9, 6),
  ];

  it('prioritizes pinned+review, then review, then pinned, spreading across units', () => {
    const picked = selectStudySetProblems({
      samples,
      pinnedUnitIds: ['u_m1', 'u_s1'],
      needsReviewSampleIds: new Set(['m2', 'j1']),
      limit: 5,
    });
    expect(picked.map((p) => p.id)).toEqual(['m2', 'j1', 's1', 'm3', 'e1']);

    const allSix = selectStudySetProblems({
      samples,
      pinnedUnitIds: ['u_m1', 'u_s1'],
      needsReviewSampleIds: new Set(['m2', 'j1']),
      limit: 6,
    });
    expect(allSix.map((p) => p.id)).toEqual(['m2', 'j1', 's1', 'm3', 'e1', 'm1']);
  });

  it('filters by subject and grade cleanly when provided', () => {
    const picked = selectStudySetProblems({
      samples,
      pinnedUnitIds: [],
      needsReviewSampleIds: new Set(),
      subjectId: 'math',
      gradeLevel: 8,
      limit: 2,
    });
    expect(picked.map((p) => p.id)).toEqual(['m1', 'm3']);
  });

  it('formats elapsed timer mm:ss safely', () => {
    expect(formatElapsedTimer(-5)).toBe('00:00');
    expect(formatElapsedTimer(42)).toBe('00:42');
    expect(formatElapsedTimer(125)).toBe('02:05');
  });
});
