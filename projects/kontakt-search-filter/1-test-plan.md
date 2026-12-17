# Test Plan: Kontakt.az — Məhsul axtarışı və filtrləmə — v1.0 (2026-12-17)

**Status:** Test case-lər təsdiqləndi (2026-12-17). Scope: yalnız manual, automation yoxdur. İcra: manual tester tərəfindən.

## 1. Məqsəd
Kontakt.az-da istifadəçinin axtarış, filtr, sıralama və səhifələmə vasitəsilə lazım olan məhsulu düzgün, ardıcıl və etibarlı şəkildə tapa bildiyini yoxlamaq. Sual: "Axtarış nəticələri və filtrlər istifadəçini səhv məhsula/qiymətə yönləndirmirmi?"

**Vacib məhdudiyyət:** kontakt.az **production** saytdır. Scope yalnız **manual** və yalnız **read-only** hərəkətlərdir (axtarış, filtr, sıralama, səhifələmə, baxış). Sifariş, hesab yaratma, load/stress, injection/security hücum testləri production-da edilmir.

## 1a. Tələblər (traceability üçün)
Yazılı tələb/AC yoxdur. Tələblər 2026-12-17 tarixində bir səhifə oxunuşu ilə müşahidə olunan davranışdan və fərziyyələrdən çıxarılıb.

| REQ ID | Tələb (test edilə bilən, 1 cümlə) | Mənbə |
|---|---|---|
| REQ-001 | Header-də "Axtarış..." placeholder-li axtarış sahəsi var; termin yazıb Enter basdıqda `https://kontakt.az/search?q=<termin>` açılır. | Müşahidə |
| REQ-002 | Nəticə səhifəsində başlıq `"<termin>" sözü üzrə axtarış`, alt başlıq `'<termin>' üçün axtarış nəticəsi` və say sətri `N məhsul tapıldı` göstərilir. | Müşahidə |
| REQ-003 | Nəticələr sorğuya uyğundur və ən uyğun məhsullar (məs. "iphone" üçün iPhone cihazları) ilk sırada gəlir. | Müşahidə + Fərziyyə |
| REQ-004 | Axtarış böyük/kiçik hərfə həssas deyil və əvvəl/sondakı boşluqlar nəticəyə təsir etmir. | Fərziyyə |
| REQ-005 | Azərbaycan hərfləri (ə, ş, ç, ğ, ı, ö, ü), transliterasiya variantları və kiril/rus/ingilis sorğuları uyğun nəticə verir. | Fərziyyə |
| REQ-006 | Nəticəsi olmayan sorğuda aydın "nəticə tapılmadı" vəziyyəti göstərilir; kiçik yazı səhvlərində uyğun nəticə və ya təklif verilir. | Fərziyyə |
| REQ-007 | Boş və ya yalnız boşluqdan ibarət sorğu xəta səhifəsinə aparmır (axtarış başlamır və ya neytral vəziyyət göstərilir). | Fərziyyə |
| REQ-008 | Xüsusi simvollar və çox uzun sorğu səhifəni sındırmır, mətn olduğu kimi (escape olunmuş) göstərilir. | Fərziyyə |
| REQ-009 | Məhsul kartında: endirim faizi badge-i, etiketlər ("yalnız onlayn", "çatdırılma 0 ₼", "2 saat/0₼"), ad, reytinq və ya "Rəy yaz", köhnə qiymət, endirim məbləği, yeni qiymət (₼) və kredit sətri ("ayda X ₼-dan") göstərilir. | Müşahidə |
| REQ-010 | Kartdakı qiymətlər ardıcıldır: köhnə qiymət − endirim məbləği = yeni qiymət, endirim faizi məbləğə uyğundur. | Fərziyyə |
| REQ-011 | "Sıralama" seçimləri nəticələri seçilmiş qaydaya (məs. qiymət artan/azalan) uyğun düzür. | Müşahidə (seçimlər yoxlanmayıb) |
| REQ-012 | "Filtrlər" paneli (kateqoriya, brend, qiymət, atributlar, mövcudluq) nəticələri daraldır və "N məhsul tapıldı" sayı yenilənir. | Müşahidə + Fərziyyə |
| REQ-013 | Bir neçə filtr birlikdə düzgün tətbiq olunur və filtrləri təmizləmək ilkin nəticələri bərpa edir. | Fərziyyə |
| REQ-014 | Qiymət aralığı filtri sərhəd dəyərlərini düzgün daxil edir və etibarsız aralığı (min > max, mənfi) idarə edir. | Fərziyyə |
| REQ-015 | Hər yükləmədə 16 məhsul göstərilir; "Daha çox göstər" növbəti 16 məhsulu təkrarsız əlavə edir; nömrəli səhifələmə (1 2 3 … 74) düzgün səhifəni açır. | Müşahidə |
| REQ-016 | Filtr və sıralama vəziyyəti səhifələmə, "Daha çox göstər", Back düyməsi, səhifə yenilənməsi və URL paylaşımı zamanı saxlanılır. | Fərziyyə |
| REQ-017 | Mövcud olmayan URL (məs. `/catalogsearch/result/?q=iphone`) "Ups, səhifə mövcud deyil" 404 səhifəsini göstərir. | Müşahidə |
| REQ-018 | Axtarış sahəsində yazarkən autocomplete/təkliflər (əgər varsa) uyğun və seçilə biləndir. | Fərziyyə |
| REQ-019 | Mobil viewport-da axtarış, filtr, sıralama, kartlar və səhifələmə istifadə oluna biləndir. | Fərziyyə |
| REQ-020 | Nəticədə məhsul kartına klik məhsul səhifəsini açır və eyni ad/qiymət göstərilir. | Fərziyyə |
| REQ-021 | Axtarış və filtrlər yalnız klaviatura ilə istifadə oluna bilər (əsas accessibility). | Fərziyyə |

## 1b. Qeyri-müəyyənliklər (Ambiguities)
| # | Nə əskikdir | Fərziyyə ilə davam | Kimdən soruşmaq |
|---|---|---|---|
| A1 | Relevance/ranking qaydaları: "iphone" 1179 nəticə verir, ilk səhifədə yalnız iPhone-lar var — aksesuarlar/örtüklər daxildirmi? | Aksesuarlar daxil ola bilər, amma cihazlar ilk sırada olmalıdır | Product Owner |
| A2 | Filtr seçimlərinin dəqiq siyahısı yoxlanmayıb | Tipik: kateqoriya, brend, qiymət aralığı, yaddaş/rəng, mövcudluq | PO / UI |
| A3 | "Sıralama" seçimləri və default sıralama məlum deyil | Default "uyğunluq"; qiymət artan/azalan mövcuddur | PO |
| A4 | Boş sorğuda gözlənilən davranış | Axtarış başlamır və ya xəta olmadan neytral səhifə | PO |
| A5 | Nəticə olmayan sorğu üçün mətn/UX ("nəticə tapılmadı", təkliflər) | Aydın boş vəziyyət mesajı göstərilir | PO / UX |
| A6 | Transliterasiya, yazı səhvi tolerantlığı, kiril/rus sorğu dəstəyi tələbdirmi? ("soyuducu" vs "soyuduçu") | Ən azı Azərbaycan hərfli və hərfsiz variant eyni nəticə verməlidir | PO |
| A7 | Sorğunun maksimum uzunluğu | ~255 simvol; uzun sorğu xəta vermədən kəsilir/işlənir | Dev |
| A8 | Autocomplete/təklif funksiyası varmı? | Varsa test edilir; yoxdursa case "Skipped" | PO |
| A9 | Filtr/sıralama URL-də saxlanılırmı (paylaşma, Back)? | Bəli, URL parametrləri ilə | Dev |
| A10 | "Daha çox göstər" ilə nömrəli səhifələmə necə əlaqəlidir (load more sonrası səhifə nömrəsi dəyişirmi)? | Load more aktiv səhifəni növbətiyə keçirir, təkrar məhsul olmur | Dev / UX |
| A11 | Qiymət aralığı filtrinin sərhədləri daxildirmi (inclusive), endirimli yoxsa köhnə qiymətə görə işləyir? | Inclusive, yeni (endirimli) qiymətə görə | PO |
| A12 | Endirim faizinin yuvarlaqlaşdırma qaydası və kredit ("ayda X ₼-dan") hesabının müddəti | Faiz tam ədədə yuvarlaqlaşdırılır; kredit sətri yalnız göstərilir, hesab yoxlanmır | PO / Maliyyə |
| A13 | Nəticə sayı stok olmayan məhsulları da sayırmı? | Bəli, mövcudluq filtri ilə ayrılır | PO |

## 2. Scope
**Daxildir:** header axtarışı, nəticə səhifəsi (başlıq/say), relevance (müşahidə səviyyəsində), sorğu variantları (dil, hərf, boşluq, simvol, uzunluq), məhsul kartı və qiymət ardıcıllığı, sıralama, filtrlər və kombinasiyaları, qiymət sərhədləri, "Daha çox göstər" + səhifələmə, vəziyyətin saxlanması (Back/URL/reload), 404, autocomplete (varsa), mobil viewport, əsas klaviatura istifadəsi.

**Daxil deyil (və niyə):**
- Performance / load / stress — out of scope – needs staging (production-a yük vermək olmaz).
- Injection (SQL/XSS payload), security skan — out of scope – needs staging (production-da hücum testi qadağandır). Yalnız zərərsiz xüsusi simvolların göstərilməsi yoxlanılır.
- Səbət, sifariş, ödəniş, kredit müraciəti, hesab yaratma/giriş — production-da data/pul təsiri; bu planın mövzusu deyil.
- Automation — tapşırıq yalnız manualdır.
- Tam accessibility audit (WCAG) — vaxt; yalnız klaviatura əsasları.
- Kontent düzgünlüyü (məhsul təsvirləri, stok dəqiqliyi backend ilə) — məlumat mənbəyinə çıxış yoxdur.

## 3. Risk analizi
| Modul | Təsir | Ehtimal | Risk | Prioritet |
|---|---|---|---|---|
| Axtarış nəticələri / relevance (REQ-001..003) | 3 | 3 | 9 | Yüksək |
| Filtrlər + kombinasiya + qiymət aralığı (REQ-012..014) | 3 | 3 | 9 | Yüksək |
| Kartda qiymət ardıcıllığı (REQ-009, 010) | 3 | 2 | 6 | Yüksək |
| Vəziyyətin saxlanması: səhifələmə/Back/URL (REQ-015, 016) | 2 | 3 | 6 | Yüksək |
| Sorğu variantları: AZ hərf, translit, dil, yazı səhvi (REQ-004..006) | 2 | 3 | 6 | Yüksək |
| Sıralama (REQ-011) | 2 | 2 | 4 | Orta |
| Boş/xüsusi simvol/uzun sorğu (REQ-007, 008) | 2 | 2 | 4 | Orta |
| Mobil viewport (REQ-019) | 2 | 2 | 4 | Orta |
| Autocomplete, məhsul səhifəsinə keçid (REQ-018, 020) | 2 | 2 | 4 | Orta |
| 404, klaviatura (REQ-017, 021) | 1 | 2 | 2 | Aşağı |

## 4. Yanaşma (Test növləri)
- **Smoke** (ilk 15 dəq): "iphone" axtarışı → nəticə/say → bir filtr → bir sıralama → "Daha çox göstər".
- **Functional:** pozitiv (əsas axtarış/filtr), neqativ (nəticəsiz, boş, etibarsız qiymət aralığı), boundary (qiymət sərhədləri, uzun sorğu, son səhifə).
- **Regression:** gələcək relizlərdə High case-lər (axtarış, filtr, qiymət, vəziyyət) təkrarlanır.
- **UI/Mobil:** Chrome desktop + bir mobil viewport (DevTools emulyasiyası və ya real telefon).
- **Accessibility:** yalnız klaviatura ilə axtarış/filtr.
- **Manual vs automation:** 100% manual (tapşırığın şərti).

## 5. Mühit və Test Data
- URL: https://kontakt.az (production, yalnız read-only).
- Brauzer: Chrome (son versiya) desktop 1920×1080; mobil 390×844 (iPhone 12/13 emulyasiyası) və ya real Android/iOS.
- Test data: sorğular — "iphone", "IPHONE", "  iphone  ", "soyuducu"/"soyuduçu", "холодильник", "refrigerator", "samsnug", "qwxzzq123", "&", "%", "'", uzun sətir (300 simvol). Hesab lazım deyil.
- Qeyd: nəticə sayları (1179, 74 səhifə) dəyişkəndir; sabit dəyər kimi yox, müşahidə kimi istifadə olunur.

## 6. Giriş meyarları (Entry criteria)
- Sayt əlçatandır, smoke keçib.
- Qeyri-müəyyənliklər (1b) PO-ya göndərilib; cavab gözlənilmədən fərziyyələrlə başlanır.
- Test case-lər (2-test-cases.csv) validator-dan keçib.

## 7. Çıxış meyarları (Exit criteria)
- High case-lərin 100%-i icra olunub; Medium ≥ 90%.
- Açıq Critical/High bug = 0 (və ya PO tərəfindən qəbul edilib).
- Ümumi pass rate ≥ 90%.
- Hər REQ ID ən azı 1 icra olunmuş case-ə bağlıdır.

## 8. Cədvəl və Resurslar
- 1 manual QA, ~1.5 gün: Gün 1 — smoke + Yüksək risk (axtarış, filtr, qiymət, vəziyyət); Gün 2 (yarım) — Orta/Aşağı, mobil, bug report-lar, summary.

## 9. Riskler (layihə riskləri) və azaldılması
- Production datası dəyişir (qiymət, say, stok) → nəticələri tarix/saat və skrinşotla qeyd et.
- Tələb yoxdur → hər bug "gözlənilən" fərziyyəsinə istinad edir; mübahisəli hallar PO-ya ambiguity kimi gedir.
- Səhvən sifariş/hesab hərəkəti → case-lər yalnız baxış addımları ehtiva edir; səbət düyməsinə klik edilmir.
- Saytın rate-limit/bot qorunması → testləri sürətli təkrar sorğu ilə etmə.

## 10. Deliverables
`2-test-cases.csv`, bug report-lar (Jira), test summary report.

## Fərziyyələr / Açıq suallar
- Fərziyyələr 1b cədvəlində hər ambiguity üçün göstərilib.
- Açıq sual: A1–A13 (PO/Dev cavabı gözlənilir).

Bu plana əsasən test case-ləri yazım? (test-case-generator)
