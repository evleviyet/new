# 15 · Revizyon 10: C13'ün Doğrulanması (Eskişehir ya da Otel) ve C13b

*Revizyon 10. Onay bekliyor.*

**Senin kararların (Revizyon 9'a):**

| # | Karar |
| --- | --- |
| **V-32** | **K-36 onaylandı.** Ayrı hayatın hüküm kuralı (14. belge §1.2) ve "farklı rol" alt türü. |
| **V-33** | **K-37 onaylandı.** Hatırlanan ekran, ortak bölüm işareti ve ağaçta karar noktaları. Önceki seçimin izi yalnızca oyun testinde yorgunluk görülürse değerlendirilir. **Ek ilke:** Hatırlanan ekran, içeriği atlamayı teşvik eden bir kısayola dönüşmez. Önceki deneyim hatırlanabilir, ama oyuncu kararlarını yeniden kendisi verir. Önceki tercihler otomatik taşınmaz. |
| **V-34** | **K-38 onaylandı.** B13 büyütülmez. Tanık/aracı ayrımı geri çekildi. |
| **V-35** | **K-39 onaylandı.** Sıradaki doğrulama C13 ve C13b. C7 bekliyor. |
| **V-36** | **İlke (senin cümlen):** Yeni bir hayatın adı ya da mekânı farklı diye o, ayrı hayat sayılmaz. Sonraki haftalar, ilişkiler ve karakterlerin yaşamları gerçekten değişmeli. |

Kod, oyun verisi, sahne metni, görsel ve ses değişmedi. Bu belgede büyütme yok; yalnızca doğrulama var.

**İşaretler:**
- [KAYNAK] Rev 02.2 metni, Story Bible, Zaman Çizelgesi, Nedensellik Haritası.
- [ÖLÇÜM] `bos_vardiya.json` üzerinde sayım ve bayrak okumaları.
- [YORUM] Kaynaktan çıkarım.
- [ÖNERİ] Onay bekleyen tasarım.

---

## 0. Kısa sonuç
1. **C13 ayrı bir hayat değil.** Aynı hayatın farklı bir ara olayı (ameliyatta yanında olmak ya da olmamak) ve farklı bir sonu (Eskişehir'in mutfağı ya da kendi penceresi).
   - Mekân değişiyor, ama değişen haftalar kaynakta yaşanmıyor.
   - Mert'in C'deki son ekranı C13a ya da C13b~2. Ondan sonra C, Selim'in (C14) ve Derya'nın (C15–C16) gözünden sürüyor. Bu bölümlerin hiçbiri C13'ü okumuyor.
   - `c_went` oyunun tamamında yalnızca F3'teki bir satırda okunuyor [ÖLÇÜM].
   - Hüküm kuralının dört koşulundan yalnızca birini (zaman, takvim olarak) geçiyor (§3).
2. **C13, A13'ün C'deki karşılığı:** "Annesinin ameliyatına gitmek." İki hayatta aynı insan sorusu, başka bağlamda. A13 Revizyon 7'de "farklı ara olay" olarak sınıflandı; C13 de aynı sınıfa giriyor. Bu bir tutarlılık işareti [YORUM].
3. **Eskişehir dalı bugünkü boyutunda kendi kimliğini koruyor:** aynı otobüs, uyuyor numarası, annesinin mutfağı. Büyütülürse en doğal içerik (hastane, yatak başı, babanın gecesi) A14'ün kopyası olur. Babanın gecesi C'de C11'de zaten konuşulmuş (§4).
4. **C13b açığı C13'ün hükmünü değiştirmiyor** (§2).
   - Açık, C·OTEL dalının Derya'ya değen tek satırını okunamaz yapıyor. O satır okunabilse bile Mert camdan görür, anlamaz (Zaman Çizelgesi), içeri girmez (C13b~2). Bible'a göre de C'de Derya ile karşılaşmaz.
   - Açık kapansa da kalsa da C13 ayrı hayat olmaz.
5. **Kalıcı sonuçlar** (§5):
   - Derya, Selim, Kaan, Bora ve Nuri için hiç yok.
   - Gülten için var: oğlu ameliyat haftasında yanında mıydı?
   - Mert için var: babasının gecesindeki yokluğu tekrarlıyor mu, kırıyor mu?
   - Ölçeği bir aile ve bir gece; haftalar değil.
6. **Kaynakta yeni bir gerilim [ÖLÇÜM]:** "Gitmez" dalında F3, Mert'i kendi penceresinde gösteriyor ("yarın Eskişehir"), ama aynı ekranın son satırı "Annesi çay koyar. Açık." Annesi o sırada Eskişehir'de olmalı. Dokunmadım; senin kararın (R33, K-41).
7. **Önerim:** C13 büyütülmesin; 3. belge §7'deki "C·Eskişehir / C·Otel" geri çekilsin (K-40). C13b açık kalsın (K-41). Sıradaki adım için bir karar gerekiyor (K-42), çünkü doğrulanan iki adayın da (B13, C13) aynı yerde kaldığı görülüyor (§6).

---

## 1. Eskişehir mi, otel mi? Mert'in sonraki haftalarında ne değişiyor?

### 1.1 Kaynakta ne var? [KAYNAK]
**C13** (üçüncü hafta, perşembe, 23:59 öncesi): "Son otobüs 23:59'da. Mert alçılı bacağıyla annesini perona kadar getirdi. Annesinin bileti cebinde. Mert'in cebinde bir şey yok."

| | Sol · "Gişeye git, bir bilet al" (`c_went`) | Sağ · "Ameliyattan sonra gelirim." |
| --- | --- | --- |
| O gece | C13a: Bacağını koridora uzatır; muavin üç kez üstünden atlar. Otobüs kavşaktan dönerken camda bir an OTEL ALE görünür. Eskişehir'e girerken annesi başını onun omzuna koyar, uyuyor numarası yapar; Mert de yapar. "Laptop evde kaldı, kapının yanında." | C13b: Annesi camdan el sallar, Mert de; otobüs gidene kadar ikisi de elini indirmez. C13b~2: Dönerken otelin önünden geçer. Masada bir kız, koltuk boş. "İçeri girmez." |
| Ameliyat (H4 pazartesi) | **Yazılmamış.** | "Pazartesi öğlen Nermin teyzesinden mesaj: *Çıktı. İyi.*" |
| H4–H6 arası | **Yazılmamış.** Mert'in C'de başka ekranı yok. | **Yazılmamış.** Mert'in C'de başka ekranı yok. |
| Final (F3, "Ev") | "Eskişehir. Annesinin mutfağı." | "Mert'in penceresi; yarın Eskişehir." |
| Final, iki dalda ortak | "Laptop çantası kapının yanında." Kaan: "Bora'yla gönderdik. Senin üç satırını da koydum. Kızma." C11'e göre: "Otele dönecek misin?" "Bilmiyorum." ya da "Şirket ne diyor?" "Bekliyorlar." "Hı." C16'ya göre: "Nuri'den mesaj: *Yerine o kızı aldım.* Annesi: 'İyi kız.'" Son satır: "Annesi çay koyar. Açık." | Aynı |

### 1.2 Bayrak okumaları ve sıra [ÖLÇÜM]
- `c_went` yalnızca F3'ün ilk satırında okunuyor. C14, C15, C16, F4, F5: hiçbiri okumuyor.
- Oynanış sırası: C12 → C13 → (C13a | C13b, C13b~2) → C14 (Selim, 19:00) → C15 (Derya, 23:40) → C16 (beşinci hafta) → F.
- Hikâye saatine göre C14 (19:00) ve C15 (23:40), C13'ten (23:59) **önce** geçiyor. Mert annesini perona getirdiğinde Derya'nın "Gelen benim" anı ya da "Veririm"i olmuştur.
- Revizyon 6'nın ölçümü: C13'ten sonra en benzer devamlarda farklı ekran oranı %20 (3/15). Fark C13a ile C13b–C13b~2 ve F3'teki bir satır.

### 1.3 Olaylar ve ilişkiler: değişen ve değişmeyen
| Katman | Değişen [KAYNAK] | Değişmeyen [KAYNAK · ÖLÇÜM] | Kaynakta olmayan |
| --- | --- | --- | --- |
| **Olaylar** | Otobüs yolculuğu ya da peronda el sallama ve otelin önünden geçiş. Ameliyat haberi: yanında olarak ya da Nermin'in mesajıyla. | Kaan'ın dosyası (F3); Nuri'nin mesajı (C16'ya bağlı); laptopun kapalı kalması (iki dalda); Derya'nın C15 ve C16'sı | Ameliyat günü; Eskişehir'deki günler; Mert'in şehirde tek başına günleri |
| **Mert ↔ Gülten** | Aynı otobüste, aynı evde ya da camın iki yanında. | Gerçeğin söylenip söylenmediği (C11) iki dalda aynı biçimde taşınıyor (F3~2). | Birlikte geçen haftalar |
| **Mert ↔ Nermin teyze** | `¬c_went`: bir mesaj | — | `c_went`'te Nermin hiç anılmıyor |
| **Mert ↔ otel (Derya, Selim, Nuri)** | `¬c_went`: camdan bir bakış, "İçeri girmez." `c_went`: yalnızca tabela. | Nuri'nin mesajı (F3~2) iki dalda aynı | Herhangi bir karşılaşma (Bible: C'de Derya ile görüşmez) |
| **Mert ↔ Kaan** | — | F3'teki mesaj aynı | — |

**Okuma [YORUM]:** C13 Mert'in nerede olduğunu değiştiriyor. Kaynak ise bu iki yerdeki haftaları yaşatmıyor; yalnızca gidişi ya da kalışı ve finaldeki bir görüntüyü veriyor. Senin ilkenle (V-36): Mekân farklı, yaşanan haftalar yazılı değil.

---

## 2. C13b açığı iki dalın nedenselliğini nasıl etkiliyor?

### 2.1 Açığın kendisi [ÖLÇÜM]
- C13b~2'deki "Masada bir kız, karşısında perşembe amcası. İkisi de gülüyor." satırı `d_c_named` ile açılıyor. Bu bayrak C15'te konuluyor; C15 de oynanışta C13b~2'den sonra geliyor. Bu yüzden satır hiçbir yolda okunamıyor.
- Sonuç: `¬c_went` dalında Mert her zaman "Masada bir kız oturuyor. Pencerenin yanındaki koltuk boş." görüntüsünü görüyor; oyuncu ardından C15'te "Baba. Gelen benim." dese bile.

### 2.2 Nedenselliğe etkisi [YORUM]
| Etki | Açıklama |
| --- | --- |
| **Hikâye saati ile oynanış sırası ters** | Dünyada 23:40'taki karar 00:00'daki bakıştan önce. Oyunda oyuncu, Mert'in bakışını, o bakışın neyi göreceğine karar vermeden önce yaşıyor. Açığın kaynağı bu. |
| **C·OTEL'in Derya'ya tek bağı kopuk** | C13'ün "kal" dalını Derya'nın hikâyesine bağlayan tek satır bu. Okunamadığı için iki dal C'nin geri kalanından nedensel olarak bağımsız: C13 kimseyi etkilemiyor, kimse de C13'ü etkilemiyor (§1.2). |
| **Olası belirsizlik** | "Baba. Gelen benim." yolunda Derya ile Selim 214'e çıkıyor (C15a2). Mert'in gördüğü "masada bir kız, koltuk boş" görüntüsü bununla kesin bir çelişki değil, ama belirsiz: Derya masaya dönmüş müdür? |
| **"Git" dalına etkisi yok** | `c_went` dalında Mert yalnızca tabelayı görüyor ("OTEL ALE"); açıktan etkilenmiyor. |

### 2.3 Açık kapanırsa C13'ün hükmü değişir mi?
Hayır.
- Satır okunabilse bile Mert'in Derya ile ilişkisi bir bakışta kalır: "camdan görür, anlamaz" (Zaman Çizelgesi C H3 23:40), "İçeri girmez" (C13b~2). Bible'a göre Mert C'de Derya ile görüşmez.
- C·OTEL'e bir görüntü kazandırır, bir hafta kazandırmaz.

### 2.4 Açık için seçenekler [ÖNERİ · bugün hiçbiri uygulanmaz]
| Seçenek | Ne yapar | Bedel |
| --- | --- | --- |
| **(a) Açık kalsın** | Bugünkü durum; senin önceki kararın | Bilinen kayıp: tek satır. C13 için karar gerektirmiyor. |
| (b) Saat sırası | C14 ve C15, C13'ten önce oynanır (19:00 → 23:40 → 23:59). Satır okunur hale gelir; oyuncu kendi kararını Mert'in camından, anlamayan birinin gözüyle görür. | Oyun verisi değişikliği. C'nin bakış sırası değişir: Mert'in son kararı Derya'nınkinden sonra gelir. Faz 1'de ayrı onay gerekir. |
| (c) Satırın kaldırılması | Ölü satır gider. | Metin değişikliği; kaynakta zaten var olan ve Zaman Çizelgesi'nin desteklediği bir tanıklık kaybolur. |

Önerim (K-41): **(a).** C13 büyütülmediği sürece açığın kapatılmasını gerektiren bir neden yok. Kapanacaksa kaynakla uyumlu yön (b).

---

## 3. Altı test: C13 ayrı hayat mı?

| Test | Hüküm | Gerekçe |
| --- | --- | --- |
| **T1 · Yer/rutin** | ◐ | Yer değişiyor: H3 cuma'dan finale kadar Eskişehir ya da kendi şehri [C13a, F3]. Gündelik düzen yazılı değil: Mert'in C13'ten sonra ekranı yok. V-36'ya göre mekân farkı tek başına yetmez. |
| **T2 · İnsanlar** | ◐ | Gülten'e yakınlık ya da uzaklık; `¬c_went`'te Nermin'in mesajı. Sonraki haftalarda oynanan yeni bir karşılaşma yok. Otelle bağ bir bakış, o da açık yüzünden okunamıyor. |
| **T3 · Sorun** | ◐ | Güçlü ama tek bir olayda: ameliyat haftasında yanında olmak ya da olmamak. Bu, Mert'in babasının gecesindeki yokluğunun ya tekrarı ya da kırılması (Bible §4: "bir gece daha telefonu açmamış olmak" korkusu). Haftalar boyunca yaşanmıyor: Mert'in sorunu C'de C11'de konuşuluyor, C13'te sonuçlanıyor. |
| **T4 · Sonraki kararlar** | ✗ | `c_went` hiçbir kartı değiştirmiyor; Mert'in C'de sonraki kararı yok; C15 ve C16 C13'ü okumuyor [ÖLÇÜM]. |
| **T5 · Zaman** | ◐ | Takvimde üç hafta var (H3 → H6). Anlatıda yok: kalan C, C13'ün dokunmadığı Selim ve Derya'ya ait. |
| **T6 · Tohum** | ◐ | Gidiş ve son görüntü tohumlu (C13a, F3, 3. belge §7). Değişen haftaların tohumu yok. C·OTEL'in Derya'ya değen tek tohumu okunamayan satır. |

**Hüküm kuralına göre (V-32):**

| Koşul | Sonuç |
| --- | --- |
| 1. T5 ✔ | ◐ (takvim var, anlatı yok) |
| 2. Devam için T6 ✔ | ✗ |
| 3. T1 ya da T3'ten biri haftalar boyunca ✔ | ✗ |
| 4. T2 ya da T4'ten biri ✔ | ✗ |

**Hüküm: Ayrı hayat değil.** Alt türü: **farklı ara olay** (ameliyatta yanında olmak) ve **farklı son** (eksenler: ilişki ve kimlik; K-31).

**"Farklı mekânda geçen aynı hayat mı?" sorusuna cevap [YORUM]:** Tam olarak öyle değil; doğrusu **farklı mekânda biten aynı hayat.** C'nin hikâyesi, Mert ile annesinin aynı odada asıl geceyle yüzleşmesi, C10–C11'de yaşanıyor. C13 o hikâyenin son adımı: söylenen ya da söylenmeyen gerçekten sonra otobüse binmek. Bu yüzden C13'ün asıl ağırlığı C11 ile birlikte okunduğunda ortaya çıkıyor (§5.2).

---

## 4. Eskişehir dalı A13'ün kopyası olmadan kendi kimliğini koruyabilir mi?

### 4.1 Karşılaştırma [KAYNAK]
| | A13 → A14 (A, `a_went`) | C13 → C13a (C, `c_went`) |
| --- | --- | --- |
| Haberi nasıl öğreniyor? | Kaan'dan; annesi ona ulaşamamış (A12) | Annesinden; ya ilk sabah (C8) ya bavul kapanırken (C12) |
| Önceki iki hafta | Annesini görmemiş | Aynı evde yaşamış: kapı ve laptop, 04:10, örgü (C10–C11) |
| Gitmenin bedeli | Nuri'den izin; avans ya da Derya'nın yapılandırması (A13, `d_a_helped`) | Hiç: işi zaten yok (alçı). Bir bilet, bir alçılı bacak. |
| Yolculuk | Yazılmamış | Annesiyle aynı otobüste; uyuyor numarası (C13a) |
| Eskişehir'de | Yatak başı; narkoz; "Baban öldüğü gece..." Gerçeği söyleyip söylememe kararı (A14) | Yazılmamış; finalde "Annesinin mutfağı" |
| Babanın gecesi | A14'te, narkoz altında; duyulup duyulmadığı bilinmez | C11'de, örgü başında; iki taraf da kendi yarısını söyler (`c_confessed`) |

### 4.2 Sonuç [YORUM]
- **Bugünkü boyutunda Eskişehir dalı kendi kimliğini koruyor.** Kopya yok: A'da yalnız, izinle, bir yatak başına gidiş; C'de anneyle birlikte, aynı otobüste, bir mutfağa dönüş. İkisi de kaynakta.
- **Büyütülürse koruyamaz.** Bir ameliyat haftasının kaynakta işaret ettiği içerik hastane, yatak başı ve narkoz. Bunlar A14'ün kendisi. C'de bunun yerini alabilecek tek şey, babanın gecesi, C11'de zaten konuşulmuş. İkinci kez konuşulursa C11'in ağırlığı azalır; konuşulmazsa hafta ya boş kalır ya da yeni içerik icat edilir.
- **İç kopya:** C·OTEL büyütülürse Mert alçıyla evde, laptop kapının yanında kalır. Bu, C'nin açılışının (C1–C2) tekrarı.

Bu yüzden R24 (kopya riski) C13 için çözülmüyor, ortadan kalkıyor: C13 büyütülmezse kopya da olmaz.

---

## 5. Kalıcı sonuçlar: Derya, Mert'in ailesi ve diğerleri

### 5.1 Kişi kişi [ÖLÇÜM · KAYNAK · YORUM]
| Kişi | `c_went` | `¬c_went` | Kalıcı mı? |
| --- | --- | --- | --- |
| **Mert** | Ameliyat haftasında annesinin yanında [YORUM: C13a, F3]; finalde annesinin mutfağında | Ameliyatı bir mesajla öğrenir; finalde kendi penceresinde, "yarın Eskişehir" | **Evet (kimlik):** Babasının gecesindeki yokluğun tekrarı ya da kırılması. `¬c_went`'teki mesaj, B6b'deki mesajın ("Annen ameliyattan çıktı, merak etme.") C'deki karşılığı. |
| **Gülten** | Oğlu yanında | Kız kardeşi Nermin yanında (mesaj) | **Evet (ilişki):** Kendi suçluluğu da bir gece aramamak (Bible §4 Gülten). Oğlunun gelip gelmemesi buna değiyor, ama metinde söylenmiyor. |
| **Nermin teyze** | Anılmıyor | Haberi veren | Hayır; yalnızca bir mesaj |
| **Derya** | — | Camdan görülür; o bilmez | **Hayır** [ÖLÇÜM: C15, C16, F4 `c_went` okumuyor] |
| **Selim** | — | Camdan görülebilir (açık yüzünden okunamıyor) | Hayır |
| **Nuri** | — | — | Hayır. Nuri'nin mesajı Derya'nın C16 kararına bağlı (04 Z7), C13'e değil. |
| **Kaan, Bora** | — | — | Hayır. F3'teki mesaj aynı. |

### 5.2 C11 ile birlikte [KAYNAK F3~2]
C13 tek başına değil, C11 ile birlikte okunduğunda anlam kazanıyor:

| | Gerçek söylendi (`c_confessed`) | Gerçek söylenmedi |
| --- | --- | --- |
| **Gitti** | Annesinin mutfağında: "Otele dönecek misin?" "Bilmiyorum." İlk defa doğru. | Annesinin mutfağında: "Şirket ne diyor?" "Bekliyorlar." "Hı." Yalan anneyle aynı eve taşınmış. |
| **Gitmedi** | Kendi penceresinde, gerçek söylenmiş ama uzakta | Kendi penceresinde, yalan ve uzaklık |

Bu dört durum C'nin dört sonudur; K-31 ile ilişki ve kimlik eksenlerinde işaretlenir. Dört hayat değildir.

### 5.3 Kaynakta bir gerilim [ÖLÇÜM]
- `¬c_went` dalında F3'ün ilk satırı "Mert'in penceresi; yarın Eskişehir." Son satır her iki dalda "Annesi çay koyar. Açık." Ekranın görseli iki dalda da mutfak (`bv_kitchen`).
- Annesi H3 perşembe gecesi Eskişehir'e gitmiş, pazartesi ameliyat olmuş. Mert "yarın" gidecek. Bu durumda annesinin Mert'in mutfağında çay koyması kaynakta açıklanmıyor. F3~2'deki soru ve "İyi kız" telefonla okunabilir; çay koymak okunamaz.
- Bu, C13b'ye benzer bir kaynak gerilimi. **Dokunmadım** (R33, K-41).

---

## 6. Doğrulanan iki adayın ortak dersi [YORUM]
| | B13 | C13 |
| --- | --- | --- |
| Hüküm | Farklı rol | Farklı ara olay ve farklı son |
| Değişen | Bir gece | Bir gece ve bir pazartesi |
| Neden kaldı? | Sonraki haftalarda tohum yok | Sonraki haftalarda tohum yok; büyürse A14'ün kopyası |

- İki aday da güçlü bir anı değiştiriyor, ama kaynak o anın sonraki haftalarını yazmıyor.
- **Kaynakta haftaları değiştiren tek kol içi karar hâlâ A2.** A2'nin farkı, kendisinden sonra iki ayrı hafta dizisinin zaten yazılmış olması.
- Bundan çıkan sonuç:
  - Bu üç kolun içinde ayrı hayat, ancak haftaları yeni yazılarak elde edilebilir.
  - Senin ilkene göre bu ancak kaynakta tohumu olan haftalar için doğru olur. B13 ve C13'te böyle bir tohum yok.
- **Bekleyen adaylar için ön bakış (doğrulama değil):**
  - **C7:** Revizyon 9'da T1 tohumu zayıf bulundu.
  - **A9:** Derya'nın haftaları için en çok tohum A9'da var: A9a, A9b, A18~2, F4, A7'deki teslim tarihi. Ama bunlar Derya'nın haftaları; A, Mert'in kolu.

---

## 7. Hatırlanan ekran: ek ilkenin tasarıma yansıması (V-33) [ÖNERİ]
6. belge §7'deki tanım, "dokunmak atlatır", ek ilkeyle şöyle daraltılıyor:

| Kural | Önce | Şimdi |
| --- | --- | --- |
| Hızlı akış | Birebir aynı ekran sönük ve hızlı akar | Aynı (hızlı akar, ama her ekran gösterilir) |
| Dokunmak | Ekranı atlatır | Yalnızca o ekranın akışını tamamlar; bir sonraki ekran yine kendisi akar. Birden çok ekranı geçen bir hareket yok. |
| Toplu atlama | Tanımlı değil | **Yok:** "ileri sar", "bölümü geç" ya da "karara kadar git" bulunmaz. |
| Kartlar | Hızlanmaz | Hızlanmaz. İki taraf da her zaman boş gelir; önceki seçim taşınmaz ve önceden seçili gelmez. |
| Önceki seçimin izi (S4) | Oyun testine bağlı | Oyun testine bağlı. Gösterilirse bile bir hatıradır, varsayılan seçim değil. |
| Ortak bölümü taşıma (S5) | Reddedildi | Reddedildi |
| Görünüm | Sönük | Sönük ama okunur. Ekranın "geçilmiş" değil, "hatırlanan" olduğu anlaşılmalı. |

Oyun testi ölçütü (14. belge §2.5'e ek): Oyuncu hatırlanan ekranlarda okumayı bırakıp sürekli dokunmaya başlıyor mu? Başlıyorsa hızlı akış yavaşlatılır; kısaltılmaz.

---

## 8. Riskler (yeni ve güncellenen)

| # | Risk | Önlem |
| --- | --- | --- |
| **R24** (güncellendi) | Kopya: C·ESKİŞEHİR ile A14 | C13 büyütülmezse ortadan kalkar (K-40). Büyütme yeniden açılırsa §4.1'deki tablo kopya denetiminin başlangıcıdır. |
| **R25** (güncellendi) | C13b açığı | Hükmü değiştirmiyor (§2.3). Açık kalır (K-41 a). Kapanacaksa saat sırası (b). |
| **R33** (yeni) | **F3 gerilimi:** `¬c_went`'te "yarın Eskişehir" ile "Annesi çay koyar" yan yana | Dokunulmadı. Kaynak tutarsızlığı adayı olarak kayıtlı; senin kararın (K-41). |
| **R34** (yeni) | **Mekân yanılgısı:** Ağaçta "Eskişehir" ve "pencere" görüntüleri iki dal gibi algılanabilir | Ağaçta C13 bir karar noktası olarak çizilir (M3). Sonlar K-31 eksenleriyle işaretlenir; dal açılmaz. |
| **R35** (yeni) | **Büyüme beklentisinin boşa çıkması:** Doğrulanan adaylar birer birer düşüyor | Bu bir başarısızlık değil, ilkenin çalışması. Ağaç gerçekten değişen hayatları gösterir (V-22). Sıradaki adım için karar K-42. |
| **R30** (güncellendi) | Hatırlanan ekranın kısayola dönüşmesi | §7: tek ekran, toplu atlama yok, kartlar boş gelir, oyun testi. |

---

## 9. Onay bekleyen kararlar

| # | Karar | Önerim | Seçenekler |
| --- | --- | --- | --- |
| **K-40** | C13'ün hükmü | **(a)** C13 ayrı hayat değil: farklı ara olay ve farklı son (ilişki, kimlik). Büyütülmez. 3. belge §7'deki "C·Eskişehir / C·Otel" geri çekilir. Ağaçta karar noktası olarak kalır; C11 ile birlikte dört son. | (b) Beklemede kalsın. |
| **K-41** | C13b açığı ve F3 gerilimi | **(a)** İkisi de açık kalır; kayıtlı. Kapanmaları gerekirse C13b için saat sırası, F3 için ayrı bir metin önerisi Faz 1'de ayrı onayla. | (b) Faz 1'de ikisi için metin ve sıra önerisi hazırlansın. |
| **K-42** | Sıradaki adım | **(a)** Büyüme doğrulamaları durdurulsun. Faz 4 listesi "doğrulandı: büyütülmez" notlarıyla kalsın: B13 farklı rol, C13 farklı ara olay. A9 ve C7 beklesin. Ağaç dört hayatla (A·TAKSİ, A·ARABA, B, C) Faz 2'ye girsin. | (b) A9 doğrulansın (Derya'nın ağacı içinde). (c) C7 doğrulansın. |
| **K-43** | Hatırlanan ekranın kuralları | **(a)** §7: dokunmak yalnızca o ekranı tamamlar; toplu atlama yok; kartlar her zaman boş gelir; görünüm "hatırlanan". | (b) 6. belge §7 olduğu gibi. |

**Bu belgede yapılmayanlar:** Büyütme, yeni sahne, yeni satır, sıra değişikliği, kod, JSON, kayıt, görsel ve ses değişikliği yok. C13b ve F3 gerilimi açık.
