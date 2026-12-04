# 8 · Başlangıçtan İlk Oyun-İçi Kapıya: Deneyim Akışı

*Revizyon 4. Onay bekliyor. Yeni: kazanın iki kararlı zinciri (Adım 6–7), K-24 için üç seçenek (Adım 13), ilk hayat B değilse kapalı oyun anı (§3). Ayrıntı: 9. belge.*

*Revizyon 5: K-24 (c) onaylandı (Adım 13, Sonrası). Kaan'ın mesajının sahne akışı (Adım 6–7) ve kapalı anın hata gibi okunmaması (§3) netleştirildi. A'daki kapalı an A20'nin metni ile kararı arasına taşındı. Ayrıntı: 10. belge.*

Bu belge, yeni bir oyuncunun oyunu ilk açtığı andan Mert'in oyununda ilk kapının açıldığı ana kadar yaşadığı her adımı gösteriyor. Her adımda dört şey var:
- oyuncunun ne gördüğü;
- ne yaptığı;
- ne öğrendiği;
- ne öğrenmediği.

Kod, metin, veri, görsel ve ses değişmedi. Adlandırılan ekranlar mevcut Rev 02.2 metnidir **[KAYNAK]**. Yeni olan her şey **[ÖNERİ]** olarak işaretlendi. Yeni metin gereken yerlerde yalnızca işlev yazıldı, metin yazılmadı.

---

## 0. Bir bakışta

En kısa yol, ilk hayatın B · EKRAN olmasıdır. Süreler Rev 02.2 başlıklarındaki tahminlerden alındı.

| ~Dakika | Yer | Oyuncu ne yaşar? | Bağın aşaması |
| --- | --- | --- | --- |
| 0:00 | Koridor, açılış | Karanlık bir koridor. Tek bir kapının altından ışık sızıyor. | 0 · Tohum |
| 0:40 | Boş Vardiya kapısı | "Telefon titrer." Aralar, basılı tutar, girer. | 0 · Tohum |
| 1:00 | Prolog P0–P9 | Mert, *Lobi_son_SON*, "kimsenin girmediği bir kapı" | 0 · Tohum |
| 5:30 | Kırılma K0–K1 | Kaan: "bir koridor". **Ç2 · Söz** | 0 · Tohum |
| 7:00 | K2–K4 | Yazı akar, geç kalır, telefonu alır ya da almaz; kavşak, sarı ışık. Cepte telefon titrer. | 0 · Tohum |
| 8:00 | B1, **Ç3 · Altı hafta** | Çarpışma. Laptop mu, sessizlik mi? | — |
| 8:30 | B2–B5 | Hastane, ev, laptop açılır. Mert'in odasında koridorun sesi; sonra bir televizyon. | 1 · Yankı |
| 10:00 | B6–B14 | Hayat sürer. Mert lobiye döner. Masada "başka biri" vardır: Derya. | — |
| 13:00 | Oyun anı | Mert'in ekranında tek bir kapı. Odada duyulan televizyonun sesi. | 2 · Sezgi |
| 13:30 | **Yanlış Kapı** | Aralar, basılı tutar: ilk oyun-içi kapı açılır. Yanlış Kapı hayatının tamamı. | 2 · Sezgi |

İlk hayat A ya da C olursa ilk **açık** kapı daha geç gelir; ama Mert'in oyunundaki bir kapıyla ~11–14. dakikada yine karşılaşılır: kapalı oyun anı (§3).

---

## 1. Bu akışın dayandığı kararlar

| Karar | Durum |
| --- | --- |
| K-03 · Yeniden oynama | **Onaylandı** |
| K-04b · Oyuncu Mert'le başlar. 0.4 kapıları Mert oyununu geliştirdikçe açılır. Koridor atmosferi korunur. | **Senin kararın.** Bu belgede tasarlandı. |
| K-01 · Kaza doğal bir olay zincirinden doğar | **Şartlı olumlu (V-11).** Revizyon 4: Ç2 · Söz ve K3 birlikte (§2, Adım 5–7; 9. belge §1) |
| K-21, K-22, K-23, K-25 | **Onaylandı (V-10)** |
| K-02 · B ile C'yi Ç3 ayırır | Ölçüldü; sonuç 3. belge §3.4'te |
| D · MASA ve E · YOL | **Beklemede.** Bu akışta yoklar. |
| Lobi kapıları | **Gerçek içerik:** 200 TL, Son Mektup ve Yanlış Kapı, 0.4'ün kendi hayatlarıdır; tam ve aynen oynanır. Menü seçeneği, özet ya da kısaltma değildir. |

---

## 2. Adım adım (ilk hayat B)

### Adım 1 · Açılış: tek ışıklı koridor
**Bugün [KAYNAK: `corridor.gd` `_start_menu`]**
- Siyah ekran açılır. Başlık belirir.
- Beş kapının ışığı sırayla yanar. Menü koridorun içinde durur.

**Önerilen [ÖNERİ · K-21]**
- Aynı siyah, aynı başlık, aynı kamera, aynı müzik.
- Yalnızca **bir** kapının ışığı yanar: sol duvarda, koridorun dibine yakın Boş Vardiya kapısı (`z 5.95`).
- Öbür beş kapının çerçevesi yerinde durur, ama altlarından ışık gelmez.
  - Bu, mevcut çizimin bir durumudur. Açılışta her kapı zaten `light_level = 0` ile başlıyor; ışık yalnızca yakılmaz.
- Menü: "Başla".

| Oyuncu görür | Öğrenir | Öğrenmez |
| --- | --- | --- |
| Uzun, karanlık bir koridor. Duvarlarda kapılar. Yalnızca birinin ardında biri var. | Bu oyun kapılarla ilgili. | Karanlık kapıların neden karanlık olduğu |

[YORUM] Kaynakla örtüşme: P1'de Mert'in oyunu "bir otel lobisi, bir masa ve kimsenin girmediği bir kapı"dır. Oyuncu oyuna, içine henüz kimsenin girmediği bir kapıdan girerek başlar.

### Adım 2 · Koridorda yürümek
**[KAYNAK: `_walk_in`]**
- Ayak sesleri. Kamera eşikten koridora yürür. Müzik eşikte kalır.
- İpucu: "Bir kapıya dokun."

**[ÖNERİ · K-22]** Karanlık kapılar:
- Dokunulabilir. Kamera kapıya yaklaşır.
- Ses yok, ışık yok, alt yazı yok. Yalnızca "Geri dön".
- Arkalarından gölge geçmez. (Bugün gölge, yaşanmamış her kapının ardından rastgele geçer.)
- Yeni metin gerekmez. Sessizliğin kendisi bilgidir.

| Oyuncu görür | Öğrenir | Öğrenmez |
| --- | --- | --- |
| Karanlık bir kapının önünde hiçbir şey olmaz. | Bu kapıların ardında henüz bir şey yok. | Bir gün olacağı |

### Adım 3 · Boş Vardiya kapısı
Bugünkü ritüel aynen **[KAYNAK: `doors.json`, `_approach`, `_peek`, `_enter`]**:
1. Yaklaşınca alt yazı: **"Telefon titrer."**
2. Aralayınca: "Pencerenin yanındaki koltukta yaşlı bir adam oturuyor. Gözü döner kapıda."
3. "İçeri girmek bir seçimdir. Basılı tut."
4. Kapı açılır, ışık dolar, hayat başlar.

| Oyuncu görür | Öğrenir | Öğrenmez |
| --- | --- | --- |
| Bir sesin ve bir anın arkasında bir insan | Kapılar başka hayatlara açılıyor. | Telefonun kimin olduğu; neden titrediği |

### Adım 4 · Prolog (P0–P9) [KAYNAK; metin değişmez]
| Ekran | Oyuncunun duyduğu tohum |
| --- | --- |
| P1 | *Lobi_son_SON*: "bir otel lobisi, bir masa ve kimsenin girmediği bir kapı". "Üç yıldır o kapının arkasına tek satır yazmadı." |
| P2 | **"Telefon titrer."** Kaan'ın mesajı. Kapının önünde okuduğu cümle, hayatın ikinci ekranında. |
| P3 | "Telefon yine titrer. Bu sefer arama." (ANNEM kartı) |
| P5–P8 | Lobi, masa, 214, perşembe amcası, durakta zarflı kadın |
| P9 | `kapi.acik = true` · `# sonra ne olacak` · `# bilmiyorum` |

- **Öğrenir:** Mert bir oyun yapıyor. Oyunu bir kapıdan ibaret ve kapının arkası boş.
- **Öğrenmez:** Bu kapının kendi girdiği koridorla bir ilgisi olduğu. Hiçbir satır bunu ima etmez (K-19).

### Adım 5 · Kırılma K0–K1 ve Ç2 · Söz
**K1 [KAYNAK]:** Kaan görüntülü arıyor:
> "Abi, kapının arkasına bir şey koy artık. Ne olursa. Bir oda, bir koridor, bir kedi."

**Ç2 · Söz [ÖNERİ · K-01; metin Faz 1'de önerilecek]**
- **Yer:** K1'in içinde. Kaan'ın isteğinden sonra, Mert'in cevabı karttır.
- **◀ "Koyacağım."** Bugünkü satır. Kaan: "Üç yıldır koyacaksın." [KAYNAK] Mert'in üç yıllık cevabı. Bayrak yok.
- **▶ Bu gece göndereceğine söz verir.** `k_promised`. Kısa bir etiket ve Kaan'ın bir satırlık cevabı yazılacak.
- Her iki taraf da K1'in kalanına döner: fikir gelir, *masada başka biri.*

| Oyuncu görür | Öğrenir | Öğrenmez |
| --- | --- | --- |
| Bir arkadaşa verilen ya da verilmeyen bir söz | Mert ilk kez bir şeyi birine göstermeye karar verebilir. | Bu sözün o gece neye karışacağı. Kart zaman, telefon ya da yol söylemez. Söz tek başına hiçbir şeyi belirlemez (Adım 7). |

### Adım 6 · K2–K3: yazı akar, geç kalır [KAYNAK; her hayatta aynı]
- K2: "İlk defa bir şey akıyor." 22:50, fark etmez. 23:20, fark eder.
- K3: Geç kalmıştır. Nuri Bey masada bekliyor. "Telefon şarjda. Kask kapının yanında." Kart: kask ya da Nuri'ye yaz (`k_texted`).
- **Geç kalış, sözden bağımsızdır.** Fikir ve yazı her hayatta gelir. Söz vermek Mert'i bir dakika bile geciktirmez.
- **[ÖNERİ · K-01, Revizyon 4] K3a'ya iki koşullu satır** (yalnızca işlev): Telefon elindeyken Mert Kaan'a da bir şey gönderir.
  - Söz verdiyse: dosyayı vardiyada göndereceğini yazar. Kaan hemen cevap verir; titreşim kapıda gelir.
  - Söz vermediyse: defterdeki satırın fotoğrafını gönderir, *masada başka biri.* Kaan henüz görmez.
- K3 artık ince dal değildir: Ç2 ile birlikte kazayı belirler.
- **Revizyon 5 [ÖNERİ · 10. belge §1]:** Kaan'ın o gece bir bayrağı değil, bir hâli var. Söz verildiyse bekler (Ç2'nin sağ tarafında Kaan'ın tek satırlık cevabı, işlev olarak); verilmediyse stüdyoda işine döner [KAYNAK K1 "mor ışıklar"]. Söz vermeden gönderilen fotoğraf **iletilir ama okunmaz** (P2'deki "iki mavi tik"in tersi). Söz verip Kaan'a da yazan Mert'in telefonu **kaskı alırken** titrer: cevap kapıda gelir, yolda sessizlik.

### Adım 7 · K4: kavşak
**[KAYNAK]**
> Islak asfalt. Otogarın ışıkları.
> Kavşakta ışık sarı.
> *Geçerim,* der Mert. Gaz verir.
> Soldan bir far. Çok yakın.

**[ÖNERİ]** `k_promised ≠ k_texted` ise, "Gaz verir." ile "Soldan bir far." arasına tek bir satır girer:
- Kaynakta zaten duran **"Telefon titrer."** cümlesi. Yeni cümle yazılmaz.
- Mesajın kendisi kaynakta var: C2'de kırık ekranda okunan **"Abi yazdın mı?"** [KAYNAK]. Söz verildiyse Kaan sözü soruyor; söz verilmediyse fotoğrafa cevap veriyor. Saati rastlantı.
- **Revizyon 5:** Titreşim kazanın işareti değildir: P2 ve P3'te Mert'in telefonu iki kez titrer, hiçbir şey olmaz; söz verip yazan Mert'in telefonu kapıda titrer, hiçbir şey olmaz. K4 göndereni söylemez; hiçbir ekran nedeni söylemez. Her tekil tercih hem kazaya hem kıl payına çıkar (10. belge §1.3–1.4).

**Kaza bir zincirin ucunda doğar [ÖNERİ · K-01]:**

| # | Halka | Kaynak | Söze bağlı mı? |
| --- | --- | --- | --- |
| 1 | Yağmur, ıslak asfalt | P4, K4 | Hayır |
| 2 | Fikir gelir, yazı akar, saat kaçar | K1, K2 | Hayır: her hayatta |
| 3 | Geç kalır; "Geçerim" | K3, K4 | Hayır: her hayatta |
| 4 | Selim her perşembe 23:40'ta otelden çıkar. Gözleri artık görmüyor. | P6–P8, A2, B2 "Görmedim." | Hayır |
| 5 | Derya karşıya geçmek üzere | P8b, K5 | Hayır |
| 6 | Kaan 23:39'da yazar; telefon cepte titrer; Mert yarım saniye bakar. | C2 "Abi yazdın mı?" | **Söze ve K3'e birlikte bağlı:** Kaan'la arasında o gece cevapsız bir şey kaldıysa gelir. |

| | K3 ◀ kask | K3 ▶ Nuri'ye yaz |
| --- | --- | --- |
| **Ç2 ◀ "Koyacağım."** | Kimse bir şey beklemiyor; telefon susar. → **A** | Kaan fotoğrafa cevap verir; telefon titrer. → **B1** |
| **Ç2 ▶ söz** | Kaan sözü sorar; telefon titrer. → **B1** | Konuşma kapıda kapanmıştır; telefon susar. → **A** |

- **Telefon susarsa:** Aynı gaz, aynı far, aynı fren. Tampon "dizinden bir karış ötede durur" [KAYNAK A1]. → **A · FREN**
- **Telefon titrerse:** O yarım saniye, o bir karıştır. → **B1, çarpışma**
- Ne söz ne Nuri'ye yazmak kazanın nedenidir. Kazayı beş bağımsız halka kurar; iki karar birlikte yalnızca altıncı halkayı mümkün kılar, onu da Kaan'ın eli ve saatin rastlantısı tamamlar. Dört zincirin ayrıntısı ve sonraki ekranlarla tutarlılığı: 9. belge §1.3–1.4.
- **Hiçbir ekran bu bağı söylemez.** Oyuncu bunu ancak iki yolu da yaşayınca ya da C'de kırık ekranı okuyunca kendisi birleştirir.

| Oyuncu görür | Öğrenir | Öğrenmez |
| --- | --- | --- |
| Sarı ışık, bir titreşim, bir far | Bir şey oldu. | Titreşimin kimden geldiği; o olmasa ne olacağı |

[YORUM] Oyuncunun koridorda duyduğu ilk ses ("Telefon titrer."), kazadan önceki son sestir. Bunu oyuncuya hiçbir şey hatırlatmaz.

### Adım 8 · B1 ve Ç3 · Altı hafta
- **B1 [KAYNAK]:** Kaldırım, 23:41. B ve C'de ortak.
- **Ç3 [ÖNERİ · K-02; metin Faz 1'de]:** Kırık bir bacakla altı hafta. Laptop ya da sessizlik.
  - Laptop → **B · EKRAN** (B2, B3: "Açar.")
  - Sessizlik → **C · EV** (C1: "Açmaz.")
- İki hayatın yeterince farklı olduğu ölçüldü (3. belge §3.4).

### Adım 9 · B2–B4: laptop açılır [KAYNAK] · Yankı 1
- B2: tutanak, "Selim Kılıç, 61. Beyan: 'Görmedim.'"
- B3: Telefonun ekranı kırık. "Sonra yatağın yanındaki laptopa. Açar. *Lobi_son_SON.*"
- **[ÖNERİ] Ses anı:** B3 laptop açıldığında, odanın sesinin altında çok hafif bir uğultu duyulur.
  - Koridorun açılıştaki uğultusu: mevcut ses, yeni kayıt yok.
  - Metin yok, alt yazı yok.

| Oyuncu duyar | Öğrenir | Öğrenmez |
| --- | --- | --- |
| Tanıdık bir uğultu, çok uzakta | (Belki) bu sesi bir yerden biliyor. | Nereden |

### Adım 10 · B5: "Masada başka biri" · Yankı 2
- **[KAYNAK]** Mert her gün yazıyor. Kaan çiziyor.
  - "Kapının arkasında ne var abi?"
  - "Masada başka biri. Kim olduğunu bilmiyorum."
  - "Gerçek bir lobi lazım: gece, ses kaydı, fotoğraf."
- **[ÖNERİ] Ses anı:** Ekranın sonunda, Mert'in odasında bir televizyon. Alçak bir ses "teşekkür ederim" der.
  - Yanlış Kapı'nın kendi sesi (`door_tv`).
  - Oyuncu bu sesi henüz hiçbir kapıdan duymadı. Koridordaki Yanlış Kapı karanlık ve sessiz.
  - **Yön ters döner:** Ses önce Mert'in odasında duyulur, sonra bir kapının ardından gelir (Adım 13).

| Oyuncu duyar | Öğrenir | Öğrenmez |
| --- | --- | --- |
| Mert'in odasında bir televizyon | Mert'in kapısının arkasına bir şey geliyor. | Bunun bir kapı olduğu |

### Adım 11 · B6–B12: hayat sürer [KAYNAK]
- B6: kulaklık, annesinin sesi (`b_heard`).
- B7–B9b: Selim ve Derya'nın haftaları.
- B10–B12: Mert koltuk değnekleriyle lobiye döner.
  - Selim'le yüzleşir: "Sarıda geçiyordum."
  - Selim kitabı masaya bırakır: "Gece treni her istasyonda bir dakika durur."
- **[ÖNERİ]** B11 ve B12'de iki ses anı daha var (Revizyon 2): 200 TL ve Son Mektup.
  - Mert-first düzeninde bunlar tanınmaz; yalnızca tohumdur.
  - Karşılıkları, o kapılar yapıldığında gelir. İlk kapıya kadar tanınacak tek ses Yanlış Kapı'nınkidir.

### Adım 12 · B13–B14: ilk kapının malzemesi [KAYNAK]
- B13: Masada gerçekten "başka biri" vardır: Derya. Kitap açık: *Derya'ya, altı yaşına. Babası.* Durakta bir adam.
  - "Durakta. Daha gitmedi." (`b_told`) ya da fotoğrafı çek, sus.
- B14 / B14a / B14b: Derya babasının yanına gider ya da gitmez. Gece üçte son sayfa.
- **[ÖNERİ · K-17, Revizyon 2'den]** B13'ün iki tarafı da Yanlış Kapı'yı yapar, başka malzemeyle:
  - biri, bir kapıyı açan sözle;
  - öbürü, bir fotoğrafla.

### Adım 13 · Oyun anı: Mert'in ekranında tek bir kapı · Sezgi
**[ÖNERİ · K-14; K-24 (c) onaylandı, V-14]** B14a ya da B14b'den sonra, B15'ten önce. Giriş tek kapı; dönüş Mert'in koridoru (10. belge §2):
1. **Çerçeve:** Mert'in odası, gece. Tek satır; ekranda ne olduğunu söylemez (metin Faz 3'te önerilecek).
2. **Geçiş:** Hayatın ekranı solar. Görüntü koridor çiziminin kendisidir; kamera **tek bir kapının önündedir**.
   - Kapı Yanlış Kapı'dır.
   - Koridorun tamamı görünmez; yalnızca kapı ve duvarın bir parçası.
   - Mevcut `view_approach` kadrajı kullanılır; yeni görsel yok.
3. Alt yazı, kapının kendi sesi **[KAYNAK: `doors.json`]**: "Bir televizyon açık. Biri alçak sesle 'teşekkür ederim' diyor."
   - B5'te Mert'in odasında duyulan ses, şimdi bir kapının ardından geliyor.
4. Beş saniye bekleyen duyar: "Televizyonun sesi kısılıyor. Biri kapıya doğru yürüyor; duruyor."
5. Düğmeler: **"Arala" / "Geri dön"**. İkisi de mevcut kelimeler.
   - "Geri dön": Oyun anı ağaçta bekler; hayat B15'ten sürer.

| Oyuncu görür | Öğrenir | Öğrenmez |
| --- | --- | --- |
| Açılıştaki kapılara benzeyen bir kapı; Mert'in odasında duyduğu ses | Mert'in yaptığı şey bir kapı. Bu kapı, oyunun başındaki kapılara benziyor. | Bunun kendi koridoru olduğu. Kadraj koridoru göstermez. |

### Adım 14 · İlk oyun-içi kapı açılır
Bugünkü ritüel, hiçbir değişiklik olmadan **[KAYNAK: `_peek`, `_enter`, `doors.json`]**:
1. **Arala:** Kapı aralanır. "Biri kapıyı tutmuş, gülümsüyor. Arkasındaki karanlıkta başka biri bekliyor."
2. "İçeri girmek bir seçimdir. Basılı tut." · **İçeri gir**
3. Işık dolar. **Yanlış Kapı başlar.**
   - 0.4'ün hayatının kendisi: aynı JSON, aynı kartlar, aynı sonlar.
   - Aynı eşya (çiçek), aynı arşiv.
   - Oyuncunun yaşadığı ilk 0.4 hayatı olduğu için, öbür hayatların izlerini taşımayan hali [KAYNAK: 0.4 nedenselliği].

**Bu belgenin sınırı burada.** İlk oyun-içi kapı açıldı.

### Sonrası (kısaca, onay için değil, yönü göstermek için)
| An | Ne olur |
| --- | --- |
| Yanlış Kapı biter | **K-24 (c), onaylandı:** Bugünkü dönüş: ışık gözde, oyuncu Mert'in iç koridorunda durur. Yanlış Kapı'nın önünde çiçekler; öteki çerçeveler karanlık. "Arkanda bir kapı kapandı." Eşik, sonra Mert'in odası: B15. Aşama 3 · Tanıma burada. Koridorun ne olduğu söylenmez; "Diğerlerinin ardında hayatlar sürüyor." [KAYNAK `_start_return`] karanlık kapıların önünde bir vaat gibi okunur [YORUM]. |
| B16'dan sonra, ikinci oyun anı | **Kadraj koridorda:** Kamera koridorun ortasındadır. Yanlış Kapı'nın önünde çiçekler, 200 TL'nin altından yeni bir ışık. Koridor büyüdü: "Tanıma"dan sonra "büyüme". |
| B17'den sonra | Otel kapısı: Deniz ve Sadık ya da bir anahtar deliği. Aşama 4 · Ayna. |
| Hayat biter, dış koridor | Açılışta karanlık olan kapılardan bazıları artık yanıyor ve önlerinde oyuncunun eşyaları var. Aşama 5 · Soru. |

---

## 3. İlk hayat B değilse

**Revizyon 3'teki durum [TAHMİN]:**

| İlk hayat | Ne kazanır? | İlk oyun-içi kapıya ne kalır? | ~İlk kapı |
| --- | --- | --- | --- |
| **B** (kaza, Ç3 laptop) | Adım 1–14 | — | **~13 dk** |
| **A** (kıl payı) | Tohumlar. `a_sent` ise Kaan'a giden dosyada tek bir kapının sesi (ağaçta işaret). | Koridora döner, tek ışıklı kapıdan yeniden girer. Kavşak (K5'in donmuş anı) açılır. Ç2'den ya da K3'ten "Buradan yeniden yaşa". Prolog ve K hatırlanan ekranla hızlı geçer. | ~24 dk |
| **C** (kaza, Ç3 sessizlik) | C2'de kırık ekranda "Abi yazdın mı?". F3'te "üç satır": ağaçta üç kapının yalnızca adı. | Kavşak'tan Ç3'ün öbür tarafı | ~25 dk |
| **A, sonra C** | İkisinin tohumları | Kavşak'tan Ç3 | ~35 dk |

- [TAHMİN] Oyuncu ilk kararları rastgele verirse, ilk hayatın B olma olasılığı yaklaşık 1/4'tür. Revizyon 4'ün kaza kuralı (Ç2 × K3) bunu değiştirmez.
- **Asıl risk süre değil, bilgisizlik:** A ya da C'yi bitiren oyuncu, Mert'in oyununda bir kapı olduğunu hiç görmez. Neyi aradığını bilmeyen oyuncu B'yi aramaz.

**Revizyon 4 önerisi: kapalı oyun anı [ÖNERİ · K-27; ayrıntı 9. belge §4]**
- **A:** A20'nin metninden sonra ("hâlâ o üç satır… yarım bir sahne"), kararından önce Mert *Lobi_son_SON*'u açar. Kamera tek bir kapının önünde. Kapı karanlık ve sessiz (yapılmamış, K-22). Aralanınca bugünkü cümle: "Kapı bundan fazla açılmıyor." Sonra A20'nin kararı. ~14. dakika. *(Revizyon 5 düzeltmesi: 10. belge §4.2.)*
- **C (`c_showed`):** C10a'da annesi oyunun kapısına basar: "Açılmıyor." [KAYNAK]. Aynı anda oyuncu da aynı kapıyı aralamaya çalışır: "Kapı bundan fazla açılmıyor." ~11. dakika.
- **Ses anları:** A4'te lobideki laptoptan ve C2'de kapının yanındaki çantadan koridorun uğultusu. Alt yazısız.
- **Yeni metin, görsel ya da ses yok.** Hepsi bugünkü koridorun durumları.
- **Oyuncu B'ye yöneltilmez.** Kapalı kapı yalnızca bir eksikliği gösterir: Mert bu kapıyı yazmadı.
- **Revizyon 5 · hata gibi okunmaması [10. belge §4]:** (1) Anlatı kıskacı: kapalı an, kapının açılmadığını söyleyen iki mevcut satırın arasına girer. (2) Açılıştaki karanlık kapıların öğrenilmiş dili. (3) Kapı her zaman cevap verir: kol, dil, aralık; aralıkta ışık ve ses yok, dış ortam sesi kısılır; hata sesi yok; tek düğme "Vazgeç". (4) "Vazgeç" ile mevcut "Bu ihtimal olduğu yerde kalıyor." ve ağaçta "yazılmamış kapı" işareti.
- **Revizyon 6 · bulmaca gibi algılanmaması ve uygulanabilirlik [11. belge §6]:**
  - Kapının ardından hiçbir ses ya da gölge gelmez. Bugünkü koridorda beş saniye bekleyince gelen ayak sesi kapalı modda kapatılır.
  - Kilit öğesi yok; her deneme aynı; oyun "henüz" demez.
  - "Vazgeç"ten sonra kamera kapının önünde kalır; koridor görünmez.

| İlk hayat | Olasılık | Mert'in oyununda ilk kapı | İlk açık kapı |
| --- | --- | --- | --- |
| B | 1/4 | ~13 dk, açık | ~13 dk |
| A | 1/2 | **~14 dk, kapalı** | ~24 dk |
| C, `c_showed` | 1/8 | **~11 dk, kapalı** | ~25 dk |
| C, ¬`c_showed` | 1/8 | yalnızca uğultu (~9 dk) | ~25 dk |

- [TAHMİN] Mert'in oyununda bir kapıyla karşılaşma: ilk hayatta ~1/4'ten ~7/8'e.
- İlk açık kapının süresi değişmez. Ama oyuncu artık neyi aradığını bilir ve Kavşak'ta neyi değiştireceğine kendisi karar verir. Yeniden yaşamada ilk açık kapıya ~7–9 dakikalık yeni içerik kalır.
- **Ertelenen:** Gövdede, P9'da `kapi.acik = true` yazılırken kısa bir kapalı an. Her hayatta ~5. dakikada ritüel verirdi; ama prologa ipucu ekler ve Sezgi'yi açılıştan hemen sonraya çeker. Faz 3 oyun testinde kapalı anlar yetmezse yeniden düşünülür (R17).

---

## 4. Oyuncu ne zaman neyi keşfeder?

| Aşama | İlk ne zaman | Bilgi | Bilinmeyen | Kural |
| --- | --- | --- | --- | --- |
| **0 · Tohum** | 0:00–8:00 | Tek ışıklı koridor. "Telefon titrer." *Lobi*, kimsenin girmediği kapı, `kapi.acik`, "bir koridor". | Hepsinin bağı | Prolog ve Kırılma'ya yeni ipucu eklenmez. K4'e kaynakta zaten duran bir cümle; K3a'ya iki işlev satırı (ipucu değil, zincirin halkası). |
| **1 · Yankı** | B3, B5 (~9 dk); A4 (~9 dk); C2 (~9 dk) | Mert'in odasında (A'da lobide, C'de çantada) koridorun uğultusu; B'de sonra bir televizyon | Kaynağı | Ses var, alt yazı yok. |
| **2 · Sezgi** | İlk oyun anı (~13 dk) ya da kapalı an (A ~14 dk, C ~11 dk) | Mert'in ekranında bir kapı. B'de odada duyulan ses kapının ardından geliyor; A ve C'de kapı sessiz ve açılmıyor. Kapıya yaklaşmak açılıştaki gibi. | Koridorun bütünü | Kadraj yalnızca kapı |
| **3 · Tanıma** | İlk oyun anının dönüşü (K-24 c, V-14) | Mert'in ekranındaki koridor, oyunun başladığı koridor. Önünde kendi bıraktığı çiçekler. | Kimin koridoru olduğu | "Koridor" kelimesi BV'de geçmez. |
| **4 · Ayna** | B17 sonrası | Otel kapısı: adları değişmiş ya da boş | Boş Vardiya kapısını kimin koyduğu | — |
| **5 · Soru** | İlk B hayatı bittiğinde, dış koridorda | Açılıştaki karanlık kapılar artık Mert'in yaptığı kapılar | Cevap | Hiç açıklanmaz (K-19). |

---

## 5. Koridor atmosferinin korunması (K-04b'nin ikinci yarısı)

**İlke:** Koridor değişmez; yalnızca kapılarının ışığı Mert'in oyununa bağlanır. Her yeni durum, bugünkü çizimin zaten sahip olduğu bir durumdur.

### 5.1 Aynen kalanlar [KAYNAK: `corridor.gd`, `door.gd`, `corridor_world.gd`, `doors.json`]
- Piksel çizim, renkler, ışık desenleri, kamera yürüyüşü ve hızları
- Menünün koridorun içinde durması, başlığın belirişi, müziğin eşikte kalması
- Kapı ritüeli:
  - yaklaş, ses;
  - beklersen biraz daha (`sound_more`);
  - arala, an;
  - basılı tut, gir;
  - ya da vazgeç: "Bu ihtimal olduğu yerde kalıyor."
- Bütün alt yazılar ve kapı metinleri
- Dönüş: ışık gözde; "Arkanda bir kapı kapandı."
- Yaşanmış hayatların uzaktan duyulan sesleri (MEMORY). Koridorun ısınması (`warmth`). Son kapının her hayatla biraz daha nefes alması (`beckon`).
- Eşyalar kapının önünde: mendil, zarf, çiçek, anahtar

### 5.2 Kapı durumları
| Durum | Ne zaman | Görünüş | Bugün nerede var? |
| --- | --- | --- | --- |
| **Yapılmamış** | Oyuncu bu kapıyı Mert'in oyununda henüz yaşamadı. | Çerçeve var; ışık, ses ve gölge yok. Yaklaşılır; yalnızca "Geri dön". | Açılıştaki `light_level = 0` |
| **Işıklı** | Boş Vardiya, baştan | Bugünkü gibi | Bugünkü her kapı |
| **Yaşanmış** | Mert'in oyununda girilip yaşandı. | Sönük ışık; önünde eşya; MEMORY sesi; yeniden girilebilir (K-15) | Bugünkü `lived` |
| **Girilemez** | Bekleme Salonu, yapıldığında | Aralanır; "Kapı bundan fazla açılmıyor." | Bugünkü Bekleme Salonu |

### 5.3 Dış koridora kapı ne zaman gelir? [ÖNERİ · K-23]
- Bir kapı, oyuncu onu Mert'in oyununda **ilk kez yaşadığında** oyuncunun koridorunda belirir. Yaşanmış haliyle, eşyasıyla belirir.
- Yapılmış ama girilmemiş kapı ("Geri dön" denen oyun anı) dış koridorda görünmez. Ağaçta bekleyen oyun anı olarak durur.
- [YORUM] Oyuncunun koridoru, oyuncunun Mert'in oyununda yürüdüğü kadardır.
- Hayatlar arası kural değişmez:
  - Mert'in her yaşanışındaki iç koridor yalnızca o yaşanışın kapılarını taşır.
  - Dış koridor oyuncunundur ve birikir.

### 5.4 Değişenler ve dikkat isteyenler [ÖNERİ, teknik ayrıntı 6. belge §5.1]
| Konu | Not |
| --- | --- |
| Açılıştaki ışık sırası | Bugün beş kapı sırayla yanıyor; yalnızca dış koridorda var olan kapılar yanar. İlk açılışta bir tane. |
| "Diğerlerinin ardında hayatlar sürüyor." | Metin değişmez. [YORUM] Tek ışıklı koridorda başka okunur: diğerlerinin ardında henüz hayat yok. |
| `_after` metinleri | Bugün "herhangi bir hayat yaşandıysa" değişiyor. BV hayatı bunu tetiklememeli: yalnızca 0.4 hayatları sayılır. Yoksa Yanlış Kapı'nın aralığı, 200 TL hiç yaşanmadan "mendil paketli çocuk"u gösterir. |
| Son Tren | Yalnızca yapıldığında (`b_used`) ve bugünkü koşul sağlandığında açılır (K-05). |
| Eski kayıtlar | 0.5 kaydı olan oyuncunun koridoru olduğu gibi kalır. Yeni oyun Mert'le başlar (K-25). |

---

## 6. Bu belgede onay bekleyen kararlar
Ayrıntı ve seçenekler: 7. belge §1.

| # | Karar | Önerim |
| --- | --- | --- |
| K-01 | Ç2 · Söz ve K3 birlikte; K4'teki titreşim | (a) `k_promised ≠ k_texted`. Koşullu onay; sahne akışı 10. belge §1. |
| K-24 | Oyun anı kadrajı | **Onaylandı (V-14):** (c) Kapıdan gir, koridora dön. |
| K-27 | Kapalı oyun anı | A20'nin metni ile kararı arasında ve C10a; A4 ve C2'de uğultu. Koşullu onay; hata gibi okunmaması 10. belge §4. |
