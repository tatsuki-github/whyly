import { describe, expect, it } from 'vitest';
import {
  buildBreadcrumbJsonLd,
  buildProblemLearningResourceJsonLd,
  buildUnitLearningResourceJsonLd,
  isValidUnitId,
  safeJsonLdStringify,
} from './json-ld';

describe('seo json-ld helpers', () => {
  it('validates unit IDs strictly', () => {
    expect(isValidUnitId('j2_linear_functions')).toBe(true);
    expect(isValidUnitId('sci_j3_daniell_cell')).toBe(true);
    expect(isValidUnitId('../evil')).toBe(false);
    expect(isValidUnitId('UPPER')).toBe(false);
    expect(isValidUnitId('')).toBe(false);
    expect(isValidUnitId('a'.repeat(65))).toBe(false);
  });

  it('escapes script breakout and line separator characters in JSON-LD', () => {
    const serialized = safeJsonLdStringify({
      name: '</script><script>alert(1)&"\u2028\u2029',
    });
    expect(serialized).not.toContain('</script>');
    expect(serialized).not.toContain('<script>');
    expect(serialized).not.toContain('&');
    expect(serialized).toContain('\\u003c/script\\u003e');
    expect(serialized).toContain('\\u0026');
    expect(serialized).toContain('\\u2028');
    expect(serialized).toContain('\\u2029');
    expect(JSON.parse(serialized)).toEqual({
      name: '</script><script>alert(1)&"\u2028\u2029',
    });
  });

  it('builds BreadcrumbList with absolute whyly.dev URLs and blocks foreign hosts', () => {
    const ld = buildBreadcrumbJsonLd([
      { name: 'ホーム', path: '/' },
      { name: '数学・中2', path: '/practice?subject=math&grade=8' },
      { name: '悪意', path: '//evil.example/x' },
    ]);
    expect(ld['@context']).toBe('https://schema.org');
    expect(ld['@type']).toBe('BreadcrumbList');
    expect(ld.itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: 'ホーム', item: 'https://whyly.dev/' },
      {
        '@type': 'ListItem',
        position: 2,
        name: '数学・中2',
        item: 'https://whyly.dev/practice?subject=math&grade=8',
      },
      { '@type': 'ListItem', position: 3, name: '悪意', item: 'https://whyly.dev/' },
    ]);
  });

  it('builds LearningResource JSON-LD for unit hubs and problems', () => {
    const unitLd = buildUnitLearningResourceJsonLd({
      unitId: 'j2_box_plot',
      title: '四分位範囲と箱ひげ図',
      description: '箱ひげ図の30秒おさらい',
      subjectName: '数学',
      gradeLabel: '中2',
      domainCategory: 'データの活用',
      problemIds: ['sample_j2_box_plot_kb', 'sample_j2_box_plot_core', 'sample_j2_box_plot_ta'],
    });
    expect(unitLd['@type']).toBe('LearningResource');
    expect(unitLd.url).toBe('https://whyly.dev/u/j2_box_plot');
    expect(unitLd.educationalLevel).toBe('中学2年');
    expect(unitLd.isAccessibleForFree).toBe(true);
    expect(unitLd.hasPart).toHaveLength(3);

    const problemLd = buildProblemLearningResourceJsonLd({
      sampleId: 'sample_j2_box_plot_kb',
      unitId: 'j2_box_plot',
      unitTitle: '四分位範囲と箱ひげ図',
      title: '四分位範囲の求め方',
      description: '答えを見ずに1分カード',
      subjectName: '数学',
      gradeLabel: '中2',
      aspectLabel: '知識・技能',
      ogImageUrl: '/og/p/sample_j2_box_plot_kb.jpg',
    });
    expect(problemLd['@type']).toBe('LearningResource');
    expect(problemLd.url).toBe('https://whyly.dev/p/sample_j2_box_plot_kb');
    expect(problemLd.image).toBe('https://whyly.dev/og/p/sample_j2_box_plot_kb.jpg');
    expect(problemLd.isPartOf).toEqual({
      '@type': 'LearningResource',
      name: '四分位範囲と箱ひげ図｜数学・中2',
      url: 'https://whyly.dev/u/j2_box_plot',
    });
  });
});
