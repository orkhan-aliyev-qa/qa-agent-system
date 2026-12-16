# Test Report — restful-booker-api (2026-12-16)

## Summary
- **Result:** 8/8 automated High cases passed, 16/16 assertions (Newman). No bugs filed.
- **Not automated:** TC-API-002 (ping), TC-API-003 (booking list) — Medium.
- **Open questions for the PO:** field validation rules, status for wrong `/auth` credentials, token lifetime, rate limits, DELETE returning 201 (asserted as documented) — see `1-test-plan.md` §1b.
- **Recommendation:** CRUD + auth happy paths and main 403/404 negatives are green; field validation is untested until its rules are defined.

## Run results
Tool: Newman 6.2.3 — collection `3-tests/restful-booker-api.postman_collection.json`
Base URL: https://restful-booker.herokuapp.com (public demo API)
Scope: all High priority cases (8 of 10); Medium TC-API-002, TC-API-003 not automated.
Totals: 8 cases, 10 HTTP requests (2 follow-up GETs via pm.sendRequest), 16/16 assertions passed, 0 failed. Run time 2.3s, avg response 220ms.
Raw JSON (local only, not committed): `test-results/restful-booker-api-newman.json`

| TC ID | Result (Pass/Fail/Blocked) | Note |
|---|---|---|
| TC-API-001 | Pass | 200, JSON, non-empty token |
| TC-API-004 | Pass | 200, numeric bookingid, booking equals sent data |
| TC-API-005 | Pass | 200, all fields match created booking |
| TC-API-006 | Pass | 404 for id 999999999 |
| TC-API-007 | Pass | 403 without auth; follow-up GET shows firstname unchanged |
| TC-API-008 | Pass | 200 with token cookie; firstname=Updated, totalprice=200 |
| TC-API-009 | Pass | 403 without auth |
| TC-API-010 | Pass | 201 (documented oddity) with token; follow-up GET returns 404 |

Failures: none. Exploratory curl calls: 0.
