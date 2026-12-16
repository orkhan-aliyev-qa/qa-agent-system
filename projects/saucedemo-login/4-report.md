# Test Report — saucedemo-login (2026-12-16)

## Summary
- **Result:** 5/5 automated High cases passed (0 failed, 0 flaky). No bugs filed.
- **Not automated:** 7 Medium/Low cases (TC-LOGIN-002, 005, 008–012) — manual or next cycle.
- **Requirements:** every REQ (001–008) has at least one test case; REQs covered only by manual cases are not yet executed.
- **Open questions for the PO:** A1 password rules, A2 lockout after N failed attempts, A3 username case sensitivity, A4 session timeout, A5 "remember me", A6 password masking (see `1-test-plan.md` §1b).
- **Observation (not a bug):** the login page logs console errors on load; no impact on login, no case covers it.
- **Recommendation:** login smoke is green; not a full sign-off until the Medium/Low cases are run and A2/A3 are answered.

## Run results
- Date: 2026-12-16
- URL: https://www.saucedemo.com
- Scope: all High-priority cases (5)
- Spec: `3-tests/saucedemo-login.spec.ts`
- Command: `npx playwright test projects/saucedemo-login/3-tests` (chromium, headless, retries: 1)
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
