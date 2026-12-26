'use client';

import type { ShareContent } from '@/shared/share/share-utils';
import { ShareBar } from '@/shared/ui/ShareBar';
import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';

export interface ProblemShareTarget {
  readonly heading: string;
  readonly subLabel: string;
  readonly content: ShareContent;
  readonly note?: string;
}

export function ProblemShareModal({
  target,
  onClose,
}: {
  target: ProblemShareTarget | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (target && !dialog.open) {
      dialog.showModal();
    } else if (!target && dialog.open) {
      dialog.close();
    }
  }, [target]);

  if (!target) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="problem-share-title"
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
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl border border-border-subtle bg-surface p-5 text-left shadow-[var(--shadow-float)] backdrop:bg-[#181715]/45 backdrop:backdrop-blur-[2px]"
    >
      <div className="flex items-start justify-between gap-3 border-b border-border-subtle pb-3">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold tracking-[0.08em] text-ink-muted">
            {target.subLabel}
          </p>
          <h2 id="problem-share-title" className="font-editorial mt-1 text-lg font-bold text-ink">
            {target.heading}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="シェア画面を閉じる"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-ink-secondary hover:bg-surface-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-3.5 rounded-lg border border-border-subtle bg-canvas px-3 py-2.5">
        <p className="text-[11px] font-semibold text-ink-muted">共有されるリンク</p>
        <p className="mt-0.5 break-all font-mono text-[11px] text-ink">{target.content.url}</p>
      </div>

      <div className="mt-4">
        <ShareBar content={target.content} label="共有方法を選ぶ" note={target.note} />
      </div>

      <button
        type="button"
        onClick={onClose}
        className="mt-5 flex min-h-[40px] w-full items-center justify-center rounded-lg border border-border-strong bg-surface px-4 text-xs font-semibold text-ink transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
      >
        閉じる
      </button>
    </dialog>
  );
}
