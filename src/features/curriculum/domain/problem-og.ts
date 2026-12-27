import { formatGradeLabel } from '@/features/curriculum/domain/dag';
import { ASPECT_LABELS, DIFFICULTY_LABELS } from '@/features/curriculum/domain/practice-filter';
import { type SubjectId, getSubjectMeta } from '@/features/curriculum/domain/subjects';
import type {
  MextAspect,
  ProblemDifficulty,
} from '@/features/curriculum/repositories/unit-repository';
import { isValidSampleProblemId } from '@/shared/share/share-utils';

export const PROBLEM_OG_WIDTH = 1200;
export const PROBLEM_OG_HEIGHT = 630;
export const PROBLEM_OG_PATH_PREFIX = '/og/p';
export const FALLBACK_OG_IMAGE_PATH = '/og-image.png';
export const PROBLEM_OG_TEMPLATE_VERSION = 'v1';

interface OgSubjectPalette {
  readonly accent: string;
  readonly badgeBg: string;
  readonly badgeBorder: string;
  readonly badgeText: string;
}

const SUBJECT_OG_PALETTES: Readonly<Record<SubjectId, OgSubjectPalette>> = {
  math: {
    accent: '#1d4d77',
    badgeBg: '#eef3f7',
    badgeBorder: '#b5cbe0',
    badgeText: '#163b5c',
  },
  english: {
    accent: '#1d5e63',
    badgeBg: '#eaf3f3',
    badgeBorder: '#a9cecf',
    badgeText: '#15464a',
  },
  science: {
    accent: '#225c3e',
    badgeBg: '#edf5f0',
    badgeBorder: '#b4d3c1',
    badgeText: '#17422c',
  },
  social: {
    accent: '#805015',
    badgeBg: '#f8f1e4',
    badgeBorder: '#dfc7a0',
    badgeText: '#623d10',
  },
  japanese: {
    accent: '#8d3328',
    badgeBg: '#f8eeec',
    badgeBorder: '#dfb8b3',
    badgeText: '#6d251d',
  },
};

export interface ProblemOgCardInput {
  readonly subjectId: SubjectId;
  readonly gradeLevel: number;
  readonly unitTitle: string;
  readonly mextAspect: MextAspect;
  readonly difficulty: ProblemDifficulty;
  readonly title: string;
  readonly problemText: string;
  readonly iconSvg: string;
}

export function resolveProblemOgImageUrl(sampleId: string | undefined | null): string {
  if (!sampleId || !isValidSampleProblemId(sampleId)) {
    return FALLBACK_OG_IMAGE_PATH;
  }
  return `${PROBLEM_OG_PATH_PREFIX}/${sampleId}.jpg`;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatProblemTextForOg(problemText: string, maxChars = 92): string {
  let text = problemText;
  // Convert common LaTeX constructs into crisp readable plain Unicode text.
  text = text.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '$1/$2');
  text = text.replace(/\\sqrt\{([^{}]+)\}/g, '√$1');
  text = text.replace(/\\text\{([^{}]+)\}/g, '$1');
  text = text.replace(/\\times/g, '×');
  text = text.replace(/\\div/g, '÷');
  text = text.replace(/\\pi/g, 'π');
  text = text.replace(/\\leq?/g, '≦');
  text = text.replace(/\\geq?/g, '≧');
  text = text.replace(/\\neq/g, '≠');
  text = text.replace(/\\pm/g, '±');
  text = text.replace(/\\degree|\^\\circ/g, '°');
  text = text.replace(/\^2(?![0-9])/g, '²');
  text = text.replace(/\^3(?![0-9])/g, '³');
  text = text.replace(/\$/g, '');
  text = text.replace(/\s+/g, ' ').trim();

  const chars = Array.from(text);
  if (chars.length <= maxChars) return text;
  return `${chars
    .slice(0, Math.max(1, maxChars - 1))
    .join('')
    .trimEnd()}…`;
}

export function buildProblemOgCardHtml(input: ProblemOgCardInput): string {
  const subject = getSubjectMeta(input.subjectId);
  const palette = SUBJECT_OG_PALETTES[subject.id];
  const gradeLabel = formatGradeLabel(input.gradeLevel);
  const aspectText = `${ASPECT_LABELS[input.mextAspect]} · ${DIFFICULTY_LABELS[input.difficulty]}`;
  const titleChars = Array.from(input.title).length;
  const titleFontSize = titleChars > 24 ? 38 : titleChars > 18 ? 42 : 46;
  const excerpt = formatProblemTextForOg(input.problemText, 92);

  return `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: ${PROBLEM_OG_WIDTH}px;
    height: ${PROBLEM_OG_HEIGHT}px;
    background: #f7f5f0;
    color: #181715;
    font-family: "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", "Noto Sans JP", sans-serif;
    -webkit-font-smoothing: antialiased;
    font-feature-settings: "palt" 1;
    overflow: hidden;
    position: relative;
  }
  .top-rule {
    position: absolute;
    inset: 0 0 auto 0;
    height: 7px;
    background: #181715;
  }
  .wrap {
    width: 100%;
    height: 100%;
    padding: 48px 66px 40px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    min-width: 0;
  }
  .badges {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
  }
  .subj {
    flex-shrink: 0;
    background: ${palette.badgeBg};
    color: ${palette.badgeText};
    border: 1.5px solid ${palette.badgeBorder};
    padding: 6px 16px;
    border-radius: 6px;
    font-size: 20px;
    font-weight: 700;
    letter-spacing: 0.02em;
  }
  .aspect {
    flex-shrink: 0;
    background: #efece4;
    color: #4d4942;
    padding: 7px 14px;
    border-radius: 6px;
    font-size: 17px;
    font-weight: 600;
  }
  .unit {
    font-size: 18px;
    color: #706a5f;
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .card-stage {
    position: relative;
    margin: 6px 0;
  }
  .sheet-back {
    position: absolute;
    inset: 6px -6px -8px 8px;
    background: #efece4;
    border: 1px solid #d4cdc0;
    border-radius: 12px;
    transform: rotate(-0.9deg);
  }
  .card {
    position: relative;
    background: #ffffff;
    border: 1px solid #c9c2b2;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(24, 23, 21, 0.05), 0 14px 32px -16px rgba(24, 23, 21, 0.16);
  }
  .card-stripe {
    height: 5px;
    background: #181715;
  }
  .card-inner {
    padding: 32px 44px 28px;
  }
  .title {
    font-family: "Hiragino Mincho ProN", "Yu Mincho", "Noto Serif JP", Georgia, serif;
    font-size: ${titleFontSize}px;
    font-weight: 700;
    line-height: 1.28;
    letter-spacing: -0.02em;
    color: #181715;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .excerpt {
    margin-top: 20px;
    background: #faf8f4;
    border-left: 4px solid ${palette.accent};
    padding: 14px 24px;
    font-size: 24px;
    line-height: 42px;
    color: #2d2a26;
    background-image: repeating-linear-gradient(
      to bottom,
      transparent,
      transparent 41px,
      rgba(24, 23, 21, 0.07) 41px,
      rgba(24, 23, 21, 0.07) 42px
    );
    background-position: 0 13px;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    max-height: 154px;
  }
  .secret {
    margin-top: 20px;
    padding-top: 16px;
    border-top: 1px dashed #d4cdc0;
    font-size: 17px;
    color: #706a5f;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .lock-row {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .secret-pill {
    font-weight: 700;
    color: #181715;
    background: #efece4;
    padding: 5px 14px;
    border-radius: 5px;
    font-size: 15px;
    letter-spacing: 0.02em;
  }
  .foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top: 1px solid #d9d3c5;
    padding-top: 16px;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .brand-mark {
    width: 34px;
    height: 34px;
    display: block;
  }
  .brand-name {
    font-family: "Hiragino Mincho ProN", "Yu Mincho", Georgia, serif;
    font-size: 23px;
    font-weight: 700;
    color: #181715;
  }
  .brand-en {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.18em;
    color: #706a5f;
    margin-left: 8px;
  }
  .domain {
    font-size: 19px;
    font-weight: 700;
    letter-spacing: 0.03em;
    color: #1d4d77;
  }
</style>
</head>
<body>
  <div class="top-rule"></div>
  <div class="wrap">
    <div class="head">
      <div class="badges">
        <span class="subj">${escapeHtml(subject.shortName)} · ${escapeHtml(gradeLabel)}</span>
        <span class="aspect">${escapeHtml(aspectText)}</span>
      </div>
      <span class="unit">${escapeHtml(input.unitTitle)}</span>
    </div>

    <div class="card-stage">
      <div class="sheet-back"></div>
      <div class="card">
        <div class="card-stripe"></div>
        <div class="card-inner">
          <h1 class="title">${escapeHtml(input.title)}</h1>
          <div class="excerpt">${escapeHtml(excerpt)}</div>
          <div class="secret">
            <span class="lock-row">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
              答えの道筋は、ズレ診断と図解を見てから自分のタイミングで開けます
            </span>
            <span class="secret-pill">答えはまだ秘密</span>
          </div>
        </div>
      </div>
    </div>

    <div class="foot">
      <div class="brand">
        <div class="brand-mark">${input.iconSvg}</div>
        <div>
          <span class="brand-name">ワイリー</span><span class="brand-en">WHYLY</span>
        </div>
      </div>
      <span class="domain">whyly.dev</span>
    </div>
  </div>
</body>
</html>`;
}
