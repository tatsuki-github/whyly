'use client';

import { type ShareContent, buildLineShareUrl, buildXIntentUrl } from '@/shared/share/share-utils';
import { trackUiEvent } from '@/shared/telemetry/client';
import { Check, Link2, Share2 } from 'lucide-react';
import { useEffect, useState } from 'react';

function XMarkIcon() {
  return (
    <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LineMarkIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
      <path d="M12 2.5c-5.25 0-9.5 3.45-9.5 7.7 0 3.82 3.38 7.02 7.95 7.62.31.07.73.21.84.48.09.24.06.62.03.86l-.14.81c-.04.24-.2.95.83.52 1.03-.43 5.56-3.27 7.58-5.6 1.4-1.53 1.91-3.09 1.91-4.69 0-4.25-4.25-7.7-9.5-7.7z" />
    </svg>
  );
}

async function copyTextWithFallback(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for restricted contexts
    }
  }
  if (typeof document === 'undefined') return false;
  try {
    const el = document.createElement('textarea');
    el.value = text;
    el.setAttribute('readonly', 'true');
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

export function ShareBar({
  content,
  label = 'シェアする',
  note,
  className = '',
}: {
  content: ShareContent;
  label?: string;
  note?: string;
  className?: string;
}) {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [canNativeShare, setCanNativeShare] = useState(false);

  useEffect(() => {
    setCanNativeShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function');
  }, []);

  useEffect(() => {
    if (copyState === 'idle') return;
    const timer = window.setTimeout(() => setCopyState('idle'), 2200);
    return () => window.clearTimeout(timer);
  }, [copyState]);

  const xUrl = buildXIntentUrl(content);
  const lineUrl = buildLineShareUrl(content);

  async function handleCopy(): Promise<void> {
    trackUiEvent('share_click', 'copy');
    const ok = await copyTextWithFallback(content.url);
    setCopyState(ok ? 'copied' : 'failed');
  }

  async function handleNativeShare(): Promise<void> {
    if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') return;
    trackUiEvent('share_click', 'native');
    try {
      await navigator.share({
        title: content.title,
        text: content.text,
        url: content.url,
      });
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      await handleCopy();
    }
  }

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-semibold tracking-[0.08em] text-ink-muted">{label}</span>
        <output aria-live="polite" className="text-[11px] font-semibold text-insight-700">
          {copyState === 'copied'
            ? 'リンクをコピーしました'
            : copyState === 'failed'
              ? 'コピーできませんでした'
              : ''}
        </output>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <a
          href={xUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackUiEvent('share_click', 'x')}
          aria-label="Xでシェア（新しいタブ）"
          className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-ink bg-ink px-3 text-xs font-semibold text-white transition-colors hover:border-brand-700 hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-1"
        >
          <XMarkIcon />
          <span>ポスト</span>
        </a>

        <a
          href={lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackUiEvent('share_click', 'line')}
          aria-label="LINEでシェア（新しいタブ）"
          className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-border-strong bg-surface px-3 text-xs font-semibold text-insight-700 transition-colors hover:border-insight-600 hover:bg-insight-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-insight-600 focus-visible:ring-offset-1"
        >
          <LineMarkIcon />
          <span>LINE</span>
        </a>

        <button
          type="button"
          onClick={() => void handleCopy()}
          aria-label="共有リンクをコピー"
          className={`inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-1 ${
            copyState === 'copied'
              ? 'border-insight-600 bg-insight-50 text-insight-700'
              : 'border-border-strong bg-surface text-ink hover:bg-surface-muted'
          }`}
        >
          {copyState === 'copied' ? (
            <>
              <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>コピー済</span>
            </>
          ) : (
            <>
              <Link2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>リンクをコピー</span>
            </>
          )}
        </button>

        {canNativeShare ? (
          <button
            type="button"
            onClick={() => void handleNativeShare()}
            aria-label="端末の共有メニューを開く"
            className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-border-subtle bg-canvas px-3 text-xs font-semibold text-ink-secondary transition-colors hover:border-border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-1"
          >
            <Share2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>その他</span>
          </button>
        ) : null}
      </div>

      {note ? <p className="text-[11px] leading-relaxed text-ink-muted">{note}</p> : null}
    </div>
  );
}
