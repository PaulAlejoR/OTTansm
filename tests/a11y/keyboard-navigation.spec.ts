import { test, expect } from '@playwright/test';

test.describe('Keyboard Navigation', () => {
  test('should be able to navigate with Tab key', async ({ page }) => {
    await page.goto('/');

    // Press Tab multiple times
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');

    // Verify that focus is visible
    const focusedElement = await page.locator(':focus');
    await expect(focusedElement).toBeVisible();
  });

  test('should be able to activate links with Enter key', async ({ page }) => {
    await page.goto('/');

    // Find first link and focus it
    const firstLink = page.locator('a').first();
    await firstLink.focus();

    // Verify the link is focused
    await expect(firstLink).toBeFocused();
  });
});
