import { ParentShareManager } from '@/features/summary/components/ParentShareManager';
import { SummaryPageClient } from '@/features/summary/components/SummaryPageClient';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: '保護者向けふりかえりサマリー｜ワイリー（Whyly）',
  description: 'お子さまの学習のあゆみと声かけヒントを温かく見守る保護者向け画面。',
  robots: { index: false, follow: false },
};

export default function SummaryPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2.5">
        <Link
          href="/history"
          className="inline-flex min-h-[32px] items-center gap-1 text-xs font-medium text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          マイふりかえりへ
        </Link>
        <div>
          <h1 className="font-editorial text-[26px] font-bold tracking-tight text-ink">
            保護者向け：今週のふりかえりサマリー
          </h1>
          <p className="mt-1 text-[13px] leading-relaxed text-ink-secondary">
            お子さまの回答文を監視せず、「取り組んだあゆみ」と「おうちでの声かけヒント」だけを温かく見守る画面です。
          </p>
        </div>
      </div>
      <SummaryPageClient />
      <ParentShareManager />
      <p className="text-center text-xs text-ink-muted">
        <Link
          href="/history#sync"
          className="font-semibold text-brand-700 underline underline-offset-4"
        >
          別端末でも記録を引き継ぎたいときは「端末間ひきつぎ」へ
        </Link>
      </p>
    </div>
  );
}
