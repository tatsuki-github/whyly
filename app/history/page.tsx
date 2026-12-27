import { DeviceSyncCard } from '@/features/history/components/DeviceSyncCard';
import { HistoryPageClient } from '@/features/history/components/HistoryPageClient';
import { ArrowRight, HeartHandshake } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'マイふりかえり｜ワイリー（Whyly）',
  description: '解いた問題の学習履歴と土台単元 TOP3、端末間引き継ぎコードの管理画面。',
  robots: { index: false, follow: false },
};

export default function HistoryPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-editorial text-[26px] font-bold tracking-tight text-ink">
            マイふりかえり
          </h1>
          <p className="mt-1 text-[13px] text-ink-secondary">
            解いた問題の『なぜ』ノートと、よくさかのぼった土台単元をいつでも見返せます。
          </p>
        </div>
        <Link
          href="/summary"
          className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-border-strong bg-surface px-4 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-surface-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
        >
          <HeartHandshake className="h-3.5 w-3.5 shrink-0 text-insight-700" aria-hidden="true" />
          保護者向け：今週のサマリー
          <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </Link>
      </div>
      <HistoryPageClient />
      <DeviceSyncCard />
    </div>
  );
}
