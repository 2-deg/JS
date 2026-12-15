import { defineConfig, devices } from '@playwright/test';

/**
 * Reproducible real-browser verification suite for Trace (REQ-TST-02).
 * Excluded from `tsconfig.json` so `npm run check` passes without installing
 * Playwright in offline/sandboxed environments where browser binaries are blocked.
 *
 * Run locally or in CI with Chromium:
 *   npm install -D @playwright/test
 *   npx playwright install chromium
 *   npm run build && npx playwright test
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npm run preview',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: true,
    timeout: 30_000,
  },
  projects: [
    { name: 'desktop-1280', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } } },
    { name: 'tablet-768', use: { ...devices['Desktop Chrome'], viewport: { width: 768, height: 1024 } } },
    { name: 'mobile-390', use: { ...devices['Pixel 7'], viewport: { width: 390, height: 844 } } },
  ],
});
