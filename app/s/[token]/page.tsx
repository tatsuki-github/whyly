import { env } from 'cloudflare:workers';
import { WeeklySummaryView } from '@/features/summary/components/WeeklySummaryView';
import { getWeeklySummary } from '@/features/summary/repositories/summary-repository';
import {
  hashParentShareToken,
  isShareLinkActive,
  isValidParentShareToken,
} from '@/shared/auth/sync-and-share';
import { createDb } from '@/shared/db/client';
import { parentShareLinks } from '@/shared/db/schema';
import { eq, sql } from 'drizzle-orm';
import { ShieldCheck } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: '今週のふりかえりサマリー（保護者向け）｜ワイリー（Whyly）',
  description: 'お子さまの回答文を監視せず、今週のあゆみと声かけヒントだけを届ける期限付きリンク。',
  robots: { index: false, follow: false },
};

function formatExpiry(iso: string): string {
  const d = new Date(iso);
  return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`;
}

export default async function SharedParentSummaryPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  if (!isValidParentShareToken(token)) notFound();

  const db = createDb(env.DB);
  const tokenHash = await hashParentShareToken(token);
  const link = await db
    .select({
      id: parentShareLinks.id,
      learnerId: parentShareLinks.learnerId,
      expiresAt: parentShareLinks.expiresAt,
      revokedAt: parentShareLinks.revokedAt,
    })
    .from(parentShareLinks)
    .where(eq(parentShareLinks.tokenHash, tokenHash))
    .get();

  if (!link || !isShareLinkActive(link)) notFound();

  // Increment view count and fetch strictly aggregated metrics (no raw problem/answer text).
  const [, summary] = await Promise.all([
    db
      .update(parentShareLinks)
      .set({ viewCount: sql`${parentShareLinks.viewCount} + 1` })
      .where(eq(parentShareLinks.id, link.id)),
    getWeeklySummary(env.DB, link.learnerId),
  ]);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded bg-insight-50 px-2.5 py-1 text-[11px] font-semibold text-insight-700">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          期限付き見守りリンク（有効期限：{formatExpiry(link.expiresAt)}まで）
        </span>
        <h1 className="font-editorial text-[26px] font-bold tracking-tight text-ink">
          今週のふりかえりサマリー
        </h1>
        <p className="text-[13px] leading-relaxed text-ink-secondary">
          お子さまのスマホから共有された、読み取り専用のサマリーです。問題文や回答文そのものは表示されません。
        </p>
      </div>

      <WeeklySummaryView summary={summary} isSharedView />

      <div className="border-t border-border-subtle pt-4 text-center text-xs text-ink-muted">
        <Link href="/" className="font-semibold text-brand-700 underline underline-offset-4">
          ワイリー（Whyly）を自分の端末でも試す
        </Link>
      </div>
    </div>
  );
}
