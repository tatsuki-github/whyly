'use client';

import type { SummaryWindowDays } from '@/features/billing/domain/plans';
import { WeeklySummaryView } from '@/features/summary/components/WeeklySummaryView';
import type { WeeklySummaryPayload } from '@/features/summary/domain/weekly-summary';
import { useEffect, useState } from 'react';

type SummaryState =
  | { readonly status: 'loading' }
  | { readonly status: 'success'; readonly data: WeeklySummaryPayload }
  | { readonly status: 'error'; readonly message: string };

export function SummaryPageClient() {
  const [windowDays, setWindowDays] = useState<SummaryWindowDays>(7);
  const [state, setState] = useState<SummaryState>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    const query = windowDays === 7 ? '' : `?days=${windowDays}`;
    fetch(`/api/summary/weekly${query}`, { signal: controller.signal, cache: 'no-store' })
      .then(async (res) => {
        const json = (await res.json()) as WeeklySummaryPayload & { detail?: string };
        if (!res.ok) {
          setState({ status: 'error', message: json.detail ?? 'サマリーを読み込めませんでした。' });
          return;
        }
        setState({ status: 'success', data: json });
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setState({ status: 'error', message: '通信エラーが発生しました。' });
      });

    return () => controller.abort();
  }, [windowDays]);

  if (state.status === 'loading') {
    return (
      <div className="space-y-3" aria-busy="true" aria-label="今週のサマリーを読み込み中">
        <div className="h-20 animate-pulse rounded-2xl bg-surface-muted" />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="h-28 animate-pulse rounded-2xl bg-surface-muted" />
          <div className="h-28 animate-pulse rounded-2xl bg-surface-muted" />
          <div className="h-28 animate-pulse rounded-2xl bg-surface-muted" />
        </div>
        <div className="h-44 animate-pulse rounded-2xl bg-surface-muted" />
      </div>
    );
  }

  if (state.status === 'error') {
    return (
      <div
        role="alert"
        className="rounded-2xl border border-amber-200 bg-hint-50 p-5 text-sm text-hint-700"
      >
        {state.message}
      </div>
    );
  }

  return (
    <WeeklySummaryView
      summary={state.data}
      selectedDays={windowDays}
      onChangeDays={state.data.planTier === 'plus' ? setWindowDays : undefined}
    />
  );
}
