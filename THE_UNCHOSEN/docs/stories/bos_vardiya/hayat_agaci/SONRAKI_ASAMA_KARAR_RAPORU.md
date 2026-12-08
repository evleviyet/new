# Sonraki Aşama Karar Raporu (24. belge)

*İnceleme raporu. Dal `ccr-8c697fd2-kcgi60`, temel commit `b15a919`. Bu belge dışında hiçbir dosya değişmedi; kaynak metin, oyun verisi, kod ve kayıtlar olduğu gibi. Commit yok.*

*Etiketler: **[KAYNAK]** dosyada yazılı olan, **[KOD]** kodu okuyarak, **[ÖLÇÜLDÜ]** bu inceleme sırasında çalıştırılarak görülen, **[YORUM]** değerlendirme, **[BELİRSİZ]** kaynakta bulunmayan.*

---

## 0. Özet

| Konu | Bulgu | Karar sizde |
| --- | --- | --- |
| **Ö-6a** | "Derya gündüz şubede" ifadesi yalnızca onaylı öneri metninde (19. belge) ve prototip betiğinde geçiyor; `06_SCENES.md`'de ve oyun JSON'unda yok. B hayatının bütün kaynak metni Derya'nın işyeri için "banka" diyor; "şube" B'de hiç geçmiyor. "Bankada" kaynakla tutarlı ve K-55'in (Y-C) amacına daha uygun. Bedeli: B14c'nin ikinci satırındaki "şubeye" B'de öncülsüz kalıyor ve aynı ekran dizisinde "banka" iki kez geçiyor. | Ö-6a'yı kabul / ret / başka ifade |
| **Bildirimler** | Üç metin çalışıyor, ama yedi durumluk yoklamada **dört davranış sorunu** görüldü: (1) "Yeniden başla"dan sonra "Bir önceki kayıttan devam ediliyor." yazıyor; (2) yedekten açılıp yarım hayat da açılamazsa hayatın kaybı söylenmiyor; (3) daha yeni sürümün sağlam kaydı "okunamadı" diye gösteriliyor; (4) bildirim, oyuncu menüde "Başla"ya bastıktan sonra geliyor. Hiçbirinde ilerleme kaybı yok. | Metin seçimi; sorunların 0.5.x'te düzeltilip düzeltilmeyeceği |
| **İş sırası** | Önce: bildirim kararı → (gerekirse) 0.5.x ikinci düzeltme → cihaz doğrulaması → 0.5.1 yayın hazırlığı. Hikâye tarafı (Faz 1b) bunlardan bağımsız; Ö-6a kararını bekliyor. Faz 2 ve gerçek kayıt göçü en sonda, ayrı onayla. | Her adım ayrı onay |

---

## 1. Ö-6a — Derya'nın gündüz çalıştığı yer

### 1.1 İfadenin geçtiği yerler [KAYNAK]

`grep -rn "gündüz şubede"` (depo kökü, `b15a919`):

| Dosya | Satır | Niteliği |
| --- | --- | --- |
| `hayat_agaci/FAZ_1B_METIN_ONERILERI.md` (19. belge) §8.1 | 380 | **Onaylı öneri metni (Ö-6, V-50).** Tek gerçek yer. |
| `hayat_agaci/gece_calismasi/prototip/make_tree_story.py` | 64 | Prototip betiğinin kopyası; oyun verisi değil. |
| `hayat_agaci/FAZ_1B_NIHAI_DURUM.md` (21. belge) §3.1 | 119 | Çelişkinin kaydı (alıntı). |
| `hayat_agaci/GECE_CALISMA_RAPORU.md` | 184, 338 | Çelişkinin ilk bildirimi (alıntı). |
| `hayat_agaci/README.md` | 48 | Revizyon 19 notu (alıntı). |

**`06_SCENES.md`'de, `data/stories/bos_vardiya.json`'da ve `disa_aktarim/`'da geçmiyor.** B14c henüz uygulanmadı (21. belge, Ö-6 satırı: "Uygulanmadı"). Yani Ö-6a bugün oyuncunun gördüğü hiçbir metni değiştirmiyor; Faz 1b'de yazılacak metni belirliyor.

### 1.2 Sahne ve çevresi [KAYNAK]

B14c, B hayatında (EKRAN · kaza oldu, oyunu yaptı) dördüncü haftada yer alan yeni bir kart. Yeri: B14a ya da B14b'den (ve Yanlış Kapı oyun anından) sonra, B15'ten önce (19. belge §8.1, satır 405).

**Önce: B hayatında Derya'nın işini anlatan satırlar** (`06_SCENES.md`):

| Sahne | Satır | Metin |
| --- | --- | --- |
| B8 | 620 | "Üç taksiti gecikmiş bir kredi, yarım bir deneme çevirisi ve çantasında 162 dekont." |
| B9 | 625–626 | "— Gündüz ne iş yapıyorsun? / — **Bankada.** Tahsilat." |
| B9 | 634 | "**Bankaya** söylemeyecek. İkinci iş yasak." |
| B9b | 637 | "Gündüz **bankada**, gece burada. Haftada dört gece. Masa sessiz; çeviri gece ilerliyor." |
| Onaylı B9 (Ö-5‴ b) | 21. belge 33–46 (20. belge §5.4) | Aynı satırlar + "— Bir aylık avans verebilir misiniz? / — Veririm. Bordroya yazıyorum." Şube ya da maaşın hangi şubeden yattığı **söylenmiyor** (Ö-5, Ö-5′, Ö-5″ bu yüzden geri çekildi). |

**B14c (onaylı Ö-6, 19. belge 379–386; seçenekler 385–386):**
> Çeviri bu hafta yayınevine gidiyor. Derya gündüz **şubede**, gece masada.
> Otel Lale'nin maaş listesi **şubeye** gelir. Bir satırda: *KILIÇ, DERYA. Gece resepsiyonisti.*
> Banu Hanım listeyi onun masasına bırakır.
> — Bu sen misin? Yanlışlıksa düzelttir.
> ◀ "Hallettim." ⇢ B14d · "Benim. Geceleri orada çalışıyorum." ▶ ⇢ B14e

**Sonra:**

| Sahne | Satır | Metin |
| --- | --- | --- |
| B14d | 19. belge 388–393 | "— Hallettim. / Banu Hanım listeyi alır, gider. / … / Yalan bir hafta tutacak." |
| B14e | 19. belge 395–401 | "— Benim. … / — Kural belli. Ay sonuna kadar tek iş. / … / **Bankada** saklayacak bir şeyi kalmadı." |
| B18 | `06_SCENES.md` 757, 760 | "**Bankada** amiri ikinci kez uyardı." · ◀ "**Bankada** kalıyorum." |

### 1.3 Story Bible ve öbür kaynaklarla tutarlılık [KAYNAK]

| Kaynak | Satır | Derya'nın gündüz işi / "şube" ne demek |
| --- | --- | --- |
| Story Bible, Derya Kılıç | 137 | "Gündüz Yıldız Bank **tahsilat hattında** borçlulara borçlarını hatırlatır (09–18). Ekibi **Otogar şubesinin portföyünü arar**: esnaf, şoförler, otel çalışanları. Otel Lale'nin maaşları da **bu şubeden yatar**." |
| Story Bible, Otel Lale | 213 | "Maaşlar Yıldız Bank otogar şubesinden yatıyor." |
| `06_SCENES.md` A7 | 278 | "Gündüz Yıldız Bank'ın **tahsilat hattında** çalışıyor. Ekibi Otogar şubesinin müşterilerini arıyor." |
| `06_SCENES.md` A11a | 323 | Derya müşteriye: "**Şubeye gidin**, kart borcunu taksitli krediye çevirsinler." Şube, müşterinin gittiği yer. |
| `06_SCENES.md` A (d_a_helped) | 346 | Mert: "Geçen çarşamba **şubeye gitti**." |
| `06_SCENES.md` A | 398 | "Geçen hafta **bankadan arayan** kadın da 'Derya' demişti." |
| `04_CAUSAL_MAP.md` | 94 | "Derya'nın ekibi … yalnızca **Otogar şubesinin** portföyünü arıyor." |

**Sonuç [KAYNAK]:** Kaynakta "şube" hep müşterinin gittiği ve maaşların yattığı yerdir; Derya'nın oturduğu yer olarak hiç geçmez. Derya'nın işi "tahsilat hattı" ya da kısaca "banka"dır. B hayatı "şube" kelimesini hiç kullanmaz; B14c'nin iki satırı B'deki ilk "şube"ler olur.

**[BELİRSİZ]** Kaynak, tahsilat ekibinin **fiziksel olarak** nerede oturduğunu söylemez (şube binasında mı, ayrı bir çağrı merkezinde mi). 0.5.0 görsellerinde "çağrı merkezi" sahnesi var (`CHANGELOG.md` 0.5.0), metinde ise yok. A8'deki "Yan masada Ece mandalina soyuyor" (satır 287) bir ofis gösterir, binanın ne olduğunu söylemez. Banu Hanım'ın unvanı Bible'da yok; `05_CHOICE_MATRIX.md` satır 24 onu "amir" diye anar, B18 (satır 757) "Bankada amiri" der.

### 1.4 Değişikliğin sonuçları [YORUM]

**İşi:**
- "Şubede" Derya'yı gişe ya da şube çalışanı gibi gösterir; kaynaktaki tahsilat işini (telefonla borçlu aramak) bulanıklaştırır. "Bankada" B9'daki "Bankada. Tahsilat." cevabının devamıdır; yeni bir şey söylemez.

**Konumu:**
- "Şubede" Derya'yı Otogar şubesine, yani otelin ve otogarın birkaç adım ötesine yerleştirir. Bu kaynakta olmayan bir olgu olur: Derya'nın gündüz otogarda olduğu. Mert'in ya da otel çalışanlarının gündüz onu görebileceği çağrışımını da getirir.
- "Bankada" konum söylemez; kaynağın belirsizliğini (§1.3) korur.

**Sahne mantığı ve K-55:**
- "Şubede" ile ikinci satır ("liste şubeye gelir") kendiliğinden kapanır: liste Derya'nın bulunduğu yere gelmiş olur. Bu, K-55 kararında (V-54) reddedilen şeyi, yani listenin Banu'ya nasıl ulaştığına dair örtük bir banka işleyişini, tek kelimeyle geri getirir.
- "Bankada" ile ikinci satır, bankanın başka bir yerinden söz eder. Listenin şubeden Banu'nun eline nasıl geçtiği açık kalır. K-55 (Y-C) tam olarak bunu istiyor: boşluk açıklanmadan kalır, Faz 3'te gözlenir (R47).

**Oyuncunun bildiği:**
- **[YORUM]** BV'de FREN / EKRAN / EV istenen sırayla oynanır (`CHANGELOG.md` 0.5.0). B'yi A'dan önce oynayan oyuncu A7'deki "Otogar şubesinin müşterileri" satırını görmemiştir. Onun için "şubeye" kelimesinin B'de hiçbir öncülü yok; prologdan yalnızca "Yıldız Bank" adını bilir (`06_SCENES.md` 55). "Şubede" bu oyuncuya tutarlı ama yanlış bir resim verir. "Bankada" doğru ama eksik bir resim verir. Faz 3'te gözlenecek olan bu eksikliktir.

**Dil:**
- "Bankada" aynı kart dizisinde iki kez geçer: B14c'nin ilk satırı ve B14e'nin son satırı ("Bankada saklayacak bir şeyi kalmadı."). Arada iki ekran var. Bu, B9b → B14c yankısına ek bir tekrar. Kasıtlı yankı ya da gereksiz tekrar olarak okunabilir; ölçülmedi.
- Kelime sayısı ve satır uzunluğu aynı. Ekrana sığma etkisi yok.

**Veri ve kod:**
- Yok. Bayrak, koşul, akış ve kayıt değişmez. K-56 (`b_list_seen`) yalnızca B14c'nin yaşanıp yaşanmadığına bakar, metnine bakmaz.

### 1.5 Seçenekler

| Seçenek | Metin | Kaynakla | K-55 ile | Not |
| --- | --- | --- | --- | --- |
| **(a) Ö-6a** | "Derya gündüz **bankada**, gece masada." | Tutarlı (B9, B9b, B18 ile aynı kelime) | Uyumlu: boşluk açık kalır | "Banka" B14e ile tekrar eder |
| (b) Onaylı hâli korumak | "Derya gündüz **şubede**, gece masada." | Çelişkili (Bible 137, A7 278) | Boşluğu örtük olarak kapatır | Yeni olgu: Derya şubede çalışır |
| (c) Satırı kısaltmak | "Çeviri bu hafta yayınevine gidiyor." (ikinci cümle düşer) | Çelişki kalkar | Uyumlu | B9b'nin "Gündüz bankada, gece burada" yankısı kaybolur; yalnızca karşılaştırma için |

"Hatta" gibi kaynağın "tahsilat hattı"ndan türeyen bir kelime Türkçede "hatta" bağlacıyla karışır; önerilmez.

**Değerlendirme [YORUM]:** Kaynağa sadakat ve K-55 açısından (a) en az değişiklikle çelişkiyi kaldırıyor. (b) kaynakta olmayan bir olgu ekliyor. (c) çelişkiyi kaldırıyor ama onaylı metinden bir cümle siliyor. Bu bir öneri değil, karar sizin; Ö-6a onaylanmış sayılmadı ve hiçbir yere uygulanmadı.

**Onaylanırsa etkilenecek yerler:** 19. belge satır 380 (onaylı metin kaydı), Faz 1b'de `06_SCENES.md` B14c ve JSON (`bv_build.py` ile). Prototip betiği (`make_tree_story.py` 64) isteğe bağlı.

---

## 2. Bozuk kayıt bildirimleri

### 2.1 Metinler [KOD]

`scripts/save_manager.gd`, `b15a919`. Koridorda `_show_caption(başlık, alt satır)` ile bir kez gösterilir, 6 saniye sonra söner (`corridor.gd` 209–220).

| # | Başlık | Alt satır | Kod |
| --- | --- | --- | --- |
| **N1** | Kayıt okunamadı. | Dosya silinmedi, yanına saklandı. | `save_manager.gd` 93–94 |
| **N2** | Son kayıt okunamadı. | Bir önceki kayıttan devam ediliyor. | `save_manager.gd` 89–90 |
| **N3** | Yarım kalan hayat açılamadı. | Kayıt dosyası silinmedi, yanına saklandı. | `save_manager.gd` 80–81 |

### 2.2 Yoklama [ÖLÇÜLDÜ]

Bu inceleme için geçici klasörde, ayrı XDG kullanıcı klasörüyle yedi durum çalıştırıldı (Linux, Godot 4.7, `b15a919` kodu, depo değişmedi). Betikler geçici çalışma klasöründe (`inceleme/notice_probe.gd`, `inceleme/run.py`); depoya eklenmedi.

| Durum | Dosyalar | Menü | Seçilen | Görülen bildirim | Diskte sonra |
| --- | --- | --- | --- | --- | --- |
| Hepsi bozuk | save.json yarım | "Başla" (Devam yok) | Başla | N1 | save.broken.*.json + yeni save.json |
| Yedekten, devam | save.json bozuk, save.bak iki hayat | Devam + Yeniden başla | Devam | N2 | save.broken + save.json (yedekteki ilerleme) + save.bak |
| **Yedekten, yeniden başla** | aynı | Devam + Yeniden başla | **Yeniden başla** | **N2: "Bir önceki kayıttan devam ediliyor."** | save.broken + yeni save.json + save.bak (kurtarılan ilerleme) |
| tmp'den, devam | save.json boş, save.tmp iki hayat | Devam + Yeniden başla | Devam | N2 | save.broken + save.json |
| Hayat açılamadı | save.json geçerli, düğüm yok | Devam + Yeniden başla | Devam | N3 | save.broken (kopya) + save.json |
| **Bozuk + hayat açılamadı** | save.json bozuk, save.bak'ta düğüm yok | Devam + Yeniden başla | Devam | **N2** (N3 görünmüyor) | iki save.broken + save.json + save.bak |
| **Yeni sürüm (v99)** | save.json sağlam ama `version: 99` | "Başla" | Başla | **N1** | save.broken (v99, aynen) + yeni save.json |

### 2.3 Her bildirim

**N1 — "Kayıt okunamadı. / Dosya silinmedi, yanına saklandı."**
- **Ne zaman:** save.json, save.tmp ve save.bak'ın hiçbiri okunamaz ya da geçersizdir (boş, yarım, JSON değil, yanlış tür, **daha yeni sürüm**). Oyun boş açılır. [KOD 92–94; ÖLÇÜLDÜ]
- **Oyuncu ne anlamalı:** Önceki ilerlemesi bu oyunda açılmayacak; yeni bir oyun başlıyor; dosya diskte duruyor.
- **İlerleme korunuyor mu:** Oyunda hayır. Diskte evet: `save.broken.<zaman>.json`, sonraki kayıtlarla ezilmez. Oyun içinden geri yüklenemez.
- **Yanlış güvence / gereksiz korku [YORUM]:**
  - "Silinmedi" oyuncuya ilerlemenin geri gelebileceğini düşündürebilir; oyun içinde buna bir yol yok. Android'de oyuncu uygulama klasörüne ulaşamaz. **Yanlış güvence riski var.**
  - "Yanına" belirsiz: neyin yanına?
  - Yeni sürüm (v99) kaydı bozuk değil, yalnızca bu sürümden yeni. "Okunamadı" bozulma izlenimi verir. **Gereksiz korku riski var** (R54).
  - Zamanlama: bildirim oyuncu "Başla"ya bastıktan ve koridora yürüdükten sonra gelir. Menüde yalnızca "Başla" görünür; oyuncu neden "Devam" olmadığını bilmeden yeni oyuna girer. Dosya bundan zarar görmez (önceden kenara alınmıştır).

**N2 — "Son kayıt okunamadı. / Bir önceki kayıttan devam ediliyor."**
- **Ne zaman:** save.json okunamaz; save.tmp ya da save.bak okunur. [KOD 82–91; ÖLÇÜLDÜ]
- **Oyuncu ne anlamalı:** Bir önceki kayıt noktasından devam ediyor; en son kararı ya da en son birkaç kararı yeniden yaşayabilir.
- **İlerleme korunuyor mu:** Büyük ölçüde evet. save.bak'tan açılırsa en son yazımdan bir önceki durum; save.tmp'den açılırsa genellikle en son yazımın kendisi (tmp geri okunarak doğrulanmış ve yerine konamamış yazımdır). Bozuk save.json saklanır.
- **Yanlış güvence / gereksiz korku [YORUM]:**
  - Ölçü olarak doğru, ton olarak sakin.
  - **Yanlış bilgi 1:** Oyuncu menüde "Yeniden başla"yı seçerse de aynı metin çıkıyor: "Bir önceki kayıttan devam ediliyor." Oysa yeni oyun başlamıştır. `new_game()` bildirimi temizlemiyor (`save_manager.gd` 97–102), `_walk_in` onu gösteriyor (`corridor.gd` 171). [ÖLÇÜLDÜ]
  - **Eksik bilgi 2:** Yedekten açılan kayıttaki yarım hayat da açılamazsa N3 atanır ama hemen ardından N2 onu ezer (`save_manager.gd` 80–81 sonra 88–90). Oyuncu yarım hayatın kaybolduğunu öğrenmez. [ÖLÇÜLDÜ]
  - tmp'den açıldığında "bir önceki" ifadesi biraz kötümser; kayıp çoğu zaman yok. Zararsız.
  - Zamanlama: kurtarılan kayıtta süren bir hayat varsa "Devam" doğrudan o hayata götürür; bildirim hayat bitip koridora dönülünce gelir (23. belge §8). İlerleme kaybı yok, yalnızca geç söyleniyor.

**N3 — "Yarım kalan hayat açılamadı. / Kayıt dosyası silinmedi, yanına saklandı."**
- **Ne zaman:** Kayıt okunur, ama süren hayat sürdürülemez (hikâye dosyası yok ya da kayıttaki düğüm artık hikâyede yok; ör. içerik değişikliği, R55). [KOD 75–81; ÖLÇÜLDÜ]
- **Oyuncu ne anlamalı:** Kapılar ve bitirdiği hayatlar duruyor; yarıda bıraktığı hayat baştan başlayacak.
- **İlerleme korunuyor mu:** Kapılar, yaşanmış hayatlar ve final durumu evet. Yarım hayatın içindeki ilerleme oyunda hayır; dosyanın o anki kopyası diskte. Kapı `completed: false` kaldığı için yeniden girilebilir (`corridor.gd` 322, `door.gd` 75) [KOD; yeniden giriş bu yoklamada çalıştırılmadı].
- **Yanlış güvence / gereksiz korku [YORUM]:**
  - "Açılamadı" doğru; ama oyuncunun en çok bilmek istediği şey, öbür hayatların ve kapıların durduğu, söylenmiyor. **Gereksiz korku riski var:** oyuncu her şeyin gittiğini sanabilir.
  - "Silinmedi, yanına saklandı" N1'deki yanlış güvence riskini taşır.

### 2.4 Alternatif metinler [ÖNERİ]

Mevcut metinler değiştirilmedi. İki satırlık biçim ve koridorun sakin dili korundu; teknik dosya adı yok.

| # | Mevcut | Öneri A (kısa) | Öneri B (daha açık) |
| --- | --- | --- | --- |
| N1 | Kayıt okunamadı. / Dosya silinmedi, yanına saklandı. | **Önceki kayıt açılamadı.** / **Yeni bir başlangıç. Eski dosya cihazda duruyor.** | **Önceki kayıt bu sürümde açılamadı.** / **Silinmedi; ama buradan devam edilemiyor.** |
| N2 | Son kayıt okunamadı. / Bir önceki kayıttan devam ediliyor. | **Son kayıt açılamadı.** / **Bir önceki kayıttan devam ediyorsun.** | **Son kayıt açılamadı.** / **Bir önceki kayıttan devam. Son kararın kaybolmuş olabilir.** |
| N3 | Yarım kalan hayat açılamadı. / Kayıt dosyası silinmedi, yanına saklandı. | **Yarım kalan hayat açılamadı.** / **Kapılar ve yaşadığın hayatlar yerinde.** | **Yarım kalan hayat açılamadı; baştan girilebilir.** / **Kapılar ve yaşadığın hayatlar yerinde.** |

- **N1 B** v99 durumuna ("bu sürümde") de uyar; bozuk dosya için de yanlış değildir.
- **N2 A/B** yalnızca "Devam" seçildiğinde doğrudur. "Yeniden başla" seçildiğinde **hiçbir N2 metni doğru değildir**; sorun metinde değil davranışta (§2.3, yanlış bilgi 1).
- **N3 A/B** dosyadan söz etmez; oyuncunun yapabileceği tek şeyi (kapıya yeniden girmek) ve korunanı söyler.
- Hitap: koridorun öbür metinleri ikinci tekil şahsa çoğunlukla girmez ("Bir kapıya dokun." emir kipi). "Devam ediyorsun / yaşadığın" bu dili biraz kişiselleştirir; karar sizde.

### 2.5 Metinden bağımsız davranış bulguları [ÖLÇÜLDÜ]

İlerleme kaybı yok; ancak oyuncuya yanlış ya da eksik bilgi veriliyor. **Hiçbiri düzeltilmedi** (mevcut kayıt güvenliği düzeltmesi değiştirilmeyecek). Düzeltme isterseniz 0.5.x'in ikinci küçük adımı olur (§3, G-2).

| # | Bulgu | Ne olmalı [YORUM] | Etki |
| --- | --- | --- | --- |
| D-1 | "Yeniden başla"dan sonra N2 gösteriliyor. | `new_game()` bildirimi temizlemeli. | Yanlış bilgi |
| D-2 | Bozuk save.json + yedekteki yarım hayat açılamıyor: N2, N3'ü eziyor. | İkisi birlikte söylenmeli ya da N3 öncelikli olmalı. | Eksik bilgi |
| D-3 | Daha yeni sürümün kaydı N1 ile "okunamadı" diye gösteriliyor. | Ayrı metin ("bu sürümden yeni"). Dosya zaten korunuyor (18. belge Sürüm 2 §2.1: yeni sürüm salt okunur). | Gereksiz korku |
| D-4 | N1 menüde değil, "Başla"dan sonra çıkıyor. | Menüde, "Başla"dan önce gösterilmeli. | Zamanlama |

**Belge tutarsızlığı:** 23. belge §8'de iki farklı satır **R53** numarasını taşıyor (güç kesintisi ve Windows yeniden adlandırma). 7. belgede R53 ikisini tek satırda topluyor (satır 187). İçerik çelişmiyor; numaralandırma düzeltilmeli. Düzeltilmedi.

---

## 3. Sonraki aşamanın iş sırası

### 3.1 23. belge §10'un incelenmesi [YORUM]

§10 beş adım öneriyor: (1) 0.5.1 yayın hazırlığı, (2) cihaz doğrulaması, (3) kayıt testlerini kalıcı yapmak, (4) Faz 1b, (5) Faz 2.

- **Sıra sorunu:** Yayın hazırlığı (1) cihaz doğrulamasından (2) önce. Windows ve Android'de doğrulanmamış bir kayıt düzeltmesini yayına hazırlamak R53'ü oyuncuya taşır. Doğrulama önce gelmeli.
- **Eksik:** §2.5'teki bildirim bulguları ve metin kararı §10'da yok. Bunlar yayından önce karara bağlanmalı; yoksa 0.5.1 bilinen yanlış bir metinle çıkar.
- **Eksik:** Testlerin kalıcı hâle gelmesi (3), sonraki her kayıt değişikliğinin ön koşulu; D-1…D-4 düzeltmesinden önce yapılırsa o düzeltme de bu testlerden geçer.
- **Doğru:** Faz 1b'nin (4) kayıt işinden bağımsız olması; Faz 2'nin (5) en sona ve gerçek kayıt göçünün ayrı onaya bırakılması.

### 3.2 Sınıflandırma

**Ön koşullar** (başka işe başlamadan)

| # | İş | Bağımlılık | Beklenen çıktı | Doğrulama |
| --- | --- | --- | --- | --- |
| Ö-K1 | Bildirim kararı: metin (§2.4) ve D-1…D-4'ün 0.5.x'te düzeltilip düzeltilmeyeceği | Bu rapor | Karar kaydı (V-55) | 7. belgede karar satırı |
| Ö-K2 | Gerçek oyuncu kayıtlarının güncel yedeğinin varlığını doğrulamak (okumadan: yalnızca yedeğin varlığı ve özeti) | — | Yedek klasörünün yeri ve SHA özeti | Özet, 23. belgedeki `ae220ecb…` ile karşılaştırılır |
| Ö-K3 | 23. belge §8'deki çift R53 numarası | — | R53a / R53b ya da 7. belgeyle aynı tek satır | Belge farkı |

**Karar bekleyen işler** (açık onayınız gerekir)

| # | Karar | Seçenekler | Neye bağlı | Ne açar |
| --- | --- | --- | --- | --- |
| K-60 *(öneri)* | Ö-6a | (a) bankada · (b) şubede · (c) cümle düşer (§1.5) | — | Faz 1b metin listesinin son hâli |
| K-61 *(öneri)* | Bildirim metinleri | Mevcut · A · B · karışık (§2.4) | — | G-2 |
| K-62 *(öneri)* | D-1…D-4 düzeltmesi | Hepsi · yalnızca D-1, D-2 · hiçbiri (bilinen risk olarak kalır) | K-61 | G-2 |
| K-04 | Story Bible §7 ifadesi | 7. belge satır 82 | — | R-2 |
| K-18, K-20 | İç koridor (otel kapısı, eşyalar) | 7. belge 129, 131 | — | Faz 2 sonrası |

**Güvenli teknik işler** (hikâye metnine ve gerçek kayıtlara dokunmaz)

| # | İş | Bağımlılık | Beklenen çıktı | Doğrulama |
| --- | --- | --- | --- | --- |
| G-1 | Kayıt testlerini kalıcı yapmak: `save_probe.gd`, `run_tests.py`, bildirim yoklaması `tools/` altına; yollar depoya göre | — | `tools/test_save_safety.*`; tek komutla çalışır | 69/69 + 7 bildirim durumu; mevcut takımlar değişmeden geçer |
| G-2 | 0.5.x ikinci küçük adım: seçilen metinler + seçilen D-düzeltmeleri | Ö-K1, K-61, K-62, G-1 | `save_manager.gd` / `corridor.gd` küçük farkı | G-1 testleri; §2.2 tablosundaki yedi durum beklenen metni gösterir; kill -9 tekrar |
| G-3 | Cihaz doğrulaması: Windows, Android, Web | G-1 (G-2 yapılacaksa ondan sonra) | Her platform için `crash`, `formats`, `finale` sonuçları; gerçek cihazda kayıt sırasında kapatma | 23. belgeye ek tablo; geçmeyen her test açıkça yazılır. **Bu ortamda yapılamaz**: Windows makinesi ve Android cihaz gerekir |
| G-4 | 0.5.1 yayın hazırlığı: `project.godot` sürümü (şu an `0.5.0`, satır 13), `CHANGELOG.md`, dışa aktarımlar | G-3 | Sürüm notu; derlemeler | Mevcut takımlar; dışa aktarılan derlemede v1 kaydıyla açılış |
| G-5 | Faz 2 hazırlığı, oyuna bağlamadan: kayıt v2 kodu ayrı dosyada, yalnızca test kayıtlarıyla (18. belge Sürüm 2, Ö-1…Ö-7) | G-1 | Ayrı modül + test takımı | 18. belge §11'deki test gereksinimleri; gerçek kayıt yok |

**Riskli işler** (ayrıca onay gerektirir)

| # | İş | Neden riskli | Bağımlılık | Beklenen çıktı | Doğrulama |
| --- | --- | --- | --- | --- | --- |
| R-1 | **Faz 1b uygulaması:** yedi onaylı metin (+ K-60 sonucu), Kavşak'ın kaldırılması (K-52), K4 düz koşul (K-57) | `06_SCENES.md` ve oyun JSON'u değişir; `bv_build.py` çalışır | K-60; `06_SCENES.md` ve JSON yedeği | Güncel `06_SCENES.md`, JSON | 19. belge §12 denetimleri, `bv_check`, `narrative_check`, `bv_fit_check`, `test_bos_vardiya`; eski v1 kayıtlarının hâlâ açıldığı (G-1) |
| R-2 | Story Bible güncellemeleri (bordro, Liste, §7) | Kaynak metin | K-04, R-1 | Bible farkı | Belge farkı; 06 ile çapraz kontrol |
| R-3 | **Faz 2 entegrasyonu:** kayıt v2'nin oyuna bağlanması | Oyuncu kaydının biçimi değişir | G-3, G-4, G-5, R-1 | v2 yazan sürüm | Test kayıtlarıyla tüm göç senaryoları; geri dönüş (R54) |
| R-4 | **Gerçek oyuncu kayıtlarına göç** | Geri dönüşsüz olabilir | R-3, ayrı onay, yeni yedek | Göç edilmiş kayıt + dokunulmamış v1 kopyası | Göç öncesi/sonrası ilerleme karşılaştırması; v1 girdisinin korunması (18. belge Sürüm 2) |
| R-5 | Faz 3 oyuncu testi (K-55 gözlemi, R47) | Gerçek oyuncu; metin kararlarını etkileyebilir | R-1 | Gözlem notları | "Banu listeyi nereden buldu?" sorusunun sorulup sorulmadığı |

### 3.3 Önerilen sıra ve gerekçe [YORUM]

```
Ö-K1, Ö-K2, Ö-K3
   │
   ├─► G-1 (testler kalıcı) ─► [K-61, K-62] ─► G-2 ─► G-3 (cihazlar) ─► G-4 (0.5.1)
   │                                                                       │
   └─► [K-60] ─► R-1 (Faz 1b) ─► R-2 ─► R-5 (Faz 3 gözlem)                  │
                                   │                                       │
                                   └──────► G-5 ─► R-3 (Faz 2) ◄───────────┘
                                                      │
                                                      └─► R-4 (gerçek göç, ayrı onay)
```

1. **Kayıt güvenliği önce (Ö-K1 → G-1 → G-2 → G-3 → G-4).** Önceliğiniz mevcut oyuncunun kaydını korumak. 0.5.x düzeltmesi Linux'ta doğrulandı, ama oyuncuya yanlış bilgi veren iki durum (D-1, D-2) var ve Windows/Android doğrulanmadı. Yayın bu ikisinden sonra gelmeli.
2. **G-1, G-2'den önce:** Her kayıt değişikliği aynı 69 + 7 testten geçmeli; testler şu an geçici klasörde.
3. **Faz 1b (R-1) bu zincirden bağımsız:** Kayıt biçimine dokunmaz; yalnızca K-60'ı bekler. Ama 0.5.1'den sonra yapılması önerilir: yayınlanan sürümde içerik değişirse R55 (yarım hayatın düğümü kalkar) gerçek oyuncuda ortaya çıkar. Bu durumda N3 bildirimi devreye girer; K-61 kararının önce verilmesi bu yüzden de önemli.
4. **Faz 2 (R-3) en sonda:** Hem 0.5.1'in sahada sağlam olduğunu (G-3, G-4) hem Faz 1b içeriğinin oturduğunu (R-1) ister; çünkü v2 göçü hikâye düğümlerine bakar (K-56, D-8).
5. **Gerçek göç (R-4) ayrı ve en son:** Ancak test kayıtlarıyla bütün senaryolar geçtikten ve yeni yedek alındıktan sonra.

---

## 4. Belirsizlikler

- Tahsilat ekibinin fiziksel yeri (şube binası mı, ayrı merkez mi) kaynakta yok (§1.3).
- Banu Hanım'ın unvanı Bible'da yok; "amir" ifadesi `05_CHOICE_MATRIX.md` ve B18'den.
- "Bankada"nın B14e ile tekrarının oyuncuda nasıl okunduğu ölçülmedi.
- N3 sonrasında kapıya yeniden girilebildiği koddan okundu; bu yoklamada çalıştırılmadı.
- Bildirim metinlerinin okunurluğu yalnızca Linux başsız (headless) çalıştırmada metin olarak doğrulandı; ekran görüntüsü alınmadı, gerçek ekranda sığma ölçülmedi.
- Windows, Android ve Web'de hiçbir şey çalıştırılmadı.
