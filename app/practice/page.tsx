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
import { ArrowLeft, Plus } from 'lucide-react';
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
      <div className="space-y-2.5">
        <Link
          href="/"
          className="inline-flex min-h-[32px] items-center gap-1 text-xs font-medium text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          ホームへ
        </Link>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold tabular-nums tracking-[0.12em] text-brand-600">
              全{unitCount}単元・{problems.length}問収録（類題つき）
            </p>
            <h1 className="font-editorial mt-1 text-[26px] font-bold tracking-tight text-ink">
              5教科 学習ライブラリ
            </h1>
            <p className="mt-1 max-w-xl text-[13px] leading-relaxed text-ink-secondary">
              中学3年間・5教科の主要単元を均等に収録。検索・学年・観点から選んで、すぐ『なぜ』カードで学べます。
            </p>
          </div>
          <Link
            href="/ask"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-4 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-surface-muted/60"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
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
