'use client';

import { BookOpen, History, Home, Plus } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const DESKTOP_NAV_ITEMS = [
  { href: '/practice', label: 'ライブラリ' },
  { href: '/ask', label: '質問する' },
  { href: '/history', label: 'ふりかえり' },
] as const;

const MOBILE_NAV_ITEMS = [
  { href: '/', label: 'ホーム', icon: Home },
  { href: '/practice', label: 'ライブラリ', icon: BookOpen },
  { href: '/ask', label: '質問する', icon: Plus },
  { href: '/history', label: 'ふりかえり', icon: History },
] as const;

function isNavActive(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/';
  if (href === '/practice' && pathname.startsWith('/practice')) return true;
  if (href === '/ask' && pathname.startsWith('/ask')) return true;
  if (href === '/history' && (pathname.startsWith('/history') || pathname.startsWith('/summary'))) {
    return true;
  }
  return pathname === href;
}

/**
 * Bespoke understated brand mark: open notebook sheet with drafting-ink margin line.
 */
function WhylyMark() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="28" height="28" rx="6" fill="#181715" />
      <rect x="6" y="6" width="16" height="16" rx="2" stroke="#f7f5f0" strokeWidth="1.5" />
      <line
        x1="11"
        y1="6"
        x2="11"
        y2="22"
        stroke="#f7f5f0"
        strokeWidth="1.2"
        strokeOpacity="0.55"
      />
      <line
        x1="14"
        y1="11.5"
        x2="19"
        y2="11.5"
        stroke="#f7f5f0"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <line
        x1="14"
        y1="15.5"
        x2="17.5"
        y2="15.5"
        stroke="#82a6c7"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AppHeader() {
  const pathname = usePathname();
  const isSessionView = pathname.startsWith('/sessions/');

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-border-subtle bg-canvas/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-2 px-4 sm:px-6">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-md py-1 pr-2 text-ink transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
          >
            <WhylyMark />
            <span className="flex items-baseline gap-1.5">
              <span className="font-editorial text-[17px] font-bold tracking-tight text-ink">
                ワイリー
              </span>
              <span className="text-[10px] font-semibold tracking-[0.16em] text-ink-muted">
                WHYLY
              </span>
            </span>
          </Link>

          {/* Compact mobile header link */}
          <div className="flex items-center sm:hidden">
            {isSessionView ? (
              <Link
                href="/practice"
                className="inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap rounded-md border border-border-subtle bg-surface px-2.5 text-xs font-semibold text-ink-secondary hover:border-border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                ライブラリ
              </Link>
            ) : (
              <Link
                href="/summary"
                className="inline-flex min-h-[36px] items-center whitespace-nowrap rounded-md px-2 text-[11px] font-medium text-ink-muted underline decoration-border-subtle underline-offset-4 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
              >
                保護者の方へ
              </Link>
            )}
          </div>

          <nav aria-label="メインナビゲーション" className="hidden items-center gap-6 sm:flex">
            {DESKTOP_NAV_ITEMS.map(({ href, label }) => {
              const active = isNavActive(pathname, href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative inline-flex min-h-[40px] shrink-0 items-center whitespace-nowrap text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                    active ? 'text-ink' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <span>{label}</span>
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[9px] h-[2px] bg-ink"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Mobile thumb-zone bottom navigation */}
      {!isSessionView ? (
        <nav
          aria-label="モバイルナビゲーション"
          className="fixed inset-x-0 bottom-0 z-30 border-t border-border-subtle bg-surface/96 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm sm:hidden"
        >
          <div className="mx-auto grid max-w-md grid-cols-4 px-1">
            {MOBILE_NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const active = isNavActive(pathname, href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative flex min-h-[54px] flex-col items-center justify-center gap-1 px-1 text-[10px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-600 ${
                    active ? 'text-ink' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {active ? (
                    <span aria-hidden="true" className="absolute top-0 h-[2px] w-10 bg-ink" />
                  ) : null}
                  <Icon
                    className="h-[18px] w-[18px]"
                    strokeWidth={active ? 2.2 : 1.75}
                    aria-hidden="true"
                  />
                  <span className="whitespace-nowrap">{label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      ) : null}
    </>
  );
}
