'use client';

import { trackUiEvent } from '@/shared/telemetry/client';
import Link from 'next/link';
import type { ReactNode } from 'react';

export function SpacedNextCardLink({
  href,
  detailTag,
  className,
  children,
}: {
  href: string;
  detailTag: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={() => trackUiEvent('spaced_next_click', detailTag)}
      className={className}
    >
      {children}
    </Link>
  );
}
