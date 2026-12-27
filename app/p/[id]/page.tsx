import { env } from 'cloudflare:workers';
import { SpacedNextSection } from '@/features/curriculum/components/SpacedNextSection';
import { StartSampleProblemButton } from '@/features/curriculum/components/StartSampleProblemButton';
import { UnitNavLinks } from '@/features/curriculum/components/UnitNavLinks';
import {
  ASPECT_LABELS,
  DIFFICULTY_LABELS,
  getDisplayGradeBadge,
} from '@/features/curriculum/domain/practice-filter';
import {
  PROBLEM_OG_HEIGHT,
  PROBLEM_OG_WIDTH,
  resolveProblemOgImageUrl,
} from '@/features/curriculum/domain/problem-og';
import { getSubjectMeta } from '@/features/curriculum/domain/subjects';
import { getSpacedRecommendationsForProblem } from '@/features/curriculum/repositories/spaced-recommendation-repository';
import {
  getActiveSampleProblemById,
  getUnitById,
  getUnitLearningNav,
  listActiveSampleProblemsByUnitId,
} from '@/features/curriculum/repositories/unit-repository';
import { STUCK_TYPE_LABELS } from '@/features/explanation/domain/schema';
import { findGuestLearnerIdReadOnly } from '@/shared/auth/resolve-learner';
import { createDb } from '@/shared/db/client';
import { JsonLdScript } from '@/shared/seo/JsonLdScript';
import { buildBreadcrumbJsonLd, buildProblemLearningResourceJsonLd } from '@/shared/seo/json-ld';
import { buildProblemShareContent, isValidSampleProblemId } from '@/shared/share/share-utils';
import { MathBlock, MathInlineText } from '@/shared/ui/MathMarkdown';
import { ShareBar } from '@/shared/ui/ShareBar';
import { ArrowLeft, ArrowRight, BookOpen, Lock } from 'lucide-react';
import type { Metadata } from 'next';
import { headers } from 'next/headers';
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
  const gradeBadge = getDisplayGradeBadge(sample);
  const title = `${sample.title}｜${subject.name}・${gradeBadge}｜ワイリー`;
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
  const gradeBadge = getDisplayGradeBadge(sample);
  const headerList = await headers();
  const [unit, unitProblems, unitNav, learnerId] = await Promise.all([
    getUnitById(db, sample.unitId),
    listActiveSampleProblemsByUnitId(db, sample.unitId),
    getUnitLearningNav(db, sample.unitId, subject.id, 3),
    findGuestLearnerIdReadOnly(headerList.get('cookie'), db),
  ]);
  const spacedNext = await getSpacedRecommendationsForProblem({
    d1: env.DB,
    db,
    learnerId,
    currentSampleId: sample.id,
    currentUnitId: sample.unitId,
    currentSubjectId: subject.id,
    currentGradeLevel: sample.gradeLevel,
    currentAspect: sample.mextAspect,
    unitNav,
    limit: 3,
  });
  const siblingProblems = unitProblems.filter((p) => p.id !== sample.id);
  const shareContent = buildProblemShareContent({
    id: sample.id,
    subjectId: subject.id,
    gradeLevel: sample.gradeLevel,
    title: sample.title,
    mode: 'challenge',
  });
  const backHref = `/practice?subject=${subject.id}&grade=${sample.gradeLevel}`;
  const unitHref = `/u/${sample.unitId}`;
  const plainProblem = sample.problemText.replace(/\s+/g, ' ').replace(/\$/g, '').slice(0, 110);

  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: 'ホーム', path: '/' },
    { name: `${subject.shortName}・${gradeBadge}`, path: backHref },
    { name: sample.unitTitle, path: unitHref },
    { name: sample.title, path: `/p/${sample.id}` },
  ]);
  const problemLd = buildProblemLearningResourceJsonLd({
    sampleId: sample.id,
    unitId: sample.unitId,
    unitTitle: sample.unitTitle,
    title: sample.title,
    description: `答えをいきなり教えない1分カード：${plainProblem}（${sample.unitTitle}）`,
    subjectName: subject.name,
    gradeLabel: gradeBadge,
    aspectLabel: ASPECT_LABELS[sample.mextAspect],
    ogImageUrl: resolveProblemOgImageUrl(sample.id),
  });

  return (
    <div className="space-y-6">
      <JsonLdScript data={breadcrumbLd} />
      <JsonLdScript data={problemLd} />

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <Link
          href={backHref}
          className="inline-flex min-h-[32px] items-center gap-1 font-medium text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          {subject.shortName}・{gradeBadge}のライブラリへ
        </Link>
        <span className="text-[11px] font-medium text-ink-muted">公開問題カード</span>
      </div>

      <article className="rounded-xl border border-border-subtle border-t-2 border-t-ink bg-surface p-6 shadow-[var(--shadow-card)] sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded px-2 py-0.5 text-[11px] font-semibold ${subject.badgeClassName}`}
          >
            {subject.shortName}・{gradeBadge}
          </span>
          <span className="rounded bg-surface-muted px-2 py-0.5 text-[11px] font-medium text-ink-secondary">
            {ASPECT_LABELS[sample.mextAspect]}・{DIFFICULTY_LABELS[sample.difficulty]}
          </span>
          <Link
            href={unitHref}
            className="text-[11px] font-medium text-ink-muted underline-offset-2 hover:text-brand-700 hover:underline"
          >
            {sample.unitTitle}
          </Link>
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

      {unit ? (
        <section
          aria-label="この単元の30秒おさらい"
          className="space-y-3 rounded-xl border border-border-subtle bg-surface p-5 shadow-[var(--shadow-card)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-sm font-bold text-ink">
              <BookOpen className="h-4 w-4 text-brand-700" aria-hidden="true" />
              <span>この単元の30秒おさらい</span>
            </div>
            <Link
              href={unitHref}
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:underline"
            >
              単元まとめを見る
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
          <p className="text-[13px] leading-[1.85] text-ink-secondary">
            <MathInlineText text={unit.summary30s} />
          </p>
          {unit.keyFormulaTex ? <MathBlock tex={unit.keyFormulaTex} /> : null}
        </section>
      ) : null}

      <SpacedNextSection items={spacedNext} />

      {siblingProblems.length > 0 ? (
        <section aria-label="同じ単元のほかの問題" className="space-y-3">
          <h2 className="font-editorial text-[17px] font-bold text-ink">
            同じ単元のほかの問題（{siblingProblems.length}問）
          </h2>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {siblingProblems.map((sibling) => (
              <li key={sibling.id}>
                <Link
                  href={`/p/${sibling.id}`}
                  className="group flex h-full flex-col rounded-xl border border-border-subtle bg-surface p-4 shadow-[var(--shadow-card)] transition-colors hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
                >
                  <span className="w-fit rounded bg-surface-muted px-2 py-0.5 text-[11px] font-medium text-ink-secondary">
                    {ASPECT_LABELS[sibling.mextAspect]}・{DIFFICULTY_LABELS[sibling.difficulty]}
                  </span>
                  <span className="mt-2 flex-1 text-[14px] font-bold leading-snug text-ink group-hover:text-brand-700">
                    {sibling.title}
                  </span>
                  <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-brand-700">
                    この問題を解く
                    <ArrowRight
                      className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <UnitNavLinks nav={unitNav} heading="単元のつながりで学ぶ" />
    </div>
  );
}
