'use client';

import { Check, Copy, Link2, Loader2, ShieldAlert, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';

interface ActiveShareLink {
  readonly id: string;
  readonly expiresAt: string;
  readonly viewCount: number;
  readonly createdAt: string;
}

function formatDateShort(iso: string): string {
  const d = new Date(iso);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

export function ParentShareManager() {
  const [ttlDays, setTtlDays] = useState<7 | 30>(30);
  const [links, setLinks] = useState<readonly ActiveShareLink[]>([]);
  const [createdUrl, setCreatedUrl] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [revokingId, setRevokingId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/summary/share-links', { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) return;
        const data = (await res.json()) as { links?: ActiveShareLink[] };
        if (data.links) setLinks(data.links);
      })
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  async function handleCreate(): Promise<void> {
    if (creating) return;
    setCreating(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/summary/share-links', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ttlDays }),
      });
      const data = (await res.json()) as ActiveShareLink & { shareUrl?: string; detail?: string };
      if (!res.ok || !data.shareUrl) {
        setErrorMsg(data.detail ?? '共有リンクを発行できませんでした。');
        return;
      }
      setCreatedUrl(data.shareUrl);
      setLinks((prev) => [
        {
          id: data.id,
          expiresAt: data.expiresAt,
          viewCount: data.viewCount,
          createdAt: data.createdAt,
        },
        ...prev,
      ]);
    } catch {
      setErrorMsg('通信に失敗しました。少しおいて試してね。');
    } finally {
      setCreating(false);
    }
  }

  async function handleRevoke(id: string): Promise<void> {
    if (revokingId) return;
    setRevokingId(id);
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/summary/share-links/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        setErrorMsg('無効化できませんでした。');
        return;
      }
      setLinks((prev) => prev.filter((item) => item.id !== id));
      setCreatedUrl(null);
    } catch {
      setErrorMsg('通信に失敗しました。');
    } finally {
      setRevokingId(null);
    }
  }

  async function handleCopy(): Promise<void> {
    if (!createdUrl || typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(createdUrl);
      setCopied(true);
    } catch {
      setErrorMsg('コピーできませんでした。長押しでコピーしてね。');
    }
  }

  const lineIntent = createdUrl
    ? `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(createdUrl)}&text=${encodeURIComponent('今週のワイリー（Whyly）のふりかえりサマリーだよ。問題文や回答文は見えず、回数と土台単元だけ見られます。')}`
    : null;

  return (
    <section
      aria-label="保護者のスマホへ送る専用リンク"
      className="space-y-4 rounded-xl border border-border-subtle border-t-2 border-t-insight-600 bg-surface p-5 shadow-[var(--shadow-card)]"
    >
      <div>
        <div className="flex items-center gap-2 text-insight-700">
          <Link2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <h2 className="font-editorial text-[17px] font-bold text-ink">
            保護者のスマホへ送る共有リンク
          </h2>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
          別端末にいるおうちの方へ、期限付き・読み取り専用のサマリーURLを送れます（問題文・途中式・回答文は一切含まれません）。
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <fieldset className="inline-flex rounded-lg bg-surface-muted p-1">
          <legend className="sr-only">有効期限</legend>
          {([7, 30] as const).map((days) => (
            <button
              key={days}
              type="button"
              aria-pressed={ttlDays === days}
              onClick={() => setTtlDays(days)}
              className={`min-h-[34px] rounded-md px-3 text-xs font-semibold transition-colors ${
                ttlDays === days
                  ? 'bg-surface text-ink shadow-[var(--shadow-card)]'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              {days}日間
            </button>
          ))}
        </fieldset>

        <button
          type="button"
          disabled={creating}
          onClick={() => void handleCreate()}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-ink px-4 text-xs font-semibold text-white transition-colors hover:bg-brand-700 disabled:opacity-60"
        >
          {creating ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          共有リンクを発行
        </button>
      </div>

      {createdUrl ? (
        <div className="space-y-2.5 rounded-lg border border-insight-600/35 bg-insight-50/70 p-3.5">
          <p className="text-[11px] font-semibold text-insight-700">
            発行した共有リンク（この画面を閉じると再表示できません）
          </p>
          <p className="break-all rounded border border-border-subtle bg-surface px-3 py-2 font-mono text-xs text-ink">
            {createdUrl}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-border-strong bg-surface px-3 text-xs font-semibold text-ink hover:bg-surface-muted"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-insight-700" aria-hidden="true" />
                  コピー済
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  リンクをコピー
                </>
              )}
            </button>
            {lineIntent ? (
              <a
                href={lineIntent}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center rounded-lg border border-insight-600 bg-surface px-3 text-xs font-semibold text-insight-700 hover:bg-insight-50"
              >
                LINEで家族に送る
              </a>
            ) : null}
          </div>
          <p className="flex items-start gap-1.5 text-[11px] text-ink-secondary">
            <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-hint-700" aria-hidden="true" />
            <span>
              URL を知っている方は有効期限まで閲覧できます。公開 SNS
              には貼らず、ご家族へ直接送ってください。
            </span>
          </p>
        </div>
      ) : null}

      {errorMsg ? (
        <p role="alert" className="rounded-lg bg-vermilion-50 px-3 py-2 text-xs text-vermilion-700">
          {errorMsg}
        </p>
      ) : null}

      {links.length > 0 ? (
        <div className="space-y-2 border-t border-border-subtle pt-3">
          <p className="text-[11px] font-semibold text-ink-muted">
            有効な共有リンク（{links.length}件）
          </p>
          <ul className="divide-y divide-border-subtle rounded-lg border border-border-subtle bg-canvas/50">
            {links.map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 text-xs"
              >
                <div className="text-ink-secondary">
                  <span className="font-semibold text-ink">
                    期限：{formatDateShort(item.expiresAt)}まで
                  </span>
                  <span className="ml-2 text-[11px] text-ink-muted">
                    （発行 {formatDateShort(item.createdAt)}・閲覧 {item.viewCount}回）
                  </span>
                </div>
                <button
                  type="button"
                  disabled={revokingId === item.id}
                  onClick={() => void handleRevoke(item.id)}
                  className="inline-flex min-h-[32px] items-center gap-1 rounded px-2 text-[11px] font-semibold text-vermilion-700 hover:bg-vermilion-50 disabled:opacity-50"
                >
                  <Trash2 className="h-3 w-3" aria-hidden="true" />
                  無効化する
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
