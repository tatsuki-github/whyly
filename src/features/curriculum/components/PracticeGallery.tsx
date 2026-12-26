'use client';

import { SampleProblemGrid } from '@/features/curriculum/components/SampleProblemGrid';
import {
  type DomainCategoryFilter,
  GRADE_FILTER_OPTIONS,
  type GradeFilter,
  PROGRESS_FILTER_OPTIONS,
  type ProgressFilter,
  SUBJECT_FILTER_OPTIONS,
  type SampleProgressStatus,
  type SubjectFilter,
  countByGrade,
  countBySubject,
  countCompletedSamples,
  filterPracticeProblems,
  getCategoryOptionsForSubject,
} from '@/features/curriculum/domain/practice-filter';
import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';
import { CheckCircle2, Compass, RotateCcw, Search, X } from 'lucide-react';
import { useState } from 'react';

const INITIAL_VISIBLE_COUNT = 18;
const LOAD_MORE_STEP = 24;

export function PracticeGallery({
  items,
  progressBySampleId = {},
}: {
  items: readonly SampleProblemRecord[];
  progressBySampleId?: Readonly<Record<string, SampleProgressStatus>>;
}) {
  const [subject, setSubject] = useState<SubjectFilter>('all');
  const [grade, setGrade] = useState<GradeFilter>('all');
  const [category, setCategory] = useState<DomainCategoryFilter>('all');
  const [progressFilter, setProgressFilter] = useState<ProgressFilter>('all');
  const [query, setQuery] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(INITIAL_VISIBLE_COUNT);

  const subjectCounts = countBySubject(items);
  const subjectScoped = filterPracticeProblems(items, 'all', 'all', subject);
  const gradeCounts = countByGrade(subjectScoped);
  const categoryOptions = getCategoryOptionsForSubject(items, subject);
  const filtered = filterPracticeProblems(
    items,
    grade,
    category,
    subject,
    query,
    progressFilter,
    progressBySampleId,
  );
  const visibleItems = filtered.slice(0, visibleLimit);
  const remainingCount = Math.max(filtered.length - visibleItems.length, 0);
  const completedCount = countCompletedSamples(items, progressBySampleId);
  const completionPct = items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0;

  const hasActiveFilter =
    subject !== 'all' ||
    grade !== 'all' ||
    category !== 'all' ||
    progressFilter !== 'all' ||
    query.trim().length > 0;

  function handleSelectSubject(next: SubjectFilter): void {
    setSubject(next);
    setCategory('all');
    setVisibleLimit(INITIAL_VISIBLE_COUNT);
  }

  function handleReset(): void {
    setSubject('all');
    setGrade('all');
    setCategory('all');
    setProgressFilter('all');
    setQuery('');
    setVisibleLimit(INITIAL_VISIBLE_COUNT);
  }

  return (
    <div className="space-y-5">
      {/* Overall mastery progress */}
      <div className="rounded-2xl border border-brand-100 bg-brand-50/50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
          <span className="inline-flex items-center gap-1.5 text-brand-700">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            中学5教科コンプリート状況
          </span>
          <span className="text-ink">
            クリア済 {completedCount} / {items.length} 単元（{completionPct}%）
          </span>
        </div>
        <progress
          value={completionPct}
          max={100}
          aria-label="5教科ライブラリの進捗率"
          className="mt-2 h-2 w-full overflow-hidden rounded-full bg-surface accent-brand-600 [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-bar]:bg-surface [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-brand-600 [&::-moz-progress-bar]:rounded-full [&::-moz-progress-bar]:bg-brand-600"
        />
      </div>

      {/* Filters & Search */}
      <div className="space-y-3 rounded-2xl border border-border-subtle bg-surface p-3.5 shadow-xs">
        <form onSubmit={(e) => e.preventDefault()} className="relative">
          <label htmlFor="library-search" className="sr-only">
            単元名やキーワードで検索
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            id="library-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleLimit(INITIAL_VISIBLE_COUNT);
            }}
            placeholder="単元名・キーワードで検索（例：一次関数、現在完了、明治、敬語）"
            className="min-h-[42px] w-full rounded-xl border border-border-subtle bg-canvas pl-9 pr-10 text-xs text-ink placeholder:text-ink-muted focus:border-brand-500 focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand-100 sm:text-sm"
          />
          {query.length > 0 ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="検索キーワードをクリア"
              className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-ink-muted hover:bg-surface-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </form>

        {/* Subject pills (5 subjects) */}
        <div role="tablist" aria-label="教科で絞り込み" className="flex flex-wrap gap-1.5">
          {SUBJECT_FILTER_OPTIONS.map((opt) => {
            const selected = subject === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleSelectSubject(opt.value)}
                className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-full border px-3 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                  selected
                    ? 'border-brand-600 bg-brand-600 text-white'
                    : 'border-border-subtle bg-canvas text-ink-secondary hover:border-brand-300 hover:text-ink'
                }`}
              >
                {opt.label}
                <span
                  className={`ml-1 text-[11px] font-medium ${selected ? 'text-brand-100' : 'text-ink-muted'}`}
                >
                  ({subjectCounts[opt.value]})
                </span>
              </button>
            );
          })}
        </div>

        {/* Grade tabs */}
        <div
          role="tablist"
          aria-label="学年で絞り込み"
          className="grid grid-cols-4 gap-1 rounded-xl bg-surface-muted p-1"
        >
          {GRADE_FILTER_OPTIONS.map((opt) => {
            const selected = grade === opt.value;
            return (
              <button
                key={String(opt.value)}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setGrade(opt.value);
                  setVisibleLimit(INITIAL_VISIBLE_COUNT);
                }}
                className={`min-h-[40px] rounded-lg px-2 text-xs font-bold transition-all sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                  selected
                    ? 'bg-surface text-brand-700 shadow-xs'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {opt.label}
                <span className="ml-1 text-[11px] font-medium text-ink-muted">
                  ({gradeCounts[opt.value]})
                </span>
              </button>
            );
          })}
        </div>

        {/* Category chips (dynamic per selected subject) */}
        <fieldset className="flex flex-wrap items-center gap-1.5">
          <legend className="sr-only">分野で絞り込み</legend>
          {categoryOptions.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setCategory(cat);
                  setVisibleLimit(INITIAL_VISIBLE_COUNT);
                }}
                className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-full border px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                  active
                    ? 'border-brand-500 bg-brand-50 text-brand-700'
                    : 'border-border-subtle bg-surface text-ink-secondary hover:border-brand-200 hover:text-ink'
                }`}
              >
                {cat === 'all' ? '全分野' : cat}
              </button>
            );
          })}
        </fieldset>

        {/* Progress status chips */}
        <fieldset className="flex flex-wrap items-center gap-1.5 border-t border-border-subtle/70 pt-2.5">
          <legend className="sr-only">学習状況で絞り込み</legend>
          {PROGRESS_FILTER_OPTIONS.map((opt) => {
            const active = progressFilter === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setProgressFilter(opt.value);
                  setVisibleLimit(INITIAL_VISIBLE_COUNT);
                }}
                className={`min-h-[32px] shrink-0 whitespace-nowrap rounded-full border px-3 text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                  active
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                    : 'border-border-subtle bg-canvas text-ink-muted hover:border-emerald-300 hover:text-ink'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </fieldset>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-secondary">
        <span>
          該当 <strong className="text-ink">{filtered.length}</strong> 問
          {remainingCount > 0 ? `（先頭 ${visibleItems.length} 問を表示中）` : ''}
        </span>
        {hasActiveFilter && filtered.length > 0 ? (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-lg px-2 font-semibold text-brand-700 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            絞り込みをリセット
          </button>
        ) : null}
      </div>

      {filtered.length === 0 ? (
        <output className="block rounded-2xl border border-dashed border-border-subtle bg-surface p-8 text-center">
          <Compass className="mx-auto h-9 w-9 text-brand-500" aria-hidden="true" />
          <p className="mt-3 text-sm font-bold text-ink">
            条件に一致する問題が見つかりませんでした
          </p>
          <p className="mt-1 text-xs text-ink-secondary">
            検索キーワードや絞り込みをリセットするか、「質問する」から自由に入力してね。
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-brand-600 px-4 text-xs font-bold text-white hover:bg-brand-700"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            絞り込みをリセット
          </button>
        </output>
      ) : (
        <div className="space-y-4">
          <SampleProblemGrid samples={visibleItems} progressBySampleId={progressBySampleId} />
          {remainingCount > 0 ? (
            <button
              type="button"
              onClick={() => setVisibleLimit((prev) => prev + LOAD_MORE_STEP)}
              className="flex min-h-[44px] w-full items-center justify-center rounded-xl border border-border-subtle bg-surface px-4 text-sm font-bold text-brand-700 transition-colors hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              さらに {Math.min(remainingCount, LOAD_MORE_STEP)} 問を表示（残り {remainingCount} 問）
            </button>
          ) : null}
        </div>
      )}
    </div>
  );
}
