'use client';

import katex from 'katex';

interface MathToken {
  readonly kind: 'text' | 'bold' | 'math';
  readonly value: string;
}

function tokenizeMathAndBold(input: string): readonly MathToken[] {
  const tokens: MathToken[] = [];
  const regex = /\$([^$\n]+)\$|\*\*([^*]+)\*\*/g;
  let lastIndex = 0;

  for (let match = regex.exec(input); match !== null; match = regex.exec(input)) {
    if (match.index > lastIndex) {
      tokens.push({ kind: 'text', value: input.slice(lastIndex, match.index) });
    }
    if (match[1] !== undefined) {
      tokens.push({ kind: 'math', value: match[1] });
    } else if (match[2] !== undefined) {
      tokens.push({ kind: 'bold', value: match[2] });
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
  return (
    <span
      className={`inline-block max-w-full overflow-x-auto align-middle ${className}`}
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

export function MathMarkdown({ text, className = '' }: { text: string; className?: string }) {
  const paragraphs = text.split('\n');
  return (
    <div className={`space-y-2 leading-relaxed ${className}`}>
      {paragraphs.map((line, lineIdx) => {
        const tokens = tokenizeMathAndBold(line);
        const lineKey = `p-${lineIdx}-${line.slice(0, 12)}`;
        return (
          <p key={lineKey} className="break-words">
            {tokens.map((tok, tokIdx) => {
              const tokKey = `${lineKey}-${tokIdx}`;
              if (tok.kind === 'math') {
                return <MathInline key={tokKey} tex={tok.value} className="mx-0.5" />;
              }
              if (tok.kind === 'bold') {
                return (
                  <strong key={tokKey} className="font-bold text-ink">
                    {tok.value}
                  </strong>
                );
              }
              return <span key={tokKey}>{tok.value}</span>;
            })}
          </p>
        );
      })}
    </div>
  );
}
