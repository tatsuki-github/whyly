import { ContactEmailCard } from '@/features/legal/components/ContactEmailCard';
import { LEGAL_META } from '@/features/legal/data/legal-info';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'お問い合わせ｜ワイリー（Whyly）',
  description: 'ワイリー（Whyly）へのお問い合わせ・ご意見・不具合報告・解約/開示請求窓口。',
};

export default function ContactPage() {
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
            お問い合わせ
          </h1>
          <p className="mt-1 text-[13px] leading-relaxed text-ink-secondary">
            ご利用方法のご質問、不具合のご報告、Whyly
            Plus（お支払い・解約・返金）や特定商取引法に基づく情報開示のご請求まで、下記メール窓口よりご連絡ください。
          </p>
        </div>
      </div>

      <ContactEmailCard email={LEGAL_META.supportEmail} hours={LEGAL_META.supportHours} />

      <section className="space-y-2.5 rounded-xl border border-border-subtle bg-surface p-5 text-xs leading-relaxed text-ink-secondary">
        <h2 className="font-editorial text-sm font-bold text-ink">お問い合わせ前によくある確認</h2>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            解約・お支払い方法の変更・領収書の発行は{' '}
            <Link href="/pricing" className="font-semibold text-brand-700 underline">
              料金プランページ（/pricing）
            </Link>{' '}
            の「プランを管理・解約する」から即時にお手続きいただけます。
          </li>
          <li>
            端末変更やブラウザ削除に備えた記録の移行は{' '}
            <Link href="/history#sync" className="font-semibold text-brand-700 underline">
              マイふりかえり（端末間ひきつぎ）
            </Link>{' '}
            から行えます。
          </li>
          <li>
            氏名・学校名・テスト答案の個人情報が写った写真などはメール本文にも添付しないようご協力ください。
          </li>
        </ul>
      </section>
    </div>
  );
}
