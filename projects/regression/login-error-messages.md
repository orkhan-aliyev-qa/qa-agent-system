# Regression suite — login-error-messages (2026-12-16)

## Change summary
Login: error messages reworded, error box close (X) button redesigned, locked-out user check moved from front end to backend. Release note says inventory page is not changed.

**Assumptions**
- New message texts are not given in the note → every case that asserts an exact old text (REQ-002..005) will fail until the case's Expected Result and the spec are updated with the new wording.
- "Moved to backend" means the login call/flow itself changed → any user's login (not only locked_out_user) can be affected.
- restful-booker-api is a separate system, not touched by this change; it gets only 1 smoke case (rule: 1 per feature). The Lead may drop it.
- No inventory test cases exist; inventory is reached only as the landing page of a successful login.

## Impact analysis
| REQ ID | Feature | Impact | Why |
|---|---|---|---|
| REQ-001 | saucedemo-login | Indirectly | Same login form and same (now backend) user check path; lands on inventory page |
| REQ-002 | saucedemo-login | Directly | Locked-out check moved to backend + message reworded |
| REQ-003 | saucedemo-login | Directly | "Username is required" message reworded |
| REQ-004 | saucedemo-login | Directly | "Password is required" message reworded |
| REQ-005 | saucedemo-login | Directly | "do not match any user" message reworded (also used by injection case) |
| REQ-006 | saucedemo-login | Directly | X button redesigned |
| REQ-007 | saucedemo-login | Indirectly | Backend user check now runs for every user → risk a valid user is wrongly treated as locked |
| REQ-008 | saucedemo-login | Not affected | Password field not changed; only error box/messages and backend check |
| REQ-001..007 | restful-booker-api | Not affected | Different system/API; no shared code, data or session with SauceDemo |

## Suite
| Tier | TC ID | Automated? | Why selected |
|---|---|---|---|
| 1 | TC-LOGIN-003 | Yes | REQ-002: locked-out user, backend move + new text |
| 1 | TC-LOGIN-004 | Yes | REQ-003: reworded message (both fields empty) |
| 1 | TC-LOGIN-005 | No (manual) | REQ-003: reworded message (username empty) |
| 1 | TC-LOGIN-006 | Yes | REQ-004: reworded message |
| 1 | TC-LOGIN-007 | Yes | REQ-005: reworded message (wrong password) |
| 1 | TC-LOGIN-008 | No (manual) | REQ-005: reworded message (unknown user) |
| 1 | TC-LOGIN-009 | No (manual) | REQ-005: injection must still give the generic (new) error |
| 1 | TC-LOGIN-010 | No (manual) | REQ-006: redesigned X button |
| 2 | TC-LOGIN-001 | Yes | REQ-001 High: happy path through changed backend check |
| 2 | TC-LOGIN-002 | No (manual) | REQ-001 Medium: Enter-key submit on the same form |
| 2 | TC-LOGIN-011 | No (manual) | REQ-007 Medium: other users must not be falsely locked out |
| 3 | TC-LOGIN-001 | Yes | Login smoke (already in Tier 2) |
| 3 | TC-API-001 | Yes (Newman) | restful-booker smoke: auth token works |

**Totals (unique):** 12 cases — Tier 1: 8 (4 auto / 4 manual), Tier 2: 3 (1 auto / 2 manual), Tier 3: 1 new (1 auto; TC-LOGIN-001 counted in Tier 2).

## Not selected
10 cases: TC-LOGIN-012 (masking, not affected) and TC-API-002..010 (separate system). Risk of skipping is low: none share a page, data or code path with the change. If the redesign touched the whole login page CSS, masking (TC-LOGIN-012, 1 min manual) is the only cheap add.

## Commands
**Before running:** update the expected texts in `2-test-cases.csv` (TC-LOGIN-003..009) and in the spec with the new wording, otherwise the 4 automated Tier 1 tests fail on the old text (not a product bug). Check the X button's `data-test`/selector did not change.

Playwright (Tier 1 + 2 + 3 automated = the whole current spec):
```
npx playwright test projects/saucedemo-login/3-tests/saucedemo-login.spec.ts -g "TC-LOGIN-001|TC-LOGIN-003|TC-LOGIN-004|TC-LOGIN-006|TC-LOGIN-007"
```
Newman (Tier 3 API smoke):
```
npx newman run projects/restful-booker-api/3-tests/restful-booker-api.postman_collection.json --folder "TC-API-001 Auth returns token with valid demo credentials"
```

Manual checklist (https://www.saucedemo.com):
- [ ] TC-LOGIN-005 Username empty → new "username required" text
- [ ] TC-LOGIN-008 Unknown username → new "do not match" text
- [ ] TC-LOGIN-009 Injection strings → generic new error, no alert, no page error
- [ ] TC-LOGIN-010 New X button closes the error box; form stays usable
- [ ] TC-LOGIN-002 Enter-key login works
- [ ] TC-LOGIN-011 problem_user, performance_glitch_user, error_user, visual_user all log in (none shown as locked)

## Gaps (suggested new cases, titles only)
- Verify locked_out_user cannot open /inventory.html directly by URL (backend check must block, not only the UI) — REQ-002
- Verify locked_out_user with a wrong password gets the expected error (which check wins) — REQ-002/REQ-005
- Verify error box reappears with the new text on the next failed attempt after closing it with X — REQ-006
- Verify the new X button is reachable by keyboard and has an accessible name — REQ-006
- Verify the login error is shown (not a blank/frozen page) when the backend check is slow or fails — REQ-002
- No inventory-page cases exist: add at least one "inventory loads with products after login" smoke case

## Decisions (human)
| # | Question | Decision | Why | Who / date |
|---|---|---|---|---|
| D1 | Keep or drop the restful-booker API smoke (TC-API-001)? | **Keep** (Tier 3) | Shared login/auth infrastructure is not ruled out (unknown); the test is cheap (1 request, ~2 s). Note: here the two systems are unrelated demos, so in practice this is cheap insurance; in a real product, confirm shared services with dev/architecture first. | Orkhan, 2026-12-16 |
| D2 | New error message texts | **Open** | Not in the release note; Tier 1 automated tests assert the old texts and will fail as a test problem until CSV + spec are updated. | — |
