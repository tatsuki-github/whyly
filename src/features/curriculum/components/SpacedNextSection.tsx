import { SpacedNextCardLink } from '@/features/curriculum/components/SpacedNextCardLink';
import { formatGradeLabel } from '@/features/curriculum/domain/dag';
import type { SpacedRecommendationItem } from '@/features/curriculum/domain/spaced-learning';
import { getSubjectMeta } from '@/features/curriculum/domain/subjects';
import { ArrowRight, CalendarClock } from 'lucide-react';

export function SpacedNextSection({
  items,
  compact = false,
}: {
  items: readonly SpacedRecommendationItem[];
  compact?: boolean;
}) {
  if (items.length === 0) return null;

  return (
    <section
      aria-label="分散学習：次におすすめの問題"
      className={compact ? 'space-y-3 border-t border-border-subtle pt-5' : 'space-y-3.5 pt-2'}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <CalendarClock className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
          <h2
            className={
              compact
                ? 'text-sm font-bold text-ink'
                : 'font-editorial text-[17px] font-bold text-ink'
            }
          >
            分散学習：次におすすめの問題
          </h2>
        </div>
        <span className="text-[11px] text-ink-muted">今日→3日後→1週間後＋別単元</span>
      </div>

      <p className="text-xs leading-relaxed text-ink-secondary">
        同じ単元を連続で解くより、復習タイミングが来た問題や別単元を少し混ぜると、テスト本番でも思い出しやすくなります。
      </p>

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {items.map((item) => {
          const subject = getSubjectMeta(item.sample.subjectId);
          const sourcePrefix = compact ? 'deck' : 'public';
          const detailTag = `${sourcePrefix}_${item.reason}`.slice(0, 32);
          return (
            <li key={item.sample.id} className="min-w-0">
              <SpacedNextCardLink
                href={`/p/${item.sample.id}`}
                detailTag={detailTag}
                className="group flex h-full flex-col rounded-xl border border-border-subtle bg-surface p-4 shadow-[var(--shadow-card)] transition-colors hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
              >
                <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-semibold">
                  <span className={`rounded px-1.5 py-0.5 ${item.badgeClassName}`}>
                    {item.reasonLabel}
                  </span>
                  <span className={`rounded px-1.5 py-0.5 ${subject.badgeClassName}`}>
                    {subject.shortName}・{formatGradeLabel(item.sample.gradeLevel)}
                  </span>
                </div>

                <p className="mt-2 line-clamp-2 text-[13.5px] font-bold leading-snug text-ink group-hover:text-brand-700">
                  {item.sample.title}
                </p>

                <p className="mt-1 truncate text-[11px] text-ink-muted">{item.sample.unitTitle}</p>

                <p className="mt-2 flex-1 text-[11px] leading-relaxed text-ink-secondary">
                  {item.reasonNote}
                </p>

                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-700">
                  この問題を解く
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </SpacedNextCardLink>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
