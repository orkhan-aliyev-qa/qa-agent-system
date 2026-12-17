# Test Plan: Toolshop — Axtarış/Filter və Səbət — v1.0 (2026-12-17)

## 1. Məqsəd
Practice Software Testing – Toolshop v5.0 (https://practicesoftwaretesting.com, test saytı, production deyil) üzərində məhsul axtarışı/filter/sort və səbət (cart) axınının əsas hissələrinin düzgün işlədiyini yoxlamaq. Sual: guest istifadəçi lazım olan məhsulu tapıb, səbətə düzgün miqdar və qiymətlə əlavə edib checkout addımına çata bilirmi?

## 1a. Tələblər (traceability üçün)
Formal AC yoxdur; tələblər Lead-in ana səhifəni bir dəfə oxumasından (Brief) götürülüb.

| REQ ID | Tələb (test edilə bilən, 1 cümlə) | Mənbə |
|---|---|---|
| REQ-001 | Ana səhifə məhsulları grid şəklində (ad, şəkil, qiymət) pagination ilə göstərir. | Brief |
| REQ-002 | Axtarış sahəsinə mətn yazıb "Search" basdıqda yalnız adında həmin mətn olan məhsullar göstərilir. | Brief |
| REQ-003 | Nəticəsi olmayan axtarış "no results" tipli mesaj göstərir. | Brief |
| REQ-004 | Axtarışın clear/reset funksiyası tam məhsul siyahısını geri qaytarır. | Brief |
| REQ-005 | Sort dropdown (Name A-Z/Z-A, Price High-Low/Low-High, CO2 A-E/E-A) siyahını seçilmiş qaydada sıralayır. | Brief |
| REQ-006 | Price Range slider yalnız seçilmiş aralıqda qiyməti olan məhsulları göstərir (default 1..100, max 200). | Brief |
| REQ-007 | Category və Brand checkbox filterləri siyahını daraldır və axtarışla birlikdə (AND) işləyir. | Brief |
| REQ-008 | Məhsul detal səhifəsi (/product/<id>) ad, qiymət, təsvir, quantity (+/-) və "Add to cart" göstərir. | Brief |
| REQ-009 | "Add to cart" toast göstərir və navbar-dakı cart ikonu əlavə edilən miqdarı göstərir. | Brief |
| REQ-010 | Stokda olmayan məhsulda "Add to cart" deaktivdir. | Brief |
| REQ-011 | Cart səhifəsi (/checkout) hər məhsul üçün quantity, qiymət, line total və ümumi cart total göstərir (line total = qiymət × quantity). | Brief |
| REQ-012 | Cart-da quantity dəyişdikdə line total, cart total və navbar sayğacı yenilənir. | Brief |
| REQ-013 | Cart-dan məhsul silinə bilir; boş cart halı düzgün göstərilir. | Brief |
| REQ-014 | Guest istifadəçi cart-ı istifadə edib "Proceed to checkout" ilə növbəti checkout addımına keçə bilir. | Brief |
| REQ-015 | Quantity sahəsi yanlış dəyərləri (0, mənfi, mətn) qəbul etmir. | Fərziyyə (standart e-commerce praktikası) |
| REQ-016 | Məhsul kartındakı "Compare" düyməsi məhsulu müqayisəyə əlavə edir. | Brief (aşağı prioritet) |

## 1b. Qeyri-müəyyənliklər (Ambiguities)
| # | Nə əskikdir | Fərziyyə | Kimdən soruşmaq |
|---|---|---|---|
| A1 | Axtarış yalnız ada görə, yoxsa təsvir/kateqoriyaya görə də işləyir; case-insensitive/partial match olub-olmadığı yazılmayıb | Ada görə, case-insensitive, partial match | PO / Dev |
| A2 | No-results mesajının dəqiq mətni bilinmir | İstənilən aydın "no products found" tipli mesaj qəbul edilir | PO |
| A3 | Clear/reset ayrı düymədir, yoxsa sahəni boşaldıb Search basmaq kifayətdir | Ayrıca "X"/Reset düyməsi var | PO / UI |
| A4 | Price slider sərhədləri daxil edilir (inclusive) mi; default 1..100 ilkin siyahını filtrləyirmi | Sərhədlər inclusive; default 1..100 aktiv filterdir | Dev |
| A5 | Eyni sahədə filterlərin məntiqi (2 kateqoriya = OR?), sahələr arası AND | Eyni qrup daxilində OR, qruplar və axtarış arası AND | PO |
| A6 | Quantity min/max limiti (məs. max 99 və ya stok sayı) yazılmayıb | Min 1; max naməlum — max boundary yalnız müşahidə, açıq sual | PO / Dev |
| A7 | Eyni məhsulu ikinci dəfə əlavə etmək ayrı sətir yaradır, yoxsa quantity-ni artırır | Quantity artır (bir sətir) | PO |
| A8 | Navbar sayğacı məhsul sayını, yoxsa ümumi ədədi göstərir | Ümumi ədəd (quantity cəmi) | PO |
| A9 | Guest cart səhifə yenilənəndə/yeni tab-da saxlanılırmı (session/local storage) | Refresh-dən sonra saxlanılır | Dev |
| A10 | Out-of-stock məhsulun hansı olduğu və necə göstərildiyi (etiket?) bilinmir | Ən azı bir out-of-stock məhsul test data-da var, "Out of stock" etiketi ilə | Dev / test data owner |
| A11 | Qiymət formatı, valyuta və yuvarlaqlaşdırma qaydası yazılmayıb | $ və 2 onluq rəqəm | PO |
| A12 | Compare funksiyasının nəticəsi (səhifə/panel, max məhsul sayı) yazılmayıb | Compare siyahısında məhsul görünür; dərin test edilmir | PO |

## 2. Scope
**Daxildir:** məhsul grid + pagination (smoke), axtarış (pozitiv, no-results, reset, xüsusi simvollar), sort (ad və qiymət), price range, category/brand filter + axtarışla kombinasiya, detal səhifə, add to cart (toast + sayğac), out-of-stock, cart hesablamaları, quantity dəyişmə/boundary, silmə, guest ilə checkout addımına keçid, compare (1 smoke).
**Daxil deyil (və niyə):**
- Login/registration — Lead tərəfindən scope xaricində.
- Ödəniş və checkout-un tamamlanması (ünvan, payment) — scope xaricində; yalnız checkout addımına çatma yoxlanılır.
- Contact form, i18n/dil dəyişmə — scope xaricində.
- CO2 sort-un dərin yoxlanması — rating məntiqi sənədləşməyib (aşağı risk); yalnız açıq qalır.
- Rentals, favorites, digər menyu bölmələri — bu feature-a aid deyil.
- Performance, cross-browser, mobile, a11y — smoke büdcəsi; aşağı prioritet, növbəti iterasiyaya.
- API səviyyəli testlər — ayrıca qa-api tapşırığı.

## 3. Risk analizi
| Modul | Təsir | Ehtimal | Risk | Prioritet |
|---|---|---|---|---|
| Cart hesablamaları və quantity (REQ-011, 012, 015) | 3 | 3 | 9 | Yüksək |
| Add to cart + sayğac (REQ-008, 009) | 3 | 2 | 6 | Yüksək |
| Guest checkout-a keçid (REQ-014) | 3 | 2 | 6 | Yüksək |
| Axtarış (REQ-002, 003, 004) | 3 | 2 | 6 | Yüksək |
| Out-of-stock (REQ-010) | 3 | 2 | 6 | Yüksək |
| Filterlər + kombinasiya (REQ-006, 007) | 2 | 3 | 6 | Yüksək |
| Cart-dan silmə (REQ-013) | 2 | 2 | 4 | Orta |
| Sort (REQ-005) | 2 | 2 | 4 | Orta |
| Grid + pagination (REQ-001) | 2 | 1 | 2 | Aşağı (smoke) |
| Compare (REQ-016) | 1 | 2 | 2 | Aşağı |

## 4. Yanaşma (Test növləri)
- **Smoke** — grid açılır, axtarış işləyir, add to cart → cart → checkout addımı; hər build-dən sonra ilk.
- **Functional** — pozitiv; neqativ (no-results, out-of-stock, yanlış quantity); boundary (quantity 0/1, price slider sərhədləri); 1 security case (axtarışda XSS sətri).
- **Regression** — cart hesablamaları və add-to-cart axını (pul ilə bağlı) hər release-də.
- **Manual vs automation** — əvvəl manual icra; High case-lər (axtarış, add to cart, cart total, checkout keçidi) Playwright ilə avtomatlaşdırılmağa namizəddir, çünki stabil və təkrarlanandır. Slider/sort vizual yoxlamaları manual qalır.

## 5. Mühit və Test Data
- URL: https://practicesoftwaretesting.com (Toolshop v5.0, public test saytı); Chrome son versiya (əsas).
- Hesab: lazım deyil (guest). Data ictimai mühitdədir və başqaları tərəfindən dəyişdirilə bilər.
- Lazım olan data: adı məlum məhsul (məs. "Pliers"), out-of-stock məhsul (A10), fərqli kateqoriya/brend məhsulları, 100-200 aralığında qiyməti olan məhsul.

## 6. Giriş meyarları (Entry criteria)
- Sayt açılır və ana səhifə grid-i yüklənir (smoke keçib).
- Ən azı bir out-of-stock məhsulun ID-si məlumdur (yoxdursa REQ-010 Blocked).
- Açıq suallar A1, A5, A7 üçün fərziyyələr Lead tərəfindən qəbul edilib.

## 7. Çıxış meyarları (Exit criteria)
- High prioritetli case-lərin 100%-i icra olunub.
- Açıq Critical/High bug = 0 (və ya Lead tərəfindən qəbul edilmiş istisna).
- Ümumi pass rate ≥ 90%.
- Hər REQ ən azı 1 case ilə əhatə olunub (validator: Uncovered = none).

## 8. Cədvəl və Resurslar
- 1 Manual QA, ~1 gün: 0.5 saat smoke → 3 saat High (cart, axtarış, filter) → 1.5 saat Medium/Low → 1 saat bug report və summary.
- Automation (qa-automation) High case-lərdən sonra.

## 9. Riskler (layihə riskləri) və azaldılması
- Public mühitdə data dəyişə bilər (stok, qiymət) → test zamanı faktiki dəyəri qeyd et, hardcode etmə.
- Formal AC yoxdur → Ambiguity-lər nəticəsində "bug" əvəzinə "açıq sual" kimi qeyd et.
- Sayt əlçatmaz ola bilər → icranı təxirə sal, Blocked status ver.

## 10. Deliverables
`2-test-cases.csv`, bug report-lar, test summary report.

## Fərziyyələr / Açıq suallar
- Bütün tələblər bir dəfəlik səhifə oxunuşundan götürülüb — Fərziyyə; açıq suallar 1b bölməsindədir (A1–A12).
- Guest cart-ın işlədiyi Brief-də deyilib, lakin saxlanma müddəti naməlumdur (A9).

Bu plana əsasən test case-ləri yazım? (test-case-generator)
