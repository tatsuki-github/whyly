'use client';

import { formatGradeLabel } from '@/features/curriculum/domain/dag';
import { SUBJECT_LIST, getSubjectMeta } from '@/features/curriculum/domain/subjects';
import {
  type MockTestQuestionPublic,
  type MockTestRevealItem,
  formatElapsedTimer,
} from '@/features/plus/domain/plus-study';
import { trackUiEvent } from '@/shared/telemetry/client';
import { MathBlock, MathInlineText } from '@/shared/ui/MathMarkdown';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  HelpCircle,
  Lock,
  RefreshCw,
  RotateCcw,
} from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';

interface MockTestApiResponse {
  readonly planTier: 'free' | 'plus';
  readonly previewOnly: boolean;
  readonly fullQuestionCount: number;
  readonly pinnedUnitCount: number;
  readonly questions: readonly MockTestQuestionPublic[];
}

type SelfCheck = 'solved' | 'unsure';

type MockPhase =
  | { readonly kind: 'loading' }
  | { readonly kind: 'error'; readonly message: string }
  | { readonly kind: 'taking'; readonly data: MockTestApiResponse }
  | { readonly kind: 'revealing'; readonly data: MockTestApiResponse }
  | {
      readonly kind: 'revealed';
      readonly data: MockTestApiResponse;
      readonly answersBySampleId: Readonly<Record<string, MockTestRevealItem>>;
    };

export function MockTestClient({
  initialSubject,
  initialGrade,
  initialUnits,
}: {
  initialSubject: string;
  initialGrade: string;
  initialUnits: string;
}) {
  const [subject, setSubject] = useState(initialSubject);
  const [phase, setPhase] = useState<MockPhase>({ kind: 'loading' });
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [shownHints, setShownHints] = useState<Readonly<Record<string, boolean>>>({});
  const [checks, setChecks] = useState<Readonly<Record<string, SelfCheck>>>({});
  const [revealError, setRevealError] = useState<string | null>(null);

  const loadQuestions = useCallback(
    async (selectedSubject: string, signal?: AbortSignal) => {
      setPhase({ kind: 'loading' });
      setElapsedSeconds(0);
      setShownHints({});
      setChecks({});
      setRevealError(null);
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
        const res = await fetch(`/api/plus/mock-test${query ? `?${query}` : ''}`, {
          cache: 'no-store',
          signal,
        });
        if (!res.ok) {
          throw new Error('ミニテストを読み込めませんでした。もう一度お試しください。');
        }
        const data = (await res.json()) as MockTestApiResponse;
        setPhase({ kind: 'taking', data });
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setPhase({
          kind: 'error',
          message:
            err instanceof Error
              ? err.message
              : 'ミニテストを読み込めませんでした。もう一度お試しください。',
        });
      }
    },
    [initialGrade, initialUnits],
  );

  useEffect(() => {
    const controller = new AbortController();
    void loadQuestions(subject, controller.signal);
    return () => controller.abort();
  }, [loadQuestions, subject]);

  useEffect(() => {
    if (phase.kind !== 'taking') return;
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase.kind]);

  async function handleRevealAnswers(): Promise<void> {
    if (phase.kind !== 'taking' || phase.data.questions.length === 0) return;
    trackUiEvent('mock_test_reveal_click', subject || 'all');
    const currentData = phase.data;
    setRevealError(null);
    setPhase({ kind: 'revealing', data: currentData });
    try {
      const res = await fetch('/api/plus/mock-test/reveal', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          sampleIds: currentData.questions.map((q) => q.sampleId),
        }),
      });
      if (!res.ok) {
        const problem = (await res.json().catch(() => null)) as { detail?: string } | null;
        throw new Error(problem?.detail ?? '答えを表示できませんでした。');
      }
      const json = (await res.json()) as { answers: readonly MockTestRevealItem[] };
      const map: Record<string, MockTestRevealItem> = {};
      for (const item of json.answers) {
        map[item.sampleId] = item;
      }
      setPhase({ kind: 'revealed', data: currentData, answersBySampleId: map });
    } catch (err) {
      setPhase({ kind: 'taking', data: currentData });
      setRevealError(err instanceof Error ? err.message : '答えを表示できませんでした。');
    }
  }

  function handleRetry(): void {
    if (phase.kind !== 'revealed') return;
    setElapsedSeconds(0);
    setShownHints({});
    setChecks({});
    setRevealError(null);
    setPhase({ kind: 'taking', data: phase.data });
  }

  const activeData =
    phase.kind === 'taking' || phase.kind === 'revealing' || phase.kind === 'revealed'
      ? phase.data
      : null;

  const solvedCount =
    activeData?.questions.filter((q) => checks[q.sampleId] === 'solved').length ?? 0;

  const reviewUnits = (() => {
    if (phase.kind !== 'revealed') return [];
    const seen = new Set<string>();
    const list: {
      readonly unitId: string;
      readonly unitTitle: string;
      readonly summary30s: string;
    }[] = [];
    for (const q of phase.data.questions) {
      if (checks[q.sampleId] !== 'unsure') continue;
      if (seen.has(q.unitId)) continue;
      seen.add(q.unitId);
      const ans = phase.answersBySampleId[q.sampleId];
      list.push({
        unitId: q.unitId,
        unitTitle: q.unitTitle,
        summary30s: ans?.summary30s ?? '',
      });
    }
    return list;
  })();

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <section className="space-y-3 rounded-xl border border-border-subtle bg-surface p-4">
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

          <div
            aria-label="経過時間"
            className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-md border border-border-subtle bg-canvas px-3 text-xs font-semibold tabular-nums text-ink-secondary"
          >
            <Clock className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
            {formatElapsedTimer(elapsedSeconds)}
          </div>
        </div>
      </section>

      {phase.kind === 'loading' ? (
        <div className="rounded-xl border border-border-subtle bg-surface p-8 text-center text-xs text-ink-muted">
          類題ミニテストを準備しています…
        </div>
      ) : null}

      {phase.kind === 'error' ? (
        <div
          role="alert"
          className="space-y-3 rounded-xl border border-amber-200 bg-hint-50 p-5 text-center"
        >
          <p className="text-xs font-semibold text-hint-700">{phase.message}</p>
          <button
            type="button"
            onClick={() => void loadQuestions(subject)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-4 text-xs font-semibold text-ink hover:bg-surface-muted"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            もう一度読み込む
          </button>
        </div>
      ) : null}

      {activeData?.previewOnly ? (
        <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand-200 bg-brand-50/70 p-4">
          <div className="flex min-w-0 items-start gap-2.5">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
            <div className="min-w-0 space-y-0.5">
              <p className="text-sm font-bold text-ink">1問お試しモード</p>
              <p className="text-xs leading-relaxed text-ink-secondary">
                5問本番形式・弱点単元の自動処方は Whyly Plus（月額
                ¥480・いつでも解約可）で使えます。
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

      {activeData && activeData.questions.length === 0 ? (
        <div className="space-y-2 rounded-xl border border-border-subtle bg-surface p-6 text-center">
          <p className="text-sm font-bold text-ink">対象の問題が見つかりませんでした</p>
          <Link
            href="/practice"
            className="inline-flex min-h-[38px] items-center rounded-lg border border-border-strong bg-canvas px-4 text-xs font-semibold text-ink hover:bg-surface-muted"
          >
            学習ライブラリへ戻る
          </Link>
        </div>
      ) : activeData ? (
        <>
          <ol className="space-y-4">
            {activeData.questions.map((q, idx) => {
              const subjectMeta = getSubjectMeta(q.subjectId);
              const hintVisible = Boolean(shownHints[q.sampleId]);
              const revealedItem =
                phase.kind === 'revealed' ? phase.answersBySampleId[q.sampleId] : undefined;
              const selfCheck = checks[q.sampleId];

              return (
                <li
                  key={q.sampleId}
                  className="space-y-3 rounded-xl border border-border-subtle bg-surface p-4 shadow-[var(--shadow-card)] sm:p-5"
                >
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="inline-flex h-6 min-w-6 items-center justify-center rounded bg-ink px-1.5 font-bold tabular-nums text-white">
                      Q{idx + 1}
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 font-semibold ${subjectMeta.badgeClassName}`}
                    >
                      {subjectMeta.shortName}・{formatGradeLabel(q.gradeLevel)}
                    </span>
                    <span className="font-semibold text-ink-secondary">{q.unitTitle}</span>
                  </div>

                  <p className="text-sm font-bold text-ink">{q.title}</p>
                  <div className="text-sm leading-relaxed text-ink">
                    <MathInlineText text={q.problemText} />
                  </div>

                  {phase.kind !== 'revealed' ? (
                    <div>
                      <button
                        type="button"
                        aria-expanded={hintVisible}
                        onClick={() =>
                          setShownHints((prev) => ({ ...prev, [q.sampleId]: !prev[q.sampleId] }))
                        }
                        className="inline-flex min-h-[32px] items-center gap-1 rounded-md border border-border-subtle bg-canvas px-2.5 text-[11px] font-semibold text-ink-secondary hover:border-border-strong hover:text-ink"
                      >
                        <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {hintVisible ? 'ヒントを閉じる' : 'ヒントを見る'}
                      </button>
                      {hintVisible ? (
                        <p className="mt-2 rounded-lg border-l-2 border-hint-600 bg-hint-50 px-3 py-2 text-xs leading-relaxed text-ink-secondary">
                          <MathInlineText text={q.hintText} />
                        </p>
                      ) : null}
                    </div>
                  ) : null}

                  {revealedItem ? (
                    <div className="space-y-3 border-t border-border-subtle pt-3">
                      <ol className="list-decimal space-y-1 pl-5 text-xs leading-relaxed text-ink-secondary">
                        {revealedItem.answerPath.steps.map((step, stepIdx) => (
                          <li key={`${q.sampleId}-step-${stepIdx}`}>
                            <MathInlineText text={step} />
                          </li>
                        ))}
                      </ol>

                      <div className="rounded-lg bg-canvas px-3 py-2">
                        <p className="text-[10px] font-semibold text-ink-muted">答え</p>
                        <MathBlock
                          tex={revealedItem.answerPath.finalAnswerTex}
                          className="mt-0.5"
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-semibold text-ink-muted">
                          自己チェック：
                        </span>
                        <button
                          type="button"
                          aria-pressed={selfCheck === 'solved'}
                          onClick={() => setChecks((prev) => ({ ...prev, [q.sampleId]: 'solved' }))}
                          className={`inline-flex min-h-[36px] items-center gap-1 rounded-lg border px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                            selfCheck === 'solved'
                              ? 'border-insight-600 bg-insight-600 text-white'
                              : 'border-border-strong bg-surface text-ink hover:bg-insight-50'
                          }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          できた
                        </button>
                        <button
                          type="button"
                          aria-pressed={selfCheck === 'unsure'}
                          onClick={() => setChecks((prev) => ({ ...prev, [q.sampleId]: 'unsure' }))}
                          className={`inline-flex min-h-[36px] items-center gap-1 rounded-lg border px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                            selfCheck === 'unsure'
                              ? 'border-vermilion-600 bg-vermilion-600 text-white'
                              : 'border-border-strong bg-surface text-ink hover:bg-vermilion-50'
                          }`}
                        >
                          まだ不安
                        </button>
                      </div>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ol>

          {revealError ? (
            <p
              role="alert"
              className="rounded-lg border border-amber-200 bg-hint-50 px-4 py-2.5 text-xs font-semibold text-hint-700"
            >
              {revealError}
            </p>
          ) : null}

          {phase.kind !== 'revealed' ? (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-canvas/80 p-4">
              <p className="text-xs text-ink-secondary">
                紙やノートに答えを書いてから押すと、本番に近い練習になります。
              </p>
              <button
                type="button"
                disabled={phase.kind === 'revealing'}
                onClick={() => void handleRevealAnswers()}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg bg-ink px-5 text-xs font-semibold text-white transition-colors hover:bg-brand-700 disabled:opacity-60"
              >
                {phase.kind === 'revealing' ? '答えを確認中…' : '解きおわったので採点する'}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <section className="space-y-4 rounded-xl border-2 border-ink bg-surface p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold text-ink-muted">ふりかえり結果</p>
                  <h2 className="font-editorial text-2xl font-bold tabular-nums text-ink">
                    {solvedCount} / {activeData.questions.length} 問クリア！
                  </h2>
                  <p className="mt-0.5 text-xs tabular-nums text-ink-secondary">
                    所要時間：{formatElapsedTimer(elapsedSeconds)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-border-strong bg-canvas px-4 text-xs font-semibold text-ink hover:bg-surface-muted"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  もう一度解き直す
                </button>
              </div>

              {reviewUnits.length > 0 ? (
                <div className="space-y-2.5 border-t border-border-subtle pt-4">
                  <p className="text-xs font-bold text-ink">
                    「まだ不安」単元の 30秒おさらい（自動処方）
                  </p>
                  <ul className="space-y-2">
                    {reviewUnits.map((u) => (
                      <li
                        key={u.unitId}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-canvas px-3.5 py-2.5"
                      >
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <p className="text-xs font-bold text-ink">{u.unitTitle}</p>
                          {u.summary30s ? (
                            <p className="line-clamp-2 text-[11px] leading-relaxed text-ink-secondary">
                              <MathInlineText text={u.summary30s} />
                            </p>
                          ) : null}
                        </div>
                        <Link
                          href={`/u/${u.unitId}`}
                          className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-md border border-border-strong bg-surface px-3 text-[11px] font-semibold text-brand-700 hover:bg-brand-50"
                        >
                          <BookOpen className="h-3 w-3" aria-hidden="true" />
                          30秒おさらい
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </section>
          )}
        </>
      ) : null}
    </div>
  );
}
