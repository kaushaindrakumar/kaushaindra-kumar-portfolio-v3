import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  workers: 2,
  use: { baseURL: 'http://127.0.0.1:4173', launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROME_PATH } },
  webServer: { command: 'node scripts/serve.mjs', port: 4173, env: { PORT: '4173' }, reuseExistingServer: !process.env.CI },
});
