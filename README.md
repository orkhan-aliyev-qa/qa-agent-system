# QA Agent System

[![QA tests](https://github.com/orkhan-aliyev-qa/qa-agent-system/actions/workflows/tests.yml/badge.svg)](https://github.com/orkhan-aliyev-qa/qa-agent-system/actions/workflows/tests.yml)

A small **multi-agent QA team** built on [Claude Code](https://claude.com/claude-code) skills and subagents.
A QA Lead agent plans the work, specialised agents do it, and a human approves the important steps.

> Status: **v1 complete (Phases 1–4)** — full flow works: plan → test cases → approval → Playwright → failure triage → bug drafts → Jira (on your yes).

## How it works

```mermaid
flowchart TD
    U([You: /qa-lead feature, story or URL]) --> L[qa-lead<br/>skill, orchestrator]
    L -->|brief| M[qa-manual<br/>subagent, no browser]
    M --> P[plan.md<br/>risk, REQ IDs, ambiguities]
    M --> C[test-cases.csv<br/>linked to REQ IDs]
    C --> V{validate.py<br/>fields, IDs, traceability}
    V -->|errors| M
    V -->|pass| G{{Human approval gate}}
    G -->|change| M
    G -->|approved, UI| A[qa-automation<br/>subagent, the only one with a browser]
    G -->|approved, API| API[qa-api<br/>subagent, Postman + Newman]
    A --> T[specs/collections + run-results.md]
    API --> T
    T -->|all pass| S[qa-summary.md]
    T -->|failures| R[qa-reporter<br/>subagent, no browser]
    R --> X{Triage}
    X -->|product bug| B[BUG-*.md draft]
    X -->|test problem / environment| N[note for automation, not a bug]
    B --> J{{Human decision: file in Jira? which project?}}
    R --> S
    CH([You: a change / release note]) --> L
    L -->|regression mode| RG[qa-regression<br/>impact analysis, 3 tiers]
    RG --> RS[regression suite + run commands]
```

CI (GitHub Actions) replays the agents' output on every push: validates every test-case CSV, runs the Playwright specs and every Postman collection. The agents themselves need Claude and are not run in CI.

Agents hand off work through files in `qa-output/<feature>/` and reply with short summaries only.

## Design principles

- **Don't trust agent output blindly**: a script validates every CSV (required fields, unique IDs, allowed values, traceability).
- **Traceability**: every test case links to a requirement ID (`REQ-001`), so you can see which requirements have no test.
- **Ambiguities first**: the plan lists unclear or missing requirements before any test is written.
- **Human in the loop**: test cases need approval; severity/priority are suggestions; nothing goes to Jira without a yes.
- **Least privilege**: each agent gets only the tools it needs; only the automation agent gets a browser.
- **Test environments only**: never production.
- **Test failure ≠ product bug**: every red test is triaged first; test and environment problems are never filed as bugs.

## Structure

```
.claude/
  skills/qa-lead/            orchestrator
  skills/test-plan/          risk-based test plan (QA manager style)
  skills/test-case-generator risk-sized test cases → CSV
  skills/bug-report/         failure triage + reproducible bug reports
  agents/qa-manual.md        manual QA subagent
  agents/qa-automation.md    Playwright subagent (the only one with a browser)
  agents/qa-reporter.md      triage + bug drafts + QA summary
  agents/qa-api.md           API tests: Postman collection + Newman
  agents/qa-regression.md    change impact analysis → risk-tiered regression suite
.github/workflows/tests.yml  CI: validator + Playwright + Newman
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
npx newman run qa-output/restful-booker-api/tests/restful-booker-api.postman_collection.json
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
| 3 | Reporter agent (bug reports, infra vs product failure, Jira) | ✅ |
| 4 | README diagram, portfolio link | ✅ |
| 5 | CI, API agent (Postman/Newman), regression agent | ✅ |

## Example

- `qa-output/saucedemo-login/` — test plan, 12 test cases and Playwright tests for the login page of the public demo shop saucedemo.com.
- `qa-output/restful-booker-api/` — API plan, 10 cases and a Newman-run Postman collection for the Restful Booker practice API.
- `qa-output/regression/` — regression suites chosen from a change description.
- `qa-output/reporter-demo/` — deliberate failures (one product bug, one broken test) to show how the reporter triages them.
