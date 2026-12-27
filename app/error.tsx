'use client';

import { reportClientError } from '@/shared/telemetry/client';
import { isChunkLoadErrorMessage } from '@/shared/telemetry/telemetry';
import { Home, RotateCcw } from 'lucide-react';
import Link from 'next/link';
import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    const msg = error?.message || error?.digest || 'react_boundary_error';
    reportClientError({
      errorKind: isChunkLoadErrorMessage(msg) ? 'chunk_load' : 'react_boundary',
      message: msg,
    });
  }, [error]);
  return (
    <section
      role="alert"
      className="mx-auto max-w-md rounded-xl border border-border-subtle bg-surface p-7"
    >
      <p className="text-[11px] font-semibold tracking-[0.14em] text-vermilion-700">ERROR</p>
      <h1 className="font-editorial mt-2 text-2xl font-bold text-ink">
        うまく表示できませんでした
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
        一時的な通信エラーや読み込みのずれが起きました。もう一度読み込むか、ホームに戻ってください。
      </p>
      <div className="mt-6 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          もう一度読み込む
        </button>
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          ホームへ
        </Link>
      </div>
    </section>
  );
}
