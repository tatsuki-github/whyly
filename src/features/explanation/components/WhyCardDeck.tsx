'use client';

import {
  ProblemShareModal,
  type ProblemShareTarget,
} from '@/features/curriculum/components/ProblemShareModal';
import { QuickReviewModal } from '@/features/curriculum/components/QuickReviewModal';
import { SpacedNextSection } from '@/features/curriculum/components/SpacedNextSection';
import { UnitNavLinks } from '@/features/curriculum/components/UnitNavLinks';
import type { PrerequisiteTraceItem, UnitLearningNav } from '@/features/curriculum/domain/dag';
import { formatGradeLabel } from '@/features/curriculum/domain/dag';
import type { SpacedRecommendationItem } from '@/features/curriculum/domain/spaced-learning';
import { getSubjectMeta } from '@/features/curriculum/domain/subjects';
import type { UnitSummary } from '@/features/curriculum/repositories/unit-repository';
import { ExplanationFeedbackBar } from '@/features/explanation/components/ExplanationFeedbackBar';
import { MathDiagramSvg } from '@/features/explanation/components/MathDiagramSvg';
import { QuickCard3Feedback } from '@/features/explanation/components/QuickCard3Feedback';
import { RephraseBar } from '@/features/explanation/components/RephraseBar';
import {
  type RephraseMode,
  type RephraseOutput,
  getRephraseButtonsForSubject,
} from '@/features/explanation/domain/rephrase';
import type {
  AnswerPath,
  PublicExplanation,
  StuckType,
  WhyStyle,
} from '@/features/explanation/domain/schema';
import { STUCK_TYPE_LABELS } from '@/features/explanation/domain/schema';
import type { ExplanationFeedbackPublic } from '@/features/feedback/domain/feedback';
import type { MiniTeacherFeedback } from '@/features/mini-teacher/domain/schema';
import {
  appendStarterChip,
  getMiniTeacherStarterChips,
} from '@/features/mini-teacher/domain/starter-chips';
import { TwinChallengeCard } from '@/features/twin-challenge/components/TwinChallengeCard';
import type { TwinChallengePublic } from '@/features/twin-challenge/domain/schema';
import { AddToHomeButton } from '@/shared/pwa/AddToHomeButton';
import { buildSessionShareContent } from '@/shared/share/share-utils';
import { MathBlock, MathInlineText, MathMarkdown } from '@/shared/ui/MathMarkdown';
import { ShareBar } from '@/shared/ui/ShareBar';
import {
  Award,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Compass,
  Eye,
  GraduationCap,
  History,
  Lightbulb,
  Loader2,
  Lock,
  MessageSquareHeart,
  Share2,
} from 'lucide-react';
import Link from 'next/link';
import { useRef, useState } from 'react';

type AsyncState<T> =
  | { readonly status: 'idle' }
  | { readonly status: 'loading' }
  | { readonly status: 'success'; readonly data: T }
  | { readonly status: 'error'; readonly message: string };

export interface SessionClientData {
  readonly id: string;
  readonly subjectId?: string;
  readonly sampleProblemId?: string | null;
  readonly sampleProblemTitle?: string | null;
  readonly problemText: string;
  readonly stuckType: StuckType;
  readonly learnerAttemptText: string | null;
  readonly unit: UnitSummary | null;
  readonly explanation: PublicExplanation;
  readonly prerequisites: readonly PrerequisiteTraceItem[];
  readonly unitNav?: UnitLearningNav;
  readonly spacedNext?: readonly SpacedRecommendationItem[];
  readonly rephrases?: Partial<Record<RephraseMode, RephraseOutput>>;
  readonly maxRevealedStep: number;
  readonly preferredStyle: WhyStyle | null;
  readonly revealedAnswerPath: AnswerPath | null;
  readonly latestMiniTeacher: {
    readonly explanationText: string;
    readonly feedback: MiniTeacherFeedback;
    readonly createdAt: string;
  } | null;
  readonly latestFeedback?: ExplanationFeedbackPublic | null;
  readonly twinChallenge?: TwinChallengePublic | null;
  readonly cacheHit: boolean;
  readonly modelName: string;
  readonly latencyMs: number;
}

const STYLE_TABS: readonly { readonly id: WhyStyle; readonly label: string }[] = [
  { id: 'visual', label: '図解イメージ' },
  { id: 'analogy', label: 'たとえ話' },
  { id: 'textbook', label: '教科書どおり' },
];

const STEP_NAV_ITEMS: readonly { readonly step: number; readonly label: string }[] = [
  { step: 1, label: 'ズレ' },
  { step: 2, label: '着眼' },
  { step: 3, label: 'なぜ' },
  { step: 4, label: 'ヒント' },
  { step: 5, label: '先生' },
];

const UNDERSTANDING_BADGE: Readonly<
  Record<
    MiniTeacherFeedback['understandingLevel'],
    { readonly label: string; readonly className: string }
  >
> = {
  mastered: {
    label: 'バッチリ説明できた！',
    className: 'bg-insight-50 text-insight-700 border-emerald-200',
  },
  almost: {
    label: 'おしい！あとひと息',
    className: 'bg-hint-50 text-hint-700 border-amber-200',
  },
  needs_review: {
    label: 'もう1回カードをのぞこう',
    className: 'bg-empathy-50 text-empathy-700 border-border-strong',
  },
};

export function WhyCardDeck({ initial }: { initial: SessionClientData }) {
  // Open Cards 1 + 2 by default so learners reach the core Card 3 diagram in 1 tap (no extra DB write on mount).
  const [revealedStep, setRevealedStep] = useState<number>(Math.max(2, initial.maxRevealedStep));
  const [activeStyle, setActiveStyle] = useState<WhyStyle>(initial.preferredStyle ?? 'visual');
  const miniTeacherInputRef = useRef<HTMLTextAreaElement | null>(null);
  const starterChips = getMiniTeacherStarterChips(initial.subjectId ?? initial.unit?.subjectId);
  const [openPrereqId, setOpenPrereqId] = useState<string | null>(null);
  const [showProblemDetail, setShowProblemDetail] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const cardRefs = useRef<Record<number, HTMLElement | null>>({});
  const styleTabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [answerPathState, setAnswerPathState] = useState<AsyncState<AnswerPath>>(
    initial.revealedAnswerPath
      ? { status: 'success', data: initial.revealedAnswerPath }
      : { status: 'idle' },
  );
  const [confirmReveal, setConfirmReveal] = useState(false);

  const [miniTeacherInput, setMiniTeacherInput] = useState(
    initial.latestMiniTeacher?.explanationText ?? '',
  );
  const [miniTeacherState, setMiniTeacherState] = useState<AsyncState<MiniTeacherFeedback>>(
    initial.latestMiniTeacher
      ? { status: 'success', data: initial.latestMiniTeacher.feedback }
      : { status: 'idle' },
  );
  const [twinSolved, setTwinSolved] = useState<boolean>(
    initial.twinChallenge?.selfCheck === 'solved',
  );
  const [savedFeedback, setSavedFeedback] = useState<ExplanationFeedbackPublic | null>(
    initial.latestFeedback ?? null,
  );

  // Derived values (no useEffect sync)
  const progressPercent = Math.round((Math.min(revealedStep, 5) / 5) * 100);
  const activePrereq = initial.prerequisites.find((p) => p.id === openPrereqId) ?? null;
  const { explanation } = initial;
  const sessionSubject = getSubjectMeta(initial.unit?.subjectId ?? initial.subjectId);
  const hasPublicProblemPage = Boolean(initial.sampleProblemId && initial.sampleProblemTitle);
  const shareTarget: ProblemShareTarget = {
    subLabel: hasPublicProblemPage ? 'この問題をシェア' : '同じ単元をシェア',
    heading: initial.sampleProblemTitle ?? initial.unit?.title ?? sessionSubject.name,
    content: buildSessionShareContent({
      subjectId: sessionSubject.id,
      gradeLevel: initial.unit?.gradeLevel ?? null,
      unitTitle: initial.unit?.title ?? null,
      sampleProblemId: initial.sampleProblemId ?? null,
      sampleTitle: initial.sampleProblemTitle ?? null,
      twinSolved,
    }),
    note: hasPublicProblemPage
      ? 'ログイン不要で、相手も同じ問題から『なぜ』カードを試せます。自分の回答文は含まれません。'
      : '自由入力の問題文は非公開のため、同じ単元の公開ライブラリリンクをシェアします。',
  };

  function persistProgress(patch: { maxRevealedStep?: number; preferredStyle?: WhyStyle }): void {
    void fetch(`/api/sessions/${initial.id}`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(patch),
    }).catch(() => undefined);
  }

  function scrollToCard(step: number): void {
    requestAnimationFrame(() => {
      cardRefs.current[step]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function advanceTo(step: number): void {
    const clamped = Math.min(Math.max(step, 1), 5);
    if (clamped > revealedStep) {
      setRevealedStep(clamped);
      persistProgress({ maxRevealedStep: clamped });
    }
    scrollToCard(clamped);
  }

  function handleSelectStyle(style: WhyStyle): void {
    setActiveStyle(style);
    persistProgress({ preferredStyle: style });
  }

  function handleStyleKeyDown(event: React.KeyboardEvent, idx: number): void {
    const count = STYLE_TABS.length;
    let nextIdx: number | null = null;
    if (event.key === 'ArrowRight') nextIdx = (idx + 1) % count;
    if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + count) % count;
    if (nextIdx === null) return;
    event.preventDefault();
    const nextTab = STYLE_TABS[nextIdx];
    if (!nextTab) return;
    handleSelectStyle(nextTab.id);
    styleTabRefs.current[nextTab.id]?.focus();
  }

  async function handleRevealAnswerPath(): Promise<void> {
    if (answerPathState.status === 'loading') return;
    setAnswerPathState({ status: 'loading' });
    try {
      const res = await fetch(`/api/sessions/${initial.id}/reveal-answer`, { method: 'POST' });
      const data = (await res.json()) as { answerPath?: AnswerPath; detail?: string };
      if (!res.ok || !data.answerPath) {
        setAnswerPathState({
          status: 'error',
          message: data.detail ?? '答えの道筋を開けませんでした。',
        });
        return;
      }
      setAnswerPathState({ status: 'success', data: data.answerPath });
      setConfirmReveal(false);
    } catch {
      setAnswerPathState({ status: 'error', message: '通信エラーが発生しました。' });
    }
  }

  async function handleSubmitMiniTeacher(event: React.FormEvent): Promise<void> {
    event.preventDefault();
    const trimmed = miniTeacherInput.trim();
    if (trimmed.length < 3 || miniTeacherState.status === 'loading') return;

    setMiniTeacherState({ status: 'loading' });
    try {
      const res = await fetch(`/api/sessions/${initial.id}/mini-teacher`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ explanationText: trimmed }),
      });
      const data = (await res.json()) as { feedback?: MiniTeacherFeedback; detail?: string };
      if (!res.ok || !data.feedback) {
        setMiniTeacherState({
          status: 'error',
          message: data.detail ?? 'フィードバックを作成できませんでした。',
        });
        return;
      }
      setMiniTeacherState({ status: 'success', data: data.feedback });
      advanceTo(5);
    } catch {
      setMiniTeacherState({
        status: 'error',
        message: '通信に失敗しました。もう一度送信してね。',
      });
    }
  }

  if (explanation.isOutOfScope) {
    return (
      <section className="rounded-2xl border border-border-subtle bg-surface p-6 text-center shadow-sm">
        <p className="text-lg font-bold text-ink">これはワイリーの専門外かも！</p>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
          {explanation.outOfScopeMessage ??
            'ワイリーは中学5教科（数学・英語・理科・社会・国語）の「なぜ？」を一緒に考えるアプリだよ。'}
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link
            href="/ask"
            className="inline-flex min-h-[44px] items-center rounded-xl bg-brand-600 px-5 text-sm font-bold text-white hover:bg-brand-700"
          >
            別の問題を質問する
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-xl border border-border-subtle bg-surface px-5 text-sm font-medium text-ink hover:bg-surface-muted"
          >
            ホームへ戻る
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="space-y-4">
      {/* Non-sticky session metadata & collapsible problem prompt */}
      <div className="border-b border-border-subtle pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {initial.unit ? (
              <span className="shrink-0 whitespace-nowrap rounded bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand-700">
                {formatGradeLabel(initial.unit.gradeLevel)}・{initial.unit.title}
              </span>
            ) : null}
            <span className="shrink-0 whitespace-nowrap text-[11px] font-medium text-ink-muted">
              {STUCK_TYPE_LABELS[initial.stuckType].label}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowShareModal(true)}
            aria-label="この問題をシェア"
            className="inline-flex min-h-[30px] shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-border-subtle bg-surface px-2.5 text-[11px] font-semibold text-ink-secondary transition-colors hover:border-border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
          >
            <Share2 className="h-3 w-3 shrink-0" aria-hidden="true" />
            シェア
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowProblemDetail((prev) => !prev)}
          aria-expanded={showProblemDetail}
          className="mt-2.5 flex w-full items-center justify-between gap-2 rounded-lg border border-border-subtle bg-surface px-3 py-2 text-left text-xs font-medium text-ink-secondary hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
        >
          <span className="line-clamp-2 min-w-0 leading-relaxed">
            <MathInlineText text={`問題：${initial.problemText.replace(/\n/g, ' ')}`} />
          </span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 transition-transform ${showProblemDetail ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>

        {showProblemDetail ? (
          <div className="whyly-card-enter mt-2 space-y-2 border-l-2 border-border-strong bg-surface px-3.5 py-2.5 text-sm text-ink">
            <p className="whitespace-pre-line">
              <MathInlineText text={initial.problemText} />
            </p>
            {initial.learnerAttemptText ? (
              <p className="border-t border-border-subtle pt-2 text-xs text-ink-secondary">
                <strong className="text-ink">あなたのメモ：</strong>
                <MathInlineText text={initial.learnerAttemptText} />
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Ultra-slim sticky bookmark ruler */}
      <div className="sticky top-14 z-20 rounded-lg border border-border-subtle bg-surface/96 px-3 py-2 shadow-[var(--shadow-card)] backdrop-blur-sm">
        <div className="flex items-center gap-2.5">
          <progress
            value={progressPercent}
            max={100}
            aria-label="学習カードの進み具合"
            className="h-1 flex-1 overflow-hidden rounded-full bg-surface-muted accent-ink [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-bar]:bg-surface-muted [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-ink [&::-webkit-progress-value]:transition-all [&::-moz-progress-bar]:rounded-full [&::-moz-progress-bar]:bg-ink"
          />
          <span className="shrink-0 whitespace-nowrap tabular-nums text-[11px] font-semibold text-ink">
            ステップ {Math.min(revealedStep, 5)} / 5
          </span>
        </div>

        <nav aria-label="学習ステップへの移動" className="mt-2 grid grid-cols-5 gap-1">
          {STEP_NAV_ITEMS.map(({ step, label }) => {
            const unlocked = step <= revealedStep;
            const current = step === Math.min(revealedStep, 5);
            return (
              <button
                key={step}
                type="button"
                onClick={() => advanceTo(step)}
                className={`inline-flex min-h-[28px] items-center justify-center gap-0.5 rounded px-1 text-[10px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 sm:gap-1 sm:text-[11px] ${
                  current
                    ? 'bg-ink text-white'
                    : unlocked
                      ? 'bg-surface-muted text-ink hover:bg-border-subtle'
                      : 'text-ink-muted hover:bg-surface-muted/70 hover:text-ink-secondary'
                }`}
              >
                {unlocked && !current ? (
                  <Check className="h-3 w-3 shrink-0" aria-hidden="true" />
                ) : (
                  <span className="tabular-nums">{step}</span>
                )}
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Card 1: 思考のズレ診断 */}
      <section
        ref={(el) => {
          cardRefs.current[1] = el;
        }}
        className="scroll-mt-36 rounded-xl border border-border-subtle border-t-2 border-t-empathy-600 bg-surface p-5 shadow-[var(--shadow-card)] sm:p-6"
      >
        <div className="flex items-center gap-2 text-empathy-700">
          <MessageSquareHeart className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <h2 className="font-editorial text-[17px] font-bold text-ink">1. 思考のズレ診断</h2>
        </div>
        <p className="mt-3.5 border-l-2 border-empathy-600/50 bg-empathy-50/70 px-3.5 py-2.5 text-sm font-medium leading-relaxed text-empathy-700">
          <MathInlineText text={explanation.misconceptionDiagnosis.empathyMessage} />
        </p>
        <div className="mt-3.5 text-sm leading-[1.8] text-ink">
          <MathMarkdown text={explanation.misconceptionDiagnosis.gapSummary} />
        </div>
        {revealedStep < 2 ? (
          <button
            type="button"
            onClick={() => advanceTo(2)}
            className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg bg-ink px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
          >
            次へ：着眼点を見る
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
      </section>

      {/* Card 2: 着眼点 */}
      {revealedStep >= 2 ? (
        <section
          ref={(el) => {
            cardRefs.current[2] = el;
          }}
          className="whyly-card-enter scroll-mt-36 rounded-xl border border-border-subtle border-t-2 border-t-brand-600 bg-surface p-5 shadow-[var(--shadow-card)] sm:p-6"
        >
          <div className="flex items-center gap-2 text-brand-700">
            <Compass className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <h2 className="font-editorial text-[17px] font-bold text-ink">
              2. 着眼点（ここを見よう）
            </h2>
          </div>
          <div className="mt-3.5 divide-y divide-border-subtle">
            {explanation.keyFocusPoints.map((pt, idx) => (
              <div key={`fp-${idx}-${pt.title}`} className="py-3 first:pt-1 last:pb-1">
                <h3 className="text-sm font-bold text-brand-700">
                  <MathInlineText text={pt.title} />
                </h3>
                <div className="mt-1 text-sm leading-[1.75] text-ink-secondary">
                  <MathMarkdown text={pt.explanation} />
                </div>
              </div>
            ))}
          </div>
          {revealedStep < 3 ? (
            <div className="mt-5 space-y-1.5">
              <button
                type="button"
                onClick={() => advanceTo(3)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg bg-ink px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
              >
                次へ：「なぜそうなるの？」を開く
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="text-center text-[11px] text-ink-muted">
                10秒・図解つきで理由が見えるよ
              </p>
            </div>
          ) : null}
        </section>
      ) : (
        <LockedCardPlaceholder stepLabel="2. 着眼点" onUnlock={() => advanceTo(2)} />
      )}

      {/* Card 3: なぜそうなるの？（3スタイル切替） */}
      {revealedStep >= 3 ? (
        <section
          ref={(el) => {
            cardRefs.current[3] = el;
          }}
          className="whyly-card-enter scroll-mt-36 rounded-xl border border-border-subtle border-t-2 border-t-insight-600 bg-surface p-5 shadow-[var(--shadow-card)] sm:p-6"
        >
          <div className="flex items-center gap-2 text-insight-700">
            <BookOpen className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <h2 className="font-editorial text-[17px] font-bold text-ink">3. なぜそうなるの？</h2>
          </div>

          <div
            role="tablist"
            aria-label="解説スタイルの切り替え"
            className="mt-3.5 grid grid-cols-3 gap-1 rounded-lg bg-surface-muted p-1"
          >
            {STYLE_TABS.map((tab, idx) => {
              const selected = activeStyle === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    styleTabRefs.current[tab.id] = el;
                  }}
                  id={`why-style-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`why-style-panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => handleSelectStyle(tab.id)}
                  onKeyDown={(e) => handleStyleKeyDown(e, idx)}
                  className={`min-h-[38px] rounded-md px-2 text-xs font-semibold transition-colors sm:text-[13px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                    selected
                      ? 'bg-surface text-ink shadow-[var(--shadow-card)]'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            key={activeStyle}
            id={`why-style-panel-${activeStyle}`}
            role="tabpanel"
            aria-labelledby={`why-style-tab-${activeStyle}`}
            className="whyly-card-enter mt-4 space-y-3"
          >
            {activeStyle === 'analogy' ? (
              <>
                <h3 className="text-sm font-bold text-ink">
                  <MathInlineText text={explanation.whyExplanations.analogy.title} />
                </h3>
                <div className="text-sm leading-[1.8] text-ink-secondary">
                  <MathMarkdown text={explanation.whyExplanations.analogy.body} />
                </div>
              </>
            ) : null}

            {activeStyle === 'visual' ? (
              <>
                <h3 className="text-sm font-bold text-ink">
                  <MathInlineText text={explanation.whyExplanations.visual.title} />
                </h3>
                <div className="text-sm leading-[1.8] text-ink-secondary">
                  <MathMarkdown text={explanation.whyExplanations.visual.body} />
                </div>
                <MathDiagramSvg diagram={explanation.whyExplanations.visual.diagram} />
              </>
            ) : null}

            {activeStyle === 'textbook' ? (
              <>
                <h3 className="text-sm font-bold text-ink">
                  <MathInlineText text={explanation.whyExplanations.textbook.title} />
                </h3>
                <div className="text-sm leading-[1.8] text-ink-secondary">
                  <MathMarkdown text={explanation.whyExplanations.textbook.body} />
                </div>
                {explanation.whyExplanations.textbook.formulaTex ? (
                  <MathBlock tex={explanation.whyExplanations.textbook.formulaTex} />
                ) : null}
              </>
            ) : null}
          </div>

          <QuickCard3Feedback
            sessionId={initial.id}
            feedback={savedFeedback}
            onFeedbackSaved={setSavedFeedback}
          />

          {revealedStep < 4 ? (
            <div className="mt-4 space-y-2">
              <button
                type="button"
                onClick={() => advanceTo(4)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg bg-ink px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
              >
                次へ：次の一手ヒントを見る
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmReveal(true);
                  advanceTo(4);
                }}
                className="block w-full py-1 text-center text-[11.5px] font-medium text-ink-muted underline decoration-border-strong underline-offset-4 transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
              >
                もう自分で解いた → ヒントを飛ばして答えの道筋を見る
              </button>
            </div>
          ) : null}

          <RephraseBar
            sessionId={initial.id}
            subjectId={sessionSubject.id}
            initialRephrases={initial.rephrases}
          />

          {/* Prerequisite DAG Trace */}
          {initial.prerequisites.length > 0 ? (
            <div className="mt-3.5 border-t border-border-subtle pt-3">
              <div className="flex items-center gap-1.5 text-xs font-bold text-empathy-700">
                <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>さかのぼり原因チェック（ここが土台だよ）</span>
              </div>
              <div className="mt-2 divide-y divide-border-subtle rounded-lg border border-border-subtle bg-canvas/60">
                {initial.prerequisites.map((prereq) => {
                  const isCrossSubject = Boolean(
                    prereq.subjectId && prereq.subjectId !== sessionSubject.id,
                  );
                  const prereqSubject = getSubjectMeta(prereq.subjectId);
                  return (
                    <button
                      key={prereq.id}
                      type="button"
                      onClick={() => setOpenPrereqId(prereq.id)}
                      className="flex min-h-[42px] w-full items-center justify-between gap-2 px-3 py-2 text-left transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-600"
                    >
                      <div className="min-w-0">
                        <span className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-ink">
                          <span>
                            [{formatGradeLabel(prereq.gradeLevel)}] {prereq.title}
                          </span>
                          {isCrossSubject ? (
                            <span
                              className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${prereqSubject.badgeClassName}`}
                            >
                              {prereqSubject.shortName}・教科横断
                            </span>
                          ) : null}
                        </span>
                        <p className="mt-0.5 truncate text-[11px] text-ink-muted">
                          {prereq.reasonTemplate}
                        </p>
                      </div>
                      <span className="shrink-0 whitespace-nowrap rounded bg-empathy-50 px-2 py-0.5 text-[11px] font-semibold text-empathy-700">
                        30秒おさらい
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
        </section>
      ) : (
        <LockedCardPlaceholder
          stepLabel="3. なぜそうなるの？（3スタイル切替・図解）"
          onUnlock={() => advanceTo(3)}
        />
      )}

      {/* Card 4: 次の一手ヒント */}
      {revealedStep >= 4 ? (
        <section
          ref={(el) => {
            cardRefs.current[4] = el;
          }}
          className="whyly-card-enter scroll-mt-36 rounded-xl border border-border-subtle border-t-2 border-t-hint-600 bg-surface p-5 shadow-[var(--shadow-card)] sm:p-6"
        >
          <div className="flex items-center gap-2 text-hint-700">
            <Lightbulb className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <h2 className="font-editorial text-[17px] font-bold text-ink">
              4. 次の一手ヒント（まだ答えは秘密！）
            </h2>
          </div>

          <div className="mt-3.5 border-l-2 border-hint-600/60 bg-hint-50/75 px-3.5 py-3 text-sm text-ink">
            <p className="text-[11px] font-bold text-hint-700">まずはここからやってみよう</p>
            <div className="mt-1">
              <MathMarkdown text={explanation.nextStepHint.firstAction} />
            </div>
          </div>

          <div className="mt-3 border-l-2 border-border-strong bg-canvas px-3.5 py-3 text-sm text-ink-secondary">
            <p className="text-[11px] font-bold text-ink">じぶんで確かめる小さな問い</p>
            <div className="mt-1">
              <MathMarkdown text={explanation.nextStepHint.checkQuestion} />
            </div>
          </div>

          {/* On-demand answer path gate (physically separated from initial API payload) */}
          <div className="mt-4 border-t border-border-subtle pt-4">
            {answerPathState.status === 'success' ? (
              <div className="space-y-2.5 rounded-xl border border-emerald-200 bg-insight-50/70 p-4">
                <p className="flex items-center gap-1.5 text-xs font-bold text-insight-700">
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  答えまでの道筋（確認用）
                </p>
                <ol className="list-decimal space-y-1.5 pl-5 text-sm text-ink">
                  {answerPathState.data.steps.map((s) => (
                    <li key={s}>
                      <MathMarkdown text={s} />
                    </li>
                  ))}
                </ol>
                <MathBlock tex={answerPathState.data.finalAnswerTex} className="mt-2" />
                <div className="pt-1 text-right">
                  <a
                    href="#feedback-bar"
                    className="inline-flex min-h-[28px] items-center text-[11px] font-semibold text-insight-700 underline underline-offset-2 hover:text-ink"
                  >
                    わかった度合いを1タップで記録する
                  </a>
                </div>
              </div>
            ) : confirmReveal ? (
              <div className="rounded-xl border border-amber-200 bg-hint-50 p-3.5">
                <p className="text-xs font-medium text-hint-700">
                  本当に「答えまでの道筋」を開く？（自分で少し考えてから見るとグッと定着するよ！）
                </p>
                {answerPathState.status === 'error' ? (
                  <p className="mt-2 text-xs text-red-600">{answerPathState.message}</p>
                ) : null}
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    disabled={answerPathState.status === 'loading'}
                    onClick={() => void handleRevealAnswerPath()}
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-hint-600 px-3 text-xs font-bold text-white hover:bg-hint-700 disabled:opacity-60"
                  >
                    {answerPathState.status === 'loading' ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    道筋を見る
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReveal(false)}
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center rounded-xl border border-border-subtle bg-surface px-3 text-xs font-medium text-ink"
                  >
                    もう少し考える
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReveal(true)}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl border border-border-subtle bg-canvas px-4 text-xs font-semibold text-ink-secondary hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                考えおわったので「答えの道筋」を確認する
              </button>
            )}
          </div>

          {revealedStep < 5 ? (
            <button
              type="button"
              onClick={() => advanceTo(5)}
              className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg bg-ink px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
            >
              ラスト：ミニ先生チェックへ
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </section>
      ) : (
        <LockedCardPlaceholder stepLabel="4. 次の一手ヒント" onUnlock={() => advanceTo(4)} />
      )}

      <ExplanationFeedbackBar
        sessionId={initial.id}
        initialFeedback={initial.latestFeedback ?? null}
        feedback={savedFeedback}
        onFeedbackSaved={setSavedFeedback}
        highlighted={twinSolved || answerPathState.status === 'success'}
        promptText={
          twinSolved
            ? '類題クリアおめでとう！この解説はわかりやすかった？'
            : answerPathState.status === 'success'
              ? '答えまで見てどうだった？1タップで教えてね'
              : 'この解説カードはどうだった？'
        }
      />

      {/* Card 5: ミニ先生チェック */}
      {revealedStep >= 5 ? (
        <section
          ref={(el) => {
            cardRefs.current[5] = el;
          }}
          className="whyly-card-enter scroll-mt-36 rounded-xl border border-border-subtle border-t-2 border-t-ink bg-surface p-5 shadow-[var(--shadow-card)] sm:p-6"
        >
          <div className="flex items-center gap-2 text-ink">
            <GraduationCap className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <h2 className="font-editorial text-[17px] font-bold">5. ミニ先生チェック</h2>
          </div>
          <p className="mt-2 text-sm text-ink-secondary">
            今日わかったことを、<strong className="text-ink">友達に一言で説明するなら</strong>
            どう言う？
          </p>
          {miniTeacherState.status !== 'success' ? (
            <p className="mt-1 text-[11.5px] text-ink-muted">
              長く書かなくてOK！下の書き出しを押して、1行だけうめるだけでクリアできるよ。
            </p>
          ) : null}

          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-ink-muted">書き出しヒント：</span>
            {starterChips.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => {
                  setMiniTeacherInput((prev) => appendStarterChip(prev, chip));
                  miniTeacherInputRef.current?.focus();
                }}
                className="min-h-[30px] rounded-md border border-border-subtle bg-canvas px-2.5 text-[11px] font-medium text-ink-secondary transition-colors hover:border-border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
              >
                {chip}
              </button>
            ))}
          </div>

          <form onSubmit={(e) => void handleSubmitMiniTeacher(e)} className="mt-2.5 space-y-3">
            <label htmlFor="mini-teacher-input" className="sr-only">
              友達への一言説明
            </label>
            <textarea
              ref={miniTeacherInputRef}
              id="mini-teacher-input"
              rows={3}
              maxLength={500}
              value={miniTeacherInput}
              onChange={(e) => setMiniTeacherInput(e.target.value)}
              placeholder={explanation.miniTeacherPromptHint}
              className="w-full rounded-xl border border-border-subtle bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-ink-muted">{miniTeacherInput.length} / 500文字</span>
              <button
                type="submit"
                disabled={
                  miniTeacherInput.trim().length < 3 || miniTeacherState.status === 'loading'
                }
                className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-lg bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
              >
                {miniTeacherState.status === 'loading' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ワイリーが読んでいます…
                  </>
                ) : (
                  <>
                    <Award className="h-4 w-4" aria-hidden="true" />
                    ワイリーに説明してみる
                  </>
                )}
              </button>
            </div>
          </form>

          {miniTeacherState.status === 'error' ? (
            <p
              role="alert"
              className="mt-3 rounded-xl bg-red-50 px-3.5 py-2.5 text-xs text-red-700"
            >
              {miniTeacherState.message}
            </p>
          ) : null}

          {miniTeacherState.status === 'success' ? (
            <div
              className={`whyly-card-enter mt-4 space-y-3 rounded-xl border p-4 ${
                miniTeacherState.data.understandingLevel === 'mastered'
                  ? 'border-insight-600/40 bg-insight-50/55'
                  : 'border-border-subtle bg-canvas'
              }`}
            >
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${UNDERSTANDING_BADGE[miniTeacherState.data.understandingLevel].className}`}
              >
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                {UNDERSTANDING_BADGE[miniTeacherState.data.understandingLevel].label}
              </span>
              <p className="text-sm font-medium text-ink">
                <MathInlineText text={miniTeacherState.data.praise} />
              </p>
              {miniTeacherState.data.gentleTip ? (
                <p className="text-xs leading-relaxed text-ink-secondary">
                  ワンポイント：
                  <MathInlineText text={miniTeacherState.data.gentleTip} />
                </p>
              ) : null}
              <p className="rounded-xl bg-surface px-3 py-2 text-xs text-ink-secondary">
                <strong className="text-ink">今日のまとめ：</strong>
                <MathInlineText text={miniTeacherState.data.summaryNote} />
              </p>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-surface px-3 py-2 text-[11.5px] text-ink-secondary">
                <span>この記録は履歴ノートに残ったよ。</span>
                <div className="flex shrink-0 flex-wrap items-center gap-3">
                  <AddToHomeButton variant="inline" />
                  <Link
                    href="/history"
                    className="inline-flex shrink-0 items-center gap-1 font-semibold text-brand-700 hover:underline"
                  >
                    <History className="h-3 w-3" aria-hidden="true" />
                    履歴を見る
                  </Link>
                </div>
              </div>

              <div className="border-t border-border-subtle pt-3">
                <ShareBar
                  content={buildSessionShareContent({
                    subjectId: sessionSubject.id,
                    gradeLevel: initial.unit?.gradeLevel ?? null,
                    unitTitle: initial.unit?.title ?? null,
                    sampleProblemId: initial.sampleProblemId ?? null,
                    sampleTitle: initial.sampleProblemTitle ?? null,
                    twinSolved,
                  })}
                  label="今日の「わかった！」をシェア"
                  note={
                    hasPublicProblemPage
                      ? '相手も同じ問題から『なぜ』カードを試せます。自分の回答文は含まれません。'
                      : '自由入力の問題文や回答文は含まれず、単元ライブラリURLのみ共有されます。'
                  }
                />
              </div>

              {initial.unitNav ? (
                <UnitNavLinks nav={initial.unitNav} compact heading="単元のつながりから次へ進む" />
              ) : null}

              <div className="flex flex-wrap gap-2 pt-1">
                <Link
                  href="/history"
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-ink px-4 text-xs font-semibold text-white hover:bg-brand-700"
                >
                  <History className="h-4 w-4" aria-hidden="true" />
                  ふりかえりを見る
                </Link>
                <Link
                  href="/ask"
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center rounded-lg border border-border-strong bg-surface px-4 text-xs font-semibold text-ink hover:bg-surface-muted"
                >
                  別の問題に挑戦する
                </Link>
              </div>
            </div>
          ) : null}

          <div className="mt-4 border-t border-border-subtle pt-4">
            {miniTeacherState.status !== 'success' ? (
              <p className="mb-2 text-[11.5px] text-ink-muted">
                書くのはあと回しにして、類題だけ先に試してみてもOKだよ。
              </p>
            ) : null}
            <TwinChallengeCard
              sessionId={initial.id}
              initialTwin={initial.twinChallenge ?? null}
              onSelfCheckChange={(sc) => setTwinSolved(sc === 'solved')}
            />
          </div>
        </section>
      ) : (
        <LockedCardPlaceholder stepLabel="5. ミニ先生チェック" onUnlock={() => advanceTo(5)} />
      )}

      {initial.spacedNext && initial.spacedNext.length > 0 ? (
        <SpacedNextSection items={initial.spacedNext} compact />
      ) : null}

      <p className="text-center text-[11px] text-ink-muted">
        {initial.cacheHit ? '収録済みの解説を表示' : 'AIが作成した解説を表示'}
      </p>

      <QuickReviewModal unit={activePrereq} onClose={() => setOpenPrereqId(null)} />
      <ProblemShareModal
        target={showShareModal ? shareTarget : null}
        onClose={() => setShowShareModal(false)}
      />
    </div>
  );
}

function LockedCardPlaceholder({
  stepLabel,
  onUnlock,
}: {
  stepLabel: string;
  onUnlock: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onUnlock}
      className="flex min-h-[52px] w-full items-center justify-between rounded-xl border border-dashed border-border-strong bg-canvas px-5 py-3 text-left text-sm font-medium text-ink-muted transition-colors hover:border-ink hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
    >
      <span className="flex items-center gap-2">
        <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
        {stepLabel}
      </span>
      <span className="text-xs font-semibold text-brand-700">開く</span>
    </button>
  );
}
