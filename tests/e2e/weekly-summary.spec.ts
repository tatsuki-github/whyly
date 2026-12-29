import { type Page, expect, test } from '@playwright/test';

async function assertNoHorizontalOverflow(page: Page): Promise<void> {
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
}

test.describe('Whyly mobile (375px) parent weekly summary', () => {
  test('新規ゲスト：Empty State・プライバシー方針・90日切替が表示され課金案内が非表示（375px）', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/summary');
    await expect(
      page.getByRole('heading', { name: '保護者向け：今週のふりかえりサマリー' }),
    ).toBeVisible();
    await expect(page.getByText('見守り専用サマリー')).toBeVisible();
    await expect(page.getByRole('main').getByRole('status')).toContainText(
      '今週の記録はまだこれからです',
    );
    await expect(page.getByRole('button', { name: '90日' })).toBeVisible();
    await expect(page.getByText('Whyly Plus', { exact: true })).toHaveCount(0);
    await expect(page.getByText(/月額 ¥480（税込）/)).toHaveCount(0);
    await expect(page.getByRole('link', { name: '料金プラン・詳細を見る' })).toHaveCount(0);
    await assertNoHorizontalOverflow(page);

    expect(pageErrors).toEqual([]);
  });

  test('学習後：集計値と声かけヒントのみ表示し、問題文・途中式・回答文を含まない', async ({
    page,
  }) => {
    const secretAttempt = 'ここには秘密の途中式メモがあります_XYZ';
    await page.goto('/');

    const postRes = await page.request.post('/api/sessions', {
      data: {
        subjectId: 'math',
        inputMode: 'sample',
        sampleProblemId: 'sample_j2_linear_func',
        problemText:
          '一次関数 y = 2x − 3 のグラフの特徴を説明し、x = 0 のときと x = 2 のときの y の値を求めなさい。',
        stuckType: 'dont_understand_problem',
        learnerAttemptText: secretAttempt,
      },
    });
    expect(postRes.status()).toBe(201);
    const { sessionId } = (await postRes.json()) as { sessionId: string };

    // Complete twin challenge self-check
    const twinCreate = await page.request.post(`/api/sessions/${sessionId}/twin-challenge`);
    expect(twinCreate.status()).toBe(200);
    const twinSolved = await page.request.patch(`/api/sessions/${sessionId}/twin-challenge`, {
      data: { selfCheck: 'solved' },
    });
    expect(twinSolved.status()).toBe(200);

    // Inspect API payload directly for strict zero-surveillance guarantee
    const summaryApiRes = await page.request.get('/api/summary/weekly');
    expect(summaryApiRes.status()).toBe(200);
    const summaryRaw = await summaryApiRes.text();
    expect(summaryRaw).not.toContain('一次関数 y = 2x − 3');
    expect(summaryRaw).not.toContain(secretAttempt);
    expect(summaryRaw).not.toContain('explanationText');

    // Navigate from /history to /summary and assert rendered counts & tips
    await page.goto('/history');
    await page.getByRole('link', { name: /保護者向け：今週のサマリー/ }).click();
    await expect(page).toHaveURL(/\/summary$/);
    await expect(
      page.getByRole('heading', { name: '今週さかのぼった土台単元 TOP3' }),
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: 'おうちでの声かけヒント' })).toBeVisible();
    await expect(page.getByText('類題を自分の力で 1 問クリアできました')).toBeVisible();
    await assertNoHorizontalOverflow(page);
  });
});
