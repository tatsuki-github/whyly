import { env } from 'cloudflare:workers';
import { HomeDemoShowcase } from '@/features/curriculum/components/HomeDemoShowcase';
import { countUniqueUnits } from '@/features/curriculum/domain/practice-filter';
import { listActiveSampleProblems } from '@/features/curriculum/repositories/unit-repository';
import { createDb } from '@/shared/db/client';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Layers,
  Lock,
  MessageSquareHeart,
  PlusCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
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

  const stats = [
    { label: '対応教科', value: '5教科', note: '均等網羅' },
    { label: '収録単元', value: `${unitCount}単元`, note: '中1〜中3' },
    { label: '定番問題', value: `${allSamples.length}問`, note: '類題つき' },
    { label: 'はじめ方', value: '登録不要', note: '画像非保存' },
  ] as const;

  return (
    <div className="space-y-9">
      {/* Hero with interactive-feel miniature card preview */}
      <section className="relative overflow-hidden rounded-3xl border border-brand-200/70 bg-gradient-to-br from-brand-50 via-surface to-empathy-50/80 p-6 shadow-[var(--shadow-card)] sm:p-8">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1.22fr_0.78fr]">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-bold text-brand-700 shadow-xs ring-1 ring-brand-200/70">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              中学5教科の「なぜ？」を腹落ちさせるAI
            </span>

            <h1 className="mt-4 text-2xl font-extrabold leading-[1.3] tracking-tight text-ink sm:text-[31px]">
              答えを写さない。
              <br />
              <span className="inline-block text-brand-700">「あ、そういうことか！」</span>
              <span className="inline-block">まで一緒に。</span>
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              ワイリー（Whyly）は、いきなり答えを教えるチャットではありません。
              <strong>思考のズレ診断・3スタイル図解・さかのぼり原因・ミニ先生チェック</strong>
              の専用カードで、自分の言葉で説明できる理解をつくります。
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <a
                href="#demo-samples"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-brand-600 px-5 text-sm font-bold text-white shadow-sm transition-all hover:bg-brand-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                ログイン不要で1分デモ
              </a>
              <Link
                href="/ask"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-2xl border border-border-subtle bg-surface px-5 text-sm font-bold text-ink shadow-xs transition-colors hover:border-brand-200 hover:bg-brand-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                <PlusCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                自分の問題を質問する
              </Link>
            </div>
          </div>

          {/* Decorative preview showing how Whyly differs from generic chat */}
          <div
            aria-hidden="true"
            className="hidden space-y-2.5 rounded-2xl border border-brand-200/70 bg-surface/90 p-4 shadow-[var(--shadow-float)] md:block"
          >
            <div className="flex items-center justify-between text-[11px] font-bold">
              <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-brand-700">
                ワイリーのカード体験
              </span>
              <span className="tabular-nums text-ink-muted">1 / 5</span>
            </div>

            <div className="rounded-xl border border-border-subtle border-l-4 border-l-empathy-600 bg-surface p-3">
              <div className="flex items-center gap-1.5 text-xs font-bold text-empathy-700">
                <MessageSquareHeart className="h-3.5 w-3.5 shrink-0" />
                1. 思考のズレ診断
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-ink-secondary">
                「ひく記号」と「負の符号」をまとめて見ているところが惜しいポイント！
              </p>
            </div>

            <div className="rounded-xl border border-border-subtle border-l-4 border-l-brand-600 bg-brand-50/40 p-2.5">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-brand-700">
                <Compass className="h-3.5 w-3.5 shrink-0" />
                2. 着眼点 → 3. なぜ？（3スタイル）
              </div>
              <div className="mt-1.5 grid grid-cols-3 gap-1 text-center text-[10px] font-bold">
                <span className="rounded-md bg-surface py-1 text-brand-700 shadow-xs">
                  たとえ話
                </span>
                <span className="rounded-md bg-surface/60 py-1 text-ink-secondary">図解</span>
                <span className="rounded-md bg-surface/60 py-1 text-ink-secondary">教科書</span>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-dashed border-border-subtle bg-canvas px-3 py-2 text-[11px] font-medium text-ink-muted">
              <span className="flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5" />
                答えの道筋（自力で考えてから）
              </span>
              <span className="font-bold text-brand-600">秘密</span>
            </div>
          </div>
        </div>

        {/* Quantitative trust strip */}
        <dl className="mt-6 grid grid-cols-2 gap-2.5 border-t border-brand-200/60 pt-5 sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-surface/80 px-3.5 py-2.5 ring-1 ring-border-subtle/70"
            >
              <dt className="text-[11px] font-medium text-ink-muted">{stat.label}</dt>
              <dd className="mt-0.5 flex flex-wrap items-baseline gap-1.5">
                <span className="text-base font-extrabold tabular-nums text-ink sm:text-lg">
                  {stat.value}
                </span>
                <span className="text-[10px] font-semibold text-brand-700">{stat.note}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Value props */}
      <section aria-label="ワイリーの特徴" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, body }) => (
          <div
            key={title}
            className="flex h-full flex-col rounded-2xl border border-border-subtle bg-surface p-4 shadow-[var(--shadow-card)]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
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
            <h2 className="text-lg font-extrabold tracking-tight text-ink sm:text-xl">
              1分で体験！5教科サンプル問題
            </h2>
            <p className="mt-0.5 text-xs text-ink-secondary">
              教科を選んで、数直線・天秤・グラフ・比較表・年表の『なぜ』カードをワンタップで試せるよ。
            </p>
          </div>
        </div>
        <HomeDemoShowcase samples={allSamples} />
        <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-brand-200/70 bg-gradient-to-r from-brand-50/80 to-empathy-50/50 px-5 py-4 shadow-xs sm:flex-row">
          <p className="text-xs font-medium leading-relaxed text-ink-secondary sm:text-sm">
            中学3年間・5教科の全
            <strong className="tabular-nums text-ink">{unitCount}</strong>単元・
            <strong className="tabular-nums text-ink">{allSamples.length}</strong>
            問を収録したライブラリから自由に選んで学べるよ。
          </p>
          <Link
            href="/practice"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-brand-600 px-5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 sm:text-sm"
          >
            {unitCount}単元・全{allSamples.length}問ライブラリを開く
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
