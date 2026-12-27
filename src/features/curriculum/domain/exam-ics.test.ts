import { describe, expect, it } from 'vitest';
import { buildExamReminderIcs, escapeIcsText } from './exam-ics';

describe('exam-ics calendar reminder', () => {
  it('escapes RFC 5545 reserved characters and newlines', () => {
    expect(escapeIcsText('テスト, 数学; 確認\\1\n改行')).toBe('テスト\\, 数学\\; 確認\\\\1\\n改行');
  });

  it('builds 7-day and 2-day reminder events with CRLF and safe whyly.dev URLs', () => {
    const ics = buildExamReminderIcs({
      examDate: '2027-01-20',
      sharePath: '/scope?units=j2_linear_function,sci_j1_pressure&exam=2027-01-20',
      unitCount: 2,
      todayYmd: '2027-01-01',
    });
    expect(ics).not.toBeNull();
    expect(ics).toContain('BEGIN:VCALENDAR\r\n');
    expect(ics).toContain('DTSTART:20270113T190000\r\n');
    expect(ics).toContain('DTSTART:20270118T190000\r\n');
    expect(ics).toContain(
      'URL:https://whyly.dev/scope?units=j2_linear_function,sci_j1_pressure&exam=2027-01-20',
    );
    expect(ics).toContain('テスト範囲2単元');
  });

  it('skips past reminder dates and returns null when exam is invalid or already passed', () => {
    const onlyTwoDay = buildExamReminderIcs({
      examDate: '2027-01-20',
      unitCount: 0,
      todayYmd: '2027-01-16',
    });
    expect(onlyTwoDay).not.toContain('DTSTART:20270113T190000');
    expect(onlyTwoDay).toContain('DTSTART:20270118T190000');
    expect(onlyTwoDay).toContain('URL:https://whyly.dev/practice');

    expect(
      buildExamReminderIcs({
        examDate: '2027-01-20',
        unitCount: 1,
        todayYmd: '2027-01-19',
      }),
    ).toBeNull();
    expect(
      buildExamReminderIcs({
        examDate: 'invalid',
        unitCount: 1,
        todayYmd: '2027-01-01',
      }),
    ).toBeNull();
  });

  it('rejects foreign URLs and falls back to whyly.dev root', () => {
    const ics = buildExamReminderIcs({
      examDate: '2027-01-20',
      sharePath: 'https://evil.example/phish',
      unitCount: 1,
      todayYmd: '2027-01-01',
    });
    expect(ics).toContain('URL:https://whyly.dev/');
    expect(ics).not.toContain('evil.example');
  });
});
