'use client';

import { SampleProblemGrid } from '@/features/curriculum/components/SampleProblemGrid';
import {
  type DomainCategoryFilter,
  GRADE_FILTER_OPTIONS,
  type GradeFilter,
  SUBJECT_FILTER_OPTIONS,
  type SubjectFilter,
  countByGrade,
  countBySubject,
  filterPracticeProblems,
  getCategoryOptionsForSubject,
} from '@/features/curriculum/domain/practice-filter';
import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';
import { Compass, RotateCcw } from 'lucide-react';
import { useState } from 'react';

export function PracticeGallery({ items }: { items: readonly SampleProblemRecord[] }) {
  const [subject, setSubject] = useState<SubjectFilter>('all');
  const [grade, setGrade] = useState<GradeFilter>('all');
  const [category, setCategory] = useState<DomainCategoryFilter>('all');

  const subjectCounts = countBySubject(items);
  const subjectScoped = filterPracticeProblems(items, 'all', 'all', subject);
  const gradeCounts = countByGrade(subjectScoped);
  const categoryOptions = getCategoryOptionsForSubject(items, subject);
  const filtered = filterPracticeProblems(items, grade, category, subject);

  function handleSelectSubject(next: SubjectFilter): void {
    setSubject(next);
    setCategory('all');
  }

  function handleReset(): void {
    setSubject('all');
    setGrade('all');
    setCategory('all');
  }

  return (
    <div className="space-y-5">
      <div className="space-y-3 rounded-2xl border border-border-subtle bg-surface p-3.5 shadow-xs">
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
                onClick={() => setGrade(opt.value)}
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
        <div className="flex flex-wrap items-center gap-1.5" aria-label="分野で絞り込み">
          {categoryOptions.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat)}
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
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 text-xs text-ink-secondary">
        <span>
          該当 <strong className="text-ink">{filtered.length}</strong>{' '}
          問（すべて事前キャッシュ・応答 約15ms）
        </span>
        {subject !== 'all' || grade !== 'all' || category !== 'all' ? (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-lg px-2 font-semibold text-brand-700 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            リセット
          </button>
        ) : null}
      </div>

      {filtered.length === 0 ? (
        <output className="block rounded-2xl border border-dashed border-border-subtle bg-surface p-8 text-center">
          <Compass className="mx-auto h-9 w-9 text-brand-500" aria-hidden="true" />
          <p className="mt-3 text-sm font-bold text-ink">
            この組み合わせのおすすめ問題はまだ準備中です
          </p>
          <p className="mt-1 text-xs text-ink-secondary">
            別の教科や学年を選ぶか、「質問する」から自分の問題を送ってみてね。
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
        <SampleProblemGrid samples={filtered} />
      )}
    </div>
  );
}
