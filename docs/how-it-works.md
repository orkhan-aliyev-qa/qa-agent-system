# How it works — in detail

[← Back to README](../README.md)

## The full flow

```mermaid
flowchart TD
    U([You: /qa-lead feature, story or URL]) --> L[qa-lead<br/>skill, orchestrator]
    L -->|brief| M[qa-manual<br/>no browser]
    M --> P[1-test-plan.md<br/>risk, REQ IDs, ambiguities]
    M --> C[2-test-cases.csv<br/>linked to REQ IDs]
    C --> V{validate.py<br/>fields, IDs, traceability}
    V -->|errors| M
    V -->|pass| G{{Human approval gate}}
    G -->|change| M
    G -->|approved, UI| A[qa-ui-automation<br/>the only agent with a browser]
    G -->|approved, API| API[qa-api-automation<br/>Postman + Newman]
    A --> T[3-tests/ + 4-report.md run results]
    API --> T
    T -->|all pass| S[Lead writes the summary]
    T -->|failures| R[qa-reporter<br/>no browser]
    R --> X{Triage}
    X -->|product bug| B[BUG-*.md + evidence/]
    X -->|test problem / environment| N[note for automation, not a bug]
    B --> J{{Human decision: file in Jira? which project?}}
    CH([You: a change / release note]) --> L
    L -->|regression mode| RG[qa-regression<br/>impact analysis, 3 tiers]
    RG --> RS[projects/regression/*.md + run commands]
```

Agents hand off work **through files**, and reply to the Lead with short summaries only (this keeps token use low).

## The team

| Part | Type | Job | Tools |
|---|---|---|---|
| `qa-lead` | Skill (you call `/qa-lead`) | Intake, delegation, approval gates, final summary, Jira filing on a yes | all (main session) |
| `qa-manual` | Subagent | Test plan (risks, REQ IDs, ambiguities) + test cases, then runs the validator | Read, Write, Edit, Glob, Bash (validator only) |
| `qa-ui-automation` | Subagent | Approved cases → Playwright specs → run | + Playwright MCP (max 1 snapshot per page) |
| `qa-api-automation` | Subagent | Approved API cases → Postman collection → Newman run | Read, Write, Edit, Glob, Grep, Bash |
| `qa-reporter` | Subagent | Triage failures, bug drafts with evidence, summary | no browser, no Jira |
| `qa-regression` | Subagent | Change → impacted requirements → 3-tier regression suite | read/write files only, runs nothing |

Reused skills (copied into this repo and adapted): `test-plan`, `test-case-generator`, `bug-report` (with a triage table: product bug / test problem / environment / needs investigation).

## Design principles

- **Don't trust agent output blindly**: a script validates every CSV (required fields, unique IDs, allowed values, traceability); agents may not change an assertion to make a test pass.
- **Traceability**: every test case links to a requirement ID (`REQ-001`), so requirements without tests are visible.
- **Ambiguities first**: the plan lists unclear or missing requirements before any test is written; a failure caused by an open ambiguity is a question for the PO, not a bug.
- **Human in the loop**: test cases need approval; severity/priority are suggestions; nothing goes to Jira without a yes and a named project.
- **Least privilege**: each agent gets only the tools it needs; only the UI automation agent gets a browser.
- **Test environments only**: never production.
- **Test failure ≠ product bug**: every red test is triaged; test and environment problems are never filed as bugs.

## Folder layout

```
.claude/
  skills/qa-lead/              orchestrator
  skills/test-plan/            risk-based test plan (QA manager style)
  skills/test-case-generator/  risk-sized test cases → CSV
  skills/bug-report/           failure triage + reproducible bug reports
  agents/qa-manual.md
  agents/qa-ui-automation.md
  agents/qa-api-automation.md
  agents/qa-reporter.md
  agents/qa-regression.md
projects/<feature>/            1-test-plan.md, 2-test-cases.csv, 3-tests/, 4-report.md, BUG-*.md, evidence/
projects/regression/           regression suites chosen from a change description
demos/                         deliberate failures (skipped in CI)
scripts/validate.py            CSV + traceability validator
playwright.config.ts           runs */3-tests/*.spec.ts, 1 retry, screenshot + trace on failure
.github/workflows/tests.yml    CI
```

## CI

GitHub Actions replays the agents' output on every push: validates every test-case CSV, runs the Playwright specs (chromium) and every Postman collection with Newman. Demos are skipped because they fail on purpose. The agents themselves need Claude and are not run in CI.

## Roadmap

| Phase | Content | Status |
|---|---|---|
| 1 | QA Lead + Manual QA agent + validator | ✅ |
| 2 | UI automation agent (Playwright) | ✅ |
| 3 | Reporter agent (triage, bug drafts, Jira on a yes) | ✅ |
| 4 | README diagram, portfolio link | ✅ |
| 5 | CI, API automation agent (Postman/Newman), regression agent | ✅ |
| next | A dedicated Jira project for real-site runs; more browsers in CI | — |
