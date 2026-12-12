import { defineConfig } from '@playwright/test';

const port = process.env.ATELIER_PORT ?? 5182;

export default defineConfig({
  testDir: './tests',
  use: { baseURL: `http://127.0.0.1:${port}`, browserName: 'chromium', channel: 'msedge' },
  webServer: {
    command: `npm.cmd run dev -- --host 127.0.0.1 --port ${port} --strictPort --bypass-lock`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: !process.env.CI,
  },
});
