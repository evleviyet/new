# BOŞ VARDİYA — Narrative Map

> **Not:** Bu belge Revizyon 01'e aittir. Revizyon 02'nin değişiklikleri ve denetimi için [10_REVISION_02_REPORT.md](10_REVISION_02_REPORT.md) dosyasına bakın. Güncel metin [06_SCENES.md](06_SCENES.md) dosyasındadır.

Hikâyenin iskeleti: hangi sahne nerede, kimin gözünden anlatılıyor, hangi hayat neyi kazanıp neyi kaybediyor.

## 1. Genel yapı

```mermaid
flowchart TD
    P[PROLOG<br/>Bir önceki perşembe<br/>p_answered · p_tea] --> K[KIRILMA<br/>Kavşak 23:39<br/>k_texted]
    K --> X{Kavşakta duran zaman<br/>üç kapı}
    X --> A[A · FREN<br/>Kaza olmadı]
    X --> B[B · EKRAN<br/>Kaza oldu · oyunu yaptı]
    X --> C[C · EV<br/>Kaza oldu · oyunu yapmadı]
    A --> F[FİNAL<br/>Son Perşembe · 23:40]
    B --> F
    C --> F
```

- Prolog ve Kırılma **bir kez** oynanır. Seçimleri (`p_answered`, `p_tea`, `k_texted`) üç hayatın ortak geçmişidir.
- A, B ve C her sırayla açılabilir. Hiçbiri diğerinin içeriğini kilitlemez. Hayatlar arası bağlar okunduğunda görünür hale gelir (bkz. [04_CAUSAL_MAP.md](04_CAUSAL_MAP.md)), ama hiçbir hayat diğerini yaşamadan anlaşılmaz durumda değildir.
- Final yalnızca üç hayat da yaşandıktan sonra açılır ve üç hayatın sonucunu aynı saatte yan yana gösterir.

## 2. Hayatların omurgası

| | A · FREN | B · EKRAN | C · EV |
| --- | --- | --- | --- |
| **Kavşak** | Mert zamanında durur. Selim araba kullanmaya devam eder (ya da Mert durdurur). | Mert'e çarpılır. Selim ehliyetini bırakır. | Aynısı. |
| **Mert'in haftaları** | Hiçbir şey değişmez. Gece, masa, yarım oyun. | Altı hafta evde; ilk defa oyunu yazar. | Altı hafta evde; oyunu açmaz, annesi gelir. |
| **Boş kalan vardiya** | Boş kalmaz. Derya otele hiç girmez (ya da bir kez, kitap için girer). | Derya doldurur. | Derya doldurur. |
| **Selim** | Taksi: otobüse geçer, durakta kızının yanında durur. Taksi yok: bir direğe çarpar, Sinop'a gider, kitabı Mert'e bırakır. | Üç perşembe otobüsle gelir; kitabı resepsiyondaki kıza, yani kızına bırakır. | Aynısı. Son perşembesini kız kardeşiyle telefonda pazarlık ederek kazanır. |
| **Gülten** | Oğluna ulaşamaz; haberi Kaan getirir. | Ameliyatı telefonda söyler; oğlu duyabilir de duymayabilir de. | Otel Lale'de kalır, oğlunun sırrını öğrenir ve sırrı saklar. |
| **Derya'nın kapısı** | Durak. | Durak (Mert iterse). | Lobi (kendi cesaretiyle). |
| **Kazanılan** | Sağlam bir bacak; dört yıllık düzenin sürmesi. Taksi seçildiyse bir baba ile kızın yan yana durması. | Bitmiş bir bölüm, bir ortaklık, bir tanıklık. | Annesiyle aynı odada geçen üç hafta, belki bir itiraf. |
| **Kaybedilen** | Hiçbir şey değişmediği için hiçbir şey kazanılmaz. Kitap çekmecede kalabilir. | Annesi duyulmayabilir; işi gidebilir; başkasının hikâyesi oyuna girebilir. | Oyun, Kaan ve fon. İş de gidebilir. |

Hiçbir sütun "doğru hayat" değildir. A en az acı veren hayattır ama en az şeyin olduğu hayat da odur. B en üretken hayattır ama en çok şeyin duyulmadığı hayat da odur. C en sıcak hayattır ama Mert'in kendi işini bıraktığı hayat da odur.

## 3. Bakış açısı dağılımı

| Karakter | Prolog | Kırılma | A | B | C | Final |
| --- | --- | --- | --- | --- | --- | --- |
| Mert | ● | ● | ● | ● | ● | ● |
| Derya | (durakta, adsız) | (durakta, adsız) | ● bölüm | ● bölüm | ● bölüm | ● (Otel Lale) |
| Selim | ● (koltukta) | ● (direksiyonda) | ● bölüm | ● bölüm | ● bölüm | ○ |
| Gülten | ○ (telefon) | — | ○ (Kaan aracılığıyla) | ○ (telefon) | ● bölüm | ○ |
| Nuri | ● | ○ | ● | ● | ● | ○ |
| Kaan | ○ (mesaj) | ● (arama) | ● | ● | ○ | ○ |

● sahnede, ○ yalnızca sesi ya da mesajıyla var.

**Kural:** Derya ilk iki bölümde hiç adlandırılmaz. Oyuncu onu "durakta bir kadın" olarak iki kez görür. Adını ilk kez kendi bölümünde ya da B'deki yaka kartında öğrenir. Bu, prologu ikinci kez düşünen oyuncuya bir ödül bırakır.

## 4. Duygusal eğri (tek oyun, ~30 dk)

| Bölüm | Tepe ekranı | Yoğunluk (1–5) | Ne olur |
| --- | --- | --- | --- |
| Prolog | P3 · Annem | 2 | Telefon açılır ya da yüzüstü bırakılır. |
| Prolog | P7 · Saat | 2 | Bir bardak çay. Göremeyen bir adam fark edilir ya da edilmez. |
| Kırılma | K4 · 23:39 | 5 | Far. Sessizlik. |
| A | A1 · Fren | 4 | Bir karış. |
| A | A16 · Durak / numara | 4 | "Baba. Benim." ya da "Evet, 74." |
| B | B10 · Özür | 3 | "Görmedim, ama çarptım. İkisi de doğru." |
| B | B12 · Yaka kartı | 4 | Mert bir adı okur ve konuşup konuşmamaya karar verir. |
| C | C6 · Form | 4 | Bir anne, oğlunun dört yıllık yalanını bir otel formunu doldururken öğrenir. |
| C | C9 · Örgü | 4 | "Biliyorum." / "Hı." |
| C | C13 · Döner kapı | 4 | Kapı yarıda durur ya da tam döner. |
| Final | F5 · Son | 3 | Kapanmaz, açılır. |

- Sessiz başlar: oda, mesaj, telefon.
- Prologun tepe noktası küçüktür (P7, bir bardak çay). Asıl darbe Kırılma'dadır (K4).
- Her hayatın içinde **bir sessiz tepe** vardır: A16 (durak), B12 (yaka kartı), C9 (itiraf). Bunlar bağırmaz; bir cümle ya da bir anahtar uzatmaktan ibarettir.
- Final kapanmaz, açılır: "Biri girer. Kim olduğunu görmeden kapı kapanır."

## 5. Tekrarlanan imgeler (motifler)

| İmge | Nerede | Ne taşır |
| --- | --- | --- |
| **"214 boş mu?" — "Boş." — "İyi."** | P6, A12, B8, C13a | Yirmi bir yıllık ritüel. Son kez C13a'da; soruyu bu sefer kızı soruyor. |
| **Çayı iki eliyle tutmak** | P7a, B8, C7a | Gözleri görmeyen adam; dinleyen kadın. Aynı hareket iki ayrı yalnızlık. |
| **Açık çay** | P7a, C13a, F3 | Yanlış hatırlanan bir ayrıntı; düzeltilebilecek tek şey. |
| **Döner kapı** | P8, B11, C13a, F5 | Her şey döner, kimse tam girmez ya da çıkmaz. |
| **İkinci L** | P4, C4, C11a, F4 | Kimsenin tamir etmediği küçük eksik. |
| **74 otobüsü** | A6, A16, B12, B13, C13b, F1 | Kaçırılan ya da bilerek binilmeyen. |
| **Telefonu yüzüstü / yüzü yukarı koymak** | P3b, A11b, F2 | Mert'in tek görünür değişimi. |
| **"Gelirse verirsiniz." — "Kim gelirse?" — "Gelen."** | A12, B11, C13 | Aynı cümle üç ayrı alıcıya söylenir: bir yabancıya, kızına (bilmeden) ve kızına (bilerek). |
| **Masada başka biri** | K1, K2, B3, A17 | Mert'in kaza gecesi bulduğu oyun fikri. B'de gerçek olur; Mert, masada kendi yerine oturan kişiyle tanışır. |

## 6. Uygulama notu (onaydan sonra tartışılacak)

Bu aşamada kod yazılmadı. Aşağıdaki not yalnızca hikâyenin **mevcut 0.4 mekanikleriyle** taşınabileceğini göstermek içindir. Yeni bir sistem önermiyor.

- Düğüm tipleri `chapter`, `text`, `card`, `interlude`, `branch`, `ending` ve satır varyantları (`variants`) yeterli.
- Üç hayat, mevcut kapı ve hayat yapısıyla üç ayrı hikâye dosyası olarak tutulabilir. Prolog ve Kırılma ilk açılan kapıda oynanır; seçimleri dünya gerçeği (`data/world.json`) olarak kaydedilir ve diğer iki kapı yalnızca K5'in kısa haliyle başlar.
- Final, 0.2'deki gizli final gibi `all: [a:lived, b:lived, c:lived]` koşuluyla açılır.
- `F4`, B ve C'nin `d_stayed` ve isim bayraklarını `<life>:<flag>` biçiminde okur. Bu, 0.4'te zaten var.
- Kapı sayısı ve koridorun yerleşimi bir sanat yönetimi kararıdır. Onayınız olmadan karar verilmeyecek.
