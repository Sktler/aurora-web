import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4319';

export default defineConfig({
  testDir: 'tests/hub',
  use: { baseURL, browserName: 'chromium' },
  webServer: {
    command: 'npm run dev:hub',
    env: { AURORA_HUB_PORT: '4319' },
    url: baseURL + '/api/v1/health',
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
