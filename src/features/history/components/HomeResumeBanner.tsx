'use client';

import {
  type ExamCountdown,
  computeExamCountdown,
  loadExamDate,
} from '@/features/curriculum/domain/exam-scope';
import type { ResumeTarget } from '@/features/history/domain/resume-banner';
import { ArrowRight, CalendarDays, RotateCcw } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export function HomeResumeBanner({ resume }: { readonly resume: ResumeTarget | null }) {
  const [countdown, setCountdown] = useState<ExamCountdown | null>(null);

  useEffect(() => {
    const savedDate = loadExamDate();
    if (savedDate) {
      setCountdown(computeExamCountdown(savedDate));
    }
  }, []);

  if (!resume && !countdown) return null;

  const href = resume ? `/sessions/${resume.sessionId}` : '/practice';

  return (
    <Link
      href={href}
      className="group flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border-strong/70 bg-surface px-4 py-3 text-xs shadow-[var(--shadow-card)] transition-colors hover:border-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
    >
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        {resume ? (
          <>
            <RotateCcw className="h-3.5 w-3.5 shrink-0 text-brand-600" aria-hidden="true" />
            <span className="font-bold text-ink">
              {resume.reason === 'in_progress' ? 'つづきから：' : 'もう1回見る：'}
            </span>
            <span className="truncate font-medium text-ink-secondary">{resume.unitTitle}</span>
            {resume.reason === 'in_progress' ? (
              <span className="shrink-0 rounded bg-hint-50 px-1.5 py-0.5 text-[10px] font-semibold text-hint-700">
                {resume.maxRevealedStep}枚目まで
              </span>
            ) : null}
          </>
        ) : (
          <span className="font-bold text-ink">今日の復習（3問）を開く</span>
        )}
        {countdown ? (
          <span className="inline-flex shrink-0 items-center gap-1 rounded bg-brand-50 px-2 py-0.5 text-[10px] font-semibold tabular-nums text-brand-700">
            <CalendarDays className="h-3 w-3" aria-hidden="true" />
            {countdown.label}
          </span>
        ) : null}
      </div>
      <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-brand-700">
        開く
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
