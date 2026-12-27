import { PrintWorksheetClient } from '@/features/plus/components/PrintWorksheetClient';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: '弱点克服プリント（A4）｜ワイリー（Whyly）',
  description: 'テスト範囲と要復習の単元から自動で類題プリントと別紙解説を作成します。',
  robots: { index: false, follow: false },
};

function readSingleParam(val: string | string[] | undefined): string {
  if (typeof val === 'string') return val.trim();
  if (Array.isArray(val) && typeof val[0] === 'string') return val[0].trim();
  return '';
}

export default async function PrintWorksheetPage({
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
      <div className="no-print space-y-1.5">
        <Link
          href="/practice"
          className="inline-flex min-h-[28px] items-center gap-1 text-xs font-medium text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          学習ライブラリへ
        </Link>
        <h1 className="font-editorial text-[24px] font-bold tracking-tight text-ink">
          A4 弱点克服プリント
        </h1>
        <p className="text-[13px] leading-relaxed text-ink-secondary">
          テスト範囲と要復習の単元から、最大10問の問題シートと別紙解説をまとめて印刷できます。
        </p>
      </div>

      <PrintWorksheetClient
        initialSubject={initialSubject}
        initialGrade={initialGrade}
        initialUnits={initialUnits}
      />
    </div>
  );
}
