import { defineConfig } from '@playwright/test';

import { targetEnvironment } from './config/environment';

export default defineConfig({
  testDir: './testrun',
  testMatch: ['**/*.spec.ts'],
  timeout: 60000,

  use: {
    baseURL: targetEnvironment.baseUrl,
    headless: false,
    screenshot: 'on',
    video: 'on',
    trace: 'on',
  },

  reporter: [['html', { outputFolder: 'reports/html-report' }]],

  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
    },
    {
      name: 'authenticated-assets',
      dependencies: ['setup'],
      testMatch: /Maintenance_Assets\.spec\.ts/,
      use: {
        storageState: 'playwright/.auth/manager.json',
      },
    },
    {
      name: 'default',
      testIgnore: [/auth\.setup\.ts/, /Maintenance_Assets\.spec\.ts/],
    },
  ],
});
