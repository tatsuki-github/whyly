import { env } from 'cloudflare:workers';
import { HomeDemoShowcase } from '@/features/curriculum/components/HomeDemoShowcase';
import { countUniqueUnits } from '@/features/curriculum/domain/practice-filter';
import { listActiveSampleProblems } from '@/features/curriculum/repositories/unit-repository';
import { createDb } from '@/shared/db/client';
import { ArrowRight, BookOpen, Layers, PlusCircle, ShieldCheck, Sparkles } from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

const FEATURES = [
  {
    icon: Layers,
    title: '答えを隠した段階カード',
    body: 'ズレ診断→着眼点→なぜ？（3スタイル）→次の一手ヒントで自力発見。',
  },
  {
    icon: BookOpen,
    title: '過去単元のさかのぼり',
    body: '学習指導要領のつながりをもとに、土台になった小中単元を30秒おさらい。',
  },
  {
    icon: ShieldCheck,
    title: '登録不要・画像非保存',
    body: 'ログインなしで1分体験。氏名やノート写真は保存しない安心設計。',
  },
] as const;

export default async function HomePage() {
  const db = createDb(env.DB);
  const allSamples = await listActiveSampleProblems(db);
  const unitCount = countUniqueUnits(allSamples);

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-50 via-surface to-empathy-50 p-6 shadow-xs sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-bold text-brand-700 shadow-xs ring-1 ring-brand-100">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          中学5教科の「なぜ？」を腹落ちさせるAI
        </span>

        <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-ink sm:text-3xl">
          答えを写さない。
          <br />
          <span className="text-brand-700">「あ、そういうことか！」</span>まで一緒に。
        </h1>

        <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
          ワイリー（Whyly）は、いきなり答えを教えるチャットではありません。
          <strong>思考のズレ診断・3スタイル図解・さかのぼり原因・ミニ先生チェック</strong>
          の専用カードで、自分の言葉で説明できる理解をつくります。
        </p>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <a
            href="#demo-samples"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-brand-600 px-6 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            ログイン不要で1分デモを試す
          </a>
          <Link
            href="/ask"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-border-subtle bg-surface px-6 text-sm font-bold text-ink transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <PlusCircle className="h-4 w-4" aria-hidden="true" />
            自分の問題を質問する
          </Link>
        </div>
      </section>

      {/* Value props */}
      <section aria-label="ワイリーの特徴" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, body }) => (
          <div
            key={title}
            className="flex h-full flex-col rounded-2xl border border-border-subtle bg-surface p-4 shadow-xs"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-3 text-sm font-bold text-ink">{title}</h2>
            <p className="mt-1 text-xs leading-relaxed text-ink-secondary">{body}</p>
          </div>
        ))}
      </section>

      {/* 1-minute sample demo */}
      <section id="demo-samples" className="scroll-mt-20 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold text-ink sm:text-xl">
              1分で体験！5教科サンプル問題
            </h2>
            <p className="mt-0.5 text-xs text-ink-secondary">
              教科を選んで、数直線・天秤・グラフ・比較表・年表の『なぜ』カードをワンタップで試せるよ。
            </p>
          </div>
        </div>
        <HomeDemoShowcase samples={allSamples} />
        <div className="flex flex-col items-center justify-between gap-2 rounded-2xl border border-brand-100 bg-brand-50/50 px-4 py-3 sm:flex-row">
          <p className="text-xs font-medium text-ink-secondary">
            中学3年間・5教科の全{unitCount}単元・{allSamples.length}
            問を収録したライブラリから自由に選んで学べるよ。
          </p>
          <Link
            href="/practice"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1 whitespace-nowrap rounded-xl border border-brand-200 bg-surface px-4 text-xs font-bold text-brand-700 transition-colors hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            {unitCount}単元・全{allSamples.length}問ライブラリを開く
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
