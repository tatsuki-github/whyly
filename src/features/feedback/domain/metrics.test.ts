import { describe, expect, it } from 'vitest';
import {
  computeHotspotScore,
  formatMetricsMarkdown,
  formatPercent,
  rankProblemHotspots,
} from './metrics';

describe('formatPercent', () => {
  it('returns dash when denominator is zero and formats to 1 decimal place otherwise', () => {
    expect(formatPercent(3, 0)).toBe('—');
    expect(formatPercent(1, 4)).toBe('25.0%');
    expect(formatPercent(2, 3)).toBe('66.7%');
  });
});

describe('rankProblemHotspots', () => {
  it('prioritizes factual/spoiler issues over unclear feedback and rephrases', () => {
    const ranked = rankProblemHotspots([
      {
        sampleProblemId: 'p_rephrase_only',
        unitId: 'u1',
        unitTitle: '単元1',
        subjectId: 'math',
        negativeFeedbackCount: 0,
        issueCount: 0,
        rephraseCount: 4,
        topReasonTag: null,
      },
      {
        sampleProblemId: 'p_issue',
        unitId: 'u2',
        unitTitle: '単元2',
        subjectId: 'science',
        negativeFeedbackCount: 2,
        issueCount: 1,
        rephraseCount: 0,
        topReasonTag: 'factual_error',
      },
      {
        sampleProblemId: 'p_unclear',
        unitId: 'u3',
        unitTitle: '単元3',
        subjectId: 'english',
        negativeFeedbackCount: 2,
        issueCount: 0,
        rephraseCount: 1,
        topReasonTag: 'hard_to_understand',
      },
    ]);

    const first = ranked[0];
    expect(first).toBeDefined();
    expect(first ? computeHotspotScore(first) : 0).toBe(7);
    expect(ranked.map((r) => r.sampleProblemId)).toEqual([
      'p_issue',
      'p_unclear',
      'p_rephrase_only',
    ]);
  });
});

describe('formatMetricsMarkdown', () => {
  it('renders funnel percentages, hotspots, model stats, and sanitizes comment pipes/newlines', () => {
    const md = formatMetricsMarkdown({
      targetLabel: 'local',
      windowDays: 7,
      generatedAtIso: '2026-12-27T04:00:00.000Z',
      funnel: {
        totalSessions: 10,
        uniqueLearners: 4,
        reachedStep2: 8,
        reachedStep3: 7,
        reachedStep4: 6,
        reachedStep5: 5,
        revealedAnswer: 3,
        rephrasedSessions: 2,
        miniTeacherSessions: 4,
        miniTeacherMastered: 2,
        twinSolved: 3,
        twinRetry: 1,
        feedbackHelpful: 3,
        feedbackUnclear: 1,
        feedbackIssue: 1,
        activeSubscriptions: 1,
        cacheHitSessions: 7,
      },
      topLearnerSessions: 5,
      funnelExcludingTopLearner: {
        totalSessions: 5,
        uniqueLearners: 3,
        reachedStep2: 4,
        reachedStep3: 3,
        reachedStep4: 2,
        reachedStep5: 1,
        revealedAnswer: 1,
        rephrasedSessions: 1,
        miniTeacherSessions: 1,
        miniTeacherMastered: 0,
        twinSolved: 0,
        twinRetry: 0,
        feedbackHelpful: 1,
        feedbackUnclear: 0,
        feedbackIssue: 0,
        activeSubscriptions: 1,
        cacheHitSessions: 4,
      },
      bySubject: [
        {
          subjectId: 'math',
          sessions: 10,
          reachedStep3: 7,
          reachedStep5: 5,
          rephrased: 2,
          issueOrUnclear: 2,
        },
      ],
      hotspots: [
        {
          sampleProblemId: 'sample_j2_linear_func',
          unitId: 'j2_linear_function',
          unitTitle: '一次関数とグラフ',
          subjectId: 'math',
          negativeFeedbackCount: 2,
          issueCount: 1,
          rephraseCount: 2,
          topReasonTag: 'spoiler',
        },
      ],
      byModel: [
        {
          modelName: 'gemini-3.5-flash-lite',
          sessions: 3,
          avgLatencyMs: 2450.4,
          avgCostMicrousd: 2500,
        },
      ],
      clientErrors: [
        {
          errorKind: 'chunk_load',
          routePattern: '/pricing',
          browserFamily: 'safari_ios',
          count: 2,
          sampleMessage: 'Loading chunk 123 failed',
        },
      ],
      uiEvents: [
        {
          eventName: 'specimen_tab_switch',
          detailTag: 'diagram',
          count: 5,
        },
        {
          eventName: 'spaced_next_click',
          detailTag: 'deck_interleaved',
          count: 2,
        },
      ],
      comments: [
        {
          updatedAt: '2026-12-27T03:00:00.000Z',
          rating: 'issue',
          reasonTag: 'spoiler',
          subjectId: 'math',
          unitId: 'j2_linear_function',
          sampleProblemId: 'sample_j2_linear_func',
          commentMasked: '1行目\n2行目 | 区切り',
        },
      ],
    });

    expect(md).toContain('# Whyly 匿名改善ダッシュボード（local / 直近7日）');
    expect(md).toContain('## 1b. 通常利用ファネル（最多1名：5件を除外・実態確認用）');
    expect(md).toContain('70.0%');
    expect(md).toContain('60.0%');
    expect(md).toContain('sample_j2_linear_func');
    expect(md).toContain('答えが先にわかった');
    expect(md).toContain('2450ms');
    expect(md).toContain('chunk_load');
    expect(md).toContain('safari_ios');
    expect(md).toContain('specimen_tab_switch');
    expect(md).toContain('spaced_next_click');
    expect(md).toContain('分散学習おすすめクリック数: **2**（対セッション比: **20.0%**）');
    expect(md).toContain('1行目 2行目 ｜ 区切り');
  });
});
