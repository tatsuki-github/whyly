import { AppHeader } from '@/shared/ui/AppHeader';
import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import './globals.css';

const SITE_URL = 'https://whyly.dev';
const SITE_TITLE = 'ワイリー（Whyly）｜「なぜ？」が腹落ちする中学5教科AIノート';
const SITE_DESCRIPTION =
  '答えをいきなり教えない。思考のズレと原理を段階的カード・安全図解6種（数直線/天秤/座標/ステップ/比較表/年表）で解き明かし、自分の言葉で説明できるようになる中学5教科AI学習アプリ。';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: '/',
    siteName: 'ワイリー（Whyly）',
    locale: 'ja_JP',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'ワイリー（Whyly）— 答えより先に、「なぜ」がわかるAI学習アプリ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#4338ca',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="flex min-h-screen flex-col bg-canvas text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-xl focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white focus:shadow-lg"
        >
          本文へスキップ
        </a>
        <AppHeader />
        <main
          id="main-content"
          className="mx-auto w-full max-w-4xl flex-1 px-4 pb-24 pt-6 sm:px-6 sm:pb-16"
        >
          {children}
        </main>
        <footer className="border-t border-border-subtle/80 bg-surface/80 pb-24 pt-6 text-center text-xs text-ink-muted sm:pb-8">
          <div className="mx-auto max-w-4xl space-y-1.5 px-4">
            <p className="font-medium text-ink-secondary">
              ワイリー（Whyly）— 中学5教科の「わかったつもり」を卒業する学習パートナー
            </p>
            <p>ノート画像・氏名・学校名などの個人情報は保存しません。</p>
            <p className="pt-1">
              <Link
                href="/summary"
                className="font-semibold text-ink-secondary underline decoration-border-subtle underline-offset-4 transition-colors hover:text-brand-700 hover:decoration-brand-300"
              >
                保護者向け：今週のふりかえりサマリー
              </Link>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
