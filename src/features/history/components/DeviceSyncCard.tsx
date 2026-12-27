'use client';

import { EXAM_SCOPE_STORAGE_KEY } from '@/features/curriculum/domain/exam-scope';
import { Check, Copy, KeyRound, Loader2, RefreshCw, Smartphone } from 'lucide-react';
import { useEffect, useState } from 'react';

interface SyncStatus {
  readonly hasActiveCode: boolean;
  readonly createdAt: string | null;
  readonly lastUsedAt: string | null;
  readonly sessionCount: number;
}

function formatDateJa(iso: string | null): string {
  if (!iso) return '未利用';
  const d = new Date(iso);
  return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export function DeviceSyncCard() {
  const [tab, setTab] = useState<'issue' | 'restore'>('issue');
  const [status, setStatus] = useState<SyncStatus>({
    hasActiveCode: false,
    createdAt: null,
    lastUsedAt: null,
    sessionCount: 0,
  });
  const [issuedCode, setIssuedCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [issuing, setIssuing] = useState(false);
  const [restoreInput, setRestoreInput] = useState('');
  const [restoring, setRestoring] = useState(false);
  const [message, setMessage] = useState<{ kind: 'error' | 'success'; text: string } | null>(null);

  useEffect(() => {
    fetch('/api/sync/code', { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) return;
        const data = (await res.json()) as SyncStatus;
        setStatus(data);
      })
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  async function handleIssue(): Promise<void> {
    if (issuing) return;
    setIssuing(true);
    setMessage(null);
    try {
      const res = await fetch('/api/sync/code', { method: 'POST' });
      const data = (await res.json()) as { syncCode?: string; createdAt?: string; detail?: string };
      if (!res.ok || !data.syncCode) {
        setMessage({ kind: 'error', text: data.detail ?? 'コードを発行できませんでした。' });
        return;
      }
      setIssuedCode(data.syncCode);
      setStatus((prev) => ({
        ...prev,
        hasActiveCode: true,
        createdAt: data.createdAt ?? new Date().toISOString(),
        lastUsedAt: null,
      }));
    } catch {
      setMessage({ kind: 'error', text: '通信に失敗しました。少しおいて試してね。' });
    } finally {
      setIssuing(false);
    }
  }

  async function handleCopyCode(): Promise<void> {
    if (!issuedCode || typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(issuedCode);
      setCopied(true);
    } catch {
      setMessage({ kind: 'error', text: 'コピーできませんでした。長押しでコピーしてね。' });
    }
  }

  async function handleRestore(e: React.FormEvent): Promise<void> {
    e.preventDefault();
    if (restoring || restoreInput.trim().length < 8) return;
    setRestoring(true);
    setMessage(null);
    try {
      const res = await fetch('/api/sync/restore', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ syncCode: restoreInput.trim() }),
      });
      const data = (await res.json()) as {
        restored?: boolean;
        sessionCount?: number;
        detail?: string;
      };
      if (!res.ok || !data.restored) {
        setMessage({
          kind: 'error',
          text: data.detail ?? '引き継ぎコードを確認できませんでした。',
        });
        return;
      }
      try {
        window.localStorage.removeItem(EXAM_SCOPE_STORAGE_KEY);
      } catch {
        // Ignore storage restrictions
      }
      setMessage({
        kind: 'success',
        text: `引き継ぎ完了（${data.sessionCount ?? 0}件の記録）！ページを再読み込みします…`,
      });
      window.setTimeout(() => {
        window.location.reload();
      }, 650);
    } catch {
      setMessage({ kind: 'error', text: '通信に失敗しました。少しおいて試してね。' });
    } finally {
      setRestoring(false);
    }
  }

  return (
    <section
      id="sync"
      aria-label="消えない学習記録（端末間ひきつぎ）"
      className="scroll-mt-20 rounded-xl border border-border-subtle bg-surface p-5 shadow-[var(--shadow-card)]"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <Smartphone className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
          <h2 className="font-editorial text-[17px] font-bold text-ink">
            消えない学習記録（端末間ひきつぎ）
          </h2>
        </div>
        {status.hasActiveCode ? (
          <span className="rounded bg-insight-50 px-2 py-0.5 text-[11px] font-semibold text-insight-700">
            コード発行済
          </span>
        ) : null}
      </div>
      <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
        氏名・メール・パスワード不要。引き継ぎコードでスマホ・iPad・別ブラウザからも同じ『なぜ』ノートとテスト範囲を続けられます。
      </p>

      <div
        role="tablist"
        aria-label="引き継ぎ操作"
        className="mt-4 flex gap-5 border-b border-border-subtle"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'issue'}
          onClick={() => {
            setTab('issue');
            setMessage(null);
          }}
          className={`relative min-h-[38px] text-xs font-semibold transition-colors ${
            tab === 'issue' ? 'text-ink' : 'text-ink-muted hover:text-ink'
          }`}
        >
          コードを発行する
          {tab === 'issue' ? (
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] bg-ink" />
          ) : null}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'restore'}
          onClick={() => {
            setTab('restore');
            setMessage(null);
          }}
          className={`relative min-h-[38px] text-xs font-semibold transition-colors ${
            tab === 'restore' ? 'text-ink' : 'text-ink-muted hover:text-ink'
          }`}
        >
          別端末の記録をひきつぐ
          {tab === 'restore' ? (
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] bg-ink" />
          ) : null}
        </button>
      </div>

      {tab === 'issue' ? (
        <div className="mt-4 space-y-3">
          {issuedCode ? (
            <div className="space-y-2.5 rounded-lg border border-brand-200 bg-brand-50/70 p-3.5">
              <p className="text-[11px] font-semibold text-brand-700">
                引き継ぎコード（この画面を閉じると再表示できません）
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <code className="break-all font-mono text-sm font-bold tracking-wider text-ink sm:text-base">
                  {issuedCode}
                </code>
                <button
                  type="button"
                  onClick={() => void handleCopyCode()}
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-lg border border-border-strong bg-surface px-3 text-xs font-semibold text-ink hover:bg-surface-muted"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-insight-700" aria-hidden="true" />
                      コピー済
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      コピー
                    </>
                  )}
                </button>
              </div>
              <p className="text-[11px] leading-relaxed text-ink-secondary">
                安全な場所にメモしてね。他人に教えないようにし、必要ならいつでも再発行できます（古いコードは無効になります）。
              </p>
            </div>
          ) : status.hasActiveCode ? (
            <p className="text-xs text-ink-muted">
              発行日時：{formatDateJa(status.createdAt)} ／ 最終引き継ぎ：
              {formatDateJa(status.lastUsedAt)}。再発行すると古いコードは無効になります。
            </p>
          ) : null}

          <button
            type="button"
            disabled={issuing}
            onClick={() => void handleIssue()}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-ink px-4 text-xs font-semibold text-white transition-colors hover:bg-brand-700 disabled:opacity-60"
          >
            {issuing ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : status.hasActiveCode ? (
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {status.hasActiveCode ? '引き継ぎコードを再発行する' : '引き継ぎコードを発行する'}
          </button>
        </div>
      ) : (
        <form onSubmit={(e) => void handleRestore(e)} className="mt-4 space-y-3">
          {status.sessionCount > 0 ? (
            <p className="rounded-lg bg-hint-50 px-3 py-2 text-[11px] leading-relaxed text-hint-700">
              この端末には現在 {status.sessionCount}{' '}
              件の記録があります。引き継ぐと、この端末の表示がコード側の学習ノートに切り替わります。
            </p>
          ) : null}
          <div>
            <label htmlFor="sync-code-input" className="text-xs font-semibold text-ink">
              引き継ぎコードを入力
            </label>
            <input
              id="sync-code-input"
              type="text"
              autoComplete="off"
              spellCheck={false}
              value={restoreInput}
              onChange={(e) => setRestoreInput(e.target.value)}
              placeholder="WHLY-XXXX-XXXX-XXXX-XXXX"
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-border-strong bg-canvas px-3.5 font-mono text-sm uppercase tracking-wider text-ink placeholder:font-sans placeholder:tracking-normal placeholder:text-ink-muted focus:border-ink focus:bg-surface focus:outline-none focus:ring-1 focus:ring-ink"
            />
          </div>
          <button
            type="submit"
            disabled={restoring || restoreInput.trim().length < 8}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-ink px-5 text-xs font-semibold text-white transition-colors hover:bg-brand-700 disabled:opacity-50"
          >
            {restoring ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            この端末にひきつぐ
          </button>
        </form>
      )}

      {message ? (
        <output
          aria-live="polite"
          className={`mt-3 block rounded-lg px-3 py-2 text-xs font-medium ${
            message.kind === 'error'
              ? 'bg-vermilion-50 text-vermilion-700'
              : 'bg-insight-50 text-insight-700'
          }`}
        >
          {message.text}
        </output>
      ) : null}

      <p className="mt-4 border-t border-border-subtle pt-3 text-[11px] text-ink-muted">
        ※ サーバーにはコードのハッシュ値のみ保存します（生コードは保存しません）。Google /
        パスキー連携も今後拡張できる設計です。
      </p>
    </section>
  );
}
