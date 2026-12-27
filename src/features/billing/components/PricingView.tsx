'use client';

import {
  FREE_PLAN,
  type SubscriptionSummaryDto,
  WHYLY_PLUS_PLAN,
  formatJpy,
} from '@/features/billing/domain/plans';
import { BILLING_FAQ_ITEMS, FINAL_CONFIRMATION_ITEMS } from '@/features/legal/data/legal-info';
import { trackUiEvent } from '@/shared/telemetry/client';
import { CheckCircle2, ExternalLink, Loader2, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type LoadState =
  | { readonly status: 'loading' }
  | { readonly status: 'ready'; readonly data: SubscriptionSummaryDto };

function formatDateJa(iso: string): string {
  const d = new Date(iso);
  if (!Number.isFinite(d.getTime())) return iso;
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}

export function PricingView({ initialConfigured }: { initialConfigured: boolean }) {
  const [loadState, setLoadState] = useState<LoadState>({
    status: 'ready',
    data: {
      configured: initialConfigured,
      planTier: 'free',
      status: 'none',
      currentPeriodEnd: null,
      cancelAtPeriodEnd: false,
    },
  });
  const [submitting, setSubmitting] = useState<'checkout' | 'portal' | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/stripe/subscription', { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) return;
        const json = (await res.json()) as SubscriptionSummaryDto;
        setLoadState({ status: 'ready', data: json });
      })
      .catch(() => undefined);
  }, []);

  const sub = loadState.status === 'ready' ? loadState.data : null;
  const isConfigured = sub?.configured ?? initialConfigured;
  const isPlus = sub?.planTier === 'plus';

  async function handleCheckout(): Promise<void> {
    if (submitting || !isConfigured) return;
    trackUiEvent('pricing_checkout_click');
    setSubmitting('checkout');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ returnPath: '/pricing' }),
      });
      const json = (await res.json()) as { url?: string; detail?: string };
      if (!res.ok || !json.url) {
        setErrorMsg(json.detail ?? '決済画面を開けませんでした。少しおいてお試しください。');
        return;
      }
      window.location.href = json.url;
    } catch {
      setErrorMsg('通信に失敗しました。少し時間をおいてお試しください。');
    } finally {
      setSubmitting(null);
    }
  }

  async function handlePortal(): Promise<void> {
    if (submitting || !isConfigured) return;
    trackUiEvent('pricing_portal_click');
    setSubmitting('portal');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/stripe/portal', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ returnPath: '/pricing' }),
      });
      const json = (await res.json()) as { url?: string; detail?: string };
      if (!res.ok || !json.url) {
        setErrorMsg(json.detail ?? '契約管理画面を開けませんでした。');
        return;
      }
      window.location.href = json.url;
    } catch {
      setErrorMsg('通信に失敗しました。少し時間をおいてお試しください。');
    } finally {
      setSubmitting(null);
    }
  }

  return (
    <div className="space-y-10">
      {/* Status banner for active subscribers */}
      {isPlus ? (
        <section className="rounded-xl border border-insight-600/40 bg-insight-50/70 p-4 text-xs text-ink-secondary">
          <p className="font-bold text-insight-700">現在「Whyly Plus」をご利用中です</p>
          <p className="mt-1 leading-relaxed">
            {sub?.currentPeriodEnd
              ? sub.cancelAtPeriodEnd
                ? `解約予約済みです。${formatDateJa(sub.currentPeriodEnd)} まで引き続きご利用いただけます。`
                : `次回更新予定日：${formatDateJa(sub.currentPeriodEnd)}`
              : 'いつでも下のボタンから支払い方法の変更・解約手続きができます。'}
          </p>
        </section>
      ) : null}

      {/* Plan comparison grid */}
      <section aria-label="プラン比較" className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Free Plan */}
        <article className="flex h-full flex-col rounded-xl border border-border-subtle bg-surface p-6">
          <p className="text-xs font-semibold tracking-wide text-ink-muted">{FREE_PLAN.tagline}</p>
          <h2 className="font-editorial mt-1 text-xl font-bold text-ink">{FREE_PLAN.name}</h2>
          <p className="mt-3 flex items-baseline gap-1.5">
            <span className="font-editorial text-3xl font-bold tabular-nums text-ink">
              {formatJpy(FREE_PLAN.priceJpy)}
            </span>
            <span className="text-xs text-ink-muted">{FREE_PLAN.intervalLabel}</span>
          </p>
          <ul className="mt-5 flex-1 space-y-2.5 border-t border-border-subtle pt-4 text-xs leading-relaxed text-ink-secondary">
            {FREE_PLAN.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-insight-600"
                  aria-hidden="true"
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/practice"
            className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-border-strong bg-canvas px-4 text-xs font-semibold text-ink transition-colors hover:bg-surface-muted"
          >
            無料でライブラリを試す
          </Link>
        </article>

        {/* Whyly Plus Plan */}
        <article className="flex h-full flex-col rounded-xl border-2 border-ink bg-surface p-6 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold tracking-wide text-brand-700">保護者向けおすすめ</p>
            <span className="rounded bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-700">
              {isConfigured ? 'いつでも解約可' : '準備中'}
            </span>
          </div>
          <h2 className="font-editorial mt-1 text-xl font-bold text-ink">{WHYLY_PLUS_PLAN.name}</h2>
          <p className="mt-3 flex items-baseline gap-1.5">
            <span className="font-editorial text-3xl font-bold tabular-nums text-ink">
              {formatJpy(WHYLY_PLUS_PLAN.priceJpy)}
            </span>
            <span className="text-xs text-ink-muted">{WHYLY_PLUS_PLAN.intervalLabel}</span>
          </p>
          <p className="mt-1 text-[11px] text-ink-muted">{WHYLY_PLUS_PLAN.tagline}</p>
          <ul className="mt-4 flex-1 space-y-2.5 border-t border-border-subtle pt-4 text-xs leading-relaxed text-ink-secondary">
            {WHYLY_PLUS_PLAN.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                  aria-hidden="true"
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 space-y-2">
            {isPlus ? (
              <button
                type="button"
                disabled={submitting !== null || !isConfigured}
                onClick={() => void handlePortal()}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-lg bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 disabled:opacity-60"
              >
                {submitting === 'portal' ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                )}
                プランを管理・解約する
              </button>
            ) : (
              <button
                type="button"
                disabled={submitting !== null || !isConfigured}
                onClick={() => void handleCheckout()}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-lg bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting === 'checkout' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    決済画面へ移動中…
                  </>
                ) : isConfigured ? (
                  <>月額 {formatJpy(WHYLY_PLUS_PLAN.priceJpy)} で申し込む（自動更新）</>
                ) : (
                  '決済機能は現在準備中です'
                )}
              </button>
            )}
            {!isPlus && isConfigured ? (
              <p className="text-center text-[11px] leading-relaxed text-ink-muted">
                次の Stripe 画面で最終確認・規約同意チェック後にお手続きが完了します。
              </p>
            ) : null}
            {!isConfigured ? (
              <p className="text-center text-[11px] leading-relaxed text-ink-muted">
                決済審査・設定完了まで無料プランをご利用いただけます。
              </p>
            ) : null}
          </div>
        </article>
      </section>

      {errorMsg ? (
        <p
          role="alert"
          className="rounded-xl border border-amber-200 bg-hint-50 px-4 py-3 text-xs text-hint-700"
        >
          {errorMsg}
        </p>
      ) : null}

      {/* Statutory final confirmation summary (改正特商法 6項目) */}
      <section
        aria-label="お申し込み内容の最終確認事項"
        className="space-y-3 rounded-xl border border-border-subtle bg-surface p-5"
      >
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 shrink-0 text-insight-700" aria-hidden="true" />
          <h2 className="font-editorial text-[16px] font-bold text-ink">
            お申し込み内容の確認事項（定期購入・解約条件）
          </h2>
        </div>
        <dl className="divide-y divide-border-subtle text-xs">
          {FINAL_CONFIRMATION_ITEMS.map(({ label, value }) => (
            <div key={label} className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-[10rem_1fr]">
              <dt className="font-semibold text-ink-muted">{label}</dt>
              <dd className="leading-relaxed text-ink-secondary">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="text-[11px] leading-relaxed text-ink-muted">
          ※ お申し込み・お支払いは保護者（法定代理人）または保護者の同意を得た方に限られます。
          <Link href="/tokutei" className="ml-1 font-semibold underline underline-offset-2">
            特定商取引法に基づく表記
          </Link>
          ・
          <Link href="/terms" className="ml-1 font-semibold underline underline-offset-2">
            利用規約
          </Link>
          ・
          <Link href="/privacy" className="ml-1 font-semibold underline underline-offset-2">
            プライバシーポリシー
          </Link>
        </p>
      </section>

      {/* FAQ */}
      <section aria-label="よくある質問" className="space-y-3">
        <h2 className="font-editorial text-[18px] font-bold text-ink">よくある質問</h2>
        <dl className="space-y-2.5">
          {BILLING_FAQ_ITEMS.map(({ q, a }) => (
            <div key={q} className="rounded-xl border border-border-subtle bg-surface px-4 py-3.5">
              <dt className="text-sm font-bold text-ink">{q}</dt>
              <dd className="mt-1.5 text-xs leading-relaxed text-ink-secondary">{a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
