# [Inventory] All products show the same image when logged in as problem_user

| Field | Content |
|---|---|
| Environment | macOS, Chromium (Playwright 1.65.2, Desktop Chrome profile), https://www.saucedemo.com (public demo site, prod) |
| Preconditions | Login page open; user `problem_user` with the public demo password shown on the login page |
| Steps to Reproduce | 1. Open https://www.saucedemo.com/<br>2. Enter username `problem_user`<br>3. Enter the password shown on the login page<br>4. Click **Login**<br>5. Look at the product images on the Products page |
| Expected Result (assumed) | Each product has a different image (TC-DEMO-002; REQ-002 — marked "Fərziyyə" in plan.md, standard e-shop expectation, not a written spec) |
| Actual Result | All product cards use the same image: 6 product images found, only 1 distinct `src`. Assertion: `expect(new Set(srcs).size).toBe(srcs.length)` — Expected: 6, Received: 1 |
| Severity (suggested) | Major — product catalogue shows wrong images; user cannot visually identify products, but can still read names/prices and buy |
| Priority (suggested) | High — visible on the main shopping page for every product |
| Reproducibility | Always (2 of 2 runs: first run + retry) |
| Attachments | `test-results/reporter-demo-tests-report-413be-nct-image-for-every-product-chromium/test-failed-1.png`, `.../trace.zip`; retry: `test-results/reporter-demo-tests-report-413be-nct-image-for-every-product-chromium-retry1/` |
| Notes | Related TC: TC-DEMO-002, REQ: REQ-002. Spec: `qa-output/reporter-demo/tests/reporter-demo.spec.ts`. standard_user was not checked for images in this run, so it is unknown whether the issue is user-specific. |
