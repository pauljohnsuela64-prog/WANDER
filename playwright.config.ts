import { defineConfig } from '@playwright/test';

const port = process.env.WANDER_TEST_PORT || '4173';
const baseURL = 'http://127.0.0.1:' + port;

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  use: {
    baseURL,
    channel: process.env.WANDER_BROWSER || undefined,
    reducedMotion: 'reduce',
  },
  webServer: {
    command: 'node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --strictPort --port ' + port,
    url: baseURL,
    reuseExistingServer: process.env.WANDER_REUSE_PREVIEW === '1',
  },
});
