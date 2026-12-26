import { SUBJECT_IDS, type SubjectId } from '@/features/curriculum/domain/subjects';
import type { SessionHistoryItem } from '@/features/history/repositories/history-repository';

export type SubjectFilterValue = 'all' | SubjectId;

export function isSubjectFilterValue(value: unknown): value is SubjectFilterValue {
  if (value === 'all') return true;
  return typeof value === 'string' && (SUBJECT_IDS as readonly string[]).includes(value);
}

export function filterHistoryBySubject(
  items: readonly SessionHistoryItem[],
  subject: SubjectFilterValue,
): readonly SessionHistoryItem[] {
  if (subject === 'all') return [...items];
  return items.filter((item) => item.subjectId === subject);
}

export function countHistoryBySubject(
  items: readonly SessionHistoryItem[],
): Readonly<Record<SubjectFilterValue, number>> {
  const counts: Record<SubjectFilterValue, number> = {
    all: items.length,
    math: 0,
    english: 0,
    science: 0,
    social: 0,
    japanese: 0,
  };
  for (const item of items) {
    if (item.subjectId in counts) {
      counts[item.subjectId] += 1;
    }
  }
  return counts;
}
