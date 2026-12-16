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
| Attachments | Screenshot: [evidence/TC-DEMO-002-problem-user-images.png](evidence/TC-DEMO-002-problem-user-images.png) (all 6 products show the same dog image). Trace: re-run locally with `npx playwright test demos -g TC-DEMO-002` |
| Notes | Related TC: TC-DEMO-002, REQ: REQ-002. Spec: `3-tests/reporter-demo.spec.ts`. standard_user was not checked for images in this run, so it is unknown whether the issue is user-specific. |
