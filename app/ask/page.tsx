import { AskForm } from '@/features/input/components/AskForm';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function AskPage() {
  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/"
          className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2 text-xs font-semibold text-ink-secondary hover:bg-surface-muted hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          ホームへ戻る
        </Link>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-ink">
          どの問題で止まってる？
        </h1>
        <p className="mt-1 text-sm text-ink-secondary">
          うまく説明できなくても大丈夫。問題と3択を選ぶだけで「なぜ？」カードを作るよ。
        </p>
      </div>

      <section className="rounded-3xl border border-border-subtle bg-surface p-5 shadow-xs sm:p-6">
        <AskForm />
      </section>
    </div>
  );
}
