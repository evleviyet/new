# BOŞ VARDİYA — Aşama 2 Raporu: Veri

**Kapsam:**
- 06'nın (Revizyon 02.2) bütün ekranları oyun verisine aktarıldı.
- Uzun ekranlar sayfalara bölündü.
- Doğrulama araçları yazıldı.
- Kol bağımsızlığı, yankı ve ekrana sığma ölçüldü.

**Dokunulmayanlar:**
- Koridor, kapılar, Son Tren finali, ses sistemi ve görsel sistem.
- 0.4'ün hayatları ve testleri.

`data/stories/bos_vardiya.json` henüz hiçbir kapıya bağlı değil; oyunda görünmüyor.

## 1. Değişen dosyalar

| Dosya | Durum | Ne |
| --- | --- | --- |
| `data/stories/bos_vardiya.json` | yeni | 212 düğüm: 21 bölüm, 156 metin, 26 kart, 4 ara sahne, 1 kapı seçimi, 3 dallanma, 1 son. **Elle yazılmadı; `bv_build.py` üretir.** |
| `tools/bv_build.py` | yeni | 06'yı okuyup JSON üretir. Kendisi kelime yazmaz; yalnızca yapı ekler: sayfa, akış, koşul biçimi, geçici resim. |
| `tools/bv_check.py` | yeni | Metin sadakati (T3), kol bağımsızlığı (T4), bayraklar (T5), erişim (T6), yankı ve sayfa istatistikleri. |
| `tools/bv_fit_check.gd` | yeni | Her sayfayı gerçek hikâye ekranında, 720×1280'de, oyunda oluşabilen her bayrak durumu için dizip ölçer. |
| `tools/validate_story.py` | değişti | Kapı seçimi olan hikâyelerde bütün yolları tek tek yürümek yerine 3.000 rastgele oyun oynar. Bütün yolları yürümek 6 sıra × 2²³ kart nedeniyle bitmiyordu. Kapı seçimi olmayan hikâyelerde (eski üç hayat) yol ve çıktı **birebir aynı**. |

Motor, sahneler, eski veriler ve eski testler değişmedi.

## 2. Aktarım kuralları (karar verdiğim ve onayına sunduğum yerler)

| # | Konu | Kural |
| --- | --- | --- |
| 1 | **Kelimeler** | 06'daki `>` satırlarının her biri harfi harfine aktarıldı. Yalnızca Markdown işaretleri kaldırıldı (`**kalın**`, `*italik*`, `` `kod` ``). |
| 2 | **İtalik vurgu** | Oyun yalnızca “ ” arasındaki sözleri italik gösteriyor. 06'daki `*italik*` vurgular düz görünecek: mesajlar, *Sonra ararım.*, *Lobi_son_SON*, kitabın son sayfası. Kelime değişmiyor, vurgu kayboluyor. **Öneri:** Aşama 3 ya da 4'te `_rich()`'e küçük bir italik işareti eklemek (görsel sistem kararı; onayınla). |
| 3 | **Bölüm (BÖLÜM)** | Başlık: 06'daki kalın ad (SELİM), ya da ilk satır (PROLOG, A · FREN), ya da bakış açısının adı (MERT). Başlığın altında 06 başlığındaki zaman ("Birinci hafta, perşembe") ve sığan satırlar. Kalanı sonraki sayfalarda. |
| 4 | **Yer ve zaman alt yazısı** | METİN ve KART ekranlarında 06 başlığındaki yer/zaman ("23:40", "Lobi, 00:05", "Kavşak", "Ekran") kartın altındaki küçük alt yazı alanında görünür. Kartların 06'daki kendi etiket adı (Saat, Anahtar, Senaryo, Örgü…) bir tasarım etiketi olduğu için gösterilmez. |
| 5 | **Ara sahnelerin alt yazısı** | P4 (22:40), K4 (23:39), B1 (Kaldırım, 23:41) ve C1 (Hastane, cumartesi). Ara sahne ekranında alt yazı alanı yok, bu yüzden **gösterilmiyor.** Karar senin: gösterilsin mi? (Görsel sistem değişikliği gerektirir.) |
| 6 | **Metinsiz kartlar** | 06'da üç kart yalnızca seçeneklerden oluşuyor: A11, A14, C10. Soruyu bir önceki ekran soruyor. Önceki ekranın son sayfası kartın metni oldu (A10 + A11, A13a + A14, C9 + C10). Kelime ve sıra aynı. |
| 7 | **Kavşak (K5)** | İlk geçişte önce 06'daki "Her şey durur…" sayfası, sonra seçim ekranı. Seçim ekranında 06'nın son satırı ("Kavşağın ortasında üç kapı var.") ve **yalnızca açık kapıların** açıklamaları, 06'daki gibi ("A · FREN: Mert frene basar. Zamanında."). Düğmeler: FREN, EKRAN, EV. Dönüşte doğrudan seçim ekranı gelir. |
| 8 | **Bayrak adları** | 06'nın 26 bayrağı aynı adlarla. Tek fark: B ve C'nin ortak `d_stayed`'i `d_b_stayed` ve `d_c_stayed` oldu (Final ikisini ayrı okuyor). Yeni iç bayraklar: `a_done`, `b_done`, `c_done`. |
| 9 | **Akış** | Kartların hedefleri 06'daki oklardan (⇢) alındı. Diğer geçişler `bv_build.py`'deki `ROUTE` tablosunda; 06'nın sırasını ve `*(koşul)*` başlıklarını izliyor. Simülasyon bütün başlık koşullarını denetliyor. |
| 10 | **Sayfalama** | Önce boş satırlarda (paragraf), sonra satır aralarında. **Yalnızca tam bir cümleyle biten satırdan sonra** (. ! ? … ” "). İki noktayla biten bir satırdan sonra ("…yazar:") ve P9'daki kod bloğunun içinde kesim yok. Bir sayfa, oyunda oluşabilecek hiçbir durumda boş kalamaz. |
| 11 | **İki alternatifli ekranlar** | A15'te bütün satırlar ya taksi ya taksisiz yolun; tek sayfaya sığmıyor. Bir dallanmayla iki ayrı sayfa dizisine ayrıldı. B14b yalnızca `b_told`'da görünen satırlarla başlıyor; o sayfa bir dallanmayla atlanıyor. Oyuncunun gördüğü metin ve sıra aynı. |
| 12 | **Geçici resimler** | Aşama 4'e kadar mevcut 33 resimden yakın olanlar kullanıldı. **Uyarı:** `phone_table` resminde 0.4'teki Son Mektup'tan kalma "Oğlum" yazısı görünüyor (A7–A13). Aşama 4'te mutlaka değişmeli. |
| 13 | **Ses** | Yalnızca K4'e `horn` kondu. K4'ün sessizliği ve diğer sesler Aşama 4'te. |

## 3. Test sonuçları

### 3.1 0.4 regresyonu
Değişiklik öncesi referansla karşılaştırıldı; dördü de **birebir aynı**:

| Test | Sonuç |
| --- | --- |
| `validate_story.py` (eski 3 hikâye, ayrıntılı çıktı) | Birebir aynı |
| `narrative_check.py --games 30000` (142/142, 0 sızıntı) | Birebir aynı |
| `CAUSAL_MAP.md` (narrative_check çıktısı) | Birebir aynı |
| `test_logic.gd` (50.049 kontrol, 0 hata) | Birebir aynı |
| `test_engine_ext.gd` / `.py` (32 / 17) | Geçti |

### 3.2 Boş Vardiya
| Test | Sonuç |
| --- | --- |
| **T3 metin sadakati** | 139 ekranın her parçası oyunda var. Oyundaki her metin 06'dan geliyor. Her yolda sıra 06'nın sırası. Başlıklar, alt yazılar ve seçenek etiketleri de dâhil. **Hata: 0.** |
| T3 aracın kendisi | Araç ayrı bir ayrıştırıcıyla çalışıyor. Bilerek bozulmuş üç veriyle denendi; üçünü de yakaladı: tek kelimesi değiştirilmiş satır ("soğumuş" → "soğuk"), silinmiş satır, yer değiştirilmiş iki sayfa. |
| **T4 kol bağımsızlığı (statik)** | Hiçbir A, B ya da C düğümü başka bir kolun bayrağını okumuyor. |
| **T4 kol bağımsızlığı (6 sıra)** | Her kol için 200 farklı seçim dizisi, 6 sıranın hepsinde oynandı. 1.200 karşılaştırmada **0 fark**: bir kol, hangi sırada oynanırsa oynansın aynı ekranları gösteriyor. |
| **T5 bayraklar** | 30 bayrak yazılıyor (26 + 3 kapı + `d_b`/`d_c` ayrımı). Yazılıp okunmayan 0, okunup yazılmayan 0. `a_went` yalnızca hangi ekranın açılacağını belirliyor (A14), hiçbir metinde okunmuyor; 06'da da öyle. |
| **T6 erişim** | 311 koşullu parçadan (satır, varyant, seçenek varyantı, dallanma, kapı) 310'u gösterildi (2.400 oyun). Eksik olan 1 parça 06'dan kaynaklanıyor (bkz. §5). |
| T6 başlık koşulları | Her ekran yalnızca 06'daki `*(koşul)*` başlığı tutarken gösteriliyor. |
| **Ekrana sığma (Godot, 720×1280)** | 2.400 oyunda oluşan bütün bayrak durumlarında ~300 sayfa düzeni ölçüldü. **Kartın üstüne taşan metin: 0.** En uzun sayfa 322 px, sınır 328 px. Bölüm sayfaları sığıyor. |
| **Kapı seçimi ekranı** | Açıklamalı metin, üç ve iki kapı hâlinde kartın üstüne sığıyor. FREN, EKRAN, EV düğmelerde tek satır. Ekran görüntüsü ekte. |
| Kart seçenekleri | **4 etiket iki satırdan uzun** (bkz. §6). |
| `validate_story.py` | 212 düğümün hepsine ulaşılıyor; 3.000 oyun hatasız bitiyor. |

### 3.3 Bir oyunun ölçüleri
- Oyun başına 152–173 ekran (ortalama 162). Sayfalama nedeniyle 06'daki ~100 ekrandan fazla; okuma süresi değişmiyor, dokunma artıyor.
- 21–25 kart, ayrıca 3 kapı seçimi.
- ~22.400 karakter: yaklaşık 36 dakika.
- 06'nın 139 ekranından 72'si tek sayfa, 63'ü iki sayfa, 4'ü üç sayfa.

**Sayfa ölçüsünün kalibrasyonu:**
- Satır kırma, oyunun kendi yazı tipiyle (Lora) yapılıyor. 119 sayfanın 114'ünde Godot'yla birebir aynı, 5'inde daha temkinli, hiçbirinde iyimser değil.
- Satır yüksekliği oyundan ölçüldü: 27 px yazıda 46 px, 29 px'te 48 px, 32 px'te 52 px. Bu yüzden kartın üstüne en fazla 6–7 satır sığıyor.

## 4. Yankı sesi ölçümü

| | Oyun başına yankılı ekran | Ekranların oranı |
| --- | --- | --- |
| 0.4 · 200 TL (tek başına / sonra) | 6,2 / 7,3 | %27 / %33 |
| 0.4 · Son Mektup | 3,0 / 6,8 | %14 / %32 |
| 0.4 · Yanlış Kapı | 4,8 / 5,9 | %25 / %31 |
| **Boş Vardiya** | **28,3** | **%17** |

**Oran eski hayatlardan düşük.** Ama oyun uzun olduğu için yankı yaklaşık her 75 saniyede bir çalıyor. 0.4'te bu süre ~65 saniye.

**Gereksiz tekrarlar:**
1. **Kapı seçimi her geçişte yankı veriyor** (oyun başına 3). Nedeni, kapı açıklamalarının `x_done` koşulu. Bu bir "önceki seçim geri döndü" anı değil, yapının kendisi.
2. **Yankıların %41'i (oyun başına 11,6) yalnızca olumsuz koşullardan geliyor.** Örnek: ⟨¬k_texted⟩. Bu ekranlar, oyuncu ne seçerse seçsin yankı veriyor, çünkü iki alternatifin ikisi de koşullu. A4, A6, B1 ve B8 gibi ekranlarda yankı her oyunda çalıyor; hiçbir şey ifade etmiyor.

**Öneri (uygulanmadı; ses sistemine izinsiz dokunmadım):**
- **(a)** Hikâye dosyasına bir ayar: `"echo": "positive"`. Bir satır yalnızca koşulunda **olumlu** bir bayrak varsa yankı verir. Varsayılan eski davranış kalır; 0.4'ün üç hayatı birebir aynı çalışır.
- **(b)** Düğüm düzeyinde `"echo": false`: kapı seçimi için.
- (a) ve (b) birlikte, ölçümle: oyun başına ~13 yankı, yaklaşık 2,5–3 dakikada bir. Yankı, oyuncunun gerçekten yaptığı bir şeyin geri dönüşüne ayrılır.
- Motorda birkaç satırlık değişiklik. Aşama 3 ya da 4'te, onayınla.

## 5. 06'dan kaynaklanan bulgu
**C13b'deki ⟨d_c_named⟩ satırı hiçbir oynanışta görünemiyor.** "Masada bir kız, karşısında perşembe amcası. İkisi de gülüyor."
- C13 (otogar, 23:30) C15'ten **önce** gösteriliyor.
- `d_c_named` ise C15'te (23:40) yazılıyor.
- Hikâyenin içinde Mert otelin önünden 23:59'dan sonra geçiyor, yani sahne sırası zamanın sırasından farklı. Bayrak, okunduğu anda henüz yazılmamış oluyor.

Metne dokunmadım. Seçenekler:
- **(a)** Olduğu gibi kalsın; satır görünmez.
- **(b)** C13 ve C14, C15'ten sonraya alınsın (ekran sırası değişir).
- **(c)** 06'da bir revizyon.

## 6. Kalan riskler ve Aşama 3'ten önce karar bekleyenler

| # | Konu | Durum |
| --- | --- | --- |
| R1 | **Uzun seçenek etiketleri** | Bunlar iki satıra sığmıyor ve düğmeyi 110 px'ten 136–172 px'e uzatıyor. A11'de alt yazıyı ("16:31") kısmen örtüyor (ekran görüntüsünde). Etiketler:<ul><li>A2: "Gözleriniz görmüyor, değil mi? Taksi çağırayım."</li><li>A11 (iki varyant): "Size bir şey söyleyeyim: yapılandırma diye bir şey var." ve "Yapılandırma hakkınız var…"</li><li>A14: "Üç saat ötedeydim…"</li></ul>Metni kısaltmadan çözüm bir görsel karar: uzun etiketlerde daha küçük yazı ya da daha yüksek düğme. Onayına bırakıyorum. |
| R2 | İtalik vurgular düz görünüyor | §2.2 |
| R3 | Ara sahnelerin saat ve yer bilgisi görünmüyor | §2.5 |
| R4 | Geçici resim "Oğlum" | §2.12, Aşama 4 |
| R5 | C13b'deki görünmeyen satır | §5 |
| R6 | Yankı sıklığı | §4 |

**Veri tamam mı?** 06'nın bütün ekranları, metinleri, seçenekleri, bayrakları ve akışı aktarıldı ve doğrulandı. Bu verinin kendisinde açık hata yok. Yukarıdaki maddeler ya senin kararını bekleyen görsel ve ses konuları ya da 06'nın kendisinden gelen bir bulgu.

## 7. Yeniden üretmek

```bash
python3 tools/bv_build.py                       # 06 -> data/stories/bos_vardiya.json
python3 tools/bv_check.py --games 400 --reach /tmp/reach.json
BV_REACH=/tmp/reach.json xvfb-run godot --path . --rendering-driver opengl3 \
  --resolution 720x1280 --script res://tools/bv_fit_check.gd
python3 tools/validate_story.py data/stories/bos_vardiya.json
```
