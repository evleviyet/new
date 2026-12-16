# BOŞ VARDİYA — Causal Map
*Revizyon 02*

"Hayatlar arası nedensellik" burada iki anlama geliyor:
1. **Kişiden kişiye:** Birinin seçimi başka birinin hayatını değiştirir.
2. **Dünyalar arası:** A, B ve C ortak bir kökten ayrılır. Bir dünyadaki seçim başka bir dünyada olay yaratmaz; yalnızca ortak kök (Prolog ve Kırılma) üçünü birden etkiler.

## 1. Kök: kaza nasıl olur?

```mermaid
flowchart LR
    K1[Kaan: 'kapının arkasına bir şey koy'] --> K2[Mert'in fikri: 'masada başka biri']
    K2 --> L[23:20 · geç kalır] --> Y[Sarıda gaz]
    S0[Gözler · 6 aydır gece yasağı] --> S1[23:40 · Selim kavşağa girer]
    R[21 yıllık ritüel] --> S1
    D0[Dekontlar · H-1 salı] --> D1[Derya: 'gelecek perşembe geçeceğim']
    D1 --> D2[23:39 · kaldırımdan ilk adım]
    Y --> X((KAVŞAK))
    S1 --> X
    D2 --> X
```

Kaza üç kişinin ayrı ayrı verdiği kararların kesiştiği yerdir:
- Mert sarıda gaz verir.
- Selim, gözleri görmediği hâlde araba kullanır.
- Derya o gece ilk kez karşıya geçmeye karar vermiştir.

Hiçbiri tek başına suçlu değildir.

## 2. Geçmişin zinciri (oyundan önce)

```mermaid
flowchart TD
    A[İçki · hastane gecesi] --> B[Boşanma]
    B --> C[214 · perşembe görüşleri]
    C --> D[Yaş günü: arıza + 'bir tek']
    N[Nuri 21:00: 'Gelmeyecek'] --> E[Nevin bir saat erken gider]
    D --> E
    E --> F[Lobi boş · kitap verilemez]
    F --> G[Nevin tüm kapıları kapatır]
    G --> H[Okul kapısı: 'Gitsin']
    H --> I[Selim: 'Gelirse gelsin' · her perşembe]
    G --> J[162 dekont · Nevin saklar]
    J --> K[H-1: Derya bulur]
    I --> L[Nuri 214'ü perşembeleri boş tutar]
```

## 3. Kişiler arası zincirler

### Z1 · Mert'in yokluğu → Derya'nın gece masası → Derya'nın hedefi (B, C)
```mermaid
flowchart LR
    X((Kaza)) --> E[Boş vardiya] --> I[Nuri: ilan]
    T{k_texted} -- evet --> N[Nuri koşar · Derya yolda donar]
    T -- hayır --> DK[Derya diz çöker · dekontlar asfaltta]
    N --> J[Derya cumartesi kapıdaki ilanı görür]
    DK --> J2[Derya 3 gün sonra sormaya gelir]
    J --> V[Görüşme: 'Borcum var' · 'Kılıç' · 'Perşembe olur']
    J2 --> V
    V --> W[Geçici gece resepsiyonisti · bankadan gizli]
    W --> T1[Sessiz geceler → çeviri H4'te biter]
    T1 --> T2[H5: yayınevi kabulü]
    W --> P[Babasıyla aynı lobide 3 perşembe]
```
**A'da** bu masa yoktur. Derya'nın çevirisi Final'in gecesinde hâlâ sürmektedir. Boş vardiya, Derya'ya en çok **zaman** verir.

### Z2 · Nuri'nin telefonu → Gülten'in bilgisi
```mermaid
flowchart LR
    X((Kaza)) --> P[Mert'in telefonu kırık · 2 gün ulaşılamaz]
    P --> N[Nuri, acil durum numarasından arar:<br/>'Masası bekliyor. Dört yıldır.']
    N --> G[Gülten yalanı öğrenir · oğlunun söylemesini bekler]
    G --> V{H1 cuma: Mert'in sesi}
    V -- B: oyunu açmış, canlı --> B1[Gülten gitmez · kâğıt çekmecede]
    V -- C: oyunu açmamış, boş --> C1[Gülten gelir · Nuri'nin oteline gider]
    C1 --> C2[Derya doğrular · '3 saat, 5 saat']
```
- B ile C arasındaki tek fark, laptopun açılıp açılmaması. Bu fark, Gülten'in otobüse binip binmeyeceğini belirliyor.
- Gülten'in otele gelmesi bir tesadüf değil, bir araştırma. Yalanı açan da bir kötü niyet değil, Nuri'nin iyi niyeti.
- **Revizyon notu:** İlk Revizyon 02 taslağında bu bağ bir SGK "iş kazası" yazısıyla kurulmuştu. Türk mevzuatında işe gidiş yolundaki kaza, yalnızca işverenin sağladığı taşıtla olursa iş kazası sayılır. Mert kendi scooterıyla gidiyordu. Bağ, hukuken doğru ve karakterden doğan bu sürümle değiştirildi.

### Z3 · Derya'nın tahsilat çağrısı → Mert'in A hayatı
```mermaid
flowchart LR
    DT{A9: d_a_told} --> H{A11: d_a_helped}
    H -- evet --> R[Mert başvurur · cuma onay · ilk taksit 3 ay sonra]
    R --> W[A13: bu ay ödeme yok · bilet parası var]
    H -- hayır --> B[Kart bloke · avans gerekir]
    B --> W2[A13: avans istemek zorunda]
    H -- evet --> V[A16: 'Dünyada kaç Derya var?']
    V --> K[A17a: Derya sesi tanır]
```
- `d_a_told` yalnızca seçeneğin cümlesini değiştirir ("Ben de bugün yaptım"). Yardım etme kararı her iki durumda da açıktır.
- **Yumuşatılmış tesadüf:** Derya'nın ekibi bankanın bütün müşterilerini değil, yalnızca **Otogar şubesinin** portföyünü arıyor (A7). Otel Lale'nin maaşları o şubeden yatıyor; Mert'in kartı da oradan (P1). Bu yüzden Mert'in o listede olması sıradan bir şey. Derya için anlamlı olan, kayıtta "İşyeri: Lale Turizm" yazması: bir yıldır karşısında beklediği otel. Yardım etme kararı bu tanıdıklıktan doğuyor. Mert tarafında hiçbir şey kesinleşmez: "Yaygın bir ad."

### Z4 · Selim'in gözleri → gidiş → kitap
| Dünya | Yol | Kitap |
| --- | --- | --- |
| A, taksi | Araba satılır, otobüs, durak | Selim'de kalır |
| A, taksi yok | Direk → Sinop | Mert'e; sonra Derya'ya (`a_book` ya da `d_a_asked`) ya da çekmecede |
| B, C | Kaza → ehliyet → 3 perşembe → Sinop | Masadaki kıza, yani kızına |

### Z5 · Kitap ve yabancıların cümleleri → Derya'nın kapısı
| Dünya | Derya'yı iten | Kart |
| --- | --- | --- |
| A, taksi | Hiç kimse; yalnızca babasının "Kızım"ı | A19-T |
| A, kitap | Mert (kitabı taşır) ya da kendisi (içeri girer) | A19-B |
| B | Mert: "Durakta. Daha gitmedi." Bu olmadan durak kartı açılmaz | B14 |
| C | Gülten: "Sen de, kızım." Satır kartta görünür | C15 |

### Z6 · Derya ↔ Gülten (C): karşılıklı itiş
```mermaid
flowchart LR
    O{C7: d_c_opened} -- evet --> G1[Derya: 'Söyleyin. Bir kere.']
    G1 --> G2[C8: ameliyat ilk sabah söylenir]
    O -- evet --> D1[Gülten: 'Sen de, kızım.']
    D1 --> D2[C15: satır kartta · Derya annesine anlatır]
    O -- hayır --> N1[C12: ameliyat bavul kapanırken]
```
Bu, hikâyedeki tek **iki yönlü** nedensellik: iki yabancı birbirine, kendi yapamadıkları şeyi yapma cesaretini verir.

### Z7 · Derya'nın kadro kararı → Mert'in işi
| Dünya | `d_stayed` | Mert'e yansıması |
| --- | --- | --- |
| B | evet | "Yerine birini aldım. Kızma." Geri dönecek bir masa yok; oyun var. |
| B | hayır | "Pazartesi başlıyorsun." Oyun ve masa yan yana. |
| C | evet | "Yerine o kızı aldım." Gülten: "İyi kız." |
| C | hayır | Derya: "Mert dönsün. Annesi iyi bir kadın." Nuri: "Bir hafta daha düşün." |

C'de Derya'nın kararı, Mert'in annesiyle geçirdiği bir geceden etkilenir. Gülten'in oğlunun işini, farkında olmadan, kendi gece konuşması belirler.

### Z8 · Babanın gecesi (Mert ile Gülten)
| Prolog | A | B | C |
| --- | --- | --- | --- |
| P3b ve P9 ipucu verir | Narkoz: söylenir, ama duyulup duyulmadığı bilinmez (`a_truth`) | Hiç açılmaz; annesi Nuri'den öğrendiğini saklar | Örgü: iki taraf da kendi yarısını söyler; "İkide açsaydın da yetişemezdin" (`c_confessed`) |

### Z9 · Borç (Mert ile Kaan, B)
`B15` Bora'nın anlatması → `B16` Kaan yarısını ister (`b_shared`) → F2: ekstre yarıya iner, yanında Kaan'ın adı. Mert'in kusuru olan "her şeyi tek başına taşımak", yalnızca bu hayatta bir kez kırılabilir.

### Z10 · Bir bardak çay (`p_tea`)
| Ekran | Etki |
| --- | --- |
| A2 | Taksi seçeneğinin cümlesi değişir: "Gözleriniz görmüyor, değil mi?" |
| B2 | Mert tutanağı okurken nedeni anlar. |
| B11 | Selim onu tanır: "Çayı getiren çocuk." |
| P7a → B7 → C15a | Açık çay: Mert açık verir; Derya da açık verir. Selim üç perşembe sesini çıkarmadan içer. C15a'da düzeltir. |

## 4. Gecikme tablosu

| Neden | Sonuç | Arada geçen oyun süresi |
| --- | --- | --- |
| P8b (dekontlar) | K5, B1, B14a, A18 | 2–25 dk |
| P3 `p_answered` | A12, B6a, C12 | 10–25 dk |
| P7 `p_tea` | A2, B2, B11, C15a | 3–25 dk |
| K3 `k_texted` | A4, B1, B8, B10, C6 | 1–25 dk |
| A11 `d_a_helped` | A13, A16, A17a | 2–5 dk |
| A13 `a_went` | A14 | anında |
| B6 `b_heard` | F2 | ~6 dk |
| B13 `b_told` | B14, B18, F4 | 1–7 dk |
| B16 `b_shared` | F2 | ~3 dk |
| C3 `c_half` | C4 | ~1 dk |
| C7 `d_c_opened` | C8, C12, C15, C16 | 1–6 dk |
| C10 `c_showed` | C11 | anında |
| C11 `c_confessed` | F3 | ~4 dk |
| B18 / C16 `d_stayed` | F2, F3, F4 | 1–20 dk |

## 5. Bilerek bağlanmayanlar
- **Telefonu açmak kazayı önlemez.**
- **Fonun sonucu açıklanmaz.**
- **Mert ile Derya arasında romantik bir bağ yok.**
- **Nevin'in tarafı hiçbir zaman kendi ağzından anlatılmaz.** Dekontları saklaması bir yalan mı, bir koruma mı, bir yorgunluk mu? Oyun karar vermez.
