import type { LinkedUnitProblem, UnitLearningNav } from '@/features/curriculum/domain/dag';
import { formatGradeLabel } from '@/features/curriculum/domain/dag';
import { getSubjectMeta } from '@/features/curriculum/domain/subjects';
import { ArrowLeft, ArrowRight, GitBranch } from 'lucide-react';
import Link from 'next/link';

function NavProblemList({
  items,
  direction,
}: {
  items: readonly LinkedUnitProblem[];
  direction: 'back' | 'next';
}) {
  const isBack = direction === 'back';
  const heading = isBack ? 'つまずいたら戻る前提問題' : 'わかったら進む次の問題';

  return (
    <div className="min-w-0 space-y-2.5">
      <div className="flex items-center gap-1.5 text-xs font-bold text-ink">
        {isBack ? (
          <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-empathy-700" aria-hidden="true" />
        ) : (
          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-brand-600" aria-hidden="true" />
        )}
        <span>{heading}</span>
      </div>

      <ul className="divide-y divide-border-subtle rounded-lg border border-border-subtle bg-surface">
        {items.map((item) => {
          const subject = getSubjectMeta(item.subjectId);
          return (
            <li key={item.unitId}>
              <Link
                href={`/p/${item.sampleProblemId}`}
                className="group flex min-h-[56px] flex-col gap-1 px-3.5 py-2.5 transition-colors hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-600"
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${subject.badgeClassName}`}
                  >
                    {subject.shortName}・{formatGradeLabel(item.gradeLevel)}
                  </span>
                  {item.isCrossSubject ? (
                    <span className="inline-flex items-center gap-0.5 rounded border border-border-strong px-1.5 py-0.5 text-[10px] font-semibold text-ink-secondary">
                      <GitBranch className="h-2.5 w-2.5" aria-hidden="true" />
                      教科横断
                    </span>
                  ) : null}
                  <span className="truncate text-[11px] text-ink-muted">{item.unitTitle}</span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="min-w-0 truncate text-[13px] font-semibold text-ink group-hover:text-brand-700">
                    {item.sampleProblemTitle}
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-brand-700"
                    aria-hidden="true"
                  />
                </div>

                <p className="line-clamp-2 text-[11px] leading-relaxed text-ink-muted">
                  {item.reasonTemplate}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function UnitNavLinks({
  nav,
  heading = '単元のつながりで学ぶ',
  compact = false,
}: {
  nav: UnitLearningNav;
  heading?: string;
  compact?: boolean;
}) {
  const hasBack = nav.backProblems.length > 0;
  const hasNext = nav.nextProblems.length > 0;
  if (!hasBack && !hasNext) return null;

  const gridCols = hasBack && hasNext ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1';

  return (
    <section
      aria-label={heading}
      className={compact ? 'space-y-3 border-t border-border-subtle pt-4' : 'space-y-3.5 pt-2'}
    >
      <div className="flex items-center justify-between gap-2">
        <h2
          className={
            compact
              ? 'text-xs font-bold tracking-[0.04em] text-ink-secondary'
              : 'font-editorial text-[17px] font-bold text-ink'
          }
        >
          {heading}
        </h2>
        <span className="text-[11px] text-ink-muted">学習指導要領のつながり</span>
      </div>

      <div className={`grid gap-4 ${gridCols}`}>
        {hasBack ? <NavProblemList items={nav.backProblems} direction="back" /> : null}
        {hasNext ? <NavProblemList items={nav.nextProblems} direction="next" /> : null}
      </div>
    </section>
  );
}
