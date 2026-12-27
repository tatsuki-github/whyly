import { type Page, expect, test } from '@playwright/test';

async function assertNoHorizontalOverflow(page: Page): Promise<void> {
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(
    scrollWidth,
    `Horizontal overflow detected (${scrollWidth} > ${clientWidth})`,
  ).toBeLessThanOrEqual(clientWidth);
}

test.describe('分散学習：各問題の下の次におすすめ問題', () => {
  test('/p/[id] に3件のおすすめ問題が表示され、自問題除外・数式漏れなし・横はみ出しゼロで遷移できる', async ({
    page,
  }) => {
    await page.goto('/p/sample_sci_j2_ohms_law');

    const section = page.getByRole('region', { name: '分散学習：次におすすめの問題' });
    await expect(section).toBeVisible();

    const links = section.locator('a[href^="/p/"]');
    await expect(links).toHaveCount(3);

    const hrefs = await links.evaluateAll((els) => els.map((el) => el.getAttribute('href') ?? ''));
    expect(new Set(hrefs).size).toBe(3);
    expect(hrefs).not.toContain('/p/sample_sci_j2_ohms_law');

    const sectionText = await section.innerText();
    expect(sectionText).not.toMatch(/\$[^$]+\$/);
    await assertNoHorizontalOverflow(page);

    const firstHref = hrefs[0] ?? '';
    await links.first().click();
    await expect(page).toHaveURL(
      new RegExp(`${firstHref.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`),
    );
    await expect(page.getByRole('region', { name: '分散学習：次におすすめの問題' })).toBeVisible();
  });

  test('/sessions/[id] のAPIとカード画面に3件の分散学習おすすめが表示され、横はみ出しゼロ', async ({
    page,
  }) => {
    await page.goto('/p/sample_j1_linear_eq');

    const sessionGetPromise = page.waitForResponse(
      (res) =>
        res.request().method() === 'GET' &&
        /\/api\/sessions\/[^/?]+$/.test(new URL(res.url()).pathname),
    );
    const openBtn = page.getByRole('button', { name: 'この問題の『なぜ』カードを開く' });
    await expect(async () => {
      if (
        new URL(page.url()).pathname === '/p/sample_j1_linear_eq' &&
        !(await openBtn.isDisabled())
      ) {
        await openBtn.click();
      }
      await expect(page).toHaveURL(/\/sessions\/[^/?]+$/, { timeout: 2000 });
    }).toPass();

    const sessionRes = await sessionGetPromise;
    expect(sessionRes.ok()).toBe(true);
    const body = (await sessionRes.json()) as {
      spacedNext?: Array<{ sample: { id: string } }>;
    };
    expect(body.spacedNext).toHaveLength(3);
    const apiIds = (body.spacedNext ?? []).map((item) => item.sample.id);
    expect(new Set(apiIds).size).toBe(3);
    expect(apiIds).not.toContain('sample_j1_linear_eq');

    // Visible below the card deck even before unlocking Card 5
    const section = page.getByRole('region', { name: '分散学習：次におすすめの問題' });
    await expect(section).toBeVisible();
    const links = section.locator('a[href^="/p/"]');
    await expect(links).toHaveCount(3);
    const hrefs = await links.evaluateAll((els) => els.map((el) => el.getAttribute('href') ?? ''));
    expect(new Set(hrefs).size).toBe(3);
    expect(hrefs).not.toContain('/p/sample_j1_linear_eq');
    await assertNoHorizontalOverflow(page);
  });
});
