'use client';

import { SampleProblemGrid } from '@/features/curriculum/components/SampleProblemGrid';
import {
  ASPECT_FILTER_OPTIONS,
  ASPECT_LABELS,
  type AspectFilter,
  DEFAULT_PRACTICE_FILTERS,
  type DomainCategoryFilter,
  GRADE_FILTER_OPTIONS,
  type GradeFilter,
  PROGRESS_FILTER_OPTIONS,
  type PracticeFilterState,
  type ProgressFilter,
  SUBJECT_FILTER_OPTIONS,
  type SampleProgressStatus,
  type SubjectFilter,
  buildPracticeSearchParams,
  countByAspect,
  countByGrade,
  countBySubject,
  countCompletedSamples,
  countNeedsReviewSamples,
  countUniqueUnits,
  filterPracticeProblems,
  getCategoryOptionsForSubject,
  parsePracticeSearchParams,
} from '@/features/curriculum/domain/practice-filter';
import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';
import {
  ArrowUp,
  CheckCircle2,
  ChevronDown,
  Compass,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';

const INITIAL_VISIBLE_COUNT = 18;
const LOAD_MORE_STEP = 24;

function replacePracticeUrl(state: PracticeFilterState): void {
  if (typeof window === 'undefined') return;
  const qs = buildPracticeSearchParams(state).toString();
  const nextUrl = qs.length > 0 ? `/practice?${qs}` : '/practice';
  window.history.replaceState(null, '', nextUrl);
}

export function PracticeGallery({
  items,
  progressBySampleId = {},
  initialFilters = DEFAULT_PRACTICE_FILTERS,
}: {
  items: readonly SampleProblemRecord[];
  progressBySampleId?: Readonly<Record<string, SampleProgressStatus>>;
  initialFilters?: PracticeFilterState;
}) {
  const [subject, setSubject] = useState<SubjectFilter>(initialFilters.subject);
  const [grade, setGrade] = useState<GradeFilter>(initialFilters.grade);
  const [category, setCategory] = useState<DomainCategoryFilter>(initialFilters.category);
  const [aspect, setAspect] = useState<AspectFilter>(initialFilters.aspect);
  const [progressFilter, setProgressFilter] = useState<ProgressFilter>(
    initialFilters.progressFilter,
  );
  const [query, setQuery] = useState(initialFilters.query);
  const [visibleLimit, setVisibleLimit] = useState(INITIAL_VISIBLE_COUNT);
  const [showAdvanced, setShowAdvanced] = useState(
    initialFilters.category !== 'all' ||
      initialFilters.aspect !== 'all' ||
      initialFilters.progressFilter !== 'all',
  );
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [liveProgress, setLiveProgress] =
    useState<Readonly<Record<string, SampleProgressStatus>>>(progressBySampleId);

  // Sync URL filters and refresh read-only mastery badges on mount/popstate/pageshow so
  // browser back from a session always reflects the latest 学習中/要復習/クリア済 state.
  useEffect(() => {
    const controller = new AbortController();

    const syncFromLocation = () => {
      const sp = new URLSearchParams(window.location.search);
      const parsed = parsePracticeSearchParams(Object.fromEntries(sp.entries()));
      setSubject(parsed.subject);
      setGrade(parsed.grade);
      setCategory(parsed.category);
      setAspect(parsed.aspect);
      setProgressFilter(parsed.progressFilter);
      setQuery(parsed.query);
      if (parsed.category !== 'all' || parsed.aspect !== 'all' || parsed.progressFilter !== 'all') {
        setShowAdvanced(true);
      }
    };

    const refreshProgress = () => {
      fetch('/api/practice/progress', { signal: controller.signal, cache: 'no-store' })
        .then(async (res) => {
          if (!res.ok) return;
          const data = (await res.json()) as {
            progressBySampleId?: Readonly<Record<string, SampleProgressStatus>>;
          };
          if (data.progressBySampleId) {
            setLiveProgress(data.progressBySampleId);
          }
        })
        .catch(() => undefined);
    };

    const onPopOrPageShow = () => {
      syncFromLocation();
      refreshProgress();
    };

    const onScroll = () => {
      setShowScrollTop(window.scrollY > 560);
    };

    syncFromLocation();
    refreshProgress();
    onScroll();
    window.addEventListener('popstate', onPopOrPageShow);
    window.addEventListener('pageshow', onPopOrPageShow);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      controller.abort();
      window.removeEventListener('popstate', onPopOrPageShow);
      window.removeEventListener('pageshow', onPopOrPageShow);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Derived values (never stored in useState)
  const currentFilters: PracticeFilterState = {
    subject,
    grade,
    category,
    aspect,
    progressFilter,
    query,
  };
  const subjectCounts = countBySubject(items);
  const subjectScoped = filterPracticeProblems(items, 'all', 'all', subject);
  const gradeCounts = countByGrade(subjectScoped);
  const aspectScoped = filterPracticeProblems(items, grade, category, subject);
  const aspectCounts = countByAspect(aspectScoped);
  const categoryOptions = getCategoryOptionsForSubject(items, subject);
  const filtered = filterPracticeProblems(
    items,
    grade,
    category,
    subject,
    query,
    progressFilter,
    liveProgress,
    aspect,
  );
  const visibleItems = filtered.slice(0, visibleLimit);
  const remainingCount = Math.max(filtered.length - visibleItems.length, 0);
  const completedCount = countCompletedSamples(items, liveProgress);
  const needsReviewCount = countNeedsReviewSamples(items, liveProgress);
  const unitCount = countUniqueUnits(items);
  const completionPct = items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0;

  const advancedActiveCount =
    (category !== 'all' ? 1 : 0) + (aspect !== 'all' ? 1 : 0) + (progressFilter !== 'all' ? 1 : 0);

  const hasActiveFilter =
    subject !== 'all' || grade !== 'all' || advancedActiveCount > 0 || query.trim().length > 0;

  function applyFilters(patch: Partial<PracticeFilterState>): void {
    const next: PracticeFilterState = { ...currentFilters, ...patch };
    setSubject(next.subject);
    setGrade(next.grade);
    setCategory(next.category);
    setAspect(next.aspect);
    setProgressFilter(next.progressFilter);
    setQuery(next.query);
    setVisibleLimit(INITIAL_VISIBLE_COUNT);
    replacePracticeUrl(next);
  }

  function handleSelectSubject(next: SubjectFilter): void {
    applyFilters({ subject: next, category: 'all' });
  }

  function handleReset(): void {
    applyFilters(DEFAULT_PRACTICE_FILTERS);
  }

  function handleShowNeedsReview(): void {
    setShowAdvanced(true);
    applyFilters({ progressFilter: 'needs_review' });
  }

  return (
    <div className="space-y-4">
      {/* Overall mastery progress */}
      <div className="rounded-2xl border border-brand-200/70 bg-gradient-to-r from-brand-50/80 to-surface p-4 shadow-[var(--shadow-card)]">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
          <span className="inline-flex items-center gap-1.5 text-brand-700">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            中学5教科コンプリート状況
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {needsReviewCount > 0 ? (
              <button
                type="button"
                onClick={handleShowNeedsReview}
                className="inline-flex min-h-[30px] shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-rose-200 bg-rose-50 px-2.5 text-[11px] font-bold text-rose-700 transition-colors hover:bg-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                要復習 {needsReviewCount}問
              </button>
            ) : null}
            <span className="tabular-nums text-ink">
              クリア済 {completedCount} / {items.length} 問（{unitCount}単元・{completionPct}%）
            </span>
          </div>
        </div>
        <progress
          value={completionPct}
          max={100}
          aria-label="5教科ライブラリの進捗率"
          className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-surface-muted accent-brand-600 [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-bar]:bg-surface-muted [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-brand-600 [&::-webkit-progress-value]:transition-all [&::-moz-progress-bar]:rounded-full [&::-moz-progress-bar]:bg-brand-600"
        />
      </div>

      {/* Filters & Search — streamlined primary row + collapsible advanced panel */}
      <div className="space-y-3 rounded-2xl border border-border-subtle bg-surface p-3.5 shadow-[var(--shadow-card)] sm:p-4">
        <form onSubmit={(e) => e.preventDefault()} className="relative">
          <label htmlFor="library-search" className="sr-only">
            単元名やキーワードで検索
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            id="library-search"
            type="search"
            value={query}
            onChange={(e) => applyFilters({ query: e.target.value })}
            placeholder="単元名・キーワード検索（例：一次関数・明治）"
            className="min-h-[44px] w-full rounded-xl border border-border-subtle bg-canvas pl-10 pr-10 text-xs text-ink placeholder:text-ink-muted focus:border-brand-500 focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand-100 sm:text-sm"
          />
          {query.length > 0 ? (
            <button
              type="button"
              onClick={() => applyFilters({ query: '' })}
              aria-label="検索キーワードをクリア"
              className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-ink-muted hover:bg-surface-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </form>

        {/* Subject pills: crisp single scrollable row with fade cue on narrow mobile, wrapped on tablet+ */}
        <div className="relative">
          <div
            role="tablist"
            aria-label="教科で絞り込み"
            className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5 pr-6 sm:flex-wrap sm:overflow-visible sm:pr-0"
          >
            {SUBJECT_FILTER_OPTIONS.map((opt) => {
              const selected = subject === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectSubject(opt.value)}
                  className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-full border px-3 text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                    selected
                      ? 'border-brand-600 bg-brand-600 text-white shadow-xs'
                      : 'border-border-subtle bg-canvas text-ink-secondary hover:border-brand-300 hover:text-ink'
                  }`}
                >
                  {opt.label}
                  <span
                    className={`ml-1 tabular-nums text-[11px] font-medium ${selected ? 'text-brand-100' : 'text-ink-muted'}`}
                  >
                    ({subjectCounts[opt.value]})
                  </span>
                </button>
              );
            })}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-surface to-transparent sm:hidden"
          />
        </div>

        {/* Grade segmented control (uniform 2-line mobile, 1-line tablet+) */}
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
                onClick={() => applyFilters({ grade: opt.value })}
                className={`flex min-h-[44px] flex-col items-center justify-center rounded-lg px-1 py-1 text-xs font-bold leading-tight transition-all sm:min-h-[40px] sm:flex-row sm:gap-1 sm:px-2 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                  selected
                    ? 'bg-surface text-brand-700 shadow-xs'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                <span className="whitespace-nowrap">{opt.label}</span>
                <span className="tabular-nums text-[10px] font-medium text-ink-muted sm:text-[11px]">
                  ({gradeCounts[opt.value]})
                </span>
              </button>
            );
          })}
        </div>

        {/* Collapsible advanced filters toggle + active summary pills */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle/70 pt-2.5">
          <button
            type="button"
            aria-expanded={showAdvanced}
            aria-controls="library-advanced-filters"
            onClick={() => setShowAdvanced((prev) => !prev)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2 text-xs font-bold text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
            詳細絞り込み（分野・観点・進捗）
            {advancedActiveCount > 0 ? (
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand-600 px-1.5 text-[10px] font-bold tabular-nums text-white">
                {advancedActiveCount}
              </span>
            ) : null}
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${showAdvanced ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          {/* Removable chips when advanced filters are active while collapsed */}
          {!showAdvanced && advancedActiveCount > 0 ? (
            <div className="flex flex-wrap items-center gap-1.5">
              {category !== 'all' ? (
                <button
                  type="button"
                  onClick={() => applyFilters({ category: 'all' })}
                  className="inline-flex min-h-[28px] items-center gap-1 rounded-full bg-brand-50 px-2.5 text-[11px] font-bold text-brand-700"
                >
                  {category}
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              ) : null}
              {aspect !== 'all' ? (
                <button
                  type="button"
                  onClick={() => applyFilters({ aspect: 'all' })}
                  className="inline-flex min-h-[28px] items-center gap-1 rounded-full bg-violet-50 px-2.5 text-[11px] font-bold text-violet-800"
                >
                  {ASPECT_LABELS[aspect]}
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              ) : null}
              {progressFilter !== 'all' ? (
                <button
                  type="button"
                  onClick={() => applyFilters({ progressFilter: 'all' })}
                  className="inline-flex min-h-[28px] items-center gap-1 rounded-full bg-rose-50 px-2.5 text-[11px] font-bold text-rose-700"
                >
                  {progressFilter === 'needs_review' ? '要復習' : 'クリア済'}
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          ) : null}
        </div>

        {showAdvanced ? (
          <div id="library-advanced-filters" className="whyly-card-enter space-y-2.5 pt-1">
            {/* Category chips */}
            <fieldset className="flex flex-wrap items-center gap-1.5">
              <legend className="sr-only">分野で絞り込み</legend>
              {categoryOptions.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => applyFilters({ category: cat })}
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

            {/* MEXT aspect chips (観点) */}
            <fieldset className="flex flex-wrap items-center gap-1.5 border-t border-border-subtle/60 pt-2.5">
              <legend className="sr-only">観点で絞り込み</legend>
              {ASPECT_FILTER_OPTIONS.map((opt) => {
                const active = aspect === opt.value;
                const activeClass =
                  opt.value === 'knowledge'
                    ? 'border-sky-600 bg-sky-50 text-sky-800'
                    : opt.value === 'thinking'
                      ? 'border-violet-600 bg-violet-50 text-violet-800'
                      : 'border-brand-500 bg-brand-50 text-brand-700';
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => applyFilters({ aspect: opt.value })}
                    className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-full border px-3 text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                      active
                        ? activeClass
                        : 'border-border-subtle bg-canvas text-ink-secondary hover:border-brand-300 hover:text-ink'
                    }`}
                  >
                    {opt.label}
                    <span className="ml-1 tabular-nums font-medium text-ink-muted">
                      ({aspectCounts[opt.value]})
                    </span>
                  </button>
                );
              })}
            </fieldset>

            {/* Progress status chips */}
            <fieldset className="flex flex-wrap items-center gap-1.5 border-t border-border-subtle/60 pt-2.5">
              <legend className="sr-only">学習状況で絞り込み</legend>
              {PROGRESS_FILTER_OPTIONS.map((opt) => {
                const active = progressFilter === opt.value;
                const isReview = opt.value === 'needs_review';
                const activeClass = isReview
                  ? 'border-rose-500 bg-rose-50 text-rose-700'
                  : 'border-emerald-600 bg-emerald-50 text-emerald-700';
                const idleClass = isReview
                  ? 'border-border-subtle bg-canvas text-ink-muted hover:border-rose-300 hover:text-rose-700'
                  : 'border-border-subtle bg-canvas text-ink-muted hover:border-emerald-300 hover:text-ink';
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => applyFilters({ progressFilter: opt.value })}
                    className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-full border px-3 text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                      active ? activeClass : idleClass
                    }`}
                  >
                    {opt.label}
                    {isReview && needsReviewCount > 0 ? ` (${needsReviewCount})` : ''}
                  </button>
                );
              })}
            </fieldset>
          </div>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-secondary">
        <span>
          該当 <strong className="tabular-nums text-ink">{filtered.length}</strong> 問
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
        <output className="block rounded-2xl border border-dashed border-border-subtle bg-surface p-8 text-center shadow-[var(--shadow-card)]">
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
            className="mt-4 inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-brand-600 px-5 text-xs font-bold text-white hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            絞り込みをリセット
          </button>
        </output>
      ) : (
        <div className="space-y-4">
          <SampleProblemGrid samples={visibleItems} progressBySampleId={liveProgress} />
          {remainingCount > 0 ? (
            <button
              type="button"
              onClick={() => setVisibleLimit((prev) => prev + LOAD_MORE_STEP)}
              className="flex min-h-[46px] w-full items-center justify-center rounded-xl border border-brand-200 bg-surface px-4 text-sm font-bold text-brand-700 shadow-xs transition-colors hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              さらに {Math.min(remainingCount, LOAD_MORE_STEP)} 問を表示（残り {remainingCount} 問）
            </button>
          ) : null}
        </div>
      )}

      {showScrollTop ? (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="ページの先頭へ戻る"
          className="fixed bottom-20 right-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-subtle bg-surface/95 text-brand-700 shadow-[var(--shadow-float)] backdrop-blur-md transition-all hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:bottom-6 sm:right-6"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
