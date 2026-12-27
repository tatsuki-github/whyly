import { MockTestClient } from '@/features/plus/components/MockTestClient';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: '類題ミニテスト（5問）｜ワイリー（Whyly）',
  description: 'テスト前の仕上げに使える、類題5問のミニテストと弱点単元の自動処方。',
  robots: { index: false, follow: false },
};

function readSingleParam(val: string | string[] | undefined): string {
  if (typeof val === 'string') return val.trim();
  if (Array.isArray(val) && typeof val[0] === 'string') return val[0].trim();
  return '';
}

export default async function MockTestPage({
  searchParams,
}: {
  searchParams?:
    | Promise<Record<string, string | string[] | undefined>>
    | Record<string, string | string[] | undefined>;
}) {
  const sp = await Promise.resolve(searchParams ?? {});
  const initialSubject = readSingleParam(sp.subject) || 'all';
  const initialGrade = readSingleParam(sp.grade);
  const initialUnits = readSingleParam(sp.units);

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <Link
          href="/practice"
          className="inline-flex min-h-[28px] items-center gap-1 text-xs font-medium text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          学習ライブラリへ
        </Link>
        <h1 className="font-editorial text-[24px] font-bold tracking-tight text-ink">
          類題ミニテスト（5問）
        </h1>
        <p className="text-[13px] leading-relaxed text-ink-secondary">
          答えを伏せたまま本番形式で解き、解きおわったら自己チェックと「30秒おさらい」で仕上げられます。
        </p>
      </div>

      <MockTestClient
        initialSubject={initialSubject}
        initialGrade={initialGrade}
        initialUnits={initialUnits}
      />
    </div>
  );
}
