# Run results — reporter-demo (2026-12-16, chromium, retries=1)

| TC ID | Result | Note |
|---|---|---|
| TC-DEMO-001 | Pass | — |
| TC-DEMO-002 | Fail | `expect(new Set(srcs).size).toBe(srcs.length)` — Expected: 6, Received: 1. Failed on retry too. Screenshot: test-results/reporter-demo-tests-report-413be-nct-image-for-every-product-chromium/test-failed-1.png |
| TC-DEMO-003 | Fail | `TimeoutError: locator.click: Timeout 5000ms exceeded` on `[data-test="login-btn"]`. Failed on retry too. Screenshot: test-results/reporter-demo-tests-report-a8056-liberately-broken-selector--chromium/test-failed-1.png |
