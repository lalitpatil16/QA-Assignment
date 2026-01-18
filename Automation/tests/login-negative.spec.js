import { test, expect } from '@playwright/test';

test('Login with invalid password shows error', async ({ page }) => {
  await page.goto('/');

  await page.fill('input[type="email"]', 'wronguser@mail.com');
  await page.fill('input[type="password"]', 'WrongPassword');

  await page.click('button[type="submit"]');

  // Check that user stays on sign-in page (login failed)
  await expect(page).toHaveURL(/sign-in/);
});
