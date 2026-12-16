import { defineConfig, devices } from '@playwright/test';

// Tests live next to their test cases: projects/<feature>/3-tests/*.spec.ts (demos/ too)
export default defineConfig({
  testDir: '.',
  testMatch: '**/3-tests/*.spec.ts',
  // demos/ fail on purpose (to show failure triage), so CI skips them.
  testIgnore: process.env.CI ? ['demos/**'] : [],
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
