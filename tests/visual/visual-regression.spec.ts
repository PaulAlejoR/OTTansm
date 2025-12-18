import { test, expect } from '@playwright/test';

// Skip visual tests in CI (snapshots are platform-specific)
test.describe.configure({ mode: 'serial' });

test.describe('Visual Regression Tests', () => {
  test.skip(!!process.env.CI, 'Visual regression tests are skipped in CI');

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
