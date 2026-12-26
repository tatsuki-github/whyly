import type { SessionHistoryItem } from '@/features/history/repositories/history-repository';
import { describe, expect, it } from 'vitest';
import {
  countHistoryBySubject,
  filterHistoryBySubject,
  isSubjectFilterValue,
} from './history-filter';

function makeItem(id: string, subjectId: SessionHistoryItem['subjectId']): SessionHistoryItem {
  return {
    id,
    problemText: `問題 ${id}`,
    unitId: `${subjectId}_unit`,
    unitTitle: `単元 ${id}`,
    subjectId,
    gradeLevel: 7,
    stuckType: 'stuck_midway',
    inputMode: 'sample',
    maxRevealedStep: 3,
    revealedAnswerPath: false,
    latestUnderstanding: null,
    createdAt: '2026-12-26T10:00:00.000Z',
  };
}

describe('history-filter', () => {
  const sampleItems: readonly SessionHistoryItem[] = [
    makeItem('1', 'math'),
    makeItem('2', 'english'),
    makeItem('3', 'math'),
    makeItem('4', 'social'),
  ];

  it('returns all items when filter is "all" without mutating input', () => {
    const snapshot = [...sampleItems];
    expect(filterHistoryBySubject(sampleItems, 'all')).toEqual(snapshot);
    expect(sampleItems).toEqual(snapshot);
  });

  it('filters strictly by subjectId and returns empty array when none match', () => {
    expect(filterHistoryBySubject(sampleItems, 'math').map((i) => i.id)).toEqual(['1', '3']);
    expect(filterHistoryBySubject(sampleItems, 'english').map((i) => i.id)).toEqual(['2']);
    expect(filterHistoryBySubject(sampleItems, 'japanese')).toEqual([]);
  });

  it('counts items per subject accurately including zero-count subjects', () => {
    expect(countHistoryBySubject(sampleItems)).toEqual({
      all: 4,
      math: 2,
      english: 1,
      science: 0,
      social: 1,
      japanese: 0,
    });
  });

  it('validates subject filter values safely', () => {
    expect(isSubjectFilterValue('all')).toBe(true);
    expect(isSubjectFilterValue('english')).toBe(true);
    expect(isSubjectFilterValue('unknown')).toBe(false);
    expect(isSubjectFilterValue(null)).toBe(false);
  });
});
