import { test, expect } from '@playwright/test';

test('Passkey login option is visible', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('text=Passkey')).toBeVisible();
});
