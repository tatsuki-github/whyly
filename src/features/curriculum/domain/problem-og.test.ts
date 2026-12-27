import { describe, expect, it } from 'vitest';
import {
  PROBLEM_OG_HEIGHT,
  PROBLEM_OG_WIDTH,
  buildProblemOgCardHtml,
  escapeHtml,
  formatProblemTextForOg,
  resolveProblemOgImageUrl,
} from './problem-og';

describe('problem-og domain helpers', () => {
  it('resolves valid sample IDs to static JPEG paths and falls back safely', () => {
    expect(resolveProblemOgImageUrl('sample_j2_linear_func')).toBe(
      '/og/p/sample_j2_linear_func.jpg',
    );
    expect(resolveProblemOgImageUrl('sample_soc_j2_meiji_restoration')).toBe(
      '/og/p/sample_soc_j2_meiji_restoration.jpg',
    );
    expect(resolveProblemOgImageUrl('')).toBe('/og-image.png');
    expect(resolveProblemOgImageUrl(null)).toBe('/og-image.png');
    expect(resolveProblemOgImageUrl('../secret')).toBe('/og-image.png');
    expect(resolveProblemOgImageUrl('bad id!')).toBe('/og-image.png');
  });

  it('cleans common LaTeX markers and truncates long excerpts neatly', () => {
    expect(formatProblemTextForOg('一次関数 $y = 2x - 3$ の\n特徴')).toBe(
      '一次関数 y = 2x - 3 の 特徴',
    );
    expect(formatProblemTextForOg('計算：$\\frac{3}{4} \\times \\sqrt{2} \\div 2$')).toBe(
      '計算：3/4 × √2 ÷ 2',
    );
    expect(formatProblemTextForOg('x^2 + 2x \\ge 0, \\pi \\neq 3, a \\pm b')).toBe(
      'x² + 2x ≧ 0, π ≠ 3, a ± b',
    );
    expect(formatProblemTextForOg('1行目\n\n2行目   です')).toBe('1行目 2行目 です');
    const longText = 'あ'.repeat(120);
    const truncated = formatProblemTextForOg(longText, 96);
    expect(truncated.endsWith('…')).toBe(true);
    expect(Array.from(truncated).length).toBe(96);
  });

  it('escapes HTML special characters', () => {
    expect(escapeHtml('<script>"a" & \'b\'</script>')).toBe(
      '&lt;script&gt;&quot;a&quot; &amp; &#39;b&#39;&lt;/script&gt;',
    );
  });

  it('renders self-contained editorial card HTML with escaped user text and brand tokens', () => {
    const html = buildProblemOgCardHtml({
      subjectId: 'science',
      gradeLevel: 8,
      unitTitle: 'オームの法則 <実験>',
      mextAspect: 'thinking',
      difficulty: 3,
      title: '並列回路の電流は "なぜ" 増える？',
      problemText: '抵抗 $R_1$ と $R_2$ を並列につないだときの電流 I を考えなさい。',
      iconSvg: '<svg viewBox="0 0 64 64"></svg>',
    });

    expect(html).toContain(`width: ${PROBLEM_OG_WIDTH}px`);
    expect(html).toContain(`height: ${PROBLEM_OG_HEIGHT}px`);
    expect(html).toContain('理科 · 中2');
    expect(html).toContain('思考・判断・表現 · 応用');
    expect(html).toContain('オームの法則 &lt;実験&gt;');
    expect(html).toContain('並列回路の電流は &quot;なぜ&quot; 増える？');
    expect(html).not.toContain('<実験>');
    expect(html).toContain('抵抗 R_1 と R_2 を並列につないだときの電流 I を考えなさい。');
    expect(html).toContain('答えはまだ秘密');
    expect(html).toContain('whyly.dev');
  });
});
