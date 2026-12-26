import { HistoryPageClient } from '@/features/history/components/HistoryPageClient';
import { ArrowRight, HeartHandshake } from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default function HistoryPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink">マイふりかえり</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            解いた問題の『なぜ』ノートと、よくさかのぼった土台単元をいつでも見返せるよ。
          </p>
        </div>
        <Link
          href="/summary"
          className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-emerald-200 bg-insight-50/70 px-4 text-xs font-bold text-insight-700 transition-colors hover:bg-insight-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-insight-600"
        >
          <HeartHandshake className="h-4 w-4 shrink-0" aria-hidden="true" />
          保護者向け：今週のサマリー
          <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </Link>
      </div>
      <HistoryPageClient />
    </div>
  );
}
