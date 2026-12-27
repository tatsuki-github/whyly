import { describe, expect, it } from 'vitest';
import {
  buildHomeEncouragementTips,
  getSummaryPeriodLabel,
  getWeeklyWindow,
} from './weekly-summary';

describe('getSummaryPeriodLabel', () => {
  it('maps summary windows to matching Japanese labels', () => {
    expect(getSummaryPeriodLabel(7)).toBe('今週');
    expect(getSummaryPeriodLabel(30)).toBe('直近30日');
    expect(getSummaryPeriodLabel(90)).toBe('直近90日');
  });
});

describe('getWeeklyWindow', () => {
  it('computes a 7-day UTC window ending at the given timestamp', () => {
    const now = new Date('2026-12-26T12:00:00.000Z');
    const win = getWeeklyWindow(now);
    expect(win.windowStartIso).toBe('2026-12-19T12:00:00.000Z');
    expect(win.windowEndIso).toBe('2026-12-26T12:00:00.000Z');
  });
});

describe('buildHomeEncouragementTips', () => {
  it('returns warm non-judgmental starter tips when there are no sessions this week', () => {
    const tips = buildHomeEncouragementTips({
      weeklySessionCount: 0,
      explainedCount: 0,
      masteredCount: 0,
      twinSolvedCount: 0,
      topStumbleUnits: [],
    });
    expect(tips).toHaveLength(2);
    expect(tips[0]?.message).toContain('1分だけ');
  });

  it('celebrates twin challenge wins and tailors conversation starter to top prerequisite category', () => {
    const tips = buildHomeEncouragementTips({
      weeklySessionCount: 4,
      explainedCount: 3,
      masteredCount: 2,
      twinSolvedCount: 2,
      topStumbleUnits: [
        {
          unitId: 'j1_proportion',
          unitTitle: '比例と座標・グラフ',
          gradeLevel: 7,
          domainCategory: '関数',
          count: 3,
          resolvedCount: 2,
        },
      ],
    });
    expect(tips).toHaveLength(3);
    expect(tips[0]?.message).toContain('2 問クリア');
    expect(tips[1]?.message).toContain('中1「比例と座標・グラフ」');
    expect(tips[2]?.message).toContain('2 問で「友達に説明できるレベル」');
  });

  it('falls back to encouraging first-step praise when learner has not tried mini-teacher yet', () => {
    const tips = buildHomeEncouragementTips({
      weeklySessionCount: 1,
      explainedCount: 0,
      masteredCount: 0,
      twinSolvedCount: 0,
      topStumbleUnits: [
        {
          unitId: 'elem_fraction_calc',
          unitTitle: '分数の通分・約分・四則',
          gradeLevel: 6,
          domainCategory: '数と式',
          count: 1,
          resolvedCount: 0,
        },
      ],
    });
    expect(tips[0]?.message).toContain('1 回');
    expect(tips[1]?.message).toContain('小6「分数の通分・約分・四則」');
  });

  it('uses the selected period label when windowDays is 30 or 90', () => {
    const tips30 = buildHomeEncouragementTips(
      {
        weeklySessionCount: 0,
        explainedCount: 0,
        masteredCount: 0,
        twinSolvedCount: 0,
        topStumbleUnits: [],
      },
      30,
    );
    expect(tips30[0]?.message).toContain('直近30日');
  });
});
