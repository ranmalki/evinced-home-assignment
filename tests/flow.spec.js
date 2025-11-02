import { test, expect } from '@playwright/test';
import { existsSync } from 'node:fs';
import { EvincedSDK } from '@evinced/js-playwright-sdk';

test.setTimeout(90000);

test('flow with interactions and continuous report', async ({ page }) => {
  const ev = new EvincedSDK(page);
  const evReport = './test-results/continuous.html';

  await ev.evStart();

  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(/a11y-audits\.com/);


  const beforeCount = await page.locator('h1, h2, [role="heading"]').count();

  const internalLinks = page.locator('a[href^="/"]');
  if (await internalLinks.count()) {
    await internalLinks.first().click({ timeout: 5000 });
    await page.waitForLoadState('domcontentloaded'); // Playwright docs
    await page.waitForTimeout(1500);                 // small, documented wait
  } else {
    // Fallback interaction to mutate DOM/state
    await page.keyboard.press('End');
    await page.waitForTimeout(800);
  }

  await expect(page).toHaveURL(/a11y-audits\.com/);
  const afterCount = await page.locator('h1, h2, [role="heading"]').count();
  expect(afterCount).toBeGreaterThan(0);

  const issues = await ev.evStop();
  await ev.evSaveFile(issues, 'html', evReport);
  expect(existsSync(evReport)).toBeTruthy();
});