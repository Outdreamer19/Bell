// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * Run the Laravel app (e.g. `php artisan serve` or use Herd at https://bell.test)
 * then run tests: npx playwright test
 * @see https://playwright.dev/docs/test-configuration
 */
module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: 'html',
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:8765',
    trace: 'on-first-retry',
    video: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
  // Start Laravel server on a dedicated port so we don't reuse another app on 8000. For Herd use PLAYWRIGHT_BASE_URL=https://bell.test.
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : {
        command: 'php artisan serve --port=8765',
        url: 'http://127.0.0.1:8765',
        reuseExistingServer: true,
      },
});
