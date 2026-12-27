'use client';

import type { SubjectId } from '@/features/curriculum/domain/subjects';
import {
  type RephraseMode,
  type RephraseOutput,
  getRephraseButtonsForSubject,
} from '@/features/explanation/domain/rephrase';
import { MathInlineText, MathMarkdown } from '@/shared/ui/MathMarkdown';
import { Check, Loader2, MessageCircleQuestion } from 'lucide-react';
import { useState } from 'react';

export function RephraseBar({
  sessionId,
  subjectId,
  initialRephrases = {},
}: {
  sessionId: string;
  subjectId: SubjectId;
  initialRephrases?: Partial<Record<RephraseMode, RephraseOutput>>;
}) {
  const buttons = getRephraseButtonsForSubject(subjectId);
  const [cache, setCache] =
    useState<Partial<Record<RephraseMode, RephraseOutput>>>(initialRephrases);
  const [activeMode, setActiveMode] = useState<RephraseMode | null>(null);
  const [loadingMode, setLoadingMode] = useState<RephraseMode | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSelect(mode: RephraseMode): Promise<void> {
    setErrorMsg(null);
    if (cache[mode]) {
      setActiveMode((prev) => (prev === mode ? null : mode));
      return;
    }
    if (loadingMode) return;
    setLoadingMode(mode);
    setActiveMode(mode);
    try {
      const res = await fetch(`/api/sessions/${encodeURIComponent(sessionId)}/rephrase`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ mode }),
      });
      const data = (await res.json()) as Partial<RephraseOutput> & { detail?: string };
      if (!res.ok || !data.title || !data.body || !data.checkPrompt) {
        setErrorMsg(data.detail ?? 'うまく言い換えられませんでした。もう一度試してね。');
        setActiveMode(null);
        return;
      }
      const output: RephraseOutput = {
        title: data.title,
        body: data.body,
        checkPrompt: data.checkPrompt,
      };
      setCache((prev) => ({ ...prev, [mode]: output }));
    } catch {
      setErrorMsg('通信に失敗しました。少し時間をおいて試してね。');
      setActiveMode(null);
    } finally {
      setLoadingMode(null);
    }
  }

  const activeOutput = activeMode ? cache[activeMode] : null;

  return (
    <div className="mt-4 space-y-2.5 border-t border-dashed border-border-strong pt-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ink-secondary">
          <MessageCircleQuestion
            className="h-3.5 w-3.5 shrink-0 text-brand-600"
            aria-hidden="true"
          />
          まだモヤモヤする？（1回だけかみ砕く）
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {buttons.map((btn) => {
          const isActive = activeMode === btn.mode;
          const isLoading = loadingMode === btn.mode;
          const hasCached = Boolean(cache[btn.mode]);
          return (
            <button
              key={btn.mode}
              type="button"
              aria-pressed={isActive}
              disabled={loadingMode !== null && !isLoading}
              onClick={() => void handleSelect(btn.mode)}
              className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border px-3 text-xs font-semibold transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                isActive
                  ? 'border-ink bg-ink text-white'
                  : hasCached
                    ? 'border-brand-300 bg-brand-50 text-brand-700 hover:border-brand-600'
                    : 'border-border-strong bg-surface text-ink hover:border-ink hover:bg-surface-muted'
              }`}
            >
              {isLoading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : hasCached && !isActive ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : null}
              <span>{btn.label}</span>
            </button>
          );
        })}
      </div>

      {loadingMode ? (
        <output
          aria-live="polite"
          className="block rounded-lg border border-border-subtle bg-canvas/80 px-3.5 py-3 text-xs text-ink-secondary"
        >
          答えを隠したまま、別のかみ砕き方を考えています…
        </output>
      ) : null}

      {errorMsg ? (
        <p role="alert" className="rounded-lg bg-vermilion-50 px-3 py-2 text-xs text-vermilion-700">
          {errorMsg}
        </p>
      ) : null}

      {activeOutput && !loadingMode ? (
        <div className="whyly-card-enter space-y-2 rounded-lg border-l-2 border-brand-600 bg-brand-50/55 px-3.5 py-3">
          <h4 className="text-sm font-bold text-ink">
            <MathInlineText text={activeOutput.title} />
          </h4>
          <div className="text-sm leading-[1.75] text-ink-secondary">
            <MathMarkdown text={activeOutput.body} />
          </div>
          <p className="border-t border-brand-200/70 pt-2 text-xs font-medium text-brand-700">
            考えてみよう：
            <MathInlineText text={activeOutput.checkPrompt} />
          </p>
        </div>
      ) : null}
    </div>
  );
}
