'use client';

import { formatGradeLabel } from '@/features/curriculum/domain/dag';
import {
  DAILY_REVIEW_REASON_META,
  type DailyReviewItem,
} from '@/features/curriculum/domain/exam-scope';
import { getSubjectMeta } from '@/features/curriculum/domain/subjects';
import { ArrowRight, Bookmark } from 'lucide-react';
import Link from 'next/link';

export function DailyReviewQueue({
  items,
  pinnedUnitCount,
}: {
  items: readonly DailyReviewItem[];
  pinnedUnitCount: number;
}) {
  if (items.length === 0) return null;

  return (
    <section
      aria-label="今日の復習キュー"
      className="rounded-xl border border-border-subtle border-t-2 border-t-brand-600 bg-surface p-4 shadow-[var(--shadow-card)] sm:p-5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex items-center gap-2">
          <Bookmark className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
          <h2 className="font-editorial text-[17px] font-bold text-ink">
            今日の復習（{items.length}問）
          </h2>
        </div>
        <span className="text-[11px] text-ink-muted">
          {pinnedUnitCount > 0
            ? `テスト範囲 ${pinnedUnitCount}単元を優先表示`
            : '要復習・学習中からスキマ時間用にピックアップ'}
        </span>
      </div>

      <ul className="mt-3 divide-y divide-border-subtle rounded-lg border border-border-subtle bg-canvas/55">
        {items.map(({ sample, reason }) => {
          const subject = getSubjectMeta(sample.subjectId);
          const reasonMeta = DAILY_REVIEW_REASON_META[reason];
          return (
            <li key={sample.id}>
              <Link
                href={`/p/${sample.id}`}
                className="group flex min-h-[52px] items-center justify-between gap-3 px-3.5 py-2.5 transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-600"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${subject.badgeClassName}`}
                    >
                      {subject.shortName}・{formatGradeLabel(sample.gradeLevel)}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${reasonMeta.className}`}
                    >
                      {reasonMeta.label}
                    </span>
                  </div>
                  <p className="truncate text-[13px] font-semibold text-ink group-hover:text-brand-700">
                    {sample.title}
                  </p>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-brand-700"
                  aria-hidden="true"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
