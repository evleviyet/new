# 5 · Oyun İçinde Oyun

*Revizyon 4: oyuncu Mert'le başlar; kapılar Mert'in oyunuyla açılır; kapıların ardı 0.4'ün tam hayatlarıdır. Yeni: A ve C'de kapalı oyun anı; K-24 için üç seçenek (9. belge §2, §4).*

*Revizyon 5: K-24 (c) onaylandı (V-14). Kapalı anın hata gibi okunmaması ve A'daki yeri (A20'nin metni ile kararı arasında): 10. belge §2, §4.*

*Revizyon 7: Kapalı an modu onaylandı (V-21): dokuz davranış sapması tek mod altında; ardından ses ve gölge yok, kamera kapıda kalır, bulmaca sinyali yok (11. belge §6). Ağaçta kapalı an, A ve C'nin dalında bir olay işaretidir (12. belge §4.3).*

**Senin kararın:** Mert'in geliştirdiği oyun, oyuncunun elindeki THE UNCHOSEN'dır. Bu belge bu kararın nasıl kurulacağını öneriyor.

**Bu belgede:**
- iki katmanın bağı;
- kapıların hangi hayatta, hangi kararla, hangi sırayla açıldığı;
- oyuna giriş akışı;
- bağın aşama aşama nasıl anlaşıldığı.

**[KAYNAK]**, **[YORUM]** ve **[ÖNERİ]** ayrı tutuldu.

---

## 1. Kaynakta zaten duranlar [KAYNAK]

### 1.1 Mert'in oyunu (*Lobi*)
| Ekran | Bilgi |
| --- | --- |
| P1 | *Lobi_son_SON*: bir lobi, bir masa, kimsenin girmediği bir kapı. Üç yıldır kapının arkasında tek satır yok. |
| P9 | 03:00, masada: `kapi.acik = true` |
| K1 | Kaan: "Kapının arkasına bir şey koy artık. Ne olursa. Bir oda, **bir koridor**, bir kedi." Mert: *masada başka biri.* |
| K2 | "Masa. Lamba. Yeni bir resepsiyonist ve onun ilk gecesi." |
| B3 | Laptop açılır. İlk satır, ikinci satır. |
| B5 | "Kapının arkasında ne var abi?" / "Masada başka biri. Kim olduğunu bilmiyorum." / "Gerçek bir lobi lazım: gece, ses kaydı, fotoğraf." |
| B13b | Mert lobinin fotoğrafını çeker. |
| B17 | Bölüm 2: çeviri yapan resepsiyonist, koltukta yaşlı adam, çocuk kitabı. Çıkar (`b_left_out`) ya da isimleri değiştir (`b_used`: Deniz, Sadık, tilki). |
| F2 | Yükleme %87. `b_left_out`: "Oyunda kapı hâlâ boş, ama artık bir anahtar deliği var." |
| C10 | Annesi: "kapı çizerdin". Mert gösterir ya da göstermez (`c_showed`). |
| F3 | Kaan: "Bora'yla gönderdik. Senin üç satırını da koydum." |
| A20 | "Olduğu kadarını gönder." |

### 1.2 Oyuncunun koridoru [KAYNAK: `doors.json`, `corridor.gd`]

| Kapı | Ses | An |
| --- | --- | --- |
| 200 TL | "Motor sesi. Bir klakson. Yağmur camlara vuruyor." | "Kırmızı ışık. Bir adam camını indiriyor. Elinde katlanmış bir 200 TL." |
| Son Mektup | "Bir kalem kâğıda sürtünüyor. Duruyor. Yeniden başlıyor." | "Bir masa. Yarım kalmış bir mektup: 'Sana hiç söylemedim ama—'" |
| Yanlış Kapı | "Bir televizyon açık. Biri alçak sesle 'teşekkür ederim' diyor." | "Biri kapıyı tutmuş, gülümsüyor. Arkasındaki karanlıkta başka biri bekliyor." |
| Bekleme Salonu (girilemez) | "Bir floresan cızırdıyor. Uzakta birinin adı okunuyor." | "Plastik sandalyeler. Bir kadın telefonunu elinde çevirip duruyor. Arayamıyor." |
| Boş Vardiya | "Telefon titrer." | "Pencerenin yanındaki koltukta yaşlı bir adam oturuyor. Gözü döner kapıda." |
| Son Tren (son) | "Bir anons. Raylardan gelen bir uğultu yaklaşıyor." | "Peronda tek bir bavul. Trenin kapıları açık. Kimse binmiyor." |

**Revizyon 3:** Yeni oyunda bu tablodaki kapılardan yalnızca Boş Vardiya baştan ışıklıdır. Öbürleri Mert'in oyunuyla yanar (§3). Metinleri değişmez.

**Kaynakta OLMAYAN:** BV metninde *Lobi*'nin bu koridor olduğu, ya da 0.4 hikâyelerini Mert'in yazdığı hiçbir yerde söylenmiyor. Bağ yeni bir karar; aşağıdakilerin hepsi öneri.

---

## 2. Story Bible değişikliği
- [KAYNAK] 01 §7: "Bağımsız bir hayat. Ortak karakter yok. Onay sonrası tartışılabilecek tek temas, koridorun hafıza katmanına eklenecek uzak bir otogar anonsu."
- **Senin kararınla değişiyor.** Önerdiğim yeni ifade (metni onaydan sonra Bible'a yazılır):
  - Boş Vardiya, koridoru yapan insanın hayatıdır. Mert'in oyunu bu koridordur.
  - İki katman karakter paylaşmaz. 0.4'ün kişileri BV'de, BV'nin kişileri 0.4'te görünmez.
  - Ama 0.4'ün kişileri, Mert'in yaşadıklarından **yapılmıştır**.
  - Tek doğrudan temas kapılardır.
  - Otogar anonsu Son Tren'in sesiyle birleşir (§4).

## 3. Yapı: oyuncu nereden başlar? (senin kararın: önce Mert)

**Karar:** Oyun Mert'in hayatıyla başlar. 200 TL, Son Mektup ve Yanlış Kapı, Mert oyununu geliştirmeden açılmaz; geliştirdikçe açılır. Oyuncu oynadığı oyunun Mert'in oyunu olduğunu zamanla keşfeder. Koridorun görüntüsü ve atmosferi korunur.

**Önerilen kuruluş [ÖNERİ · K-21 … K-25]:**

| Konu | Öneri |
| --- | --- |
| **Açılış** | Bugünkü açılış aynen: siyah, başlık, koridordaki menü, müzik, yürüyüş. Farkı yalnızca ışıkta: tek bir kapı yanar, Boş Vardiya. |
| **Öbür kapılar** | Çerçeveleri yerinde, karanlık ve sessiz. Yaklaşılabilir; yalnızca "Geri dön". |
| **İlk giriş** | Boş Vardiya'nın bugünkü ritüeli: "Telefon titrer." → arala → basılı tut → prolog |
| **Kapılar ne zaman yanar?** | Mert bir kapıyı bir B yaşanışında yapar → oyuncu ona oyun anında girer ve yaşar → kapı açılış koridorunda da yanar: yaşanmış haliyle, eşyasıyla. |
| **Kapının ardı** | 0.4'ün kendi hayatı: aynı JSON, aynı kartlar, aynı sonlar. Menü seçeneği ya da özet değil. |
| **Eski oyuncular** | 0.5 kaydı olanın koridoru olduğu gibi kalır. |

**Neden bu kuruluş Revizyon 2'deki "önce koridor" önerisinden güçlü [YORUM]:**
- Koridor yine ilk görülen şeydir; atmosfer kaybolmaz.
- Oyuncu koridoru boş haliyle tanır. Mert'in ekranında aynı koridoru gördüğünde, tanıdığı şey 0.4'ün içeriği değil, oyunun ilk dakikasıdır.
- "Kapılar hiç açılmayabilir" yalnızca Mert'in hayatlarında değil, bütün oyunda geçerlidir.

**Bedeli:** 0.4 içeriği ilk hayat B ise ~13 dakika, değilse 24–35 dakika sonra gelir (8. belge §3). Risk R17. **Revizyon 4 önlemi:** A ve C'de kapalı oyun anı; oyuncu ilk hayatta ~7/8 olasılıkla, ~11–14. dakikada Mert'in oyununda bir kapıyla karşılaşır (9. belge §4).

Başlangıçtan ilk kapıya kadar her adım: [ILK_KAPIYA_KADAR_DENEYIM.md](ILK_KAPIYA_KADAR_DENEYIM.md).

---

## 4. Tasarım soruları

### 4.1 Mert oyunu hangi hayat koşullarında geliştirebilir?
[YORUM] Kaynakta oyunun ilerlediği tek hayat B. Orada beş koşul birlikte var. Önerilen her yeni hayat bu koşullarla değerlendirilir:

| Koşul | B'de [KAYNAK] | Yoksa |
| --- | --- | --- |
| **Zaman** | Altı hafta yatak (B3) | A: iş, borç, ameliyat. Zaman yok. |
| **Açık bir ekran** | Laptop açılır (B3, Ç3) | C: çanta kapıda |
| **Biri daha** | Kaan geceleri çizer (B5). "Oyun ikimizin" (B16b). | Tek başına oyun durur (P1: üç yıl tek satır yok). |
| **Gerçek malzeme** | Lobi, Derya, Selim, kitap, kavşak (B5, B10–B13, B17) | Kapıların arkası boş kalır. |
| **Birine gösterilen bir şey** | Ç2'de Kaan'a verilen söz ya da K3'te gönderilen defter fotoğrafı: kaza olan iki yolun ikisinde de Mert o gece Kaan'a bir şey açmıştır. "Oyun ikimizin." (B16b). "Bir şey bitiyor." | A: Kaan'la arasında o gece açık bir şey kalmaz. Haftalar sonra "Olduğu kadarını gönder." |

| Hayat | Oyun gelişir mi? |
| --- | --- |
| A · FREN | Hayır. Yarım. `a_sent` ise Kaan'a "olduğu kadarı" gider. |
| B · EKRAN | Evet: altı haftada, yoğun |
| C · EV | Hayır. Çanta kapıda. "Üç satır" başvuruda. |
| D · MASA, E · YOL | Beklemede |

### 4.2 Oyunun gelişimi hangi kararlarla etkilenir?

| Karar | Etkisi |
| --- | --- |
| **Ç2 ve K3, Ç3** (kök) | Oyunun var olup olmadığını belirler. Ç2 ve K3 birlikte: çarpışma ya da kıl payı (`k_promised ≠ k_texted`). Ç3: yazı ya da sessizlik. |
| **B3, B5** (karar değil, an) | Laptop açılınca koridorun uğultusu. Kaan'ın sorusundan sonra ilk kapının sesi. |
| **B6** · kulaklık (`b_heard`) | Mert annesini duyarsa, Son Mektup kapısı yapılabilir hale gelir. Duymazsa kod ilerler ama o kapının bir anahtarı eksik kalır. |
| **B13** · "Durakta" / fotoğraf | Yanlış Kapı yapılır. İki taraf da yapar, ama başka malzemeyle: biri bir kapıyı açar (Mert bir kızı babasına yollar), öbürü bir fotoğraf alır. |
| **B16** · borç | 200 TL yapılır. İki taraf da yapar: paylaşılan borç ya da "Ama oyun ikimizin". |
| **B17** · gerçek insanlar | `b_used`: Son Mektup yapılır. Son Tren ortaya çıkar (çocuk kitabının treni oyunda kalır). Otel kapısının ardında Deniz ve Sadık. `b_left_out`: otel kapısı boş, bir anahtar deliği. Son Mektup yalnızca `b_heard` ile. |
| **A20** · dosya | `a_sent`: Kaan'a giden dosyada tek kapının sesi var (ağaçta işaret). |
| **C10** · laptop | `c_showed`: Annesi bir kapı çizimi görür (ağaçta işaret). Oyun yine yok. |

**İlke:** Kapıları kararlardan çok Mert'in **yaşadıkları** yapar. Kararlar bir kapının hangi malzemeden yapıldığını, ve sonuncusunun yapılıp yapılmadığını belirler. Hiçbir karar "doğru" değil:
- borcu tek başına taşımak da 200 TL'yi yapar;
- gerçek insanları çıkarmak da kendi kapısını açar (anahtar deliği).

### 4.3 200 TL, Son Mektup ve Yanlış Kapı hangi sırayla açılmalı?

**İlke:** Sıra sabit değil. Kapılar, Mert'in onları besleyen deneyimleri **yaşadığı sırayla** yapılır. Farklı hayatlar farklı sıralar verir.

**B'deki sıra:** Yanlış Kapı → 200 TL → Son Mektup.

| # | Kapı | Ses (duyulur) | Yapılır (girilebilir) | Neden bu sırada |
| --- | --- | --- | --- | --- |
| 1 | **Yanlış Kapı** | B5 (1.–2. hafta): "Kapının arkasında ne var abi?" | B13'ten sonra (3. hafta, perşembe gecesi) | Mert'in oyunu bir kapıdan ibaret. İlk yapılan kapı, kapının ardına ilk kez birinin girdiği hikâye. Masada gerçekten "başka biri" vardır: Derya. |
| 2 | **200 TL** | B11 (3. hafta): "Sarıda geçiyordum." | B16'dan sonra (4. hafta) | Kavşağın gerçeği söylendikten ve borç açığa çıktıktan sonra: kırmızı ışık, yağmur, para, bir baba. |
| 3 | **Son Mektup** | B12 (3. hafta): kitap, "Gece treni her istasyonda bir dakika durur." | B17'den sonra (5. hafta), `b_used` ya da `b_heard` ise | En son: bir babanın geç kalmış sözü. Mert'in kendi babasından mektup yok (01). Selim'in mektubu kitabın son sayfasında (B14b). Annesinin ameliyatı (B6). Son yapılan kapı, Mert'in en zor yazdığı. |

**0.4 ile uyumu [KAYNAK]:** 0.4'te Son Mektup, öbür iki hayatın izlerini okuyan hayattır (Zincir B, C, E). En son yapılması onu en zengin haliyle buluşturur.

**Seslerin yönü (Revizyon 3):** Oyuncu Mert'le başladığı için bu sesleri koridordan önceden bilmez. Ses önce Mert'in odasında duyulur, sonra o kapının ardından gelir. Tanınan, kapının sesi değil, Mert'in odasıdır. Tek istisna B3: koridorun uğultusu, oyuncunun ilk dakikadan bildiği ses.

**D'deki sıra:** D beklemede.

### 4.4 Her hikâye Mert'in hangi deneyiminden beslenir?
[YORUM] Kaynak bu bağları söylemiyor. Ama iki taraf da kaynakta duruyor:

| Koridordaki kapı | Mert'in hayatındaki kaynağı | Ortak damar |
| --- | --- | --- |
| **200 TL** | K4 kavşak: ıslak asfalt, sarı ışık, "korna yarıda kesilir". B11: "Sarıda geçiyordum." Bora'nın maaşları, kart borcu. Derya'nın tahsilat masası. 162 nafaka dekontu. | Bir ışıkta, yağmurda verilen ya da verilemeyen para. Bir babanın parayla söyleyemediği. |
| **Yanlış Kapı** | Kimsenin girmediği kapı (P1). "Masada başka biri." Derya'nın soyadından tanınması: "Kılıç", "Perşembe istemezsin herhalde" (01). Selim'in 21 yıldır her perşembe kapıda beklemesi. Mert'in her gece geç kalan scooter'ı. | Bir kapıda bekleyen biri. Bir yabancının tanınması. Son teslimatına geç kalan bir kurye. |
| **Son Mektup** | Kitabın son sayfasındaki mektup (B14b). İthaf: "Derya'ya, altı yaşına. Babası." Babasının 04:10'u: mektup yok, telefon yüzüstü. Annesinin ameliyatı. Gülten'in evi. | Geç kalan bir baba sözü. Bir evi boşaltan kız kardeş, bir kırmızı ışıkta oğul. |
| **Bekleme Salonu** (girilemez) | Babasının öldüğü gece. Gülten 02:00'de arıyor; Mert aramayı 05:00'te görüyor (03). Hastane. Otogar. | "Bir kadın telefonunu elinde çevirip duruyor. Arayamıyor." [YORUM] Mert'in bitiremediği tek kapı. |
| **Son Tren** | Selim'in kitabı: *Ayıcık ile Gece Treni*. "Gece treni her istasyonda bir dakika durur. Ayıcık her seferinde inip inmemeye karar verir." Otogar, 74, Sinop otobüsü. | Bin ya da binme. Oyunun sonu bir çocuk kitabından gelir. |
| **Boş Vardiya** | Lobi'nin ikinci bölümü (B17): çeviri yapan resepsiyonist, yaşlı adam, kitap | Mert'in oyununda adları değişmiş (Deniz, Sadık, tilki) ya da kapısı boş. Oyuncunun koridorunda ise Mert'in kendi hayatı. |

**Yaş yankıları [KAYNAK, iki taraf] [YORUM]:**
- Son Mektup'taki baba 60, Selim 61.
- Kız kardeş 28, Derya 27.
- Yanlış Kapı'daki kadın 29, Mert 29.

Hiçbiri birebir aynı kişi değil; hepsi bir yerden alınmış.

### 4.5 Oyuncu Mert'in oyununu oynarken dış katmanla nasıl duygusal bağ kurar?
1. **Zamanlama:** Her oyun anı, kapıyı besleyen dış sahnenin **hemen ardından** gelir. Oyuncu dış hayatın duygusunu içeri taşır.
   - Yanlış Kapı, Derya'nın babasının yanına gittiği (ya da gitmediği) gecenin ardından.
   - 200 TL, borcun konuşulduğu gecenin ardından.
   - Son Mektup, Mert'in gerçek insanları oyunda tutup tutmadığına karar verdiği haftanın ardından.
2. **Aynalar** (hiçbir metin değişmeden): İç hikâyeleri yaşarken oyuncu Mert'in hayatını tanır:
   - 200 TL'nin kırmızı ışığında kavşağı;
   - Yanlış Kapı'nın kapıda bekleyen adamında Selim'in perşembelerini;
   - Son Mektup'un mektubunda kitabın son sayfasını.
3. **Dönüş:** İç hayat bitince oyuncu Mert'in odasına döner. Sonraki dış ekranın metni değişmez, ama başka okunur.
   - Ö: Oyuncu 200 TL'den döndükten sonra B17'de Kaan sorar: "Bu çok iyi. **Nereden buldun?**" Oyuncu artık cevabı biliyor.
4. **Kendi izleri:** Oyuncunun koridorda kazandığı eşyalar (mendil, zarf, çiçek) Mert'in iç koridorunda, kapıların önünde durur. Oyuncunun geçmişi Mert'in oyununun içindedir.
5. **Mert'in yükü:** İç hikâyelerde kimse Mert değildir. Ama hepsi onun taşıdıklarından yapılmıştır: borç, kavşak, babasının gecesi, bir yabancının yüzü.

### 4.6 Oyunun tamamlanmadığı hayatlarda hangi kapılar kapalı kalır?

| Hayat / yaşanış | Yanlış Kapı | 200 TL | Son Mektup | Son Tren | Otel kapısı (iç koridordaki Boş Vardiya) | Bekleme Salonu |
| --- | --- | --- | --- | --- | --- | --- |
| A, `¬a_sent` | kapalı an (yazılmamış kapı) | yok | yok | yok | yok | yok |
| A, `a_sent` | kapalı an; ses | yok | yok | yok | yok | yok |
| C, `¬c_showed` | yalnızca ad ("üç satır") | yalnızca ad | yalnızca ad | yok | yok | yok |
| C, `c_showed` | ad, artı kapalı an: annesinin bastığı, oyuncunun da açamadığı kapı | ad | ad | yok | yok | yok |
| B, `b_used` | açık | açık | açık | var | Deniz ve Sadık (girilemez) | var, girilemez |
| B, `b_left_out` ve `b_heard` | açık | açık | açık | yok | boş, anahtar deliği | var, girilemez |
| B, `b_left_out` ve `¬b_heard` | açık | açık | **yok** | yok | boş, anahtar deliği | var, girilemez |

**Notlar:**
- C'deki "üç satır" yorumu [YORUM] şudur: Kaan'ın başvuruya koyduğu üç satır, üç hikâyenin tek cümlelik halleri. Metin bunu söylemez; ağaç yalnızca üç adı gösterir.
- Bekleme Salonu hiçbir hayatta açılmaz. Bu, bugünkü koridorda da girilemez olmasıyla örtüşür [KAYNAK]. [YORUM + açık soru] Ancak Mert'in hem oyunu yaptığı hem de babasının gecesiyle yüzleştiği bir hayatta açılabilir. Böyle bir hayat yok; aday E beklemede.
- Yeni oyunda bu tablodaki "yok", açılış koridorunda karanlık bir çerçeve demektir.
- **Kapalı an** [ÖNERİ · K-27]: Mert'in yarım oyunundaki tek kapı. Yapılmamış durumda çizilir; ritüelle yaklaşılır; aralanınca bugünkü "Kapı bundan fazla açılmıyor." Kapı hiçbir 0.4 hayatına açılmaz; dış koridora kapı eklemez (9. belge §4.2).

### 4.7 Dış hayatları yeniden oynamak iç kapıları nasıl etkiler?
1. **Kapılar hayat başınadır.** Her yaşanışın iç koridoru yalnızca o yaşanışın kararlarından ve yaşadıklarından hesaplanır.
   - Bir yaşanışta yapılmış kapı, başka bir yaşanışta kendiliğinden yapılmış olmaz.
   - [YORUM] Aynı Mert iki ayrı haftayı yaşamaz. Her hafta kendi oyununu yapar.
2. **Hiçbir şey kaybolmaz.** Yeni yaşanışta bir kapı yapılmazsa, eski yaşanışın kapısı arşivde açık kalır. Oyuncu o yaşanışa dönüp oradan girebilir.
3. **0.4 hayatları tektir.** Hangi yaşanışın hangi iç koridorundan girilirse girilsin, kapının ardındaki hayat aynıdır. Aynı arşive yazılır. Oyuncunun koridoru da aynı hayata açılır.
4. **Anlama geri alınmaz.** Oyuncu bir kez Mert'in ekranında koridoru tanıdıysa, sonraki yaşanışlarda da tanır. Anlaşılma aşamaları (§6) oyuncuya aittir, hayatlara değil.
5. **Oyuncunun koridoru birikir.** Oyuncunun Mert'in oyununda yaşadığı her kapı açılış koridorunda yanar. Sonraki hiçbir yaşanış o kapıyı söndürmez.

---

## 5. Oyun anı: akış

```mermaid
sequenceDiagram
  participant M as Dış: Mert'in odası (B)
  participant Q as Oyun anı
  participant K as İç koridor (Mert'in oyunu)
  participant H as 0.4 hayatı (aynı JSON)
  M->>Q: B16 biter (borç konuşuldu)
  Q->>K: Solma → kamera koridorun ortasında (ilk oyun anında: yalnızca kapının önünde)
  K->>K: Yalnızca bu yaşanışta yapılmış kapılar ışıklı
  K-->>M: "Geri dön" → oyun anı ağaçta bekler, hayat sürer
  K->>H: 200 TL kapısı → ses → "Arala" → "İçeri gir" (basılı tut)
  H->>K: Hayatın kendi sonu (metin aynen)
  K->>M: Eşiğe dön → solma → Mert'in odası
  M->>M: B17 sürer: "Bu çok iyi. Nereden buldun?"
```

- **Kayıt:** Dış hayat oyun anında beklemeye alınır. İç hayat ayrı kaydedilir. Uygulama kapansa da ikisi de kaldığı yerden sürer (6. belge §5).
- **Kadraj (K-24 (c), onaylandı V-14):**
  - İlk oyun anı (Yanlış Kapı): kamera yalnızca kapının önünde. Koridor görünmez. Ritüel kapının sesiyle başlar. "Geri dön" oyun anını ağaçta bekletir.
  - Yaşanan hayat bitince bugünkü dönüşle Mert'in iç koridorunda, sonra eşik ve oda (B15). Koridorun ne olduğu söylenmez. Seçeneklerin karşılaştırması: 9. belge §2; onaylanan deneyim: 10. belge §2.
  - Kapalı anlar (A, C) her zaman yalnızca kapının önünde.
  - Sonraki oyun anları: kamera koridorun ortasında. Oyuncu yürür, kapılara bakar, aralar; mekanik açılış koridoruyla aynı. Fark, yalnızca o yaşanışta yapılmış kapıların ışıklı olması.
- **Çıkış:** Koridorun eşiği; oyunun açılışında menünün durduğu yer. Oyuncu istediği zaman çıkar. Birden fazla kapıya girebilir. [YORUM] Oyuncunun oyuna başladığı yer, Mert'in ekranının önüdür. Bu söylenmez.
- **Ağaçtan giriş:** "Sonra" denen ya da kaçırılan oyun anları, yaşanış bittikten sonra Kavşak'ta o yaşanışın dalında durur. Oradan da girilir.

## 6. Anlaşılma merdiveni (sırayı oyuncu belirlemez, olaylar belirler)

| Aşama | Tetikleyici | Oyuncunun algıladığı | Kural |
| --- | --- | --- | --- |
| **0 · Tohum** | Açılış ve prolog | Tek ışıklı koridor; kapının sesi "Telefon titrer."; *Lobi*'nin kimsenin girmediği kapısı; P2'de aynı cümle; `kapi.acik`; "bir koridor"; kaza olan yollarda kavşakta yine "Telefon titrer." | Hiçbir şey vurgulanmaz. |
| **1 · Yankı** | B3, B5; A4; C2 | Mert'in odasında (A'da lobide, C'de çantada) koridorun uğultusu; B'de sonra bir televizyon | Ses var, alt yazı yok. |
| **2 · Sezgi** | İlk oyun anı (B14 sonrası) ya da kapalı an (A20'nin kararından önce; C10a) | Mert'in ekranında tek bir kapı. B'de odada duyulan ses o kapının ardında; A ve C'de kapı sessiz ve açılmıyor. Yaklaşma, oyunun başındaki yaklaşmanın aynısı. | Kadraj yalnızca kapı |
| **3 · Tanıma** | İlk oyun anının dönüşü (K-24 c, V-14) | Kadraj açılır: oyunun başladığı koridor. Yanlış Kapı'nın önünde oyuncunun kendi çiçekleri. | "Koridor" kelimesi BV metninde geçmez. |
| **4 · Ayna** | B17 sonrası; otel kapısı: `b_used` ya da `b_left_out` | Mert'in oyununda otel hikâyesi adları değişmiş ya da boş. Oyuncunun koridorunda aynı kapı Mert'in kendisine açılıyor. | Kimin koyduğu söylenmez. |
| **5 · Soru** | Hayat biter; oyuncu açılış koridoruna döner. | Açılışta karanlık olan kapılar yanıyor; önlerinde kendi eşyaları. | Cevap yok. |

**Erken açıklamama kuralları:**
- Prolog ve Kırılma'ya hiçbir yeni ipucu eklenmez. Kaynaktaki tohumlar yeter. K4'e eklenen "Telefon titrer." kaynakta zaten üç kez geçen bir cümledir ve bir ipucu değil, zincirin bir halkasıdır.
- 3. aşamadan önce Mert'in ekranında koridorun bütünü görünmez.
- Hiçbir karakter "bu oyun" demez. Kaan bile oyunun adını söylemez; kaynakta oyunun adı *Lobi*.
- THE UNCHOSEN adı Mert'in hayatında hiç yazılmaz. K-19.

## 7. "Ben şimdi kimin hikâyesini oynuyorum?"

Soru tek bir ekranda sorulmaz. Üç yerde kendiliğinden doğar:
1. **İç koridorda:** Mert'in oyununda otel kapısının ardında, adları değiştirilmiş bir resepsiyonist ve yaşlı bir adam vardır. Oyuncunun koridorunda aynı kapı Mert'e açılıyordu. O halde oyuncunun koridorundaki Boş Vardiya kapısını kim yaptı?
2. **0.4'ün içinde:** 200 TL'nin kırmızı ışığında, Son Mektup'un mektubunda, Yanlış Kapı'nın eşiğinde oyuncu Mert'in hayatını tanır. Bu hikâye Adam'ın mı, Kurye'nin mi, Mert'in mi?
3. **Son Tren'de:** Mert'in oyununun sonu, Selim'in kızına bıraktığı çocuk kitabının treni. Oyuncu trene biner ya da binmez; tıpkı kitaptaki ayıcık gibi.

**Bilerek cevapsız [KAYNAK ilkesi, 01]:** "Bazı sonuçlar hiç öğrenilmez."
- Oyuncunun elindeki oyunun Mert'in hangi yaşanışından geldiği söylenmez.
- Boş Vardiya kapısını kimin koyduğu söylenmez.
- Bekleme Salonu'nun neden hiç bitmediği söylenmez.

## 8. 0.4'ün korunması

| Konu | Önerim |
| --- | --- |
| 0.4 metinleri, JSON'ları, `world.json`, `doors.json` | Değişmez. |
| Koridor sahnesi | Görüntü, ses, ritüel ve metinler aynı. Değişen yalnızca kapıların ışığı: açılışta tek kapı; sonra oyuncunun Mert'in oyununda yaşadıkları (8. belge §5). İç koridor aynı sahnenin "Mert'in o yaşanışta yaptığı kadarı" modu. |
| 0.4 hayatlarının kendisi | Tam ve aynen oynanır; kısaltma, özet ya da menü seçeneği yok. İlk yaşandığı sırada öbür hayatların izlerini taşımayan hali; sonra 0.4 nedenselliği aynen. |
| `_after` metinleri | Yalnızca 0.4 hayatları sayılır; BV hayatı tetiklemez (8. belge §5.4). |
| Hayatlar arası nedensellik (Zincir A–E) | Aynen çalışır. Bayraklar her hayatın anı yaşanışından okunur (6. belge §4). |
| "Yaşanan kapı açılmaz" kuralı | Kalkar (K-15). Eşya, MEMORY ve Son Tren sayımı ilk yaşanışla kazanılır, kaybolmaz. |
| Son Tren | Oyuncunun koridorunda: bugünkü koşul. İç koridorda: yalnızca `b_used` yaşanışlarında var. Aynı koşulla açılır. K-05. |
| Boş Vardiya'nın Son Tren'e katkısı | Yok (`"finale": false`). |
