'use client';

import type { ExplanationFeedbackPublic } from '@/features/feedback/domain/feedback';
import { Check, Loader2 } from 'lucide-react';
import { useState } from 'react';

export function QuickCard3Feedback({
  sessionId,
  feedback,
  onFeedbackSaved,
}: {
  sessionId: string;
  feedback: ExplanationFeedbackPublic | null;
  onFeedbackSaved: (next: ExplanationFeedbackPublic) => void;
}) {
  const [saving, setSaving] = useState<'helpful' | 'unclear' | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function sendQuickVote(rating: 'helpful' | 'unclear'): Promise<void> {
    if (saving) return;
    setSaving(rating);
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/sessions/${encodeURIComponent(sessionId)}/feedback`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          rating,
          reasonTag: rating === 'unclear' ? 'hard_to_understand' : null,
          comment: null,
        }),
      });
      const json = (await res.json()) as {
        feedback?: ExplanationFeedbackPublic;
        detail?: string;
      };
      if (!res.ok || !json.feedback) {
        setErrorMsg(json.detail ?? '送信できませんでした。');
        return;
      }
      onFeedbackSaved(json.feedback);
    } catch {
      setErrorMsg('通信エラーが発生しました。');
    } finally {
      setSaving(null);
    }
  }

  const currentRating = feedback?.rating ?? null;

  return (
    <section
      aria-label="なぜカードの1タップ評価"
      className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border-subtle bg-canvas/75 px-3 py-2"
    >
      <div className="flex min-w-0 items-center gap-2">
        <span className="text-xs font-semibold text-ink">わかった？</span>
        {currentRating ? (
          <output className="inline-flex items-center gap-1 text-[11px] font-medium text-insight-700">
            <Check className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>{currentRating === 'helpful' ? 'ありがとう！' : '記録したよ'}</span>
          </output>
        ) : null}
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          disabled={saving !== null}
          aria-pressed={currentRating === 'helpful'}
          onClick={() => void sendQuickVote('helpful')}
          className={`inline-flex min-h-[34px] items-center gap-1 rounded-full border px-3 text-xs font-semibold transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
            currentRating === 'helpful'
              ? 'border-insight-600 bg-insight-50 text-insight-700'
              : 'border-border-subtle bg-surface text-ink hover:border-border-strong'
          }`}
        >
          {saving === 'helpful' ? (
            <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
          ) : (
            <span aria-hidden="true">👍</span>
          )}
          わかった
        </button>

        <button
          type="button"
          disabled={saving !== null}
          aria-pressed={currentRating === 'unclear'}
          onClick={() => void sendQuickVote('unclear')}
          className={`inline-flex min-h-[34px] items-center gap-1 rounded-full border px-3 text-xs font-semibold transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
            currentRating === 'unclear'
              ? 'border-hint-600 bg-hint-50 text-hint-700'
              : 'border-border-subtle bg-surface text-ink hover:border-border-strong'
          }`}
        >
          {saving === 'unclear' ? (
            <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
          ) : (
            <span aria-hidden="true">🤔</span>
          )}
          モヤる
        </button>

        {currentRating === 'unclear' ? (
          <a
            href="#feedback-bar"
            className="px-1 text-[11px] font-semibold text-brand-700 underline underline-offset-2 hover:text-ink"
          >
            理由を書く
          </a>
        ) : null}
      </div>

      {errorMsg ? (
        <p role="alert" className="w-full text-[11px] font-medium text-vermilion-700">
          {errorMsg}
        </p>
      ) : null}
    </section>
  );
}
