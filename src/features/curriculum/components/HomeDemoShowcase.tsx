'use client';

import { SampleProblemGrid } from '@/features/curriculum/components/SampleProblemGrid';
import { selectHomeDemoSamples } from '@/features/curriculum/domain/home-demo';
import { SUBJECT_LIST, type SubjectId } from '@/features/curriculum/domain/subjects';
import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';
import { useState } from 'react';

export function HomeDemoShowcase({ samples }: { samples: readonly SampleProblemRecord[] }) {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>('math');
  const visibleSamples = selectHomeDemoSamples(samples, selectedSubject);

  return (
    <div className="space-y-4">
      <div role="tablist" aria-label="体験する教科を選ぶ" className="flex flex-wrap gap-1.5">
        {SUBJECT_LIST.map((subject) => {
          const active = selectedSubject === subject.id;
          return (
            <button
              key={subject.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedSubject(subject.id)}
              className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-full border px-4 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                active
                  ? 'border-brand-600 bg-brand-600 text-white shadow-xs'
                  : 'border-border-subtle bg-surface text-ink-secondary hover:border-brand-300 hover:text-ink'
              }`}
            >
              {subject.shortName}
            </button>
          );
        })}
      </div>

      <div role="tabpanel">
        <SampleProblemGrid samples={visibleSamples} />
      </div>
    </div>
  );
}
