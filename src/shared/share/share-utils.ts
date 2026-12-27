import { formatGradeLabel } from '@/features/curriculum/domain/dag';
import {
  ASPECT_LABELS,
  type PracticeFilterState,
  buildPracticeSearchParams,
} from '@/features/curriculum/domain/practice-filter';
import { type SubjectId, getSubjectMeta } from '@/features/curriculum/domain/subjects';

export const WHYLY_SITE_URL = 'https://whyly.dev';
const DEFAULT_SHARE_TITLE = 'ワイリー（Whyly）｜中学5教科の「なぜ？」をほどく学習ノート';
const SAFE_SAMPLE_ID_REGEX = /^[a-zA-Z0-9_-]{1,80}$/;

export interface ShareContent {
  readonly title: string;
  readonly text: string;
  readonly url: string;
}

export type ProblemShareMode = 'challenge' | 'explained' | 'twin_solved';

export function isValidSampleProblemId(id: string): boolean {
  return SAFE_SAMPLE_ID_REGEX.test(id);
}

/**
 * Only allow relative paths on whyly.dev (blocks open redirects & foreign hosts).
 */
export function toSafePublicUrl(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) {
    return `${WHYLY_SITE_URL}/`;
  }
  try {
    const parsed = new URL(path, WHYLY_SITE_URL);
    if (parsed.origin !== WHYLY_SITE_URL) {
      return `${WHYLY_SITE_URL}/`;
    }
    return parsed.toString();
  } catch {
    return `${WHYLY_SITE_URL}/`;
  }
}

/**
 * Builds a shareable /practice URL keeping public curriculum filters only.
 * Strips personal progress status (e.g. needs_review) and free-text query (possible PII).
 */
export function buildLibraryShareUrl(filters: PracticeFilterState): string {
  const params = buildPracticeSearchParams({
    ...filters,
    progressFilter: 'all',
    query: '',
  });
  const qs = params.toString();
  return toSafePublicUrl(qs.length > 0 ? `/practice?${qs}` : '/practice');
}

export function buildHomeShareContent(unitCount = 168, problemCount = 504): ShareContent {
  return {
    title: DEFAULT_SHARE_TITLE,
    text: `答えを写さず、「なぜそうなるか」を自分の言葉で説明できる中学5教科AIノート『ワイリー』（全${unitCount}単元・${problemCount}問／ログイン不要） #ワイリー #Whyly`,
    url: `${WHYLY_SITE_URL}/`,
  };
}

export function buildLibraryShareContent(
  filters: PracticeFilterState,
  matchedCount: number,
): ShareContent {
  const url = buildLibraryShareUrl(filters);
  const parts: string[] = [];
  if (filters.subject !== 'all') {
    parts.push(getSubjectMeta(filters.subject).name);
  } else {
    parts.push('中学5教科');
  }
  if (filters.grade !== 'all') {
    parts.push(formatGradeLabel(filters.grade));
  }
  if (filters.category !== 'all') {
    parts.push(filters.category);
  }
  if (filters.aspect !== 'all') {
    parts.push(ASPECT_LABELS[filters.aspect]);
  }
  const scope = parts.join('・');
  return {
    title: `${scope}｜ワイリー 学習ライブラリ`,
    text: `${scope}（${matchedCount}問）の「なぜ？」を図解と類題で学べる『ワイリー』学習ライブラリ。ログイン不要ですぐ試せます！ #ワイリー #Whyly`,
    url,
  };
}

export function buildProblemShareContent(params: {
  readonly id: string;
  readonly subjectId: SubjectId;
  readonly gradeLevel: number | null;
  readonly title: string;
  readonly mode?: ProblemShareMode;
}): ShareContent {
  const safeUrl = isValidSampleProblemId(params.id)
    ? toSafePublicUrl(`/p/${encodeURIComponent(params.id)}`)
    : `${WHYLY_SITE_URL}/`;
  const subjectName = getSubjectMeta(params.subjectId).name;
  const gradeLabel = params.gradeLevel !== null ? formatGradeLabel(params.gradeLevel) : null;
  const label = `${subjectName}${gradeLabel ? `（${gradeLabel}）` : ''}「${params.title}」`;
  const mode = params.mode ?? 'challenge';

  const body =
    mode === 'twin_solved'
      ? `${label}の『なぜ？』を腹落ちさせて、類題も答えを見ずに自力クリア！ #ワイリー #Whyly`
      : mode === 'explained'
        ? `${label}の『なぜ？』を自分の言葉で説明できた！答えを見ずに1分で試せます。 #ワイリー #Whyly`
        : `${label}｜答えを見ずに「なぜ？」から解きほぐす1分カード。 #ワイリー #Whyly`;

  return {
    title: `${params.title}｜${subjectName}${gradeLabel ? `・${gradeLabel}` : ''}｜ワイリー`,
    text: body,
    url: safeUrl,
  };
}

export function buildUnitShareContent(params: {
  readonly unitId: string;
  readonly subjectId: SubjectId;
  readonly gradeBadge: string;
  readonly title: string;
  readonly problemCount: number;
}): ShareContent {
  const safeUrl = /^[a-z0-9_]{1,64}$/.test(params.unitId)
    ? toSafePublicUrl(`/u/${encodeURIComponent(params.unitId)}`)
    : `${WHYLY_SITE_URL}/`;
  const subjectName = getSubjectMeta(params.subjectId).name;
  return {
    title: `${params.title}｜${subjectName}・${params.gradeBadge}｜ワイリー`,
    text: `${subjectName}（${params.gradeBadge}）「${params.title}」の30秒おさらい＆解説カード${params.problemCount}問。答えを見ずに「なぜ？」から学べます。 #ワイリー #Whyly`,
    url: safeUrl,
  };
}

export function buildExamScopeShareContent(params: {
  readonly path: string;
  readonly unitCount: number;
  readonly daysLeft?: number | null;
}): ShareContent {
  const safeUrl = toSafePublicUrl(params.path);
  const countLabel = `テスト範囲 ${params.unitCount}単元`;
  const countdownText =
    typeof params.daysLeft === 'number' && params.daysLeft > 0
      ? `（あと${params.daysLeft}日）`
      : params.daysLeft === 0
        ? '（今日がテスト日）'
        : '';
  return {
    title: `${countLabel}${countdownText}｜ワイリー テスト範囲まとめ`,
    text: `今回の${countLabel}${countdownText}をまとめて復習できるリンクです。答えを見ずに「なぜ？」から確認できます。 #ワイリー #Whyly`,
    url: safeUrl,
  };
}

export function buildSessionShareContent(params: {
  readonly subjectId: SubjectId;
  readonly gradeLevel: number | null;
  readonly unitTitle: string | null;
  readonly sampleProblemId?: string | null;
  readonly sampleTitle?: string | null;
  readonly twinSolved: boolean;
}): ShareContent {
  if (
    params.sampleProblemId &&
    params.sampleTitle &&
    isValidSampleProblemId(params.sampleProblemId)
  ) {
    return buildProblemShareContent({
      id: params.sampleProblemId,
      subjectId: params.subjectId,
      gradeLevel: params.gradeLevel,
      title: params.sampleTitle,
      mode: params.twinSolved ? 'twin_solved' : 'explained',
    });
  }

  const subjectName = getSubjectMeta(params.subjectId).name;
  const search = new URLSearchParams({ subject: params.subjectId });
  if (params.gradeLevel === 7 || params.gradeLevel === 8 || params.gradeLevel === 9) {
    search.set('grade', String(params.gradeLevel));
  }
  const gradeLabel = params.gradeLevel !== null ? formatGradeLabel(params.gradeLevel) : null;
  const unitLabel = params.unitTitle
    ? `${subjectName}${gradeLabel ? `（${gradeLabel}）` : ''}「${params.unitTitle}」`
    : `${subjectName}${gradeLabel ? `（${gradeLabel}）` : ''}`;

  const achievement = params.twinSolved
    ? 'の『なぜ？』を腹落ちさせて、類題も答えを見ずに自力クリア！'
    : 'の『なぜ？』を自分の言葉で説明できた！';

  return {
    title: DEFAULT_SHARE_TITLE,
    text: `${unitLabel}${achievement} 答えを写さない学習ノート『ワイリー』 #ワイリー #Whyly`,
    url: toSafePublicUrl(`/practice?${search.toString()}`),
  };
}

export function buildSummaryShareContent(params: {
  readonly weeklySessionCount: number;
  readonly explainedCount: number;
  readonly twinSolvedCount: number;
}): ShareContent {
  if (params.weeklySessionCount <= 0) {
    return buildHomeShareContent();
  }
  const details: string[] = [`「なぜ？」に${params.weeklySessionCount}回`];
  if (params.explainedCount > 0) {
    details.push(`自分の言葉で${params.explainedCount}問説明`);
  }
  if (params.twinSolvedCount > 0) {
    details.push(`類題を${params.twinSolvedCount}問自力クリア`);
  }
  return {
    title: DEFAULT_SHARE_TITLE,
    text: `今週の学習ノート：${details.join('・')}できました。答えを写さない中学5教科AI『ワイリー』 #ワイリー #Whyly`,
    url: `${WHYLY_SITE_URL}/`,
  };
}

export function buildXIntentUrl(content: ShareContent): string {
  const url = new URL('https://twitter.com/intent/tweet');
  url.searchParams.set('text', content.text);
  url.searchParams.set('url', content.url);
  return url.toString();
}

export function buildLineShareUrl(content: ShareContent): string {
  const url = new URL('https://social-plugins.line.me/lineit/share');
  url.searchParams.set('url', content.url);
  url.searchParams.set('text', content.text);
  return url.toString();
}
