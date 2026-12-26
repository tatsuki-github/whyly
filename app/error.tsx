'use client';

import { AlertCircle, Home, RotateCcw } from 'lucide-react';
import Link from 'next/link';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section
      role="alert"
      className="mx-auto max-w-md rounded-3xl border border-amber-200 bg-surface p-7 text-center shadow-[var(--shadow-card)]"
    >
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-hint-50 text-hint-700">
        <AlertCircle className="h-6 w-6" aria-hidden="true" />
      </span>
      <h1 className="mt-4 text-xl font-extrabold text-ink">うまく表示できませんでした</h1>
      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
        一時的な通信エラーや読み込みのずれが起きたみたい。もう一度試すか、ホームに戻ってみよう。
      </p>
      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-5 text-sm font-bold text-white transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          もう一度読み込む
        </button>
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-border-subtle bg-surface px-5 text-sm font-bold text-ink transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          ホームへ
        </Link>
      </div>
    </section>
  );
}
