import { defineConfig, devices } from '@playwright/test';

// The specs run against the public site by default. With E2E_TARGET=build they run
// against dist/ (run `npm run build` first), so new content is tested before it is live.
const onBuild = process.env.E2E_TARGET === 'build';
const localURL = 'http://127.0.0.1:4173';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: onBuild ? localURL : 'https://tenirlabs.cc',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  // --ignore-lock keeps the preview in the foreground, where Playwright can stop it.
  webServer: onBuild
    ? { command: 'npx astro preview --host 127.0.0.1 --port 4173 --ignore-lock', url: localURL, reuseExistingServer: !process.env.CI }
    : undefined,
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
