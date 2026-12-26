import { describe, expect, it } from 'vitest';
import { renderSafeKatexHtml, tokenizeMathAndBold } from './MathMarkdown';

describe('tokenizeMathAndBold', () => {
  it('parses inline dollar math in Japanese empathy messages', () => {
    const tokens = tokenizeMathAndBold(
      '式の2つの数字（$2$ と $-3$）の役割さえ分かれば、グラフはすごくシンプルになるよ！',
    );
    expect(tokens).toEqual([
      { kind: 'text', value: '式の2つの数字（' },
      { kind: 'math', value: '2' },
      { kind: 'text', value: ' と ' },
      { kind: 'math', value: '-3' },
      { kind: 'text', value: '）の役割さえ分かれば、グラフはすごくシンプルになるよ！' },
    ]);
  });

  it('parses headings with variables like $x$ and $y = ax + b$', () => {
    const tokens = tokenizeMathAndBold('一次関数 $y = ax + b$ の構造');
    expect(tokens).toEqual([
      { kind: 'text', value: '一次関数 ' },
      { kind: 'math', value: 'y = ax + b' },
      { kind: 'text', value: ' の構造' },
    ]);
  });

  it('parses backslash-paren LaTeX and bold text', () => {
    const tokens = tokenizeMathAndBold('**大事**：\\(x + 1 = 3\\) だよ');
    expect(tokens).toEqual([
      { kind: 'bold', value: '大事' },
      { kind: 'text', value: '：' },
      { kind: 'math', value: 'x + 1 = 3' },
      { kind: 'text', value: ' だよ' },
    ]);
  });

  it('renders valid KaTeX HTML without throwing on broken TeX', () => {
    const ok = renderSafeKatexHtml('y = 2x - 3', false);
    expect(ok).toContain('katex');
    const broken = renderSafeKatexHtml('\\frac{1}{', false);
    expect(typeof broken).toBe('string');
  });
});
