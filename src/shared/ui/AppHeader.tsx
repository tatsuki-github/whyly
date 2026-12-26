'use client';

import { BookOpen, History, PlusCircle, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_ITEMS = [
  { href: '/practice', label: 'ライブラリ', icon: BookOpen },
  { href: '/ask', label: '質問する', icon: PlusCircle },
  { href: '/history', label: 'ふりかえり', icon: History },
] as const;

export function AppHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-border-subtle bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-1.5 px-2.5 sm:gap-3 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg py-1 font-bold tracking-tight text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:gap-2 sm:pr-2"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm sm:h-8 sm:w-8">
            <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </span>
          <span className="text-sm sm:text-lg">
            ワイリー
            <span className="ml-1 hidden text-xs font-medium text-ink-muted sm:inline">Whyly</span>
          </span>
        </Link>

        <nav aria-label="メインナビゲーション" className="flex items-center gap-0.5 sm:gap-2">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex min-h-[40px] shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:gap-1.5 sm:px-3 sm:text-sm ${
                  active
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-ink-secondary hover:bg-surface-muted hover:text-ink'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
