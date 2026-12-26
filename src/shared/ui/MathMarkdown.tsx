'use client';

import katex from 'katex';

export interface MathToken {
  readonly kind: 'text' | 'bold' | 'math';
  readonly value: string;
}

/**
 * Tokenizes inline LaTeX ($...$ or \(...\)) and bold (**...**) safely.
 * Never interprets bare currency/unmatched dollar signs as math.
 */
export function tokenizeMathAndBold(input: string): readonly MathToken[] {
  const tokens: MathToken[] = [];
  const regex = /\$([^$\n]+)\$|\\\(([^)]+)\\\)|\*\*([^*]+)\*\*/g;
  let lastIndex = 0;

  for (let match = regex.exec(input); match !== null; match = regex.exec(input)) {
    if (match.index > lastIndex) {
      tokens.push({ kind: 'text', value: input.slice(lastIndex, match.index) });
    }
    const mathValue = match[1] ?? match[2];
    if (mathValue !== undefined) {
      tokens.push({ kind: 'math', value: mathValue.trim() });
    } else if (match[3] !== undefined) {
      tokens.push({ kind: 'bold', value: match[3] });
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < input.length) {
    tokens.push({ kind: 'text', value: input.slice(lastIndex) });
  }
  return tokens;
}

export function renderSafeKatexHtml(tex: string, displayMode: boolean): string {
  return katex.renderToString(tex, {
    displayMode,
    throwOnError: false,
    strict: 'ignore',
    trust: false,
  });
}

export function MathInline({ tex, className = '' }: { tex: string; className?: string }) {
  const html = renderSafeKatexHtml(tex, false);
  // CSS spec: `inline-block` + `overflow-x: auto` shifts baseline to the bottom margin edge,
  // making short inline math float above Japanese text. Use pure inline flow for normal expressions.
  const isLongFormula = tex.length > 28;
  return (
    <span
      className={`whyly-math-inline ${
        isLongFormula ? 'inline-block max-w-full overflow-x-auto align-middle' : 'inline'
      } ${className}`}
      // Safe: KaTeX output generated with trust: false from math string only
      // biome-ignore lint/security/noDangerouslySetInnerHtml: KaTeX renders sanitized math markup with trust=false
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function MathBlock({ tex, className = '' }: { tex: string; className?: string }) {
  const html = renderSafeKatexHtml(tex, true);
  return (
    <div
      className={`max-w-full overflow-x-auto rounded-xl border border-border-subtle bg-surface px-4 py-3 text-center ${className}`}
      // biome-ignore lint/security/noDangerouslySetInnerHtml: KaTeX renders sanitized math markup with trust=false
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/**
 * Tokenizes inline LaTeX ($...$ or \(...\)) only, used inside bold segments so
 * nested math like **地下3階（$-3$）** renders with KaTeX without leaking dollar signs.
 */
export function tokenizeInlineMath(
  input: string,
): readonly { readonly kind: 'text' | 'math'; readonly value: string }[] {
  const tokens: { readonly kind: 'text' | 'math'; readonly value: string }[] = [];
  const regex = /\$([^$\n]+)\$|\\\(([^)]+)\\\)/g;
  let lastIndex = 0;

  for (let match = regex.exec(input); match !== null; match = regex.exec(input)) {
    if (match.index > lastIndex) {
      tokens.push({ kind: 'text', value: input.slice(lastIndex, match.index) });
    }
    const mathValue = match[1] ?? match[2];
    if (mathValue !== undefined) {
      tokens.push({ kind: 'math', value: mathValue.trim() });
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < input.length) {
    tokens.push({ kind: 'text', value: input.slice(lastIndex) });
  }
  return tokens;
}

/**
 * Renders inline math ($...$ / \(...\)) and **bold** inside headings, badges, and single-line labels.
 */
export function MathInlineText({ text, className = '' }: { text: string; className?: string }) {
  const tokens = tokenizeMathAndBold(text);
  return (
    <span className={className}>
      {tokens.map((tok, tokIdx) => {
        const tokKey = `${tok.kind}-${tokIdx}-${tok.value.slice(0, 8)}`;
        if (tok.kind === 'math') {
          return <MathInline key={tokKey} tex={tok.value} className="px-[0.06em]" />;
        }
        if (tok.kind === 'bold') {
          return (
            <strong key={tokKey} className="font-bold">
              {tokenizeInlineMath(tok.value).map((inner, innerIdx) => {
                const innerKey = `${inner.kind}-${innerIdx}-${inner.value.slice(0, 8)}`;
                return inner.kind === 'math' ? (
                  <MathInline key={innerKey} tex={inner.value} className="px-[0.06em]" />
                ) : (
                  <span key={innerKey}>{inner.value}</span>
                );
              })}
            </strong>
          );
        }
        return <span key={tokKey}>{tok.value}</span>;
      })}
    </span>
  );
}

export function MathMarkdown({ text, className = '' }: { text: string; className?: string }) {
  const paragraphs = text.split('\n');
  return (
    <div className={`space-y-2 leading-relaxed ${className}`}>
      {paragraphs.map((line, lineIdx) => {
        const lineKey = `p-${lineIdx}-${line.slice(0, 12)}`;
        return (
          <p key={lineKey} className="break-words">
            <MathInlineText text={line} />
          </p>
        );
      })}
    </div>
  );
}
