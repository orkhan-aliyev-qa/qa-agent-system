# QA Agent System

[![QA tests](https://github.com/orkhan-aliyev-qa/qa-agent-system/actions/workflows/tests.yml/badge.svg)](https://github.com/orkhan-aliyev-qa/qa-agent-system/actions/workflows/tests.yml)

**English** · [Azərbaycanca](README.az.md)

An **AI-assisted QA team** built on [Claude Code](https://claude.com/claude-code): a QA Lead agent plans the work, specialised agents do it, and **a human approves the important steps**.

## How it works

```mermaid
flowchart LR
    IN([Feature, URL or API]) --> M[Manual QA<br/>plan + test cases]
    M --> V{Validator}
    V --> G{{You approve}}
    G --> A[UI or API<br/>automation]
    A --> R[Reporter<br/>triage + bugs]
    R --> OUT([Report])
    CH([A change]) --> RG[Regression<br/>what to re-run]
```

Every project folder reads in the order the work happened:

| File | What it is | Written by |
|---|---|---|
| `1-test-plan.md` | Risks, requirements (`REQ-001`…), **open questions** | Manual QA agent |
| `2-test-cases.csv` | Test cases linked to requirements, checked by a script | Manual QA agent |
| `3-tests/` | Playwright specs or a Postman collection | UI / API automation agent |
| `4-report.md` | Summary + run results | Automation + Reporter (or Lead) |
| `BUG-*.md`, `evidence/` | Bug drafts with screenshots (only if a real bug is found) | Reporter agent |

## Examples

| Folder | What it shows |
|---|---|
| [projects/saucedemo-login](projects/saucedemo-login/) | UI: 12 test cases, 5 Playwright tests, all green |
| [projects/restful-booker-api](projects/restful-booker-api/) | API: 10 test cases, Postman collection, 16/16 assertions |
| [projects/regression](projects/regression/) | A change → which tests to re-run, in 3 risk tiers |
| [demos/reporter-demo](demos/reporter-demo/) | Two failures on purpose: one **real product bug**, one **broken test** — and how they are told apart |

## Principles

- **Don't trust AI output blindly** — a script validates every test case; agents re-run before calling something a bug.
- **Human in the loop** — test cases need approval; severity is a suggestion; nothing goes to Jira without a yes.
- **Test failure ≠ product bug** — every red test is triaged: product bug, test problem or environment.
- **Least privilege, test sites only** — each agent gets only the tools it needs; never production.

## Run it

```bash
npm install
npx playwright test                       # UI tests (demos fail on purpose)
npx newman run projects/restful-booker-api/3-tests/restful-booker-api.postman_collection.json
python3 -I scripts/validate.py projects/saucedemo-login/2-test-cases.csv projects/saucedemo-login/1-test-plan.md
```

With the agents: open this folder in Claude Code and type `/qa-lead <what to test>`.

More: **[How it works in detail](docs/how-it-works.md)** — agents, tools, rules, folder layout, CI, roadmap.
