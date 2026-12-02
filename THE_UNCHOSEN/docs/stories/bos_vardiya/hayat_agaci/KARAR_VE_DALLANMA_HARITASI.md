# 3 · Karar ve Dallanma Haritası

*Revizyon 2.*

*Her karar için neden ve sonuç:*
- *hangi kararın hayat, hangisinin dal, hangisinin ince dal olduğu;*
- *Mert'in oyununun hangi kararlarla büyüdüğü.*

***[KAYNAK]** mevcut metin, **[ÖLÇÜM]** veri üzerinde ölçüm, **[ÖNERİ]** onay bekleyen tasarımdır.*

## 1. Bugünkü harita [KAYNAK + ÖLÇÜM]

```
GÖVDE ── P3 ── P7 ── K1 ── K2 ── K3 ── K4 ── K5 ═╦═ A (A2 A9 A11 A13 A14 A17 A19-* A20) ═╗
                                                 ╠═ B (B6 B13 B14 B16 B17 B18)            ╠═ FİNAL (üçü yaşanınca)
                                                 ╚═ C (C3 C7 C10 C11 C13 C15 C16)         ╝
```
- K5'te oyuncu kapıyı, yani olayı, seçiyor.
- Kartlar 1–5 ekran ayrışıp yola dönüyor (1. belge §2.3).

**Bugünkü içerikteki farklı karar yolları [ÖLÇÜM]** (bütün kombinasyonlar tek tek gezilerek):

| Hayat | Hayatın içindeki farklı yollar | Gövde dahil (P3 × P7 × K3) |
| --- | --- | --- |
| A · FREN | 168 | 1.344 |
| B · EKRAN | 48 | 384 |
| C · EV | 128 | 1.024 |
| **Toplam** | **344** | **2.752** |

Her karar dönülebilir olunca (senin kararın) ağaç bugünkü içerikle bile 2.752 ayrı yol taşıyor. Bu yüzden ağaç **kalınlığa göre** çizilir (§4): her yol kayıtlı ve dönülebilir, ama harita okunur kalır.

## 2. Kaza neden mevcut bir karta bağlanamıyor? [ÖLÇÜM]

| Bayrak | A | B | C |
| --- | --- | --- | --- |
| `k_texted` (K3) | A4 (2) | B1 (5), B8 (2), B10 (2) | C3c (1), C6 (2) |
| `p_tea` (P7) | A2 (3) | B2 (1), B11 (2) | — |
| `p_answered` (P3) | A12 (2) | B6a (4) | C12 (2) |

Bu bayraklardan biri kazayı belirleseydi, bir tarafın varyantları kazalı ya da kazasız hayatlarda hiç görünmezdi:
- `k_texted` kazayı önleseydi, B ve C'de bayrağın açık tarafına ait yaklaşık beş satır ölü kalırdı:
  - Nuri'nin terlikle koşması (B1);
  - ilanın otelin kapısında görülmesi (B8);
  - "Ben Mert. Burada çalışıyordum." (B10).
- `p_tea` kazayı önleseydi, "Saat kaç diye sormuştu" (B2) ve "Çayı getiren çocuk. Sen misin?" (B11) kaybolurdu.

**[ÖNERİ]:** Kaza, kendi bayrağı olan **yeni** bir karttan (Ç2) doğar. Mevcut hiçbir satır kaybolmaz.

## 3. Önerilen harita

```
GÖVDE (P0–P9, K0, K1)
 │  P3 annem ─── (açtıysa) ──┐                                 ince dallar: P3, P7
 │                           └─ Ç0 · tahlil ── bu hafta git ─→ E · YOL ............ (aday, Faz 6)
 │                                          └─ kal ─┐
 ├─ Ç1 · fikir nerede? ─── masaya götür ─→ D · MASA ⇢ iç koridor (yavaş) ........ (Faz 4)
 │                     └── şimdi, evde ─→ K2
 └─ Ç2 · 23:20, yarım satır
      ├─ yarıda bırak ─→ K3 ─→ K4 ─→ A · FREN                 ⇢ oyun yarım (a_sent: tek kapı sesi)
      │                              ├─ A2 · anahtar / taksi
      │                              └─ A13 · ameliyat / para
      └─ satırı bitir ─→ K3 ─→ K4 ─→ B1 (ortak çarpışma)
                                     └─ Ç3 · altı hafta
                                          ├─ yazı ─→ B · EKRAN  ⇢ iç koridor: YK → 200 TL → SM
                                          │           ├─ B16 · borç       (200 TL yapılır)
                                          │           └─ B17 · Lobi       (SM, Son Tren, otel kapısı)
                                          └─ sessizlik ─→ C · EV ⇢ oyun yok ("üç satır": yalnızca adlar)
                                                       ├─ C11 · itiraf
                                                       └─ C13 · otogar
SON PERŞEMBE ← A, B, C kollarının her birinde ≥ 1 tamamlanmış yaşanış
```

### 3.1 Kök çatalları: neden ve sonuç

| | Ç0 (aday) | Ç1 | Ç2 | Ç3 |
| --- | --- | --- | --- | --- |
| **Yer** | Prolog sonu, K0'dan önce; yalnızca `p_answered` ise | K1 sonu | K2 sonu, K3'ten önce | B1'den sonra |
| **Ne tür karar** | Annesinin tahlilini bilen bir oğul: bu hafta gitmek mi? | Hayalini nerede taşıyacak? | Yarım kalanı bitirmek mi? | Altı hafta: yazı mı, sessizlik mi? |
| **Doğrudan sonuç** | H0 perşembesi Eskişehir'de | Evde: zaman akar, geç kalır. Masada: 22:55'te işte. | Bitirmek bir dakika sürer. | Laptop açılır ya da çanta kapıda kalır. |
| **Gecikmeli sonuç** | Kavşakta Mert yok. Vardiyayı Nuri tutar. Ameliyattan önceki haftalar annesiyle. | Evde: kavşak. Masada: 23:40'ta lobide; Selim çıkar, Derya döner kapıdan girer. | Çarpışma ya da kıl payı | Yazı: oyun, Kaan, iç koridor. Sessizlik: boş ses, annesi, ev. |
| **Oyuna etkisi** | Tasarlanacak (aşağıda) | Masada: oyun yavaş ama var | Bitirmek: oyun mümkün. Bırakmak: oyun yarım. | Yazı: kapılar yapılır. Sessizlik: yalnızca adlar. |
| **Başkalarına** | Boş vardiya kazasız oluşur. Gülten oğlunu ameliyattan önce görür. | Boş vardiya hiç oluşmaz. Derya otelde çalışmaz. | Selim'in ehliyeti, Derya'nın işi, Nuri'nin araması; ya da Selim'in anahtarı, Derya'nın tahsilatı | Gülten gelmez (B4) ya da gelir (C4). |
| **Dayanak** | P3a "tahlil" [KAYNAK]. Senin "en baştaki tek karar" ilken. | P9, vardiya saatleri [KAYNAK] | 01, A20, F3, B'nin sonu [KAYNAK] | B3, C1, F3 [KAYNAK] |
| **Yeni metin** | 1 kart ve E hayatı | 1 kart ve D hayatı | 1 kart | 1 kart |

**Ç0 · E · YOL (aday). Kopya riski ve tek gerekçesi:**
- **Risk:** E, C'ye (anne ve oğul, gerçek) ve D'ye (kavşakta Mert yok) çok yakın.
- **Önerdiğim ayırıcı:** E, Mert'in hem oyunu yaptığı hem de babasının gecesiyle yüzleştiği tek hayat olabilir.
  - Oyunu annesinin mutfak masasında yapar (C10: "kapı çizerdin").
  - Bu yüzden Bekleme Salonu kapısının, yani Mert'in hiçbir hayatta bitiremediği kapının, yapılabileceği tek yer olur (5. belge §4.6).
- **Onay şartı:** Bu ayırıcı onaylanmazsa E yazılmaz; P3 ince dal olarak kalır.
- **Alternatif en erken karar:** P7 (çay). Selim'le bir hafta önce kurulan tanışıklık. Gerekçesi daha zayıf; önermiyorum.

**Ç2'nin ahlak riski:** "Hayalini bitirmek kazaya yol açar" gibi okunabilir. Önlemler:
- Kazalı kolda oyun biter (B).
- Kazasız kolun teması "hiçbir şey değişmedi".
- Kaza üç kararın kesişimi olarak kalır (01).
- Kart metni nedenselliği söylemez.

### 3.2 Dal çatalları (ağaçta orta kalınlık)

| Dal çatalı | Neden | Sonuç | Final | Oyuna etkisi |
| --- | --- | --- | --- | --- |
| **A2** | Titreyen eller | Taksi: A3a, durak, A19-T. Anahtar onda: A3b, direk, A16–A17, A19-N. | F1 | — |
| **A13** | Kaan'ın ameliyat haberi | Git: A13a, A14. Gönder: A13b. | F1 (`a_truth`) | — |
| **B16** | Kaan borcu biliyor | Paylaş: B16a. Paylaşma: B16b. | F2 | **200 TL** yapılır (iki taraf da). |
| **B17** | "Bu çok iyi. Nereden buldun?" | Çıkar: B17a. Kalsın: B17b. | F2 | `b_used`: Son Mektup, Son Tren, otel kapısı (Deniz). `b_left_out`: anahtar deliği; Son Mektup yalnızca `b_heard` ile. |
| **C11** | Örgü | İtiraf: C11a. Etme: C11b. | F3 | — |
| **C13** | Otogar | Git: C13a. Sonra: C13b. | F3 | — |

### 3.3 İnce dallar (ağaçta ince çizgi; hepsi dönülebilir)
P3, P7, K3, A9, A11, A14, A17, A19-T, A19-N, A19-B, A20, B6, B13, B14, B18, C3, C7, C10, C15, C16.

Bunlardan oyunu etkileyenler:

| Kart | Etki |
| --- | --- |
| B6 | `b_heard`: Son Mektup'un ikinci anahtarı |
| B13 | Yanlış Kapı yapılır (iki taraf da, başka malzemeyle). |
| A20 | `a_sent`: A'da tek kapı sesi |
| C10 | `c_showed`: C'de kapı çizimi |

## 4. Yollar, hayatlar ve ağacın çizimi

- **Yaşanış:** Bir kez oynanmış tam bir karar dizisi. Arşivde kalır.
- **Yol:** Farklı bir karar dizisi. Aynı yol iki kez yaşanırsa ağaçta tek yoldur.
- **Hayat:** Kök çatallarının belirlediği kol: A, B, C (sonra D, E).

| Ağaç düzeyi | Neler | Bugünkü sayı |
| --- | --- | --- |
| Kalın (hayat) | Kök çatalları | 3 kol (D ile 4, E ile 5) |
| Orta (dal) | Dal çatalları | 12 dal ucu (her kolda 2 × 2) |
| İnce | Diğer kararlar | 2.752 yolun kalanı [ÖLÇÜM] |

**Çizim kuralı:** Kavşak önce kalın ve orta düzeyi gösterir. İnce dallar yalnızca şu durumlarda görünür:
- yaşanmışlarsa;
- yaşanmış bir yola bitişik iseler (tomurcuk).

Oyuncu bir dala yaklaştıkça o dalın ince dalları açılır.

**Oyun işareti:** B ve D yaşanışlarının ucunda küçük kapı simgeleri. O yaşanışta Mert'in oyununda hangi kapıların yapıldığını gösterir.
- [ÖLÇÜM] Bugünkü içerikte B yollarının %25'inde (384'te 96) Son Mektup yapılmıyor: `b_left_out` ve `¬b_heard`.

## 5. Akış değişiklikleri (metin değişmez) [ÖNERİ]

| Yer | Bugün | Önerilen |
| --- | --- | --- |
| **K5** | Üç kapılı dallanma | Akıştan çıkar. Metni aynen Kavşak'ın, yani ağaç ekranının, açılışı olur. |
| **K4** | K5'e gider | Ç2'ye göre A0'a ya da B1'e |
| **B1** | Yalnızca B | B ve C'de ortak ([KAYNAK] 03: "C · H0 Çarpışma; B ile aynı") |
| **B0 / C0** | Kapıdan sonra | Ç3'ten sonra (ya da tek bir "Kaza oldu" kartı: K-10) |
| **B5, B11, B12** | — | Ekranın sonunda bir kapı sesi (ses anı). Metin yok. |
| **B14a/b sonrası** | B15 | Oyun anı: Yanlış Kapı. Sonra B15. |
| **B16a/b sonrası** | B17 | Oyun anı: 200 TL. Sonra B17. |
| **B17a/b sonrası** | B18 | Oyun anı: Son Mektup, yapıldıysa. Sonra B18. |

## 6. Dallar arası etki [ÖNERİ]

| Etki | İzin | Örnek |
| --- | --- | --- |
| Bir hayatın metninin başka bir yaşanışı okuması | **Hayır** | B'nin hiçbir satırı A'yı bilmez. |
| Bir yaşanışın iç koridorunun başka bir yaşanışın kararlarına bağlı olması | **Hayır** | Bir yaşanışta yapılan Son Mektup başka bir yaşanışa geçmez (Revizyon 1'deki ağaç geneli anahtarlar kaldırıldı). |
| Ağaç ve arşiv | Evet | Her yaşanış ve kapı işareti kalır. |
| Oyuncunun izleri (eşya, MEMORY) | Evet: iç koridorda da görünür | Oyuncunun yaşadığı 200 TL'nin mendilleri Mert'in iç koridorunda |
| Anlaşılma aşamaları | Oyuncuya ait; geri alınmaz | 5. belge §6 |
| Final triptiği | Evet [KAYNAK] | F1–F4 her kolun anısını okur. |

## 7. İleride büyüyebilecek yerler [ÖNERİ · içerik yazılırsa]

| Yer | Büyürse |
| --- | --- |
| B16 | B · Yalnız ve B · Ekip: oyun ortak mı, tek kişilik mi? |
| C13 | C · Eskişehir ve C · Otel |
| A13 | A · 04:10: ameliyat gecesi masada, telefon yüzü yukarı |
| D | "Sürmeyin"i kim diyecek? |
| E (aday) | Bekleme Salonu'nun yapılabildiği tek hayat |

Her büyüme için ölçüt: çatal sonrası ekranların ≥ %50'si kardeşinden farklı olmalı (6. belge §9).

## 8. Gizem ve keşif kancaları

| Kanca | Nerede |
| --- | --- |
| Tomurcuklar | Kavşak |
| Mert'in odasında koridordan tanıdık bir ses | B5, B11, B12 |
| "Üç satır" (F3) | C'de; ağaçta yalnızca üç kapı adı |
| Anahtar deliği (F2) | `b_left_out`; iç koridordaki otel kapısı |
| Deniz, Sadık, tilki | `b_used`; iç koridordaki otel kapısı |
| Bekleme Salonu | Hiçbir hayatta açılmıyor; neden? |
| Hiç öğrenilmeyenler (03 §5) | Oyuncu iki yolu yaşayınca birleştirir. |

## 9. Yazılması gereken yeni metinler (şimdi yazılmadı)

| Metin | Ne zaman |
| --- | --- |
| Ç2 ve Ç3 kartları | Faz 1 (önce öneri) |
| Kavşak etiketleri | Faz 2 |
| Oyun anı çerçeveleri (3 kapı; giriş ve dönüş birer kısa satır) | Faz 3 (önce öneri) |
| İç koridordaki otel kapısının aralığı (Deniz ve Sadık hali; anahtar deliği hali) | Faz 3 |
| D · MASA ve Ç1 | Faz 4 |
| E · YOL ve Ç0 (ayırıcı onaylanırsa) | Faz 6 |
