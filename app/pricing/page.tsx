import { PricingView } from '@/features/billing/components/PricingView';
import { isStripeBillingConfigured } from '@/shared/config/runtime-env';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: '料金プラン｜ワイリー（Whyly）',
  description:
    '無料プラン（中学5教科495問＋類題495問）と保護者向け月額プラン Whyly Plus（税込 ¥480/月・いつでも解約可）の比較・お申し込み確認・よくある質問。',
};

export default function PricingPage() {
  const configured = isStripeBillingConfigured();

  return (
    <div className="space-y-6">
      <div className="space-y-2.5">
        <Link
          href="/"
          className="inline-flex min-h-[32px] items-center gap-1 text-xs font-medium text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          ホームへ戻る
        </Link>
        <div>
          <h1 className="font-editorial text-[26px] font-bold tracking-tight text-ink">
            料金プラン
          </h1>
          <p className="mt-1 text-[13px] leading-relaxed text-ink-secondary">
            まずはログイン不要・無料のまま中学5教科
            495問と類題495問をお試しいただけます。毎日の自由質問やふりかえり期間を広げたい保護者の方へ、Whyly
            Plus をご用意しています。
          </p>
        </div>
      </div>

      <PricingView initialConfigured={configured} />
    </div>
  );
}
