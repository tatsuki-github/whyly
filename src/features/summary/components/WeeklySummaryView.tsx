import { formatGradeLabel } from '@/features/curriculum/domain/dag';
import { getSubjectMeta } from '@/features/curriculum/domain/subjects';
import {
  type SummaryWindowDays,
  type WeeklySummaryPayload,
  getSummaryPeriodLabel,
} from '@/features/summary/domain/weekly-summary';
import { buildSummaryShareContent } from '@/shared/share/share-utils';
import { ShareBar } from '@/shared/ui/ShareBar';
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  HeartHandshake,
  MessageSquareHeart,
  ShieldCheck,
  Target,
} from 'lucide-react';
import Link from 'next/link';

function formatShortDate(iso: string): string {
  const d = new Date(iso);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

export function WeeklySummaryView({
  summary,
  isSharedView = false,
  selectedDays = 7,
  onChangeDays,
}: {
  summary: WeeklySummaryPayload;
  isSharedView?: boolean;
  selectedDays?: SummaryWindowDays;
  onChangeDays?: (days: SummaryWindowDays) => void;
}) {
  const rangeLabel = `${formatShortDate(summary.windowStartIso)} 〜 ${formatShortDate(summary.windowEndIso)}`;
  const effectiveDays = summary.windowDays ?? selectedDays;
  const periodLabel = getSummaryPeriodLabel(effectiveDays);

  return (
    <div className="space-y-6">
      {/* Privacy promise banner */}
      <section className="border-l-2 border-insight-600 bg-insight-50/70 px-4 py-3.5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-insight-700" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-sm font-bold text-insight-700">
                見守り専用サマリー（読み取り専用・{rangeLabel}）
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                {summary.privacyGuarantee}
              </p>
            </div>
          </div>
          {onChangeDays && !isSharedView ? (
            <fieldset className="inline-flex shrink-0 rounded-lg bg-surface p-1 shadow-[var(--shadow-card)]">
              <legend className="sr-only">集計期間</legend>
              {([7, 30, 90] as const).map((days) => (
                <button
                  key={days}
                  type="button"
                  aria-pressed={selectedDays === days}
                  onClick={() => onChangeDays(days)}
                  className={`min-h-[30px] rounded px-2.5 text-[11px] font-semibold transition-colors ${
                    selectedDays === days
                      ? 'bg-ink text-white'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {days}日
                </button>
              ))}
            </fieldset>
          ) : null}
        </div>
      </section>

      {/* 3 warm period KPI cards (editorial hairline grid) */}
      <section
        aria-label={`${periodLabel}の学習まとめ`}
        className="space-y-4 border-y border-border-subtle py-5"
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-ink-secondary">
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-brand-600" aria-hidden="true" />
              <span>{periodLabel}取り組んだ数</span>
            </div>
            <p className="font-editorial mt-2 text-3xl font-bold tabular-nums tracking-tight text-ink">
              {summary.weeklySessionCount}
              <span className="ml-1 font-sans text-xs font-semibold text-ink-muted">回</span>
            </p>
            <p className="mt-1 text-xs text-ink-muted">「なぜ？」に向き合った回数</p>
          </div>

          <div className="border-t border-border-subtle pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-ink-secondary">
              <MessageSquareHeart
                className="h-3.5 w-3.5 shrink-0 text-empathy-600"
                aria-hidden="true"
              />
              <span>自分の言葉で説明</span>
            </div>
            <p className="font-editorial mt-2 text-3xl font-bold tabular-nums tracking-tight text-ink">
              {summary.explainedCount}
              <span className="ml-1 font-sans text-xs font-semibold text-ink-muted">問</span>
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              うち定着サイン{' '}
              <span className="tabular-nums font-semibold text-ink">{summary.masteredCount}</span>{' '}
              問
            </p>
          </div>

          <div className="border-t border-border-subtle pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-ink-secondary">
              <Target className="h-3.5 w-3.5 shrink-0 text-insight-600" aria-hidden="true" />
              <span>類題で自力クリア</span>
            </div>
            <p className="font-editorial mt-2 text-3xl font-bold tabular-nums tracking-tight text-ink">
              {summary.twinSolvedCount}
              <span className="ml-1 font-sans text-xs font-semibold text-ink-muted">問</span>
            </p>
            <p className="mt-1 text-xs text-ink-muted">答えを見ずに解けた確認問題</p>
          </div>
        </div>

        {summary.weeklySessionCount > 0 && !isSharedView ? (
          <div className="border-t border-border-subtle pt-4">
            <ShareBar
              content={buildSummaryShareContent({
                weeklySessionCount: summary.weeklySessionCount,
                explainedCount: summary.explainedCount,
                twinSolvedCount: summary.twinSolvedCount,
              })}
              label={`${periodLabel}のがんばりを家族・SNSにシェア`}
              note="取り組んだ回数のみ共有されます（つまずき単元名や回答文は含まれません）。"
            />
          </div>
        ) : null}
      </section>

      {summary.weeklySessionCount === 0 ? (
        <output className="block rounded-xl border border-dashed border-border-strong bg-surface p-6 text-center">
          <Compass
            className="mx-auto h-8 w-8 text-ink-muted"
            strokeWidth={1.6}
            aria-hidden="true"
          />
          <h2 className="mt-3 text-base font-bold text-ink">
            {periodLabel}の記録はまだこれからです
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
            1分デモやおすすめ問題を1問試すだけで、ここにつまずきの土台単元と声かけヒントがまとまります。
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2.5">
            <Link
              href="/"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-ink px-5 text-xs font-semibold text-white hover:bg-brand-700"
            >
              1分デモを試す
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/practice"
              className="inline-flex min-h-[40px] items-center rounded-lg border border-border-strong bg-surface px-4 text-xs font-semibold text-ink hover:bg-surface-muted"
            >
              おすすめ問題を見る
            </Link>
          </div>
        </output>
      ) : null}

      {/* Top 3 root-cause prerequisite units */}
      {summary.topStumbleUnits.length > 0 ? (
        <section className="border-b border-border-subtle pb-6">
          <div className="flex items-center gap-2 text-empathy-700">
            <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
            <h2 className="font-editorial text-[17px] font-bold text-ink">
              {periodLabel}さかのぼった土台単元 TOP3
            </h2>
          </div>
          <p className="mt-1 text-xs text-ink-secondary">
            今のつまずきの奥にあった「前の学年・前の単元」です。見つけられたこと自体が大きな前進です。
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {summary.topStumbleUnits.map((unit, idx) => (
              <div
                key={unit.unitId}
                className="flex h-full flex-col rounded-lg border border-border-subtle bg-surface p-3.5"
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                  <span className="text-empathy-700">
                    #{idx + 1} ・ {formatGradeLabel(unit.gradeLevel)}
                  </span>
                  <span className="rounded-full bg-surface-muted px-2 py-0.5 text-ink-secondary">
                    {unit.domainCategory}
                  </span>
                </div>
                <p className="mt-1.5 flex-1 text-sm font-bold text-ink">{unit.unitTitle}</p>
                <p className="mt-2 text-xs text-ink-muted">
                  出現 {unit.count}回 ／ クリア {unit.resolvedCount}回
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Lookahead prerequisite alerts */}
      {(summary.lookaheadAlerts?.length ?? 0) > 0 ? (
        <section className="space-y-3 border-b border-border-subtle pb-6">
          <div className="flex items-center gap-2 text-brand-700">
            <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
            <h2 className="font-editorial text-[17px] font-bold text-ink">
              つぎに気をつけたい単元（先回りアラート）
            </h2>
          </div>
          <p className="text-xs leading-relaxed text-ink-secondary">
            いま見つかった土台単元につながっている、これから習う・テストに出やすい単元です。
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {(summary.lookaheadAlerts ?? []).map((alert) => {
              const nextSubject = getSubjectMeta(alert.nextSubjectId);
              return (
                <div
                  key={alert.nextUnitId}
                  className="flex h-full flex-col rounded-lg border border-border-subtle bg-surface p-3.5"
                >
                  <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-semibold">
                    <span className={`rounded px-2 py-0.5 ${nextSubject.badgeClassName}`}>
                      {nextSubject.shortName}・{formatGradeLabel(alert.nextGradeLevel)}
                    </span>
                    {alert.isCrossSubject ? (
                      <span className="rounded bg-hint-50 px-1.5 py-0.5 text-hint-700">
                        教科横断
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 text-sm font-bold text-ink">{alert.nextUnitTitle}</p>
                  <p className="mt-1 flex-1 text-[11px] leading-relaxed text-ink-secondary">
                    {alert.reasonTemplate}
                  </p>
                  <Link
                    href={`/u/${alert.nextUnitId}`}
                    className="mt-3 inline-flex min-h-[34px] items-center justify-center gap-1 rounded-md border border-border-strong bg-canvas px-3 text-[11px] font-semibold text-brand-700 transition-colors hover:bg-brand-50"
                  >
                    30秒おさらいを見る
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* Warm home encouragement tips */}
      <section className="space-y-3 rounded-2xl border border-border-subtle bg-surface p-5 shadow-xs">
        <div className="flex items-center gap-2 text-brand-700">
          <HeartHandshake className="h-5 w-5 shrink-0" aria-hidden="true" />
          <h2 className="text-base font-bold">おうちでの声かけヒント</h2>
        </div>
        <div className="space-y-2.5">
          {summary.homeTips.map((tip) => (
            <div key={tip.id} className="rounded-xl bg-canvas p-3.5">
              <span className="inline-block rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-bold text-brand-700">
                {tip.label}
              </span>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{tip.message}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
