import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.E2E_PORT ?? '8787');
const BASE_URL = `http://127.0.0.1:${PORT}`;
const TEST_SESSION_SECRET =
  process.env.E2E_SESSION_SECRET ?? 'playwright-local-test-secret-key-at-least-32-chars';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? [['html', { open: 'never' }], ['github']] : 'list',
  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
  },
  projects: [
    {
      name: 'mobile-375',
      use: {
        ...devices['iPhone 13'],
        browserName: 'chromium',
        viewport: { width: 375, height: 812 },
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
  webServer: {
    command: `pnpm db:prepare:local && pnpm exec wrangler d1 execute whyly-db --local --persist-to .wrangler/state --command "DELETE FROM rate_limit_buckets WHERE bucket_key LIKE 'rl:sync_restore:%'" --yes && pnpm exec wrangler dev --config dist/server/wrangler.json --port ${PORT} --ip 127.0.0.1 --persist-to .wrangler/state --var SESSION_SECRET:${TEST_SESSION_SECRET}`,
    url: `${BASE_URL}/api/health`,
    timeout: 90_000,
    reuseExistingServer: !process.env.CI,
    env: {
      ...process.env,
      WRANGLER_SEND_METRICS: 'false',
    },
  },
});
