import { env } from 'cloudflare:workers';
import { StartSampleProblemButton } from '@/features/curriculum/components/StartSampleProblemButton';
import { UnitNavLinks } from '@/features/curriculum/components/UnitNavLinks';
import { formatGradeLabel } from '@/features/curriculum/domain/dag';
import { ASPECT_LABELS, DIFFICULTY_LABELS } from '@/features/curriculum/domain/practice-filter';
import {
  PROBLEM_OG_HEIGHT,
  PROBLEM_OG_WIDTH,
  resolveProblemOgImageUrl,
} from '@/features/curriculum/domain/problem-og';
import { getSubjectMeta } from '@/features/curriculum/domain/subjects';
import {
  getActiveSampleProblemById,
  getUnitLearningNav,
} from '@/features/curriculum/repositories/unit-repository';
import { STUCK_TYPE_LABELS } from '@/features/explanation/domain/schema';
import { createDb } from '@/shared/db/client';
import { buildProblemShareContent, isValidSampleProblemId } from '@/shared/share/share-utils';
import { MathInlineText } from '@/shared/ui/MathMarkdown';
import { ShareBar } from '@/shared/ui/ShareBar';
import { ArrowLeft, Lock } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  if (!isValidSampleProblemId(id)) {
    return {
      title: '問題が見つかりません｜ワイリー（Whyly）',
      robots: { index: false, follow: false },
    };
  }
  const db = createDb(env.DB);
  const sample = await getActiveSampleProblemById(db, id);
  if (!sample) {
    return {
      title: '問題が見つかりません｜ワイリー（Whyly）',
      robots: { index: false, follow: false },
    };
  }
  const subject = getSubjectMeta(sample.subjectId);
  const gradeLabel = formatGradeLabel(sample.gradeLevel);
  const title = `${sample.title}｜${subject.name}・${gradeLabel}｜ワイリー`;
  const plainProblem = sample.problemText.replace(/\s+/g, ' ').replace(/\$/g, '').slice(0, 110);
  const description = `答えをいきなり教えない1分カード：${plainProblem}（${sample.unitTitle}）`;
  const ogImageUrl = resolveProblemOgImageUrl(sample.id);

  return {
    title,
    description,
    alternates: { canonical: `/p/${sample.id}` },
    openGraph: {
      title,
      description,
      url: `/p/${sample.id}`,
      siteName: 'ワイリー（Whyly）',
      locale: 'ja_JP',
      type: 'article',
      images: [
        {
          url: ogImageUrl,
          width: PROBLEM_OG_WIDTH,
          height: PROBLEM_OG_HEIGHT,
          type: 'image/jpeg',
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export default async function PublicProblemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!isValidSampleProblemId(id)) notFound();

  const db = createDb(env.DB);
  const sample = await getActiveSampleProblemById(db, id);
  if (!sample) notFound();

  const subject = getSubjectMeta(sample.subjectId);
  const gradeLabel = formatGradeLabel(sample.gradeLevel);
  const unitNav = await getUnitLearningNav(db, sample.unitId, subject.id, 3);
  const shareContent = buildProblemShareContent({
    id: sample.id,
    subjectId: subject.id,
    gradeLevel: sample.gradeLevel,
    title: sample.title,
    mode: 'challenge',
  });
  const backHref = `/practice?subject=${subject.id}&grade=${sample.gradeLevel}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <Link
          href={backHref}
          className="inline-flex min-h-[32px] items-center gap-1 font-medium text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          {subject.shortName}・{gradeLabel}のライブラリへ
        </Link>
        <span className="text-[11px] font-medium text-ink-muted">公開問題カード</span>
      </div>

      <article className="rounded-xl border border-border-subtle border-t-2 border-t-ink bg-surface p-6 shadow-[var(--shadow-card)] sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded px-2 py-0.5 text-[11px] font-semibold ${subject.badgeClassName}`}
          >
            {subject.shortName}・{gradeLabel}
          </span>
          <span className="rounded bg-surface-muted px-2 py-0.5 text-[11px] font-medium text-ink-secondary">
            {ASPECT_LABELS[sample.mextAspect]}・{DIFFICULTY_LABELS[sample.difficulty]}
          </span>
          <span className="text-[11px] text-ink-muted">{sample.unitTitle}</span>
        </div>

        <h1 className="font-editorial mt-4 text-2xl font-bold leading-snug tracking-tight text-ink sm:text-[28px]">
          {sample.title}
        </h1>

        <div className="notebook-rules mt-5 border-l-2 border-border-strong bg-canvas/75 px-4 py-3.5 text-[15px] leading-[28px] text-ink">
          <p className="whitespace-pre-line">
            <MathInlineText text={sample.problemText} />
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            答えの道筋は、ズレ診断と図解を見てから自分のタイミングで開けます
          </span>
          <span>つまずき例：{STUCK_TYPE_LABELS[sample.defaultStuckType].label}</span>
        </div>

        <div className="mt-6">
          <StartSampleProblemButton sample={sample} />
        </div>

        <div className="mt-7 border-t border-border-subtle pt-5">
          <ShareBar
            content={shareContent}
            label="この問題を友達・保護者・SNSにシェア"
            note="ログイン不要で、相手もそのまま同じ問題から1分カードを試せます。"
          />
        </div>
      </article>

      <UnitNavLinks nav={unitNav} heading="単元のつながりで学ぶ" />
    </div>
  );
}
