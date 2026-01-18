import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'https://dev.sovio.id',
    screenshot: 'only-on-failure'
  }
});
