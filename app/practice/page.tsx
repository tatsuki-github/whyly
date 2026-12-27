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
import type { Metadata } from 'next';
import { headers } from 'next/headers';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: '中学5教科 学習ライブラリ（168単元・504問）｜ワイリー（Whyly）',
  description:
    '数学・英語・理科・社会・国語の全168単元・504問（類題504問）から、学年・分野・観点・テスト範囲で絞り込んで学べる無料ライブラリ。',
  alternates: { canonical: '/practice' },
};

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
    <div className="space-y-4 sm:space-y-6">
      <div className="space-y-1.5 sm:space-y-2.5">
        <Link
          href="/"
          className="inline-flex min-h-[28px] items-center gap-1 text-xs font-medium text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          ホームへ
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="min-w-0">
            <h1 className="font-editorial text-[22px] font-bold tracking-tight text-ink sm:text-[26px]">
              5教科 学習ライブラリ
            </h1>
            <p className="mt-0.5 text-[12px] text-ink-secondary sm:mt-1 sm:text-[13px]">
              全{unitCount}単元・{problems.length}問（類題つき）から選んで学べます。
            </p>
          </div>
          <Link
            href="/ask"
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3.5 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-surface-muted/60"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            質問する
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
