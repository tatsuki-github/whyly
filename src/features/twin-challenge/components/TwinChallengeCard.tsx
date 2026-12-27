'use client';

import type { AnswerPath } from '@/features/explanation/domain/schema';
import type { TwinChallengePublic, TwinSelfCheck } from '@/features/twin-challenge/domain/schema';
import { MathBlock, MathInlineText, MathMarkdown } from '@/shared/ui/MathMarkdown';
import { CheckCircle2, Eye, Lightbulb, Loader2, RefreshCw, Target } from 'lucide-react';
import { useState } from 'react';

export function TwinChallengeCard({
  sessionId,
  initialTwin,
  onSelfCheckChange,
}: {
  sessionId: string;
  initialTwin: TwinChallengePublic | null;
  onSelfCheckChange?: (selfCheck: TwinSelfCheck) => void;
}) {
  const [twin, setTwin] = useState<TwinChallengePublic | null>(initialTwin);
  const [loadingCreate, setLoadingCreate] = useState(false);
  const [loadingReveal, setLoadingReveal] = useState(false);
  const [loadingCheck, setLoadingCheck] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleStartTwin(): Promise<void> {
    if (loadingCreate) return;
    setLoadingCreate(true);
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/sessions/${sessionId}/twin-challenge`, { method: 'POST' });
      const data = (await res.json()) as { twin?: TwinChallengePublic; detail?: string };
      if (!res.ok || !data.twin) {
        setErrorMsg(data.detail ?? '類題を用意できませんでした。もう一度試してね。');
        return;
      }
      setTwin(data.twin);
      if (data.twin.selfCheck) {
        onSelfCheckChange?.(data.twin.selfCheck);
      }
    } catch {
      setErrorMsg('通信に失敗しました。少し時間をおいて試してね。');
    } finally {
      setLoadingCreate(false);
    }
  }

  async function handleRevealAnswer(): Promise<void> {
    if (loadingReveal || !twin) return;
    setLoadingReveal(true);
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/sessions/${sessionId}/twin-challenge/reveal`, {
        method: 'POST',
      });
      const data = (await res.json()) as { answerPath?: AnswerPath; detail?: string };
      if (!res.ok || !data.answerPath) {
        setErrorMsg(data.detail ?? '答え合わせを開けませんでした。');
        return;
      }
      setTwin((prev) =>
        prev ? { ...prev, revealed: true, revealedAnswerPath: data.answerPath ?? null } : prev,
      );
    } catch {
      setErrorMsg('通信エラーが発生しました。');
    } finally {
      setLoadingReveal(false);
    }
  }

  async function handleSelfCheck(selfCheck: TwinSelfCheck): Promise<void> {
    if (loadingCheck || !twin) return;
    setLoadingCheck(true);
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/sessions/${sessionId}/twin-challenge`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ selfCheck }),
      });
      const data = (await res.json()) as { twin?: TwinChallengePublic; detail?: string };
      if (!res.ok || !data.twin) {
        setErrorMsg(data.detail ?? '記録できませんでした。');
        return;
      }
      setTwin(data.twin);
      if (data.twin.selfCheck) {
        onSelfCheckChange?.(data.twin.selfCheck);
      }
    } catch {
      setErrorMsg('通信エラーが発生しました。');
    } finally {
      setLoadingCheck(false);
    }
  }

  if (!twin) {
    return (
      <div className="mt-4 rounded-xl border border-border-subtle border-t-2 border-t-insight-600 bg-insight-50/40 p-4">
        <div className="flex items-center gap-1.5 text-sm font-bold text-insight-700">
          <Target className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>仕上げに、もう1問チャレンジする？</span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
          数字や条件だけ変えた類題を、まず答えを見ずに紙で解いてみよう！
        </p>
        {errorMsg ? (
          <p role="alert" className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
            {errorMsg}
          </p>
        ) : null}
        <button
          type="button"
          disabled={loadingCreate}
          onClick={() => void handleStartTwin()}
          className="mt-3 inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-lg bg-insight-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-insight-700 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-insight-600 focus-visible:ring-offset-2"
        >
          {loadingCreate ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              類題を準備中…
            </>
          ) : (
            <>
              <Target className="h-4 w-4" aria-hidden="true" />
              類題でもう1問チャレンジする
            </>
          )}
        </button>
      </div>
    );
  }

  return (
    <div
      className={`whyly-card-enter mt-4 space-y-3 rounded-xl border p-4 transition-colors ${
        twin.selfCheck === 'solved'
          ? 'border-insight-600/50 bg-insight-50/45'
          : 'border-border-subtle bg-surface'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-sm font-bold text-insight-700">
          <Target className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>確認チャレンジ（類題）</span>
        </div>
        <span className="rounded-full bg-insight-50 px-2.5 py-0.5 text-[11px] font-semibold text-insight-700">
          {twin.source === 'curated' ? '定番類題' : 'AI生成類題'}
        </span>
      </div>

      <div className="rounded-xl bg-canvas p-3.5 text-sm text-ink">
        <MathMarkdown text={twin.problemText} />
      </div>

      <div>
        <button
          type="button"
          aria-expanded={showHint}
          onClick={() => setShowHint((prev) => !prev)}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-hint-700 hover:bg-hint-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hint-600"
        >
          <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
          {showHint ? 'ヒントを隠す' : 'ヒントを見る（答えは秘密）'}
        </button>
        {showHint ? (
          <p className="mt-1.5 rounded-xl bg-hint-50 px-3 py-2 text-xs leading-relaxed text-hint-700">
            <MathInlineText text={twin.hintText} />
          </p>
        ) : null}
      </div>

      {errorMsg ? (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
          {errorMsg}
        </p>
      ) : null}

      {twin.revealed && twin.revealedAnswerPath ? (
        <div className="whyly-card-enter space-y-2.5 rounded-xl border border-emerald-200 bg-insight-50/70 p-3.5">
          <p className="flex items-center gap-1.5 text-xs font-bold text-insight-700">
            <Eye className="h-4 w-4" aria-hidden="true" />
            答え合わせ
          </p>
          <ol className="list-decimal space-y-1.5 pl-5 text-sm text-ink">
            {twin.revealedAnswerPath.steps.map((step) => (
              <li key={step}>
                <MathMarkdown text={step} />
              </li>
            ))}
          </ol>
          <MathBlock tex={twin.revealedAnswerPath.finalAnswerTex} />

          <div className="border-t border-emerald-200/70 pt-3">
            <p className="text-xs font-bold text-ink">紙で解いた結果はどうだった？</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={loadingCheck}
                aria-pressed={twin.selfCheck === 'solved'}
                onClick={() => void handleSelfCheck('solved')}
                className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-insight-600 ${
                  twin.selfCheck === 'solved'
                    ? 'border-insight-600 bg-insight-600 text-white'
                    : 'border-emerald-200 bg-surface text-insight-700 hover:bg-insight-50'
                }`}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                自力で解けた！
              </button>
              <button
                type="button"
                disabled={loadingCheck}
                aria-pressed={twin.selfCheck === 'retry'}
                onClick={() => void handleSelfCheck('retry')}
                className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-empathy-600 ${
                  twin.selfCheck === 'retry'
                    ? 'border-empathy-600 bg-empathy-600 text-white'
                    : 'border-border-strong bg-surface text-empathy-700 hover:bg-empathy-50'
                }`}
              >
                <RefreshCw className="h-4 w-4 shrink-0" aria-hidden="true" />
                もう1回見直す
              </button>
            </div>
            {twin.selfCheck ? (
              <div className="mt-2 space-y-1 text-center">
                <p className="text-xs font-semibold text-ink-secondary">
                  {twin.selfCheck === 'solved'
                    ? '自力クリア！もう自分の武器になっているよ。'
                    : 'ナイス挑戦！Card 3 の「なぜ？」をもう1回だけ見てみよう。'}
                </p>
                {twin.selfCheck === 'solved' ? (
                  <a
                    href="#feedback-bar"
                    className="inline-flex min-h-[28px] items-center text-[11px] font-semibold text-insight-700 underline underline-offset-2 hover:text-ink"
                  >
                    この解説が役立ったか1タップで残す
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={loadingReveal}
          onClick={() => void handleRevealAnswer()}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-emerald-300 bg-insight-50 px-4 text-sm font-bold text-insight-700 transition-colors hover:bg-emerald-100 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-insight-600"
        >
          {loadingReveal ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              答えを確認中…
            </>
          ) : (
            <>
              <Eye className="h-4 w-4" aria-hidden="true" />
              解きおわったので答え合わせをする
            </>
          )}
        </button>
      )}
    </div>
  );
}
