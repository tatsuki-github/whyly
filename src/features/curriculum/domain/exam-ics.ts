import { formatLocalYmd, isValidExamDate } from '@/features/curriculum/domain/exam-scope';
import { WHYLY_SITE_URL, toSafePublicUrl } from '@/shared/share/share-utils';

export function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r\n|\r|\n/g, '\\n');
}

function addDaysYmd(ymd: string, deltaDays: number): string {
  const [y, m, d] = ymd.split('-').map(Number);
  const utc = new Date(Date.UTC(y ?? 2026, (m ?? 1) - 1, (d ?? 1) + deltaDays));
  return `${utc.getUTCFullYear()}-${String(utc.getUTCMonth() + 1).padStart(2, '0')}-${String(
    utc.getUTCDate(),
  ).padStart(2, '0')}`;
}

function toIcsDateCompact(ymd: string): string {
  return ymd.replace(/-/g, '');
}

/**
 * Generates an RFC 5545 calendar reminder file for 7 days and 2 days before the test date.
 * Zero server storage, zero push permission, zero PII.
 */
export function buildExamReminderIcs(params: {
  readonly examDate: string;
  readonly sharePath?: string;
  readonly unitCount: number;
  readonly todayYmd?: string;
}): string | null {
  if (!isValidExamDate(params.examDate)) return null;
  const todayYmd = params.todayYmd ?? formatLocalYmd();
  const safeUrl = params.sharePath
    ? toSafePublicUrl(params.sharePath)
    : `${WHYLY_SITE_URL}/practice`;
  const scopeLabel = params.unitCount > 0 ? `テスト範囲${params.unitCount}単元` : '学習ライブラリ';

  const reminders: Array<{
    readonly daysBefore: number;
    readonly summary: string;
    readonly body: string;
  }> = [
    {
      daysBefore: 7,
      summary: `ワイリー：テスト1週間前のふりかえり（${scopeLabel}）`,
      body: `つまずいた単元を3問だけ確認しよう：${safeUrl}`,
    },
    {
      daysBefore: 2,
      summary: `ワイリー：テスト2日前の最終確認（${scopeLabel}）`,
      body: `要復習と類題を10分だけ見直そう：${safeUrl}`,
    },
  ];

  const events: string[] = [];
  const dtStamp = `${toIcsDateCompact(todayYmd)}T000000Z`;

  for (const r of reminders) {
    const targetYmd = addDaysYmd(params.examDate, -r.daysBefore);
    if (targetYmd < todayYmd) continue;
    const compact = toIcsDateCompact(targetYmd);
    events.push(
      [
        'BEGIN:VEVENT',
        `UID:whyly-exam-${toIcsDateCompact(params.examDate)}-${r.daysBefore}d@whyly.dev`,
        `DTSTAMP:${dtStamp}`,
        `DTSTART:${compact}T190000`,
        `DTEND:${compact}T191500`,
        `SUMMARY:${escapeIcsText(r.summary)}`,
        `DESCRIPTION:${escapeIcsText(r.body)}`,
        `URL:${safeUrl}`,
        'END:VEVENT',
      ].join('\r\n'),
    );
  }

  if (events.length === 0) return null;

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Whyly//Exam Reminder//JA',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    ...events,
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}
