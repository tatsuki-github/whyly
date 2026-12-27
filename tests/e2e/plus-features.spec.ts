import { expect, test } from '@playwright/test';

test.describe('Whyly mobile (375px) Plus value upgrades', () => {
  test('/practice/print は無料ゲストに 1問お試しプレビューと Plus 案内を表示し横崩れしない', async ({
    page,
  }) => {
    const res = await page.goto('/practice/print');
    expect(res?.status()).toBe(200);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(page.getByText('お試しプレビュー（1問）')).toBeVisible();
    await expect(page.getByRole('link', { name: 'プランを見る' })).toHaveAttribute(
      'href',
      '/pricing',
    );
    await expect(page.getByText('解答シート：')).toBeVisible();

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);

    const apiRes = await page.request.get('/api/plus/worksheet');
    expect(apiRes.status()).toBe(200);
    const json = (await apiRes.json()) as {
      planTier: string;
      previewOnly: boolean;
      items: unknown[];
    };
    expect(json.planTier).toBe('free');
    expect(json.previewOnly).toBe(true);
    expect(json.items).toHaveLength(1);
  });

  test('/practice/mock-test は無料ゲストに 1問のみ返し、複数採点 API は 403 で拒否する', async ({
    page,
  }) => {
    const mockRes = await page.request.get('/api/plus/mock-test');
    expect(mockRes.status()).toBe(200);
    const mockJson = (await mockRes.json()) as {
      planTier: string;
      previewOnly: boolean;
      questions: { sampleId: string; answerPath?: unknown }[];
    };
    expect(mockJson.planTier).toBe('free');
    expect(mockJson.previewOnly).toBe(true);
    expect(mockJson.questions).toHaveLength(1);
    expect(mockJson.questions[0]?.answerPath).toBeUndefined();

    // Free user attempting to reveal >1 question must be rejected server-side with 403
    const forbiddenRes = await page.request.post('/api/plus/mock-test/reveal', {
      data: { sampleIds: [mockJson.questions[0]?.sampleId ?? 's1', 'second_sample'] },
    });
    expect(forbiddenRes.status()).toBe(403);

    const res = await page.goto('/practice/mock-test');
    expect(res?.status()).toBe(200);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(page.getByText('1問お試しモード')).toBeVisible();
    await page.getByRole('button', { name: '解きおわったので採点する' }).click();
    await expect(page.getByText('自己チェック：')).toBeVisible();

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);
  });

  test('/practice にプリント・ミニテスト導線があり /pricing に新価値訴求と家族・1か月解約記載がある', async ({
    page,
  }) => {
    await page.goto('/practice');
    await expect(page.getByRole('link', { name: '弱点プリント' })).toHaveAttribute(
      'href',
      '/practice/print',
    );
    await expect(page.getByRole('link', { name: '5問ミニテスト' })).toHaveAttribute(
      'href',
      '/practice/mock-test',
    );
    const practiceOverflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(practiceOverflow.scrollWidth).toBeLessThanOrEqual(practiceOverflow.clientWidth);

    await page.goto('/pricing');
    const main = page.locator('main');
    for (const phrase of [
      'A4 弱点克服プリント',
      '類題ミニテスト',
      '先回り弱点アラート',
      '家族のスマホ・兄弟',
      '1日 3 回',
    ]) {
      await expect(main).toContainText(phrase);
    }
  });
});
