import { test, expect } from '@playwright/test';

test('Login form accepts user credentials', async ({ page }) => {
  await page.goto('/');

  await page.fill('input[type="email"]', 'testuser@mail.com');
  await page.fill('input[type="password"]', 'Password@123');

  await page.click('button[type="submit"]');

  // Verify submit action triggered (button disabled or loader appears)
  await expect(page.locator('button[type="submit"]')).toBeDisabled({ timeout: 5000 });
});
