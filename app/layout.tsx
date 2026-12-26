import { AppHeader } from '@/shared/ui/AppHeader';
import type { Metadata, Viewport } from 'next';
import './globals.css';

const SITE_URL = 'https://whyly.tatsuki-tsuchiyama.workers.dev';
const SITE_TITLE = 'ワイリー（Whyly）｜「なぜ？」が腹落ちするAI数学ノート';
const SITE_DESCRIPTION =
  '答えをいきなり教えない。思考のズレと原理を段階的カードと図解で解き明かし、自分の言葉で説明できるようになる中学生向けAI学習アプリ。';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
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
        <AppHeader />
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-16 pt-6 sm:px-6">{children}</main>
        <footer className="border-t border-border-subtle bg-surface/70 py-6 text-center text-xs text-ink-muted">
          <div className="mx-auto max-w-3xl px-4">
            <p>ワイリー（Whyly）— 中学数学の「わかったつもり」を卒業する学習パートナー</p>
            <p className="mt-1">ノート画像・氏名・学校名などの個人情報は保存しません。</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
