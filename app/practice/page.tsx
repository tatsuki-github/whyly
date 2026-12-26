import { env } from 'cloudflare:workers';
import { PracticeGallery } from '@/features/curriculum/components/PracticeGallery';
import {
  countUniqueUnits,
  parsePracticeSearchParams,
} from '@/features/curriculum/domain/practice-filter';
import { listActiveSampleProblems } from '@/features/curriculum/repositories/unit-repository';
import { getLearnerSampleProgressMap } from '@/features/history/repositories/history-repository';
import { findGuestLearnerIdReadOnly } from '@/shared/auth/resolve-learner';
import { createDb } from '@/shared/db/client';
import { ArrowLeft, PlusCircle, Sparkles } from 'lucide-react';
import { headers } from 'next/headers';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function PracticePage({
  searchParams,
}: {
  searchParams?:
    | Promise<Record<string, string | string[] | undefined>>
    | Record<string, string | string[] | undefined>;
}) {
  const db = createDb(env.DB);
  const headerList = await headers();
  const [resolvedParams, learnerId, problems] = await Promise.all([
    Promise.resolve(searchParams ?? {}),
    findGuestLearnerIdReadOnly(headerList.get('cookie'), db),
    listActiveSampleProblems(db),
  ]);
  const initialFilters = parsePracticeSearchParams(resolvedParams);
  const unitCount = countUniqueUnits(problems);
  const progressBySampleId = learnerId ? await getLearnerSampleProgressMap(env.DB, learnerId) : {};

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
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />全{unitCount}単元・
              {problems.length}問収録（類題つき）
            </span>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-ink">
              5教科 学習ライブラリ
            </h1>
            <p className="mt-1 text-sm text-ink-secondary">
              中学3年間・5教科（数学・英語・理科・社会・国語）の主要単元をすべて収録。検索・学年・学習状況から選んで、すぐ『なぜ』カードで学べます。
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

      <PracticeGallery
        items={problems}
        progressBySampleId={progressBySampleId}
        initialFilters={initialFilters}
      />
    </div>
  );
}
