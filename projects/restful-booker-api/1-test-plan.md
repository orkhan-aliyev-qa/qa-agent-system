# Test Plan: Restful Booker API — v1.0 (2026-12-16)

## 1. Məqsəd
Public demo REST API-nin (https://restful-booker.herokuapp.com) əsas booking axınının (auth → create → read → update → delete) sənədə uyğun işlədiyini və icazəsiz dəyişikliklərin bloklandığını yoxlamaq (API smoke + əsas neqativlər).

## 1a. Tələblər (traceability üçün)
| REQ ID | Tələb (test edilə bilən, 1 cümlə) | Mənbə |
|---|---|---|
| REQ-001 | POST /auth düzgün demo credentials ilə 200 və boş olmayan `token` qaytarır | apidoc |
| REQ-002 | GET /booking 200 və `{"bookingid": n}` obyektlərindən ibarət array qaytarır | apidoc |
| REQ-003 | GET /booking/{id} mövcud id üçün 200 və tam booking (firstname, lastname, totalprice, depositpaid, bookingdates, additionalneeds), naməlum id üçün 404 qaytarır | apidoc |
| REQ-004 | POST /booking etibarlı booking JSON ilə 200, `bookingid` və göndərilən datanı əks etdirən `booking` qaytarır | apidoc |
| REQ-005 | PUT /booking/{id} token cookie ilə 200 və yenilənmiş booking, auth olmadan 403 qaytarır | apidoc |
| REQ-006 | DELETE /booking/{id} token cookie ilə 201 (sənəddəki qəribəlik), auth olmadan 403 qaytarır | apidoc |
| REQ-007 | GET /ping 201 qaytarır (health check) | apidoc |

## 1b. Qeyri-müəyyənliklər (Ambiguities)
- Booking sahələri üçün validasiya qaydaları yazılmayıb (checkout < checkin, mənfi qiymət, əskik sahələr) → bu raundda test etmirik, sonrakı raund üçün açıq sual → API sahibindən (docs müəllifi) soruşmaq.
- Yanlış credentials ilə /auth-un status kodu və cavabı sənəddə dəqiq deyil → yalnız uğurlu auth test olunur → API sahibi.
- Token-in ömrü (expiry) yazılmayıb → token hər run-da yenidən alınır → API sahibi.
- Rate limit yazılmayıb → run-lar az sayda sorğu ilə aparılır → API sahibi.
- DELETE-in 201 qaytarması standart deyil (adətən 200/204) → sənədə uyğun 201 gözləyirik → API sahibi.

## 2. Scope
**Daxildir:** /auth, /booking (GET list, GET by id, POST, PUT, DELETE), /ping; pozitiv + əsas auth neqativləri (403) + 404.
**Daxil deyil (və niyə):** PATCH partial update və filter query-ləri (vaxt, aşağı risk); sahə validasiyası (qaydalar yoxdur — ambiguity); performance/load (public demo, rate limit naməlum); Basic auth variantı (cookie token yolu kifayətdir, eyni icazə məntiqi).

## 3. Risk analizi
| Modul | Təsir | Ehtimal | Risk | Prioritet |
|---|---|---|---|---|
| PUT/DELETE icazə yoxlaması (403) | 3 | 2 | 6 | Yüksək |
| Booking CRUD (create/read/update/delete) | 3 | 2 | 6 | Yüksək |
| Auth token alınması | 3 | 2 | 6 | Yüksək |
| GET /booking list | 2 | 1 | 2 | Aşağı (Medium case) |
| /ping | 1 | 2 | 2 | Aşağı (Medium case) |

## 4. Yanaşma (Test növləri)
- Smoke: /ping + auth + create/get — hər run-un əvvəlində.
- Functional: pozitiv CRUD, neqativ 403/404.
- Security (əsas): auth olmadan PUT/DELETE.
- Automation: bütün High case-lər Postman collection + Newman ilə (API sürətli və stabil, manual dəyəri azdır).

## 5. Mühit və Test Data
Base URL: https://restful-booker.herokuapp.com (public demo, production deyil). Credentials: demo credentials from the public docs (collection variable-da). Test booking hər run-da yaradılır və sonda silinir.

## 6. Giriş meyarları (Entry criteria)
GET /ping 201 qaytarır; demo credentials ilə token alınır.

## 7. Çıxış meyarları (Exit criteria)
High case-lərin 100%-i icra olunub; açıq Critical/High bug = 0 və ya hər biri bug report kimi qeyd olunub; pass rate ≥ 90%.

## 8. Cədvəl və Resurslar
0.5 gün: plan + case-lər (qa-manual), automation + run (qa-api-automation), hesabat (qa-reporter).

## 9. Risklər və azaldılması
- Public demo API yatıb/yavaşdır (Heroku) → 5xx və ya timeout olarsa "environment" kimi qeyd et, sonra təkrar run.
- Başqa istifadəçilər datanı dəyişə bilər → hər run öz booking-ini yaradır və id ilə işləyir.

## 10. Deliverables
2-test-cases.csv, Postman collection (3-tests/), 4-report.md, lazım olarsa bug report-lar.

## Fərziyyələr / Açıq suallar
- POST/PUT sorğularında `Content-Type` və `Accept: application/json` header-ləri göndərilir.
- Açıq suallar 1b bölməsindədir.
