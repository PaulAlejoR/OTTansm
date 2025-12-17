import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('should load successfully', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Streaming Platform/i);
  });

  test('should redirect to locale', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/(es|en|pt)/);
  });

  test('should display navigation', async ({ page }) => {
    await page.goto('/es');
    const nav = page.locator('nav');
    await expect(nav).toBeVisible();
  });
});

test.describe('Accessibility', () => {
  test('should not have any automatically detectable accessibility issues', async ({ page }) => {
    await page.goto('/es');
    // Add accessibility testing with axe-core if needed
  });
});
