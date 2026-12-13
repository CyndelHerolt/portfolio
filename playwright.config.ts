import { defineConfig, devices } from '@playwright/test'

/*
 * End-to-end tests run against the statically generated site
 * (`npm run generate` first), served by scripts/serve-static.mjs.
 *
 * Locally, PLAYWRIGHT_CHANNEL=msedge or chrome reuses an installed browser;
 * CI installs Playwright's Chromium.
 */
const port = 4173
const channel = process.env.PLAYWRIGHT_CHANNEL

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  // The static server is a single Node process: more workers only queue on it.
  workers: process.env.CI ? 2 : 4,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://localhost:${port}`,
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel } },
    { name: 'mobile', use: { ...devices['Pixel 7'], channel }, testMatch: /responsive|navigation/ },
  ],
  webServer: {
    command: `node scripts/serve-static.mjs ${port}`,
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
})
