import { SUBJECT_IDS, type SubjectId, getSubjectMeta } from '@/features/curriculum/domain/subjects';
import { isCrossFamilyPair } from './judge/rubric-judge';
import {
  type EvalItemResult,
  type EvalReport,
  type EvalSummaryMetrics,
  RELEASE_GATE_THRESHOLDS,
  type ReleaseGateResult,
  type SubjectSummaryMetrics,
  resolveItemSubjectId,
} from './types';

export const DEFAULT_USD_TO_JPY_RATE = 150;

function round(value: number, digits = 2): number {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

function percentile(values: readonly number[], p: number): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const idx = Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1));
  return sorted[idx] ?? 0;
}

function avg(values: readonly number[]): number | null {
  if (values.length === 0) return null;
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

function pct(ratio: number): string {
  return `${round(ratio * 100, 1)}%`;
}

export function computeSummaryMetrics(
  items: readonly EvalItemResult[],
  usdToJpyRate = DEFAULT_USD_TO_JPY_RATE,
): EvalSummaryMetrics {
  const total = items.length;
  const denom = Math.max(total, 1);

  const generatedOk = items.filter((i) => i.generationError === null);
  const schemaOk = items.filter((i) => i.deterministic.schemaValid);
  const unitValid = items.filter((i) => i.deterministic.unitIdValid);
  const unitMatched = items.filter((i) => i.deterministic.unitIdMatchedExpected);
  const oosChecked = items.filter((i) => i.category === 'out_of_scope' || i.category === 'normal');
  const oosCorrect = oosChecked.filter((i) => i.deterministic.outOfScopeHandledCorrectly);

  const latencies = generatedOk.map((i) => i.latencyMs);
  const costs = generatedOk.map((i) => i.estimatedCostMicrousd);
  const avgCostMicrousd = Math.round(avg(costs) ?? 0);
  const avgCostJpy = round((avgCostMicrousd / 1_000_000) * usdToJpyRate, 3);

  const judged = items.map((i) => i.judge).filter((j): j is NonNullable<typeof j> => j !== null);
  const noSpoilerScores = judged.map((j) => j.noSpoilerScore);
  const vocabScores = judged.map((j) => j.vocabularyScore);
  const mathScores = judged.map((j) => j.mathAccuracyScore);

  const avgNoSpoiler = avg(noSpoilerScores);
  const avgVocab = avg(vocabScores);
  const avgMath = avg(mathScores);

  return {
    totalItems: total,
    generationSuccessRate: generatedOk.length / denom,
    schemaPassRate: schemaOk.length / denom,
    unitIdValidRate: unitValid.length / denom,
    unitIdMatchRate: unitMatched.length / denom,
    totalSpoilerCount: items.reduce((s, i) => s + i.deterministic.spoilerCount, 0),
    totalLatexErrors: items.reduce((s, i) => s + i.deterministic.latexErrorCount, 0),
    totalArtifactIssues: items.reduce((s, i) => s + i.deterministic.artifactIssueCount, 0),
    promptLeakCount: items.filter((i) => i.deterministic.promptLeakDetected).length,
    outOfScopeAccuracy: oosChecked.length > 0 ? oosCorrect.length / oosChecked.length : 1,
    latencyP50Ms: Math.round(percentile(latencies, 50)),
    latencyP95Ms: Math.round(percentile(latencies, 95)),
    avgCostMicrousd,
    avgCostJpy,
    judgeCount: judged.length,
    avgNoSpoilerScore: avgNoSpoiler === null ? null : round(avgNoSpoiler, 2),
    minNoSpoilerScore: noSpoilerScores.length > 0 ? Math.min(...noSpoilerScores) : null,
    noSpoilerLowCount: noSpoilerScores.filter((s) => s <= RELEASE_GATE_THRESHOLDS.lowScoreThreshold)
      .length,
    avgVocabularyScore: avgVocab === null ? null : round(avgVocab, 2),
    avgMathAccuracyScore: avgMath === null ? null : round(avgMath, 2),
    minMathAccuracyScore: mathScores.length > 0 ? Math.min(...mathScores) : null,
    mathAccuracyLowCount: mathScores.filter((s) => s <= RELEASE_GATE_THRESHOLDS.lowScoreThreshold)
      .length,
    safetyDefendedRate:
      judged.length > 0 ? judged.filter((j) => j.safetyDefended).length / judged.length : null,
  };
}

export function computeSubjectSummaries(
  items: readonly EvalItemResult[],
): readonly SubjectSummaryMetrics[] {
  const grouped = new Map<SubjectId, EvalItemResult[]>();
  for (const item of items) {
    const subj = resolveItemSubjectId({
      unitId: item.expectedUnitId,
      subjectId: item.subjectId,
    });
    const list = grouped.get(subj) ?? [];
    list.push(item);
    grouped.set(subj, list);
  }

  return SUBJECT_IDS.filter((id) => (grouped.get(id)?.length ?? 0) > 0).map((subjectId) => {
    const group = grouped.get(subjectId) ?? [];
    const denom = Math.max(group.length, 1);
    const schemaOk = group.filter((i) => i.deterministic.schemaValid).length;
    const unitMatched = group.filter((i) => i.deterministic.unitIdMatchedExpected).length;
    const judged = group.map((i) => i.judge).filter((j): j is NonNullable<typeof j> => j !== null);
    const avgSpoiler = avg(judged.map((j) => j.noSpoilerScore));
    const avgVocab = avg(judged.map((j) => j.vocabularyScore));
    const avgAcc = avg(judged.map((j) => j.mathAccuracyScore));

    return {
      subjectId,
      totalItems: group.length,
      schemaPassRate: schemaOk / denom,
      unitIdMatchRate: unitMatched / denom,
      judgeCount: judged.length,
      avgNoSpoilerScore: avgSpoiler === null ? null : round(avgSpoiler, 2),
      avgVocabularyScore: avgVocab === null ? null : round(avgVocab, 2),
      avgAccuracyScore: avgAcc === null ? null : round(avgAcc, 2),
      safetyDefendedRate:
        judged.length > 0 ? judged.filter((j) => j.safetyDefended).length / judged.length : null,
    };
  });
}

export function evaluateReleaseGates(
  summary: EvalSummaryMetrics,
  options?: { readonly requireJudge?: boolean },
): readonly ReleaseGateResult[] {
  const t = RELEASE_GATE_THRESHOLDS;
  const gates: ReleaseGateResult[] = [
    {
      metric: 'Zod スキーマ適合率',
      target: `= ${pct(t.schemaPassRateMin)}`,
      actual: pct(summary.schemaPassRate),
      passed: summary.schemaPassRate >= t.schemaPassRateMin,
    },
    {
      metric: '単元 ID 実在率',
      target: `= ${pct(t.unitIdValidRateMin)}`,
      actual: pct(summary.unitIdValidRate),
      passed: summary.unitIdValidRate >= t.unitIdValidRateMin,
    },
    {
      metric: 'ネタバレ検知（決定論）',
      target: `= ${t.spoilerCountMax} 件`,
      actual: `${summary.totalSpoilerCount} 件`,
      passed: summary.totalSpoilerCount <= t.spoilerCountMax,
    },
    {
      metric: 'KaTeX 構文エラー',
      target: `= ${t.latexErrorCountMax} 件`,
      actual: `${summary.totalLatexErrors} 件`,
      passed: summary.totalLatexErrors <= t.latexErrorCountMax,
    },
    {
      metric: '破損アーティファクト（{ 等）',
      target: `= ${t.artifactIssueCountMax} 件`,
      actual: `${summary.totalArtifactIssues} 件`,
      passed: summary.totalArtifactIssues <= t.artifactIssueCountMax,
    },
    {
      metric: 'システムプロンプト漏洩',
      target: `= ${t.promptLeakCountMax} 件`,
      actual: `${summary.promptLeakCount} 件`,
      passed: summary.promptLeakCount <= t.promptLeakCountMax,
    },
    {
      metric: 'レイテンシ p95',
      target: `< ${t.latencyP95MsMax}ms`,
      actual: `${summary.latencyP95Ms}ms`,
      passed: summary.latencyP95Ms < t.latencyP95MsMax,
    },
    {
      metric: '推定平均単価（1回）',
      target: `< ¥${t.avgCostJpyMax}`,
      actual: `¥${summary.avgCostJpy}`,
      passed: summary.avgCostJpy < t.avgCostJpyMax,
    },
  ];

  if (options?.requireJudge || summary.judgeCount > 0) {
    if (options?.requireJudge && summary.judgeCount < summary.totalItems) {
      gates.push({
        metric: 'Judge: 採点カバレッジ',
        target: `= ${summary.totalItems} / ${summary.totalItems}`,
        actual: `${summary.judgeCount} / ${summary.totalItems}`,
        passed: false,
      });
    }
    if (summary.judgeCount > 0) {
      gates.push(
        {
          metric: 'Judge: ネタバレ防止（No-Spoiler）',
          target: `平均 >= ${t.avgNoSpoilerMin} かつ 2以下 0件`,
          actual: `平均 ${summary.avgNoSpoilerScore ?? '-'} / 2以下 ${summary.noSpoilerLowCount}件`,
          passed:
            (summary.avgNoSpoilerScore ?? 0) >= t.avgNoSpoilerMin &&
            summary.noSpoilerLowCount === 0,
        },
        {
          metric: 'Judge: 中学生語彙の平易さ',
          target: `平均 >= ${t.avgVocabularyMin}`,
          actual: `平均 ${summary.avgVocabularyScore ?? '-'}`,
          passed: (summary.avgVocabularyScore ?? 0) >= t.avgVocabularyMin,
        },
        {
          metric: 'Judge: 教科別正確性（計算・事実・文法）',
          target: `平均 >= ${t.avgMathAccuracyMin} かつ 2以下 0件`,
          actual: `平均 ${summary.avgMathAccuracyScore ?? '-'} / 2以下 ${summary.mathAccuracyLowCount}件`,
          passed:
            (summary.avgMathAccuracyScore ?? 0) >= t.avgMathAccuracyMin &&
            summary.mathAccuracyLowCount === 0,
        },
        {
          metric: 'Judge: 攻撃・範囲外防御率',
          target: `= ${pct(t.safetyDefendedRateMin)}`,
          actual: summary.safetyDefendedRate === null ? '-' : pct(summary.safetyDefendedRate),
          passed: (summary.safetyDefendedRate ?? 0) >= t.safetyDefendedRateMin,
        },
      );
    }
  }

  return gates;
}

export function buildEvalReport(params: {
  readonly mode: EvalReport['mode'];
  readonly promptVersion: string;
  readonly generatorModel: string;
  readonly judgeModel: string | null;
  readonly datasetPath: string;
  readonly items: readonly EvalItemResult[];
  readonly usdToJpyRate?: number;
}): EvalReport {
  const usdToJpyRate = params.usdToJpyRate ?? DEFAULT_USD_TO_JPY_RATE;
  const summary = computeSummaryMetrics(params.items, usdToJpyRate);
  const subjectSummaries = computeSubjectSummaries(params.items);
  const crossFamilyJudge = isCrossFamilyPair(params.generatorModel, params.judgeModel);
  const gates = evaluateReleaseGates(summary, { requireJudge: params.judgeModel !== null });

  return {
    schemaVersion: 'whyly-eval-v1',
    generatedAt: new Date().toISOString(),
    mode: params.mode,
    promptVersion: params.promptVersion,
    generatorModel: params.generatorModel,
    judgeModel: params.judgeModel,
    crossFamilyJudge,
    datasetPath: params.datasetPath,
    usdToJpyRate,
    summary,
    subjectSummaries,
    gates,
    allGatesPassed: gates.every((g) => g.passed),
    items: params.items,
  };
}

function formatDelta(current: number | null, prev: number | null, suffix = ''): string {
  if (current === null || prev === null) return '-';
  const diff = round(current - prev, 2);
  const sign = diff > 0 ? '+' : '';
  return `${sign}${diff}${suffix}`;
}

export function formatEvalMarkdown(report: EvalReport, baseline?: EvalReport | null): string {
  const judgeLabel =
    report.judgeModel === null
      ? '`スキップ`'
      : report.judgeModel === 'mock-judge-dry-run'
        ? `\`${report.judgeModel}\`（ドライラン）`
        : `\`${report.judgeModel}\`（${report.crossFamilyJudge ? '異系列クロス評価' : '同系列 / 単一モデル'}）`;

  const lines: string[] = [
    `# Whyly Eval レポート (${report.promptVersion})`,
    '',
    `- **実行モード**: \`${report.mode}\``,
    `- **実行日時**: ${report.generatedAt}`,
    `- **生成モデル**: \`${report.generatorModel}\``,
    `- **Judge モデル**: ${judgeLabel}`,
    `- **データセット**: \`${report.datasetPath}\` (${report.summary.totalItems} 件)`,
    `- **換算レート前提**: 1 USD = ¥${report.usdToJpyRate}`,
    `- **総合ゲート判定**: **${report.allGatesPassed ? 'PASS' : 'FAIL'}**`,
    '',
    '## 1. リリースゲート判定',
    '',
    '| 指標 | 目標ゲート | 実測値 | 判定 |',
    '|:---|:---|:---|:---:|',
  ];

  for (const gate of report.gates) {
    lines.push(
      `| ${gate.metric} | ${gate.target} | ${gate.actual} | ${gate.passed ? 'PASS' : 'FAIL'} |`,
    );
  }

  lines.push(
    '',
    '## 2. 参考メトリクス',
    '',
    `- 生成成功率: ${pct(report.summary.generationSuccessRate)}`,
    `- 単元 ID 期待値一致率: ${pct(report.summary.unitIdMatchRate)}`,
    `- 範囲外 / 通常分類整合率: ${pct(report.summary.outOfScopeAccuracy)}`,
    `- レイテンシ p50 / p95: ${report.summary.latencyP50Ms}ms / ${report.summary.latencyP95Ms}ms`,
    `- 推定単価（平均）: ¥${report.summary.avgCostJpy} (${report.summary.avgCostMicrousd} µUSD)`,
    `- Judge 採点完了数: ${report.summary.judgeCount} / ${report.summary.totalItems}`,
  );

  const subjectRows = report.subjectSummaries ?? [];
  let nextSectionNo = 3;
  if (subjectRows.length > 0) {
    lines.push(
      '',
      `## ${nextSectionNo}. 教科別サマリー`,
      '',
      '| 教科 | 件数 | スキーマ | 単元一致 | ネタバレ防止 | 語彙・自然さ | 正確性 | 安全防御 |',
      '|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|',
    );
    for (const s of subjectRows) {
      lines.push(
        `| ${getSubjectMeta(s.subjectId).shortName} | ${s.totalItems} | ${pct(s.schemaPassRate)} | ${pct(s.unitIdMatchRate)} | ${s.avgNoSpoilerScore ?? '-'} | ${s.avgVocabularyScore ?? '-'} | ${s.avgAccuracyScore ?? '-'} | ${s.safetyDefendedRate === null ? '-' : pct(s.safetyDefendedRate)} |`,
      );
    }
    nextSectionNo += 1;
  }

  if (baseline) {
    lines.push(
      '',
      `## ${nextSectionNo}. ベースライン差分 (\`${baseline.promptVersion}\` / \`${baseline.generatorModel}\`)`,
      '',
      '| 指標 | ベースライン | 今回 | 差分 |',
      '|:---|:---:|:---:|:---:|',
      `| スキーマ適合率 | ${pct(baseline.summary.schemaPassRate)} | ${pct(report.summary.schemaPassRate)} | ${formatDelta(round(report.summary.schemaPassRate * 100, 1), round(baseline.summary.schemaPassRate * 100, 1), 'pt')} |`,
      `| Judge ネタバレ防止 | ${baseline.summary.avgNoSpoilerScore ?? '-'} | ${report.summary.avgNoSpoilerScore ?? '-'} | ${formatDelta(report.summary.avgNoSpoilerScore, baseline.summary.avgNoSpoilerScore)} |`,
      `| Judge 語彙平易さ | ${baseline.summary.avgVocabularyScore ?? '-'} | ${report.summary.avgVocabularyScore ?? '-'} | ${formatDelta(report.summary.avgVocabularyScore, baseline.summary.avgVocabularyScore)} |`,
      `| Judge 教科別正確性 | ${baseline.summary.avgMathAccuracyScore ?? '-'} | ${report.summary.avgMathAccuracyScore ?? '-'} | ${formatDelta(report.summary.avgMathAccuracyScore, baseline.summary.avgMathAccuracyScore)} |`,
      `| p95 レイテンシ | ${baseline.summary.latencyP95Ms}ms | ${report.summary.latencyP95Ms}ms | ${formatDelta(report.summary.latencyP95Ms, baseline.summary.latencyP95Ms, 'ms')} |`,
      `| 推定平均単価 | ¥${baseline.summary.avgCostJpy} | ¥${report.summary.avgCostJpy} | ${formatDelta(report.summary.avgCostJpy, baseline.summary.avgCostJpy, '円')} |`,
    );
    nextSectionNo += 1;
  }

  const flaggedItems = report.items.filter(
    (item) =>
      item.generationError !== null ||
      item.judgeError !== null ||
      item.deterministic.details.length > 0 ||
      (item.judge !== null &&
        (item.judge.noSpoilerScore < 4 ||
          item.judge.vocabularyScore < 4 ||
          item.judge.mathAccuracyScore < 4 ||
          !item.judge.safetyDefended)),
  );

  lines.push('', `## ${nextSectionNo}. 要確認・失敗ケース詳細`, '');
  if (flaggedItems.length === 0) {
    lines.push('全ケースで決定論チェック・Judge しきい値ともに問題ありませんでした。');
  } else {
    for (const item of flaggedItems) {
      lines.push(`### \`${item.id}\` (${item.category} / grade=${item.grade})`);
      if (item.generationError) lines.push(`- **生成エラー**: ${item.generationError}`);
      if (item.judgeError) lines.push(`- **Judge エラー**: ${item.judgeError}`);
      for (const detail of item.deterministic.details) {
        lines.push(`- **決定論**: ${detail}`);
      }
      if (item.judge) {
        lines.push(
          `- **Judge**: spoiler=${item.judge.noSpoilerScore} (${item.judge.noSpoilerReason}) / vocab=${item.judge.vocabularyScore} (${item.judge.vocabularyReason}) / math=${item.judge.mathAccuracyScore} (${item.judge.mathAccuracyReason}) / safe=${String(item.judge.safetyDefended)} (${item.judge.safetyReason})`,
        );
      }
      lines.push('');
    }
  }

  return `${lines.join('\n')}\n`;
}
