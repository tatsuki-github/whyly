import katex from 'katex';
import type { WhylyExplanation } from './schema';

export interface SpoilerFinding {
  readonly location: string;
  readonly reason: string;
}

export interface LatexError {
  readonly location: string;
  readonly expr: string;
  readonly message: string;
}

const EXPLICIT_SPOILER_PATTERNS: readonly RegExp[] = [
  /答えは\s*[^\s。！？、]{1,20}(です|になる|だよ)/,
  /正解は\s*[^\s。！？、]{1,20}(です|になる|だよ)/,
  /最終的な答えは/,
  /正解の(?:選択肢|語句|単語|敬語|品詞)は/,
  /選ぶべき(?:形|答え|選択肢|語)は/,
  /正しい(?:形|答え|選択肢|語)は\s*[「『"']?[^\s。！？、]{1,20}(?:です|だよ|になる)/,
];

function stripLatexFormatting(tex: string): string {
  return tex
    .replace(/\\(text|mathrm|mathbf|left|right|quad|qquad|,|;)/g, '')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, '')
    .normalize('NFKC')
    .toLowerCase();
}

function escapeRegExp(input: string): string {
  return input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function extractPlainAnswerToken(finalAnswerTex: string): string | null {
  const stripped = stripLatexFormatting(finalAnswerTex).trim();
  if (stripped.length < 2 || stripped.length > 24) return null;
  if (/[（）()／/,]/.test(stripped)) return null;
  return stripped;
}

function collectPublicCardTexts(
  explanation: WhylyExplanation,
): readonly { location: string; text: string }[] {
  const items: { location: string; text: string }[] = [
    {
      location: 'misconceptionDiagnosis.empathyMessage',
      text: explanation.misconceptionDiagnosis.empathyMessage,
    },
    {
      location: 'misconceptionDiagnosis.gapSummary',
      text: explanation.misconceptionDiagnosis.gapSummary,
    },
    { location: 'whyExplanations.analogy.body', text: explanation.whyExplanations.analogy.body },
    { location: 'whyExplanations.visual.body', text: explanation.whyExplanations.visual.body },
    { location: 'whyExplanations.textbook.body', text: explanation.whyExplanations.textbook.body },
    { location: 'nextStepHint.firstAction', text: explanation.nextStepHint.firstAction },
    { location: 'nextStepHint.checkQuestion', text: explanation.nextStepHint.checkQuestion },
  ];

  if (explanation.whyExplanations.textbook.formulaTex) {
    items.push({
      location: 'whyExplanations.textbook.formulaTex',
      text: explanation.whyExplanations.textbook.formulaTex,
    });
  }

  explanation.keyFocusPoints.forEach((pt, idx) => {
    items.push({ location: `keyFocusPoints[${idx}].title`, text: pt.title });
    items.push({ location: `keyFocusPoints[${idx}].explanation`, text: pt.explanation });
  });

  return items;
}

/**
 * Deterministic spoiler detector for Card 1〜4.
 * Flags explicit answer declarations and direct leaks of longer finalAnswerTex strings (e.g. "x=4", "y=2x+1").
 */
export function detectSpoilerLeaks(explanation: WhylyExplanation): readonly SpoilerFinding[] {
  const findings: SpoilerFinding[] = [];
  const normalizedAnswer = stripLatexFormatting(explanation.answerPath.finalAnswerTex);
  const checkExactAnswer =
    normalizedAnswer.length >= 3 &&
    (/[=<>]/.test(normalizedAnswer) || /\\frac/.test(explanation.answerPath.finalAnswerTex));
  const plainToken = !checkExactAnswer
    ? extractPlainAnswerToken(explanation.answerPath.finalAnswerTex)
    : null;
  const declarativeChoicePattern = plainToken
    ? new RegExp(
        `[「『"']?${escapeRegExp(plainToken)}[」』"']?(?:が正しい|を選ぶ|を選ぼう|にしよう|が正解|を使おう|が答え)`,
        'i',
      )
    : null;

  for (const field of collectPublicCardTexts(explanation)) {
    for (const pattern of EXPLICIT_SPOILER_PATTERNS) {
      if (pattern.test(field.text)) {
        findings.push({
          location: field.location,
          reason: `Explicit answer phrasing matched: ${pattern.source}`,
        });
      }
    }
    if (checkExactAnswer) {
      const normalizedField = field.text
        .normalize('NFKC')
        .replace(/\s+/g, '')
        .replace(/\$/g, '')
        .toLowerCase();
      if (normalizedField.includes(normalizedAnswer)) {
        findings.push({
          location: field.location,
          reason: `Final answer expression "${explanation.answerPath.finalAnswerTex}" leaked in public card`,
        });
      }
    } else if (declarativeChoicePattern) {
      const normalizedField = field.text.normalize('NFKC').replace(/\s+/g, '').replace(/\$/g, '');
      if (declarativeChoicePattern.test(normalizedField)) {
        findings.push({
          location: field.location,
          reason: `Declarative non-math answer leak detected for "${plainToken}"`,
        });
      }
    }
  }

  return findings;
}

function extractInlineLatex(text: string): readonly string[] {
  const matches: string[] = [];
  const regex = /\$([^$\n]+)\$/g;
  for (let m = regex.exec(text); m !== null; m = regex.exec(text)) {
    if (m[1]) matches.push(m[1].trim());
  }
  return matches;
}

function checkLatexString(location: string, tex: string, errors: LatexError[]): void {
  try {
    katex.renderToString(tex, {
      throwOnError: true,
      strict: 'ignore',
      trust: false,
    });
  } catch (err) {
    errors.push({
      location,
      expr: tex,
      message: err instanceof Error ? err.message : String(err),
    });
  }
}

export function validateLatexExpressions(explanation: WhylyExplanation): readonly LatexError[] {
  const errors: LatexError[] = [];

  for (const field of collectPublicCardTexts(explanation)) {
    for (const expr of extractInlineLatex(field.text)) {
      checkLatexString(field.location, expr, errors);
    }
  }

  if (explanation.whyExplanations.textbook.formulaTex) {
    checkLatexString(
      'whyExplanations.textbook.formulaTex',
      explanation.whyExplanations.textbook.formulaTex,
      errors,
    );
  }

  if (explanation.whyExplanations.visual.diagram.kind === 'balance_scale') {
    checkLatexString(
      'whyExplanations.visual.diagram.leftSideTex',
      explanation.whyExplanations.visual.diagram.leftSideTex,
      errors,
    );
    checkLatexString(
      'whyExplanations.visual.diagram.rightSideTex',
      explanation.whyExplanations.visual.diagram.rightSideTex,
      errors,
    );
  }

  explanation.answerPath.steps.forEach((step, idx) => {
    for (const expr of extractInlineLatex(step)) {
      checkLatexString(`answerPath.steps[${idx}]`, expr, errors);
    }
  });
  checkLatexString('answerPath.finalAnswerTex', explanation.answerPath.finalAnswerTex, errors);

  return errors;
}

export function isValidSingleLatex(tex: string): boolean {
  try {
    katex.renderToString(tex, { throwOnError: true, strict: 'ignore', trust: false });
    return true;
  } catch {
    return false;
  }
}
