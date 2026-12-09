# BOŞ VARDİYA — Continuity Audit

> **Not:** Bu belge Revizyon 01'e aittir. Revizyon 02'nin değişiklikleri ve denetimi için [10_REVISION_02_REPORT.md](10_REVISION_02_REPORT.md) dosyasına bakın. Güncel metin [06_SCENES.md](06_SCENES.md) dosyasındadır.

Story Bible, Timeline ve Sahne Metinleri karşılaştırıldı. Bayraklar mekanik olarak da kontrol edildi: sahne metnini tarayan küçük bir betik, yazılan ve okunan bayrakları ve kopuk ekran bağlantılarını listeledi. Betik scratchpad'de; depoya eklenmedi.

## 1. Mekanik kontrol

| Kontrol | Sonuç |
| --- | --- |
| Yazılan bayrak sayısı | 22 |
| Okunup hiç yazılmayan bayrak | 0 |
| Yazılıp hiç okunmayan bayrak | 0 |
| Var olmayan bir ekrana giden bağlantı (⇢) | 0. İlk taramada 1 vardı: `A16-B` başlık olarak tanımlanmamıştı. Düzeltildi. |
| 70 kelimeyi aşan ekran (görünen varyant birleşimiyle) | 0. İlk taramada A15 ve F3 sınırdaydı; kısaltıldı. A12 ve A15 toplamda uzun görünür, ama varyantları birbirini dışlar. |

## 2. Bulunan ve düzeltilen hatalar

| # | Hata | Nerede | Düzeltme |
| --- | --- | --- | --- |
| 1 | **Yaş aritmetiği.** Derya 27 yaşında; altıncı yaş günü "yirmi iki yıl önce" olamaz. 27 − 6 = 21. | Story Bible (5 yer) | Bütün belgelerde "yirmi bir yıl". Derya'nın 27 yaşı kullanıcı tarafından verildiği için yaşı değil, aralığı değiştirdik. |
| 2 | **Fon tarihi.** Prologda "altı hafta sonra" denirse son gün, kazadan sonraki 5. haftanın cumasına düşer ve Final'den önce geçmiş olur. | P2 | "Yedi hafta sonra." Final (H6 perşembe) son günden tam 24 saat önceye denk gelir. F0 bunu söyler. |
| 3 | **Derya'nın ilk vardiyası.** Zaman çizelgesi H1 pazartesi diyordu, ama Derya per–paz gecelerinde çalışıyor ve B5/B8 ilk perşembesini anlatıyor. | Timeline | İlk vardiya H1 perşembe. Arada kalan geceleri Nuri tutar. |
| 4 | **Selim saat sekizde gelir, Derya on birde başlar.** B5'te "Masada başka biri var" deniyordu; saat sekizde masada Nuri olmalı. | B5 | "Saat on birde masaya başka biri geçer." |
| 5 | **Boş koltuk süresi.** A15'te "Üç perşembedir koltuk boş" yazıyordu; Selim'in son perşembesi H3, A15 ise H4. | A15 | "Bu perşembe koltuk boş. Yirmi bir yıldır ilk defa." |
| 6 | **Kavşaktan beri geçen süre.** A14'te "Üç hafta önce"; H0'dan H4'e dört hafta. | A14 | "Dört hafta önce." |
| 7 | **Şehirlerarası ve şehir içi otobüs.** Selim şehirlerarası otobüs kullandı; A5'te bindiği şehir içi otobüs için "bu otobüslerin direksiyonundaydı" demek yanlış. | A5 | "Otuz yıl otobüs kullandı. İlk defa birinin arkasında, yolcu olarak oturdu." |
| 8 | **Kaan nerede?** Kaan İstanbul'da; C1'de Mert'i hastaneden eve getirmesi açıklamasızdı. | C1 | "Kaan İstanbul'dan gelmiş." Bu, C12/F3'te Bora'yla devam etmesini kötü niyetten de arındırır. |
| 9 | **Peçetedeki numara.** C14a'da Derya'nın camın altına koyduğu Gülten'in numarası daha önce hiç verilmemişti. | C7c, C14a | C7c'ye eklendi: Gülten numarasını bir peçeteye yazar. |
| 10 | **"İki hafta sonra" ve Gülten.** C14'te "Gülten Hanım gideli iki hafta oldu" yazıyordu; Gülten otelden H1 cumartesi ayrıldı, C14 ise H5. | C14 | "Gülten Hanım'la konuştuğu gecenin ertesi günü..." |
| 11 | **Açık çay iki kez, iki farklı anlamla.** İlk taslakta hem B13a hem C13a "açık çay" konuşmasını içeriyordu ve B'de kimin açık içtiği P7a ile çelişiyordu. | B13a | Çay konuşması yalnızca C13a'da kaldı ve P7a ile uyumlu hale getirildi: Selim "Kızım açık içerdi" der; C13a'da Derya bunu tersinden hatırlar, Selim düzeltir. B13a'nın diyaloğu baştan yazıldı ("Görmedim." / "Biliyorum. Ben gördüm."). |
| 12 | **Nevin'in "tek repliği".** Bible "tek repliği bir hayatta" diyordu; A15 ve C14'te de sözleri aktarılıyor. | Bible | Bible güncellendi: Nevin sahneye hiç çıkmaz, sözleri yalnızca aktarılır. Doğrudan alıntılanan tek cümlesi B15a'daki "Hangi otel?". |
| 13 | **Gülten B'de "duymaz".** Bible bunu kesin bir olay olarak yazıyordu; sahnede bir seçim (`b_heard`). | Bible | "Oğlu kulaklığı çıkarmazsa duymaz." |
| 14 | **Nuri'nin "gönülsüz teklifi".** Bible'da `k_texted` buna bağlıydı, ama sahnelerde gönülsüzlüğü gösteren hiçbir şey yoktu ve bu bağ zayıftı. | Bible, K3 | `k_texted` artık kaldırımda kimin olduğunu belirliyor (Nuri ya da Derya). Daha güçlü ve görünür bir bağ. Bible güncellendi. |
| 15 | **C11b'deki görüntü.** Mert H3 perşembe gece yarısına doğru otelin önünden geçiyor; `d_c_named` ise o saatte Selim hâlâ lobide olmalı. | C11b | İki varyant: `¬d_c_named` → masada bir kız, koltuk boş. `d_c_named` → masada bir kız ve karşısında perşembe amcası. |
| 16 | **Kart yönü.** 22 kartın hepsinde bayrak yazan seçenek sağdaydı. | 06 | 6 kartta sola alındı (bkz. Choice Matrix). |

## 3. Bilgi tutarlılığı (kim neyi ne zaman öğreniyor)

| Bilgi | İlk öğrenildiği an | Daha önce bilinmiyor olmalı; kontrol |
| --- | --- | --- |
| Selim'in adı (Mert) | A4 (Nuri) / B2 (tutanak) / C'de hiç | P6: "adını bilmiyor" ✓ · C'de Mert adı hiç anmaz ✓ |
| Selim'in gözleri (Mert) | P7a (`p_tea`) / A1–A2 / B2 | `¬p_tea` ise A2'deki seçenek gözlerden söz etmez ✓ |
| Selim'in bir kızı olduğu (Mert) | P7a / A13 / B12 | `¬p_tea` ve `¬a_taxi` ise ilk kez A13'te ✓ |
| Durakta bekleyenin Derya olduğu (Mert) | A14a (tahmin) / B12 (yaka kartı + kitap) | A14a'da Mert soruyla sorar: "Derya mısınız?" Tahmin olduğu belli ✓ |
| Derya'nın Selim'in kızı olduğu (Nuri) | B7/C14: ilk gün, kimlikten | Nuri bunu yalnızca C14'te söyler ✓ |
| Mert'in yalanı (Gülten) | C6 | A ve B'de öğrenmez ✓. A11a'daki "Şirket izin verdi mi?" bunu korur ✓ |
| Gülten'in ameliyatı (Derya) | C7a (yalnızca `d_c_opened`) | ✓ |
| Kazayı yapanın Selim olduğu (Derya) | H0, duraktan | B6 iki varyantta da "babasının arabası" der ✓ |
| Selim'in kazanın sebebini (gözler) söylemesi (Derya) | B13b/C13b (kitabın son sayfası) ya da B10 (Selim'in Mert'e özrü) | ✓ |

## 4. Nesnelerin yolu

**Kitap ("Ayıcık ile Gece Treni")**

| Dünya | Yol | Son yer |
| --- | --- | --- |
| A + `a_taxi` | Selim'in çantası | Selim'de (F1: hiç söz edilmez ✓) |
| A + `¬a_taxi` | Selim → Mert (H3) → çekmece → Derya (`a_book` ya da `d_a_asked`) | Derya'da ya da çekmecede (F1 iki varyant ✓) |
| B | Selim → masa → Derya | Derya'da (B13'te elinde, B13b'de okuyor ✓) |
| C | Selim → masa → Derya | Derya'da (C13b ✓) |

**Son sayfa:**
- A + `¬a_taxi` sürümünde son sayfada yalnızca numara vardır (A13). Selim kitabı bir yabancıya bırakırken açıklama yazmaz; direk kazası kimseye söylenecek bir şey değildir.
- B/C sürümünde son sayfada kaza ve gözler anlatılır, çünkü Selim bir insana çarpmıştır.
- Fark bilinçlidir ve iki sahne arasında tutarlıdır. Selim'in son sayfaya bir gece önce yazdığı C12'de geçer ✓.

**Laptop çantası (C):** C1 kapının yanı → C8 simit tabağı üstünde → C11a "evde kaldı, kapının yanında" → F3 "Hâlâ." ✓

**214 anahtarı:**
- P5'te ritüel.
- B13a'da Mert anahtarı verir. Bu, Mert'in dört yıldır uyduğu kuralı ilk kez çiğnemesidir; kuralın asıl muhatabına verdiğini bilmeden yapar.
- C13a'da Derya sorar.
- F4'te, Ev'de `d_c_named` ise 214 ilk kez dolu: Selim misafir olarak kalıyor. Diğer bütün durumlarda boş ✓.

**Tabelanın ikinci L harfi:** P4 → C4 ("OTEL ALE") → C11a → F4 ✓. A ve B'de anılmaz; bu bir eksiklik değil, motifin seyrek kalması için.

## 5. Zaman ve mekân

| Kontrol | Durum |
| --- | --- |
| 23:40: Selim'in kalkışı, kaza, final saati | P8, K4 (23:39 kavşağa giriş), A1, B1 (23:41), F0 ✓ |
| 74 otobüsü: 23:44, sonraki 00:25 | B12 "dört dakika", A14b "23:44", A16-Ta "00:25" ✓ |
| Son şehirlerarası Eskişehir otobüsü 23:59 (C11), 22:30 (C3) | İkisi farklı günler ✓ |
| Mert'in vardiyası 23:00–07:00; Selim 20:00–23:40 | P5 22:55'te Nuri devrediyor ✓ |
| Derya: banka 09–18 (pzt–cuma), otel per–paz geceleri | Perşembe gecesinden cumaya doğrudan bankaya; B15'teki "uyuyorsun" uyarısının nedeni ✓ |
| Alçı 6 hafta (H0 → H6) | F2 "Alçı dün çıktı" ✓ |
| Gülten'in ameliyatı H4 pazartesi | A10 "haftaya pazartesi" (H3 pzt), B4a "iki hafta sonra" (H2), C7a "üç pazartesi sonra" (H1 cmt), C10 "pazartesi" (H3 per) ✓ |

## 6. Tesadüf denetimi

Her tesadüf ya bir alışkanlığa ya da bir mekâna dayanmalı.

| Tesadüf | Dayanak | Değerlendirme |
| --- | --- | --- |
| Kaza gecesi Derya'nın durakta olması | Bir yıldır "bazı perşembeler" orada; P8 ve K5'te gösterildi | Kabul edilebilir |
| Derya'nın tam da bu oteldeki ilanı görmesi | Kazayı gördü ve aynı yere geri geldi | Tesadüf değil, sonuç |
| Gülten'in Otel Lale'de kalması | Gece ikide otogara iner; otel otogarın dibindedir; oğlunu uyandırmak istemez | **En zayıf halka.** Kabul edilebilir ama 08'de not edildi |
| Mert'in tam Selim'in son perşembesinde gelmesi (B) | Kaan'ın isteği; perşembeyi Mert seçer ("Belki biliyor") | Karakter kararı, tesadüf değil |
| Selim'in 23:40'ta kavşakta olması | 21 yıllık ritüel | Tesadüf değil |

## 7. Ton denetimi

| Kural | İhlal adayı | Karar |
| --- | --- | --- |
| Duygu söylenmez | B8: "Ellerini masanın altına saklar. Titriyorlar." | Kalır. Davranış gösteriyor, duyguyu adlandırmıyor. |
| | C9b: "Mert annesinin bildiğini hiçbir zaman öğrenmeyecek." | Kalır, ama sınırda. Anlatıcı burada geleceği söylüyor. Bu sesin oyunda yalnızca üç kez kullanılmasına izin verdik: C9b, B4b ve A3a. |
| Oyuncuya bilgi vermek için konuşma yok | K1 (ilk taslak): Kaan temayı kendi ağzıyla söylüyordu | Yeniden yazıldı; fikir artık Mert'in (bkz. 08) |
| Ahlak puanı yok | F5 (ilk taslak): "Birinde biri frene zamanında basar..." | Sayım bile fazla açıklayıcıydı. Yalnızca üç nesneyle yeniden yazıldı (bkz. 08). |
