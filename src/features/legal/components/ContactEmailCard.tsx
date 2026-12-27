'use client';

import { Check, Copy, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';

export function ContactEmailCard({ email, hours }: { email: string; hours: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  async function handleCopy(): Promise<void> {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Ignore clipboard permission errors on restricted contexts
    }
  }

  return (
    <div className="space-y-4 rounded-xl border border-border-subtle bg-surface p-5">
      <div className="flex items-center gap-2 text-brand-700">
        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
        <h2 className="font-editorial text-[16px] font-bold text-ink">メールでのお問い合わせ</h2>
      </div>
      <p className="break-all rounded-lg border border-border-subtle bg-canvas px-4 py-3 font-mono text-sm font-semibold text-ink">
        {email}
      </p>
      <div className="flex flex-wrap gap-2.5">
        <a
          href={`mailto:${email}?subject=${encodeURIComponent('【ワイリー（Whyly）】お問い合わせ')}`}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-ink px-5 text-xs font-semibold text-white transition-colors hover:bg-brand-700"
        >
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          メールアプリを開く
        </a>
        <button
          type="button"
          onClick={() => void handleCopy()}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-4 text-xs font-semibold text-ink hover:bg-surface-muted"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-insight-700" aria-hidden="true" />
              コピーしました
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              アドレスをコピー
            </>
          )}
        </button>
      </div>
      <p className="text-xs leading-relaxed text-ink-muted">受付時間：{hours}</p>
    </div>
  );
}
