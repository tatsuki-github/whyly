'use client';

import { HistoryView } from '@/features/history/components/HistoryView';
import type {
  SessionHistoryItem,
  StumbleTrendItem,
} from '@/features/history/repositories/history-repository';
import { useEffect, useState } from 'react';

type HistoryState =
  | { readonly status: 'loading' }
  | {
      readonly status: 'success';
      readonly items: readonly SessionHistoryItem[];
      readonly nextCursor: string | null;
      readonly trends: readonly StumbleTrendItem[];
    }
  | { readonly status: 'error'; readonly message: string };

export function HistoryPageClient() {
  const [state, setState] = useState<HistoryState>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/sessions?limit=20', { signal: controller.signal })
      .then(async (res) => {
        const json = (await res.json()) as {
          items?: SessionHistoryItem[];
          nextCursor?: string | null;
          stumbleTrends?: StumbleTrendItem[];
          detail?: string;
        };
        if (!res.ok) {
          setState({ status: 'error', message: json.detail ?? '履歴を読み込めませんでした。' });
          return;
        }
        setState({
          status: 'success',
          items: json.items ?? [],
          nextCursor: json.nextCursor ?? null,
          trends: json.stumbleTrends ?? [],
        });
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setState({ status: 'error', message: '通信エラーが発生しました。' });
      });

    return () => controller.abort();
  }, []);

  if (state.status === 'loading') {
    return (
      <div className="space-y-3" aria-busy="true" aria-label="ふりかえり記録を読み込み中">
        <div className="h-32 animate-pulse rounded-2xl bg-surface-muted" />
        <div className="h-24 animate-pulse rounded-2xl bg-surface-muted" />
        <div className="h-24 animate-pulse rounded-2xl bg-surface-muted" />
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
    <HistoryView
      initialItems={state.items}
      initialCursor={state.nextCursor}
      trends={state.trends}
    />
  );
}
