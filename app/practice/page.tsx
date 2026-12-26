import { env } from 'cloudflare:workers';
import { PracticeGallery } from '@/features/curriculum/components/PracticeGallery';
import { listActiveSampleProblems } from '@/features/curriculum/repositories/unit-repository';
import { createDb } from '@/shared/db/client';
import { ArrowLeft, PlusCircle, Sparkles } from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function PracticePage() {
  const db = createDb(env.DB);
  const problems = await listActiveSampleProblems(db);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Link
          href="/"
          className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2 text-xs font-semibold text-ink-secondary hover:bg-surface-muted hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          ホームへ
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />全{problems.length}問・すぐ開く
            </span>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-ink">
              おすすめ問題ライブラリ
            </h1>
            <p className="mt-1 text-sm text-ink-secondary">
              中学5教科（数学・英語・理科・社会・国語）×
              中1〜中3の定番単元を厳選。ワンタップで段階的『なぜ』カードを体験できます。
            </p>
          </div>
          <Link
            href="/ask"
            className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-xl border border-border-subtle bg-surface px-4 text-xs font-bold text-ink hover:bg-surface-muted"
          >
            <PlusCircle className="h-4 w-4" aria-hidden="true" />
            自分の問題を質問する
          </Link>
        </div>
      </div>

      <PracticeGallery items={problems} />
    </div>
  );
}
