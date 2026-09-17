import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './testrun',
  testMatch: ['**/*.spec.ts'],
  timeout: 60000,

  use: {
    baseURL: 'https://stage2.centrim.com.au',
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  reporter: [['html', { outputFolder: 'reports/html-report' }]],
});
