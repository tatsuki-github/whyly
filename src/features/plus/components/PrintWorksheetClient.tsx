'use client';

import { formatGradeLabel } from '@/features/curriculum/domain/dag';
import { SUBJECT_LIST, getSubjectMeta } from '@/features/curriculum/domain/subjects';
import type { WorksheetItemDto } from '@/features/plus/domain/plus-study';
import { trackUiEvent } from '@/shared/telemetry/client';
import { MathBlock, MathInlineText } from '@/shared/ui/MathMarkdown';
import { ArrowRight, BookOpen, Lock, Printer, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';

interface WorksheetApiResponse {
  readonly planTier: 'free' | 'plus';
  readonly previewOnly: boolean;
  readonly totalAvailable: number;
  readonly pinnedUnitCount: number;
  readonly items: readonly WorksheetItemDto[];
}

type FetchState =
  | { readonly status: 'loading' }
  | { readonly status: 'error'; readonly message: string }
  | { readonly status: 'ready'; readonly data: WorksheetApiResponse };

export function PrintWorksheetClient({
  initialSubject,
  initialGrade,
  initialUnits,
}: {
  initialSubject: string;
  initialGrade: string;
  initialUnits: string;
}) {
  const [subject, setSubject] = useState(initialSubject);
  const [state, setState] = useState<FetchState>({ status: 'loading' });

  const loadWorksheet = useCallback(
    async (selectedSubject: string, signal?: AbortSignal) => {
      setState({ status: 'loading' });
      try {
        const qs = new URLSearchParams();
        if (selectedSubject && selectedSubject !== 'all') {
          qs.set('subject', selectedSubject);
        }
        if (initialGrade) {
          qs.set('grade', initialGrade);
        }
        if (initialUnits) {
          qs.set('units', initialUnits);
        }
        const query = qs.toString();
        const res = await fetch(`/api/plus/worksheet${query ? `?${query}` : ''}`, {
          cache: 'no-store',
          signal,
        });
        if (!res.ok) {
          throw new Error('プリントを読み込めませんでした。もう一度お試しください。');
        }
        const data = (await res.json()) as WorksheetApiResponse;
        setState({ status: 'ready', data });
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setState({
          status: 'error',
          message:
            err instanceof Error
              ? err.message
              : 'プリントを読み込めませんでした。もう一度お試しください。',
        });
      }
    },
    [initialGrade, initialUnits],
  );

  useEffect(() => {
    const controller = new AbortController();
    void loadWorksheet(subject, controller.signal);
    return () => controller.abort();
  }, [loadWorksheet, subject]);

  const subjectLabel = subject && subject !== 'all' ? getSubjectMeta(subject).shortName : '5教科';

  return (
    <div className="space-y-5">
      {/* Control bar (hidden when printing) */}
      <section className="no-print space-y-3 rounded-xl border border-border-subtle bg-surface p-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="教科を選択"
          >
            <button
              type="button"
              role="tab"
              aria-selected={subject === 'all' || !subject}
              onClick={() => setSubject('all')}
              className={`min-h-[32px] whitespace-nowrap rounded-md border px-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                subject === 'all' || !subject
                  ? 'border-ink bg-ink text-white'
                  : 'border-border-subtle bg-canvas text-ink-secondary hover:border-border-strong hover:text-ink'
              }`}
            >
              全教科
            </button>
            {SUBJECT_LIST.map((meta) => {
              const active = subject === meta.id;
              return (
                <button
                  key={meta.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSubject(meta.id)}
                  className={`min-h-[32px] whitespace-nowrap rounded-md border px-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                    active
                      ? 'border-ink bg-ink text-white'
                      : 'border-border-subtle bg-canvas text-ink-secondary hover:border-border-strong hover:text-ink'
                  }`}
                >
                  {meta.shortName}
                </button>
              );
            })}
          </div>

          {state.status === 'ready' && !state.data.previewOnly ? (
            <button
              type="button"
              onClick={() => {
                trackUiEvent('print_worksheet_click', subject || 'all');
                window.print();
              }}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg bg-ink px-4 text-xs font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              A4で印刷 / PDF保存
            </button>
          ) : null}
        </div>

        {state.status === 'ready' ? (
          <p className="text-xs leading-relaxed text-ink-secondary">
            {state.data.pinnedUnitCount > 0
              ? `テスト範囲（${state.data.pinnedUnitCount}単元）と要復習の問題を優先して、類題から自動で作成しています。`
              : 'テスト範囲をピン留めすると、その範囲と要復習の問題を優先して自動編成します。'}
          </p>
        ) : null}
      </section>

      {state.status === 'loading' ? (
        <div className="rounded-xl border border-border-subtle bg-surface p-8 text-center text-xs text-ink-muted">
          プリントを準備しています…
        </div>
      ) : null}

      {state.status === 'error' ? (
        <div
          role="alert"
          className="space-y-3 rounded-xl border border-amber-200 bg-hint-50 p-5 text-center"
        >
          <p className="text-xs font-semibold text-hint-700">{state.message}</p>
          <button
            type="button"
            onClick={() => void loadWorksheet(subject)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-4 text-xs font-semibold text-ink hover:bg-surface-muted"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            もう一度読み込む
          </button>
        </div>
      ) : null}

      {state.status === 'ready' && state.data.items.length === 0 ? (
        <div className="space-y-2 rounded-xl border border-border-subtle bg-surface p-6 text-center">
          <p className="text-sm font-bold text-ink">対象の問題が見つかりませんでした</p>
          <Link
            href="/practice"
            className="inline-flex min-h-[38px] items-center rounded-lg border border-border-strong bg-canvas px-4 text-xs font-semibold text-ink hover:bg-surface-muted"
          >
            学習ライブラリへ戻る
          </Link>
        </div>
      ) : null}

      {state.status === 'ready' && state.data.items.length > 0 ? (
        <>
          {state.data.previewOnly ? (
            <section className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand-200 bg-brand-50/70 p-4">
              <div className="flex min-w-0 items-start gap-2.5">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                <div className="min-w-0 space-y-0.5">
                  <p className="text-sm font-bold text-ink">お試しプレビュー（1問）</p>
                  <p className="text-xs leading-relaxed text-ink-secondary">
                    A4 10問シート・別紙解説付きは Whyly Plus（月額
                    ¥480・いつでも解約可）で印刷できます。
                  </p>
                </div>
              </div>
              <Link
                href="/pricing"
                className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg bg-ink px-4 text-xs font-semibold text-white transition-colors hover:bg-brand-700"
              >
                プランを見る
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </section>
          ) : null}

          {/* Page 1: Printable Question Sheet */}
          <article className="space-y-5 rounded-xl border border-border-subtle bg-surface p-5 shadow-[var(--shadow-card)] print:rounded-none print:border-0 print:p-0 print:shadow-none">
            <header className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-ink pb-3">
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-ink-muted">
                  ワイリー（Whyly）弱点克服プリント
                </p>
                <h2 className="font-editorial text-xl font-bold text-ink">
                  {subjectLabel} 類題チェックシート
                  {state.data.previewOnly ? '（1問お試し）' : `（全${state.data.items.length}問）`}
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs text-ink-secondary">
                <span className="border-b border-border-strong pb-0.5">月　　日</span>
                <span className="border-b border-border-strong pb-0.5">氏名：　　　　　　　</span>
                <span className="border-b border-border-strong pb-0.5 tabular-nums">
                  得点：　　 / {state.data.items.length}
                </span>
              </div>
            </header>

            <ol className="space-y-5">
              {state.data.items.map((item, idx) => {
                const subjectMeta = getSubjectMeta(item.subjectId);
                return (
                  <li
                    key={item.sampleId}
                    className="print-avoid-break space-y-2.5 rounded-lg border border-border-subtle p-4 print:border-ink/40"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="inline-flex h-6 min-w-6 items-center justify-center rounded bg-ink px-1.5 font-bold tabular-nums text-white">
                        {idx + 1}
                      </span>
                      <span
                        className={`rounded px-2 py-0.5 font-semibold print:border print:border-ink/30 print:bg-white print:text-ink ${subjectMeta.badgeClassName}`}
                      >
                        {subjectMeta.shortName}・{formatGradeLabel(item.gradeLevel)}
                      </span>
                      <span className="font-semibold text-ink-secondary">{item.unitTitle}</span>
                    </div>

                    <p className="text-sm font-bold text-ink">{item.title}</p>
                    <div className="text-sm leading-relaxed text-ink">
                      <MathInlineText text={item.problemText} />
                    </div>

                    {/* Ruled writing workspace for pencil work */}
                    <div
                      aria-hidden="true"
                      className="notebook-rules mt-2 min-h-[88px] rounded border border-dashed border-border-strong bg-canvas/30 print:min-h-[92px] print:border-ink/30 print:bg-white"
                    />
                  </li>
                );
              })}
            </ol>
          </article>

          {/* Page 2: Separate Answer & 30-second Review Sheet */}
          <article className="print-page-break space-y-5 rounded-xl border border-border-subtle bg-surface p-5 shadow-[var(--shadow-card)] print:rounded-none print:border-0 print:p-0 print:shadow-none">
            <header className="border-b-2 border-ink pb-3">
              <p className="text-[11px] font-semibold tracking-wider text-ink-muted">
                別紙（答え・解説・30秒おさらい）
              </p>
              <h2 className="font-editorial text-xl font-bold text-ink">
                解答シート：{subjectLabel}
                {state.data.previewOnly ? '（1問お試し）' : `（全${state.data.items.length}問）`}
              </h2>
            </header>

            <ol className="space-y-4">
              {state.data.items.map((item, idx) => (
                <li
                  key={item.sampleId}
                  className="print-avoid-break space-y-2 rounded-lg border border-border-subtle p-4 print:border-ink/40"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-bold text-ink">
                      <span className="mr-2 tabular-nums">({idx + 1})</span>
                      {item.unitTitle}：{item.title}
                    </p>
                    <Link
                      href={`/u/${item.unitId}`}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-700 hover:underline print:text-ink"
                    >
                      <BookOpen className="h-3 w-3 print:hidden" aria-hidden="true" />
                      whyly.dev/u/{item.unitId}
                    </Link>
                  </div>

                  <ol className="list-decimal space-y-1 pl-5 text-xs leading-relaxed text-ink-secondary">
                    {item.answerPath.steps.map((step, stepIdx) => (
                      <li key={`${item.sampleId}-step-${stepIdx}`}>
                        <MathInlineText text={step} />
                      </li>
                    ))}
                  </ol>

                  <div className="rounded bg-canvas px-3 py-2 print:border print:border-ink/30 print:bg-white">
                    <p className="text-[10px] font-semibold text-ink-muted">答え</p>
                    <MathBlock tex={item.answerPath.finalAnswerTex} className="mt-0.5" />
                  </div>

                  {item.summary30s ? (
                    <p className="border-l-2 border-brand-600 pl-2.5 text-xs leading-relaxed text-ink-secondary">
                      <span className="font-semibold text-ink">30秒おさらい：</span>
                      <MathInlineText text={item.summary30s} />
                    </p>
                  ) : null}
                </li>
              ))}
            </ol>
          </article>
        </>
      ) : null}
    </div>
  );
}
