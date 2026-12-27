import { expect, test } from '@playwright/test';

test.describe('Whyly mobile (375px) cross-subject DAG navigation', () => {
  test('理科オームの法則 /p/[id] と Card 3 で教科横断（数学）の前提・次単元ナビが動作する', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/p/sample_sci_j2_ohms_law');
    const navSection = page.getByRole('region', { name: '単元のつながりで学ぶ' });
    await expect(navSection).toBeVisible();
    await expect(navSection).toContainText('つまずいたら戻る前提問題');
    await expect(navSection).toContainText('教科横断');
    await expect(navSection).toContainText('数学・中1');

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);

    // Click into session and verify Card 3 prerequisite trace tags cross-subject links
    const launchBtn = page.getByRole('button', { name: 'この問題の『なぜ』カードを開く' });
    await expect(async () => {
      if (new URL(page.url()).pathname.startsWith('/p/')) {
        await launchBtn.click();
      }
      await expect(page).toHaveURL(/\/sessions\/[^/?]+$/, { timeout: 2000 });
    }).toPass();

    await page.getByRole('button', { name: /次へ：着眼点を見る/ }).click();
    await page.getByRole('button', { name: /次へ：「なぜそうなるの？」を開く/ }).click();
    await expect(page.getByText('さかのぼり原因チェック（ここが土台だよ）')).toBeVisible();
    await expect(page.getByText(/数学・教科横断/).first()).toBeVisible();

    // Forward direction: Math proportion -> Science cross-subject next problem
    await page.goto('/p/sample_j1_proportion');
    await expect(navSection).toBeVisible();
    await expect(navSection).toContainText('わかったら進む次の問題');
    await expect(navSection).toContainText('理科');
    await expect(navSection).toContainText('教科横断');

    const crossNextLink = navSection.getByRole('link').filter({ hasText: '教科横断' }).first();
    await crossNextLink.click();
    await expect(page).toHaveURL(/\/p\/sample_sci_/);
    expect(pageErrors).toEqual([]);
  });
});
