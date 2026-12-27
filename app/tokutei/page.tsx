import { LEGAL_META, TOKUSHOHO_ITEMS } from '@/features/legal/data/legal-info';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '特定商取引法に基づく表記｜ワイリー（Whyly）',
  description: 'ワイリー（Whyly）の特定商取引法に基づく表記。',
};

export default function TokuteiPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2.5">
        <Link
          href="/pricing"
          className="inline-flex min-h-[32px] items-center gap-1 text-xs font-medium text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          料金プランへ戻る
        </Link>
        <div>
          <h1 className="font-editorial text-[26px] font-bold tracking-tight text-ink">
            特定商取引法に基づく表記
          </h1>
          <p className="mt-1 text-xs text-ink-muted">{LEGAL_META.serviceName}</p>
        </div>
      </div>

      <dl className="divide-y divide-border-subtle overflow-hidden rounded-xl border border-border-subtle bg-surface">
        {TOKUSHOHO_ITEMS.map(({ label, value }) => (
          <div
            key={label}
            className="grid grid-cols-1 gap-1.5 px-4 py-3.5 text-sm sm:grid-cols-[12rem_1fr] sm:gap-4"
          >
            <dt className="shrink-0 font-semibold text-ink-secondary">{label}</dt>
            <dd className="leading-relaxed text-ink">{value}</dd>
          </div>
        ))}
      </dl>

      <p className="text-xs leading-relaxed text-ink-muted">
        ※ 所在地・電話番号の開示をご希望の方は、
        <Link href="/contact" className="font-semibold text-brand-700 underline underline-offset-2">
          お問い合わせ窓口
        </Link>
        （{LEGAL_META.supportEmail}）よりご連絡ください。遅滞なくメールにて開示いたします。
      </p>
    </div>
  );
}
