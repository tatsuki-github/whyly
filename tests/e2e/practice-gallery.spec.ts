import { expect, test } from '@playwright/test';

test.describe('Whyly mobile (375px) 5-subject practice gallery & /ask', () => {
  test('5教科30問の教科/学年/分野絞り込み・Empty State・社会timeline即起動（375px）', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/');
    await expect(page.getByRole('heading', { name: '1分で体験！5教科サンプル問題' })).toBeVisible();
    await expect(page.getByRole('article')).toHaveCount(4);

    // Switch home 1-min demo tabs across all 5 subjects (no API fetch, zero overflow)
    const homeTabs = page.getByRole('tablist', { name: '体験する教科を選ぶ' });
    await homeTabs.getByRole('tab', { name: '英語' }).click();
    await expect(page.getByRole('article')).toHaveCount(3);
    await expect(page.getByRole('article').first()).toContainText('英語');
    await homeTabs.getByRole('tab', { name: '社会' }).click();
    await expect(page.getByRole('article')).toHaveCount(3);
    await expect(page.getByRole('article').first()).toContainText('社会');
    await homeTabs.getByRole('tab', { name: '数学' }).click();
    await expect(page.getByRole('article')).toHaveCount(4);

    await page.getByRole('link', { name: /全30問（5教科）を見る/ }).click();

    await expect(page).toHaveURL(/\/practice$/);
    await expect(page.getByRole('heading', { name: 'おすすめ問題ライブラリ' })).toBeVisible();
    await expect(page.getByRole('article')).toHaveCount(30);

    // Zero horizontal overflow at 375px
    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);

    // Subject filter: 数学 (18) -> 中2 (6) -> データの活用 (1) -> 中1 (0 empty state)
    await page.getByRole('tab', { name: /数学/ }).click();
    await expect(page.getByRole('article')).toHaveCount(18);
    await page.getByRole('tab', { name: /中2/ }).click();
    await expect(page.getByRole('article')).toHaveCount(6);
    await page.getByRole('button', { name: 'データの活用' }).click();
    await expect(page.getByRole('article')).toHaveCount(1);
    await page.getByRole('tab', { name: /中1/ }).click();
    await expect(page.getByRole('status')).toContainText('まだ準備中です');
    await page.getByRole('button', { name: '絞り込みをリセット' }).click();
    await expect(page.getByRole('article')).toHaveCount(30);

    // Switch to 社会 (3 problems across 中1〜中3) and launch timeline diagram problem
    await page.getByRole('tab', { name: /社会/ }).click();
    await expect(page.getByRole('article')).toHaveCount(3);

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
      .filter({ hasText: '明治政府が急いで「廃藩置県・学制」を進めた理由は？' })
      .getByRole('button', { name: '1分で試す' })
      .click();

    const created = (await (await postPromise).json()) as { cacheHit: boolean; unitId: string };
    expect(created.cacheHit).toBe(true);
    expect(created.unitId).toBe('soc_j2_meiji_restoration');
    const session = (await (await getPromise).json()) as {
      explanation: Record<string, unknown>;
      revealedAnswerPath: unknown;
    };
    expect('answerPath' in session.explanation).toBe(false);
    expect(session.revealedAnswerPath).toBeNull();

    await page.getByRole('button', { name: '次へ：着眼点を見る' }).click();
    await page.getByRole('button', { name: '次へ：「なぜそうなるの？」を開く' }).click();
    await page.getByRole('tab', { name: '図解イメージ' }).click();
    await expect(page.getByRole('tabpanel').getByText('廃藩置県', { exact: true })).toBeVisible();
    await expect(page.getByRole('tabpanel').getByText('1871')).toBeVisible();

    const cardOverflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(cardOverflow.scrollWidth).toBeLessThanOrEqual(cardOverflow.clientWidth);

    // /ask subject chip toggles math symbol chips cleanly
    await page.goto('/ask');
    await expect(page.getByRole('button', { name: '2乗を挿入' })).toBeVisible();
    await page.getByRole('button', { name: '英語' }).click();
    await expect(page.getByRole('button', { name: '2乗を挿入' })).toBeHidden();
    await expect(page.getByLabel(/問題文/)).toHaveAttribute('placeholder', /Does she play tennis/);

    expect(pageErrors).toEqual([]);
  });
});
