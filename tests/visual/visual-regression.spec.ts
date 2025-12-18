import { test, expect } from '@playwright/test';

test.describe('Visual Regression Tests', () => {
  test.skip(
    ({ browserName }) => process.env.CI !== undefined,
    'Visual tests skipped in CI (platform-specific snapshots)'
  );

  test('homepage should match screenshot', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveScreenshot('homepage.png', {
      fullPage: true,
      animations: 'disabled',
    });
  });

  test('videos page should match screenshot', async ({ page }) => {
    await page.goto('/videos');
    await expect(page).toHaveScreenshot('videos.png', {
      fullPage: true,
      animations: 'disabled',
    });
  });
});
