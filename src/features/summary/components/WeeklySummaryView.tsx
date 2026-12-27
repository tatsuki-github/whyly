import { formatGradeLabel } from '@/features/curriculum/domain/dag';
import type { WeeklySummaryPayload } from '@/features/summary/domain/weekly-summary';
import { buildSummaryShareContent } from '@/shared/share/share-utils';
import { ShareBar } from '@/shared/ui/ShareBar';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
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
}: {
  summary: WeeklySummaryPayload;
  isSharedView?: boolean;
}) {
  const rangeLabel = `${formatShortDate(summary.windowStartIso)} 〜 ${formatShortDate(summary.windowEndIso)}`;

  return (
    <div className="space-y-6">
      {/* Privacy promise banner */}
      <section className="border-l-2 border-insight-600 bg-insight-50/70 px-4 py-3.5">
        <div className="flex items-start gap-2.5">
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
      </section>

      {/* 3 warm weekly KPI cards (editorial hairline grid) */}
      <section
        aria-label="今週の学習まとめ"
        className="space-y-4 border-y border-border-subtle py-5"
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-ink-secondary">
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-brand-600" aria-hidden="true" />
              <span>今週取り組んだ数</span>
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
              label="今週のがんばりを家族・SNSにシェア"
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
          <h2 className="mt-3 text-base font-bold text-ink">今週の記録はまだこれからです</h2>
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
              今週さかのぼった土台単元 TOP3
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

      {/* Plus Plan Preview (no dark patterns, transparent MVP notice) */}
      <section className="space-y-4 rounded-xl border border-border-subtle bg-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
          <h2 className="font-editorial text-[17px] font-bold text-ink">
            保護者向けプランのご案内
          </h2>
          <span className="rounded bg-surface-muted px-2.5 py-1 text-xs font-semibold text-ink-secondary">
            現在のプラン：{summary.planTier === 'plus' ? 'Whyly Plus' : '無料ゲスト枠'}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex h-full flex-col rounded-lg border border-border-subtle bg-canvas/60 p-4">
            <p className="text-sm font-bold text-ink">無料プラン</p>
            <p className="mt-0.5 text-xs text-ink-muted">まずは気軽に試したい方向け</p>
            <ul className="mt-3 space-y-1.5 text-xs text-ink-secondary">
              <li className="flex items-start gap-1.5">
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-insight-600"
                  aria-hidden="true"
                />
                中学5教科 165単元・495問（類題495問・無制限・即応答）
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-insight-600"
                  aria-hidden="true"
                />
                自由質問・ノート写真 OCR（日次上限あり）
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-insight-600"
                  aria-hidden="true"
                />
                直近 7 日間の見守りサマリー
              </li>
            </ul>
          </div>

          <div className="flex h-full flex-col rounded-lg border-2 border-ink bg-surface p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-bold text-ink">Whyly Plus（提供予定）</p>
              <span className="rounded bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-700">
                構想中
              </span>
            </div>
            <p className="mt-0.5 text-xs text-ink-muted">テスト前の継続サポート向け</p>
            <ul className="mt-3 space-y-1.5 text-xs text-ink-secondary">
              <li className="flex items-start gap-1.5">
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600"
                  aria-hidden="true"
                />
                自由質問・OCR・AI 類題の回数上限を緩和
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600"
                  aria-hidden="true"
                />
                月次・定期テスト前の単元別レポート（保護者メール配信）
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600"
                  aria-hidden="true"
                />
                複数端末の履歴引き継ぎ（任意登録・Lazy Auth）
              </li>
            </ul>
          </div>
        </div>

        <p className="text-[11px] leading-relaxed text-ink-muted">
          ※ 現在は MVP 公開版のため決済機能（Stripe
          連携）およびメール配信は未実装です。将来の保護者向け価値提供の設計プレビューとして表示しています。
        </p>
      </section>
    </div>
  );
}
