import { env } from 'cloudflare:workers';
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
import {
  getUnitById,
  getUnitLearningNav,
  listActiveSampleProblemsByUnitId,
} from '@/features/curriculum/repositories/unit-repository';
import { STUCK_TYPE_LABELS } from '@/features/explanation/domain/schema';
import { createDb } from '@/shared/db/client';
import { JsonLdScript } from '@/shared/seo/JsonLdScript';
import {
  buildBreadcrumbJsonLd,
  buildUnitLearningResourceJsonLd,
  isValidUnitId,
} from '@/shared/seo/json-ld';
import { buildUnitShareContent } from '@/shared/share/share-utils';
import { MathBlock, MathInlineText } from '@/shared/ui/MathMarkdown';
import { ShareBar } from '@/shared/ui/ShareBar';
import { ArrowLeft, ArrowRight, BookOpen, ClipboardCheck, Printer } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ unitId: string }>;
}): Promise<Metadata> {
  const { unitId } = await params;
  if (!isValidUnitId(unitId)) {
    return {
      title: '単元が見つかりません｜ワイリー（Whyly）',
      robots: { index: false, follow: false },
    };
  }
  const db = createDb(env.DB);
  const [unit, problems] = await Promise.all([
    getUnitById(db, unitId),
    listActiveSampleProblemsByUnitId(db, unitId),
  ]);
  if (!unit || problems.length === 0) {
    return {
      title: '単元が見つかりません｜ワイリー（Whyly）',
      robots: { index: false, follow: false },
    };
  }
  const subject = getSubjectMeta(unit.subjectId);
  const gradeBadge = getDisplayGradeBadge({ unitId: unit.id, gradeLevel: unit.gradeLevel });
  const title = `${unit.title}（${subject.shortName}・${gradeBadge}）の30秒おさらいと練習問題｜ワイリー`;
  const description = `${unit.summary30s.slice(0, 110)} 答えをいきなり教えない解説カード${problems.length}問＋類題つき。`;
  const repProblem = problems[1] ?? problems[0];
  const ogImageUrl = repProblem ? resolveProblemOgImageUrl(repProblem.id) : '/og-image.png';

  return {
    title,
    description,
    alternates: { canonical: `/u/${unit.id}` },
    openGraph: {
      title,
      description,
      url: `/u/${unit.id}`,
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

export default async function UnitHubPage({
  params,
}: {
  params: Promise<{ unitId: string }>;
}) {
  const { unitId } = await params;
  if (!isValidUnitId(unitId)) notFound();

  const db = createDb(env.DB);
  const [unit, problems] = await Promise.all([
    getUnitById(db, unitId),
    listActiveSampleProblemsByUnitId(db, unitId),
  ]);
  if (!unit || problems.length === 0) notFound();

  const subject = getSubjectMeta(unit.subjectId);
  const gradeBadge = getDisplayGradeBadge({ unitId: unit.id, gradeLevel: unit.gradeLevel });
  const unitNav = await getUnitLearningNav(db, unit.id, subject.id, 3);
  const backHref = `/practice?subject=${subject.id}&grade=${unit.gradeLevel}`;
  const shareContent = buildUnitShareContent({
    unitId: unit.id,
    subjectId: subject.id,
    gradeBadge,
    title: unit.title,
    problemCount: problems.length,
  });

  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: 'ホーム', path: '/' },
    { name: `${subject.shortName}・${gradeBadge}`, path: backHref },
    { name: unit.title, path: `/u/${unit.id}` },
  ]);
  const resourceLd = buildUnitLearningResourceJsonLd({
    unitId: unit.id,
    title: unit.title,
    description: unit.summary30s,
    subjectName: subject.name,
    gradeLabel: gradeBadge,
    domainCategory: unit.domainCategory,
    problemIds: problems.map((p) => p.id),
  });

  return (
    <div className="space-y-6">
      <JsonLdScript data={breadcrumbLd} />
      <JsonLdScript data={resourceLd} />

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <Link
          href={backHref}
          className="inline-flex min-h-[32px] items-center gap-1 font-medium text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          {subject.shortName}・{gradeBadge}のライブラリへ
        </Link>
        <span className="text-[11px] font-medium text-ink-muted">{unit.domainCategory}</span>
      </div>

      {/* Unit 30s Overview */}
      <article className="rounded-xl border border-border-subtle border-t-2 border-t-ink bg-surface p-6 shadow-[var(--shadow-card)] sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded px-2 py-0.5 text-[11px] font-semibold ${subject.badgeClassName}`}
          >
            {subject.shortName}・{gradeBadge}
          </span>
          <span className="rounded bg-surface-muted px-2 py-0.5 text-[11px] font-medium text-ink-secondary">
            {unit.domainCategory}
          </span>
        </div>

        <h1 className="font-editorial mt-4 text-[22px] font-bold leading-snug tracking-tight text-ink [text-wrap:balance] sm:text-[28px]">
          {unit.title}
        </h1>

        <section
          aria-label="30秒おさらい"
          className="mt-5 space-y-3 rounded-lg border border-border-subtle bg-canvas/80 p-4"
        >
          <div className="flex items-center gap-1.5 text-xs font-bold text-ink">
            <BookOpen className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
            <span>30秒おさらい</span>
          </div>
          <p className="text-[14px] leading-[1.85] text-ink-secondary">
            <MathInlineText text={unit.summary30s} />
          </p>
          {unit.keyFormulaTex ? (
            <div className="pt-1">
              <MathBlock tex={unit.keyFormulaTex} />
            </div>
          ) : null}
        </section>

        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href={`/practice/print?units=${encodeURIComponent(unit.id)}`}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3.5 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
          >
            <Printer className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
            この単元の弱点プリント（A4）
          </Link>
          <Link
            href={`/practice/mock-test?units=${encodeURIComponent(unit.id)}`}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3.5 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
          >
            <ClipboardCheck className="h-3.5 w-3.5 text-insight-700" aria-hidden="true" />
            この単元のミニテスト
          </Link>
        </div>

        <div className="mt-5 border-t border-border-subtle pt-5">
          <ShareBar
            content={shareContent}
            label="この単元まとめを友達・保護者・SNSにシェア"
            note="ログイン不要で、30秒おさらいと全3問をそのまま開けます。"
          />
        </div>
      </article>

      {/* Problems in this unit */}
      <section aria-label="この単元の解説カード" className="space-y-3.5">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-editorial text-[17px] font-bold text-ink">
            この単元の解説カード（{problems.length}問）
          </h2>
          <span className="text-[11px] text-ink-muted">答えを見ずに1分で確認</span>
        </div>

        <ul className="space-y-3">
          {problems.map((problem) => (
            <li key={problem.id}>
              <Link
                href={`/p/${problem.id}`}
                className="group block rounded-xl border border-border-subtle bg-surface p-4 shadow-[var(--shadow-card)] transition-colors hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded bg-surface-muted px-2 py-0.5 text-[11px] font-medium text-ink-secondary">
                    {ASPECT_LABELS[problem.mextAspect]}・{DIFFICULTY_LABELS[problem.difficulty]}
                  </span>
                  <span className="text-[11px] text-ink-muted">
                    つまずき例：{STUCK_TYPE_LABELS[problem.defaultStuckType].label}
                  </span>
                </div>

                <h3 className="mt-2.5 text-[15px] font-bold leading-snug text-ink group-hover:text-brand-700">
                  {problem.title}
                </h3>

                <p className="mt-2 line-clamp-2 whitespace-pre-line border-l-2 border-border-strong bg-canvas/75 px-3 py-2 text-xs leading-relaxed text-ink-secondary">
                  <MathInlineText text={problem.problemText} />
                </p>

                <div className="mt-3 flex items-center justify-end gap-1 text-xs font-semibold text-brand-700">
                  <span>1分カードを開く</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <UnitNavLinks nav={unitNav} heading="単元のつながりで学ぶ" />
    </div>
  );
}
