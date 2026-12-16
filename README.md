# QA Agent System

A small **multi-agent QA team** built on [Claude Code](https://claude.com/claude-code) skills and subagents.
A QA Lead agent plans the work, specialised agents do it, and a human approves the important steps.

> Status: **Phase 2** (QA Lead + Manual QA + validator + Playwright automation). Bug reporting comes next.

## How it works

```
you: /qa-lead <feature, story or URL>
   │
   ▼
qa-lead (skill, orchestrator)
   │  brief
   ▼
qa-manual (subagent, no browser)
   ├─ test-plan skill      → plan.md  (risk analysis, REQ IDs, ambiguities)
   ├─ test-case-generator  → test-cases.csv (linked to REQ IDs)
   └─ scripts/validate.py  → checks the CSV and the REQ → TC links
   │
   ▼
⛔ Human approval gate (you approve or change the test cases)
   │
   ▼
qa-automation (subagent, Playwright)  → tests/*.spec.ts + reports/run-results.md
   │  failures
   ▼
qa-reporter (Phase 3: bug reports, infra vs product, Jira)
```

Agents hand off work through files in `qa-output/<feature>/` and reply with short summaries only.

## Design principles

- **Don't trust agent output blindly**: a script validates every CSV (required fields, unique IDs, allowed values, traceability).
- **Traceability**: every test case links to a requirement ID (`REQ-001`), so you can see which requirements have no test.
- **Ambiguities first**: the plan lists unclear or missing requirements before any test is written.
- **Human in the loop**: test cases need approval; severity/priority are suggestions; nothing goes to Jira without a yes.
- **Least privilege**: each agent gets only the tools it needs; only the automation agent gets a browser.
- **Test environments only**: never production.
- **Test failure ≠ product bug**: infrastructure failures are reported separately (Phase 3).

## Structure

```
.claude/
  skills/qa-lead/            orchestrator
  skills/test-plan/          risk-based test plan (QA manager style)
  skills/test-case-generator risk-sized test cases → CSV
  skills/bug-report/         reproducible bug reports (Phase 3)
  agents/qa-manual.md        manual QA subagent
  agents/qa-automation.md    Playwright subagent (the only one with a browser)
scripts/validate.py          CSV + traceability validator
playwright.config.ts         runs qa-output/*/tests/*.spec.ts, 1 retry, screenshot+trace on failure
qa-output/<feature>/         plan.md, test-cases.csv, tests/, reports/
```

## Usage

Open this folder in Claude Code (desktop app or `claude` in the terminal), then:

```
/qa-lead Test the login page of https://www.saucedemo.com
```

Run the automated tests yourself:

```bash
npm install
npx playwright test
npx playwright show-report
```

Validate a CSV yourself:

```bash
python3 -I scripts/validate.py qa-output/saucedemo-login/test-cases.csv qa-output/saucedemo-login/plan.md
```

## Roadmap

| Phase | Content | Status |
|---|---|---|
| 1 | QA Lead + Manual QA agent + validator | ✅ |
| 2 | Automation agent (Playwright) | ✅ |
| 3 | Reporter agent (bug reports, infra vs product failure, Jira) | ⏳ |
| 4 | README diagram, portfolio link | ⏳ |
| later | API testing agent (Postman), regression selection, CI | — |

## Example

`qa-output/saucedemo-login/` — test plan and test cases for the login page of the public demo shop saucedemo.com.
