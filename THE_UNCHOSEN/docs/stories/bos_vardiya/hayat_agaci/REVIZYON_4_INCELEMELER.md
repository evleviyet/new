# 9 · Revizyon 4 İncelemeleri: Kazanın İki Kararı, Oyun Anı Kadrajı, Derya'nın Ayrışması, İlk Kapı Süresi

*Revizyon 4. Revizyon 5'te netleştirildi: 10. belge. K-24 (c) onaylandı. A'daki kapalı anın yeri "A20'den önce" değil, A20'nin metni ile kararı arasında (10. belge §4.2).*

Bu belge senin Revizyon 3 notlarına verdiğim dört cevabı tek yerde topluyor:
1. **K-01 kontrolü:** Söz verilen ve verilmeyen iki durumda kazanın ve kazasız hayatın nedensel akışı (§1).
2. **K-24 karşılaştırması:** İlk oyun anında tek kapı mı, koridorun tamamı mı (§2).
3. **Derya'nın B ve C hayatları:** Derya'nın kendi hayatında yaşadığı farklı olaylarla ayrışma (§3).
4. **İlk oyun-içi kapıya ulaşma süresi:** Oyuncuyu B'ye zorlamadan çözüm (§4).

Kod, oyun verisi, sahne metni, görsel ve ses değişmedi. Yeni metin gereken her yerde yalnızca işlev yazıldı.

**İşaretler:** [KAYNAK] Rev 02.2 metni ve onaylı belgeler · [ÖLÇÜM] veri üzerinde sayım · [YORUM] kaynaktan çıkarım · [ÖNERİ] onay bekleyen tasarım · [TAHMİN] ölçülmemiş süre ya da olasılık.

---

## 1. K-01 kontrolü: kaza iki kararın kesişiminde

### 1.1 Revizyon 3'teki sorun
Revizyon 3'te kazayı tek bir karar belirliyordu: Söz verildiyse kaza, verilmediyse kıl payı. [YORUM] Bu, "söz vermek kazaya yol açar" okumasına açıktı. Yeniden oynayan oyuncu kısa sürede "söz = kaza" kuralını öğrenir ve kazayı fiilen seçmiş olur. Bu da 2. belgenin 1. ilkesine aykırıdır: Oyuncu hiçbir zaman "kaza olsun / olmasın" seçmez.

### 1.2 Öneri: telefonun o gece kimde ne beklettiği
Kaynakta K3 zaten bir karttır ve telefona dokunur [KAYNAK K3]:
> Telefon şarjda. Kask kapının yanında.
> ◀ **Kask, anahtar, kapı** · ▶ **Nuri Bey'e yaz** (`k_texted`)

[ÖNERİ] Kaza, iki kararın **birlikte** belirlediği tek bir halkadan doğar: **Kaan'ın 23:39'da bir mesaj göndermesi.** Mesaj yalnızca Kaan ile Mert arasında o gece cevapsız kalmış bir şey varsa gelir:
- **Söz (Ç2)** Kaan'ı bekletir.
- **Telefonu eline almak (K3)** o bekleyişi ya kapatır ya da yenisini açar.

|  | **K3 ◀ Kask, anahtar, kapı**<br/>telefon cebe girer, açılmaz | **K3 ▶ Nuri Bey'e yaz** (`k_texted`)<br/>telefon elde |
| --- | --- | --- |
| **Ç2 ◀ "Koyacağım."**<br/>(söz yok) | **① KIL PAYI → A**<br/>Kaan bir şey beklemiyor; "Üç yıldır koyacaksın" ile konuşma kapanmıştı. Telefon yolda susar. | **② KAZA → B1**<br/>Telefon elindeyken Mert, defterdeki satırın fotoğrafını Kaan'a da gönderir: *masada başka biri.* Üç yıl sonra ilk gösterdiği şey. Kaan stüdyoda görür, 23:39'da cevap yazar. Telefon sarı ışıkta titrer. |
| **Ç2 ▶ Söz** (`k_promised`) | **③ KAZA → B1**<br/>Söz verilmiş, ses çıkmamış. Kaan 23:39'da sorar: "Abi yazdın mı?" Telefon sarı ışıkta titrer. | **④ KIL PAYI → A**<br/>Telefon elindeyken Mert Kaan'a da yazar: dosyayı vardiyada gönderecek. Kaan hemen cevap verir. **Titreşim kapıda gelir, kavşakta değil.** Yolda telefon susar. |

**Kural:** Kaza = söz ve K3'ün "uyuşmaması". Biçimsel olarak `k_promised ≠ k_texted`.
- Söz tek başına kazayı getirmez (④).
- Sözsüzlük tek başına kazadan korumaz (②).
- K3 tek başına da belirlemez; Nuri'ye yazmak "doğru" seçenek değildir (② ile ④).

### 1.3 Dört zincir, halka halka

Beş halka her hayatta aynıdır; yalnızca altıncı değişir.

| # | Halka | Kaynak | ① | ② | ③ | ④ |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Yağmur, ıslak asfalt | P4, K4 | ✓ | ✓ | ✓ | ✓ |
| 2 | Fikir gelir, yazı akar, saat kaçar | K1, K2 | ✓ | ✓ | ✓ | ✓ |
| 3 | Geç kalır; "Geçerim" | K3, K4 | ✓ | ✓ | ✓ | ✓ |
| 4 | Selim 23:40'ta çıkar; gözleri görmüyor | P8, A1, B2 | ✓ | ✓ | ✓ | ✓ |
| 5 | Derya kaldırımdan iner | P8b, K5 | ✓ | ✓ | ✓ | ✓ |
| 6 | **23:39'da Kaan'dan mesaj** | C2 | — | ✓ | ✓ | — (kapıda) |
| | **Sonuç** | A1 "bir karış" | **A** | **Kaza** | **Kaza** | **A** |

**① Söz yok, kask (A).** [KAYNAK] Bugünkü metnin en sade okuması. Kaan "Üç yıldır koyacaksın" der, kapatır. Mert yazar, geç kalır, telefonu cebine koyup çıkar. Kimse ondan bir şey beklemez. Nuri de aramaz: A4'te "Geç kalacaksan haber ver. Merak ediyorum." der; demek ki o gece aramamıştır [KAYNAK A4]. Fren bir karış önce tutar.

**② Söz yok, Nuri'ye yazar (kaza).** [ÖNERİ]
- Mert telefonu Nuri'ye yazmak için alır. K2'de "İlk defa bir şey akıyor." Defterdeki satır elinin altındadır.
- Söz vermemiştir; tam da bu yüzden hiçbir yük taşımadan bir fotoğraf gönderir. Üç yıldır ilk kez bir şey gösterir.
- Kaan bir süre sonra görür; heyecanla cevap yazar. Mesaj 23:39'a denk gelir.
- C2'deki **"Abi yazdın mı?"** burada "Sahneyi yazdın mı?" diye okunur [KAYNAK C2; YORUM].
- [YORUM] En "iyi" iki davranış, Nuri'ye haber vermek ve Kaan'a bir şey göstermek, kazayı getirir. Hiçbiri suç değildir.

**③ Söz verir, kask (kaza).** [ÖNERİ; Revizyon 3'teki zincir] Mert söz verir, yazar, geç kalır, telefona hiç dokunmadan çıkar. Söz cevapsız kalmıştır. Kaan 23:39'da sorar: "Abi yazdın mı?"

**④ Söz verir, Nuri'ye yazar (A).** [ÖNERİ]
- Telefon elindeyken Mert, Kaan'a da bir satır yazar: vardiyada gönderecek.
- Kaan hemen cevap verir; titreşimi Mert kaskı alırken duyar.
- Konuşma kapanmıştır; yolda telefon susar.
- [YORUM] Aynı titreşim, iki dakika önce ve kapının önünde. Zararsız.
- Sözün sonrası A'da kaynakta zaten var: A20'de *Lobi_son_SON*'da "hâlâ o üç satır" ve kaza gecesi başlanmış yarım bir sahne vardır. ◀ "Bu sefer de olmadı." ▶ "Olduğu kadarını gönder" [KAYNAK A20]. Bu hayatta A20, beş hafta ertelenmiş bir sözün kararı olur. Yeni metin gerekmez.

### 1.4 Sonraki ekranlarla tutarlılık [KAYNAK; hepsi bugünkü metin]

| Ekran | Koşul | ① | ② | ③ | ④ |
| --- | --- | --- | --- | --- | --- |
| A4 Nuri | `k_texted` | "Merak ediyorum." | — | — | "Yavaş gel dedim ben sana." |
| B1 kaldırım | `k_texted` | — | Nuri koşar gelir (onu bekliyordu) | Derya diz çöker | — |
| B8, C3c Derya'nın işi bulması | `k_texted` | — | kapıdaki ilan | tezgâhtaki ilan | — |
| B10 Derya'nın Mert'i tanıması | `k_texted` | — | "Ben Mert. Burada çalışıyordum." | "Kaldırımdaki ses." | — |
| C2 kırık ekran | — | — | Fotoğrafa gelen cevap | Söze gelen soru | — |
| C6 Gülten ve Derya | `¬k_texted` | — | — | "O gece kaldırımda yanındaydım." | — |
| A20 Kaan | — | İlk kez gönderme | — | — | Ertelenmiş sözü tutma |

- Bugünkü metindeki bütün `k_texted` varyantları dört hücrenin hepsinde anlamlı kalır. [ÖLÇÜM] B1'de iki varyant da kazayı varsayar; yani kaynak, kazanın `k_texted`'den bağımsız olduğunu zaten kabul ediyor.
- Hiçbir satır silinmez. Ölü satır yok.

### 1.5 Gereken değişiklikler (Faz 1'de metin önerisi olarak)
| Yer | Değişiklik |
| --- | --- |
| Ç2 · Söz (K1) | Revizyon 3'teki gibi; değişmez |
| **K3a** | İki yeni koşullu satır, ikisi de yalnızca işlev:<br/>⟨`k_promised`⟩ Mert Kaan'a da yazar; cevap kapıda gelir.<br/>⟨¬`k_promised`⟩ Mert defterin fotoğrafını Kaan'a gönderir. |
| **K4** | "Telefon titrer." satırının koşulu `k_promised` yerine **`k_promised ≠ k_texted`**. Cümle kaynakta zaten var (P2); yeni cümle yok. |
| Motor | Koşul bugünkü `any` / `all` / `not` ile yazılır (6. belge §2). Yeni operatör gerekmez. |

### 1.6 Olasılık ve ağaç
- [TAHMİN] Rastgele karar veren oyuncu için kaza olasılığı yine 1/2. İlk hayatın B olma olasılığı yine 1/4. Bu çözüm ilk kapı süresini değiştirmez; o konu §4'te.
- **Ağaçta:** K4 artık bir **kesişim düğümüdür.** Dört yol ona girer, iki yol çıkar. K3, ince dal olmaktan çıkıp Ç2 ile birlikte **kök düzeyine** yükselir (2. belge §3.1).
- **Yeniden oynama:** A'dan kazaya gitmek için iki karardan **herhangi biri** değiştirilir. Oyuncu tek bir anahtar öğrenmez; iki kararın ilişkisini ağaçta görür.
- **Hiçbir ekran bu bağı söylemez.** K3 kartının metni yol, saat ya da tehlike söylemez.

### 1.7 Elenen seçenekler
| Seçenek | Neden olmaz |
| --- | --- |
| Yalnızca söz (Revizyon 3) | Senin itirazın: kaza tek karara bağlı kalıyor; "söz = kaza" öğrenilir. |
| Yalnızca K3 (`k_texted` = kaza) | "Nuri'ye haber vermek kazaya yol açar." Sorumlu davranış cezalandırılmış gibi okunur. |
| İkisinden biri yeter ("veya") | Kaza 3/4, A 1/4 olur. ④'te Mert hem Nuri'ye hem Kaan'a yazmış, konuşmayı kapatmışken titreşimin gelmesi inandırıcı değil. |
| İkisi birden gerekir ("ve") | Kaza 1/4, B 1/8 olur. ③ (söz verip sessiz çıkmak) kazasız kalır; ama sözün en doğal sonucu orada. |
| Rastlantı | Ağaçta dönülecek bir karar kalmaz (2. belge ilke 1–3). |

---

## 2. K-24: İlk oyun anında tek kapı mı, koridorun tamamı mı?

Senin kararın için üç seçeneği yan yana koydum. Üçü de **yeni görsel istemez**; hepsi bugünkü koridor sahnesinin var olan kadrajlarını ve durumlarını kullanır [KAYNAK `corridor.gd`: `view_approach`, IDLE, MOVING, `_start_return`].

**(a) Tek kapı** (Revizyon 3 önerisi). Giriş: kamera Yanlış Kapı'nın önünde, `view_approach` kadrajı. Koridor görünmez. Dönüş: doğrudan Mert'in odası (B15).

**(b) Koridorun tamamı.** Giriş: kamera koridorun ortasında. Yanlış Kapı ışıklı, ötekiler karanlık (yapılmamış). Oyuncu yürür, kapıya yaklaşır. Dönüş: koridor, sonra Mert'in odası.

**(c) Melez: kapıdan gir, koridora dön** (yeni). Giriş (a) gibi. Yanlış Kapı bitince bugünkü dönüş kullanılır: ışık gözde, oyuncu **koridorun içinde** durur. Yaşanmış Yanlış Kapı'nın önünde çiçekler; öteki kapılar karanlık. "Arkanda bir kapı kapandı." Ardından eşik ve Mert'in odası.

### 2.1 Karşılaştırma
| Ölçüt | (a) Tek kapı | (b) Koridorun tamamı | (c) Kapıdan gir, koridora dön |
| --- | --- | --- | --- |
| **İlk izlenim** | Dar ve mahrem. Mert'in ekranında tek bir kapı; P1'deki "kimsenin girmediği bir kapı" gibi. | Geniş ve tanıdık. Oyuncu ilk dakikadaki koridoru hemen tanır. | Girişte (a) kadar dar; çıkışta (b) kadar geniş |
| **Gizem** | En yüksek. "Bu nerede?" sorusu açık kalır. | Düşük. Soru ilk saniyede cevaplanır. | Giriş boyunca yüksek; içeriği yaşadıktan sonra açılır. |
| **Keşfin anı** | Tanıma ikinci oyun anına kalır (B16 sonrası, ~+8 dk). | Tanıma ~13. dakikada, içerikten **önce** | Tanıma ~13 dk + Yanlış Kapı'nın süresi; içerikten **sonra**, kazanılmış olarak |
| **Merdiven** (2. belge §6) | Sezgi → (bekle) → Tanıma. Basamaklar ayrık. | Sezgi ile Tanıma tek anda birleşir; bir basamak kaybolur. | Sezgi girişte, Tanıma çıkışta. İki basamak tek oyun anında ama sırasıyla. |
| **Ritüelin bütünlüğü** | Yürüyüş yok; ritüel kapının önünde başlar. Kısaltılmış hissedebilir. | Tam ritüel: yürüyüş, uğultu, yaklaşma | Yürüyüş yok; ama dönüş ritüeli (ışık, "Arkanda bir kapı kapandı.") tam |
| **Açılış koridoruyla ayna** | Yok; ikinci ana kalır. | Güçlü: karanlık kapılar açılıştaki karanlık kapılarla aynı. | Güçlü ve anlamlı: karanlık kapılar artık "henüz yapılmamış" diye okunabilir, çünkü bir kapının yapılıp yaşandığını görmüştür. |
| **Yanlış okuma riski** | Kapı bir arayüz öğesi gibi okunabilir. | "Ana menüye mi döndüm?" B hayatından kopma hissi | Düşük: oyuncu bir hayattan döndüğünde zaten koridora döner; bu, alıştığı dönüş. |
| **İkinci oyun anına kalan** | Koridorun tamamı, çiçekler, 200 TL'nin ışığı | Yalnızca 200 TL'nin ışığı | **Büyüme:** Koridor tanıdık; ikinci anda yeni bir ışık yanmıştır. Mert'in koridoru büyüyor. |
| **Kapalı oyun anlarıyla uyum** (§4) | A ve C'deki kapalı anlar da tek kapı; B'deki ilk an onları tekrar eder. | A ve C'de koridoru göstermek çok erken olur; kadraj kural dışı kalır. | A ve C'de tek kapı; B'de çıkışta ilk kez koridor. Her hayat kendi basamağını ekler. |
| **Teknik** | `view_approach`; yeni durum yok | IDLE + MOVING; iç mod | `view_approach` + `_start_return`; ikisi de var |

### 2.2 Önerim: (c)
- Oyuncunun ilk dakikada gördüğü koridoru, Mert'in elinde ilk kez **bir hayatı yaşadıktan sonra** görür. [YORUM] Bu, "koridor Mert'le büyür" fikrinin ilk somut anıdır: bir kapı ışıklı, ötekiler henüz karanlık.
- Girişin mahremiyeti korunur. Keşif içerikten önce değil, sonra gelir.
- Kapalı oyun anlarıyla (§4) çakışmaz: A ve C'de oyuncu yalnızca kapıyı görür; koridoru ilk kez B'de, içerikten dönerken görür.
- Bugünkü dönüş metni, ritüeli ve sesi aynen kullanılır.

**Dikkat:** (c)'de dönüşte görünen koridor **Mert'in iç koridorudur**: yalnızca o yaşanışta yapılmış kapıları taşır. Oyuncunun dış koridoru değişmez (K-23, onaylandı). Boş Vardiya'nın kapısı iç koridorda karanlık bir çerçevedir; ötekilerden ayırt edilmez [ÖNERİ; Ayna aşaması bozulmasın diye].

**Senin kararın:** (a), (b) ya da (c). Karar Faz 3'ü etkiler; Faz 1 ve 2'yi etkilemez.

---

## 3. Derya'nın B ve C hayatları

### 3.1 Bugünkü benzerlik [ÖLÇÜM ve KAYNAK]
Derya'nın B ve C'deki çizgisi aynı iskeleti izliyor:

| Adım | B | C | Fark |
| --- | --- | --- | --- |
| İşi bulur | B8–B9 | C3c | Aynı iki varyant (`k_texted`) |
| Bankaya söylemez | B9 "İkinci iş yasak." | C3c "Bankaya söylemedi." | Yok |
| Babası masaya kitabı bırakır, "Gelen." | B12 | C15 | Yok (dünyanın sabiti) |
| Babasına seslenir mi? | B14 · `d_b_named` | C15 · `d_c_named` | **Tetikleyen başka:** B'de Mert'in "Durakta."sı, C'de Gülten'in "Sen de, kızım."ı |
| 214, "D 4. D 5." | B18b | C15a2 | Yok |
| Son sayfa | B14b | C15b | Metin birebir aynı |
| Beşinci hafta, iki zarf, kadro | B18 · `d_stayed` | C16 · `d_stayed` | Aynı kart (R16) |

[YORUM] Derya'nın iki hayatı, onun **kendi** hayatındaki olaylarla değil, Mert'in dünyasından gelen tetikleyicilerle ayrışıyor (Mert ya da Gülten). Senin tespitin doğru.

### 3.2 İlke: aynı Derya, iki ayrı korku
Bible Derya'ya iki gerçek risk veriyor; ikisi de bugün hiçbir hayatta patlamıyor [KAYNAK 01_STORY_BIBLE §Derya]:
1. **Bankada ikinci iş yasak.** Otel Lale'nin maaşları Derya'nın çalıştığı Otogar şubesinden yatar.
2. **Üç taksit gecikmiş kredi.** Personelin kendi bankasına gecikmesi disiplin konusu. Annesine "Hallettim" diyor.

**[ÖNERİ]** B'de birincisi, C'de ikincisi patlar. Hangisinin patlayacağını **Derya'nın kendi bir kararı** belirler: Nuri'nin işini **nasıl** kabul ettiği.

| | **B · bordro** | **C · elden** |
| --- | --- | --- |
| Görüşmede | "Borcum var." [KAYNAK B9] Nuri bir maaş avansı önerir; avans için kayda girmesi gerekir. Derya kabul eder. | "Borcunu söyledi." [KAYNAK C3c] Derya haftalık, elden ve kayıtsız çalışmak ister: "Bankaya görünmesin." |
| Neyi korur? | **Annesini.** Borç 90 günü geçmeden kapansın, eve hiçbir zarf gelmesin. | **İşini.** Şubesinden geçen maaş listesinde adı görünmesin. |
| Neyi riske atar? | İşini: adı Otel Lale'nin listesine girer. | Annesini: nakit kiraya ve ilaçlara gider, taksitler yine gecikir. |
| Karakterle uyum | Titiz; hesap yapar (B18a "Hesapladı.") | Titiz; şubeyi bilir (A7: ekibi otel çalışanlarını arar) |

- [YORUM] Aynı insan, aynı bilgiyle, iki hayatta iki farklı korkuya göre davranır. İki karar da onun özünden çıkar: başkasını korumak için kendini görünmez kılmak.
- Bu karar **oyuncunun kartı değildir.** Bir hayatın kendi olgusudur; ekranda tek bir işlev satırıyla görünür (B9 ve C3c'ye birer satır). Derya'nın ağacı açılırsa (Faz 4) karta dönüşebilir.
- **A ile tutarlılık [KAYNAK]:** A'da otel yok. Borç 94 güne varır; Derya kendi dosyasını kendi ekranında görür (A8). İhtarnameler çantasındadır (A18), çünkü akşamları evdedir. Yani: A'da borç **ekranda**, B'de ikinci iş **listede**, C'de yalan **evde** görünür olur.

### 3.3 B · EKRAN: Derya'nın işi
**Zincir [ÖNERİ]:**
1. Kaza haftası: işi bulur (B8, kaynak).
2. Görüşme: bordro ve avans (B9'a bir işlev satırı).
3. Birinci hafta: avansla gecikmiş taksitleri öder. Borç 90 güne varmaz; dosya tahsilata düşmez; eve zarf gelmez. Annesi hiçbir şey bilmez. (B9b'ye bir işlev satırı ya da hiç; ekranda gösterilmesi gerekmez.)
4. **Dördüncü hafta, yeni ekran (B14c):** Ay sonu. Otel Lale'nin maaş listesi şubeden geçer. Banu Hanım (A9a'daki amir) listede Derya'nın adını görür ve onu odasına çağırır.
5. **Yeni kart · Liste** (yalnızca işlev):
   - ◀ **Bir hata olduğunu söyler.** Bir "Hallettim" daha, bu kez işte. Bayrak yok. Banu Hanım şimdilik bırakır ama artık ona bakmaktadır.
   - ▶ **Doğrusunu söyler:** ikinci iş, borç, annesinin kirası. Bayrak: `d_b_owned`. Banu Hanım kuralı hatırlatır: ay sonuna kadar tek iş. Yapılandırma ya da iyilik **yoktur**; A9a'dan farkı budur.
6. **Beşinci hafta (B18, kaynak):** "Bankada amiri **ikinci kez** uyardı: *Ekranın başında uyuyorsun.*" [KAYNAK] Bugün ilk uyarı hiçbir yerde yok; yeni ekran onu verir. B18'in metni değişmez.
   - ¬`d_b_owned`: Derya yalanın bir hafta daha tuttuğunu bilir; kadro kararını yakalanmadan önce verir.
   - `d_b_owned`: Kadro kararı artık bir tercih değil, bir son tarihtir.
7. B18a (kadro): annesini arar; "Hangi otel?" [KAYNAK]. Annesi Otel Lale'yi **ilk kez burada** öğrenir. B'de anne çizgisi sona kadar kapalı kalır.

**B'nin Derya'sı:** İki işi, iki kimliği, tek bir masada çakışır. [YORUM] Mert'in B'si ekranın önünde bir şey bitirir; Derya'nınki ekranın önünde uyuyakalır.

### 3.4 C · EV: Derya'nın evi
**Zincir [ÖNERİ]:**
1. İkinci vardiyası, cuma (C3c, kaynak). Elden, kayıtsız çalıştığını söyleyen bir işlev satırı.
2. Gece üç, Gülten (C7, kaynak): ◀ "Para lazım." / ▶ anlatır (`d_c_opened`). Gülten: "Sen de, kızım." [KAYNAK C7a]
3. Nakit kiraya gider; taksitler yine gecikir; borç 90 günü geçer. İhtarname, kredinin kayıtlı adresine, eve gönderilir. Derya gündüz bankada, gece oteldedir. **Zarfı Nevin imzalar ve açar.**
4. **İkinci hafta, yeni ekran (C11d · DERYA · sabah):** Gece vardiyasından döner. Mutfak masasında açılmış bir zarf. Nevin sahneye çıkmaz ve konuşmaz [KAYNAK Bible; 4. belge §7]: yalnızca zarfın açıldığı ve annesinin onu beklediği görülür. Yeni bir Nevin sözü yazılmaz.
5. **Yeni kart · Zarf** (yalnızca işlev):
   - ◀ **"Hallettim."** Yine. Bankanın bir hatası olduğunu söyler. Bayrak yok. Yalan bu kez annesinin gözünün önünde söylenir.
   - ▶ **Her şeyi anlatır:** kredi, "Hallettim", gece işi ve **dekontlar**. Bayrak: `d_c_home`.
   - ⟨`d_c_opened`⟩ sağ tarafın etiketi Gülten'in "Sen de, kızım."ını yankılar; yeni cümle değil, var olanın anılması [ÖNERİ].
6. **Sonuç ekranı** (`d_c_home`): Annesinin tepkisi kaynakta zaten yazılı: C16'daki "Annesi ağlamış, kızmış, sonra çay koymuştu." [KAYNAK] Bu satırın **koşulu** `d_c_opened` yerine `d_c_home` olur; satır değişmez. Yeni ekran yalnızca anın kendisini gösterir; tepkiyi C16 anlatır.
7. **Üçüncü hafta, perşembe (C15, kaynak):** ⟨`d_c_home`⟩ bir işlev satırı: Annesi bu gece kızının nerede olduğunu biliyor. [YORUM] "Gelen benim." artık annesine karşı bir sır değildir. B14a'da aynı söz gizli söylenir.
8. **Beşinci hafta (C16, kaynak):** Nuri'nin itirafı: "O gece annene 'Gelmeyecek' diyen bendim." [KAYNAK]
   - ⟨`d_c_home`⟩ bir işlev satırı: Derya bunu eve, annesine götürecektir.
   - ⟨¬`d_c_home`⟩ bir işlev satırı: Bir sır daha. Bunu da kimseye söylemeyecek.
   - [YORUM] Mert'in C sonu: "Bir odada iki kişi aynı gerçeği biliyor; ya da biri bildiğini saklamaya devam ediyor." Derya'nın C'si aynı cümleyi kendi annesiyle yaşar.

**C'nin Derya'sı:** Yalan iş yerinde değil, evde çöker. Mert'in C'sinde Gülten şirket yalanını yakalar; Derya'nın C'sinde Nevin "Hallettim"i yakalar.

### 3.5 A'daki anne satırıyla çakışma
A18'de ⟨`d_a_told`⟩ "Annesine doğrusunu söyledi. Annesi bağırmadı, yalnızca 'Dekontları buldun demek,' dedi." [KAYNAK] C'nin yeni olayı bununla karışmamalı.

| | A · `d_a_told` | C · `d_c_home` |
| --- | --- | --- |
| Kim başlatır? | Derya; işte, Banu Hanım'ın sorusundan sonra (A9a "Annen biliyor mu?") | Nevin; evde, açılmış bir zarfla |
| Borç o an ne durumda? | Yapılandırılmış; sorun çözülmüş | Çözülmemiş; ihtarname masada |
| Nasıl görünür? | Dördüncü haftada geriye dönük, tek cümle | İkinci haftada, kendi ekranı ve kartıyla |
| Annesinin tepkisi | Bağırmaz; dekontları sorar | Ağlar, kızar, çay koyar (C16) |
| Ne değiştirir? | Çeviri ilerler (A18, F4) | Babasına seslenişin anlamı (C15) ve Nuri'nin itirafının nereye gittiği (C16) |

[YORUM] A'da gerçek, çözülmüş bir sorunun ardından gelen bir **itiraftır.** C'de çözülmemiş bir sorunun ortasında yakalanan bir **yalandır.** İkisi farklı sahne, farklı karar.

### 3.6 Ayrışmanın ölçeği: üç düzey
| Düzey | Neler | Yeni ekran | Yeni kart | Süreye etkisi [TAHMİN] |
| --- | --- | --- | --- | --- |
| **1 · Asgari** | B9 ve C3c'ye birer işlev satırı. C'ye kartsız bir ekran (zarf). C16 satırının koşulu. | 1 | 0 | +20 sn |
| **2 · Önerilen** | Düzey 1 + B14c "Liste" ve C11d "Zarf" kartları, sonuçları. C15 ve C16'ya birer koşullu işlev satırı. | B +3, C +3 | 2 | B ve C'ye ~+1 dk |
| **3 · Geniş** | Düzey 2 + F4'te "Ekran" ve "Ev" satırlarına yeni bayraklara göre birer koşullu satır | — | — | — |

**Önerim: Düzey 2.** Düzey 3 Faz 1'de ayrıca önerilir.

**Değişmeyenler:**
- Bütün mevcut sahneler ve satırlar. Yalnızca C16'daki bir satırın koşulu değişir.
- Selim'in perşembesi, kitap, "Gelen.", 214, "D 4. D 5.", son sayfa: dünyanın sabitleri.
- B18 ve C16 kartları ve `d_stayed`.
- Nevin sahneye çıkmaz, yeni bir sözü yazılmaz; tepkisi C16'daki mevcut satırla aktarılır. Kimse ölmez. Geçmiş değişmez (2. belge ilke 11).
- Hastane gecesi yine hiçbir hayatta yok [KAYNAK Bible §3].

**Yeni bayraklar:** `d_b_owned`, `d_c_home`. İkisi de veride bugünkü `d_b_stayed`, `d_c_stayed` gibi hayat önekli [ÖLÇÜM: `bos_vardiya.json`; belgelerde bunlar `d_stayed` diye anılıyor]. Bugünkü `k_texted` yedi düğümde okunuyor (K3, A4, B1, B8, B10, C3c, C6); C16'daki satır `d_c_opened` ile koşullu [ÖLÇÜM]. Yeni bir hayat yok; B ve C'nin yol sayısı ikiye katlanır (6. belge §9 testleri).

### 3.7 R16'ya etkisi
B18 ile C16 aynı kartı taşımaya devam eder. Ama kartın **ağırlığı** iki hayatta farklılaşır:
- B'de banka son tarih koymuştur (`d_b_owned`) ya da yalan bir hafta daha tutmaktadır.
- C'de annesi ya her şeyi biliyordur (`d_c_home`) ya da hiçbir şeyi.

[YORUM] Aynı soru ("Bankada kalıyorum." / "Kabul."), iki ayrı hayatın ucunda iki ayrı soru olur.

---

## 4. İlk oyun-içi kapıya ulaşma süresi

### 4.1 Sorun [TAHMİN; 8. belge §3]
| İlk hayat | Olasılık | İlk oyun-içi kapıya |
| --- | --- | --- |
| B | ~1/4 | ~13 dk |
| A | ~1/2 | ~24 dk (A biter, Kavşak'tan yeniden yaşar) |
| C | ~1/4 | ~25 dk |
| A, sonra C | — | ~35 dk |

- [TAHMİN] Rastgele oynayan oyuncunun ilk kapıya beklenen süresi ~21 dakika.
- Asıl risk süre değil, **bilgisizlik:** A ya da C'yi bitiren oyuncu Mert'in bir oyun yaptığını, o oyunun kapıları olduğunu ve onlara girilebileceğini hiç görmez. Neyi aradığını bilmeyen oyuncu B'yi aramaz.

### 4.2 Öneri: kapalı oyun anı
**[ÖNERİ · K-27]** A ve C'de, Mert'in yarım oyunu bir kez açılır. Oyuncu koridorun ritüeliyle tek bir kapıya yaklaşır; ama kapı açılmaz. Mert onu yazmamıştır.

Kapalı oyun anı **yeni bir durum değildir.** Bugünkü koridorda zaten var [KAYNAK `corridor.gd`]: Bekleme Salonu aralanır ve "Kapı bundan fazla açılmıyor." Yapılmamış kapı durumu da onaylandı (K-22).

| Hayat | Yer | Kaynaktaki dayanak | Ritüel | ~Dakika [TAHMİN] |
| --- | --- | --- | --- | --- |
| **C** | C10a içinde (`c_showed`) | Annesi oyunun kapısına basar: "— Açılmıyor. — Arkasını yazmadım. — Hiç yazmazdın." [KAYNAK] | Oyuncu kapıya yaklaşır, aralamaya çalışır: "Kapı bundan fazla açılmıyor." Sonra annesinin sözü. **Oyuncunun eli, annesinin parmağı.** | ~11 |
| **A** | A20'den önce | "*Lobi_son_SON*'da hâlâ o üç satır var. Bir de kaza gecesi başlanmış yarım bir sahne." [KAYNAK] | Kapı karanlık, sessiz (yapılmamış). Aralanınca "Kapı bundan fazla açılmıyor." Sonra A20'nin kartı: ◀ "Bu sefer de olmadı." ▶ "Olduğu kadarını gönder". | ~14 |
| **B** | Bugünkü oyun anı | — | Kapı açılır (Yanlış Kapı) | ~13 |

**Kurallar:**
- Kapalı oyun anı **yalnızca kapıyı** gösterir; koridoru hiçbir zaman (K-24'ün hangi seçeneği seçilirse seçilsin).
- Yeni alt yazı yok: yalnızca "Kapı bundan fazla açılmıyor." ve bugünkü düğmeler.
- Kapalı kapının sesi yok (K-22). [YORUM] Açılıştaki karanlık kapılar da sessizdi; oyuncu bu sessizliği tanır.
- Kapalı an dış koridora kapı eklemez (K-23). Ağaçta "yazılmamış bir kapı" olarak işaretlenir.
- ¬`c_showed`: C'de kapalı an yok. Çanta açılmaz; bu da bir anlamdır. Yerine C2'deki çantanın yanında koridorun uğultusu duyulur (ses anı, alt yazısız).
- **A'ya bir ses anı:** A4'te, kıl payının gecesi lobide: masanın altındaki laptoptan koridorun uğultusu (B3'teki ses anının eşi). Alt yazısız. [ÖNERİ; P9'da Mert oyununu bu masada yazıyordu, KAYNAK]

### 4.3 Etki [TAHMİN]
| İlk hayat | Olasılık | Mert'in oyununda ilk kapı ritüeli | İlk açılan kapı |
| --- | --- | --- | --- |
| B | 1/4 | ~13 dk (açık) | ~13 dk |
| A | 1/2 | **~14 dk (kapalı)** | ~24 dk |
| C, `c_showed` | 1/8 | **~11 dk (kapalı)** | ~25 dk |
| C, ¬`c_showed` | 1/8 | yalnızca ses (~9 dk) | ~25 dk |

- **Mert'in oyununda bir kapıyla karşılaşma:** ilk hayatta ~7/8 olasılıkla, ~11–14. dakikada. Bugün ~1/4.
- İlk **açılan** kapının süresi değişmez; ama A ya da C'yi bitiren oyuncu artık neyi aradığını bilir: Mert'in yazmadığı bir kapı. Kavşak'ta neyi değiştireceğine kendisi karar verir.
- **Oyuncu B'ye yöneltilmez.** Hiçbir ekran "B'yi dene" demez. Kapalı kapı yalnızca bir eksikliği gösterir.
- Yeniden oynama: A'dan sonra K3 ya da Ç2'den, C'den sonra Ç3'ten "Buradan yeniden yaşa". Hatırlanan ekranlar hızlı geçer. İlk açık kapıya ~7–9 dakikalık yeni içerik kalır.

### 4.4 Anlaşılma merdivenine etkisi
| Aşama | Revizyon 3 | Revizyon 4 |
| --- | --- | --- |
| 1 · Yankı | Yalnızca B (B3, B5) | **A, B ve C** (birer ses anı) |
| 2 · Sezgi | Yalnızca B'nin ilk oyun anı | **A ve C'nin kapalı anı** ya da B'nin ilk oyun anı |
| 3 · Tanıma | B'nin ikinci oyun anı | K-24'e göre: (c) seçilirse B'nin ilk oyun anının dönüşü |
| 4 · Ayna, 5 · Soru | Değişmez | Değişmez |

[YORUM] Sezgi artık her hayatta kazanılabilir; Tanıma ve sonrası yine yalnızca B'de. "Kapılar Mert oyununu geliştirdikçe açılır" (V-6) korunur: A ve C'de oyun gelişmez, kapı da açılmaz.

### 4.5 Elenen ve ertelenen seçenekler
| Seçenek | Durum | Neden |
| --- | --- | --- |
| İlk hayatı B'ye zorlamak; ilk kararları kilitlemek | Elendi | Senin kararın |
| B'yi daha olası yapmak (ağırlıklı kararlar) | Elendi | Kararlar oyuncunundur; olasılık ancak oyuncu rastgele seçerse anlamlıdır. |
| Gövdede (P9) kısa bir kapalı an: Mert "`kapi.acik = true`" yazarken kapı | **Ertelendi** | Her hayatta ~5. dakikada ritüel. Ama Rev 3'teki "Prolog'a ipucu eklenmez" kuralını bozar ve Sezgi'yi açılıştan hemen sonraya çeker. Faz 3 oyun testinde kapalı anlar yetmezse yeniden düşünülür. |
| Prolog'u kısaltmak | Elendi | Rev 02.2 metni değişmez. |
| Ana menüde 0.4 kapılarını açmak | Elendi | V-6 ve V-9 |

---

## 5. Bu belgede onay bekleyen kararlar
Ayrıntı: 7. belge §1.1.

| # | Karar | Önerim |
| --- | --- | --- |
| K-01 | Kaza nasıl doğar? | Ç2 · Söz **ve** K3: `k_promised ≠ k_texted` (§1) |
| K-24 | Oyun anı kadrajı | (c) Kapıdan gir, koridora dön (§2) |
| K-26 | Derya'nın B ve C ayrışması | Düzey 2: B'de liste, C'de zarf (§3) |
| K-27 | Kapalı oyun anı | A20 öncesi ve C10a'da; A ve C'ye birer ses anı (§4) |
