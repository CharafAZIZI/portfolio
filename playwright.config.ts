import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4201',
    channel: 'msedge',
    viewport: { width: 1440, height: 1000 },
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npm run serve:ssr:portfolio',
    env: { PORT: '4201' },
    url: 'http://127.0.0.1:4201',
    timeout: 120_000,
    reuseExistingServer: !process.env.CI,
  },
});
