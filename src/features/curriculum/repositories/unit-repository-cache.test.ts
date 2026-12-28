import type { WhylyDb } from '@/shared/db/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { clearActiveSampleProblemsCache, listActiveSampleProblems } from './unit-repository';

function createFakeCatalogDb(allImpl: () => Promise<unknown[]>) {
  const allSpy = vi.fn(allImpl);
  const db = {
    select: () => ({
      from: () => ({
        innerJoin: () => ({
          orderBy: () => ({
            all: allSpy,
          }),
        }),
      }),
    }),
  } as unknown as WhylyDb;
  return { db, allSpy };
}

const SAMPLE_ROWS = [
  {
    id: 'm1',
    subjectId: 'math',
    unitId: 'u_m1',
    unitTitle: '正負の数',
    gradeLevel: 7,
    domainCategory: '数と式',
    title: '問題1',
    problemText: '本文1',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: null,
    mextAspect: 'thinking',
    difficulty: 1,
    displayOrder: 1,
  },
  {
    id: 's1',
    subjectId: 'science',
    unitId: 'u_s1',
    unitTitle: '密度',
    gradeLevel: 7,
    domainCategory: '物質',
    title: '問題2',
    problemText: '本文2',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: null,
    mextAspect: 'knowledge',
    difficulty: 99,
    displayOrder: 2,
  },
];

describe('listActiveSampleProblems isolate cache', () => {
  afterEach(() => {
    clearActiveSampleProblemsCache();
    vi.useRealTimers();
  });

  it('caches full sample list within TTL and filters/slices in memory', async () => {
    const { db, allSpy } = createFakeCatalogDb(async () => SAMPLE_ROWS);

    const first = await listActiveSampleProblems(db);
    const second = await listActiveSampleProblems(db, 'science');
    const third = await listActiveSampleProblems(db, undefined, 1);

    expect(allSpy).toHaveBeenCalledTimes(1);
    expect(first).toHaveLength(2);
    expect(second.map((r) => r.id)).toEqual(['s1']);
    expect(second[0]?.difficulty).toBe(2);
    expect(third.map((r) => r.id)).toEqual(['m1']);
  });

  it('deduplicates concurrent cold-start queries', async () => {
    const { db, allSpy } = createFakeCatalogDb(async () => {
      await new Promise((resolve) => setTimeout(resolve, 15));
      return SAMPLE_ROWS;
    });

    const results = await Promise.all([
      listActiveSampleProblems(db),
      listActiveSampleProblems(db, 'math'),
      listActiveSampleProblems(db, 'science'),
    ]);

    expect(allSpy).toHaveBeenCalledTimes(1);
    expect(results[0]).toHaveLength(2);
    expect(results[1]).toHaveLength(1);
    expect(results[2]).toHaveLength(1);
  });

  it('refreshes after TTL expires and never caches rejected queries', async () => {
    vi.useFakeTimers();
    let attempt = 0;
    const { db, allSpy } = createFakeCatalogDb(async () => {
      attempt += 1;
      if (attempt === 1) throw new Error('transient d1 error');
      return SAMPLE_ROWS;
    });

    await expect(listActiveSampleProblems(db)).rejects.toThrow('transient d1 error');
    const recovered = await listActiveSampleProblems(db);
    expect(recovered).toHaveLength(2);
    expect(allSpy).toHaveBeenCalledTimes(2);

    vi.advanceTimersByTime(10 * 60 * 1000 + 1);
    await listActiveSampleProblems(db);
    expect(allSpy).toHaveBeenCalledTimes(3);
  });
});
