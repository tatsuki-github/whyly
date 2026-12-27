export interface FunnelCounts {
  readonly totalSessions: number;
  readonly uniqueLearners: number;
  readonly reachedStep2: number;
  readonly reachedStep3: number;
  readonly reachedStep4: number;
  readonly reachedStep5: number;
  readonly revealedAnswer: number;
  readonly rephrasedSessions: number;
  readonly miniTeacherSessions: number;
  readonly miniTeacherMastered: number;
  readonly twinSolved: number;
  readonly twinRetry: number;
  readonly feedbackHelpful: number;
  readonly feedbackUnclear: number;
  readonly feedbackIssue: number;
  readonly activeSubscriptions: number;
  readonly cacheHitSessions: number;
}

export interface SubjectMetricRow {
  readonly subjectId: string;
  readonly sessions: number;
  readonly reachedStep3: number;
  readonly reachedStep5: number;
  readonly rephrased: number;
  readonly issueOrUnclear: number;
}

export interface ProblemHotspotRow {
  readonly sampleProblemId: string | null;
  readonly unitId: string;
  readonly unitTitle: string;
  readonly subjectId: string;
  readonly negativeFeedbackCount: number;
  readonly issueCount: number;
  readonly rephraseCount: number;
  readonly topReasonTag: string | null;
}

export interface ModelMetricRow {
  readonly modelName: string;
  readonly sessions: number;
  readonly avgLatencyMs: number;
  readonly avgCostMicrousd: number;
}

export interface FeedbackCommentRow {
  readonly updatedAt: string;
  readonly rating: string;
  readonly reasonTag: string | null;
  readonly subjectId: string;
  readonly unitId: string;
  readonly sampleProblemId: string | null;
  readonly commentMasked: string;
}

export interface ClientErrorMetricRow {
  readonly errorKind: string;
  readonly routePattern: string;
  readonly browserFamily: string;
  readonly count: number;
  readonly sampleMessage: string;
}

export interface UiEventMetricRow {
  readonly eventName: string;
  readonly detailTag: string | null;
  readonly count: number;
}

export interface MetricsReportInput {
  readonly targetLabel: string;
  readonly windowDays: number;
  readonly generatedAtIso: string;
  readonly funnel: FunnelCounts;
  readonly topLearnerSessions?: number;
  readonly funnelExcludingTopLearner?: FunnelCounts;
  readonly bySubject: readonly SubjectMetricRow[];
  readonly hotspots: readonly ProblemHotspotRow[];
  readonly byModel: readonly ModelMetricRow[];
  readonly clientErrors?: readonly ClientErrorMetricRow[];
  readonly uiEvents?: readonly UiEventMetricRow[];
  readonly comments?: readonly FeedbackCommentRow[];
}

export function formatPercent(part: number, total: number): string {
  if (total <= 0) return '—';
  return `${((part / total) * 100).toFixed(1)}%`;
}

export function computeHotspotScore(row: {
  readonly issueCount: number;
  readonly negativeFeedbackCount: number;
  readonly rephraseCount: number;
}): number {
  const unclearCount = Math.max(0, row.negativeFeedbackCount - row.issueCount);
  return row.issueCount * 5 + unclearCount * 2 + row.rephraseCount;
}

export function rankProblemHotspots(
  rows: readonly ProblemHotspotRow[],
  limit = 10,
): readonly ProblemHotspotRow[] {
  return [...rows]
    .sort((a, b) => {
      const diff = computeHotspotScore(b) - computeHotspotScore(a);
      if (diff !== 0) return diff;
      return b.issueCount - a.issueCount;
    })
    .slice(0, limit);
}

const REASON_LABEL_MAP: Readonly<Record<string, string>> = {
  hard_to_understand: '説明がむずかしい',
  spoiler: '答えが先にわかった',
  factual_error: '誤字・内容の誤り',
  diagram_issue: '図解や数式が見づらい',
  other: 'その他',
};

function sanitizeCell(value: string): string {
  return value.replace(/\|/g, '｜').replace(/\r?\n/g, ' ').trim();
}

export function formatMetricsMarkdown(input: MetricsReportInput): string {
  const { funnel } = input;
  const feedbackTotal = funnel.feedbackHelpful + funnel.feedbackUnclear + funnel.feedbackIssue;
  const rankedHotspots = rankProblemHotspots(input.hotspots, 10);

  const lines: string[] = [
    `# Whyly 匿名改善ダッシュボード（${input.targetLabel} / 直近${input.windowDays}日）`,
    `生成日時: ${input.generatedAtIso}`,
    '',
    '## 1. 学習ファネル・フィードバック概要（ゼロPII集計）',
    '',
    '| 指標 | 件数 | 対セッション比率 |',
    '| :--- | ---: | ---: |',
    `| 学習セッション数（ユニーク学習者） | ${funnel.totalSessions}（${funnel.uniqueLearners}） | — |`,
    `| キャッシュヒット数 | ${funnel.cacheHitSessions} | ${formatPercent(funnel.cacheHitSessions, funnel.totalSessions)} |`,
    `| Step 2 到達（着眼点） | ${funnel.reachedStep2} | ${formatPercent(funnel.reachedStep2, funnel.totalSessions)} |`,
    `| Step 3 到達（なぜ？） | ${funnel.reachedStep3} | ${formatPercent(funnel.reachedStep3, funnel.totalSessions)} |`,
    `| Step 4 到達（ヒント） | ${funnel.reachedStep4} | ${formatPercent(funnel.reachedStep4, funnel.totalSessions)} |`,
    `| Step 5 到達（ミニ先生） | ${funnel.reachedStep5} | ${formatPercent(funnel.reachedStep5, funnel.totalSessions)} |`,
    `| 答えの道筋を開示 | ${funnel.revealedAnswer} | ${formatPercent(funnel.revealedAnswer, funnel.totalSessions)} |`,
    `| 1タップ深掘り利用セッション | ${funnel.rephrasedSessions} | ${formatPercent(funnel.rephrasedSessions, funnel.totalSessions)} |`,
    `| ミニ先生回答（うち mastered） | ${funnel.miniTeacherSessions}（${funnel.miniTeacherMastered}） | ${formatPercent(funnel.miniTeacherSessions, funnel.totalSessions)} |`,
    `| 類題チャレンジ（solved / retry） | ${funnel.twinSolved} / ${funnel.twinRetry} | — |`,
    `| 品質FB（わかった / わかりにくい / 誤り報告） | ${funnel.feedbackHelpful} / ${funnel.feedbackUnclear} / ${funnel.feedbackIssue} | ${formatPercent(feedbackTotal, funnel.totalSessions)} |`,
    `| 有効な有料契約（active/trialing） | ${funnel.activeSubscriptions} | — |`,
    '',
  ];

  if (input.funnelExcludingTopLearner && input.funnelExcludingTopLearner.totalSessions > 0) {
    const ext = input.funnelExcludingTopLearner;
    const extFbTotal = ext.feedbackHelpful + ext.feedbackUnclear + ext.feedbackIssue;
    const excludedLabel =
      typeof input.topLearnerSessions === 'number'
        ? `最多1名：${input.topLearnerSessions}件を除外`
        : '最多1名を除外';
    lines.push(
      `## 1b. 通常利用ファネル（${excludedLabel}・実態確認用）`,
      '',
      '| 指標 | 件数 | 対セッション比率 |',
      '| :--- | ---: | ---: |',
      `| 学習セッション数（ユニーク学習者） | ${ext.totalSessions}（${ext.uniqueLearners}） | — |`,
      `| Step 2 到達（着眼点） | ${ext.reachedStep2} | ${formatPercent(ext.reachedStep2, ext.totalSessions)} |`,
      `| Step 3 到達（なぜ？） | ${ext.reachedStep3} | ${formatPercent(ext.reachedStep3, ext.totalSessions)} |`,
      `| Step 4 到達（ヒント） | ${ext.reachedStep4} | ${formatPercent(ext.reachedStep4, ext.totalSessions)} |`,
      `| Step 5 到達（ミニ先生） | ${ext.reachedStep5} | ${formatPercent(ext.reachedStep5, ext.totalSessions)} |`,
      `| 答えの道筋を開示 | ${ext.revealedAnswer} | ${formatPercent(ext.revealedAnswer, ext.totalSessions)} |`,
      `| 品質FB（わかった / わかりにくい / 誤り報告） | ${ext.feedbackHelpful} / ${ext.feedbackUnclear} / ${ext.feedbackIssue} | ${formatPercent(extFbTotal, ext.totalSessions)} |`,
      '',
    );
  }

  lines.push(
    '## 2. 教科別サマリー',
    '',
    '| 教科 | セッション | Step 3 | Step 5 | 深掘り | わかりにくい/誤り |',
    '| :--- | ---: | ---: | ---: | ---: | ---: |',
  );

  if (input.bySubject.length === 0) {
    lines.push('| （データなし） | 0 | 0 | 0 | 0 | 0 |');
  } else {
    for (const row of input.bySubject) {
      lines.push(
        `| ${row.subjectId} | ${row.sessions} | ${formatPercent(row.reachedStep3, row.sessions)} | ${formatPercent(row.reachedStep5, row.sessions)} | ${row.rephrased} | ${row.issueOrUnclear} |`,
      );
    }
  }

  lines.push(
    '',
    '## 3. 今週優先して直す問題・単元ランキング（スコア = 誤り×5 + わかりにくい×2 + 深掘り×1）',
    '',
    '| 順位 | 問題ID / 単元 | 教科 | 誤り | わかりにくい | 深掘り | 主な理由 | スコア |',
    '| ---: | :--- | :--- | ---: | ---: | ---: | :--- | ---: |',
  );

  if (rankedHotspots.length === 0) {
    lines.push('| — | （要改善シグナルなし） | — | 0 | 0 | 0 | — | 0 |');
  } else {
    rankedHotspots.forEach((row, idx) => {
      const unclearCount = Math.max(0, row.negativeFeedbackCount - row.issueCount);
      const target = row.sampleProblemId
        ? `${row.sampleProblemId}（${sanitizeCell(row.unitTitle)}）`
        : `自由入力：${row.unitId}（${sanitizeCell(row.unitTitle)}）`;
      const reason = row.topReasonTag
        ? (REASON_LABEL_MAP[row.topReasonTag] ?? row.topReasonTag)
        : '—';
      lines.push(
        `| ${idx + 1} | ${target} | ${row.subjectId} | ${row.issueCount} | ${unclearCount} | ${row.rephraseCount} | ${reason} | ${computeHotspotScore(row)} |`,
      );
    });
  }

  lines.push(
    '',
    '## 4. 生成元・モデル別パフォーマンス',
    '',
    '| モデル | セッション | 平均応答 | 推定平均単価（USD） |',
    '| :--- | ---: | ---: | ---: |',
  );

  if (input.byModel.length === 0) {
    lines.push('| （データなし） | 0 | — | — |');
  } else {
    for (const row of input.byModel) {
      const usd = (row.avgCostMicrousd / 1_000_000).toFixed(5);
      lines.push(
        `| ${row.modelName} | ${row.sessions} | ${Math.round(row.avgLatencyMs)}ms | $${usd} |`,
      );
    }
  }

  lines.push(
    '',
    '## 5. ブラウザ異常レポート（ゼロPII・旧タブ/通信エラー検知）',
    '',
    '| 種別 | 画面 | ブラウザ | 件数 | 内容サンプル |',
    '| :--- | :--- | :--- | ---: | :--- |',
  );

  if (!input.clientErrors || input.clientErrors.length === 0) {
    lines.push('| （異常レポートなし） | — | — | 0 | — |');
  } else {
    for (const err of input.clientErrors) {
      lines.push(
        `| ${err.errorKind} | ${sanitizeCell(err.routePattern)} | ${err.browserFamily} | ${err.count} | ${sanitizeCell(err.sampleMessage.slice(0, 80))} |`,
      );
    }
  }

  lines.push(
    '',
    '## 6. 主要クリック・導線イベント（匿名カウント）',
    '',
    '| イベント | 詳細 | 件数 |',
    '| :--- | :--- | ---: |',
  );

  if (!input.uiEvents || input.uiEvents.length === 0) {
    lines.push('| （イベントなし） | — | 0 |');
  } else {
    for (const ev of input.uiEvents) {
      lines.push(`| ${ev.eventName} | ${sanitizeCell(ev.detailTag ?? '—')} | ${ev.count} |`);
    }
    const spacedClicks = input.uiEvents
      .filter((ev) => ev.eventName === 'spaced_next_click')
      .reduce((sum, ev) => sum + ev.count, 0);
    lines.push(
      '',
      `- 分散学習おすすめクリック数: **${spacedClicks}**（対セッション比: **${formatPercent(spacedClicks, funnel.totalSessions)}**）`,
    );
  }

  if (input.comments && input.comments.length > 0) {
    lines.push(
      '',
      '## 7. マスク済みフィードバックメモ（--include-comments 指定時のみ）',
      '',
      '| 更新日 | 評価 | 理由 | 対象 | メモ |',
      '| :--- | :--- | :--- | :--- | :--- |',
    );
    for (const c of input.comments) {
      const dateShort = c.updatedAt.slice(0, 10);
      const target = c.sampleProblemId ?? c.unitId;
      const reason = c.reasonTag ? (REASON_LABEL_MAP[c.reasonTag] ?? c.reasonTag) : '—';
      lines.push(
        `| ${dateShort} | ${c.rating} | ${reason} | ${target} | ${sanitizeCell(c.commentMasked)} |`,
      );
    }
  }

  return `${lines.join('\n')}\n`;
}
