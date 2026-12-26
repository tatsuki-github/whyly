'use client';

import { SampleProblemGrid } from '@/features/curriculum/components/SampleProblemGrid';
import { selectHomeDemoSamples } from '@/features/curriculum/domain/home-demo';
import { SUBJECT_LIST, type SubjectId } from '@/features/curriculum/domain/subjects';
import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';
import { useRef, useState } from 'react';

const SUBJECT_INK_DOT: Readonly<Record<SubjectId, string>> = {
  math: 'bg-[#1d4d77]',
  english: 'bg-[#1d5e63]',
  science: 'bg-[#225c3e]',
  social: 'bg-[#805015]',
  japanese: 'bg-[#8d3328]',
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
    <div className="space-y-5">
      <div
        role="tablist"
        aria-label="体験する教科を選ぶ"
        className="no-scrollbar flex gap-5 overflow-x-auto border-b border-border-subtle"
      >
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
              className={`relative inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap px-0.5 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                active ? 'text-ink' : 'text-ink-muted hover:text-ink'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full transition-opacity ${SUBJECT_INK_DOT[subject.id]} ${active ? 'opacity-100' : 'opacity-45'}`}
              />
              {subject.shortName}
              {active ? (
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] bg-ink" />
              ) : null}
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
