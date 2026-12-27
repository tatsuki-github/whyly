'use client';

import { reportClientError } from '@/shared/telemetry/client';
import { type ClientErrorKind, isChunkLoadErrorMessage } from '@/shared/telemetry/telemetry';
import { RefreshCw, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const MAX_REPORTS_PER_PAGE = 5;

export function ClientTelemetryGuard() {
  const [staleReloadNeeded, setStaleReloadNeeded] = useState(false);
  const reportedRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const emitOnce = (errorKind: ClientErrorKind, rawMessage: string) => {
      if (reportedRef.current.size >= MAX_REPORTS_PER_PAGE) return;
      const trimmed = rawMessage.trim() || 'unknown_error';
      const dedupeKey = `${errorKind}:${window.location.pathname}:${trimmed.slice(0, 60)}`;
      if (reportedRef.current.has(dedupeKey)) return;
      reportedRef.current.add(dedupeKey);
      reportClientError({ errorKind, message: trimmed });
    };

    const onError = (event: ErrorEvent) => {
      // Detect failed <script src="/_next/static/..."> or <link> loads on stale open tabs
      const target = event.target;
      if (target instanceof HTMLScriptElement && target.src.includes('/_next/static/')) {
        setStaleReloadNeeded(true);
        emitOnce('chunk_load', `script_load_failed:${target.src.split('/').pop() ?? 'chunk'}`);
        return;
      }
      if (target instanceof HTMLLinkElement && target.href.includes('/_next/static/')) {
        setStaleReloadNeeded(true);
        emitOnce('chunk_load', `css_load_failed:${target.href.split('/').pop() ?? 'style'}`);
        return;
      }

      const msg = event.message || event.error?.message || '';
      if (!msg) return;
      if (isChunkLoadErrorMessage(msg)) {
        setStaleReloadNeeded(true);
        emitOnce('chunk_load', msg);
      } else {
        emitOnce('window_error', msg);
      }
    };

    const onUnhandledRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason;
      const msg =
        reason instanceof Error
          ? reason.message
          : typeof reason === 'string'
            ? reason
            : 'unhandled_rejection';
      if (isChunkLoadErrorMessage(msg)) {
        setStaleReloadNeeded(true);
        emitOnce('chunk_load', msg);
      } else {
        emitOnce('unhandled_rejection', msg);
      }
    };

    // Capture phase is required to catch <script>/<link> resource load errors
    window.addEventListener('error', onError, true);
    window.addEventListener('unhandledrejection', onUnhandledRejection);
    return () => {
      window.removeEventListener('error', onError, true);
      window.removeEventListener('unhandledrejection', onUnhandledRejection);
    };
  }, []);

  if (!staleReloadNeeded) return null;

  return (
    <div
      role="alert"
      className="no-print fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-md flex-wrap items-center justify-between gap-2.5 rounded-xl border border-brand-200 bg-surface px-4 py-3 shadow-[var(--shadow-float)]"
    >
      <p className="min-w-0 flex-1 text-xs leading-relaxed text-ink">
        アプリが更新されました。最新画面を読み込むと、またスムーズに操作できます。
      </p>
      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-ink px-3 text-xs font-semibold text-white hover:bg-brand-700"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          再読み込み
        </button>
        <button
          type="button"
          aria-label="案内を閉じる"
          onClick={() => setStaleReloadNeeded(false)}
          className="flex h-8 w-8 items-center justify-center rounded-md text-ink-muted hover:bg-surface-muted hover:text-ink"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
