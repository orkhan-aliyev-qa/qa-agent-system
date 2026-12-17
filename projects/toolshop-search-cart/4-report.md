# Test Report — toolshop-search-cart (2026-12-17)

## Summary
- **Result:** 10/10 automated High cases passed (0 failed, 0 flaky, 0 skipped). No bugs filed. Confirmed by an independent re-run by the QA Lead (10 passed, 30.6s).
- **Not automated:** 8 Medium/Low cases: manual, or the next cycle.
- **Requirements:** every REQ (001–016) has at least one test case. REQ-015 (quantity rejects 0, negative numbers and text) is an assumption; the app's behaviour matches it.
- **TC-CART-002:** no longer Blocked. The out-of-stock product is found through the public API at run time; if none exists, the test is skipped, never passed.
- **Open questions for the PO:** A1–A12 (search matching, no-results text, reset, slider bounds, filter logic, quantity max, repeat add, counter meaning, guest cart persistence, price format, Compare). See `1-test-plan.md`.
- **Observation (not a bug):** the home page logs 401 Unauthorized for guests; expected, no impact.
- **Recommendation:** search + cart smoke is green on the demo site. Not a full sign-off until the Medium/Low cases are run and A6/A7/A9 are answered.

## Run results
- Date: 2026-12-17
- URL: https://practicesoftwaretesting.com (Toolshop v5.0, guest user)
- Scope: 10 High-priority cases (TC-SEARCH-002, 003, TC-FILTER-001, 002, TC-CART-001, 002, 003, 004, 005, 007)
- Spec: `3-tests/toolshop-search-cart.spec.ts`
- Command: `npx playwright test projects/toolshop-search-cart/3-tests` (chromium, headless, retries: 1)
- Runs: 2 (run 1: TC-FILTER-002 failed on a wrong network-wait in the test code, failed again on retry; fixed the wait, run 2 all green)

| TC ID | Result (Pass/Fail/Flaky/Blocked) | Note |
|---|---|---|
| TC-SEARCH-002 | Pass | "plier" returns results; every shown product name contains "plier" (case-insensitive) |
| TC-SEARCH-003 | Pass | "zzqqxx123": 0 product cards, `no-results` message matches /no products found/i |
| TC-FILTER-001 | Pass | Slider set to 100..200 by keyboard (aria-valuenow checked); all shown prices are within 100..200 |
| TC-FILTER-002 | Pass | Hand Tools + "hammer": every shown name contains "hammer" and its API category is a Hand Tools subcategory (no Power Tools) |
| TC-CART-001 | Pass | Name, price, description, quantity, Add to cart visible; qty 2 -> toast "Product added to shopping cart", navbar counter 2 |
| TC-CART-002 | Pass | Out-of-stock product found at runtime via public API (`in_stock: false`; e.g. Long Nose Pliers). Add to cart disabled, forced click gives no toast, counter stays empty. Test skips itself (Blocked) if the API has no out-of-stock product |
| TC-CART-003 | Pass | "-" at 1 keeps 1; after typing 0, -1, "abc" and clicking Add to cart, quantity is >= 1 each time; no cart line with qty <= 0. REQ-015 (assumed) holds for the current build |
| TC-CART-004 | Pass | Combination Pliers x2 + Pliers x1: each line total = unit price x qty; cart total = sum of lines (2 decimals) |
| TC-CART-005 | Pass | Qty changed 1 -> 3 in cart: line total and cart total = price x 3; navbar counter 3 |
| TC-CART-007 | Pass | Proceed from cart opens next step (sign-in form with email field), still under /checkout; counter still 1; no payment/finish step reached |

**Totals:** 10 passed / 0 failed / 0 flaky / 0 blocked

Notes:
- Selectors: `data-test` attributes (`search-query`, `search-submit`, `no-results`, `product-name`, `product-price`, `unit-price`, `product-description`, `quantity`, `increase-quantity`, `decrease-quantity`, `add-to-cart`, `cart-quantity`, `product-quantity`, `line-price`, `cart-total`, `proceed-1`, `email`); slider handles and category checkbox by role + name. Product-page and cart attributes were not visible in a snapshot (page still loading) and were confirmed by the passing run.
- Test products are opened by name (search + card click), not by ID, because product IDs (ULIDs) can change when the demo DB is reset.
- Run 1 failure of TC-FILTER-002 was a **test problem** (waited for an API URL containing `by_category` that the app does not send). Fixed the wait only; no assertion was changed.
- Home page logs a 401 Unauthorized console error for guests: expected, not a bug, not asserted.
- Browser snapshots used for selector discovery: 3 (home x2, because the first was taken before the page loaded; product page x1, also before load).
