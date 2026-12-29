import { expect, test } from '@playwright/test';

test.describe('Whyly mobile (375px) free worksheet & mock-test features', () => {
  test('/practice/print は全10問のA4弱点プリントを課金ロックなしで表示する', async ({ page }) => {
    const res = await page.goto('/practice/print');
    expect(res?.status()).toBe(200);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(page.getByRole('button', { name: 'A4で印刷 / PDF保存' })).toBeVisible();
    await expect(page.getByText('解答シート：')).toBeVisible();

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);

    const apiRes = await page.request.get('/api/plus/worksheet');
    expect(apiRes.status()).toBe(200);
    const json = (await apiRes.json()) as { items: unknown[] };
    expect(json.items.length).toBeGreaterThan(1);
  });

  test('/practice/mock-test は5問本番形式と複数採点 API を無料で利用できる', async ({ page }) => {
    const mockRes = await page.request.get('/api/plus/mock-test');
    expect(mockRes.status()).toBe(200);
    const mockJson = (await mockRes.json()) as {
      questions: { sampleId: string; answerPath?: unknown }[];
    };
    expect(mockJson.questions.length).toBeGreaterThan(1);
    expect(mockJson.questions[0]?.answerPath).toBeUndefined();

    const revealIds = mockJson.questions.slice(0, 2).map((q) => q.sampleId);
    const revealRes = await page.request.post('/api/plus/mock-test/reveal', {
      data: { sampleIds: revealIds },
    });
    expect(revealRes.status()).toBe(200);

    const res = await page.goto('/practice/mock-test');
    expect(res?.status()).toBe(200);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await page.getByRole('button', { name: '解きおわったので採点する' }).click();
    await expect(page.getByText('自己チェック：').first()).toBeVisible();

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);
  });

  test('/practice にプリント・ミニテスト導線がある', async ({ page }) => {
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
  });
});
