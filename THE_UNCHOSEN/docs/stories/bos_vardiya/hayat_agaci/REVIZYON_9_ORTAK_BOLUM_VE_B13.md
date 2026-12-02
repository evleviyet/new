# 14 · Revizyon 9: Eşiksiz Büyüme Sözleşmesi, Ortak Bölümün Tekrarı, B13'ün Doğrulanması

*Revizyon 9. Revizyon 10'da karara bağlandı: K-36, K-37 (ek ilkeyle), K-38, K-39 onaylandı (V-32 … V-35). Devamı: 15. belge.*

**Senin kararların (Revizyon 8'e):**

| # | Karar |
| --- | --- |
| **V-28** | **K-32 onaylandı, eşik kaldırıldı.** Altı testli büyüme sözleşmesi geçerli. ≥ %50 fark eşiği yok: A2'nin kendisi ~%48 fark üretiyor; referans örneğimizi dışlayan bir eşik kullanılmaz. Altı boyut gerekçeli değerlendirilir; ayrı hayat kararı ekran sayısına dayanmaz. |
| **V-29** | **K-33 onaylandı.** B·Yalnız geri çekildi. C13, C kolunun en güçlü büyüme adayı. |
| **V-30** | **K-34 onaylandı.** Tek seferde tek büyüme; sıra B13 → C7 ya da C13'ten biri → A9. B13, büyütülmeden önce doğrulanır: ayrı hayat mı, aynı hayatın farklı bir rolü mü? |
| **V-31** | **K-35 onaylandı (tasarım).** Hayat kayıtları ve ortak bölüm işareti Faz 2 planında. Kod, JSON, oyun verisi ve kayıt sistemi şimdilik değişmez. |

**İlke (senin cümlen):** Yeni bir dal açmak için hikâyeyi yapay biçimde genişletmeyeceğiz. Önce karakterin hayatı gerçekten değişmeli, sonra ağaçta yeni bir hayat oluşmalı.

Kod, oyun verisi, sahne metni, görsel ve ses değişmedi. Ölçümler 11. belgenin okuma çıktısı üzerinde yapıldı (A'nın 1.344 yolu).

**İşaretler:**
- [KAYNAK] Rev 02.2 metni ve onaylı belgeler.
- [ÖLÇÜM] Veri üzerinde sayım.
- [YORUM] Kaynaktan çıkarım.
- [ÖNERİ] Onay bekleyen tasarım.
- [TAHMİN] Ölçülmemiş süre.

---

## 0. Kısa sonuç
1. **B13 ayrı bir hayat üretmiyor. Aynı hayatın farklı bir rolünü üretiyor** (§3).
   - O gece Mert ya tanıktır (fotoğraf) ya da aracı ("Durakta. Daha gitmedi."). Aracıysa Derya'nın babasıyla durak sahnesi (B14) açılır.
   - Ama ertesi günden itibaren Mert'in haftaları iki dalda ekranı ekranına aynı. `b_told` B14'ten sonra hiçbir yerde okunmuyor [ÖLÇÜM]. Fotoğraf da 214'ün anahtarı da bir daha anılmıyor [KAYNAK].
   - Altı testten yalnızca zaman testini tam geçiyor.
   - **Önerim:** B13 büyütülmesin. Revizyon 8'deki "B·TANIK / B·ARACI" fikri bir yorumdu; kaynakta Mert'in sonraki haftalarında tohumu yok. Geri çekiyorum.
2. **Sıradaki büyüme adayı C7 ya da C13** (K-34'ün ikinci adımı). Önerim: önce C13 aynı yöntemle doğrulansın (§4). Bu revizyonda doğrulanmadı.
3. **Ortak bölüm (A7–A14):**
   - [ÖLÇÜM] İkinci A hayatında, A2'den sonraki ekranların %57'si (önce TAKSİ, sonra ARABA) ya da %70'i (önce ARABA, sonra TAKSİ) daha önce görülmüş. Bu tekrarın yaklaşık dörtte üçü ortak bölümden geliyor.
   - Ortak bölümün metni iki hayatta birebir aynı: `a_taxi` hiçbir ortak ekranı değiştirmiyor.
   - Sonuçları ise aynı değil. Derya'nın yapılandırma çağrısı (A11) yalnızca A·ARABA'da yankılanıyor (A16~2, A17a).
   - **Önerim:** Sahnelere dokunmadan üç önlem: hatırlanan ekran (K-12), ağaçta ortak bölüm işareti (M2) ve ortak bölümdeki karar noktalarının ağaçta görünmesi. "Önceki seçimin izi" yalnızca oyun testi yorgunluk gösterirse eklensin. Ortak bölümü atlamak reddedildi (§2).
4. **Eşiksiz sözleşme** (§1): Altı test, kalan haftalar üzerinden ve gerekçeyle değerlendirilir. Ekran ölçümü bilgi olarak raporlanır, hükmü belirlemez. Hüküm için bir kural öneriyorum (K-36). A2 bu kuralı geçiyor.

---

## 1. Büyüme sözleşmesi, eşiksiz (V-28)

### 1.1 Altı test, nasıl değerlendirilir? [ÖNERİ]
- **Ölçek kalan haftalardır, tek bir sahne değil.** Bir karar yalnızca bir geceyi değiştiriyorsa bu, "kalan haftalar başka yaşanır" (K-29) değildir.
- **Her hüküm gerekçeli:** ✔, ◐ ya da ✗; yanında kaynak satırı ya da ölçüm.
- **Tohum, devam için aranır.** Çatal sahnesinde tohum olması yetmez. Büyüyecek haftaların da kaynakta bir dayanağı olmalı.
- **Ekran ölçümü bilgi olarak raporlanır, eşik değildir.** A2 ~%48 ile ayrı hayattır. Daha düşük oranlı bir karar da ayrı hayat olabilir; daha yüksek oranlı bir karar da olmayabilir (ör. B18 %100, ama bir son).

| Test | Kalan haftalar için soru |
| --- | --- |
| **T1 · Yer/rutin** | Bir karakterin haftalar boyunca bulunduğu yer ya da gündelik düzeni değişiyor mu? |
| **T2 · İnsanlar** | Sonraki haftalarda kimin kiminle karşılaştığı değişiyor mu? |
| **T3 · Sorun** | Karakterin sonraki haftalarda yüzleştiği sorun değişiyor mu? |
| **T4 · Sonraki kararlar** | Sonraki kartlar değişiyor, kayboluyor ya da başka birine geçiyor mu? |
| **T5 · Zaman** | Karardan sonra yaşanacak haftalar var mı? |
| **T6 · Tohum** | Kaynak, değişen haftalara dayanak veriyor mu? |

### 1.2 Hüküm kuralı [ÖNERİ · K-36]
Bir karar **ayrı hayat** sayılır, eğer:
1. T5 ✔ (yaşanacak haftalar var);
2. T6 ✔, ve devam eden haftalar için;
3. T1 ya da T3'ten en az biri haftalar boyunca ✔ (hayat gerçekten başka yaşanıyor);
4. T2 ya da T4'ten en az biri ✔ (başka insanlar ya da başka kararlar).

Bu koşulları sağlamıyorsa, aynı hayatın şu türlerinden birine girer (K-29'un alt türleri):
- **farklı başlangıç;**
- **farklı ara olay;**
- **farklı ilişki;**
- **farklı son;**
- **farklı rol** *(yeni):* Bir karakter tek bir olayda başka bir rol üstlenir, ama sonraki haftaları değişmez.

**Kopya denetimi (R24'ün yeni önlemi):** Büyüyecek haftaların olayları, ilişkileri ve sorunları başka bir hayatınkileri tekrar etmemeli. Bu gerekçeyle, ekran oranı olmadan değerlendirilir. Örnek: C·ESKİŞEHİR'in A14'ten (A'da ameliyat gecesi) neyle ayrıldığı yazılı olarak gösterilir.

### 1.3 Referans denetimi: A2 kuralı geçiyor mu?

| Test | A2 | Gerekçe |
| --- | --- | --- |
| T1 | ✔ | Selim dört perşembe durakta ya da Sinop'ta (A15, A18, Bible §3.8) |
| T2 | ✔ | Selim–Derya yüz yüze ya da Mert–Derya yüz yüze; Hatice (A17a, A19-Ba) |
| T3 | ✔ | Tanımak ya da bırakmak (13. belge §1.3) |
| T4 | ✔ | A19-T ya da A17, A19-N, A19-B |
| T5 | ✔ | H0'dan H6'ya |
| T6 | ✔ | Bütün haftalar yazılı |

Hüküm: **ayrı hayat.** Kural kendi referansını dışlamıyor.

### 1.4 Belgelerdeki eşiğin kaldırılması
- 3. belge §7 ("≥ %50"), 6. belge §9 ("yeni yazılan dallarda ≥ %50 farklı"), 13. belge §2.4, M4 ve R24: Bu revizyonda geçersiz notu eklendi; yerine §1.2 geçer.
- 6. belge §9'daki "kök çatalı kardeşleri arasında ortak ekran ≤ %20" denetimi büyüme eşiği değil, kök kollarının denetimi. O haliyle bırakıldı.

---

## 2. Ortak bölümün tekrarı: A·TAKSİ ile A·ARABA

### 2.1 Ne tekrarlanıyor? [ÖLÇÜM]
**Ortak bölüm A7–A14:**
- Derya'nın tahsilat günü (A7–A11): A9 ve A11 kartları.
- Kaan'ın telefonu ve ameliyat (A12–A14): A13 kartı; Mert giderse A14.

| Ölçüm | Değer |
| --- | --- |
| Bir A yaşanışı (A0'dan finale) | 30–42 ekran, ort. 36,9; ~790 kelime |
| Ortak bölüm | 13–16 ekran, ort. 14,7; ~330 kelime (A'nın kelimelerinin %42'si) |
| Ortak bölüm kartları | A9, A11, A13; A14 yalnızca Mert giderse |
| `a_taxi` ortak bölümün metnini değiştiriyor mu? | **Hayır.** Aynı kararlar ve aynı gövdeyle, 96 durumun hepsinde ortak bölüm metni birebir aynı. |

**İkinci A hayatı, aynı kararlarla, A2'den "buradan":**

| Sıra | A2'den sonraki ekran | Daha önce görülmüş | Bunun ortak bölümden gelen kısmı | Görülmüş kelime oranı |
| --- | --- | --- | --- | --- |
| Önce TAKSİ, sonra ARABA | 35,8 | 20,4 (%57) | 14,7 | %56 |
| Önce ARABA, sonra TAKSİ | 29,2 | 20,4 (%70) | 14,7 | %65 |

Ortak bölümün dışındaki ~5,7 tekrar ekranı A4 ve A4~2 (Nuri), A5 ve A18 (bölüm başlıkları), A20 ve A20'nin cevabından geliyor.

**Ortak bölümde kararlar değiştirilirse,** ortak bölüm ekranlarının yeni olan oranı:

| Değişen karar sayısı | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| Ortak bölümde yeni ekran | %0 | %15 | %29 | %43 |

[YORUM] Sıra bir fark yaratıyor. A·TAKSİ daha kısa (A16–A17 yok), bu yüzden ikinci sırada yaşandığında tekrar oranı daha yüksek. Oyuncuya bir sıra önerilmez: A2 oyuncunun kararı.

### 2.2 Ortak bölüm gerçekten aynı mı? [KAYNAK · ÖLÇÜM]
Metin aynı, sonuçları aynı değil:

| Ortak bölüm kararı | A·TAKSİ'deki sonucu | A·ARABA'daki sonucu |
| --- | --- | --- |
| **A11** · yapılandırmayı söylemek (`d_a_helped`) | Mert'in borcu (A13, A13a). Derya ile bağı yalnızca bir ses. | Aynısı, artı: Mert kitabı okurken "Geçen hafta bankadan arayan kadın da 'Derya' demişti" (A16~2). Durakta Derya: "Ses tanıdık. *Lale Turizm,* diye geçer aklından" (A17a). |
| A9 · amirine söylemek (`d_a_told`) | A18~2, F4 | A18~2, F4 (aynı) |
| A13 · gitmek (`a_went`) | A14 | A14 (aynı) |

- **İkinci A hayatında aynı telefon konuşmasının ağırlığı değişiyor.** A·ARABA'da, oyuncunun ilk hayatta "yalnızca borç" olarak yaşadığı çağrı, iki hafta sonra iki yabancıyı birbirine tanıdık gösteren bir sese dönüşüyor. Bu, K-28'in "gecikmeli sonuç" ölçütünün iki hayat arasındaki tek örneği.
- Bu yüzden ortak bölüm atlanacak bir boşluk değil. Ama oyuncu bunu yaşarken bilmiyor; ve bilmemeli (V-3: bağ erken açıklanmaz).

### 2.3 Seçeneklerin karşılaştırması [ÖNERİ]
Kurallar: Hiçbir sahne silinmez ya da kısaltılmaz. Yeni sahne metni, görsel ve ses yok.

| # | Seçenek | Tekrar yükü | Sahne bütünlüğü | Kararın anlamı | Ağacın dürüstlüğü | Maliyet (Faz 2) | Risk | Değerlendirme |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **S0** | Hiçbir şey: ortak bölüm normal hızda | Yüksek: ~15 ekran, ~330 kelime [TAHMİN 2–3 dakika] | Tam | Tam | Tam | Yok | R28 yorgunluk | Taban çizgisi |
| **S1** | **Hatırlanan ekran** (K-12; 2. belge §4.2, 6. belge §7): birebir aynı ekranlar sönük ve hızlı akar, dokunmak geçirir. Kartlar her zaman sorulur. | Düşük [TAHMİN ~30–45 saniye] | Tam: ekranlar gösterilir, metin değişmez | Tam: kararlar yeniden verilir | Tam | Zaten planlı | Hızlı akışın "atlanabilir" duygusu vermesi (R30) | **Öneriliyor** |
| **S2** | **Ortak bölüm işareti** (M2): ağaçta A7–A14 iki hayatın ortak gövde parçası olarak çizilir | Algıyı değiştirir, süreyi değil | Tam | Tam | Artar: tekrar beklenen bir şey olur | Planlı (V-31) | Yok | **Öneriliyor** |
| **S3** | **Ortak bölümdeki karar noktaları ağaçta:** her hayatta hangi tarafın yaşandığı görünür. Yaşanmamış taraf işaretlenmez (2. belge §8). | Dolaylı: oyuncu ortak bölümü başka kararlarla yaşamayı kendisi seçebilir (1 karar: %15 yeni; 3 karar: %43 yeni) | Tam | Artar | Tam | Düşük (M3'ün parçası) | Tamamlama baskısı; yaşanmamış taraf işaretlenmediği için düşük (R9) | **Öneriliyor** |
| **S4** | **Önceki seçimin izi:** Ortak bölümdeki kartta, aynı koldaki önceki hayatta seçilen taraf hafifçe belirir. Oyuncu yine kendisi seçer. | Karar yükü azalır | Tam | Zayıflayabilir: karar otomatikleşebilir (R31) | Tam | Düşük; yeni bir arayüz işareti | Kararı yönlendirmesi | **Koşullu:** yalnızca oyun testi yorgunluk gösterirse |
| **S5** | **Ortak bölümü taşı:** İkinci hayatta A6'dan sonra A15'e atla; ortak bölümün kararları önceki hayattan kopyalanır. | En düşük | **Kısaltır:** sahneler oyuncunun bu yaşanışında görülmez | Zayıflar: kararlar bu yaşanışta verilmemiş olur | Bozulur: karar günlüğü yaşanmamış kararlar içerir (6. belge §3.4) | Orta | A11'in A·ARABA'daki yankısı (A16~2) bu yaşanışta yaşanmamış bir çağrıya dayanır | **Reddedildi** (sahne kısaltma yasağı) |
| **S6** | "Buradan" noktası olarak ortak bölümün sonu (A15) | — | — | — | — | — | `a_taxi` A2'de belirlenir; A15'ten öbür hayata geçilemez | **Uygulanamaz** |
| **S7** | Ortak bölüme iki hayatı ayıran satırlar ya da bakış açısı eklemek | Yük aynı, içerik farklı | Metin değişir | — | — | Yeni metin | Yapay genişletme (13. belge §4) | **Reddedildi** |
| **S8** | Ortak bölümde hayata göre farklı ses ya da ortam | — | Ses değişir | — | — | Yeni ses | Yapay ayrıştırma; ses kuralları | **Reddedildi** |

### 2.4 Önerim [ÖNERİ · K-37]
- **(a) S1 + S2 + S3:**
  - Ortak bölüm tamamen yaşanır, ama ikinci kez yaşandığında hızlı akar.
  - Ağaç bu bölümün iki hayatta ortak olduğunu ve hangi kararların verildiğini gösterir.
  - Yeni metin, yeni sahne ya da kısaltma yok. Üçü de Faz 2'de zaten planlı yapıların parçası (V-31).
- **S4** yalnızca Faz 2 oyun testinde ortak bölüm için yorgunluk görülürse açılır.
- **S5, S7 ve S8 reddedildi.**

### 2.5 Oyun testi ölçütleri (Faz 2)
- İkinci A hayatında ortak bölümün süresi (S1 ile ve S1 olmadan).
- Oyuncu ortak bölümde bir kararı değiştiriyor mu? Kendiliğinden, yönlendirme olmadan.
- "Neden yine bu?" ya da "Bunu atlayabilir miyim?" tepkisi.
- A·ARABA'yı ikinci yaşayan oyuncunun A16~2'deki "bankadan arayan kadın" satırını fark edip etmediği. Fark edilmesi beklenmez; ölçülür.

---

## 3. B13'ün doğrulanması: ayrı hayat mı, farklı bir rol mü?

### 3.1 B13'ün üç yolu [KAYNAK · ÖLÇÜM]

| Yol | O gece | Sonraki haftalar (B15–B18, F2) |
| --- | --- | --- |
| **Sol: "Fotoğrafı çek, sus"** | B13b: Mert lobinin fotoğrafını çeker. Otobüs geçer; kız başını kaldırmaz. "Fotoğrafı Kaan'a göndermez. Telefonunda kalır." B14b~2–3: Derya gece üçte son sayfayı okur, numarayı yaka kartının arkasına koyar. | Ortak |
| **Sağ, sonra Derya yanında durur** | B14: Derya kitabı ve zarfı alıp çıkar. B14b~1: 74 gelir. "Hayırlı nöbetler kızım." Sonra son sayfa, numara. | Ortak |
| **Sağ, sonra "Baba."** | B14a–a~2: "Masadaki kız... sendin." Dekontlar: "Yüz altmış iki." "Annen saklamış." "Otele dönerler." Mert 214'ün anahtarını uzatır. | Ortak; yalnızca B18~2'de "Pazar günleri Sinop'tan bir telefon geliyor." |

**Bayrak okumaları [ÖLÇÜM]:**
- `b_told` yalnızca B14b ve B14b~1'de okunuyor; B15'ten itibaren hiçbir yerde okunmuyor.
- `d_b_named` yalnızca B18~2'de okunuyor.
- F2 ve F4 ikisini de okumuyor.

**Kaynak:**
- Fotoğraf (B13b) ve anahtar (B14a~2) bir daha anılmıyor.
- B17'deki oyun malzemesi ("masada çeviri yapan bir resepsiyonist, koltukta yaşlı bir adam, bir çocuk kitabı") iki dalda aynı. Kaan'ın "Nereden buldun?" sorusunun cevabı verilmiyor.

### 3.2 Altı test

| Test | Hüküm | Gerekçe |
| --- | --- | --- |
| **T1 · Yer/rutin** | ✗ | Selim her durumda cumartesi Sinop'a gider (Zaman Çizelgesi B H3 cumartesi). Mert'in haftaları evde, ekranda (B15–B17). Derya'nın masası değişmez (B18). Tek yeni rutin pazar telefonu; o da B13'ün değil, Derya'nın B14 kararının sonucu ve tek satır. |
| **T2 · İnsanlar** | ◐ | O gece güçlü: Derya ile Selim durakta yüz yüze; Mert ile Derya bir cümle; Mert ile Selim bir anahtar. Sonraki haftalarda yeni bir karşılaşma yok: B15–B18'de aynı insanlar, aynı sahneler. |
| **T3 · Sorun** | ◐ | **Derya için:** O gece, babasına adını söyleyip söylememek (B14) ya da yalnızca bir numara. Sonraki haftalarda Derya'nın sorunu (kadro, banka, çeviri) iki dalda aynı. **Mert için:** Kaynakta değişmiyor. "Tanık mı, aracı mı?" sorusu Revizyon 8'deki bir yorumdu; B15–B17'de buna değen bir satır yok. |
| **T4 · Sonraki kararlar** | ◐ | Sağ, Derya'nın B14 kartını açıyor. Başka birine geçen bir karar, A2'nin yaptığı gibi. Ama B16, B17 ve B18 iki dalda aynı kartlar, aynı seçenekler. |
| **T5 · Zaman** | ✔ | H3'ten H6'ya üç hafta. |
| **T6 · Tohum** | ◐ | O gece için tam (B13b, B14, B14a~2). Sonraki haftalar için yalnızca B18~2'deki tek satır. Mert'in haftalarında fotoğrafın ya da anahtarın tohumu yok. |

### 3.3 Hüküm
- **Kural (§1.2) ile:**
  - T1 ✗. T3 ◐, haftalar boyunca değil yalnızca o gece için. Bu yüzden 3. koşul sağlanmıyor.
  - T6 ◐: devam için tohum yok. Bu yüzden 2. koşul da sağlanmıyor.
- **B13 ayrı bir hayat üretmiyor. Ürettiği iki şey:**
  1. **Mert için farklı rol:** Tek gece tanık ya da aracı. Sonraki haftaları değişmiyor.
  2. **Derya için kapı:** B14'ü açıyor. B14'ün "Baba." tarafı **farklı son (yıllar)** üretiyor: pazar telefonları.
- 5. belge (oyun içinde oyun) zaten bu sonuca yakın: "B13 · Yanlış Kapı yapılır. İki taraf da yapar, ama başka malzemeyle" (5. belge, kapıların yapılma tablosu). İç katmanda da iki taraf aynı sonuca, başka malzemeyle varıyor.

### 3.4 Zorla büyütülürse ne gerekirdi, neden yapmıyoruz?
B13'ü ayrı bir hayat yapmak için şunlardan en az biri gerekirdi:

| Gerekecek değişiklik | Neden yapay |
| --- | --- |
| Mert'in B15–B17'sine fotoğrafın ya da anahtarın izini koymak (ör. Kaan'ın "Nereden buldun?" sorusuna iki ayrı cevap) | Kaynakta tohumu yok. Hayat değişmeden ağaçta yeni bir hayat açmak olur. Senin ilkenin tersi. |
| Selim'in kalması ya da gidişinin ertelenmesi | Bible §3.8 ve Zaman Çizelgesi ile çelişir (13. belge §4). |
| Derya ile Mert'in yakınlaşması | Bible: romantik bağ yok. Derya oyundan habersiz kalır. |
| Derya'nın haftalarına pazar telefonlarından yeni sahneler | Nedeni B14'ün; B13'ü büyütmez. Ayrıca bu, Derya'nın ağacının işi (Faz 4'teki A9 ile aynı aile). |

**Önerim (K-38):**
- **(a)** B13 büyütülmez.
- Ağaçta bir karar noktası olarak kalır (M3), sonu K-31 eksenleriyle işaretlenir.
- Revizyon 8'deki "B·TANIK / B·ARACI" geri çekilir.
- Faz 4 listesinde B13 için "doğrulandı: farklı rol" notu kalır.

### 3.5 Bunun B için anlamı [YORUM]
- B tek hayat olarak kalır. B'nin ayrışması kök çatalında (Ç3), kazanın kendisinde.
- B'nin içindeki kararlar, B'nin kimliğini değiştirmeden farklı sonlar ve roller üretiyor: B16 kimlik, B17 kimlik, B18 yıllar, B13 rol.
- Bu bir eksik değil. B, Mert'in "ilk defa bir şeyi bitirdiği" hayat (Bible §4). Onu bölmek için kaynak bir neden vermiyor.

---

## 4. Sıradaki aday: C7 mi, C13 mü? [ÖNERİ · doğrulama ayrı onayla]
K-34'e göre sırada C7 ya da C13'ten biri var. V-30'daki gibi, büyütmeden önce aynı yöntemle doğrulanmalı. Bu revizyonda doğrulama yapılmadı. Yalnızca seçimi kolaylaştırmak için kısa bir ön bakış:

| | C13 (`c_went`) | C7 (`d_c_opened`) |
| --- | --- | --- |
| T1 için kaynak tohumu | Var: Mert'in kalan haftalarının yeri. "Eskişehir. Annesinin mutfağı." [F3]; C13a | Zayıf: ameliyat üç hafta önce biliniyor, ama Mert'in gündelik düzeni değişmiyor; yalnızca C12'de bir satır |
| Kaynak sınırı | C13b açığı (R25); A14'e karşı kopya denetimi | Derya–Mert karşılaşmaz; Nevin aktarılır |
| İlk izlenim [YORUM] | Ayrı hayat olma ihtimali daha yüksek | Farklı ilişki olarak kalma ihtimali yüksek |

**Önerim (K-39):** Önce C13 doğrulansın. Doğrulama C13b kararını da içerir; C13b açığı senin kararınla açık kaldığı için, doğrulama raporunda açığın büyümeyle ilişkisi ayrıca sorulur.

---

## 5. Riskler (yeni ve güncellenen)

| # | Risk | Önlem |
| --- | --- | --- |
| **R24** (güncellendi) | Kopya: C·ESKİŞEHİR'in A13'ün Eskişehir dalına ve E·YOL'a benzemesi | Eşik yok. Kopya denetimi (§1.2) olaylar, ilişkiler ve sorunlarla, yazılı gerekçeyle. |
| **R28** (güncellendi) | Ortak bölüm yorgunluğu | S1 + S2 + S3 (§2.4). S4 oyun testine bağlı. Sahne silinmez, kısaltılmaz, atlanmaz. |
| **R30** (yeni) | Hatırlanan ekranın "atlanabilir içerik" duygusu vermesi ya da yeni bir ekranın hızlı akışta kaçırılması | Yalnızca birebir aynı ekranlar hızlanır. Metni değişen ekran normal hızda akar (6. belge §7). Kartlar hızlanmaz. Ayardan kapatılabilir. |
| **R31** (yeni) | Önceki seçimin izinin (S4) kararı otomatikleştirmesi | Varsayılan kapalı; yalnızca oyun testi gerekirse. İz bir öneri gibi değil, bir hatıra gibi görünmeli (biçim Faz 2'de). |
| **R32** (yeni) | Büyüme adaylarının "aday" olduğu için büyütülmesi (listeye girmek, büyümenin sözü gibi okunabilir) | Her aday büyümeden önce §1.2 ile doğrulanır. B13 doğrulamada kaldı; liste bunu kaydeder. |

---

## 6. Onay bekleyen kararlar

| # | Karar | Önerim | Seçenekler |
| --- | --- | --- | --- |
| **K-36** | Altı testin hüküm kuralı ve "farklı rol" alt türü | **(a)** §1.2: T5 ✔; devam için T6 ✔; T1 ya da T3'ten biri haftalar boyunca ✔; T2 ya da T4'ten biri ✔. Sağlanmazsa aynı hayatın alt türlerinden biri, "farklı rol" dahil. | (b) Kural yok; her aday yalnızca gerekçeli tabloyla senin kararına gelir. |
| **K-37** | Ortak bölümün tekrar deneyimi | **(a)** S1 (hatırlanan ekran) + S2 (ortak bölüm işareti) + S3 (ağaçta ortak bölümün karar noktaları). S4 yalnızca oyun testi gerekirse. S5, S7, S8 reddedildi. | (b) Yalnızca S1. (c) S1 + S2 + S3 + S4 baştan. |
| **K-38** | B13'ün durumu | **(a)** Büyütülmez. Farklı rol ve Derya için B14'ün kapısı olarak ağaçta kalır. B·TANIK / B·ARACI geri çekilir. | (b) Beklemede kalsın. |
| **K-39** | Sıradaki doğrulama | **(a)** Önce C13 doğrulansın, C13b sorusuyla birlikte. | (b) Önce C7. |

K-12 (hatırlanan ekran) hâlâ onay bekliyor. K-37 (a), K-12'nin (a) seçeneğiyle onaylanmasına dayanır.

**Bu belgede yapılmayanlar:** Kod, JSON, oyun verisi, kayıt sistemi, sahne metni, görsel ve ses değişmedi. C7 ve C13 doğrulanmadı. C13b açığı açık.
