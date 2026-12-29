import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/browser',
  use: { baseURL: 'http://127.0.0.1:4316' },
  webServer: {
    command: 'npm run dev',
    url: 'http://127.0.0.1:4316',
    reuseExistingServer: false,
  },
  projects: [
    { name: 'desktop', use: { browserName: 'chromium' } },
    { name: 'narrow', use: { browserName: 'chromium', viewport: { width: 360, height: 740 } } },
  ],
});
