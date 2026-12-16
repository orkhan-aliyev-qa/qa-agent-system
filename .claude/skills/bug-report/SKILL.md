---
name: bug-report
description: Write a clear, reproducible bug report and optionally file it in Jira. Use when the user found a bug, says "bug yaz", "bug report", "xəta tapdım", pastes an error/screenshot, or after a test run fails and the defect needs documenting.
---

# Bug Report (QA Lead)

A report a developer can reproduce without asking a single question — and nothing more.

## 1. Facts (never invent)
- Take what the user, a failed test or a log already gives: URL/build, environment, steps, data, actual vs expected.
- Reproduce in the browser **only** if steps or evidence are missing and the page is reachable. Then collect just what proves the bug: console errors + the failing network request (method, URL, status, short response snippet) + one screenshot of the failure. No full-page snapshots or repeated reads.
- A fact needed to reproduce is missing → ask once, all questions in one message. Non-critical unknown → "N/A".
- Before writing: is it really a bug? Check expected behaviour against the requirement/AC. If no spec, mark "Expected (assumed)". Check that it's not a duplicate of a bug already in this conversation or Jira search the user asked for.

## 1a. Triage a failed automated test first: product bug or not?
A red test is not automatically a bug. Classify every failure before writing anything:
| Class | Typical signs | What to write |
|---|---|---|
| **Product bug** | App loads, the step runs, but the result differs from the Expected Result in the spec (wrong text, wrong page, broken data) | Full bug report (section 2) |
| **Test problem** | Selector not found / element changed, wrong test data, assertion stricter than the spec | Short note for the automation engineer — no bug report |
| **Environment/infra** | Timeout, network/DNS error, site down (5xx on page load), browser crash, passed on retry (flaky) | Short note; re-run once before deciding |
| **Unclear** | Cannot tell from the evidence | Mark "Needs investigation", say what evidence is missing |
Use the error message, screenshot, trace and whether it passed on retry. When the expected behaviour itself is an open ambiguity in the plan, it is not a bug yet — it is a question for the PO.

## 2. Format
**Title:** `[Area] <what breaks> when <condition>` — under ~80 chars, no "doesn't work".

| Field | Content |
|---|---|
| Environment | OS, browser/version, build, env (dev/stage/prod) |
| Preconditions | user/role, data state, flags |
| Steps to Reproduce | numbered, one action each, with test data |
| Expected Result | per spec (cite it) |
| Actual Result | exact, quote error text |
| Severity | Blocker / Critical / Major / Minor / Trivial |
| Priority | Highest / High / Medium / Low |
| Reproducibility | Always / Intermittent (x of y) / Once |
| Attachments | screenshot, console, network |
| Notes | workaround, related TC ID, first bad build |

Severity = technical impact: Blocker no workaround, blocks testing/release · Critical core function, data loss, security · Major broken with workaround · Minor small issue · Trivial cosmetic.
Priority = business urgency (a typo on the homepage can be Trivial/High). Set both, don't copy one into the other.

## 3. Check
One bug per report · steps work from a clean state · Expected ≠ Actual is obvious · no blame or vague words ("sometimes", "weird").

Severity and priority are suggestions; the human decides.

## 4. Jira (only if asked)
- No default project: ask which Jira project. Do not use KAN (Coursera course project) unless the user names it for that task.
- `createJiraIssue`, type Bug, table in description, Priority set; Assignee/Due date if given (empty fields cost points in graded tasks).
- Reply with the key + link only, not the whole report again.

Respond in the user's language (Azerbaijani by default); field names in English.
