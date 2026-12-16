# Run results — saucedemo-login

- Date: 2026-12-16
- URL: https://www.saucedemo.com
- Scope: all High-priority cases (5)
- Spec: `qa-output/saucedemo-login/tests/saucedemo-login.spec.ts`
- Command: `npx playwright test qa-output/saucedemo-login/tests` (chromium, headless, retries: 1)
- Runs: 1

| TC ID | Result (Pass/Fail/Flaky/Blocked) | Note |
|---|---|---|
| TC-LOGIN-001 | Pass | Lands on /inventory.html, "Products" title visible, no error box |
| TC-LOGIN-003 | Pass | Exact locked-out error text shown; stays on login page |
| TC-LOGIN-004 | Pass | "Username is required" shown; stays on login page |
| TC-LOGIN-006 | Pass | "Password is required" shown; stays on login page |
| TC-LOGIN-007 | Pass | "do not match any user" error shown; stays on login page |

**Totals:** 5 passed / 0 failed / 0 flaky / 0 blocked

Notes:
- Selectors: `data-test` attributes (`username`, `password`, `login-button`, `error`). The accessibility snapshot does not show attributes, so they were taken from the Lead's hint and confirmed by the passing run.
- The login page logged console errors on load (seen in the MCP browser); they did not affect login behaviour. Not part of any case's Expected Result.
