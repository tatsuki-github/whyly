import { env } from 'cloudflare:workers';
import { HomeDemoShowcase } from '@/features/curriculum/components/HomeDemoShowcase';
import { HomeSpecimenCard } from '@/features/curriculum/components/HomeSpecimenCard';
import { countUniqueUnits } from '@/features/curriculum/domain/practice-filter';
import { listActiveSampleProblems } from '@/features/curriculum/repositories/unit-repository';
import { HomeResumeBanner } from '@/features/history/components/HomeResumeBanner';
import { pickResumeSession } from '@/features/history/domain/resume-banner';
import { listLearnerSessionHistory } from '@/features/history/repositories/history-repository';
import { findGuestLearnerIdReadOnly } from '@/shared/auth/resolve-learner';
import { createDb } from '@/shared/db/client';
import { buildHomeShareContent } from '@/shared/share/share-utils';
import { ShareBar } from '@/shared/ui/ShareBar';
import { ArrowRight, Camera } from 'lucide-react';
import { headers } from 'next/headers';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

const PRINCIPLES = [
  {
    num: '01',
    title: '答えを隠した段階カード',
    body: 'ズレ診断、着眼点、なぜ？（3スタイル）、次の一手ヒントの順に開き、自力でたどり着く余白を守ります。',
  },
  {
    num: '02',
    title: '過去単元へさかのぼる',
    body: '学習指導要領のつながりをもとに、いまのつまずきの土台になった小中の単元を30秒でおさらいできます。',
  },
  {
    num: '03',
    title: '登録不要・画像非保存',
    body: 'ログインなしでそのまま試せます。氏名・学校名・メールアドレスの登録欄はなく、ノート元画像も保存しません。',
  },
] as const;

export default async function HomePage() {
  const db = createDb(env.DB);
  const headerList = await headers();
  const [allSamples, learnerId] = await Promise.all([
    listActiveSampleProblems(db),
    findGuestLearnerIdReadOnly(headerList.get('cookie'), db),
  ]);
  const unitCount = countUniqueUnits(allSamples);
  const resumeTarget = learnerId
    ? pickResumeSession(
        (await listLearnerSessionHistory({ d1: env.DB, learnerId, limit: 5 })).items,
      )
    : null;

  return (
    <div className="space-y-12 sm:space-y-14">
      <HomeResumeBanner resume={resumeTarget} />

      {/* Open-page editorial hero directly on washi paper canvas */}
      <section className="border-b border-border-subtle pb-10 pt-1 sm:pb-14 sm:pt-4">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1.2fr_0.8fr] md:gap-10">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-brand-600">
              中学5教科の「なぜ？」をほどく学習ノート
            </p>

            <h1 className="font-editorial mt-2.5 text-[27px] font-bold leading-[1.3] tracking-tight text-ink sm:mt-4 sm:text-[38px]">
              答えを写さない。
              <br />
              <span className="inline-block">「あ、そういうことか！」</span>
              <span className="inline-block">まで一緒に。</span>
            </h1>

            <p className="mt-3 max-w-lg text-[13px] leading-[1.75] text-ink-secondary sm:mt-5 sm:text-[15px] sm:leading-[1.85]">
              ズレ診断・図解・さかのぼり・ミニ先生チェックで、自分の言葉で説明できる理解をつくります。
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-7 sm:flex sm:flex-row sm:items-center sm:gap-2.5">
              <a
                href="#demo-samples"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-ink px-4 text-xs font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:min-h-[46px] sm:px-6 sm:text-sm"
              >
                1分デモを試す
                <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
              </a>
              <Link
                href="/ask"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-border-strong bg-surface px-4 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-surface-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 sm:min-h-[46px] sm:px-6 sm:text-sm"
              >
                問題を質問する
              </Link>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 sm:mt-3">
              <Link
                href="/ask?mode=ocr"
                className="inline-flex min-h-[32px] items-center gap-1.5 text-xs font-semibold text-brand-700 underline decoration-brand-200 underline-offset-4 transition-colors hover:decoration-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
              >
                <Camera className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                ノートを撮って質問する
              </Link>
              <span className="text-[11px] text-ink-muted sm:hidden">
                {unitCount}単元・{allSamples.length}問／ログイン不要
              </span>
            </div>

            <dl className="mt-6 hidden flex-wrap items-center gap-x-5 gap-y-2 border-t border-border-subtle pt-4 text-xs text-ink-muted sm:flex">
              <div className="flex items-baseline gap-1.5">
                <dt>教科</dt>
                <dd className="font-semibold text-ink">中学5教科均等</dd>
              </div>
              <div className="flex items-baseline gap-1.5">
                <dt>収録</dt>
                <dd className="font-semibold tabular-nums text-ink">
                  {unitCount}単元・{allSamples.length}問
                </dd>
              </div>
              <div className="flex items-baseline gap-1.5">
                <dt>類題</dt>
                <dd className="font-semibold tabular-nums text-ink">{allSamples.length}問</dd>
              </div>
              <div className="flex items-baseline gap-1.5">
                <dt>利用</dt>
                <dd className="font-semibold text-ink">ログイン不要</dd>
              </div>
            </dl>
          </div>

          {/* Interactive 3-second ruled-paper specimen (visible on mobile & desktop) */}
          <HomeSpecimenCard />
        </div>
      </section>

      {/* 3-column horizontal-ruled editorial index (no box soup) */}
      <section
        aria-label="ワイリーの特徴"
        className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-7"
      >
        {PRINCIPLES.map(({ num, title, body }) => (
          <div key={num} className="border-t border-ink/20 pt-4">
            <span className="font-editorial text-xs font-semibold tabular-nums tracking-[0.1em] text-brand-600">
              {num}
            </span>
            <h2 className="mt-2 text-[15px] font-bold tracking-tight text-ink">{title}</h2>
            <p className="mt-2 text-[13px] leading-[1.75] text-ink-secondary">{body}</p>
          </div>
        ))}
      </section>

      {/* 1-minute sample demo */}
      <section id="demo-samples" className="scroll-mt-20 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-ink-muted">TRY IT NOW</p>
            <h2 className="font-editorial mt-1 text-[22px] font-bold tracking-tight text-ink sm:text-[26px]">
              1分で体験！5教科サンプル問題
            </h2>
            <p className="mt-1 text-[13px] text-ink-secondary">
              教科を切り替えて、数直線・天秤・グラフ・比較表・年表の『なぜ』カードをそのまま開けます。
            </p>
          </div>
        </div>

        <HomeDemoShowcase samples={allSamples} />

        <div className="flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-6 sm:flex-row sm:items-center">
          <p className="text-[13px] leading-relaxed text-ink-secondary">
            中学3年間・5教科の全
            <strong className="tabular-nums text-ink">{unitCount}</strong>単元・
            <strong className="tabular-nums text-ink">{allSamples.length}</strong>
            問（類題つき）を、分野や観点ごとに探せます。
          </p>
          <Link
            href="/practice"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-ink bg-ink px-5 text-xs font-semibold text-white transition-colors hover:border-brand-700 hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:text-sm"
          >
            {unitCount}単元・全{allSamples.length}問ライブラリを開く
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border-subtle bg-surface px-4 py-3 text-xs text-ink-secondary">
          <span>
            <strong className="text-ink">保護者の方へ：</strong>
            文章や答えを監視せずに、今週取り組んだ数と声かけヒントだけを確認できます。
          </span>
          <Link
            href="/summary"
            className="inline-flex shrink-0 items-center gap-1 font-semibold text-brand-700 hover:underline"
          >
            今週のふりかえりを見る
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>

        <div className="border-t border-border-subtle pt-5">
          <ShareBar
            content={buildHomeShareContent(unitCount, allSamples.length)}
            label="友達・保護者・SNSにワイリーをシェア"
          />
        </div>
      </section>
    </div>
  );
}
