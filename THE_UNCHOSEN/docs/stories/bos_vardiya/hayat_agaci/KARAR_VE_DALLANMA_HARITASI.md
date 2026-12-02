# 3 · Karar ve Dallanma Haritası

*Her karar için neden ve sonuç; hangi kararın hayat, hangisinin dal, hangisinin iz olduğu. **[KAYNAK]** mevcut metin, **[ÖNERİ]** onay bekleyen tasarımdır.*

## 1. Bugünkü harita [KAYNAK + ÖLÇÜM]

```
GÖVDE ── P3 ── P7 ── K1 ── K2 ── K3 ── K4 ── K5 ═╦═ A (kartlar: A2 A9 A11 A13 A14 A17 A19-* A20) ═╗
                                                 ╠═ B (B6 B13 B14 B16 B17 B18)                    ╠═ FİNAL (üçü de yaşanınca)
                                                 ╚═ C (C3 C7 C10 C11 C13 C15 C16)                 ╝
```
- **K5:** Oyuncunun kapıyı seçtiği tek gerçek çatal; bir olay seçimi.
- **Kartlar:** 1–5 ekran ayrışıp yola geri döner (1. belge §2.3).

## 2. Kaza neden mevcut bir karta bağlanamıyor? [ÖLÇÜM]

Gövde kartlarının bayraklarını okuyan ekranlar (satır sayısı parantez içinde):

| Bayrak | A | B | C |
| --- | --- | --- | --- |
| `k_texted` (K3) | A4 (2) | B1 (5), B8 (2), B10 (2) | C3c (1), C6 (2) |
| `p_tea` (P7) | A2 (3) | B2 (1), B11 (2) | — |
| `p_answered` (P3) | A12 (2) | B6a (4) | C12 (2) |

Bu kartlardan biri "kaza olur / olmaz"ı belirleseydi, bir tarafın varyantları kazalı ya da kazasız hayatlardan birinde **hiç** görünmezdi:
- `k_texted` kazayı önleseydi, kazalı hayatlarda bayrak hep kapalı olurdu. B ve C'deki 12 varyant satırından açık tarafa ait olanlar (yaklaşık beş satır) ölü metin olurdu. Bunlar arasında:
  - Nuri'nin terlikle koşması (B1);
  - Derya'nın ilanı otelin kapısında görmesi (B8);
  - "Ben Mert. Burada çalışıyordum." (B10).
- `p_tea` kazayı önleseydi, B2'deki "Saat kaç diye sormuştu" ve B11'deki "Çayı getiren çocuk. Sen misin?" kaybolurdu.

**Karar [ÖNERİ]:** Kaza, yalnızca kendi bayrağı olan **yeni** bir karttan doğmalı. Mevcut hiçbir satır bu yeni bayrağı okumaz; böylece hiçbir varyant kaybolmaz.

## 3. Önerilen harita

```
GÖVDE (P0–P9, K0, K1)                         izler: P3, P7
 │
 ├─ Ç1 · fikir nerede yazılacak? ────────────── (Faz 4; yazılana kadar gizli, K1 → K2)
 │    ├─ masaya götür ─→ D · MASA ─ dal: "Sürmeyin"i kim diyecek (Faz 4)
 │    └─ şimdi, evde ─→ K2
 │
 └─ Ç2 · 23:20, yarım satır
      ├─ yarıda bırak ─→ K3 (iz) ─→ K4 ─→ A · FREN
      │                                     ├─ A2 · anahtar / taksi
      │                                     └─ A13 · ameliyata git / para gönder
      └─ satırı bitir ─→ K3 (iz) ─→ K4 ─→ B1 (ortak çarpışma)
                                            └─ Ç3 · altı hafta
                                                 ├─ yazı ─→ B · EKRAN
                                                 │            ├─ B16 · borcu paylaş
                                                 │            └─ B17 · gerçek insanlar / boş kapı
                                                 └─ sessizlik ─→ C · EV
                                                              ├─ C11 · itiraf
                                                              └─ C13 · annesiyle git
SON PERŞEMBE ← A, B, C kollarının her birinde ≥ 1 yaprak
```

### 3.1 Yeni kök çatalları: neden ve sonuç

| | Ç1 | Ç2 | Ç3 |
| --- | --- | --- | --- |
| **Yer** | K1 sonu | K2 sonu, K3'ten önce | B1'den sonra, B2/C1'den önce |
| **Kimin kararı** | Mert | Mert | Mert |
| **Ne tür karar** | Hayalini nerede taşıyacak: evde, işten önce mi, işin içinde mi? | Yarım kalanı bitirmek mi, yine yarım bırakmak mı? | Kırık bir bacakla altı hafta: yazı mı, sessizlik mi? |
| **Doğrudan sonuç** | Evde: zaman akar (K2), geç kalır. Masada: 22:55'te işte. | Bitirmek bir dakika sürer. | Laptop açılır ya da çanta kapıda kalır. |
| **Gecikmeli sonuç** | Evde: kavşak. Masada: 23:40'ta lobide; Selim'in çıkışı ve döner kapı (D). | Bir dakika: çarpışma. Erken çıkış: kıl payı. | Yazı: Kaan'la gece çizimleri, Lobi, oyun içinde oyun. Sessizlik: boş ses, annesinin gelişi, ev. |
| **Başkalarına etkisi** | Masada: boş vardiya hiç oluşmaz; Derya otelde çalışmaz. | Çarpışma: Selim'in ehliyeti, Derya'nın işi, Nuri'nin araması. Kıl payı: Selim'in anahtarı, Derya'nın tahsilatı. | Yazı: Gülten oğlunun canlı sesini duyar ve gelmez (B4). Sessizlik: boş sesi duyar ve gelir (C4). |
| **Hiç öğrenilmeyen** | D'de kazanın hiç olmadığını kimse bilmez. | Saniyelerin nereden geldiğini kimse bilmez. | Annesi, laptopun açılıp açılmamasının kendi gelişini belirlediğini bilmez. |
| **Kaynak dayanak** | P9, 03 saat düzeni | 01 (Mert bir şey bitirmek istiyor), A20, F3, B'nin sonu | B3, C1, F3, 03 (B4/C4'te "Mert'in oyunu açmış/açmamış olması") |
| **Yeni metin** | 1 kart + D hayatı (Faz 4) | 1 kart (iki yanıt satırı) | 1 kart (iki yanıt satırı) |
| **Mevcut metne etkisi** | Yok | Yok | B1 artık B ve C'de ortak (§5) |

**Ç2'nin ahlak riski:** "Hayalini bitirmek kazaya yol açar" gibi okunabilir. Bunu önleyen üç şey var:
1. Kazalı kolun bir yaprağı oyunun bittiği hayattır (B).
2. Kıl payı kolun teması "hiçbir şey değişmedi"dir; ödül değildir.
3. Kaynakta kaza üç bağımsız kararın kesişimidir (01). Ç2 yalnızca Mert'in payını oyuncuya verir; Selim'in gözleri ve Derya'nın adımı yerinde durur.

### 3.2 Dal çatalları (mevcut kartlar, geri dönülebilir hale gelir)

| Dal çatalı | Neden | Sonuç (ekranlar) | Final | Başka karta etkisi |
| --- | --- | --- | --- | --- |
| **A2** | Titreyen eller, arabanın kapısını arayan el (`p_tea` izine göre) | Taksi: A3a, durakta yan yana, A19-T. Anahtar onda: A3b, direk, kitap Mert'te, A16–A17, A19-N. | F1'in iki ayrı satır grubu | A17, A19-T, A19-N, A19-B'nin hangisinin görüneceği |
| **A13** | Kaan'ın ameliyat haberi | Git: A13a, A14 (narkoz). Gönder: A13b; telefon yüzü yukarı, "04:10'da bile". | F1 (`a_truth`) | A14 yalnızca gidince |
| **B16** | Kaan borcu Bora'dan öğrenmiş | Paylaş: B16a. Paylaşma: B16b, "Ama oyun ikimizin". | F2 (`b_shared`) | Lobi: 200 TL kapısı (5. belge) |
| **B17** | Kaan: "Bu çok iyi. Nereden buldun?" | Çıkar: B17a, boş kapı. Kalsın: B17b, Deniz, Sadık, tilki. | F2 (`b_used` / `b_left_out`) | Lobi: Son Mektup kapısı (5. belge) |
| **C11** | Örgü, ertesi akşam; laptopu gösterdiyse (`c_showed`) ikinci seçenek değişir | İtiraf: C11a, C11a2, babanın gecesi. Etme: C11b. | F3 (`c_confessed`) | C12 |
| **C13** | Otogar, 23:30 | Git: C13a. "Ameliyattan sonra gelirim": C13b. | F3 (`c_went`) | C15'in Mert tarafı. C13b~2 açığı (bilinen) burada. |

### 3.3 İzler (geri dönülmez, kaydedilir)
P3, P7, K3, A9, A11, A14, A17, A19-T, A19-N, A19-B, A20, B6, B13, B14, B18, C3, C7, C10, C15, C16.

- **Derya'nın kartları** (A9, A11, A19-*, B14, B18, C7, C15, C16) Mert'in ağacında iz olarak kalıyor.
  - Gerekçe: Bu ağaç bir insanın, yani Mert'in yaşanmamış ihtimallerinin ağacı.
  - Derya'nın kendi ağacı Faz 5 önerisidir (4. belge §9).
- **A14, A20, B6, C10** hayat kararı niteliğinde, ama ya bir dal çatalının içinde ya da hayatın son ekranında.
  - Bunları da çatal yapmak yaprak sayısını iki katına çıkarır, yeni içerik getirmez.
  - Bu yüzden ilk ağaçta iz. İleride içerik yazılırsa yükseltilebilir (§7).

## 4. Yaprak sayısı ve kimlik

Bir hayatın **kimliği**, kök ve dal çatallarındaki seçimlerinin dizisidir. İzler kimliğe girmez.

| Kol | Kimlik | Yaprak |
| --- | --- | --- |
| A | Ç2 = bırak · A2 · A13 | 4 |
| B | Ç2 = bitir · Ç3 = yazı · B16 · B17 | 4 |
| C | Ç2 = bitir · Ç3 = sessizlik · C11 · C13 | 4 |
| D (Faz 4) | Ç1 = masada · D çatalı | ≥ 2 |
| **Toplam** | | **12 (+D)** |

**Uzunluk:**
- Bir yaprak: tam bir hayat, ~8–9,5 dakika [KAYNAK].
- Dal çatalından dönüş: hayatın kalanı.
- Görülmüş ekranlar hızlı geçilirse, bir dal dönüşünün yeni içeriği 2–5 ekran ve bir final satırı olur [ÖLÇÜM].
- **Uyarı:** Mevcut içerikle dal dönüşleri kısa ama ince. Bu, ağacın en zayıf yeri (7. belge R2).

## 5. Akıştaki yer değişiklikleri (metin değişmez, sıra ve işlev değişir) [ÖNERİ]

| Ekran | Bugün | Önerilen |
| --- | --- | --- |
| **K5** | Üç kapılı dallanma ekranı | Akıştan çıkar. Metni aynen **Kavşak**'ın, yani ağaç ekranının açılışı olur. "Kavşağın ortasında üç kapı var" satırı ağacın üç kolunu tanıtır. Seçim artık burada yapılmaz. |
| **K4** | K5'e gider | Ç2'ye göre doğrudan A0'a ya da B1'e gider. "Soldan bir far. Çok yakın." ve sessizlikten hemen sonra hayat başlar. |
| **B1** | Yalnızca B'de | Kazalı iki kolun ortak ekranı. [KAYNAK] 03 §4: "C · H0 Çarpışma; B ile aynı." C3c ve C6 zaten B1'in `k_texted` varyantlarına dayanıyor. |
| **B0 / C0** | Kapı seçiminden sonra bölüm kartı | Ç3'ten sonra. "Kaza oldu." alt başlığı B1'den sonra gelir. Bu küçük bir fazlalık; ya kabul edilir ya da B0/C0 B1'den önce tek bir "Kaza oldu" kartında birleşir. Karar: K-10. |
| **A0** | Kapı seçiminden sonra | K4'ten hemen sonra |
| **K5'in kısa hâli** | Her kapıdan önce | Kaldırılır. Dönüşler Kavşak'tan yapılır. |

## 6. Dallar arası etki: izin verilenler ve yasaklar [ÖNERİ]

| Etki | İzin | Örnek |
| --- | --- | --- |
| Bir kolun metninin başka bir kolun olaylarını okuması | **Hayır** | B'deki bir satır, A'da Derya'nın "Baba" dediğini bilemez. |
| Ağacın görünürlüğü | Evet | C10'da `c_showed` yaşandıysa Lobi'de bir kapının sesi duyulur (5. belge). |
| Seçenek açma | Yalnızca çerçevede | Lobi kapıları, Ç1'in belirmesi (K-06) |
| Final triptiği | Evet [KAYNAK] | F1–F4 her kolun anısını okur. |
| 0.4 hayatlarıyla | Yalnızca Lobi kapıları üzerinden | 5. belge |

Gerekçe [KAYNAK]: 0.4'ün doğrulayıcı kuralı şöyle: "Yaşanmamış bir hayatın olayı oyuncunun geçmişine eklenmez." BV'de bu kural daha da sıkı olmalı. A, B ve C aynı dünyada değil; aynı gecenin birbirini dışlayan halleri.

## 7. Dalların ileride gerçek hayata büyüyebileceği yerler [ÖNERİ · Faz 5 · içerik yazılırsa]

| Çatal | Bugün | Büyürse |
| --- | --- | --- |
| B16 | 1 ekran fark | "B · Yalnız" ile "B · Ekip": Kaan ve Bora masada. Oyun ortak mı, tek kişilik mi? Berlin kararı. |
| C13 | 1 ekran fark | "C · Eskişehir": Mert annesinin şehrinde, ameliyat haftası. "C · Otel": Mert masaya döner. |
| A13 | 3 ekran fark | "A · 04:10": Mert ameliyat gecesi masada, telefon yüzü yukarı. Babasının gecesinin tersinden tekrarı. |
| A2 | 5 ekran fark | Zaten en ayrışık dal. Taksi yolunda Selim ile Derya'nın durakta yan yana oturduğu hafta genişleyebilir. |
| D | — | D'nin "Sürmeyin" çatalı: Mert mi, Derya mı? |

Her büyüme için ölçüt: Yeni dal, kardeşinden çatal sonrası ekranların **en az yarısında** farklı olmalı (6. belge §9, kopya ölçümü).

## 8. Gizem ve keşif kancaları

| Kanca | Nerede | Ne zaman görünür |
| --- | --- | --- |
| Tomurcuk | Ağaç | Yaşanmamış tarafın içinde bir çatal varsa (ör. B yaşanmadan Ç3) |
| Lobi'de ses | B ve D içinde Lobi ekranı; ağaç | 5. belgedeki koşullar |
| "Üç satır" | F3 [KAYNAK]: "Senin üç satırını da koydum." | [YORUM] Ç2'de bitirilen satır, C'de başvurudaki üç satırdan biridir. Hiçbir yerde söylenmez. Oyuncu Ç2'yi gördüğünde birleştirir. |
| Anahtar deliği | F2 [KAYNAK] `b_left_out`: "Oyunda kapı hâlâ boş, ama artık bir anahtar deliği var." | B17'nin bir tarafı. Lobi'nin boş kapısı (5. belge). |
| Hiç öğrenilmeyenler | 03 §5 [KAYNAK] | Karakterler hiç öğrenmez. Oyuncu iki dalı yaşayınca öğrenir. |
| D'nin varlığı | Kavşak | Ç1 belirdiğinde (K-06) |

## 9. Yazılması gereken yeni metinler (şimdi yazılmadı)

| Metin | Ne kadar | Ne zaman |
| --- | --- | --- |
| Ç2 kartı (gövde, iki seçenek, gerekirse iki kısa sonuç satırı) | 1 kart | Faz 1. Önce öneri olarak sunulur, onaydan sonra işlenir. |
| Ç3 kartı | 1 kart | Faz 1. Kısıt: B3'teki "Açar" ve C1'deki "Açmaz" cümlelerini önceden söylememeli; yalnızca kararın eşiği olmalı. |
| Kavşak ve ağaç etiketleri | Çatal ve yaprak adları (ör. "Yarım satır", "Altı hafta") | Faz 2 |
| Lobi çerçeveleri | 0.4 kapısı başına giriş ve çıkış (bir ya da iki satır) | Faz 3 |
| D · MASA | Tam bir hayat: bible ek, timeline, nedensellik, sahneler (~25 ekran) | Faz 4. BV'nin 01–06 süreciyle. |
| Ç1 kartı | 1 kart | Faz 4 |
