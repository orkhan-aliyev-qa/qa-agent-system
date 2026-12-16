---
name: test-case-generator
description: Generate risk-prioritized test cases from a requirement, user story, acceptance criteria, test plan, screen or URL, and export them as a table, CSV (Jira/Xray/TestRail import) or Excel. Use when the user says "test case yaz", "test case-lər", "test ssenari", "test planı üçün case-lər", or shares a story/requirement to test.
---

# Test Case Generator (QA Lead)

Goal: the **smallest set of cases that covers the risk**, not the longest list.

## 1. Input (cheap first)
- Use, in this order: a test plan from `test-plan` (if one exists in the project, read its scope + risk table only) → requirement/AC text → screenshot.
- Open a URL in the browser **only** if fields/validations are unknown and it is the only source. Then one page read (`get_page_text` / form fields), no repeated snapshots.
- Write assumptions/ambiguities in max 3 bullets. Ask only if a gap blocks meaningful cases.

## 2. Coverage, sized by risk
- High-risk area: positive + negative + boundary (BVA: min-1, min, max, max+1) + 1–2 key edge cases (empty, special chars/XSS string, double submit).
- Medium: positive + main negative.
- Low: one happy-path case, or out of scope with reason.
- Use Equivalence Partitioning to merge cases that test the same class. Decision table/state transition only when rules combine or statuses change.
- Default budget: ~8–15 cases per feature. Need more? State why in one line.
- Every AC maps to ≥1 case; any uncovered AC is listed.

## 3. Case format
CSV column order:
`TC ID, Title, Module, Preconditions, Test Steps, Test Data, Expected Result, Priority, Type, Technique, Linked Requirement, Status`
- ID `TC-<MODULE>-001`; title starts with a verb ("Verify login fails with wrong password").
- Steps numbered in one cell; one observable, specific expected result; one thing per case; no duplicates.
- Priority High/Medium/Low (from risk); Type Positive/Negative/Boundary/UI/Security/Accessibility; Status "Not Run".
- Linked Requirement = a `REQ-###` ID from the test plan's requirements table (several: `REQ-001;REQ-002`). Never invent IDs that are not in the plan.
- In this repo, verify with `python3 -I scripts/validate.py <csv> <1-test-plan.md>` instead of a hand-written check.

## 4. Output (keep chat short)
- ≤10 cases and no file asked: Markdown table in chat.
- Otherwise write a file and show in chat only: counts (by type/priority), AC→TC traceability in one line per AC, file path.
- CSV: UTF-8, comma, all cells quoted, header exactly as above → `~/Downloads/<Feature>_TestCases.csv` (or as `2-test-cases.csv` in the folder the QA Lead gives, e.g. `projects/<slug>/`). Excel → xlsx skill. AI-graded course uploads: notes/reflection go inside the CSV as rows with the same column count.
- Verify without re-reading the whole file: one command that prints row count and flags rows with a wrong column count (e.g. Python `csv` module).
- End with one next step: automate the High ones, or run them.

Respond in the user's language (Azerbaijani by default); case content in English unless asked.
