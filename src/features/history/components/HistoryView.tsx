'use client';

import {
  QuickReviewModal,
  type QuickReviewUnit,
} from '@/features/curriculum/components/QuickReviewModal';
import { formatGradeLabel } from '@/features/curriculum/domain/dag';
import { SUBJECT_LIST, getSubjectMeta } from '@/features/curriculum/domain/subjects';
import { STUCK_TYPE_LABELS } from '@/features/explanation/domain/schema';
import {
  type SubjectFilterValue,
  countHistoryBySubject,
  filterHistoryBySubject,
} from '@/features/history/domain/history-filter';
import type {
  SessionHistoryItem,
  StumbleTrendItem,
} from '@/features/history/repositories/history-repository';
import { MathInlineText } from '@/shared/ui/MathMarkdown';
import { ArrowRight, Award, BookOpen, ChevronRight, Compass, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const UNDERSTANDING_LABEL: Readonly<Record<string, { label: string; className: string }>> = {
  mastered: { label: '説明できた', className: 'bg-insight-50 text-insight-700' },
  almost: { label: 'あとひと息', className: 'bg-hint-50 text-hint-700' },
  needs_review: { label: '見直し中', className: 'bg-empathy-50 text-empathy-700' },
};

export function HistoryView({
  initialItems,
  initialCursor,
  trends,
}: {
  initialItems: readonly SessionHistoryItem[];
  initialCursor: string | null;
  trends: readonly StumbleTrendItem[];
}) {
  const [items, setItems] = useState<readonly SessionHistoryItem[]>(initialItems);
  const [nextCursor, setNextCursor] = useState<string | null>(initialCursor);
  const [loadingMore, setLoadingMore] = useState(false);

  // Minimal UI state — filtered list, counts, and modal unit are derived during render
  const [selectedSubject, setSelectedSubject] = useState<SubjectFilterValue>('all');
  const [openTrendUnitId, setOpenTrendUnitId] = useState<string | null>(null);

  const counts = countHistoryBySubject(items);
  const filteredItems = filterHistoryBySubject(items, selectedSubject);
  const activeTrend = trends.find((t) => t.unitId === openTrendUnitId) ?? null;
  const activeReviewUnit: QuickReviewUnit | null = activeTrend
    ? {
        id: activeTrend.unitId,
        title: activeTrend.unitTitle,
        gradeLevel: activeTrend.gradeLevel,
        summary30s: activeTrend.summary30s,
        keyFormulaTex: activeTrend.keyFormulaTex,
        reasonTemplate: `これまでの記録で ${activeTrend.count}回さかのぼり（解決 ${activeTrend.resolvedCount}回）`,
      }
    : null;

  async function handleLoadMore(): Promise<void> {
    if (!nextCursor || loadingMore) return;
    setLoadingMore(true);
    try {
      const res = await fetch(`/api/sessions?cursor=${encodeURIComponent(nextCursor)}&limit=20`);
      const data = (await res.json()) as {
        items?: SessionHistoryItem[];
        nextCursor?: string | null;
      };
      if (res.ok && data.items) {
        setItems((prev) => [...prev, ...(data.items ?? [])]);
        setNextCursor(data.nextCursor ?? null);
      }
    } finally {
      setLoadingMore(false);
    }
  }

  if (items.length === 0) {
    return (
      <output className="block rounded-2xl border border-dashed border-border-subtle bg-surface p-8 text-center">
        <Compass className="mx-auto h-10 w-10 text-brand-500" aria-hidden="true" />
        <h2 className="mt-3 text-lg font-bold text-ink">まだふりかえり記録がありません</h2>
        <p className="mt-2 text-sm text-ink-secondary">
          1分デモのサンプル問題か、自分の問題を1問試すとここにつまずき傾向が残るよ！
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-brand-600 px-5 text-sm font-bold text-white hover:bg-brand-700"
          >
            サンプル問題を試す
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/ask"
            className="inline-flex min-h-[44px] items-center rounded-xl border border-border-subtle bg-surface px-5 text-sm font-bold text-ink hover:bg-surface-muted"
          >
            自分の問題を質問する
          </Link>
        </div>
      </output>
    );
  }

  return (
    <div className="space-y-6">
      {trends.length > 0 ? (
        <section className="border-t border-b border-border-subtle py-5">
          <div className="flex items-center gap-2 text-empathy-700">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <h2 className="font-editorial text-[17px] font-bold text-ink">
              よくさかのぼった土台単元 TOP3
            </h2>
          </div>
          <p className="mt-1 text-xs text-ink-secondary">
            カードをタップすると、その場で「30秒おさらい」を開けます。
          </p>
          <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {trends.map((trend, idx) => {
              const subject = getSubjectMeta(trend.subjectId);
              return (
                <button
                  key={trend.unitId}
                  type="button"
                  onClick={() => setOpenTrendUnitId(trend.unitId)}
                  aria-label={`${trend.unitTitle}の30秒おさらいを開く`}
                  className="flex h-full w-full flex-col rounded-lg border border-border-subtle bg-surface p-3.5 text-left transition-colors hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="shrink-0 whitespace-nowrap font-editorial text-[11px] font-bold tabular-nums text-ink-muted">
                      0{idx + 1} · {formatGradeLabel(trend.gradeLevel)}
                    </span>
                    <span
                      className={`shrink-0 whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] font-semibold ${subject.badgeClassName}`}
                    >
                      {subject.shortName}
                    </span>
                  </div>
                  <p className="mt-1.5 flex-1 text-sm font-bold text-ink">{trend.unitTitle}</p>
                  <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-border-subtle pt-2 text-[11px]">
                    <span className="tabular-nums text-ink-muted">
                      出現 {trend.count}回 / 解決 {trend.resolvedCount}回
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap font-semibold text-brand-700">
                      30秒おさらい
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      ) : null}

      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-ink">これまでの『なぜ』ノート</h2>
          <span className="text-xs font-medium text-ink-muted">{filteredItems.length}件表示</span>
        </div>

        <fieldset className="flex flex-wrap gap-1.5">
          <legend className="sr-only">教科で絞り込み</legend>
          <button
            type="button"
            aria-pressed={selectedSubject === 'all'}
            onClick={() => setSelectedSubject('all')}
            className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-full border px-3.5 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
              selectedSubject === 'all'
                ? 'border-brand-600 bg-brand-600 text-white shadow-xs'
                : 'border-border-subtle bg-surface text-ink-secondary hover:border-brand-300 hover:text-ink'
            }`}
          >
            全教科 ({counts.all})
          </button>
          {SUBJECT_LIST.map((subj) => {
            const active = selectedSubject === subj.id;
            return (
              <button
                key={subj.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedSubject(subj.id)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-full border px-3.5 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                  active
                    ? 'border-brand-600 bg-brand-600 text-white shadow-xs'
                    : 'border-border-subtle bg-surface text-ink-secondary hover:border-brand-300 hover:text-ink'
                }`}
              >
                {subj.shortName} ({counts[subj.id]})
              </button>
            );
          })}
        </fieldset>

        {filteredItems.length === 0 ? (
          <output className="block rounded-2xl border border-dashed border-border-subtle bg-surface p-6 text-center">
            <p className="text-sm font-bold text-ink">
              {getSubjectMeta(selectedSubject).shortName}のノートはまだ読み込まれていません
            </p>
            <p className="mt-1 text-xs text-ink-secondary">
              全教科に戻すか、過去の記録をもっと読み込んで確認できるよ。
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedSubject('all')}
                className="inline-flex min-h-[40px] items-center rounded-xl bg-brand-600 px-4 text-xs font-bold text-white hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                全教科を表示
              </button>
              {nextCursor ? (
                <button
                  type="button"
                  disabled={loadingMore}
                  onClick={() => void handleLoadMore()}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-border-subtle bg-surface px-4 text-xs font-bold text-ink hover:bg-surface-muted disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                >
                  {loadingMore ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  ) : null}
                  過去の記録をもっと読み込む
                </button>
              ) : null}
            </div>
          </output>
        ) : (
          <div className="space-y-2.5">
            {filteredItems.map((item) => {
              const badge = item.latestUnderstanding
                ? UNDERSTANDING_LABEL[item.latestUnderstanding]
                : null;
              const subject = getSubjectMeta(item.subjectId);
              return (
                <Link
                  key={item.id}
                  href={`/sessions/${item.id}`}
                  className="block rounded-xl border border-border-subtle bg-surface p-4 shadow-[var(--shadow-card)] transition-colors hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                      <span
                        className={`shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-bold ${subject.badgeClassName}`}
                      >
                        {subject.shortName}
                      </span>
                      <span className="shrink-0 whitespace-nowrap rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                        {formatGradeLabel(item.gradeLevel)}・{item.unitTitle}
                      </span>
                      {badge ? (
                        <span
                          className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-bold ${badge.className}`}
                        >
                          <Award className="h-3 w-3" aria-hidden="true" />
                          {badge.label}
                        </span>
                      ) : null}
                    </div>
                    <span className="shrink-0 tabular-nums text-[11px] text-ink-muted">
                      {new Date(item.createdAt).toLocaleDateString('ja-JP')}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm font-medium text-ink">
                    <MathInlineText text={item.problemText} />
                  </p>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-ink-muted">
                    <span>{STUCK_TYPE_LABELS[item.stuckType].label}</span>
                    <span className="tabular-nums font-semibold text-ink-secondary">
                      カード {item.maxRevealedStep} / 5 完了
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {nextCursor && filteredItems.length > 0 ? (
          <button
            type="button"
            disabled={loadingMore}
            onClick={() => void handleLoadMore()}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface text-sm font-bold text-ink hover:bg-surface-muted disabled:opacity-60"
          >
            {loadingMore ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
            もっと見る
          </button>
        ) : null}
      </section>

      <QuickReviewModal
        unit={activeReviewUnit}
        onClose={() => setOpenTrendUnitId(null)}
        contextLabel="よくさかのぼった土台単元"
        closeLabel="わかった！ふりかえりに戻る"
      />
    </div>
  );
}
