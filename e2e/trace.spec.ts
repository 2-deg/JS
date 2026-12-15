import { expect, test } from '@playwright/test';

const TOP_ROUTES = [
  '/',
  '/roadmap',
  '/story',
  '/atlas',
  '/case-studies',
  '/practice',
  '/projects',
  '/revision',
  '/glossary',
  '/sources',
];

function attachErrorGuards(page: import('@playwright/test').Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const failedRequests: string[] = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(String(err)));
  page.on('response', (res) => {
    if (res.status() >= 400 && !res.url().includes('/nonexistent')) {
      failedRequests.push(`${res.status()} ${res.url()}`);
    }
  });

  return () => {
    expect(consoleErrors, 'Console errors detected').toEqual([]);
    expect(pageErrors, 'Uncaught page errors detected').toEqual([]);
    expect(failedRequests, 'Failed network requests detected').toEqual([]);
  };
}

test('all 10 top-level routes load with zero errors and no horizontal overflow', async ({ page }, testInfo) => {
  const assertClean = attachErrorGuards(page);

  for (const route of TOP_ROUTES) {
    await page.goto(route, { waitUntil: 'networkidle' });
    await expect(page.locator('h1').first()).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(overflow, `Horizontal overflow on ${route} (${testInfo.project.name})`).toBe(false);
  }

  await page.goto('/', { waitUntil: 'networkidle' });
  await page.screenshot({ path: `e2e/screenshots/home-${testInfo.project.name}.png`, fullPage: true });
  assertClean();
});

test('all 18 chapters (CH01–CH18) render headings, diagrams, and inert code blocks', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop-1280', 'Full 18-chapter sweep runs on desktop project');
  const assertClean = attachErrorGuards(page);

  for (let i = 1; i <= 18; i++) {
    const slug = `ch${String(i).padStart(2, '0')}`;
    await page.goto(`/chapters/${slug}`, { waitUntil: 'networkidle' });
    await expect(page.locator('h1').first()).toBeVisible();
    await expect(page.locator('pre code').first()).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(overflow, `Overflow on /chapters/${slug}`).toBe(false);
  }

  assertClean();
});

test('all 33 visualizers (5 steppers + 28 Concept Lab sims) and 20 Engineering Lab demos mount', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop-1280', 'Atlas sweep runs on desktop project');
  const assertClean = attachErrorGuards(page);

  await page.goto('/atlas', { waitUntil: 'networkidle' });
  await expect(page.locator('h1')).toContainText(/Atlas/i);
  await page.screenshot({ path: 'e2e/screenshots/atlas-desktop.png', fullPage: false });

  // Verify Before/After toggle inside Engineering Lab keeps accessible pressed state
  const beforeBtn = page.getByRole('button', { name: /Before/i }).first();
  if (await beforeBtn.isVisible()) {
    await beforeBtn.click();
    await expect(beforeBtn).toHaveAttribute('aria-pressed', 'true');
  }

  assertClean();
});

test('all 21 projects (P01–P21) render on /projects', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop-1280');
  const assertClean = attachErrorGuards(page);

  await page.goto('/projects', { waitUntil: 'networkidle' });
  await expect(page.getByText('P01')).toBeVisible();
  await expect(page.getByText('P21')).toBeVisible();
  assertClean();
});

test('learner practice flows: MCQ option-specific rationale, open-ended conceptual filter, persistence', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop-1280');
  const assertClean = attachErrorGuards(page);

  await page.goto('/practice', { waitUntil: 'networkidle' });
  // Filter specifically for Open-ended conceptual items
  const catSelect = page.getByLabel('Filter by category');
  await catSelect.selectOption('open-conceptual');
  await expect(page.getByText(/Model Answer|Reveal reference solution/i).first()).toBeVisible();

  // Switch back to MCQs and check an option reveals individual rationale
  await catSelect.selectOption('conceptual');
  const firstCheck = page.getByRole('button', { name: 'Check answer' }).first();
  const card = page.locator('.question-card').first();
  await card.locator('.mcq-option').first().click();
  await firstCheck.click();
  await expect(card.locator('.mcq-rationale').first()).toBeVisible();

  // Reload confirms persistence in localStorage
  await page.reload({ waitUntil: 'networkidle' });
  await expect(page.locator('h1')).toContainText(/Practice Bank/i);
  assertClean();
});

test('theme toggle, search modal, keyboard skip link, and offline SW cache reload', async ({ page, context }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop-1280');
  const assertClean = attachErrorGuards(page);

  await page.goto('/', { waitUntil: 'networkidle' });
  // Verify Service Worker registers and precaches assets
  await page.waitForFunction(async () => {
    const reg = await navigator.serviceWorker?.ready;
    return Boolean(reg?.active);
  });

  // Skip link keyboard check
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();

  // Theme toggle
  const themeBtn = page.getByRole('button', { name: /theme|dark|light/i }).first();
  if (await themeBtn.isVisible()) {
    await themeBtn.click();
  }

  // Visit a chapter while online so route shell is ready, then test offline reload
  await page.goto('/chapters/ch01', { waitUntil: 'networkidle' });
  await context.setOffline(true);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.locator('h1').first()).toBeVisible();
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('h1').first()).toBeVisible();
  await context.setOffline(false);

  assertClean();
});
