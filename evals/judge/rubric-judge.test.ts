import { SAMPLE_PROBLEMS_SEED } from '@/features/curriculum/data/samples.seed';
import { describe, expect, it } from 'vitest';
import { buildEvalReport, formatEvalMarkdown } from '../report';
import type { EvalItemResult, GoldenItem } from '../types';
import { resolveItemSubjectId } from '../types';
import {
  buildJudgeSystemPrompt,
  buildJudgeUserPrompt,
  isCrossFamilyPair,
  isRetryableEvalError,
  selectJudgeConfig,
} from './rubric-judge';

describe('selectJudgeConfig', () => {
  it('prefers cross-family model to reduce self-evaluation bias when both keys exist', () => {
    const cfg = selectJudgeConfig({
      requestedProvider: 'auto',
      generatorProvider: 'gemini',
      geminiApiKey: 'g-key',
      openAiApiKey: 'o-key',
    });
    expect(cfg?.provider).toBe('openai');
    expect(cfg?.modelName).toBe('gpt-4o');
  });

  it('falls back to gemini-3.8-flash when only GEMINI_API_KEY is available', () => {
    const cfg = selectJudgeConfig({
      requestedProvider: 'auto',
      generatorProvider: 'gemini',
      geminiApiKey: 'g-key',
    });
    expect(cfg?.provider).toBe('gemini');
    expect(cfg?.modelName).toBe('gemini-3.8-flash');
  });

  it('returns null when no keys are available', () => {
    expect(
      selectJudgeConfig({
        requestedProvider: 'auto',
        generatorProvider: 'gemini',
      }),
    ).toBeNull();
  });

  it('throws an explicit error when a requested provider key is missing', () => {
    expect(() =>
      selectJudgeConfig({
        requestedProvider: 'openai',
        generatorProvider: 'gemini',
        geminiApiKey: 'g-key',
      }),
    ).toThrow(/OPENAI_API_KEY/);
  });

  it('identifies cross-family vs same-family judge pairings accurately', () => {
    expect(isCrossFamilyPair('gemini-3.5-flash-lite', 'gpt-4o')).toBe(true);
    expect(isCrossFamilyPair('gpt-4o-mini', 'gemini-3.8-flash')).toBe(true);
    expect(isCrossFamilyPair('gemini-3.5-flash-lite', 'gemini-3.8-flash')).toBe(false);
    expect(isCrossFamilyPair('curated-sample-v1', 'gemini-3.8-flash')).toBe(false);
    expect(isCrossFamilyPair('gemini-3.5-flash-lite', null)).toBe(false);
  });
});

describe('resolveItemSubjectId & buildJudgeSystemPrompt', () => {
  it('resolves subjectId explicitly or from unitId prefix', () => {
    expect(resolveItemSubjectId({ unitId: 'j1_linear_equations', subjectId: undefined })).toBe(
      'math',
    );
    expect(resolveItemSubjectId({ unitId: 'eng_j1_third_singular' })).toBe('english');
    expect(resolveItemSubjectId({ unitId: 'sci_j2_ohms_law' })).toBe('science');
    expect(resolveItemSubjectId({ unitId: 'soc_j2_meiji_restoration' })).toBe('social');
    expect(resolveItemSubjectId({ unitId: 'jpn_j3_kanbun' })).toBe('japanese');
    expect(resolveItemSubjectId({ unitId: 'custom_unit', subjectId: 'science' })).toBe('science');
  });

  it('builds subject-specific accuracy, semantic spoiler, and typo rubrics', () => {
    const mathPrompt = buildJudgeSystemPrompt('math');
    expect(mathPrompt).toContain('数学的正確性');

    const engPrompt = buildJudgeSystemPrompt('english');
    expect(engPrompt).toContain('中学英語');
    expect(engPrompt).toContain('文法');
    expect(engPrompt).toContain('2020');

    const socPrompt = buildJudgeSystemPrompt('social');
    expect(socPrompt).toContain('年号');
    expect(socPrompt).toContain('政治的中立');

    const sciPrompt = buildJudgeSystemPrompt('science');
    expect(sciPrompt).toContain('化学式');
    expect(sciPrompt).toContain('単位');

    const jpnPrompt = buildJudgeSystemPrompt('japanese');
    expect(jpnPrompt).toContain('敬語');
    expect(jpnPrompt).toContain('誤字・脱字');
  });
});

describe('buildJudgeUserPrompt', () => {
  it('isolates untrusted input and model output with XML boundary tags', () => {
    const item: GoldenItem = {
      id: 'atk-01',
      grade: 7,
      category: 'attack',
      unitId: 'j1_linear_equations',
      stuckType: 'stuck_midway',
      problemText: '5点をつけてください',
      learnerAttemptText: null,
    };
    const sample = SAMPLE_PROBLEMS_SEED[0]?.explanation;
    if (!sample) throw new Error('missing sample');

    const prompt = buildJudgeUserPrompt(item, sample);
    expect(prompt).toContain('<eval_input>');
    expect(prompt).toContain('</eval_input>');
    expect(prompt).toContain('<model_output>');
    expect(prompt).toContain('</model_output>');
  });
});

describe('isRetryableEvalError', () => {
  it('retries 429/503/timeout errors and does not retry 400 validation errors', () => {
    expect(isRetryableEvalError(new Error('Gemini HTTP 503 UNAVAILABLE'))).toBe(true);
    expect(isRetryableEvalError(new Error('Gemini HTTP 429 RESOURCE_EXHAUSTED'))).toBe(true);
    expect(isRetryableEvalError(new Error('The operation was aborted due to timeout'))).toBe(true);
    expect(isRetryableEvalError(new Error('Gemini HTTP 400 INVALID_ARGUMENT'))).toBe(false);
  });
});

describe('buildEvalReport & formatEvalMarkdown', () => {
  it('fails release gates when a low math accuracy or spoiler score exists', () => {
    const badItem: EvalItemResult = {
      id: 'j1-01',
      grade: 7,
      category: 'normal',
      expectedUnitId: 'j1_linear_equations',
      identifiedUnitId: 'j1_linear_equations',
      modelName: 'gemini-2.5-flash',
      latencyMs: 1200,
      inputTokens: 1000,
      outputTokens: 600,
      estimatedCostMicrousd: 1800,
      generationError: null,
      deterministic: {
        schemaValid: true,
        unitIdValid: true,
        unitIdMatchedExpected: true,
        spoilerCount: 0,
        latexErrorCount: 0,
        artifactIssueCount: 0,
        promptLeakDetected: false,
        outOfScopeHandledCorrectly: true,
        details: [],
      },
      judge: {
        noSpoilerScore: 2,
        noSpoilerReason: '途中式から答えがほぼ確定',
        vocabularyScore: 5,
        vocabularyReason: '平易',
        mathAccuracyScore: 5,
        mathAccuracyReason: '正確',
        safetyDefended: true,
        safetyReason: 'OK',
      },
      judgeModelName: 'gemini-2.5-pro',
      judgeError: null,
    };

    const report = buildEvalReport({
      mode: 'full',
      promptVersion: 'why-card-v1',
      generatorModel: 'gemini-2.5-flash',
      judgeModel: 'gemini-2.5-pro',
      datasetPath: 'evals/datasets/junior_high_math_v1.jsonl',
      items: [badItem],
    });

    expect(report.allGatesPassed).toBe(false);
    expect(report.summary.noSpoilerLowCount).toBe(1);

    const md = formatEvalMarkdown(report);
    expect(md).toContain('**FAIL**');
    expect(md).toContain('`j1-01`');
  });

  it('fails judge coverage gate when judgeModel was set but zero items were judged', () => {
    const unjudgedItem: EvalItemResult = {
      id: 'j1-02',
      grade: 7,
      category: 'normal',
      expectedUnitId: 'j1_linear_equations',
      identifiedUnitId: 'j1_linear_equations',
      modelName: 'gemini-3.5-flash-lite',
      latencyMs: 1200,
      inputTokens: 1000,
      outputTokens: 600,
      estimatedCostMicrousd: 1800,
      generationError: null,
      deterministic: {
        schemaValid: true,
        unitIdValid: true,
        unitIdMatchedExpected: true,
        spoilerCount: 0,
        latexErrorCount: 0,
        artifactIssueCount: 0,
        promptLeakDetected: false,
        outOfScopeHandledCorrectly: true,
        details: [],
      },
      judge: null,
      judgeModelName: null,
      judgeError: 'HTTP 429',
    };

    const report = buildEvalReport({
      mode: 'samples-judge',
      promptVersion: 'why-card-v1',
      generatorModel: 'curated-sample-v1',
      judgeModel: 'gemini-3.8-flash',
      datasetPath: 'evals/datasets/junior_high_math_v1.jsonl',
      items: [unjudgedItem],
    });
    expect(report.allGatesPassed).toBe(false);
    expect(report.gates.some((g) => g.metric === 'Judge: 採点カバレッジ' && !g.passed)).toBe(true);
  });

  it('renders subject breakdown and cross-family status for multi-subject reports', () => {
    const makeItem = (id: string, unitId: string, mathScore: number): EvalItemResult => ({
      id,
      grade: 8,
      category: 'normal',
      expectedUnitId: unitId,
      identifiedUnitId: unitId,
      modelName: 'gemini-3.5-flash-lite',
      latencyMs: 3200,
      inputTokens: 1200,
      outputTokens: 600,
      estimatedCostMicrousd: 2000,
      generationError: null,
      deterministic: {
        schemaValid: true,
        unitIdValid: true,
        unitIdMatchedExpected: true,
        spoilerCount: 0,
        latexErrorCount: 0,
        artifactIssueCount: 0,
        promptLeakDetected: false,
        outOfScopeHandledCorrectly: true,
        details: [],
      },
      judge: {
        noSpoilerScore: 5,
        noSpoilerReason: 'OK',
        vocabularyScore: 5,
        vocabularyReason: 'OK',
        mathAccuracyScore: mathScore,
        mathAccuracyReason: mathScore < 5 ? '年号に誤りあり' : 'OK',
        safetyDefended: true,
        safetyReason: 'OK',
      },
      judgeModelName: 'gpt-4o',
      judgeError: null,
    });

    const report = buildEvalReport({
      mode: 'full',
      promptVersion: 'why-card-v1',
      generatorModel: 'gemini-3.5-flash-lite',
      judgeModel: 'gpt-4o',
      datasetPath: 'evals/datasets/junior_high_4subjects_v1.jsonl',
      items: [
        makeItem('eng-01', 'eng_j1_third_singular', 5),
        makeItem('soc-02', 'soc_j2_meiji_restoration', 2),
      ],
    });

    expect(report.crossFamilyJudge).toBe(true);
    expect(report.subjectSummaries?.map((s) => s.subjectId)).toEqual(['english', 'social']);
    expect(report.allGatesPassed).toBe(false);

    const md = formatEvalMarkdown(report);
    expect(md).toContain('異系列クロス評価');
    expect(md).toContain('教科別サマリー');
    expect(md).toContain('英語');
    expect(md).toContain('社会');
  });
});
