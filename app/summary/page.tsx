import { SummaryPageClient } from '@/features/summary/components/SummaryPageClient';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default function SummaryPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Link
          href="/history"
          className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2 text-xs font-semibold text-ink-secondary hover:bg-surface-muted hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          マイふりかえりへ
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink">
            保護者向け：今週のふりかえりサマリー
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            お子さまの回答文を監視せず、「取り組んだあゆみ」と「おうちでの声かけヒント」だけを温かく見守る画面です。
          </p>
        </div>
      </div>
      <SummaryPageClient />
    </div>
  );
}
