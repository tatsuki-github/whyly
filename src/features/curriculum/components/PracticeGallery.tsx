'use client';

import { DailyReviewQueue } from '@/features/curriculum/components/DailyReviewQueue';
import { SampleProblemGrid } from '@/features/curriculum/components/SampleProblemGrid';
import { buildExamReminderIcs } from '@/features/curriculum/domain/exam-ics';
import {
  MAX_SHARED_SCOPE_UNITS,
  buildExamScopeSharePath,
  computeExamCountdown,
  loadExamDate,
  loadPinnedUnitIds,
  pickDailyReviewQueue,
  saveExamDate,
  savePinnedUnitIds,
  togglePinnedUnit,
} from '@/features/curriculum/domain/exam-scope';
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
import { AddToHomeButton } from '@/shared/pwa/AddToHomeButton';
import { buildExamScopeShareContent, buildLibraryShareContent } from '@/shared/share/share-utils';
import { trackUiEvent } from '@/shared/telemetry/client';
import { ShareBar } from '@/shared/ui/ShareBar';
import {
  ArrowUp,
  Bookmark,
  CalendarDays,
  CalendarPlus,
  ChevronDown,
  ClipboardCheck,
  Compass,
  Printer,
  RotateCcw,
  Search,
  Share2,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import Link from 'next/link';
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
  const [showSharePanel, setShowSharePanel] = useState(false);
  const [pinnedUnitIds, setPinnedUnitIds] = useState<readonly string[]>([]);
  const [examDate, setExamDate] = useState<string | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [icsStatus, setIcsStatus] = useState<string | null>(null);
  const [showScopeShare, setShowScopeShare] = useState(false);
  const [showExamScopeOnly, setShowExamScopeOnly] = useState(false);
  const [liveProgress, setLiveProgress] =
    useState<Readonly<Record<string, SampleProgressStatus>>>(progressBySampleId);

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
    setPinnedUnitIds(loadPinnedUnitIds());
    setExamDate(loadExamDate());
    refreshProgress();

    fetch('/api/practice/exam-scope', { signal: controller.signal, cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) return;
        const data = (await res.json()) as { unitIds?: readonly string[] };
        if (Array.isArray(data.unitIds) && data.unitIds.length > 0) {
          setPinnedUnitIds(data.unitIds);
          savePinnedUnitIds(data.unitIds);
        }
      })
      .catch(() => undefined);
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
  const pinnedUnitSet = new Set(pinnedUnitIds);
  const examCountdown = examDate ? computeExamCountdown(examDate) : null;
  const dailyReviewQueue = pickDailyReviewQueue(items, liveProgress, pinnedUnitIds, 3);
  const scopeSharePath = buildExamScopeSharePath(pinnedUnitIds, examDate);
  const scopeShareCount = Math.min(pinnedUnitIds.length, MAX_SHARED_SCOPE_UNITS);
  const scopeShareContent = buildExamScopeShareContent({
    path: scopeSharePath,
    unitCount: scopeShareCount,
    daysLeft:
      examCountdown?.kind === 'upcoming' || examCountdown?.kind === 'today'
        ? examCountdown.daysLeft
        : null,
  });
  const baseFiltered = filterPracticeProblems(
    items,
    grade,
    category,
    subject,
    query,
    progressFilter,
    liveProgress,
    aspect,
  );
  const filtered =
    showExamScopeOnly && pinnedUnitSet.size > 0
      ? baseFiltered.filter((item) => pinnedUnitSet.has(item.unitId))
      : baseFiltered;
  const visibleItems = filtered.slice(0, visibleLimit);
  const remainingCount = Math.max(filtered.length - visibleItems.length, 0);
  const completedCount = countCompletedSamples(items, liveProgress);
  const needsReviewCount = countNeedsReviewSamples(items, liveProgress);
  const scopedItems =
    pinnedUnitSet.size > 0 ? items.filter((item) => pinnedUnitSet.has(item.unitId)) : [];
  const scopedCompletedCount = countCompletedSamples(scopedItems, liveProgress);
  const unitCount = countUniqueUnits(items);
  const completionPct = items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0;

  const advancedActiveCount =
    (category !== 'all' ? 1 : 0) + (aspect !== 'all' ? 1 : 0) + (progressFilter !== 'all' ? 1 : 0);

  const hasActiveFilter =
    subject !== 'all' ||
    grade !== 'all' ||
    advancedActiveCount > 0 ||
    query.trim().length > 0 ||
    showExamScopeOnly;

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
    setShowExamScopeOnly(false);
    applyFilters(DEFAULT_PRACTICE_FILTERS);
  }

  function persistExamScope(next: readonly string[]): void {
    savePinnedUnitIds(next);
    fetch('/api/practice/exam-scope', {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ unitIds: next }),
    }).catch(() => undefined);
  }

  function handleTogglePinUnit(unitId: string): void {
    trackUiEvent('exam_scope_pin_toggle', pinnedUnitSet.has(unitId) ? 'unpinned' : 'pinned');
    setPinnedUnitIds((prev) => {
      const next = togglePinnedUnit(prev, unitId);
      persistExamScope(next);
      if (next.length === 0) {
        setShowExamScopeOnly(false);
      }
      return next;
    });
  }

  function handleClearExamScope(): void {
    setPinnedUnitIds([]);
    persistExamScope([]);
    setShowExamScopeOnly(false);
    setShowScopeShare(false);
  }

  function handleChangeExamDate(value: string): void {
    const next = value.trim().length > 0 ? value.trim() : null;
    setExamDate(next);
    setIcsStatus(null);
    saveExamDate(next);
    if (next) {
      setShowDatePicker(false);
    }
  }

  function handleDownloadExamIcs(): void {
    if (!examDate) return;
    const ics = buildExamReminderIcs({
      examDate,
      sharePath: pinnedUnitIds.length > 0 ? scopeSharePath : '/practice',
      unitCount: scopeShareCount,
    });
    if (!ics) {
      setIcsStatus('テスト日まで日が近いため、カレンダー予定は作られませんでした。');
      return;
    }
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'whyly-exam-reminder.ics';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setIcsStatus('カレンダー用メモを保存しました（7日前・2日前の19:00）。');
  }

  function handleShowNeedsReview(): void {
    setShowAdvanced(true);
    applyFilters({ progressFilter: 'needs_review' });
  }

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Quiet ruled progress meter directly on paper canvas */}
      <div className="border-y border-border-subtle py-2.5 sm:py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-ink-secondary">進捗</span>
          <div className="flex flex-wrap items-center gap-3">
            {needsReviewCount > 0 ? (
              <button
                type="button"
                onClick={handleShowNeedsReview}
                className="inline-flex min-h-[28px] shrink-0 items-center gap-1 whitespace-nowrap rounded bg-vermilion-50 px-2.5 text-[11px] font-semibold text-vermilion-700 transition-colors hover:bg-vermilion-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vermilion-600"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                要復習 {needsReviewCount}問
              </button>
            ) : null}
            <span className="tabular-nums font-semibold text-ink">
              {completionPct >= 1
                ? `クリア済 ${completedCount} / ${items.length} 問（${unitCount}単元・${completionPct}%）`
                : `クリア済 ${completedCount} / ${items.length} 問（${unitCount}単元）`}
            </span>
          </div>
        </div>
        <progress
          value={completionPct}
          max={100}
          aria-label="5教科ライブラリの進捗率"
          className="mt-2 h-1 w-full overflow-hidden rounded-full bg-border-subtle accent-ink [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-bar]:bg-border-subtle [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-ink [&::-moz-progress-bar]:rounded-full [&::-moz-progress-bar]:bg-ink"
        />
      </div>

      {/* Daily review queue (auto-prioritizes pinned exam scope + needs_review) */}
      <DailyReviewQueue
        items={dailyReviewQueue}
        pinnedUnitCount={pinnedUnitIds.length}
        countdown={examCountdown}
      />

      {/* Exam scope checklist & test-day countdown bar */}
      <div className="space-y-2.5 rounded-lg border border-border-subtle bg-canvas/70 px-3.5 py-2.5 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Bookmark
              className="h-3.5 w-3.5 shrink-0 text-brand-600"
              fill={pinnedUnitIds.length > 0 ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
            {pinnedUnitIds.length > 0 ? (
              <>
                <span className="font-semibold text-ink">
                  テスト範囲 <span className="tabular-nums">{pinnedUnitIds.length}</span> 単元
                </span>
                <span className="tabular-nums text-[11px] text-ink-secondary">
                  （{scopedCompletedCount} / {scopedItems.length} 問クリア）
                </span>
                <button
                  type="button"
                  aria-pressed={showExamScopeOnly}
                  onClick={() => {
                    setShowExamScopeOnly((prev) => !prev);
                    setVisibleLimit(INITIAL_VISIBLE_COUNT);
                  }}
                  className={`min-h-[30px] rounded-md border px-2.5 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                    showExamScopeOnly
                      ? 'border-brand-600 bg-brand-600 text-white'
                      : 'border-border-strong bg-surface text-ink hover:bg-surface-muted'
                  }`}
                >
                  {showExamScopeOnly ? '範囲のみ表示中' : '範囲のみ表示'}
                </button>
                <button
                  type="button"
                  aria-expanded={showScopeShare}
                  aria-controls="exam-scope-share-panel"
                  onClick={() => setShowScopeShare((prev) => !prev)}
                  className="inline-flex min-h-[30px] items-center gap-1 rounded-md border border-border-subtle bg-surface px-2.5 text-[11px] font-semibold text-ink-secondary transition-colors hover:border-border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
                >
                  <Share2 className="h-3 w-3" aria-hidden="true" />
                  範囲を共有
                </button>
              </>
            ) : (
              <span className="text-ink-muted">しおりボタンでテスト範囲をピン留め</span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <Link
              href="/practice/print"
              className="inline-flex min-h-[30px] shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-border-subtle bg-surface px-2.5 text-[11px] font-semibold text-ink-secondary transition-colors hover:border-border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
            >
              <Printer className="h-3 w-3" aria-hidden="true" />
              弱点プリント
            </Link>
            <Link
              href="/practice/mock-test"
              className="inline-flex min-h-[30px] shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-border-subtle bg-surface px-2.5 text-[11px] font-semibold text-ink-secondary transition-colors hover:border-border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
            >
              <ClipboardCheck className="h-3 w-3" aria-hidden="true" />
              5問ミニテスト
            </Link>
            <button
              type="button"
              aria-expanded={showDatePicker}
              onClick={() => setShowDatePicker((prev) => !prev)}
              className={`inline-flex min-h-[30px] items-center gap-1 rounded-md border px-2.5 text-[11px] font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                examCountdown
                  ? 'border-brand-600/35 bg-brand-50 text-brand-700'
                  : 'border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink'
              }`}
            >
              <CalendarDays className="h-3 w-3" aria-hidden="true" />
              {examCountdown ? examCountdown.label : 'テスト日を設定'}
            </button>
            <AddToHomeButton variant="pill" />
            {pinnedUnitIds.length > 0 ? (
              <button
                type="button"
                onClick={handleClearExamScope}
                className="min-h-[28px] shrink-0 rounded px-2 text-[11px] font-semibold text-ink-muted hover:bg-surface-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
              >
                範囲をクリア
              </button>
            ) : null}
          </div>
        </div>

        {showDatePicker ? (
          <div className="flex flex-wrap items-center gap-2 border-t border-border-subtle pt-2.5">
            <label
              htmlFor="exam-date-input"
              className="text-[11px] font-semibold text-ink-secondary"
            >
              テスト予定日（この端末にだけ保存）
            </label>
            <input
              id="exam-date-input"
              type="date"
              value={examDate ?? ''}
              onChange={(e) => handleChangeExamDate(e.target.value)}
              className="min-h-[36px] rounded-md border border-border-strong bg-surface px-2.5 text-xs text-ink focus:border-brand-600 focus:outline-none focus:ring-1 focus:ring-brand-600"
            />
            {examDate ? (
              <>
                <button
                  type="button"
                  onClick={handleDownloadExamIcs}
                  className="inline-flex min-h-[32px] items-center gap-1 rounded-md border border-brand-600/30 bg-brand-50 px-2.5 text-[11px] font-semibold text-brand-700 transition-colors hover:bg-brand-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
                >
                  <CalendarPlus className="h-3 w-3" aria-hidden="true" />
                  カレンダーに復習メモを入れる
                </button>
                <button
                  type="button"
                  onClick={() => handleChangeExamDate('')}
                  className="min-h-[30px] rounded px-2 text-[11px] font-semibold text-ink-muted hover:bg-surface-muted hover:text-ink"
                >
                  日付を消す
                </button>
              </>
            ) : null}
            {icsStatus ? (
              <output className="w-full text-[11px] text-ink-secondary">{icsStatus}</output>
            ) : null}
          </div>
        ) : null}

        {showScopeShare && pinnedUnitIds.length > 0 ? (
          <div
            id="exam-scope-share-panel"
            className="space-y-2 border-t border-border-subtle pt-2.5"
          >
            <ShareBar
              content={scopeShareContent}
              label={`テスト範囲 ${scopeShareCount}単元を友達・クラスへシェア`}
              note={
                pinnedUnitIds.length > MAX_SHARED_SCOPE_UNITS
                  ? `リンクを短く保つため、最初の${MAX_SHARED_SCOPE_UNITS}単元を含めています（進捗・メモは含みません）。`
                  : '相手の進捗やメモは混ざらず、単元リストとテスト予定日だけを共有します。'
              }
            />
          </div>
        ) : null}
      </div>

      {/* Crisp flat filter surface */}
      <div className="space-y-3 rounded-xl border border-border-subtle bg-surface p-3.5 sm:p-4">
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
            placeholder="検索（例：一次関数・オーム・明治）"
            className="min-h-[42px] w-full rounded-lg border border-border-subtle bg-canvas pl-10 pr-10 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:bg-surface focus:outline-none focus:ring-1 focus:ring-ink sm:text-sm"
          />
          {query.length > 0 ? (
            <button
              type="button"
              onClick={() => applyFilters({ query: '' })}
              aria-label="検索キーワードをクリア"
              className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded text-ink-muted hover:bg-surface-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </form>

        {/* Subject underline tabs with fade cue on narrow mobile */}
        <div className="relative border-b border-border-subtle">
          <div
            role="tablist"
            aria-label="教科で絞り込み"
            className="no-scrollbar flex gap-4 overflow-x-auto pr-7 sm:flex-wrap sm:gap-5 sm:overflow-visible sm:pr-0"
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
                  className={`relative min-h-[38px] shrink-0 whitespace-nowrap px-0.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                    selected ? 'text-ink' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {opt.label}
                  <span className="ml-1 tabular-nums text-[11px] font-normal text-ink-muted">
                    ({subjectCounts[opt.value]})
                  </span>
                  {selected ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-ink"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-surface to-transparent sm:hidden"
          />
        </div>

        {/* Grade segmented bar */}
        <div
          role="tablist"
          aria-label="学年で絞り込み"
          className="grid grid-cols-4 gap-1 rounded-lg bg-surface-muted p-1"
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
                className={`flex min-h-[42px] flex-col items-center justify-center rounded-md px-1 py-1 text-xs font-semibold leading-tight transition-colors sm:min-h-[38px] sm:flex-row sm:gap-1 sm:px-2 sm:text-[13px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                  selected
                    ? 'bg-surface text-ink shadow-[var(--shadow-card)]'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                <span className="whitespace-nowrap">{opt.label}</span>
                <span className="tabular-nums text-[10px] font-normal text-ink-muted sm:text-[11px]">
                  ({gradeCounts[opt.value]})
                </span>
              </button>
            );
          })}
        </div>

        {/* Collapsible advanced filters */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <button
            type="button"
            aria-expanded={showAdvanced}
            aria-controls="library-advanced-filters"
            onClick={() => setShowAdvanced((prev) => !prev)}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-1 text-xs font-semibold text-ink-secondary transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            詳細絞り込み（分野・観点・進捗）
            {advancedActiveCount > 0 ? (
              <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded bg-ink px-1 text-[10px] font-semibold tabular-nums text-white">
                {advancedActiveCount}
              </span>
            ) : null}
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${showAdvanced ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          {!showAdvanced && advancedActiveCount > 0 ? (
            <div className="flex flex-wrap items-center gap-1.5">
              {category !== 'all' ? (
                <button
                  type="button"
                  onClick={() => applyFilters({ category: 'all' })}
                  className="inline-flex min-h-[26px] items-center gap-1 rounded bg-surface-muted px-2 text-[11px] font-semibold text-ink"
                >
                  {category}
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              ) : null}
              {aspect !== 'all' ? (
                <button
                  type="button"
                  onClick={() => applyFilters({ aspect: 'all' })}
                  className="inline-flex min-h-[26px] items-center gap-1 rounded bg-brand-50 px-2 text-[11px] font-semibold text-brand-700"
                >
                  {ASPECT_LABELS[aspect]}
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              ) : null}
              {progressFilter !== 'all' ? (
                <button
                  type="button"
                  onClick={() => applyFilters({ progressFilter: 'all' })}
                  className="inline-flex min-h-[26px] items-center gap-1 rounded bg-vermilion-50 px-2 text-[11px] font-semibold text-vermilion-700"
                >
                  {progressFilter === 'needs_review' ? '要復習' : 'クリア済'}
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          ) : null}
        </div>

        {showAdvanced ? (
          <div
            id="library-advanced-filters"
            className="whyly-card-enter space-y-2.5 border-t border-border-subtle pt-3"
          >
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
                    className={`min-h-[32px] shrink-0 whitespace-nowrap rounded-md border px-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                      active
                        ? 'border-ink bg-ink text-white'
                        : 'border-border-subtle bg-canvas text-ink-secondary hover:border-border-strong hover:text-ink'
                    }`}
                  >
                    {cat === 'all' ? '全分野' : cat}
                  </button>
                );
              })}
            </fieldset>

            <fieldset className="flex flex-wrap items-center gap-1.5 border-t border-border-subtle/70 pt-2.5">
              <legend className="sr-only">観点で絞り込み</legend>
              {ASPECT_FILTER_OPTIONS.map((opt) => {
                const active = aspect === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => applyFilters({ aspect: opt.value })}
                    className={`min-h-[32px] shrink-0 whitespace-nowrap rounded-md border px-2.5 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                      active
                        ? 'border-brand-600 bg-brand-600 text-white'
                        : 'border-border-subtle bg-canvas text-ink-secondary hover:border-border-strong hover:text-ink'
                    }`}
                  >
                    {opt.label}
                    <span
                      className={`ml-1 tabular-nums font-normal ${active ? 'text-brand-100' : 'text-ink-muted'}`}
                    >
                      ({aspectCounts[opt.value]})
                    </span>
                  </button>
                );
              })}
            </fieldset>

            <fieldset className="flex flex-wrap items-center gap-1.5 border-t border-border-subtle/70 pt-2.5">
              <legend className="sr-only">学習状況で絞り込み</legend>
              {PROGRESS_FILTER_OPTIONS.map((opt) => {
                const active = progressFilter === opt.value;
                const isReview = opt.value === 'needs_review';
                const activeClass = isReview
                  ? 'border-vermilion-600 bg-vermilion-600 text-white'
                  : 'border-insight-600 bg-insight-600 text-white';
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => applyFilters({ progressFilter: opt.value })}
                    className={`min-h-[32px] shrink-0 whitespace-nowrap rounded-md border px-2.5 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                      active
                        ? activeClass
                        : 'border-border-subtle bg-canvas text-ink-secondary hover:border-border-strong hover:text-ink'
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
        <div className="flex flex-wrap items-center gap-1.5">
          {hasActiveFilter && filtered.length > 0 ? (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[32px] items-center gap-1 rounded px-2 font-semibold text-brand-700 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              絞り込みをリセット
            </button>
          ) : null}
          <button
            type="button"
            aria-expanded={showSharePanel}
            aria-controls="library-share-panel"
            onClick={() => setShowSharePanel((prev) => !prev)}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-md border border-border-subtle bg-surface px-2.5 text-xs font-semibold text-ink-secondary transition-colors hover:border-border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
          >
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            この一覧をシェア
          </button>
        </div>
      </div>

      {showSharePanel ? (
        <div
          id="library-share-panel"
          className="whyly-card-enter rounded-lg border border-border-subtle bg-surface p-3.5"
        >
          <ShareBar
            content={buildLibraryShareContent(currentFilters, filtered.length)}
            label="共有リンク（教科・学年・分野・観点のみ）"
            note="あなたの学習状況（要復習・クリア済）や検索語はリンクに含まれません。"
          />
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <output className="block rounded-xl border border-dashed border-border-strong bg-surface p-8 text-center">
          <Compass
            className="mx-auto h-8 w-8 text-ink-muted"
            strokeWidth={1.6}
            aria-hidden="true"
          />
          <p className="mt-3 text-sm font-bold text-ink">
            条件に一致する問題が見つかりませんでした
          </p>
          <p className="mt-1 text-xs text-ink-secondary">
            検索キーワードや絞り込みをリセットするか、「質問する」から自由に入力できます。
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-ink px-5 text-xs font-semibold text-white hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            絞り込みをリセット
          </button>
        </output>
      ) : (
        <div className="space-y-4">
          <SampleProblemGrid
            samples={visibleItems}
            progressBySampleId={liveProgress}
            pinnedUnitIds={pinnedUnitSet}
            onTogglePinUnit={handleTogglePinUnit}
          />
          {remainingCount > 0 ? (
            <button
              type="button"
              onClick={() => setVisibleLimit((prev) => prev + LOAD_MORE_STEP)}
              className="flex min-h-[44px] w-full items-center justify-center rounded-lg border border-border-strong bg-surface px-4 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-surface-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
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
          className="fixed bottom-20 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-strong bg-surface text-ink shadow-[var(--shadow-float)] transition-colors hover:bg-ink hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 sm:bottom-6 sm:right-6"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
