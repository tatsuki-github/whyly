import type { SessionHistoryItem } from '@/features/history/repositories/history-repository';
import { describe, expect, it } from 'vitest';
import { pickResumeSession } from './resume-banner';

function makeItem(
  id: string,
  maxRevealedStep: number,
  latestUnderstanding: SessionHistoryItem['latestUnderstanding'],
): SessionHistoryItem {
  return {
    id,
    problemText: `問題 ${id}`,
    unitId: `u_${id}`,
    unitTitle: `単元 ${id}`,
    subjectId: 'math',
    gradeLevel: 8,
    stuckType: 'stuck_midway',
    inputMode: 'sample',
    maxRevealedStep,
    revealedAnswerPath: false,
    latestUnderstanding,
    createdAt: '2026-12-27T00:00:00.000Z',
  };
}

describe('pickResumeSession', () => {
  it('returns null when there are no sessions or everything is completed smoothly', () => {
    expect(pickResumeSession([])).toBeNull();
    expect(pickResumeSession([makeItem('a', 5, 'mastered'), makeItem('b', 5, null)])).toBeNull();
  });

  it('prefers latest unfinished session over needs_review', () => {
    expect(pickResumeSession([makeItem('a', 5, 'needs_review'), makeItem('b', 3, null)])).toEqual({
      sessionId: 'b',
      unitTitle: '単元 b',
      subjectId: 'math',
      maxRevealedStep: 3,
      reason: 'in_progress',
    });
  });

  it('falls back to needs_review when all sessions reached step 5', () => {
    expect(pickResumeSession([makeItem('a', 5, 'needs_review')])).toEqual({
      sessionId: 'a',
      unitTitle: '単元 a',
      subjectId: 'math',
      maxRevealedStep: 5,
      reason: 'needs_review',
    });
  });
});
