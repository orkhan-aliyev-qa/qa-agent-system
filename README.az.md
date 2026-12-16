# QA Agent System

[![QA tests](https://github.com/orkhan-aliyev-qa/qa-agent-system/actions/workflows/tests.yml/badge.svg)](https://github.com/orkhan-aliyev-qa/qa-agent-system/actions/workflows/tests.yml)

[English](README.md) · **Azərbaycanca**

[Claude Code](https://claude.com/claude-code) üzərində qurulmuş **AI ilə işləyən QA komandası**: QA Lead agenti işi planlayır, ixtisaslaşmış agentlər icra edir, **vacib addımları isə insan təsdiqləyir**.

## Necə işləyir

```mermaid
flowchart LR
    IN([Funksiya, URL və ya API]) --> M[Manual QA<br/>plan + test case-lər]
    M --> V{Validator}
    V --> G{{Sən təsdiqləyirsən}}
    G --> A[UI və ya API<br/>avtomatlaşdırma]
    A --> R[Reporter<br/>triage + bug-lar]
    R --> OUT([Hesabat])
    CH([Dəyişiklik]) --> RG[Regression<br/>nəyi yenidən işlətmək]
```

Hər layihə qovluğu işin getdiyi sıra ilə oxunur:

| Fayl | Nədir | Kim yazır |
|---|---|---|
| `1-test-plan.md` | Risklər, tələblər (`REQ-001`…), **açıq suallar** | Manual QA agenti |
| `2-test-cases.csv` | Tələblərə bağlı test case-lər, skriptlə yoxlanılır | Manual QA agenti |
| `3-tests/` | Playwright testləri və ya Postman collection | UI / API automation agenti |
| `4-report.md` | Yekun + icra nəticələri | Automation + Reporter (və ya Lead) |
| `BUG-*.md`, `evidence/` | Screenshot-lu bug draft-ları (yalnız real bug olanda) | Reporter agenti |

## Nümunələr

| Qovluq | Nəyi göstərir |
|---|---|
| [projects/saucedemo-login](projects/saucedemo-login/) | UI: 12 test case, 5 Playwright testi, hamısı keçir |
| [projects/restful-booker-api](projects/restful-booker-api/) | API: 10 test case, Postman collection, 16/16 assertion |
| [projects/regression](projects/regression/) | Dəyişiklik → hansı testlər 3 risk səviyyəsində yenidən işlədilməlidir |
| [demos/reporter-demo](demos/reporter-demo/) | Qəsdən iki fail: biri **real product bug**, biri **sınıq test** — və onların necə ayrıldığı |

## Prinsiplər

- **AI nəticəsinə kor-koranə inanma** — hər test case skriptlə yoxlanılır; bug deməzdən əvvəl test yenidən işlədilir.
- **İnsan prosesin içindədir** — test case-lər təsdiq tələb edir; severity təklifdir; "bəli" olmadan Jira-ya heç nə getmir.
- **Fail olan test ≠ product bug** — hər qırmızı test ayrılır: product bug, test problemi və ya mühit.
- **Minimum icazə, yalnız test saytları** — hər agentə yalnız lazım olan alətlər verilir; production heç vaxt.

## İşə salmaq

```bash
npm install
npx playwright test                       # UI testləri (demo-lar qəsdən fail olur)
npx newman run projects/restful-booker-api/3-tests/restful-booker-api.postman_collection.json
python3 -I scripts/validate.py projects/saucedemo-login/2-test-cases.csv projects/saucedemo-login/1-test-plan.md
```

Agentlərlə: bu qovluğu Claude Code-da aç və `/qa-lead <nəyi test etmək>` yaz.

Ətraflı: **[Necə işləyir — detallar](docs/how-it-works.md)** (ingiliscə) — agentlər, alətlər, qaydalar, qovluq quruluşu, CI, roadmap.
