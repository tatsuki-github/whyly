import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';
import { describe, expect, it } from 'vitest';
import { classifySpacedReviewInterval, pickSpacedRecommendations } from './spaced-learning';

function makeSample(
  id: string,
  unitId: string,
  subjectId: string,
  gradeLevel: number,
  displayOrder: number,
  mextAspect: 'knowledge' | 'thinking' = 'thinking',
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
    mextAspect,
    difficulty: 2,
    displayOrder,
  };
}

describe('spaced-learning domain helpers', () => {
  const now = new Date('2026-12-27T12:00:00.000Z');
  const samples = [
    makeSample('m_eq_1', 'j1_eq', 'math', 7, 1, 'knowledge'),
    makeSample('m_eq_2', 'j1_eq', 'math', 7, 2, 'thinking'),
    makeSample('m_fn_1', 'j2_fn', 'math', 8, 3, 'thinking'),
    makeSample('m_fn_2', 'j2_fn', 'math', 8, 4, 'knowledge'),
    makeSample('m_geo_1', 'j2_geo', 'math', 8, 5, 'thinking'),
    makeSample('sci_ohm_1', 'sci_ohm', 'science', 8, 6, 'thinking'),
    makeSample('eng_inf_1', 'eng_inf', 'english', 8, 7, 'knowledge'),
  ];

  it('classifies spaced repetition windows accurately', () => {
    expect(classifySpacedReviewInterval('2026-12-27T08:00:00.000Z', now)).toBeNull();
    expect(classifySpacedReviewInterval('2026-12-26T10:00:00.000Z', now)).toEqual({
      kind: 'spaced_1d',
      daysAgo: 1,
    });
    expect(classifySpacedReviewInterval('2026-12-24T00:00:00.000Z', now)).toEqual({
      kind: 'spaced_3d',
      daysAgo: 3,
    });
    expect(classifySpacedReviewInterval('2026-12-19T00:00:00.000Z', now)).toEqual({
      kind: 'spaced_7d',
      daysAgo: 8,
    });
    expect(classifySpacedReviewInterval('2026-12-01T00:00:00.000Z', now)).toEqual({
      kind: 'spaced_14d',
      daysAgo: 26,
    });
  });

  it('prioritizes learner needs_review and spaced due items before interleaved & cross-subject slots', () => {
    const picked = pickSpacedRecommendations({
      allSamples: samples,
      currentSampleId: 'm_fn_1',
      currentUnitId: 'j2_fn',
      currentSubjectId: 'math',
      currentGradeLevel: 8,
      currentAspect: 'thinking',
      historyEntries: [
        {
          sampleProblemId: 'm_eq_1',
          lastStudiedAt: '2026-12-20T00:00:00.000Z',
          status: 'completed',
        },
        {
          sampleProblemId: 'sci_ohm_1',
          lastStudiedAt: '2026-12-27T11:00:00.000Z',
          status: 'needs_review',
        },
      ],
      unitNav: {
        backProblems: [],
        nextProblems: [
          {
            unitId: 'sci_ohm',
            subjectId: 'science',
            gradeLevel: 8,
            unitTitle: 'オームの法則',
            strength: 1,
            reasonTemplate: '割合・比例を使う',
            sampleProblemId: 'sci_ohm_1',
            sampleProblemTitle: 'オームの法則',
            isCrossSubject: true,
          },
        ],
      },
      now,
      limit: 3,
    });

    expect(picked).toHaveLength(3);
    expect(picked[0]?.sample.id).toBe('sci_ohm_1');
    expect(picked[0]?.reason).toBe('needs_review');
    expect(picked[1]?.sample.subjectId).toBe('math');
    expect(picked[1]?.sample.unitId).not.toBe('j2_fn');
    expect(picked[1]?.reason).toBe('interleaved');
    expect(picked.some((p) => p.sample.id === 'm_fn_1')).toBe(false);
    expect(picked[2]?.reason).toBe('cross_subject');
  });

  it('falls back cleanly for first-time learners with aspect transfer, interleaving, and cross-subject connection', () => {
    const picked = pickSpacedRecommendations({
      allSamples: samples,
      currentSampleId: 'm_fn_1',
      currentUnitId: 'j2_fn',
      currentSubjectId: 'math',
      currentGradeLevel: 8,
      currentAspect: 'thinking',
      unitNav: {
        backProblems: [],
        nextProblems: [
          {
            unitId: 'sci_ohm',
            subjectId: 'science',
            gradeLevel: 8,
            unitTitle: 'オームの法則',
            strength: 1,
            reasonTemplate: '比例を使う',
            sampleProblemId: 'sci_ohm_1',
            sampleProblemTitle: 'オームの法則',
            isCrossSubject: true,
          },
        ],
      },
      now,
      limit: 3,
    });

    expect(picked).toHaveLength(3);
    expect(picked[0]?.sample.id).toBe('m_fn_2');
    expect(picked[0]?.reason).toBe('aspect_transfer');
    expect(picked[1]?.reason).toBe('interleaved');
    expect(picked[2]?.sample.id).toBe('sci_ohm_1');
    expect(picked[2]?.reason).toBe('cross_subject');
  });
});
