import { describe, expect, it } from 'vitest';
import { detectAndMaskPii } from './pii-guard';

describe('detectAndMaskPii', () => {
  it('masks email addresses and phone numbers', () => {
    const result = detectAndMaskPii('連絡先 yamada@example.com / 090-1234-5678 / 2x + 3 = 11');
    expect(result.hasPotentialPii).toBe(true);
    expect(result.kinds).toEqual(['email', 'phone']);
    expect(result.maskedText).toBe(
      '連絡先 [メールアドレス非表示] / [電話番号非表示] / 2x + 3 = 11',
    );
  });

  it('stays deterministic across consecutive calls (no global regex lastIndex leak)', () => {
    const first = detectAndMaskPii('問題 yamada@example.com 09012345678');
    const second = detectAndMaskPii('途中式 sato@example.jp 03-1234-5678');
    const third = detectAndMaskPii('第三 tanaka@school.ed.jp 080-9876-5432');

    expect(first.hasPotentialPii).toBe(true);
    expect(first.kinds).toEqual(['email', 'phone']);
    expect(second.hasPotentialPii).toBe(true);
    expect(second.kinds).toEqual(['email', 'phone']);
    expect(third.hasPotentialPii).toBe(true);
    expect(third.kinds).toEqual(['email', 'phone']);
  });

  it('does not falsely mask normal math expressions or dates', () => {
    const result = detectAndMaskPii('2026-12-26 の宿題：3x - 5 = 10, 0.5x = 1.5');
    expect(result.hasPotentialPii).toBe(false);
    expect(result.kinds).toEqual([]);
    expect(result.maskedText).toBe('2026-12-26 の宿題：3x - 5 = 10, 0.5x = 1.5');
  });
});
