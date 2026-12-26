import { expect, test } from '@playwright/test';

test.describe('Whyly mobile (375px) practice gallery', () => {
  test('おすすめ問題18問の学年/分野絞り込み・Empty State・キャッシュ即起動（375px）', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/');
    await expect(page.getByRole('article')).toHaveCount(4);
    await page.getByRole('link', { name: /全18問のおすすめ問題を見る/ }).click();

    await expect(page).toHaveURL(/\/practice$/);
    await expect(page.getByRole('heading', { name: 'おすすめ問題ライブラリ' })).toBeVisible();
    await expect(page.getByRole('article')).toHaveCount(18);

    // Zero horizontal overflow at 375px
    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);

    // Grade tab filter (中2 -> 6 items)
    await page.getByRole('tab', { name: /中2/ }).click();
    await expect(page.getByRole('article')).toHaveCount(6);

    // Category filter (データの活用 -> 1 item: 確率)
    await page.getByRole('button', { name: 'データの活用' }).click();
    await expect(page.getByRole('article')).toHaveCount(1);

    // Empty state (中1 × データの活用 -> 0 items) + reset
    await page.getByRole('tab', { name: /中1/ }).click();
    await expect(page.getByRole('status')).toContainText('まだ準備中です');
    await page.getByRole('button', { name: '絞り込みをリセット' }).click();
    await expect(page.getByRole('article')).toHaveCount(18);

    // Launch a newly added curated problem and confirm instant cache hit + spoiler isolation
    const postPromise = page.waitForResponse(
      (res) => res.request().method() === 'POST' && new URL(res.url()).pathname === '/api/sessions',
    );
    const getPromise = page.waitForResponse(
      (res) =>
        res.request().method() === 'GET' &&
        /\/api\/sessions\/[^/?]+$/.test(new URL(res.url()).pathname),
    );
    await page
      .getByRole('article')
      .filter({ hasText: 'さいころ2個の和が7、なぜ1/11じゃない？' })
      .getByRole('button', { name: '1分で試す' })
      .click();

    const created = (await (await postPromise).json()) as { cacheHit: boolean };
    expect(created.cacheHit).toBe(true);
    const session = (await (await getPromise).json()) as {
      explanation: Record<string, unknown>;
      revealedAnswerPath: unknown;
    };
    expect('answerPath' in session.explanation).toBe(false);
    expect(session.revealedAnswerPath).toBeNull();

    await expect(page.getByRole('heading', { name: '1. 思考のズレ診断' })).toBeVisible();
    await page.getByRole('button', { name: '次へ：着眼点を見る' }).click();
    await page.getByRole('button', { name: '次へ：「なぜそうなるの？」を開く' }).click();
    const card3 = page
      .locator('section')
      .filter({ has: page.getByRole('heading', { name: '3. なぜそうなるの？' }) });
    const card3Text = await card3.innerText();
    expect(card3Text).not.toMatch(/\$[^$]+\$/);

    expect(pageErrors).toEqual([]);
  });
});
