import { expect, test } from '@playwright/test';

test.describe('Whyly mobile (375px) SNS share flows', () => {
  test('ホーム：X / LINE シェア URL 検証・コピー動作・横スクロールなし（375px）', async ({
    page,
    context,
  }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/');
    const xLink = page.getByRole('link', { name: 'Xでシェア（新しいタブ）' });
    const lineLink = page.getByRole('link', { name: 'LINEでシェア（新しいタブ）' });
    await expect(xLink).toBeVisible();
    await expect(lineLink).toBeVisible();
    await expect(xLink).toHaveAttribute('target', '_blank');
    await expect(xLink).toHaveAttribute('rel', /noopener/);
    await expect(xLink).toHaveAttribute('rel', /noreferrer/);

    const xHref = await xLink.getAttribute('href');
    const xParsed = new URL(xHref ?? '');
    expect(xParsed.origin).toBe('https://twitter.com');
    expect(xParsed.pathname).toBe('/intent/tweet');
    expect(xParsed.searchParams.get('url')).toBe('https://whyly.dev/');
    expect(xParsed.searchParams.get('text')).toContain('#ワイリー');

    const lineHref = await lineLink.getAttribute('href');
    const lineParsed = new URL(lineHref ?? '');
    expect(lineParsed.origin).toBe('https://social-plugins.line.me');
    expect(lineParsed.pathname).toBe('/lineit/share');
    expect(lineParsed.searchParams.get('url')).toBe('https://whyly.dev/');

    const copyBtn = page.getByRole('button', { name: '共有リンクをコピー' });
    const statusOut = page.getByRole('status');
    await expect(async () => {
      await copyBtn.click();
      await expect(statusOut).toContainText('リンクをコピーしました', { timeout: 500 });
    }).toPass();
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    expect(copied).toBe('https://whyly.dev/');

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);
    expect(pageErrors).toEqual([]);
  });

  test('/practice：共有 URL が教科・学年を維持しつつ個人進捗 status と検索語 q を除外する', async ({
    page,
  }) => {
    await page.goto(
      '/practice?subject=social&grade=8&status=review&q=%E7%A7%81%E3%81%AE%E3%83%A1%E3%83%A2',
    );
    const shareBtn = page.getByRole('button', { name: 'この一覧をシェア' });
    const sharePanel = page.locator('#library-share-panel');
    await expect(async () => {
      if (!(await sharePanel.isVisible())) {
        await shareBtn.click();
      }
      await expect(sharePanel).toBeVisible({ timeout: 500 });
    }).toPass();

    const xHref = await sharePanel
      .getByRole('link', { name: 'Xでシェア（新しいタブ）' })
      .getAttribute('href');
    const shareUrl = new URL(new URL(xHref ?? '').searchParams.get('url') ?? '');
    expect(shareUrl.origin).toBe('https://whyly.dev');
    expect(shareUrl.pathname).toBe('/practice');
    expect(shareUrl.searchParams.get('subject')).toBe('social');
    expect(shareUrl.searchParams.get('grade')).toBe('8');
    expect(shareUrl.searchParams.get('status')).toBeNull();
    expect(shareUrl.searchParams.get('q')).toBeNull();

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);
  });

  test('/summary：学習後は集計数のみシェア文に含め、つまずき単元名を含めない', async ({ page }) => {
    await page.goto('/');
    const createRes = await page.request.post('/api/sessions', {
      data: {
        subjectId: 'math',
        inputMode: 'sample',
        sampleProblemId: 'sample_j2_linear_func',
        problemText:
          '一次関数 y = 2x − 3 のグラフの特徴を説明し、x = 0 のときと x = 2 のときの y の値を求めなさい。',
        stuckType: 'dont_understand_problem',
        learnerAttemptText: '秘密のメモ_SHARE_TEST',
      },
    });
    expect(createRes.status()).toBe(201);
    const { sessionId } = (await createRes.json()) as { sessionId: string };

    await page.goto('/summary');
    const xHref = await page
      .getByRole('link', { name: 'Xでシェア（新しいタブ）' })
      .getAttribute('href');
    const xParsed = new URL(xHref ?? '');
    expect(xParsed.searchParams.get('text')).toContain('1回');
    expect(xParsed.searchParams.get('text')).not.toContain('秘密のメモ');
    expect(xParsed.searchParams.get('text')).not.toContain(sessionId);
    expect(xParsed.searchParams.get('url')).toBe('https://whyly.dev/');
  });
});
