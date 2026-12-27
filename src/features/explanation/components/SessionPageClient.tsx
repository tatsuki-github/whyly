'use client';

import type { SessionClientData } from '@/features/explanation/components/WhyCardDeck';
import { WhyCardDeck } from '@/features/explanation/components/WhyCardDeck';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type LoadState =
  | { readonly status: 'loading' }
  | { readonly status: 'success'; readonly data: SessionClientData }
  | { readonly status: 'error'; readonly message: string };

export function SessionPageClient({ sessionId }: { sessionId: string }) {
  const [state, setState] = useState<LoadState>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: 'loading' });

    fetch(`/api/sessions/${encodeURIComponent(sessionId)}`, { signal: controller.signal })
      .then(async (res) => {
        const json = (await res.json()) as SessionClientData & { detail?: string };
        if (!res.ok) {
          setState({
            status: 'error',
            message: json.detail ?? 'カードを読み込めませんでした。',
          });
          return;
        }
        setState({ status: 'success', data: json });
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setState({ status: 'error', message: '通信エラーが発生しました。' });
      });

    return () => controller.abort();
  }, [sessionId]);

  if (state.status === 'loading') {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="学習カードを読み込み中">
        <p className="flex items-center gap-2 text-xs font-semibold text-ink-secondary">
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 animate-pulse rounded-full bg-brand-600"
          />
          解説カードを開いています…
        </p>
        <div className="h-20 animate-pulse rounded-xl bg-surface-muted" />
        <div className="h-44 animate-pulse rounded-xl bg-surface-muted" />
        <div className="h-14 animate-pulse rounded-xl bg-surface-muted" />
      </div>
    );
  }

  if (state.status === 'error') {
    return (
      <div role="alert" className="rounded-2xl border border-amber-200 bg-hint-50 p-6 text-center">
        <p className="text-base font-bold text-ink">{state.message}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-xl bg-brand-600 px-5 text-sm font-bold text-white hover:bg-brand-700"
          >
            サンプル問題を見る
          </Link>
          <Link
            href="/ask"
            className="inline-flex min-h-[44px] items-center rounded-xl border border-border-subtle bg-surface px-5 text-sm font-bold text-ink hover:bg-surface-muted"
          >
            新しく質問する
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <Link
          href="/"
          className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2 text-xs font-semibold text-ink-secondary hover:bg-surface-muted hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          ホームへ
        </Link>
        <span className="text-xs font-medium text-ink-muted">段階的『なぜ』カード</span>
      </div>
      <WhyCardDeck initial={state.data} />
    </div>
  );
}
