import { HistoryPageClient } from '@/features/history/components/HistoryPageClient';

export const dynamic = 'force-dynamic';

export default function HistoryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-ink">マイふりかえり</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          解いた問題の『なぜ』ノートと、よくさかのぼった土台単元をいつでも見返せるよ。
        </p>
      </div>
      <HistoryPageClient />
    </div>
  );
}
