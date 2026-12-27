import { expect, test } from '@playwright/test';

test.describe('Whyly mobile (375px) exam scope checklist, daily queue & PWA', () => {
  test('テスト範囲ピン留め・永続化・今日の復習キュー・範囲フィルタ・横スクロールなし（375px）', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/practice');

    // Pin the first unit in the library (hydration-safe click)
    const pinBtn = page.getByRole('button', { name: /をテスト範囲に追加/ }).first();
    await expect(async () => {
      const pressed = await pinBtn.getAttribute('aria-pressed');
      if (pressed !== 'true') {
        await pinBtn.click();
      }
      await expect(page.getByText('テスト範囲 1 単元')).toBeVisible({ timeout: 500 });
    }).toPass();

    // Daily review queue appears automatically and links to /p/[id]
    const queue = page.getByRole('region', { name: '今日の復習キュー' });
    await expect(queue).toBeVisible();
    await expect(queue).toContainText('テスト範囲');

    // Ensure shareable URL is NOT polluted by local exam-scope pins
    expect(new URL(page.url()).searchParams.toString()).toBe('');

    // Reload preserves pinned exam scope via localStorage
    await page.reload();
    await expect(page.getByText('テスト範囲 1 単元')).toBeVisible();
    await expect(queue).toBeVisible();

    // Toggle "範囲のみ表示" narrows the visible list to that unit's 3 problems
    await page.getByRole('button', { name: '範囲のみ表示' }).click();
    await expect(page.getByRole('button', { name: '範囲のみ表示中' })).toBeVisible();
    await expect(page.getByText(/該当 3 問/)).toBeVisible();

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);

    // Clear resets pins and restores full catalog
    await page.getByRole('button', { name: '範囲をクリア' }).click();
    await expect(page.getByText(/該当 504 問/)).toBeVisible();
    expect(pageErrors).toEqual([]);
  });

  test('PWA manifest と 192/512 アイコンが正しく配信される', async ({ page }) => {
    await page.goto('/practice');
    await expect(page.locator('link[rel="manifest"]')).toHaveAttribute(
      'href',
      '/manifest.webmanifest',
    );

    const manifestRes = await page.request.get('/manifest.webmanifest');
    expect(manifestRes.status()).toBe(200);
    const manifest = (await manifestRes.json()) as {
      short_name: string;
      start_url: string;
      display: string;
      icons: Array<{ src: string; sizes: string }>;
    };
    expect(manifest.short_name).toBe('ワイリー');
    expect(manifest.start_url).toBe('/practice');
    expect(manifest.display).toBe('standalone');
    expect(manifest.icons.some((i) => i.src === '/icon-192.png')).toBe(true);
    expect(manifest.icons.some((i) => i.src === '/icon-512.png')).toBe(true);

    const icon192 = await page.request.get('/icon-192.png');
    expect(icon192.status()).toBe(200);
    expect(icon192.headers()['content-type']).toContain('image/png');

    const icon512 = await page.request.get('/icon-512.png');
    expect(icon512.status()).toBe(200);
    expect(icon512.headers()['content-type']).toContain('image/png');
  });
});
