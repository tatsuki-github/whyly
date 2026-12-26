'use client';

import { BookOpen, History, Home, PlusCircle, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const DESKTOP_NAV_ITEMS = [
  { href: '/practice', label: 'ライブラリ', icon: BookOpen },
  { href: '/ask', label: '質問する', icon: PlusCircle },
  { href: '/history', label: 'ふりかえり', icon: History },
] as const;

const MOBILE_NAV_ITEMS = [
  { href: '/', label: 'ホーム', icon: Home },
  { href: '/practice', label: 'ライブラリ', icon: BookOpen },
  { href: '/ask', label: '質問する', icon: PlusCircle },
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

export function AppHeader() {
  const pathname = usePathname();
  const isSessionView = pathname.startsWith('/sessions/');

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-border-subtle/80 bg-surface/92 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-2 px-4 sm:px-6">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl py-1 pr-2 font-bold tracking-tight text-ink transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-sm">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-base sm:text-lg">
              ワイリー
              <span className="ml-1.5 text-xs font-semibold text-ink-muted">Whyly</span>
            </span>
          </Link>

          {/* Compact mobile CTA while inside /sessions/* so thumb focus stays on cards */}
          <div className="flex items-center sm:hidden">
            {isSessionView ? (
              <Link
                href="/practice"
                className="inline-flex min-h-[38px] items-center gap-1 whitespace-nowrap rounded-full border border-border-subtle bg-canvas px-3 text-xs font-bold text-ink-secondary hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                ライブラリ
              </Link>
            ) : (
              <Link
                href="/summary"
                className="inline-flex min-h-[36px] items-center whitespace-nowrap rounded-full px-2.5 text-[11px] font-semibold text-ink-muted hover:bg-surface-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                保護者の方へ
              </Link>
            )}
          </div>

          <nav aria-label="メインナビゲーション" className="hidden items-center gap-1.5 sm:flex">
            {DESKTOP_NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const active = isNavActive(pathname, href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                    active
                      ? 'bg-brand-50 text-brand-700 ring-1 ring-brand-200/80'
                      : 'text-ink-secondary hover:bg-surface-muted hover:text-ink'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Mobile thumb-zone bottom navigation (hidden inside active learning session for focus) */}
      {!isSessionView ? (
        <nav
          aria-label="モバイルナビゲーション"
          className="fixed inset-x-0 bottom-0 z-30 border-t border-border-subtle/90 bg-surface/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_-6px_rgba(15,23,42,0.08)] backdrop-blur-md sm:hidden"
        >
          <div className="mx-auto grid max-w-md grid-cols-4 px-1">
            {MOBILE_NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const active = isNavActive(pathname, href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative flex min-h-[56px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[10px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-500 ${
                    active ? 'text-brand-700' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute top-0 h-0.5 w-8 rounded-full bg-brand-600"
                    />
                  ) : null}
                  <span
                    className={`flex h-7 w-10 items-center justify-center rounded-full transition-colors ${
                      active ? 'bg-brand-50 text-brand-700' : ''
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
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
