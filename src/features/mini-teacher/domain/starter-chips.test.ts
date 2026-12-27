import { describe, expect, it } from 'vitest';
import { appendStarterChip, getMiniTeacherStarterChips } from './starter-chips';

describe('mini-teacher starter chips', () => {
  it('returns 3 calm starter chips for every supported subject and unknown fallback', () => {
    for (const subject of ['math', 'english', 'science', 'social', 'japanese', 'unknown']) {
      const chips = getMiniTeacherStarterChips(subject);
      expect(chips).toHaveLength(3);
      expect(chips.every((c) => c.length >= 4 && c.length <= 24)).toBe(true);
    }
  });

  it('inserts starter chip cleanly without overwriting existing text or duplicating', () => {
    expect(appendStarterChip('', 'つまり＿＿だから、')).toBe('つまり＿＿だから、');
    expect(appendStarterChip('切片はスタート地点。', 'ポイントは＿＿')).toBe(
      '切片はスタート地点。ポイントは＿＿',
    );
    expect(appendStarterChip('切片はスタート地点', 'ポイントは＿＿')).toBe(
      '切片はスタート地点 ポイントは＿＿',
    );
    expect(appendStarterChip('つまり＿＿だから、', 'つまり＿＿だから、')).toBe(
      'つまり＿＿だから、',
    );
    expect(appendStarterChip('あ'.repeat(495), 'ポイントは＿＿').length).toBe(500);
  });
});
