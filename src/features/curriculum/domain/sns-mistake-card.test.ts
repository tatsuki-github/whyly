import { describe, expect, it } from 'vitest';
import {
  CURATED_SNS_MISTAKE_IDS,
  SNS_CARD_HEIGHT,
  SNS_CARD_WIDTH,
  buildSnsMistakeCardHtml,
  buildSnsPostCaption,
} from './sns-mistake-card';

describe('sns-mistake-card', () => {
  it('defines 10 curated problems balanced across 5 subjects', () => {
    expect(CURATED_SNS_MISTAKE_IDS).toHaveLength(10);
    expect(new Set(CURATED_SNS_MISTAKE_IDS).size).toBe(10);
  });

  it('escapes HTML safely and builds a 1080x1350 card linked to /u/[unitId]', () => {
    const html = buildSnsMistakeCardHtml({
      sampleId: 'sample_j2_linear_func',
      subjectId: 'math',
      unitId: 'j2_linear_function',
      gradeLevel: 8,
      unitTitle: '一次関数とグラフ',
      title: '傾きと切片 <script>bad</script>',
      mistakeText: '切片と傾きが逆になる & 迷う',
      keyPointText: 'bがスタート、aが1歩あたりの段差',
      formulaTex: 'y = ax + b',
      problemText: 'y = 2x - 3 のグラフ',
      iconSvg: '<svg></svg>',
    });
    expect(html).toContain(`width: ${SNS_CARD_WIDTH}px;`);
    expect(html).toContain(`height: ${SNS_CARD_HEIGHT}px;`);
    expect(html).not.toContain('<script>bad</script>');
    expect(html).toContain('&lt;script&gt;bad&lt;/script&gt;');
    expect(html).toContain('whyly.dev/u/j2_linear_function');
    expect(html).toContain('y = ax + b');
  });

  it('builds ready-to-post X caption linking both /u/[unitId] and /p/[id]', () => {
    const caption = buildSnsPostCaption({
      subjectId: 'science',
      unitId: 'sci_j1_pressure',
      sampleId: 'sample_sci_j1_pressure_kb',
      gradeLevel: 7,
      unitTitle: '圧力と大気圧',
      title: '圧力の計算で単位がズレる',
      mistakeText: '面積を cm² のまま割ってしまう。',
    });
    expect(caption).toContain('【理科・中1・中2】');
    expect(caption).toContain('https://whyly.dev/u/sci_j1_pressure');
    expect(caption).toContain('https://whyly.dev/p/sample_sci_j1_pressure_kb');
    expect(caption).toContain('#ワイリー');
  });

  it('converts chemistry LaTeX arrows and ion charges to readable Unicode without raw backslashes', () => {
    const html = buildSnsMistakeCardHtml({
      sampleId: 'sample_sci_j3_daniell_cell_core',
      subjectId: 'science',
      unitId: 'sci_j3_daniell_cell',
      gradeLevel: 9,
      unitTitle: 'ダニエル電池とイオンの移動',
      title: '素焼き板を入れる理由',
      mistakeText: 'ガラス板でもよさそう',
      keyPointText: 'イオンを通すため',
      formulaTex: '\\text{Zn} \\to \\text{Zn}^{2+} + 2\\text{e}^-',
      problemText: 'ダニエル電池の仕組み',
      iconSvg: '<svg></svg>',
    });
    expect(html).toContain('Zn → Zn²⁺ + 2e⁻');
    expect(html).not.toContain('\\to');
  });
});
