import { test, expect } from '@playwright/test';

test('Registration page loads', async ({ page }) => {
  await page.goto('/');

  // Click register link if exists
  const registerLink = page.locator('a:has-text("Sign")');
  if (await registerLink.count() > 0) {
    await registerLink.first().click();
  }

  await expect(page.locator('input[type="email"]')).toBeVisible();
});
