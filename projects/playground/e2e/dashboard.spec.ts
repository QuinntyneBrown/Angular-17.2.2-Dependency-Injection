import { test, expect } from '@playwright/test';

test.describe('SpaceX Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should load the dashboard', async ({ page }) => {
    await expect(page.locator('spacex-dashboard')).toBeVisible({ timeout: 10000 });
  });

  test('should display the navbar', async ({ page }) => {
    await expect(page.locator('spacex-navbar')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('.logo')).toContainText('SpaceX Dashboard');
  });
});
