import { expect, test } from '@playwright/test';

test.describe('Whyly mobile (375px) SEO unit hubs (/u/[unitId]), enriched /p/[id], and sitemap', () => {
  test('/u/[unitId]：30秒おさらい・全3問リンク・JSON-LD・OGP・中1/中2表示・404防御（375px）', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    const unitRes = await page.goto('/u/j2_linear_function');
    expect(unitRes?.status()).toBe(200);
    await expect(page.getByRole('region', { name: '30秒おさらい' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'この単元の弱点プリント（A4）' })).toHaveAttribute(
      'href',
      '/practice/print?units=j2_linear_function',
    );
    await expect(page.getByRole('link', { name: 'この単元のミニテスト' })).toHaveAttribute(
      'href',
      '/practice/mock-test?units=j2_linear_function',
    );
    await expect(page.getByRole('heading', { name: 'この単元の解説カード（3問）' })).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      /\/u\/j2_linear_function$/,
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      /\/og\/p\/.+\.jpg$/,
    );

    // JSON-LD contains BreadcrumbList and LearningResource
    const jsonLdTypes = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((els) =>
        els.map((el) => {
          const parsed = JSON.parse(el.textContent ?? '{}') as { '@type'?: string };
          return parsed['@type'];
        }),
      );
    expect(jsonLdTypes).toContain('BreadcrumbList');
    expect(jsonLdTypes).toContain('LearningResource');

    // ShareBar targets canonical /u/[unitId]
    const xHref = await page
      .getByRole('link', { name: 'Xでシェア（新しいタブ）' })
      .getAttribute('href');
    expect(new URL(xHref ?? '').searchParams.get('url')).toBe(
      'https://whyly.dev/u/j2_linear_function',
    );

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);

    // Cross-grade science unit shows 理科・中1・中2 badge
    const pressureRes = await page.goto('/u/sci_j1_pressure');
    expect(pressureRes?.status()).toBe(200);
    await expect(page.getByText('理科・中1・中2').first()).toBeVisible();

    // Elementary prereq-only unit (no active sample problems) and unknown unit return real HTTP 404
    const elemRes = await page.request.get('/u/elem_fraction_calc');
    expect(elemRes.status()).toBe(404);
    const missingRes = await page.request.get('/u/does_not_exist');
    expect(missingRes.status()).toBe(404);

    expect(pageErrors).toEqual([]);
  });

  test('/p/[id]：30秒おさらい・同単元の他2問リンク・JSON-LD・/practice からの単元リンク（375px）', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    const res = await page.goto('/p/sample_j2_linear_func');
    expect(res?.status()).toBe(200);
    await expect(page.getByRole('region', { name: 'この単元の30秒おさらい' })).toBeVisible();
    await expect(page.getByRole('heading', { name: '同じ単元のほかの問題（2問）' })).toBeVisible();
    await expect(page.getByRole('link', { name: '単元まとめを見る' })).toHaveAttribute(
      'href',
      '/u/j2_linear_function',
    );

    const jsonLdTypes = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((els) =>
        els.map((el) => {
          const parsed = JSON.parse(el.textContent ?? '{}') as { '@type'?: string };
          return parsed['@type'];
        }),
      );
    expect(jsonLdTypes).toContain('BreadcrumbList');
    expect(jsonLdTypes).toContain('LearningResource');

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);

    // /practice card links directly to /u/[unitId]
    await page.goto('/practice?subject=science&grade=8');
    const unitLink = page.getByRole('link', { name: /圧力/ }).first();
    await expect(unitLink).toHaveAttribute('href', /\/u\/sci_j1_pressure$/);

    expect(pageErrors).toEqual([]);
  });

  test('sitemap.xml が 678 URL（6静的＋168単元＋504問題）を返し、小学校前提単元を含まない', async ({
    request,
  }) => {
    const res = await request.get('/sitemap.xml');
    expect(res.status()).toBe(200);
    const xml = await res.text();
    const locCount = (xml.match(/<loc>/g) ?? []).length;
    expect(locCount).toBe(678);
    expect(xml).not.toContain('https://whyly.dev/pricing</loc>');
    expect(xml).not.toContain('https://whyly.dev/tokutei</loc>');
    expect(xml).toContain('https://whyly.dev/u/j2_linear_function');
    expect(xml).toContain('https://whyly.dev/u/sci_j3_daniell_cell');
    expect(xml).toContain('https://whyly.dev/p/sample_j2_box_plot_kb');
    expect(xml).not.toContain('https://whyly.dev/u/elem_fraction_calc');
  });

  test('固有メタ情報（/practice・/ask）、個人画面 noindex（/history・/summary）、robots.txt を配信する', async ({
    page,
    request,
  }) => {
    await page.goto('/practice');
    await expect(page).toHaveTitle(/学習ライブラリ/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/practice$/);

    await page.goto('/ask');
    await expect(page).toHaveTitle(/問題を質問する/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/ask$/);

    await page.goto('/history');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);

    await page.goto('/summary');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);

    const robotsRes = await request.get('/robots.txt');
    expect(robotsRes.status()).toBe(200);
    const robotsTxt = await robotsRes.text();
    expect(robotsTxt).toContain('Disallow: /s/');
    expect(robotsTxt).toContain('Disallow: /history');
    expect(robotsTxt).toContain('Disallow: /summary');
  });
});
