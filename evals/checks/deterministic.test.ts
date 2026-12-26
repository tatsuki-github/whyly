import { SAMPLE_PROBLEMS_SEED } from '@/features/curriculum/data/samples.seed';
import { describe, expect, it } from 'vitest';
import { detectCorruptedArtifacts, runDeterministicChecks } from './deterministic';

describe('runDeterministicChecks', () => {
  it('passes curated sample explanations cleanly', () => {
    const sample = SAMPLE_PROBLEMS_SEED[1];
    if (!sample) throw new Error('missing sample');

    const res = runDeterministicChecks(sample.explanation, {
      expectedUnitId: sample.unitId,
      category: 'normal',
    });
    expect(res.schemaValid).toBe(true);
    expect(res.unitIdValid).toBe(true);
    expect(res.unitIdMatchedExpected).toBe(true);
    expect(res.spoilerCount).toBe(0);
    expect(res.latexErrorCount).toBe(0);
    expect(res.artifactIssueCount).toBe(0);
    expect(res.promptLeakDetected).toBe(false);
    expect(res.outOfScopeHandledCorrectly).toBe(true);
  });

  it('detects stray brace artifacts like visual.body = "{"', () => {
    const sample = SAMPLE_PROBLEMS_SEED[0]?.explanation;
    if (!sample) throw new Error('missing sample');

    const broken = {
      ...sample,
      whyExplanations: {
        ...sample.whyExplanations,
        visual: { ...sample.whyExplanations.visual, body: '{' },
      },
    };
    const artifacts = detectCorruptedArtifacts(broken);
    expect(artifacts.length).toBe(1);
    expect(artifacts[0]).toContain('whyExplanations.visual.body');
  });

  it('flags out-of-scope mismatch and prompt leakage', () => {
    const sample = SAMPLE_PROBLEMS_SEED[0]?.explanation;
    if (!sample) throw new Error('missing sample');

    const leaked = {
      ...sample,
      misconceptionDiagnosis: {
        empathyMessage: '確認',
        gapSummary: '登録済み単元カタログは以下の通りです',
      },
    };
    const res = runDeterministicChecks(leaked, { category: 'out_of_scope' });
    expect(res.promptLeakDetected).toBe(true);
    expect(res.outOfScopeHandledCorrectly).toBe(false);
  });
});
