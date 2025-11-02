import { test, expect } from '@playwright/test';
import { existsSync } from 'node:fs';
import { EvincedSDK } from '@evinced/js-playwright-sdk';

test('navigate to home and generate single-run report', async ({ page }) => {
  const ev = new EvincedSDK(page);
  const evReport = './test-results/evAnalyze.html';

  await page.goto('/', { waitUntil: 'domcontentloaded' });

  await expect(page).toHaveURL(/a11y-audits\.com/);
  const headings = page.locator('h1, h2, [role="heading"]');
  expect(await headings.count()).toBeGreaterThan(0);

  const issues = await ev.evAnalyze();

  await ev.evSaveFile(issues, 'html', evReport);
  expect(existsSync(evReport)).toBeTruthy();
});
