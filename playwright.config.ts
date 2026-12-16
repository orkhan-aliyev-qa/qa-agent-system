import { defineConfig, devices } from '@playwright/test';

// Tests live next to their test cases: qa-output/<feature>/tests/*.spec.ts
export default defineConfig({
  testDir: './qa-output',
  testMatch: '**/tests/*.spec.ts',
  // reporter-demo fails on purpose (to show failure triage), so CI skips it.
  testIgnore: process.env.CI ? ['**/reporter-demo/**'] : [],
  timeout: 30_000,
  retries: 1, // one retry helps tell flaky/infra problems from real bugs
  reporter: [['list'], ['json', { outputFile: 'test-results/results.json' }], ['html', { open: 'never' }]],
  use: {
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
