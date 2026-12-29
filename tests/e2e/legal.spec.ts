import { expect, test } from '@playwright/test';

test.describe('Whyly mobile (375px) legal pages (free-only, no Stripe)', () => {
  test('フッターに料金・特商法リンクがなく、規約・プライバシー・お問い合わせが横崩れなし', async ({
    page,
  }) => {
    await page.goto('/');
    const footerNav = page.getByRole('navigation', { name: 'フッターリンク' });
    await expect(footerNav).toBeVisible();
    await expect(footerNav.getByRole('link', { name: '料金プラン' })).toHaveCount(0);
    await expect(footerNav.getByRole('link', { name: '特定商取引法に基づく表記' })).toHaveCount(0);

    const routes = [
      {
        label: '利用規約',
        path: '/terms',
        mustContain: ['無料学習サービス', 'AI 機能には 1 日あたりの回数上限'],
      },
      {
        label: 'プライバシーポリシー',
        path: '/privacy',
        mustContain: ['個人情報を極力持たない設計', 'Cloudflare', 'Google'],
      },
      {
        label: 'お問い合わせ',
        path: '/contact',
        mustContain: ['support@whyly.dev', 'メールアプリを開く'],
      },
    ] as const;

    for (const item of routes) {
      await footerNav.getByRole('link', { name: item.label }).click();
      await expect(page).toHaveURL(new RegExp(`${item.path}$`));
      const main = page.locator('main');
      for (const expected of item.mustContain) {
        await expect(main).toContainText(expected);
      }
      await expect(main).not.toContainText('Stripe');
      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);
    }

    const removedPricing = await page.request.get('/pricing');
    expect(removedPricing.status()).toBe(404);
    const removedStripe = await page.request.get('/api/stripe/subscription');
    expect(removedStripe.status()).toBe(404);
  });
});
