# BOŞ VARDİYA — Causal Map

Bu belgede "hayat" iki anlamda kullanılıyor:
1. **İnsanların hayatları:** Mert, Derya, Selim, Gülten. Birinin başına gelen, ötekinin hayatını başlatır ya da değiştirir.
2. **Üç dünya:** A, B ve C. Ortak bir kökten ayrılırlar. Aralarındaki tek nedensel bağ bu ortak köktür (Prolog ve Kırılma). Final ise üç dünyayı yalnızca yan yana koyar.

Bir dünyadaki seçim, başka bir dünyada **olay** yaratmaz. Bilinçli bir karardır: üç hayat aynı gecenin üç sonucu, birbirinin devamı değil. Hayatlar arası nedensellik, kişiler arası nedensellik olarak kurulmuştur.

## 1. Kök zincir: kaza nasıl olur?

```mermaid
flowchart LR
    K1[Kaan'ın ısrarı → Mert'in fikri<br/>'masada başka biri'] --> K2[Mert yazmaya dalar]
    K2 --> L[23:20 · geç kalır]
    L --> Y[Kavşağa 23:39'da<br/>sarıda girer]
    S0[Selim'in gözleri<br/>doktor yasağı, kimse bilmiyor] --> S1[23:40 · otelden çıkar,<br/>kavşağa girer]
    R[21 yıllık ritüel:<br/>23:40'ta kalkmak] --> S1
    Y --> X((KAVŞAK))
    S1 --> X
    D0[Derya 1 yıldır<br/>bazı perşembeler durakta] --> W[Derya her şeyi görür]
    X --> W
```

Kaza tek bir kişinin suçu değildir:
- Mert sarıda gaz verir.
- Selim, gözleri görmediği hâlde araba kullanır.
- Mert'i geciktiren şey bir ilham anıdır, bir ihmal değil. Telefonu açıp açmamak kazaya bağlanmadı; yoksa P3 bir ahlak dersine dönüşürdü.

## 2. Kişiler arası zincirler

### Z1 · Mert'in yokluğu → Derya'nın başlangıcı (B, C)
```mermaid
flowchart LR
    X((Kaza)) --> E[Gece vardiyası boş]
    E --> I[Nuri ilan asar]
    T{k_texted?}
    T -- evet --> N[Nuri kavşağa koşar.<br/>Derya uzaktan izler]
    T -- hayır --> DK[Derya kaldırımda diz çöker.<br/>Mert 'Lale' der]
    N --> I2[Derya ertesi gün<br/>ilanı kapıda görür]
    DK --> I3[Derya 3 gün sonra 'nasıl?' diye sorar.<br/>Nuri ilanı uzatır]
    I --> I2
    I --> I3
    I2 --> J[Derya geçici gece resepsiyonisti]
    I3 --> J
    J --> P[Babasıyla aynı lobide,<br/>üç perşembe]
```
**Gecikmeli sonuç:**
- `¬k_texted` ise Mert, B9'da Derya'nın sesini kaldırımdaki ses olarak tanır.
- `¬k_texted` ise Derya, C6'da Gülten'e "O gece yanındaydım" der.
- Mert'in kaza gecesi kime haber verdiği, haftalar sonra iki ayrı yabancının arasındaki bağı belirler.

### Z2 · Selim'in gözleri → Selim'in gidişi → kitap
```mermaid
flowchart TD
    G[Gözler] --> A1{A: a_taxi?}
    A1 -- evet --> AT[Araba satılır · otobüs ·<br/>23:40'ta durakta Derya'nın yanında]
    A1 -- hayır --> AP[H1: direk · el yarası]
    AP --> AS[H3: Sinop · kitap Mert'e]
    G --> BC[B/C: kaza · ehliyet masada]
    BC --> BO[3 perşembe otobüs]
    BO --> BK[H3: kitap resepsiyondaki kıza,<br/>yani kızına]
    AT --> NB[Kitap çantada kalır]
```
**Görünmeyen sonuç:** A'da `a_taxi`, H1'deki direk kazasını önler. Bunu kimse öğrenmez; oyuncu ancak iki A oyununu karşılaştırırsa fark eder.

### Z3 · Kitap → Derya'nın kapısı
| Dünya | Kitabı kim taşır | Derya'nın adımı | Bayrak |
| --- | --- | --- | --- |
| A, taksi yok | Mert yolun karşısına geçer (`a_book`) **ya da** Derya içeri girip sorar (`d_a_asked`) | Numarayı arar | `d_a_called` |
| A, taksi var | Kitap Selim'in çantasında kalır | Durakta "Baba. Benim." | `d_a_named` |
| B | Selim kitabı kızına verir. Mert "Durakta" derse (`b_told`) Derya peşinden gider | Durakta "Baba." | `d_b_named` (yalnızca `b_told` ile açılır) |
| C | Selim kitabı kızına verir | Lobide "Gelen benim." | `d_c_named` |

- B'de Derya'nın babasına adını söyleme imkânını **Mert'in sözü** açar.
- C'de bu imkânı **Gülten'in sözü** güçlendirir. Seçenek her durumda vardır; ama `d_c_opened` ise Gülten'in cümlesi kartın içinde görünür.
- Böylece Derya'nın en önemli anı, iki dünyada iki ayrı yabancının bir cümlesine bağlıdır.

### Z4 · Gülten'in gelişi → yalanın sonu (C)
```mermaid
flowchart LR
    X((Kaza)) --> H[Mert evde, işsiz,<br/>annesiyle 1 saat konuşur]
    H --> V[Gülten sesi duyar · gece otobüsü]
    V --> O[02:10 otogar →<br/>en yakın otel: Otel Lale]
    J[Z1: Derya masada] --> F[C5–C6: 'Mert mi?'<br/>yalan ortaya çıkar]
    O --> F
    F --> SS[Gülten: 'Söyleme. Kendi söylesin.']
    SS --> CF{C9: c_confessed?}
    CF -- evet --> K1[“Biliyorum.” · “Sen diyesin diye.”]
    CF -- hayır --> K2[Mert hiçbir zaman öğrenmez]
```
- Yalanı kimse "yakalamaz". Gülten, oğlunun yerine bakan bir yabancının iyi niyetli bir cümlesiyle öğrenir.
- Derya ise başkalarına yalan söylemekten nefret eden ama kendi annesine yalan söyleyen biridir. Burada, bilmeden, bir annenin yalanı öğrenmesine aracı olur.

### Z5 · Derya'nın kadro kararı → Mert'in işi
| Dünya | `d_stayed` | Mert'e yansıması (Final) |
| --- | --- | --- |
| B | evet | Nuri: "Yerine birini aldım. Kızma." Fon yükleniyor; geri dönecek bir masa yok. |
| B | hayır | Nuri: "Pazartesi başlıyorsun." Oyun ve masa yan yana. |
| C | evet | Nuri: "Yerine o kızı aldım." Gülten: "İyi kız." |
| C | hayır | Nuri: "Masa seni bekliyor." Derya, C14b'de: "Mert dönsün. Annesi iyi bir kadın." |

C'de Derya'nın kararı, **Mert'in annesiyle geçirdiği bir geceden** etkilenebilir. Yani Gülten'in oğlunun işini, farkında olmadan, kendi gece konuşması belirler.

### Z6 · Mert'in annesine ulaşılabilirliği
| Prolog | A | B | C |
| --- | --- | --- | --- |
| `p_answered` | A10: "Kadın şeyleri işte." Hatırlar. | B4a: "Tahlil?" "Tahlil." | C10: "Tahlil?" "Tahlil." |
| `¬p_answered` | A10: 11 cevapsız arama | B4a: "Ne zamandan beri biliyorsun?" | C10: "Ne ameliyatı?" |

Gülten her üç dünyada da ameliyatı kendisi söyleyemez:
- A'da Kaan aracılığıyla öğrenilir.
- B'de kulaklığın arkasında söylenir.
- C'de bavulu kaparken söylenir.

`p_answered` bunu değiştirmez. Yalnızca Mert'in bu bilgiye ne kadar hazır olduğunu değiştirir.

### Z7 · Bir bardak çay (`p_tea`)
| Dünya | Ekran | Ne değişir |
| --- | --- | --- |
| A | A2 | Taksi seçeneği "Gözleriniz görmüyor, değil mi?" olur. Mert'in neden müdahale ettiğini bilen bir cümle. |
| B | B2 | Mert tutanağı okurken nedeni anlar: "Saat tam karşısındaydı." |
| B | B10 | Selim onu tanır: "Çayı getiren çocuk." Değilse yalnızca adından tanır. |
| C | C13a | (dolaylı) "Açık çay" hatırasının kaynağı P7a'dır. Oyuncu P7a'yı gördüyse C13a'daki düzeltmeyi iki kez duyar. |

## 3. Gecikme tablosu

| Neden | Sonucun göründüğü yer | Arada geçen oyun süresi |
| --- | --- | --- |
| P3 `p_answered` | A10, B4a, C10 | 10–25 dk |
| P7 `p_tea` | A2, B2, B10 | 3–20 dk |
| K3 `k_texted` | A4, B1, B6, B9, C6 | 1–20 dk |
| A2 `a_taxi` | A5, A6, A12, A15, F1 | 1–8 dk |
| A9 `d_a_told` | A15 | ~3 dk |
| B4 `b_heard` | F2 | ~5 dk |
| B12 `b_told` | B13, B15, F4 | 1–6 dk |
| C7 `d_c_opened` | C13, C14 | ~4 dk |
| C9 `c_confessed` | F3 | ~3 dk |
| B15/C14 `d_stayed` | F2, F3, F4 | 1–20 dk |

## 4. Kesin olarak bağlanmamış olanlar (kasıtlı)

- **Telefonu açmak (P3) kazayı önlemez.** Mert her durumda aynı saatte çıkar.
- **Oyunu göndermek (A17, F2) bir sonuca bağlanmaz.** Fonun sonucu hiçbir dünyada açıklanmaz.
- **Hiçbir dünyada Mert ile Derya'nın arasında romantik bir bağ kurulmaz.** İkisi yalnızca B'de karşılaşır ve sahnenin merkezinde ikisi değil, Selim vardır.
- **Nuri'nin 21 yıl önceki rolü** (Nevin'e "Gelmeyecek" demesi) oyunda hiç söylenmez. Yalnızca "Vermeyiver" ve C14'teki "Nedenini biliyorsun" cümlelerinin altında durur. Story Bible'da kayıtlıdır; yazarlar için bir gerçektir, oyuncu için bir sezgi olarak kalır.
