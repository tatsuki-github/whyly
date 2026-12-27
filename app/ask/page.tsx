import { AskForm } from '@/features/input/components/AskForm';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: '問題を質問する（テキスト・ノート写真）｜ワイリー（Whyly）',
  description:
    '中学5教科のわからない問題をテキストやノート写真で送ると、答えをいきなり出さず「なぜ？」がわかる段階的カードを作ります（元画像は非保存）。',
  alternates: { canonical: '/ask' },
};

export default async function AskPage({
  searchParams,
}: {
  searchParams?:
    | Promise<Record<string, string | string[] | undefined>>
    | Record<string, string | string[] | undefined>;
}) {
  const resolved = await Promise.resolve(searchParams ?? {});
  const rawMode = Array.isArray(resolved.mode) ? resolved.mode[0] : resolved.mode;
  const initialMode = rawMode === 'ocr' ? 'image_ocr' : 'text';

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/"
          className="inline-flex min-h-[32px] items-center gap-1 text-xs font-medium text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          ホームへ戻る
        </Link>
        <h1 className="font-editorial mt-2 text-[26px] font-bold tracking-tight text-ink">
          どの問題で止まってる？
        </h1>
        <p className="mt-1 text-[13px] text-ink-secondary">
          うまく説明できなくても大丈夫。問題と3択を選ぶだけで「なぜ？」カードを作れます。
        </p>
      </div>

      <section className="rounded-xl border border-border-subtle bg-surface p-5 shadow-[var(--shadow-card)] sm:p-7">
        <AskForm initialMode={initialMode} />
      </section>
    </div>
  );
}
