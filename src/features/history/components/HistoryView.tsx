'use client';

import { formatGradeLabel } from '@/features/curriculum/domain/dag';
import { STUCK_TYPE_LABELS } from '@/features/explanation/domain/schema';
import type {
  SessionHistoryItem,
  StumbleTrendItem,
} from '@/features/history/repositories/history-repository';
import { ArrowRight, Award, BookOpen, Compass, Loader2 } from 'lucide-react';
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
        <section className="rounded-2xl border border-violet-200 bg-empathy-50/60 p-5">
          <div className="flex items-center gap-2 text-empathy-700">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
            <h2 className="text-base font-bold">よくさかのぼった土台単元 TOP3</h2>
          </div>
          <p className="mt-1 text-xs text-ink-secondary">
            ここをおさらいすると、今の単元がスッとわかるようになるよ。
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {trends.map((trend, idx) => (
              <div
                key={trend.unitId}
                className="flex h-full flex-col rounded-xl border border-violet-100 bg-surface p-3"
              >
                <span className="text-[11px] font-bold text-empathy-700">
                  #{idx + 1} ・ {formatGradeLabel(trend.gradeLevel)}
                </span>
                <p className="mt-1 flex-1 text-sm font-bold text-ink">{trend.unitTitle}</p>
                <p className="mt-2 text-xs text-ink-muted">
                  出現 {trend.count}回 / 解決 {trend.resolvedCount}回
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="space-y-3">
        <h2 className="text-base font-bold text-ink">これまでの『なぜ』ノート</h2>
        <div className="space-y-2.5">
          {items.map((item) => {
            const badge = item.latestUnderstanding
              ? UNDERSTANDING_LABEL[item.latestUnderstanding]
              : null;
            return (
              <Link
                key={item.id}
                href={`/sessions/${item.id}`}
                className="block rounded-2xl border border-border-subtle bg-surface p-4 shadow-xs transition-all hover:border-brand-300 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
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
                  <span className="text-[11px] text-ink-muted">
                    {new Date(item.createdAt).toLocaleDateString('ja-JP')}
                  </span>
                </div>
                <p className="mt-2 line-clamp-2 text-sm font-medium text-ink">{item.problemText}</p>
                <div className="mt-2 flex items-center justify-between text-[11px] text-ink-muted">
                  <span>{STUCK_TYPE_LABELS[item.stuckType].label}</span>
                  <span>カード {item.maxRevealedStep} / 5 完了</span>
                </div>
              </Link>
            );
          })}
        </div>

        {nextCursor ? (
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
    </div>
  );
}
