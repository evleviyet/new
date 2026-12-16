# 11 · Revizyon 6: B ile C'nin Karşılaştırması, Yol Ölçümü, Nevin ve Kapalı An

*Revizyon 6. Kararlar (Revizyon 7): K-26 yalnızca Liste (V-20); K-27 kapalı an modu (V-21); K-09 (V-22); K-28 ilkesi onaylandı, "iki ekran" zorunluluğu kalktı, gecikmeli sonuç kabul (V-23). 38 yönün sınıflaması: 12. belge.*

**Senin kararların (Revizyon 5'e):**
- K-01: onay.
- K-24: (c) onay.
- K-26: Liste ve Zarf yönü kısmen onaylandı. Faz 1'den önce B ile C'nin birbirinde mümkün olmayan sonuçları ve karakter değişimleri gösterilecek.
- K-27: koşullu onay. Kapalı an hata ya da çözülmesi gereken bir bulmaca gibi algılanmamalı.

**Bu belgenin ölçütü, senin cümlen:** *Bu oyunun başarısı binlerce yol sayısına ulaşmak değil. Oyuncunun bir karar verdiğinde gerçekten başka bir hayatın içine girdiğini hissetmesi.* Aşağıdaki her bölüm bu ölçütle okunmalı.

Kod, oyun verisi, sahne metni, görsel ve ses değişmedi. Ölçümler yalnızca okuma yapan bir betikle, `bos_vardiya.json` üzerinde yapıldı.

**İşaretler:**
- [KAYNAK] Rev 02.2 metni, kod, Story Bible ve yan belgeler.
- [ÖLÇÜM] Veri üzerinde sayım.
- [YORUM] Kaynaktan çıkarım.
- [ÖNERİ] Onay bekleyen tasarım.

---

## 0. Kısa sonuç
1. **B ile C, Derya için bugün de birbirini dışlayan iki hayat.** Birinde Mert'le, ötekinde Mert'in annesiyle tanışıyor. Babasına birinde Mert'in itişiyle gidiyor, ötekinde kendi sesiyle. B'nin sonu iş kimliği, C'nin sonu ev ve ses. Bunlar kaynakta zaten var (§1).
2. **Ama Derya'nın kararlarının etkisi B'de en zayıf.** B'de iki kararı var; ilkinin sonraki hayattaki izi tek bir satır. C'de üç kararı var; ilki dört sonraki ekranı ve Mert'in ailesini değiştiriyor [ÖLÇÜM, §2].
3. **Bu yüzden önerim değişti [ÖNERİ]:**
   - **Liste** kalsın: B'nin eksiğini kapatır.
   - **Zarf** geri çekilsin. C'de "annesine her şeyi anlatır" halkası kaynakta zaten var (`d_c_opened`, C16). Zarf bu halkayı Derya'nın kendi açılmasından alıp dışarıdan gelen bir mektuba devrederdi.
4. **Yol ölçümü [ÖLÇÜM, §4]:** Bugünkü 2.752 yoldan:
   - 2.016'sı ekranda ayırt edilebiliyor;
   - 392'si farklı bir olay ya da sonuç üretiyor;
   - 38'i hayatın yönünü değiştiriyor.

   Kalanlar yankı satırları. Revizyon 5'in 4.160'ı, farklı olayı 616'ya çıkarıyor, hayatın yönünü hiç değiştirmiyor (38). Önerdiğim düzeltmeyle 3.136 yol, 488 farklı olay, 38 yön.
5. **Nevin ve 22:00 [§5]:** Kaynak, Nevin'in bunu bilmediğini desteklemiyor. Zaman Çizelgesi o geceyi bilenler arasında Nevin'i sayıyor. Revizyon 5'teki "Nevin ilk kez öğrenebilir" yorumu geri çekildi. Yeni gerçek üretilmedi.
6. **Kapalı an uygulanabilir [§6].** Bugünkü etkileşimin yaklaşık her parçası kullanılır. Yeni metin, görsel ya da ses gerekmez. Ama kodu okurken, olduğu gibi kullanılırsa anı bulmaca gibi gösterecek iki davranış buldum:
   - **Kapının ardından ayak sesi:** Beş saniye beklenince ayak sesi ve kapının altından geçen bir gölge gelir. Biri var, ulaşılabilir demektir.
   - **Geri çekilen kamera:** "Vazgeç"ten sonra kamera koridorun ortasına çekilir; koridorun tamamını açar.

   İkisi de kapalı modda kapatılmalı. Toplam dokuz davranış sapması; hepsi mevcut fonksiyonların koşullu dalları.

---

## 1. B ile C: birbirinde mümkün olmayan sonuçlar

### 1.1 Yalnızca B'de olanlar [KAYNAK]
| # | Olay | Kaynak | C'de neden olamaz? |
| --- | --- | --- | --- |
| B-1 | Mert ile Derya tanışır; Mert dört yıl uyukladığı masada başka birini görür. | B10 | C'de Mert otele girmez; önünden geçer (C13b). |
| B-2 | Selim ile Mert yüz yüze: "Görmedim, ama çarptım. İkisi de doğru." / "Sarıda geçiyordum." | B11 | C'de Selim ile Mert hiç karşılaşmaz. |
| B-3 | Derya babasına Mert'in sözüyle gider: "Durakta. Daha gitmedi." | B13–B14 | C'de Mert orada yok. |
| B-4 | 162 dekont babasına verilir: "Yüz altmış iki. Hiçbiri eksik değil." / "Annen saklamış." Dekontların hikâyesi baba ile kız arasında konuşulur. | B14a | C'de dekontlar Derya'da kalır; Gülten'e anlatılır (C7a). |
| B-5 | Mert, dört yıldır kimseye vermediği 214'ün anahtarını uzatır. | B14a | C'de Mert otelde değil. |
| B-6 | Adı söylenmeden: "Hayırlı nöbetler kızım." | B14b~1 | — |
| B-7 | Derya, Mert'in oyununa girer. Deniz, Sadık, bir tilki: Derya bunu hiç öğrenmez. | B17b; Zaman Çizelgesi §5 | C'de oyun yok. |
| B-8 | Derya'nın kadro kararı Mert'in işini alır ("Yerine birini aldım. Kızma.") ya da geri verir ("Pazartesi başlıyorsun"). | B18, F2 | C'de kadronun bedeli Mert'e değil, Mert'in annesine bağlanır (C16b). |
| B-9 | Nevin gece işini ancak kadroyla (`d_b_stayed`) öğrenir: "Hangi otel?" Yoksa hiç öğrenmez. | B18a | C'de Nevin her şeyi birinci haftada öğrenir. |
| B-10 | 214'te "D 4. D 5." Derya kalemi çıkarır, **çizmez**. | B18b | C'de kendi boyunu çizer. |
| B-11 | Gülten hiç gelmez. Nuri'nin numarası çekmecede kalır. | B4, F2 | — |

### 1.2 Yalnızca C'de olanlar [KAYNAK]
| # | Olay | Kaynak | B'de neden olamaz? |
| --- | --- | --- | --- |
| C-1 | Derya ile Gülten, gece üçte. Gülten'in sırrı: "Oğlumu ikiye kadar aramadım." | C7a | B'de Gülten gelmez. |
| C-2 | Derya'nın "Söyleyin. Bir kere." demesi → Gülten ameliyatı Mert'e ilk sabah söyler. Derya, Mert'le hiç tanışmadan onun ailesini değiştirir. | C7a~2, C8, C12 | — |
| C-3 | Peçete ve söz: "Mert'e beni gördüğünü söyleme." Derya bir yabancının sırrını taşır. | C7c | — |
| C-4 | Derya annesine her şeyi anlatır: "Annesi ağlamış, kızmış, sonra çay koymuştu." | C16; Zaman Çizelgesi H1 pazar (`d_c_opened`) | B'de Nevin sona kadar kapalı. |
| C-5 | "Gelen benim." Açık çay: yirmi bir yıllık yanlış bir hatıra düzelir. | C15a~2 | B'de adını Mert'in itişiyle ve durakta söyler. |
| C-6 | 214: "*D 27.*" Kendi boyunu kendisi çizer. | C15a2~2 | B'de çizmez. |
| C-7 | Nuri'nin itirafı: "O gece annene 'Gelmeyecek' diyen bendim. Bir saat sonra geldi." | C16 | Zaman Çizelgesi §5: Derya bunu A'da ve B'de hiç öğrenmez. |
| C-8 | Kadro kararı Mert'in annesi için: "Mert dönsün. Annesi... iyi bir kadın." | C16b | B'de kadronun bedeli Mert'in kendisi. |
| C-9 | Camın altında iki kâğıt: 0368 ve *Gülten Aydın, Eskişehir.* | C16a | — |
| C-10 | 214'ün ışığı: Sinop'tan bir misafir, bir geceliğine. | F4 | — |

### 1.3 Karakter değişimleri: kim kime dönüşür?
| Karakter | B · EKRAN | C · EV |
| --- | --- | --- |
| **Derya** | **Bir çalışan olarak sınanır.** Gizli bir ikinci işten görünür bir işe; kim olarak çalışacağına kendi karar verir. Babasına bir yabancının itişiyle gider; ilişki uzaktan kalır (pazar telefonları). | **Bir kız olarak sınanır.** Gizlemekten konuşmaya: önce bir yabancıya, sonra annesine, sonra babasına kendi sesiyle. Kendi boyunu kendisi çizer. |
| **Mert** | Yapan biri: oyun, Kaan, lobi malzemesi. Başkasının hikâyesini kullanıp kullanmayacağına karar verir. | Bekleyen biri: anne, mutfak, 04:10. Kendi gecesini anlatıp anlatmayacağına karar verir. |
| **Gülten** | Uzakta kalan. "Gitmeyecek. Sesi iyi." Her şeyi Nuri'den öğrenir; Mert bunu hiç öğrenmez. | Gelen. Bir yabancı kıza kendi sırrını söyler, sonra oğluna. |
| **Selim** | Mert'e özür; kızına durakta. Ya adıyla ya "Hayırlı nöbetler kızım"la gider. | Kızının sesini tanır; bir gece 214'te kalır. |
| **Nuri** | İşveren: "Sen titizsin." | Tanık ve itiraf eden. |
| **Kaan** | Dördüncü hafta gelir; aynı masada çalışır; borcun yarısını taşır; Berlin'i yüz yüze söyler. | Kazadan sonra gelir, Mert'i eve getirir; sonra uzaktan: üç mesaj, Bora'yla başvuru ve "üç satır". |
| **Nevin** | Kızının gece işini sonda, tek bir soruyla öğrenir. | Kızının her şeyini birinci haftada öğrenir. |

[YORUM] Aynı insanlar, aynı altı hafta. Ama B'de Derya'nın dünyası iş, C'de ev. İki hayatta da başkasıyla kurduğu ilişki, öbür hayatta hiç kurulmayan bir ilişki.

---

## 2. Derya'nın kararları sonraki olayları nasıl değiştiriyor?

### 2.1 Ölçüm: her kararın erişimi [ÖLÇÜM `bos_vardiya.json`]
"Sonraki ekran", kararla belirlenen bayrağı okuyan, kararın kendi tepki ekranlarından sonra gelen ekrandır.

| Hayat | Karar | Anlık fark (ekran: sol / sağ) | Sonraki ekranlar | Kimin hayatı değişir? |
| --- | --- | --- | --- | --- |
| A | A9 · Banu'ya git (`d_a_told`) | 1 / 2 | A11, A18, F4 | Derya (yapılandırma), Banu |
| A | A11 · Yapılandırmayı söyle (`d_a_helped`) | 2 / 1 | A13, A13a, A16, A17a | **Mert** (borç, bilet parası) |
| A | A19 · durak, arama ya da soru | 1–2 / 2 | F1, F4 | Selim |
| **B** | **B14 · "Baba."** (`d_b_named`) | 2–3 / 2 | **yalnızca B18'de bir satır** | Selim (pazar telefonları) |
| **B** | B18 · kadro (`d_b_stayed`) | 2 / 2 | F2, F4 | **Mert** (işi) |
| C | **C7 · Anlat** (`d_c_opened`) | 1 / 2 | **C8, C12, C15, C16** | **Mert ve Gülten** (ameliyat), Nevin |
| C | C15 · "Gelen benim." (`d_c_named`) | 3 / 5 | F4 (C13b'deki satır bugün okunamıyor: C13b açığı) | Selim |
| C | C16 · kadro (`d_c_stayed`) | 1 / 1 | F3 | Mert, Gülten ("İyi kız.") |

**Bulgu:**
- **C'de Derya'nın ilk kararı hayatın en geniş halkası.** C'nin yönünü değiştiren tek karar C7, ve o bir Derya kararı (§4.3).
- **B'de Derya'nın ilk kararı, sahnede iki ayrı an yaratıp sonra hemen kayboluyor:** durakta buluşma ya da gece üçte son sayfa. Sonraki hayatta tek bir satır kalıyor: "Pazar günleri Sinop'tan bir telefon geliyor."
- **B'deki yön kararları Mert'in:** B13 ve K3.

### 2.2 Liste ve Zarf bu tabloya ne katar?
| | Liste (B) | Zarf (C) |
| --- | --- | --- |
| Hangi boşluğu doldurur? | B'de Derya'nın kendi hayatındaki ikinci kararı, B14 ile B18 arasında. Banka, Banu, gizli iş. **B'de yok.** | C'de Derya'nın annesiyle yüzleşmesi. **C'de zaten var:** C7 → (birinci hafta pazar) annesine anlatır → C16 satırı [KAYNAK] |
| Mevcut bir halkayı değiştirir mi? | Hayır. | **Evet.** C16'daki satırın koşulu `d_c_opened`'dan `d_c_home`'a geçer. C7'nin erişimi dörtten üçe düşer. 04 Z6 değişir. |
| Yeni bir dış olay | Maaş listesi (Bible: maaşlar Derya'nın şubesinden geçer) | İhtarname; Nevin zarfı açar: yeni bir Nevin eylemi |
| Duygusal kaynağı | Derya'nın kendi korkusu: işi | Dışarıdan gelen bir mektup. [YORUM] Kaynaktaki hâli daha güçlü: bir annenin itirafı, başka bir kızın itirafına yol açar ("Sen de, kızım"). |

### 2.3 Önerim: Liste kalsın, Zarf geri çekilsin [ÖNERİ · K-26]
- **(a, önerim) Yalnızca Liste**, şu şartla: Liste'nin sonucu iki yerde okunur, B18'in kurulumunda ve F4'te ("Ekran"). Böylece bir satırlık yankı değil, Derya'nın altıncı haftasında bir gerçek olur: banka biliyor ya da yalan sürüyor.
  - C değişmez. C16'nın koşulu `d_c_opened` olarak kalır; 04 Z6 değişmez; Nevin'e yeni bir eylem eklenmez.
  - C'de "elden çalışma" yalnızca arka plan bilgisi kalır: C3c'de kaynakta zaten var ("Borcunu söyledi; Nuri Bey yine de aldı. Bankaya söylemedi.").
- **(b) Liste ve Zarf** (Revizyon 5). C'nin mevcut, daha güçlü halkasını zayıflatır; yolu ikiye katlar, yönü değiştirmez.
- **(c) Kartsız: B14'ün izini büyütmek.** "Baba." kararının sonucu F4'e de taşınır (bir koşullu satır). Liste'den ucuz, ama B'ye yeni bir olay katmaz.

[YORUM] (a) ile (c) birlikte de düşünülebilir. B'nin Derya'sı iki yeni sonuç kazanır, C'ye dokunulmaz.

---

## 3. Her hayatın kendine özgü ilişkileri ve geri dönüşü olmayan sonuçları

### 3.1 Yalnızca o hayatta kurulan ilişkiler [KAYNAK]
| Hayat | İlişki | Nasıl kurulur? | Öbür hayatlarda |
| --- | --- | --- | --- |
| **A** | Derya → Mert (sesle): tahsilat hattında "yapılandırma diye bir şey var" | A11 | B'de yüz yüze, C'de hiç |
| **A** | Derya ↔ Banu: iyilik | A9a | B'de (Liste ile, öneri) kural |
| **A** | Mert ↔ Gülten: narkozda gerçek | A14 | C'de mutfakta, uyanıkken (C11) |
| **B** | Mert ↔ Derya: aynı masa | B10–B14 | Yok |
| **B** | Mert ↔ Selim: özür ve "o da doğru" | B11 | Yok |
| **B** | Mert ↔ Kaan: aynı masada, aynı borç | B15–B16 | Uzaktan |
| **C** | Derya ↔ Gülten: iki kadın, gece üçte | C7 | Yok |
| **C** | Mert ↔ Gülten: 04:10'da aynı masada | C10c | B'de yok; A'da hastanede |
| **C** | Derya ↔ Nuri: tanık ve itiraf | C16 | Yalnızca işveren |

### 3.2 Geri dönüşü olmayan sonuçlar (o hayatın içinde) [KAYNAK]
"Geri dönüşü olmayan", o yaşanışta sonradan düzeltilemeyen demektir. Ağaçta o hayat yeniden yaşanabilir (V-1), ama yaşanan silinmez; arşivde durur.

| Hayat | Sonuç | Neden geri alınamaz? |
| --- | --- | --- |
| A | Araba bir hafta sonra satılır (`a_taxi`) | Anahtar Mert'te; Selim almaya gelmez (A3a). |
| A | Mert annesine "Üç saat ötedeydim" der ya da "İstanbul'daydım" demeyi sürdürür | Annesi "hatırlamaz, ya da hatırlamadığını söyler" (A14a). |
| B | Mert annesine "Merdivenden düştüm" der | Annesi gerçeği Nuri'den bilir; Mert bunu hiç öğrenmez (Zaman Çizelgesi §5). |
| B | Dekontlar Selim'in elinde | B14a |
| B | Lobi oyuna girer (Deniz, Sadık) ya da çıkarılır | F2: ikinci bölüm yükleniyor. |
| B | Derya bankadan ayrılırsa Mert'in masası gider | F2: "Yerine birini aldım." |
| C | Selim'in arabası satıldı | C2b |
| C | Gülten oğlunun masasını gördü | C5–C6 |
| C | Mert babasının gecesini anlatır ya da annesinin bildiğini hiç öğrenmez | C11b: "Mert annesinin bildiğini hiçbir zaman öğrenmeyecek." |
| C | 214'te D 27 | C15a2~2 |
| C | Derya, Nuri'nin "Gelmeyecek"ini bilir | C16 |

---

## 4. Yol ölçümü: kaçı gerçekten farklı?

### 4.1 Yöntem [ÖLÇÜM]
Bütün yollar oyunun koşul kurallarıyla (`story_logic.py`) gezildi. Her yolda görülen ekranlar ve metinleri kaydedildi. Dört düzey sayıldı:

| Düzey | Tanım |
| --- | --- |
| **Yol** | Kararların her bileşimi |
| **Ekranda ayırt edilebilir** | Oyuncunun gördüğü metnin tamamı farklı (seçenek etiketleri hariç). Aynı metni gösteren iki yol, oyuncu için aynı yoldur. |
| **Farklı olay ya da sonuç** | En az bir kararın iki tarafı farklı bir olay (biri bir yere gider, biriyle karşılaşır, bir şey öğrenir ya da verir) ya da finalde farklı bir hayat gerçeği üretir. Yalnızca bir yankı satırını değiştiren kararlar sayılmaz: P3 (annenin aramasını açmak), P7 (çay), C3 ("otogarın orada"), A'da K3. |
| **Hayatın yönünü değiştiren** | Sonraki sahnelerin ya da kararların sırasını değiştirir (A2, A13, A17, A19-N, B13) ya da sonraki en az üç ekranı değiştirir (A9, A11, C7, B'de K3). |

- "Farklı olay" sınıflaması kart kart bir yargıdır; listesi yukarıda açık. İtiraz ettiğin kart olursa sayılar yeniden hesaplanır.
- Bilinen açık: C13b'deki ⟨`d_c_named`⟩ satırı, bayrak C15'te konduğu için bugün hiçbir yolda görünmüyor (C13b açığı, senin kararınla açık).

### 4.2 Sonuç [ÖLÇÜM]
| Kol | Yol | Ekranda ayırt edilebilir | Farklı olay ya da sonuç | Hayatın yönünü değiştiren |
| --- | --- | --- | --- | --- |
| A | 1.344 | 1.344 | 168 | 32 |
| B | 384 | 288 | 96 | 4 |
| C | 1.024 | 384 | 128 | 2 |
| **Bugün** | **2.752** | **2.016** | **392** | **38** |
| Revizyon 5 (Liste + Zarf) | 4.160 | 2.688 | 616 | 38 |
| **Önerim (yalnızca Liste)** | **3.136** | **2.304** | **488** | **38** |

**Okuma:**
- **736 yol (%27) oyuncuya hiç görünmüyor.** Gövdedeki bir karar o hayatta hiç yankılanmıyor. Örnekler: C'de P7 (çay) hiç okunmuyor; B'de P3 yalnızca B6'nın bir tarafında okunuyor.
- **2.360 yol (%86), başka bir yoldan yalnızca yankı satırlarıyla ayrılıyor ya da hiç ayrılmıyor.** Ağırlıklı olarak P3 ve P7: gövdenin iki küçük kararı her hayatı dörde bölüyor.
- **Gerçekten farklı olay ya da sonuç: 392 (%14).**
- **Hayatın yönü: 38.**
  - A'da 32 (taksi, kitap, ameliyat ve Derya'nın üç kararı: A9, A11, A19-N).
  - B'de 4 (Mert'in "Durakta"sı ve K3).
  - C'de 2 (yalnızca Derya'nın "Anlat"ı).
- **Revizyon 5'in 1.408 yeni yolu hayatın yönünü hiç değiştirmiyor.** Liste ve Zarf farklı olay üretiyor, ama yön üretmiyor. Önerim, Revizyon 5'ten 1.024 yol daha az, 128 farklı olay daha az; yön aynı. Çıkan, C'de zaten var olan bir halkanın tekrarıdır.
- **K-01 hiçbir sayıyı değiştirmiyor** (Ç2, K3 ile birlikte kökü belirliyor; ayrı bir yol çarpanı değil). Değiştirdiği şey ölçülemeyen ama asıl istenen: kazanın oyuncunun iki kararından doğması.

### 4.3 Bunun tasarıma etkisi [ÖNERİ]
1. **Ağaç yol sayısını göstermez, yönü gösterir.** Kavşak ekranında hiçbir sayı yazmaz.
   - Kalın dallar 38 yön ayrımını çizer.
   - "Farklı olay" kararları ince dal olarak çizilir.
   - Yankı kararları (P3, P7, C3; A'da K3) dal olarak çizilmez; yalnızca yaşanışın üstünde bir iz olarak görünür.
2. **K-09 (ağacın kalınlıkları) ölçümle yeniden önerilecek.**
   - Bugünkü önerideki dallar: A2, A13, B16, B17, C11, C13.
   - Ölçüme göre hayatın yönünü değiştirenler: A2, A9, A11, A13, A17, A19-N, B13, C7.
   - B16, B17, C11 ve C13 büyük sonuçlar üretir ama yönü değiştirmez.
   - Karar senin: ağaçta kalınlık "sonucun ağırlığı" mı olsun, "yönün değişmesi" mi? Önerim: yön kalın, sonuç orta, yankı iz.
3. **Yeni karar kuralı (Faz 1'den itibaren):** Eklenen her karar şu iki ölçütü geçmeli; geçemeyen karar eklenmez:
   - **İki ekran kuralı:** İki tarafı, en geç iki ekran içinde, oyuncunun görebileceği bir farkla ayrılmalı.
   - **Sonuç kuralı:** En az bir sonraki olayı ya da bir final gerçeğini değiştirmeli.
4. **C'nin yönü az.** Yalnızca C7 (2 yön). Bu bir zayıflık değil: C'nin ağırlığı sonuçlarda (C11, C13, C15, C16). Ama bunu bilmek gerekiyor. C'de "başka bir hayata girme" hissi kararlardan çok, kazadan sonraki ilk seçimden (Ç3: sessizlik) geliyor.

---

## 5. Nevin, Selim'in 22:00'de geldiğini biliyor mu?

### 5.1 Kaynakta ne var? [KAYNAK]
| Kaynak | Söylediği | Nevin'in bilgisi için anlamı |
| --- | --- | --- |
| Bible §3.3 | "21:00'de Nevin, Nuri'ye baktı. Nuri başını salladı: 'Gelmeyecek.' Nevin kızını kucağına alıp gitti. Selim 22:00'de geldi. … Lobi boştu." | Olayı anlatır; Nevin'in sonradan öğrenip öğrenmediğini söylemez. |
| Bible §3.2, Nevin | Taşıdığı parça: "Yaş günü gecesinden sonra Selim'i tümüyle kesmesi; … görüşü 'gözetimli'ye çevirtmesi." Bildiği mi: "Bilir." | "Bilir" Nevin'in kendi parçası için. [YORUM] Gözetimli görüş bir gerekçe ister; Selim'in o gece geç ve içkili geldiğini bildiğine işaret edebilir. Kesin değil. |
| Bible §3.2, Selim | "Altıncı yaş gününe iki saat geç ve içkili gelmesi." | Selim'in geldiği bir gerçek; kimin bildiği yazmıyor. |
| Bible §3.2, Nuri | "Nevin bir saat daha bekleseydi lobide karşılaşacaklardı." | Bir karşı-olgu; Nevin'in bilgisi hakkında değil. |
| **03 Zaman Çizelgesi**, "21 yıl önce, perşembe" satırı | Olay: "21:00'de Nuri: 'Gelmeyecek.' 22:00'de Selim gelir, elinde kitap; lobi boştur." **Kim biliyor: Selim, Nuri, Nevin.** Kim bilmiyor: Derya (yalnızca "gelmedi"yi bilir). | **En doğrudan kaynak: Nevin o geceyi bilenler arasında.** |
| 03 Zaman Çizelgesi §5 "Hiç öğrenilmeyenler" | Nevin için bir satır yok. Derya "Gelmeyecek diyenin Nuri olduğunu" yalnızca C'de öğrenir. | Nevin'in bir şeyi hiç öğrenmediğine dair bir kayıt yok. |
| 04 Nedensellik §5 | "Nevin'in tarafı hiçbir zaman kendi ağzından anlatılmaz. … Oyun karar vermez." | Nevin'in iç dünyası bilerek açık bırakılmış. |

### 5.2 Değerlendirme
- **Kaynak, "Nevin bunu bilmiyor" yorumunu desteklemiyor.** En doğrudan kaynak (Zaman Çizelgesi) o geceyi bilenler arasında Nevin'i sayıyor. Bible bunu açıkça söylemiyor, ama "gözetimli" kararı bu okumayla uyumlu.
- **Kesin olarak söylenebilen tek şey:** Derya o gecenin yalnızca "gelmedi" yarısını bilir. Nuri'nin rolünü yalnızca C'de öğrenir.
- **Karar [ÖNERİ]:**
  - Yeni gerçek üretilmez.
  - Revizyon 5'te (10. belge §3.5) yazdığım "Nevin, Selim'in bir saat sonra geldiğini ilk kez öğrenebilir" yorumu ve "Annesi o bir saati ne yapacak?" sorusu **geri çekildi**.
  - Faz 1 için planlanan "Bible'a soru" da geri çekildi. Kaynak bu konuda yeterince açık ve açık bıraktığı yer (Nevin'in iç dünyası) bilerek açık.
  - Hiçbir tasarım Nevin'in o gece hakkında ne bildiğine dayanmaz. Nuri'nin itirafı, C'de yalnızca Derya'nın öğrendiği bir şeydir.

---

## 6. Kapalı kapı anı: mevcut etkileşim sistemiyle uygulanabilir mi?

### 6.1 Olduğu gibi kullanılanlar [KAYNAK `scripts/corridor.gd`, `door.gd`, `audio_manager.gd`, `data/doors.json`]
| Parça | Bugün ne yapıyor? | Kapalı anda |
| --- | --- | --- |
| `_approach` | Ayak sesi; kamera `view_approach`'a; kapının `sound` metni; "Arala" / "Geri dön" | Aynen. `sound` boş: alt yazı yok, yalnızca düğmeler. |
| `_peek` tween'i | Kol iner (0,25 sn); dil küçük bir sarsıntıyla kurtulur (TRANS_BACK); 0,3 sn bekleme; kapı yumuşakça aralanır (1,4 sn) | Aynen. Kilitli değil, açılıyor: ama ardı boş. |
| Girilemez kapı dalı | `moment` + "Kapı bundan fazla açılmıyor."; yalnızca "Vazgeç" | Aynen; `moment` boş, yalnızca bugünkü not satırı. |
| `_on_primary` | Aralıkta, girilemez kapıda hiçbir şey yapmaz | Aynen: tekrar dokunuş aynı sonucu verir. |
| `door.gd _draw` | `peek_texture` yoksa aralık neredeyse siyah çizilir | Aynen: aralıkta karanlık. Yeni görsel yok. |
| `door.gd light_contrib` | Aralıktan sızan ışık `light_level` ile çarpılır | `light_level` 0: ışık sızmaz. |
| `door_loop` | Kapının ardındaki ses döngüsü | `loop` boş: aralık açılınca sessizlik. |
| `open_door_sound` | Kapılar kanalının alçak geçiren süzgeci açılır | Aynen; açılan süzgeçten bir şey gelmez. |
| `_turn_away` | Kapı kapanır, `door_close`, "Bu ihtimal olduğu yerde kalıyor." | Metin ve ses aynen (kamera hareketi değişir: §6.2). |
| `AudioManager.duck()` | Kanalları kısar ve geri açar | Aralık süresince dış sahnenin ortam sesi kısılır. |

### 6.2 Gereken sapmalar: "kapalı an modu" [ÖNERİ · Faz 3, kod]
| # | Bugünkü davranış | Sorun | Kapalı modda |
| --- | --- | --- | --- |
| S1 | Koridor ayrı bir sahne; hikâyeden yalnızca hayat bitince dönülür | Hikâyenin ortasından girilip aynı yere dönülmeli. | Hikâye konumu kaydedilir; koridor kapalı modda açılır; dönüşte hikâye bir sonraki düğümden sürer (`resume_life` mantığı). |
| S2 | `_peek` her zaman bir aralık sahnesi çizer (`peek_scene`) | Aralıkta bir görüntü olur. | Aralık sahnesi açılmaz; `door.gd`'nin karanlık dalı çalışır. |
| **S3** | **Kapıda beş saniye beklenince kapının altından bir gölge geçer ve ayak sesi duyulur** (`_living_tick`) | **Bulmaca sinyali:** "Ardında biri var, ulaşılabilir." | Kapalı. |
| S4 | Boşta rastgele gölgeler, yaşanmış hayatların uzak sesleri | Ardında bir şey varmış gibi | Kapalı. |
| **S5** | **"Vazgeç"ten sonra kamera koridorun ortasına (`IDLE_POS`) çekilir** | **Koridorun tamamı görünür** (K-24 kuralı: kapalı an yalnızca kapıyı gösterir; R8). | Kamera kapının önünde kalır; alt yazıdan sonra hikâyeye solunur. |
| S6 | Geri tuşu: kapıdan koridora; koridorda **oyundan çıkış** | Kapalı anda oyundan çıkılabilir. | Geri tuşu her durumda hikâyeye döndürür. |
| S7 | `_turn_away` kapı durumunu kaydeder (`mark_turned_away`) | Dış koridorun kayıtlarını kirletir. | Dış koridorun kaydına yazılmaz; ağaca yalnızca "yazılmamış kapı" işareti. |
| S8 | Koridorun girişinde koridor ortam sesi ve bütün kapı döngüleri başlar; yaşanmış hayatlar koridoru ısıtır (`_apply_living`) | Dış sahne kopar; oyuncunun öbür hayatları Mert'in oyununa sızar. | Dış sahnenin ortam sesi sürer, kısılır. Öbür kapılar yapılmamış durumda (K-22). Isınma kapalı. |
| S9 | A20 tek düğüm | Kapalı an metin ile karar arasına girmeli. | A20 iki düğüme bölünür (10. belge §4.2; 6. belge §3.1). Metin aynen. |

- **Bağımlılık:** S2, S4 ve S8'deki "yapılmamış kapı" durumu, açılış koridoru için zaten gerekecek (K-22, Faz 3). Kapalı an ona eklenen bir giriş biçimidir; ayrı bir kapı durumu değil.
- **Yeni metin, görsel ya da ses:** Yok. Bütün sapmalar mevcut fonksiyonların koşullu dalı ya da bir şeyi kapatmaktır.

### 6.3 Bulmaca gibi algılanmaması [ÖNERİ · K-27 şartı]
Revizyon 5 hata gibi okunmamayı ele aldı (10. belge §4). Senin yeni şartın bulmaca: oyuncu "bunu açmanın bir yolu var" diye düşünmemeli.

| Bulmaca sinyali | Mevcut sistemde | Kapalı anda |
| --- | --- | --- |
| Ardında biri olduğu hissi (ses, gölge, adım) | Var (S3, S4) | Kapalı; ardında hiçbir şey duyulmaz. |
| Kilit: kilit sesi, anahtar deliği, takılan kol | Yok. İç koridorda K-18'deki anahtar deliği başka bir kapıda | Hiçbir kilit öğesi yok. Kol iner, dil kurtulur, kapı açılır. Kapı kilitli değil; ardı **yazılmamış**. |
| Tekrar denemede değişen sonuç | Yok | Her dokunuş aynı. Hayat başına bir kez; yeniden yaşamada aynı. |
| İpucu, sayaç, ilerleme ("0/1") | — | Ağaçtaki işaret bir olay işaretidir, kilit simgesi ya da sayaç değil. |
| "Sonra gel" hissi | — | Oyun hiçbir yerde "henüz" demez. A'nın ve C'nin içinde bu kapı hiçbir yaşanışta açılmaz: çözümü o hayatın içinde yoktur. |
| Uzak kapının "çağırması" (`beckon`) | Var | Kapalı. |
| Anlamın kendisi | — | Mevcut satırlar söyler. C: "— Açılmıyor. — Arkasını yazmadım. — Hiç yazmazdın." A: "hâlâ o üç satır… yarım bir sahne". **Sebep oyuncunun becerisi değil, Mert'in hayatı.** |

[YORUM] Bulmacayı bulmaca yapan şey, çözümün aynı alanın içinde olmasıdır. Burada çözüm yok; yalnızca başka bir hayat var. Oyuncu B'yi yaşadığında aynı kapı açılır, çünkü Mert onu orada yazmıştır. Ağaçta iki işaret yan yana durur: A'da "yazılmamış kapı", B'de "Yanlış Kapı yapıldı". Bu bir anahtar değil, iki hayatın farkıdır. Oyuncu bunu oyunun ilk sorusuyla okur: "Ben şimdi kimin hikâyesini oynuyorum?"

### 6.4 Faz 3 oyun testi ölçütleri (10. belge §4.6'ya ek)
| Soru ya da gözlem | Hedef |
| --- | --- |
| "Kapı neden açılmadı?" | "Mert yazmamış", "boş", "henüz yok". "Hata", "bozuk" yok. |
| "Açmanın bir yolu var mı?" | "Bu hayatta yok." "Bir şey bulmam lazım" yok. |
| Aralıktan sonra kapıya tekrar dokunma sayısı | Düşük; aramaya dönüşmüyor. |
| Kapalı andan sonra oyuncu hikâyede geri dönüp bir şey arıyor mu? | Hayır. |

Hedef tutmazsa sırayla şunlara bakılır: S3 ve S4'ün gerçekten kapalı olması, aralığın genişliği, ortam sesinin kısılma süresi.

---

## 7. Onay bekleyen kararlar
| # | Karar | Önerim |
| --- | --- | --- |
| K-26 | Derya'nın B ve C'si | **(a) Yalnızca Liste.** Sonucu B18'de ve F4'te okunur. Zarf geri çekilir; C16, `d_c_opened` ile kalır; 04 Z6 değişmez. (b) Liste ve Zarf. (c) Kartsız: B14'ün izi F4'e. (a) ile (c) birlikte de olur. |
| K-27 | Kapalı an | §6.2'deki dokuz sapma ve §6.3'teki bulmaca karşılıkları; §6.4'teki test. |
| K-09 | Ağacın kalınlıkları | Ölçüme göre: yön kalın (A2, A9, A11, A13, A17, A19-N, B13, C7; B'de K3), sonuç orta, yankı iz. |
| K-28 *(yeni)* | Yeni kararların kuralı | İki ekran kuralı ve sonuç kuralı (§4.3); geçemeyen karar eklenmez. |
| — | Nevin ve 22:00 | Yeni gerçek yok; Revizyon 5'teki yorum ve Bible sorusu geri çekildi (§5). |
