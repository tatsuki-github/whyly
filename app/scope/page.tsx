import { env } from 'cloudflare:workers';
import { ImportExamScopeButton } from '@/features/curriculum/components/ImportExamScopeButton';
import {
  buildExamScopeSharePath,
  computeExamCountdown,
  parseSharedScopeParams,
} from '@/features/curriculum/domain/exam-scope';
import {
  ASPECT_LABELS,
  DIFFICULTY_LABELS,
  getDisplayGradeBadge,
} from '@/features/curriculum/domain/practice-filter';
import { getSubjectMeta } from '@/features/curriculum/domain/subjects';
import {
  getUnitById,
  listActiveSampleProblemsByUnitId,
} from '@/features/curriculum/repositories/unit-repository';
import { createDb } from '@/shared/db/client';
import { buildExamScopeShareContent } from '@/shared/share/share-utils';
import { MathInlineText } from '@/shared/ui/MathMarkdown';
import { ShareBar } from '@/shared/ui/ShareBar';
import { ArrowLeft, ArrowRight, CalendarDays } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'テスト範囲まとめ｜ワイリー（Whyly）',
  description:
    '共有されたテスト範囲の単元まとめと解説カード一覧。ログイン不要でそのまま復習できます。',
  robots: { index: false, follow: true },
};

export default async function SharedScopePage({
  searchParams,
}: {
  searchParams: Promise<Readonly<Record<string, string | string[] | undefined>>>;
}) {
  const params = await searchParams;
  const { unitIds, examDate } = parseSharedScopeParams(params);
  const db = createDb(env.DB);

  const loaded = await Promise.all(
    unitIds.map(async (id) => {
      const [unit, problems] = await Promise.all([
        getUnitById(db, id),
        listActiveSampleProblemsByUnitId(db, id),
      ]);
      if (!unit || problems.length === 0) return null;
      return { unit, problems };
    }),
  );
  const entries = loaded.filter((item): item is NonNullable<typeof item> => item !== null);
  const validUnitIds = entries.map((e) => e.unit.id);
  const countdown = examDate ? computeExamCountdown(examDate) : null;
  const sharePath = buildExamScopeSharePath(validUnitIds, examDate);
  const shareContent = buildExamScopeShareContent({
    path: sharePath,
    unitCount: validUnitIds.length,
    daysLeft:
      countdown?.kind === 'upcoming' || countdown?.kind === 'today' ? countdown.daysLeft : null,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <Link
          href="/practice"
          className="inline-flex min-h-[32px] items-center gap-1 font-medium text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          学習ライブラリへ
        </Link>
        <span className="text-[11px] font-medium text-ink-muted">共有されたテスト範囲</span>
      </div>

      {entries.length === 0 ? (
        <section className="space-y-4 rounded-xl border border-border-subtle bg-surface p-6 text-center">
          <h1 className="font-editorial text-xl font-bold text-ink">
            テスト範囲の単元が見つかりませんでした
          </h1>
          <p className="text-sm text-ink-secondary">
            リンクが途中で切れているか、有効な単元が指定されていません。ライブラリから単元をピン留めして新しい共有リンクを作れます。
          </p>
          <Link
            href="/practice"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-ink px-5 text-sm font-semibold text-white hover:bg-ink/90"
          >
            ライブラリを開く
          </Link>
        </section>
      ) : (
        <>
          <section className="space-y-4 rounded-xl border border-border-subtle border-t-2 border-t-brand-600 bg-surface p-6 shadow-[var(--shadow-card)] sm:p-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-700">
                テスト範囲 {entries.length} 単元
              </span>
              {countdown ? (
                <span
                  className={`inline-flex items-center gap-1 rounded px-2.5 py-0.5 text-[11px] font-semibold tabular-nums ${
                    countdown.kind === 'today'
                      ? 'bg-brand-600 text-white'
                      : countdown.kind === 'past'
                        ? 'bg-insight-50 text-insight-700'
                        : 'bg-surface-muted text-ink-secondary'
                  }`}
                >
                  <CalendarDays className="h-3 w-3" aria-hidden="true" />
                  {countdown.label}
                  {examDate ? `（${examDate}）` : ''}
                </span>
              ) : null}
            </div>

            <div>
              <h1 className="font-editorial text-2xl font-bold leading-snug tracking-tight text-ink">
                共有されたテスト範囲まとめ
              </h1>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-secondary">
                ログイン不要で全単元の30秒おさらいと解説カードを開けます。追加ボタンを押すと、自分のライブラリにもまとめてピン留めできます（今あるピン留めは消えません）。
              </p>
            </div>

            <ImportExamScopeButton unitIds={validUnitIds} examDate={examDate} />

            <div className="border-t border-border-subtle pt-4">
              <ShareBar
                content={shareContent}
                label="このテスト範囲リストを別の友達にも送る"
                note="個人の進捗やメモは一切含まれません。"
              />
            </div>
          </section>

          <ul className="space-y-4">
            {entries.map(({ unit, problems }) => {
              const subject = getSubjectMeta(unit.subjectId);
              const gradeBadge = getDisplayGradeBadge({
                unitId: unit.id,
                gradeLevel: unit.gradeLevel,
              });
              return (
                <li
                  key={unit.id}
                  className="space-y-3 rounded-xl border border-border-subtle bg-surface p-5 shadow-[var(--shadow-card)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded px-2 py-0.5 text-[11px] font-semibold ${subject.badgeClassName}`}
                      >
                        {subject.shortName}・{gradeBadge}
                      </span>
                      <span className="text-[11px] text-ink-muted">{unit.domainCategory}</span>
                    </div>
                    <Link
                      href={`/u/${unit.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:underline"
                    >
                      30秒おさらい
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>

                  <h2 className="font-editorial text-lg font-bold text-ink">{unit.title}</h2>
                  <p className="text-xs leading-relaxed text-ink-secondary">
                    <MathInlineText text={unit.summary30s} />
                  </p>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {problems.map((p) => (
                      <Link
                        key={p.id}
                        href={`/p/${p.id}`}
                        className="group flex flex-col rounded-lg border border-border-subtle bg-canvas/70 p-3 transition-colors hover:border-border-strong hover:bg-surface"
                      >
                        <span className="text-[10px] font-semibold text-ink-muted">
                          {ASPECT_LABELS[p.mextAspect]}・{DIFFICULTY_LABELS[p.difficulty]}
                        </span>
                        <span className="mt-1 line-clamp-2 flex-1 text-xs font-bold text-ink group-hover:text-brand-700">
                          {p.title}
                        </span>
                      </Link>
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
