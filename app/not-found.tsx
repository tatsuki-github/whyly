import { BookOpen, Home, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-md rounded-3xl border border-border-subtle bg-surface p-7 text-center shadow-[var(--shadow-card)]">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
        <Sparkles className="h-6 w-6" aria-hidden="true" />
      </span>
      <p className="mt-4 text-xs font-bold tracking-wider text-brand-600">404 NOT FOUND</p>
      <h1 className="mt-1 text-xl font-extrabold text-ink">このページは見つかりませんでした</h1>
      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
        URL
        が変わったか、別の端末の学習ノートかもしれません。ライブラリやホームからすぐ始められるよ。
      </p>
      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
        <Link
          href="/practice"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-5 text-sm font-bold text-white transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          ライブラリを開く
        </Link>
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
