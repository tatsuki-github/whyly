import { BookOpen, Home } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-md rounded-xl border border-border-subtle bg-surface p-7">
      <p className="text-[11px] font-semibold tracking-[0.14em] text-ink-muted">404 NOT FOUND</p>
      <h1 className="font-editorial mt-2 text-2xl font-bold text-ink">
        このページは見つかりませんでした
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
        URL
        が変わったか、別の端末の学習ノートかもしれません。ライブラリやホームから続けて学習できます。
      </p>
      <div className="mt-6 flex flex-wrap gap-2.5">
        <Link
          href="/practice"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          ライブラリを開く
        </Link>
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
