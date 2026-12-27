import { expect, test } from '@playwright/test';

test.describe('Whyly mobile (375px) 5-subject library & /ask', () => {
  test('5教科168単元・504問ライブラリの検索・教科/学年/分野/観点/進捗絞り込み・Empty State・社会timeline即起動（375px）', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/');
    await expect(page.getByRole('heading', { name: '1分で体験！5教科サンプル問題' })).toBeVisible();
    await expect(page.getByRole('article')).toHaveCount(4);

    // Header nav (including ライブラリ) must not overflow at 375px
    const homeOverflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(homeOverflow.scrollWidth).toBeLessThanOrEqual(homeOverflow.clientWidth);

    // Switch home 1-min demo tabs across all 5 subjects (wait for hydration via click-assertion retry)
    const homeTabs = page.getByRole('tablist', { name: '体験する教科を選ぶ' });
    const engTab = homeTabs.getByRole('tab', { name: '英語' });
    await expect(async () => {
      await engTab.click();
      await expect(engTab).toHaveAttribute('aria-selected', 'true', { timeout: 500 });
    }).toPass();
    await expect(page.getByRole('article')).toHaveCount(4);
    await expect(page.getByRole('article').first()).toContainText('英語');
    await homeTabs.getByRole('tab', { name: '社会' }).click();
    await expect(page.getByRole('article')).toHaveCount(4);
    await expect(page.getByRole('article').first()).toContainText('社会');
    await homeTabs.getByRole('tab', { name: '数学' }).click();
    await expect(page.getByRole('article')).toHaveCount(4);

    await page.getByRole('link', { name: /168単元・全504問ライブラリを開く/ }).click();

    await expect(page).toHaveURL(/\/practice$/);
    await expect(page.getByRole('heading', { name: '5教科 学習ライブラリ' })).toBeVisible();
    await expect(page.getByText('クリア済 0 / 504 問（168単元・0%）')).toBeVisible();
    // Initial pagination renders 18 cards for crisp mobile scrolling
    await expect(page.getByRole('article')).toHaveCount(18);
    await page.getByRole('button', { name: /さらに 24 問を表示/ }).click();
    await expect(page.getByRole('article')).toHaveCount(42);

    // Zero horizontal overflow at 375px
    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);

    // Keyword search & Empty State reset
    const searchInput = page.getByLabel('単元名やキーワードで検索');
    await searchInput.fill('廃藩置県');
    await expect(page.getByRole('article')).toHaveCount(2);
    await searchInput.fill('該当なしの検索語xyz');
    await expect(page.getByRole('status')).toContainText(
      '条件に一致する問題が見つかりませんでした',
    );
    await page.getByRole('status').getByRole('button', { name: '絞り込みをリセット' }).click();
    await expect(page.getByRole('article')).toHaveCount(18);

    // Subject filter: 数学 (105) -> 中2 (36) -> 知識・技能 (12) -> データの活用 (2) -> reset
    await page.getByRole('tab', { name: /数学/ }).click();
    await expect(page.getByRole('tab', { name: /数学\s*\(105\)/ })).toBeVisible();
    await page.getByRole('tab', { name: /中2/ }).click();
    await expect(page.getByRole('article')).toHaveCount(18);
    await page.getByRole('button', { name: /さらに 18 問を表示/ }).click();
    await expect(page.getByRole('article')).toHaveCount(36);
    await page.getByRole('button', { name: /詳細絞り込み/ }).click();
    await page.getByRole('button', { name: /知識・技能/ }).click();
    await expect(page).toHaveURL(/aspect=knowledge/);
    await expect(page.getByRole('article')).toHaveCount(12);
    await page.getByRole('button', { name: 'データの活用' }).click();
    await expect(page.getByRole('article')).toHaveCount(2);
    await page.getByRole('button', { name: '絞り込みをリセット' }).click();

    // Switch to 社会 (99) -> 中2 (33), verify URL query sync persists across card open + browser back
    await page.getByRole('tab', { name: /社会/ }).click();
    await expect(page.getByRole('tab', { name: /社会\s*\(99\)/ })).toBeVisible();
    await page.getByRole('tab', { name: /中2/ }).click();
    await expect(page).toHaveURL(/\/practice\?subject=social&grade=8$/);
    await expect(page.getByRole('article')).toHaveCount(18);
    await page.getByRole('button', { name: /さらに 15 問を表示/ }).click();
    await expect(page.getByRole('article')).toHaveCount(33);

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
      .getByRole('button', { name: /1分で学ぶ/ })
      .click();

    const created = (await (await postPromise).json()) as {
      cacheHit: boolean;
      unitId: string;
      sessionId: string;
    };
    expect(created.cacheHit).toBe(true);
    expect(created.unitId).toBe('soc_j2_meiji_restoration');
    const session = (await (await getPromise).json()) as {
      explanation: Record<string, unknown>;
      revealedAnswerPath: unknown;
    };
    expect('answerPath' in session.explanation).toBe(false);
    expect(session.revealedAnswerPath).toBeNull();

    await page.getByRole('button', { name: /次へ：着眼点を見る/ }).click();
    await page.getByRole('button', { name: /次へ：「なぜそうなるの？」を開く/ }).click();
    await page.getByRole('tab', { name: '図解イメージ' }).click();
    await expect(page.getByRole('tabpanel').getByText('廃藩置県', { exact: true })).toBeVisible();
    await expect(page.getByRole('tabpanel').getByText('1871')).toBeVisible();

    const cardOverflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(cardOverflow.scrollWidth).toBeLessThanOrEqual(cardOverflow.clientWidth);

    // Browser back from session keeps ?subject=social&grade=8 filter intact
    await page.goBack();
    await expect(page).toHaveURL(/\/practice\?subject=social&grade=8$/);
    await expect(page.getByRole('tab', { name: /社会/ })).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('tab', { name: /中2/ })).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('article')).toHaveCount(18);
    await expect(page.getByRole('article').filter({ hasText: '廃藩置県' }).first()).toContainText(
      '学習中',
    );

    // Mark session step 5 + twin challenge as "retry": must surface as 要復習 (NOT クリア済)
    const stepRes = await page.request.patch(`/api/sessions/${created.sessionId}`, {
      data: { maxRevealedStep: 5 },
    });
    expect(stepRes.ok()).toBe(true);
    const twinCreate = await page.request.post(`/api/sessions/${created.sessionId}/twin-challenge`);
    expect(twinCreate.ok()).toBe(true);
    const twinRetry = await page.request.patch(
      `/api/sessions/${created.sessionId}/twin-challenge`,
      { data: { selfCheck: 'retry' } },
    );
    expect(twinRetry.ok()).toBe(true);

    // Reload preserves URL and surfaces 要復習 shortcut pill + status=review filter
    await page.reload();
    await expect(page.getByText('クリア済 0 / 504 問（168単元・0%）')).toBeVisible();
    await page.getByRole('button', { name: '要復習 1問' }).click();
    await expect(page).toHaveURL(/status=review/);
    await expect(page.getByRole('article')).toHaveCount(1);
    await expect(page.getByRole('article').first()).toContainText('要復習');
    await expect(page.getByRole('article').first()).toContainText('解き直す');

    // Direct shared URL renders filtered on first paint (英語 中2 = 33問, 初期18問表示)
    await page.goto('/practice?subject=english&grade=8');
    await expect(page.getByRole('tab', { name: /英語/ })).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('tab', { name: /中2/ })).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('article')).toHaveCount(18);
    await page.getByRole('button', { name: /さらに 15 問を表示/ }).click();
    await expect(page.getByRole('article')).toHaveCount(33);

    // Cross-grade science units (圧力・植物) appear under 中2 without altering DB gradeLevel
    await page.goto('/practice?subject=science&grade=8');
    await expect(page.getByText(/該当 39 問/)).toBeVisible();
    await expect(page.getByLabel('単元名やキーワードで検索')).toBeVisible();
    await page.getByLabel('単元名やキーワードで検索').fill('圧力');
    await expect(page.getByRole('article').first()).toContainText('理科・中1・中2');
    await page.getByLabel('単元名やキーワードで検索').fill('光合成');
    await expect(page.getByRole('article').first()).toContainText('理科・中1・中2');

    // /ask subject chip toggles math symbol chips cleanly & displays learning-promise banner
    await page.goto('/ask');
    await expect(
      page.getByText('提出物の丸写しではなく、自分の理解のためのノートです。'),
    ).toBeVisible();
    await expect(page.getByRole('button', { name: '2乗を挿入' })).toBeVisible();
    await page.getByRole('button', { name: '英語' }).click();
    await expect(page.getByRole('button', { name: '2乗を挿入' })).toBeHidden();
    await expect(page.getByLabel(/問題文/)).toHaveAttribute('placeholder', /Does she play tennis/);

    expect(pageErrors).toEqual([]);
  });
});
