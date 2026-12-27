import { describe, expect, it } from 'vitest';
import {
  WHYLY_SITE_URL,
  buildExamScopeShareContent,
  buildHomeShareContent,
  buildLibraryShareContent,
  buildLibraryShareUrl,
  buildLineShareUrl,
  buildProblemShareContent,
  buildSessionShareContent,
  buildSummaryShareContent,
  buildUnitShareContent,
  buildXIntentUrl,
  toSafePublicUrl,
} from './share-utils';

describe('share-utils', () => {
  it('builds safe public URLs only on whyly.dev and rejects foreign origins', () => {
    expect(toSafePublicUrl('/')).toBe(`${WHYLY_SITE_URL}/`);
    expect(toSafePublicUrl('/practice?subject=math')).toBe(
      `${WHYLY_SITE_URL}/practice?subject=math`,
    );
    expect(toSafePublicUrl('https://evil.example/phish')).toBe(`${WHYLY_SITE_URL}/`);
    expect(toSafePublicUrl('//evil.example/x')).toBe(`${WHYLY_SITE_URL}/`);
    expect(toSafePublicUrl('javascript:alert(1)')).toBe(`${WHYLY_SITE_URL}/`);
  });

  it('builds library share URL keeping curriculum filters and stripping personal progress & query', () => {
    const url = buildLibraryShareUrl({
      subject: 'social',
      grade: 8,
      category: '歴史',
      aspect: 'thinking',
      progressFilter: 'needs_review',
      query: '山田太郎のメモ',
    });
    const parsed = new URL(url);
    expect(parsed.origin).toBe(WHYLY_SITE_URL);
    expect(parsed.pathname).toBe('/practice');
    expect(parsed.searchParams.get('subject')).toBe('social');
    expect(parsed.searchParams.get('grade')).toBe('8');
    expect(parsed.searchParams.get('category')).toBe('歴史');
    expect(parsed.searchParams.get('aspect')).toBe('thinking');
    expect(parsed.searchParams.get('status')).toBeNull();
    expect(parsed.searchParams.get('q')).toBeNull();
  });

  it('omits empty/all filters for a clean canonical /practice URL', () => {
    expect(
      buildLibraryShareUrl({
        subject: 'all',
        grade: 'all',
        category: 'all',
        aspect: 'all',
        progressFilter: 'all',
        query: '',
      }),
    ).toBe(`${WHYLY_SITE_URL}/practice`);
  });

  it('builds privacy-safe session share copy without leaking session ID or student text', () => {
    const content = buildSessionShareContent({
      subjectId: 'math',
      gradeLevel: 8,
      unitTitle: '一次関数とグラフ（傾き・切片）',
      twinSolved: false,
    });
    expect(content.url).toBe(`${WHYLY_SITE_URL}/practice?subject=math&grade=8`);
    expect(content.text).toContain('中学数学');
    expect(content.text).toContain('中2');
    expect(content.text).toContain('一次関数とグラフ（傾き・切片）');
    expect(content.text).toContain('#ワイリー');
    expect(content.url).not.toContain('/sessions/');

    const twinContent = buildSessionShareContent({
      subjectId: 'english',
      gradeLevel: 9,
      unitTitle: '現在完了形',
      twinSolved: true,
    });
    expect(twinContent.text).toContain('類題も答えを見ずに自力クリア');
    expect(twinContent.url).toBe(`${WHYLY_SITE_URL}/practice?subject=english&grade=9`);
  });

  it('falls back to home URL when unit info is absent or elementary prereq grade', () => {
    const content = buildSessionShareContent({
      subjectId: 'math',
      gradeLevel: 5,
      unitTitle: null,
      twinSolved: false,
    });
    expect(content.url).toBe(`${WHYLY_SITE_URL}/practice?subject=math`);
    expect(content.text).toContain('自分の言葉で説明');
  });

  it('builds summary share copy containing counts only (zero stumble unit details)', () => {
    const active = buildSummaryShareContent({
      weeklySessionCount: 6,
      explainedCount: 4,
      twinSolvedCount: 3,
    });
    expect(active.url).toBe(`${WHYLY_SITE_URL}/`);
    expect(active.text).toContain('6回');
    expect(active.text).toContain('4問');
    expect(active.text).toContain('3問');

    const empty = buildSummaryShareContent({
      weeklySessionCount: 0,
      explainedCount: 0,
      twinSolvedCount: 0,
    });
    expect(empty.text).toContain('答えを写さず');
    expect(empty.url).toBe(`${WHYLY_SITE_URL}/`);
  });

  it('builds home and library share copy safely', () => {
    expect(buildHomeShareContent().url).toBe(`${WHYLY_SITE_URL}/`);
    const lib = buildLibraryShareContent(
      {
        subject: 'science',
        grade: 7,
        category: 'all',
        aspect: 'all',
        progressFilter: 'needs_review',
        query: '',
      },
      33,
    );
    expect(lib.url).toBe(`${WHYLY_SITE_URL}/practice?subject=science&grade=7`);
    expect(lib.text).toContain('中学理科');
    expect(lib.text).toContain('中1');
    expect(lib.text).toContain('33問');
  });

  it('builds per-problem public share URLs /p/[id] and rejects invalid IDs', () => {
    const challenge = buildProblemShareContent({
      id: 'sample_j2_linear_func',
      subjectId: 'math',
      gradeLevel: 8,
      title: '傾きと切片、どっちがどっち？',
      mode: 'challenge',
    });
    expect(challenge.url).toBe(`${WHYLY_SITE_URL}/p/sample_j2_linear_func`);
    expect(challenge.text).toContain('傾きと切片、どっちがどっち？');
    expect(challenge.text).toContain('中学数学');
    expect(challenge.text).toContain('中2');

    const solved = buildProblemShareContent({
      id: 'sample_j2_linear_func',
      subjectId: 'math',
      gradeLevel: 8,
      title: '傾きと切片、どっちがどっち？',
      mode: 'twin_solved',
    });
    expect(solved.text).toContain('類題も答えを見ずに自力クリア');

    const unsafe = buildProblemShareContent({
      id: '../admin?x=1',
      subjectId: 'math',
      gradeLevel: 8,
      title: '危険テスト',
      mode: 'challenge',
    });
    expect(unsafe.url).toBe(`${WHYLY_SITE_URL}/`);

    const unitShare = buildUnitShareContent({
      unitId: 'sci_j1_pressure',
      subjectId: 'science',
      gradeBadge: '中1・中2',
      title: '圧力と大気圧',
      problemCount: 3,
    });
    expect(unitShare.url).toBe(`${WHYLY_SITE_URL}/u/sci_j1_pressure`);
    expect(unitShare.text).toContain('中1・中2');
    expect(unitShare.text).toContain('3問');

    const unsafeUnit = buildUnitShareContent({
      unitId: '../evil',
      subjectId: 'science',
      gradeBadge: '中1',
      title: '危険テスト',
      problemCount: 3,
    });
    expect(unsafeUnit.url).toBe(`${WHYLY_SITE_URL}/`);

    const scopeShare = buildExamScopeShareContent({
      path: '/scope?units=j2_linear_function,sci_j1_pressure&exam=2027-01-20',
      unitCount: 2,
      daysLeft: 14,
    });
    expect(scopeShare.url).toBe(
      `${WHYLY_SITE_URL}/scope?units=j2_linear_function,sci_j1_pressure&exam=2027-01-20`,
    );
    expect(scopeShare.text).toContain('テスト範囲 2単元（あと14日）');

    const fromSampleSession = buildSessionShareContent({
      subjectId: 'math',
      gradeLevel: 8,
      unitTitle: '一次関数とグラフ（傾き・切片）',
      sampleProblemId: 'sample_j2_linear_func',
      sampleTitle: '傾きと切片、どっちがどっち？',
      twinSolved: false,
    });
    expect(fromSampleSession.url).toBe(`${WHYLY_SITE_URL}/p/sample_j2_linear_func`);
    expect(fromSampleSession.text).toContain('傾きと切片、どっちがどっち？');
  });

  it('encodes official X and LINE share intent URLs properly', () => {
    const content = {
      title: 'ワイリー（Whyly）',
      text: '答えを写さない学習ノート #ワイリー',
      url: `${WHYLY_SITE_URL}/practice?subject=math&grade=8`,
    };
    const xUrl = new URL(buildXIntentUrl(content));
    expect(xUrl.origin).toBe('https://twitter.com');
    expect(xUrl.pathname).toBe('/intent/tweet');
    expect(xUrl.searchParams.get('text')).toBe(content.text);
    expect(xUrl.searchParams.get('url')).toBe(content.url);

    const lineUrl = new URL(buildLineShareUrl(content));
    expect(lineUrl.origin).toBe('https://social-plugins.line.me');
    expect(lineUrl.pathname).toBe('/lineit/share');
    expect(lineUrl.searchParams.get('url')).toBe(content.url);
    expect(lineUrl.searchParams.get('text')).toBe(content.text);
  });
});
