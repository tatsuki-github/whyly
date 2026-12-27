import type { SessionHistoryItem } from '@/features/history/repositories/history-repository';

export interface ResumeTarget {
  readonly sessionId: string;
  readonly unitTitle: string;
  readonly subjectId: SessionHistoryItem['subjectId'];
  readonly maxRevealedStep: number;
  readonly reason: 'in_progress' | 'needs_review';
}

export function pickResumeSession(items: readonly SessionHistoryItem[]): ResumeTarget | null {
  const unfinished = items.find((item) => item.maxRevealedStep < 5);
  if (unfinished) {
    return {
      sessionId: unfinished.id,
      unitTitle: unfinished.unitTitle,
      subjectId: unfinished.subjectId,
      maxRevealedStep: unfinished.maxRevealedStep,
      reason: 'in_progress',
    };
  }
  const needsReview = items.find((item) => item.latestUnderstanding === 'needs_review');
  if (needsReview) {
    return {
      sessionId: needsReview.id,
      unitTitle: needsReview.unitTitle,
      subjectId: needsReview.subjectId,
      maxRevealedStep: needsReview.maxRevealedStep,
      reason: 'needs_review',
    };
  }
  return null;
}
