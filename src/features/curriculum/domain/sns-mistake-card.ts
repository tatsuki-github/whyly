import { getDisplayGradeBadge } from '@/features/curriculum/domain/practice-filter';
import { escapeHtml, formatProblemTextForOg } from '@/features/curriculum/domain/problem-og';
import { type SubjectId, getSubjectMeta } from '@/features/curriculum/domain/subjects';

export const SNS_CARD_WIDTH = 1080;
export const SNS_CARD_HEIGHT = 1350;

export const CURATED_SNS_MISTAKE_IDS: readonly string[] = [
  'sample_j1_signed_sub',
  'sample_j2_linear_func',
  'sample_eng_j1_third_singular',
  'sample_eng_j3_present_perfect',
  'sample_sci_j2_ohms_law',
  'sample_sci_j3_daniell_cell_core',
  'sample_soc_j1_timezone',
  'sample_soc_j2_meiji_restoration',
  'sample_jpn_j1_parts_of_speech',
  'sample_jpn_j3_kanbun',
];

interface SnsPalette {
  readonly accent: string;
  readonly badgeBg: string;
  readonly badgeBorder: string;
  readonly badgeText: string;
}

const SNS_PALETTES: Readonly<Record<SubjectId, SnsPalette>> = {
  math: { accent: '#1d4d77', badgeBg: '#eef3f7', badgeBorder: '#b5cbe0', badgeText: '#163b5c' },
  english: { accent: '#1d5e63', badgeBg: '#eaf3f3', badgeBorder: '#a9cecf', badgeText: '#15464a' },
  science: { accent: '#225c3e', badgeBg: '#edf5f0', badgeBorder: '#b4d3c1', badgeText: '#17422c' },
  social: { accent: '#805015', badgeBg: '#f8f1e4', badgeBorder: '#dfc7a0', badgeText: '#623d10' },
  japanese: { accent: '#8d3328', badgeBg: '#f8eeec', badgeBorder: '#dfb8b3', badgeText: '#6d251d' },
};

export interface SnsMistakeCardInput {
  readonly sampleId: string;
  readonly subjectId: SubjectId;
  readonly unitId: string;
  readonly gradeLevel: number;
  readonly unitTitle: string;
  readonly title: string;
  readonly mistakeText: string;
  readonly keyPointText: string;
  readonly formulaTex: string | null;
  readonly problemText: string;
  readonly iconSvg: string;
}

function formatFormulaPlain(tex: string): string {
  const SUP: Readonly<Record<string, string>> = {
    '0': '⁰',
    '1': '¹',
    '2': '²',
    '3': '³',
    '4': '⁴',
    '5': '⁵',
    '6': '⁶',
    '7': '⁷',
    '8': '⁸',
    '9': '⁹',
    '+': '⁺',
    '-': '⁻',
  };
  const toSup = (s: string) =>
    Array.from(s)
      .map((ch) => SUP[ch] ?? ch)
      .join('');

  let text = formatProblemTextForOg(tex, 80);
  text = text.replace(/\\rightleftharpoons/g, '⇄');
  text = text.replace(/\\rightarrow|\\to/g, '→');
  text = text.replace(/\\leftarrow/g, '←');
  text = text.replace(/\\cdot/g, '·');
  text = text.replace(/\\quad|\\;|\\,|\\!/g, ' ');
  text = text.replace(/\^\{([0-9+\-]+)\}/g, (_, g: string) => toSup(g));
  text = text.replace(/\^([0-9+\-])/g, (_, g: string) => toSup(g));
  text = text.replace(/_\{([^{}]+)\}/g, '$1');
  text = text.replace(/_([0-9a-zA-Z])/g, '$1');
  text = text.replace(/\s+/g, ' ').trim();
  return text;
}

export function buildSnsMistakeCardHtml(input: SnsMistakeCardInput): string {
  const subject = getSubjectMeta(input.subjectId);
  const palette = SNS_PALETTES[subject.id];
  const gradeBadge = getDisplayGradeBadge({ unitId: input.unitId, gradeLevel: input.gradeLevel });
  const titleText = escapeHtml(input.title);
  const unitTitleText = escapeHtml(input.unitTitle);
  const mistakeText = escapeHtml(formatProblemTextForOg(input.mistakeText, 120));
  const keyPointText = escapeHtml(formatProblemTextForOg(input.keyPointText, 165));
  const problemText = escapeHtml(formatProblemTextForOg(input.problemText, 90));
  const formulaPlain = input.formulaTex ? escapeHtml(formatFormulaPlain(input.formulaTex)) : null;
  const titleLen = Array.from(input.title).length;
  const titleFontSize = titleLen > 24 ? 38 : titleLen > 17 ? 42 : 48;

  return `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: ${SNS_CARD_WIDTH}px;
    height: ${SNS_CARD_HEIGHT}px;
    background: #f5f2eb;
    color: #181715;
    font-family: "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", sans-serif;
    display: flex;
    padding: 40px;
  }
  .sheet {
    position: relative;
    width: 100%;
    height: 100%;
    background: #fffdf8;
    border: 2px solid #d9d2c5;
    border-top: 10px solid ${palette.accent};
    border-radius: 26px;
    padding: 44px 48px 36px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-shadow: 0 22px 48px rgba(24, 23, 21, 0.08);
    overflow: hidden;
  }
  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .badges {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .subject-pill {
    background: ${palette.badgeBg};
    border: 2px solid ${palette.badgeBorder};
    color: ${palette.badgeText};
    font-size: 24px;
    font-weight: 700;
    padding: 7px 18px;
    border-radius: 10px;
    letter-spacing: 0.02em;
    white-space: nowrap;
  }
  .series-tag {
    color: #5b554c;
    font-size: 23px;
    font-weight: 700;
    letter-spacing: 0.04em;
    white-space: nowrap;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 26px;
    font-weight: 800;
    color: #181715;
    white-space: nowrap;
  }
  .brand svg { width: 38px; height: 38px; display: block; border-radius: 8px; }
  .unit {
    margin-top: 24px;
    font-size: 22px;
    font-weight: 600;
    color: #6b6459;
  }
  .title {
    margin-top: 12px;
    font-family: "Hiragino Mincho ProN", "Yu Mincho", "Noto Serif JP", serif;
    font-size: ${titleFontSize}px;
    line-height: 1.32;
    font-weight: 700;
    color: #181715;
    letter-spacing: -0.01em;
    text-wrap: balance;
  }
  .problem {
    margin-top: 22px;
    background-image: repeating-linear-gradient(
      to bottom,
      transparent 0,
      transparent 39px,
      #ece6da 39px,
      #ece6da 41px
    );
    background-color: #faf7f0;
    border-left: 6px solid #c9c0b0;
    padding: 15px 24px;
    border-radius: 0 14px 14px 0;
    font-size: 24px;
    line-height: 41px;
    color: #3f3b35;
  }
  .blocks {
    margin-top: 24px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  .card {
    border-radius: 18px;
    padding: 24px 28px;
  }
  .card-mistake {
    background: #fcf1ef;
    border: 2px solid #e6bcb6;
    border-left: 10px solid #a63429;
  }
  .card-tip {
    background: #f1f6f9;
    border: 2px solid #bfd3e3;
    border-left: 10px solid ${palette.accent};
  }
  .card-label {
    font-size: 22px;
    font-weight: 800;
    letter-spacing: 0.04em;
    margin-bottom: 10px;
  }
  .card-mistake .card-label { color: #8d2920; }
  .card-tip .card-label { color: ${palette.badgeText}; }
  .card-body {
    font-size: 26px;
    line-height: 1.54;
    font-weight: 600;
    color: #1e1c18;
  }
  .formula {
    margin-top: 16px;
    background: #ffffff;
    border: 2px dashed ${palette.badgeBorder};
    border-radius: 12px;
    padding: 12px 18px;
    text-align: center;
    font-family: "Hiragino Mincho ProN", "Yu Mincho", serif;
    font-size: 28px;
    font-weight: 700;
    color: ${palette.badgeText};
  }
  .footer {
    border-top: 2px solid #e7e0d2;
    padding-top: 22px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .cta {
    font-size: 21px;
    font-weight: 700;
    color: #4f4a42;
    white-space: nowrap;
  }
  .url {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 21px;
    font-weight: 700;
    color: ${palette.accent};
    white-space: nowrap;
  }
</style>
</head>
<body>
  <div class="sheet">
    <div>
      <div class="top">
        <div class="badges">
          <span class="subject-pill">${escapeHtml(subject.shortName)}・${escapeHtml(gradeBadge)}</span>
          <span class="series-tag">よくある間違い 1分図解</span>
        </div>
        <div class="brand">${input.iconSvg}<span>Whyly</span></div>
      </div>

      <p class="unit">${unitTitleText}</p>
      <h1 class="title">${titleText}</h1>
      <div class="problem">例題：${problemText}</div>

      <div class="blocks">
        <div class="card card-mistake">
          <div class="card-label">✕ ここで止まりがち</div>
          <p class="card-body">${mistakeText}</p>
        </div>
        <div class="card card-tip">
          <div class="card-label">◎ 30秒のコツ（答えより先に原理！）</div>
          <p class="card-body">${keyPointText}</p>
          ${formulaPlain ? `<div class="formula">${formulaPlain}</div>` : ''}
        </div>
      </div>
    </div>

    <div class="footer">
      <span class="cta">答えを見ずに1分カード（無料）</span>
      <span class="url">whyly.dev/u/${escapeHtml(input.unitId)}</span>
    </div>
  </div>
</body>
</html>`;
}

export function buildSnsPostCaption(input: {
  readonly subjectId: SubjectId;
  readonly unitId: string;
  readonly sampleId: string;
  readonly gradeLevel: number;
  readonly unitTitle: string;
  readonly title: string;
  readonly mistakeText: string;
}): string {
  const subject = getSubjectMeta(input.subjectId);
  const gradeBadge = getDisplayGradeBadge({ unitId: input.unitId, gradeLevel: input.gradeLevel });
  const mistakeShort = formatProblemTextForOg(input.mistakeText, 64);
  return [
    `【${subject.shortName}・${gradeBadge}】${input.title}`,
    `よくあるつまずき：「${mistakeShort}」`,
    '答えを写す前に、30秒で原理からほどくと忘れないよ。',
    `▶ 単元まとめ：https://whyly.dev/u/${input.unitId}`,
    `▶ 1分カード：https://whyly.dev/p/${input.sampleId}`,
    `#ワイリー #Whyly #${subject.shortName} #${gradeBadge} #テスト勉強`,
  ].join('\n');
}
