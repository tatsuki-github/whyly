'use client';

import type { SubscriptionSummaryDto } from '@/features/billing/domain/plans';
import { ArrowRight, CheckCircle2, KeyRound, Loader2, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';

type CheckState = 'checking' | 'active' | 'pending';

export function CheckoutSuccessClient() {
  const [state, setState] = useState<CheckState>('checking');

  const pollStatus = useCallback(async () => {
    setState('checking');
    for (let attempt = 0; attempt < 6; attempt += 1) {
      try {
        const res = await fetch('/api/stripe/subscription', { cache: 'no-store' });
        if (res.ok) {
          const json = (await res.json()) as SubscriptionSummaryDto;
          if (json.planTier === 'plus') {
            setState('active');
            return;
          }
        }
      } catch {
        // Retry briefly on transient network error
      }
      if (attempt < 5) {
        await new Promise((r) => window.setTimeout(r, 1200));
      }
    }
    setState('pending');
  }, []);

  useEffect(() => {
    void pollStatus();
  }, [pollStatus]);

  return (
    <div className="mx-auto max-w-lg space-y-6 rounded-xl border border-border-subtle bg-surface p-6 text-center shadow-[var(--shadow-card)]">
      {state === 'checking' ? (
        <div className="space-y-3 py-4" aria-live="polite">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-brand-600" aria-hidden="true" />
          <h1 className="font-editorial text-xl font-bold text-ink">
            お申し込み内容を確認しています…
          </h1>
          <p className="text-xs leading-relaxed text-ink-secondary">
            決済の反映に数秒かかる場合があります。このまま少しお待ちください。
          </p>
        </div>
      ) : state === 'active' ? (
        <div className="space-y-3 py-2" aria-live="polite">
          <CheckCircle2 className="mx-auto h-10 w-10 text-insight-600" aria-hidden="true" />
          <h1 className="font-editorial text-2xl font-bold text-ink">Whyly Plus へようこそ！</h1>
          <p className="text-xs leading-relaxed text-ink-secondary">
            月額プランが有効になりました。A4
            弱点克服プリント・5問類題ミニテスト・先回り弱点アラート・ふりかえり期間拡張（30日 /
            90日）・AI解説の回数上限拡大をすぐにお使いいただけます。
          </p>
        </div>
      ) : (
        <div className="space-y-3 py-2" aria-live="polite">
          <RefreshCw className="mx-auto h-9 w-9 text-brand-600" aria-hidden="true" />
          <h1 className="font-editorial text-xl font-bold text-ink">
            決済を受け付けました（反映待ち）
          </h1>
          <p className="text-xs leading-relaxed text-ink-secondary">
            Stripe からの確認通知が届き次第、自動で Whyly Plus
            が有効になります。数十秒おいて再確認いただくか、変わらない場合は{' '}
            <Link href="/contact" className="font-semibold text-brand-700 underline">
              お問い合わせ
            </Link>
            へご連絡ください。
          </p>
          <button
            type="button"
            onClick={() => void pollStatus()}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-border-strong bg-canvas px-4 text-xs font-semibold text-ink hover:bg-surface-muted"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            状態をもう一度確認する
          </button>
        </div>
      )}

      {/* Critical reminder: keep 80-bit sync code for device switching */}
      <div className="rounded-lg border border-brand-200 bg-brand-50/60 p-4 text-left text-xs">
        <div className="flex items-start gap-2">
          <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-bold text-ink">大切なお知らせ：引き継ぎコードを控えておこう</p>
            <p className="leading-relaxed text-ink-secondary">
              ワイリーは個人情報を保存しない設計のため、端末変更やブラウザ履歴の削除に備えて{' '}
              <Link href="/history#sync" className="font-semibold text-brand-700 underline">
                引き継ぎコード（WHLY-…）
              </Link>{' '}
              を発行し、保護者の方のメモ等に控えておくと安心です。
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Link
          href="/practice/print"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-ink px-5 text-xs font-semibold text-white hover:bg-brand-700"
        >
          A4弱点プリントを作る
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        <Link
          href="/practice/mock-test"
          className="inline-flex min-h-[44px] items-center rounded-lg border border-border-strong bg-surface px-4 text-xs font-semibold text-ink hover:bg-surface-muted"
        >
          5問ミニテスト
        </Link>
        <Link
          href="/summary"
          className="inline-flex min-h-[44px] items-center rounded-lg border border-border-strong bg-surface px-4 text-xs font-semibold text-ink hover:bg-surface-muted"
        >
          保護者サマリー
        </Link>
        <Link
          href="/history#sync"
          className="inline-flex min-h-[44px] items-center rounded-lg border border-border-strong bg-surface px-4 text-xs font-semibold text-ink hover:bg-surface-muted"
        >
          引き継ぎコードを発行する
        </Link>
      </div>
    </div>
  );
}
