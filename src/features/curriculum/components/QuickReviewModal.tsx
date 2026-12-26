'use client';

import { formatGradeLabel } from '@/features/curriculum/domain/dag';
import { MathBlock, MathInlineText, MathMarkdown } from '@/shared/ui/MathMarkdown';
import { BookOpen, X } from 'lucide-react';
import { useEffect, useRef } from 'react';

export interface QuickReviewUnit {
  readonly id: string;
  readonly title: string;
  readonly gradeLevel: number;
  readonly summary30s: string;
  readonly keyFormulaTex: string | null;
  readonly reasonTemplate?: string;
}

export function QuickReviewModal({
  unit,
  onClose,
  contextLabel = 'つながり',
  closeLabel = 'わかった！カードに戻る',
}: {
  unit: QuickReviewUnit | null;
  onClose: () => void;
  contextLabel?: string;
  closeLabel?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (unit && !dialog.open) {
      dialog.showModal();
    } else if (!unit && dialog.open) {
      dialog.close();
    }
  }, [unit]);

  if (!unit) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="quick-review-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') onClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-border-subtle bg-surface p-5 text-left shadow-xl backdrop:bg-slate-900/50 backdrop:backdrop-blur-xs"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-1 rounded-full bg-empathy-50 px-2.5 py-0.5 text-xs font-semibold text-empathy-700">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            30秒おさらい・{formatGradeLabel(unit.gradeLevel)}
          </span>
          <h2 id="quick-review-title" className="mt-2 text-lg font-bold text-ink">
            {unit.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="おさらいを閉じる"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink-secondary hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {unit.reasonTemplate ? (
        <p className="mt-2 rounded-xl bg-brand-50/60 px-3 py-2 text-xs font-medium text-brand-700">
          {contextLabel}：
          <MathInlineText text={unit.reasonTemplate} />
        </p>
      ) : null}

      <div className="mt-4 text-sm text-ink-secondary">
        <MathMarkdown text={unit.summary30s} />
      </div>

      {unit.keyFormulaTex ? (
        <div className="mt-4">
          <p className="mb-1.5 text-xs font-semibold text-ink-muted">思い出すカギの式</p>
          <MathBlock tex={unit.keyFormulaTex} />
        </div>
      ) : null}

      <button
        type="button"
        onClick={onClose}
        className="mt-5 flex min-h-[44px] w-full items-center justify-center rounded-xl bg-brand-600 px-4 text-sm font-bold text-white transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
      >
        {closeLabel}
      </button>
    </dialog>
  );
}
