'use client';

import {
  type ExplanationFeedbackPublic,
  FEEDBACK_RATING_LABELS,
  FEEDBACK_REASON_OPTIONS,
  type FeedbackRating,
  type FeedbackReasonTag,
  MAX_FEEDBACK_COMMENT_LENGTH,
} from '@/features/feedback/domain/feedback';
import { Check, Flag, HelpCircle, Loader2, Send, ThumbsUp } from 'lucide-react';
import { useState } from 'react';

type SaveState =
  | { readonly status: 'idle' }
  | { readonly status: 'saving' }
  | { readonly status: 'saved'; readonly rating: FeedbackRating; readonly message: string }
  | { readonly status: 'error'; readonly message: string };

export function ExplanationFeedbackBar({
  sessionId,
  initialFeedback,
  feedback,
  onFeedbackSaved,
  promptText = 'この解説カードはどうだった？',
  highlighted = false,
}: {
  sessionId: string;
  initialFeedback: ExplanationFeedbackPublic | null;
  feedback?: ExplanationFeedbackPublic | null;
  onFeedbackSaved?: (next: ExplanationFeedbackPublic) => void;
  promptText?: string;
  highlighted?: boolean;
}) {
  const [localFeedback, setLocalFeedback] = useState<ExplanationFeedbackPublic | null>(
    initialFeedback,
  );
  const currentFeedback = feedback !== undefined ? feedback : localFeedback;
  const savedRating: FeedbackRating | null = currentFeedback?.rating ?? null;
  const [draftRating, setDraftRating] = useState<'unclear' | 'issue' | null>(null);
  const [reasonTag, setReasonTag] = useState<FeedbackReasonTag | null>(
    initialFeedback?.reasonTag ?? null,
  );
  const [comment, setComment] = useState<string>(initialFeedback?.commentMasked ?? '');
  const [saveState, setSaveState] = useState<SaveState>(
    initialFeedback
      ? {
          status: 'saved',
          rating: initialFeedback.rating,
          message: `フィードバック（${FEEDBACK_RATING_LABELS[initialFeedback.rating]}）を記録済みです`,
        }
      : { status: 'idle' },
  );

  async function submitFeedback(payload: {
    rating: FeedbackRating;
    reasonTag: FeedbackReasonTag | null;
    comment: string | null;
  }): Promise<void> {
    if (saveState.status === 'saving') return;
    setSaveState({ status: 'saving' });
    try {
      const res = await fetch(`/api/sessions/${encodeURIComponent(sessionId)}/feedback`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        feedback?: ExplanationFeedbackPublic;
        piiMasked?: boolean;
        detail?: string;
      };
      if (!res.ok || !json.feedback) {
        setSaveState({
          status: 'error',
          message: json.detail ?? '送信できませんでした。もう一度試してね。',
        });
        return;
      }

      setLocalFeedback(json.feedback);
      onFeedbackSaved?.(json.feedback);
      setReasonTag(json.feedback.reasonTag);
      setComment(json.feedback.commentMasked ?? '');
      setDraftRating(null);
      setSaveState({
        status: 'saved',
        rating: json.feedback.rating,
        message:
          json.feedback.rating === 'helpful'
            ? 'ありがとう！今後の問題づくりに役立てるよ。'
            : json.piiMasked
              ? '報告ありがとう！（メール・電話番号を自動で伏せ字にして保存しました）'
              : '報告ありがとう！優先して確認・改善します。',
      });
    } catch {
      setSaveState({ status: 'error', message: '通信エラーが発生しました。' });
    }
  }

  function handleQuickHelpful(): void {
    setDraftRating(null);
    void submitFeedback({ rating: 'helpful', reasonTag: null, comment: null });
  }

  function handleOpenNegativeForm(rating: 'unclear' | 'issue'): void {
    setDraftRating((prev) => (prev === rating ? null : rating));
    if (rating === 'issue' && (!reasonTag || reasonTag === 'hard_to_understand')) {
      setReasonTag('factual_error');
    } else if (rating === 'unclear' && !reasonTag) {
      setReasonTag('hard_to_understand');
    }
  }

  const isBusy = saveState.status === 'saving';

  return (
    <section
      id="feedback-bar"
      aria-label="解説カードの品質フィードバック"
      className={`scroll-mt-36 rounded-xl border px-4 py-3.5 transition-colors ${
        highlighted && !savedRating
          ? 'border-brand-300 bg-brand-50/45'
          : 'border-border-subtle bg-surface'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-ink">{promptText}</p>
        <span className="text-[11px] text-ink-muted">匿名・改善のみに利用</span>
      </div>

      <div className="mt-2.5 flex flex-wrap gap-2">
        <button
          type="button"
          disabled={isBusy}
          aria-pressed={savedRating === 'helpful' && draftRating === null}
          onClick={handleQuickHelpful}
          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
            savedRating === 'helpful' && draftRating === null
              ? 'border-insight-600 bg-insight-50 text-insight-700'
              : 'border-border-subtle bg-canvas text-ink-secondary hover:border-border-strong hover:text-ink'
          }`}
        >
          {isBusy && draftRating === null ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <ThumbsUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          )}
          わかった
        </button>

        <button
          type="button"
          disabled={isBusy}
          aria-expanded={draftRating === 'unclear'}
          aria-pressed={draftRating === 'unclear' || savedRating === 'unclear'}
          onClick={() => handleOpenNegativeForm('unclear')}
          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
            draftRating === 'unclear' || savedRating === 'unclear'
              ? 'border-hint-600 bg-hint-50 text-hint-700'
              : 'border-border-subtle bg-canvas text-ink-secondary hover:border-border-strong hover:text-ink'
          }`}
        >
          <HelpCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          わかりにくい
        </button>

        <button
          type="button"
          disabled={isBusy}
          aria-expanded={draftRating === 'issue'}
          aria-pressed={draftRating === 'issue' || savedRating === 'issue'}
          onClick={() => handleOpenNegativeForm('issue')}
          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
            draftRating === 'issue' || savedRating === 'issue'
              ? 'border-vermilion-600/60 bg-empathy-50 text-empathy-700'
              : 'border-border-subtle bg-canvas text-ink-secondary hover:border-border-strong hover:text-ink'
          }`}
        >
          <Flag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          誤り・ネタバレ報告
        </button>
      </div>

      {draftRating ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void submitFeedback({
              rating: draftRating,
              reasonTag,
              comment: comment.trim() || null,
            });
          }}
          className="whyly-card-enter mt-3 space-y-3 border-t border-border-subtle pt-3"
        >
          <fieldset>
            <legend className="text-[11px] font-semibold text-ink-secondary">
              気になった点（任意）
            </legend>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {FEEDBACK_REASON_OPTIONS.map((opt) => {
                const selected = reasonTag === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setReasonTag(selected ? null : opt.id)}
                    className={`min-h-[32px] rounded-full border px-2.5 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                      selected
                        ? 'border-ink bg-ink text-white'
                        : 'border-border-subtle bg-canvas text-ink-secondary hover:border-border-strong hover:text-ink'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div>
            <label
              htmlFor={`feedback-comment-${sessionId}`}
              className="block text-[11px] font-semibold text-ink-secondary"
            >
              ひとことメモ（任意・お名前や学校名は書かないでね）
            </label>
            <textarea
              id={`feedback-comment-${sessionId}`}
              rows={2}
              maxLength={MAX_FEEDBACK_COMMENT_LENGTH}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="例：図解の符号が逆に見える、2枚目（着眼点）で答えが見えてしまった など"
              className="mt-1 w-full rounded-lg border border-border-subtle bg-canvas px-3 py-2 text-xs text-ink placeholder:text-ink-muted focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
            <div className="mt-2 flex items-center justify-between gap-2">
              <span className="tabular-nums text-[11px] text-ink-muted">
                {comment.length} / {MAX_FEEDBACK_COMMENT_LENGTH}文字
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDraftRating(null)}
                  className="min-h-[36px] rounded-lg px-3 text-xs font-medium text-ink-muted hover:bg-surface-muted hover:text-ink"
                >
                  閉じる
                </button>
                <button
                  type="submit"
                  disabled={isBusy}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-ink px-4 text-xs font-semibold text-white transition-colors hover:bg-brand-700 disabled:opacity-60"
                >
                  {isBusy ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  送信する
                </button>
              </div>
            </div>
          </div>
        </form>
      ) : null}

      {savedRating && saveState.status !== 'saving' && saveState.status !== 'error' ? (
        <output className="mt-2.5 flex items-center gap-1.5 text-[11px] font-medium text-insight-700">
          <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            {saveState.status === 'saved' && saveState.rating === savedRating
              ? saveState.message
              : `フィードバック（${FEEDBACK_RATING_LABELS[savedRating]}）を記録済みです`}
          </span>
        </output>
      ) : null}

      {saveState.status === 'error' ? (
        <p role="alert" className="mt-2.5 text-[11px] font-medium text-vermilion-700">
          {saveState.message}
        </p>
      ) : null}
    </section>
  );
}
