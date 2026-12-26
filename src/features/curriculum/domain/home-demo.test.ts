import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';
import { describe, expect, it } from 'vitest';
import { HOME_MATH_DEMO_IDS, selectHomeDemoSamples } from './home-demo';

function makeSample(id: string, subjectId: string, displayOrder: number): SampleProblemRecord {
  return {
    id,
    subjectId,
    unitId: `${subjectId}_unit_${displayOrder}`,
    unitTitle: `単元 ${id}`,
    gradeLevel: 7,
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

describe('selectHomeDemoSamples', () => {
  const samples: readonly SampleProblemRecord[] = [
    makeSample('sample_j1_signed_sub', 'math', 1),
    makeSample('sample_j1_linear_eq', 'math', 2),
    makeSample('sample_j2_linear_func', 'math', 3),
    makeSample('sample_j3_quadratic_eq', 'math', 4),
    makeSample('sample_math_extra', 'math', 5),
    makeSample('sample_eng_1', 'english', 19),
    makeSample('sample_eng_2', 'english', 20),
    makeSample('sample_eng_3', 'english', 21),
    makeSample('sample_soc_1', 'social', 25),
    makeSample('sample_soc_2', 'social', 26),
    makeSample('sample_soc_3', 'social', 27),
  ];

  it('returns the 4 curated core math demo samples in display order without mutating input', () => {
    const snapshot = [...samples];
    const selected = selectHomeDemoSamples(samples, 'math');
    expect(selected.map((s) => s.id)).toEqual([...HOME_MATH_DEMO_IDS]);
    expect(samples).toEqual(snapshot);
  });

  it('returns up to 4 samples for non-math subjects in order', () => {
    expect(selectHomeDemoSamples(samples, 'english').map((s) => s.id)).toEqual([
      'sample_eng_1',
      'sample_eng_2',
      'sample_eng_3',
    ]);
    expect(selectHomeDemoSamples(samples, 'social').map((s) => s.id)).toEqual([
      'sample_soc_1',
      'sample_soc_2',
      'sample_soc_3',
    ]);
  });

  it('falls back to first 4 math samples if curated IDs are absent', () => {
    const custom = [
      makeSample('m1', 'math', 1),
      makeSample('m2', 'math', 2),
      makeSample('m3', 'math', 3),
      makeSample('m4', 'math', 4),
      makeSample('m5', 'math', 5),
    ];
    expect(selectHomeDemoSamples(custom, 'math').map((s) => s.id)).toEqual([
      'm1',
      'm2',
      'm3',
      'm4',
    ]);
  });
});
