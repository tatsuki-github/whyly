'use client';

import {
  loadExamDate,
  loadPinnedUnitIds,
  mergePinnedUnitIds,
  saveExamDate,
  savePinnedUnitIds,
} from '@/features/curriculum/domain/exam-scope';
import { BookmarkPlus, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export function ImportExamScopeButton({
  unitIds,
  examDate,
}: {
  readonly unitIds: readonly string[];
  readonly examDate: string | null;
}) {
  const [status, setStatus] = useState<'idle' | 'saved'>('idle');
  const [totalCount, setTotalCount] = useState<number>(0);

  function handleImport(): void {
    const existing = loadPinnedUnitIds();
    const merged = mergePinnedUnitIds(existing, unitIds);
    savePinnedUnitIds(merged);
    if (examDate && !loadExamDate()) {
      saveExamDate(examDate);
    }
    fetch('/api/practice/exam-scope', {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ unitIds: merged }),
    }).catch(() => undefined);
    setTotalCount(merged.length);
    setStatus('saved');
  }

  if (status === 'saved') {
    return (
      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-insight-600/30 bg-insight-50 px-4 py-3 text-xs text-insight-700">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          自分のテスト範囲に追加しました（計 {totalCount} 単元）
        </span>
        <Link href="/practice" className="font-bold underline underline-offset-2 hover:text-ink">
          ライブラリで今日の復習を見る
        </Link>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={handleImport}
      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-5 text-sm font-bold text-white transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 sm:w-auto"
    >
      <BookmarkPlus className="h-4 w-4" aria-hidden="true" />
      自分のテスト範囲にまとめて追加（{unitIds.length}単元）
    </button>
  );
}
