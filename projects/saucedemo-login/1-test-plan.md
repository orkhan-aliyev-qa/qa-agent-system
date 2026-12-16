# Test Plan: SauceDemo Login — v1.0 (2026-12-16)

## 1. Məqsəd
SauceDemo (https://www.saucedemo.com, demo sayt) login səhifəsinin əsas axınının işlədiyini və əsas səhv hallarında düzgün xəta mesajlarının göstərildiyini yoxlamaq. Sual: istifadəçi düzgün məlumatla daxil ola bilirmi, yanlışda isə aydın xəta alırmı?

## 1a. Tələblər (traceability üçün)
| REQ ID | Tələb (test edilə bilən, 1 cümlə) | Mənbə |
|---|---|---|
| REQ-001 | `standard_user` + valid password ilə "Login" basdıqda Products (inventory) səhifəsi açılır. | Brief |
| REQ-002 | `locked_out_user` ilə login cəhdi "Epic sadface: Sorry, this user has been locked out." xətasını göstərir və daxil olmur. | Brief |
| REQ-003 | Username boş olduqda "Epic sadface: Username is required" xətası göstərilir. | Brief |
| REQ-004 | Username dolu, password boş olduqda "Epic sadface: Password is required" xətası göstərilir. | Brief |
| REQ-005 | Yanlış username/password kombinasiyası "Epic sadface: Username and password do not match any user in this service" xətasını göstərir. | Brief |
| REQ-006 | Xəta qutusundakı X düyməsi xəta mesajını bağlayır. | Brief |
| REQ-007 | Səhifədə siyahılanan digər test istifadəçiləri (problem_user, performance_glitch_user, error_user, visual_user) valid password ilə daxil ola bilir. | Brief (səhifədəki siyahı) |
| REQ-008 | Password sahəsi daxil edilən simvolları gizlədir (masked). | Fərziyyə (standart təhlükəsizlik praktikası) |

## 1b. Qeyri-müəyyənliklər (Ambiguities)
| # | Nə əskikdir | Fərziyyə | Kimdən soruşmaq |
|---|---|---|---|
| A1 | Parol qaydaları / uzunluq limitləri yazılmayıb | Limit yoxdur; boundary test etmirik | PO / Dev |
| A2 | N uğursuz cəhddən sonra lockout var-yoxdur bilinmir | Lockout yoxdur; ayrıca test yazmırıq | PO |
| A3 | Username böyük/kiçik hərfə həssasdırmı bilinmir | Həssasdır (Standard_User yanlış sayılır); case yazmırıq, açıq sual | PO / Dev |
| A4 | Session timeout müddəti yazılmayıb | Scope xaricində | Dev |
| A5 | "Remember me" funksiyası yoxdur/yazılmayıb | Yoxdur, test etmirik | PO |
| A6 | Password masking tələb kimi yazılmayıb | Standart praktika kimi gözlənilir (REQ-008) | PO |

## 2. Scope
**Daxildir:** uğurlu login (standard_user + digər test user-lər), locked user, boş sahələr, yanlış credentials, xəta qutusunun bağlanması, Enter ilə submit, password masking, əsas injection sətri.
**Daxil deyil (və niyə):**
- Password boundary/length — tələb yoxdur (A1).
- Lockout, session timeout, remember me — tələb yoxdur (A2, A4, A5).
- problem_user / performance_glitch_user / error_user / visual_user-in login-dən sonrakı davranışı — login scope-u deyil, ayrı modul.
- Cross-browser, mobile, accessibility, performance — 1 günlük smoke büdcəsi; aşağı prioritet.
- Logout və inventory səhifəsinin funksionallığı — ayrı feature.

## 3. Risk analizi
| Modul | Təsir | Ehtimal | Risk | Prioritet |
|---|---|---|---|---|
| Uğurlu login (REQ-001) | 3 | 2 | 6 | Yüksək |
| Locked user bloklanması (REQ-002) | 3 | 2 | 6 | Yüksək |
| Yanlış credentials rədd edilməsi (REQ-005) | 3 | 2 | 6 | Yüksək |
| Boş sahə validasiyası (REQ-003, REQ-004) | 2 | 2 | 4 | Orta |
| Digər test user-lərin login-i (REQ-007) | 2 | 2 | 4 | Orta |
| Xəta qutusunun X ilə bağlanması (REQ-006) | 1 | 2 | 2 | Aşağı |
| Password masking (REQ-008) | 2 | 1 | 2 | Aşağı |

## 4. Yanaşma (Test növləri)
- **Smoke** — REQ-001 (standard_user login) ilk icra olunur; keçməsə digər testlər bloklanır.
- **Functional** — pozitiv (REQ-001, REQ-007), neqativ (REQ-002..REQ-005). Boundary yoxdur (A1).
- **UI** — xəta qutusu və X düyməsi (REQ-006).
- **Security (əsas)** — password masking, sadə SQL/XSS sətrinin generic xəta ilə rədd edilməsi.
- **Manual vs automation** — bu iterasiya tam manual (1 tester, 1 gün). Yüksək prioritetli case-lər sonra automation üçün namizəddir (stabil, təkrarlanan).

## 5. Mühit və Test Data
- URL: https://www.saucedemo.com (public demo).
- Brauzer: Chrome (son versiya), desktop.
- Test hesabları: səhifədə göstərilən username-lər; parol — "valid password (see page)". Dəyərləri sənədə yazmırıq.
- Yanlış data: mövcud olmayan username, yanlış parol, injection sətri.

## 6. Giriş meyarları (Entry criteria)
- Sayt açılır və login formu görünür.
- Test hesabları səhifədə görünür.
- Test case-lər review olunub.

## 7. Çıxış meyarları (Exit criteria)
- Yüksək prioritetli case-lərin 100%-i icra olunub.
- Bütün case-lərin ≥ 90%-i icra olunub.
- Açıq Critical/High bug = 0 (və ya qəbul edilmiş qərarla sənədləşdirilib).
- Pass rate ≥ 95% (bilinən bug-lar istisna).

## 8. Cədvəl və Resurslar
1 manual tester, 1 gün:
- 0.5 saat — mühit yoxlanışı, smoke (REQ-001).
- 2 saat — Yüksək prioritetli case-lər.
- 2 saat — Orta/Aşağı case-lər.
- 1.5 saat — bug report-lar (Jira), re-test.
- 1 saat — test summary report.

## 9. Risklər (layihə riskləri) və azaldılması
- Demo sayt əlçatan olmaya bilər → icranı başqa vaxta keçir, bloklanmış kimi qeyd et.
- Qeyri-müəyyənliklər (A1–A6) cavabsız qala bilər → fərziyyələrlə davam et, summary-də göstər.
- Vaxt azdır → Aşağı prioritetli case-lər ilk qurban verilir (risk: masking/X düyməsi xətaları gec tapılar).

## 10. Deliverables
- `2-test-cases.csv` (bu qovluqda), bug report-lar, `4-report.md` (test summary).

## Fərziyyələr / Açıq suallar
- Fərziyyələr: 1b cədvəlindəki A1–A6 fərziyyələri.
- Açıq suallar: username case-sensitive-dirmi (A3)? Lockout mexanizmi varmı (A2)?
