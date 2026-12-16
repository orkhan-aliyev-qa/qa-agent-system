# Test Report — reporter-demo (2026-12-16)

> Demo: failures on purpose, to show how the reporter separates a product bug from a broken test.

Environment: macOS, Chromium (Playwright 1.65.2, Desktop Chrome profile), https://www.saucedemo.com, retries=1

## Totals
| Executed | Passed | Failed | Flaky | Not automated |
|---|---|---|---|---|
| 3 | 1 | 2 | 0 | 0 |

## Triage
| TC ID | Class | One-line reason | Bug file |
|---|---|---|---|
| TC-DEMO-001 | Pass | — | — |
| TC-DEMO-002 | Product bug | problem_user: 6 product images share 1 `src` (Expected 6 distinct, Received 1); failed on retry too | [BUG-TC-DEMO-002.md](BUG-TC-DEMO-002.md) |
| TC-DEMO-003 | Test problem | Selector `[data-test="login-btn"]` does not exist (correct one is `login-button`, used by passing TC-DEMO-001); click timed out. Note for automation engineer, no bug | — |

## Requirements coverage
| REQ ID | Status |
|---|---|
| REQ-001 | Covered by TC-DEMO-001 (pass). TC-DEMO-003 gave no product result (broken test), so it adds no evidence |
| REQ-002 | Failing — TC-DEMO-002 (problem_user only) |
| Not tested | None in plan |

## Open ambiguities (questions for PO)
- 1-test-plan.md lists none. However REQ-002 is an assumption ("Fərziyyə"), not a written requirement — PO should confirm that distinct product images are required.

## Recommendation
Not ready: the product catalogue shows the same image for all products for problem_user (REQ-002). Covered only login for standard_user and images for problem_user; images for other users, cart and checkout were not tested. Fix the TC-DEMO-003 selector and re-run.

## Run results
| TC ID | Result | Note |
|---|---|---|
| TC-DEMO-001 | Pass | — |
| TC-DEMO-002 | Fail | `expect(new Set(srcs).size).toBe(srcs.length)` — Expected: 6, Received: 1. Failed on retry too. Screenshot: [evidence/TC-DEMO-002-problem-user-images.png](evidence/TC-DEMO-002-problem-user-images.png) |
| TC-DEMO-003 | Fail | `TimeoutError: locator.click: Timeout 5000ms exceeded` on `[data-test="login-btn"]`. Failed on retry too. |
