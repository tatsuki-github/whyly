'use client';

import { SampleProblemGrid } from '@/features/curriculum/components/SampleProblemGrid';
import { selectHomeDemoSamples } from '@/features/curriculum/domain/home-demo';
import { SUBJECT_LIST, type SubjectId } from '@/features/curriculum/domain/subjects';
import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';
import { useRef, useState } from 'react';

const SUBJECT_DOT_CLASS: Readonly<Record<SubjectId, string>> = {
  math: 'bg-brand-500',
  english: 'bg-sky-500',
  science: 'bg-emerald-500',
  social: 'bg-amber-500',
  japanese: 'bg-rose-500',
};

export function HomeDemoShowcase({ samples }: { samples: readonly SampleProblemRecord[] }) {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>('math');
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const visibleSamples = selectHomeDemoSamples(samples, selectedSubject);

  function handleKeyDown(event: React.KeyboardEvent, idx: number): void {
    const count = SUBJECT_LIST.length;
    let nextIdx: number | null = null;
    if (event.key === 'ArrowRight') nextIdx = (idx + 1) % count;
    if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + count) % count;
    if (event.key === 'Home') nextIdx = 0;
    if (event.key === 'End') nextIdx = count - 1;
    if (nextIdx === null) return;

    event.preventDefault();
    const nextSubject = SUBJECT_LIST[nextIdx];
    if (!nextSubject) return;
    setSelectedSubject(nextSubject.id);
    tabRefs.current[nextSubject.id]?.focus();
  }

  return (
    <div className="space-y-4">
      <div role="tablist" aria-label="体験する教科を選ぶ" className="flex flex-wrap gap-1.5">
        {SUBJECT_LIST.map((subject, idx) => {
          const active = selectedSubject === subject.id;
          return (
            <button
              key={subject.id}
              ref={(el) => {
                tabRefs.current[subject.id] = el;
              }}
              id={`home-demo-tab-${subject.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`home-demo-panel-${subject.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setSelectedSubject(subject.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-4 text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                active
                  ? 'border-brand-600 bg-brand-600 text-white shadow-sm'
                  : 'border-border-subtle bg-surface text-ink-secondary hover:border-brand-300 hover:text-ink'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${active ? 'bg-white' : SUBJECT_DOT_CLASS[subject.id]}`}
              />
              {subject.shortName}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`home-demo-panel-${selectedSubject}`}
        aria-labelledby={`home-demo-tab-${selectedSubject}`}
        className="whyly-card-enter"
        key={selectedSubject}
      >
        <SampleProblemGrid samples={visibleSamples} />
      </div>
    </div>
  );
}
