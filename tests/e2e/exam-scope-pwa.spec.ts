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

  test('テスト日カウントダウン（あと〇日）・テスト範囲共有リンク /scope・非破壊取り込み（375px）', async ({
    page,
    context,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/practice');

    // Pin 1 unit and set exam date to +10 days from local today
    const pinBtn = page.getByRole('button', { name: /をテスト範囲に追加/ }).first();
    await expect(async () => {
      const pressed = await pinBtn.getAttribute('aria-pressed');
      if (pressed !== 'true') {
        await pinBtn.click();
      }
      await expect(page.getByText('テスト範囲 1 単元')).toBeVisible({ timeout: 500 });
    }).toPass();

    const target = new Date();
    target.setDate(target.getDate() + 10);
    const ymd = `${target.getFullYear()}-${String(target.getMonth() + 1).padStart(2, '0')}-${String(target.getDate()).padStart(2, '0')}`;

    await page.getByRole('button', { name: 'テスト日を設定' }).click();
    await page.locator('#exam-date-input').fill(ymd);
    await expect(page.getByRole('button', { name: 'あと 10 日' })).toBeVisible();
    await expect(page.getByRole('region', { name: '今日の復習キュー' })).toContainText(
      'あと 10 日',
    );

    // Reload keeps countdown persisted locally
    await page.reload();
    await expect(page.getByRole('button', { name: 'あと 10 日' })).toBeVisible();

    // Open scope share panel and verify clean /scope URL (no personal status/query)
    await page.getByRole('button', { name: '範囲を共有' }).click();
    const sharePanel = page.locator('#exam-scope-share-panel');
    await expect(sharePanel).toBeVisible();
    const xHref = await sharePanel
      .getByRole('link', { name: 'Xでシェア（新しいタブ）' })
      .getAttribute('href');
    const sharedUrl = new URL(new URL(xHref ?? '').searchParams.get('url') ?? '');
    expect(sharedUrl.pathname).toBe('/scope');
    expect(sharedUrl.searchParams.get('exam')).toBe(ymd);
    expect(sharedUrl.searchParams.get('units')).toBeTruthy();

    // Fresh visitor opens /scope?units=...&exam=... and imports non-destructively
    const visitorCtx = await context.browser()?.newContext({
      viewport: { width: 375, height: 812 },
      isMobile: true,
      hasTouch: true,
    });
    if (!visitorCtx) throw new Error('Failed to create visitor context');
    try {
      const visitor = await visitorCtx.newPage();
      const res = await visitor.goto(`/scope?units=j2_linear_function,sci_j1_pressure&exam=${ymd}`);
      expect(res?.status()).toBe(200);
      await expect(visitor.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
      await expect(visitor.getByText('テスト範囲 2 単元')).toBeVisible();
      await expect(visitor.getByText('理科・中1・中2')).toBeVisible();
      await expect(visitor.getByText(`あと 10 日（${ymd}）`)).toBeVisible();

      const overflow = await visitor.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);

      const importBtn = visitor.getByRole('button', {
        name: '自分のテスト範囲にまとめて追加（2単元）',
      });
      await expect(async () => {
        if (await importBtn.isVisible().catch(() => false)) {
          await importBtn.click();
        }
        await expect(visitor.getByText('自分のテスト範囲に追加しました（計 2 単元）')).toBeVisible({
          timeout: 500,
        });
      }).toPass();
      await visitor.getByRole('link', { name: 'ライブラリで今日の復習を見る' }).click();
      await expect(visitor.getByText('テスト範囲 2 単元')).toBeVisible();
      await expect(visitor.getByRole('button', { name: 'あと 10 日' })).toBeVisible();
    } finally {
      await visitorCtx.close();
    }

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
