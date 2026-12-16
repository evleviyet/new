# 22 · Gece Çalışma Raporu: Motor, Kayıt, Yaşam Ağacı

*Revizyon 18 · Gece görevi: Faz 1b kapanışı ve Faz 2 hazırlığı. Bu bir çalışma raporudur; kaynak kodu, `06_SCENES.md`, JSON ve oyun verisi, Story Bible, görsel ve ses **değişmedi**. Gerçek kayıtlara göç uygulanmadı. Faz 2 başlatılmadı.*

**Etiketler.** Her bulgunun tek etiketi var:

| Etiket | Anlamı |
| --- | --- |
| **DOĞRULANDI / TEST EDİLDİ** | Bu gece çalıştırılan bir testle ya da ölçümle gösterildi |
| **BAŞARISIZ** | Test bir hata ya da beklenenden kötü bir davranış gösterdi |
| **ÖNERİ** | Testlere dayanan, onayını bekleyen bir öneri |
| **AÇIK KARAR** | Senin vermen gereken bir karar |
| **TEST EDİLEMEDİ** | Bu ortamda test edilemedi; nedeni yazılı |

**Ekler** (`gece_calismasi/`; içinde `.gdignore` var, Godot bu klasörü görmez; dışa aktarımda `docs/*` zaten hariç):

| Klasör | İçerik |
| --- | --- |
| `godot/` | `engine_probe.gd` (motor yoklamaları), `atomic_probe.gd` (atomik yazım), `run.sh` |
| `prototip/` | `v2.py` (kayıt v2, ağaç, göç), `game.py` (oyun akışı), `make_tree_story.py` (Faz 1b yapısının geçici kopyası), `test_saves.py` (12 senaryo), `test_tree.py` (ağaç), `measure_px.py` (oyuncu deneyimi), `bos_vardiya.tree.json` |
| `sonuclar/` | Bütün test çıktıları (JSON) |

Betikler gece geçici klasörde çalıştırıldı; yollar oraya göredir. Faz 2'de projenin testlerine taşınacak.

---

## 1. Bu gece yapılan çalışmalar

1. **Mevcut testler:** Godot 4.7'de üç başsız test paketi, iki görsel tur, sığma denetimi; Python'da dört doğrulayıcı. Hepsi **ayrı bir kullanıcı klasöründe** çalıştı (`XDG_DATA_HOME` geçici klasöre yönlendirildi). Konteynerdeki mevcut `save.json`'un özeti test öncesi ve sonrası aynı.
2. **Motor yoklamaları (Godot):** Bugünkü `SaveManager` ve `StoryManager` üzerinde 9 ayrı yoklama:
   - bozuk kayıt;
   - yazım sırasında süreç öldürme;
   - final sırasında kapanma;
   - yeniden oynama;
   - geçmişten yeniden oynatma ve dallanma;
   - iç içe hikâye;
   - kayıt süresi.
3. **Atomik yazım (Godot):** Kayıt v2'nin yazım yöntemi Godot'nun kendi dosya işlemleriyle denendi; 80 kez `kill -9`.
4. **Kayıt v2 prototipi (Python):**
   - 18. belgedeki şema;
   - yükleme sırası, D-1…D-10 doğrulaması;
   - v1 göçü ve K-52 çevirisi;
   - oyun akışı: yaşanış, karar, iç hikâye, buradan yeniden yaşa, final.

   12 senaryo, **146 kontrol**.
5. **Yaşam ağacı prototipi:**
   - `bos_vardiya.json`'un **geçici bir kopyasına** onaylı Faz 1b yapısı uygulandı: CAT2, K1b, K3a, K4 dallanması, B1 → CAT3, Liste, B9, B18, F4; Kavşak yok.
   - Bütün yollar sayıldı: **3.136**.
   - 17 ağaç kontrolü yapıldı.
   - Aynı dosya Godot motorunda 400 kez oynatıldı ve Python ile karşılaştırıldı.
6. **Oyuncu deneyimi ölçümleri:** Ekran, kelime, ilk kapıya kadar süre, gövdenin tekrarı, buradan yeniden yaşa.
7. **B14c araştırması:** Story Bible, 03, 04, 05, 06 yeniden tarandı; bulgu §5 ve §10'da.

**Kesinti:** Gece yarısı çalışma süreci bir kez yeniden başlatıldı. Geçici klasör korunmuştu; yarıda kalan test baştan çalıştırıldı. Veri kaybı yok.

---

## 2. Çalıştırılan testler ve sonuçları

### 2.1 Mevcut testler (Faz 0 ile karşılaştırma)

| Test | Faz 0 | Bu gece | Etiket |
| --- | --- | --- | --- |
| `test_logic.gd` | 50.054 / 0 | **50.054 / 0** (12,6 sn) | DOĞRULANDI |
| `test_engine_ext.gd` | 32 / 0 | **32 / 0** | DOĞRULANDI |
| `test_bos_vardiya.gd` | 3.495 / 0 | **3.495 / 0** (10,1 sn) | DOĞRULANDI |
| `test_engine_ext.py` | 17 / 17 | **17 / 0** | DOĞRULANDI |
| `validate_story.py` (4 hikâye) | OK | **OK**; BV 155–174 ekran | DOĞRULANDI |
| `bv_check.py` | OK + C13b | **OK + C13b** (bilinen açık) | DOĞRULANDI |
| `narrative_check.py --map <geçici>` | 142/142 | **142/142**, sızıntı 0 | DOĞRULANDI |
| `bv_fit_check.gd` | 0 taşma | **0 taşma** (300 sayfa × bayrak) | DOĞRULANDI |
| `screenshot_tour.gd` | 55 görüntü | **55** | DOĞRULANDI |
| `finale_tour.gd` | 2 görüntü | **2** | DOĞRULANDI |

Görsel turlardaki `ERR_CANT_OPEN` (ALSA) ve "resources still in use" satırları ortamın ses sürücüsünden gelir; Faz 0'da da vardı.

### 2.2 Bugünkü motorun yoklamaları (Godot 4.7)

| # | Yoklama | Sonuç | Etiket |
| --- | --- | --- | --- |
| M-1 | Dolu v1 kaydı → yükle → kaydet | Anlamca birebir aynı | DOĞRULANDI |
| M-2 | 8 bozuk kayıt biçimi | §3, H-1 | BAŞARISIZ |
| M-3 | Sürekli kayıt yazılırken `kill -9` (40 deneme) | **32'sinde `save.json` boş** kaldı | BAŞARISIZ |
| M-4 | Kayıt süresi (bu makinede) | 1,8 KB: 0,25 ms; 9,1 KB (BV, 150 adım): 0,88 ms | DOĞRULANDI |
| M-5 | Final ekranında kapanma | §3, H-3 | BAŞARISIZ |
| M-6 | Aynı hayatı iki kez bitirme | İkinci oyun ilkinin bayraklarını ezer; ilk oyunun karar dizisi kayıtta kalmaz | DOĞRULANDI |
| M-7 | Geçmişten yeniden oynatma (4 hikâye × 60 oyun) | **240/240** aynı düğüm ve aynı bayraklar | DOĞRULANDI |
| M-8 | Rastgele bir karttan öbür tarafı seçip sürdürme | **240/240** sona ulaşır; 238'i farklı bir yaşanış | DOĞRULANDI |
| M-9 | BV'nin ortasında (B13) 0.4 hikâyesi, `to_dict()` / `from_dict()` ile dönüş | Düğüm ve geçmiş geri gelir, BV sona ulaşır; ama §3 H-4, H-5, H-6 | BAŞARISIZ |

### 2.3 Kayıt v2 prototipi: 12 senaryo, 146 kontrol, 0 başarısız

| Senaryo | Kontrol | Ne gösterildi | Etiket |
| --- | --- | --- | --- |
| S01 Boş kayıt | 5 | Dosya yok → yeni oyun ve oyuncuya not; v1 boş kayıt göç eder; `save.v1.json` yazılır | TEST EDİLDİ |
| S02 Yarım yaşanış | 4 | 40 ekranın **her birinden sonra** kapat-aç: 40/40 aynı ekran; günlük aynı | TEST EDİLDİ |
| S03 Tamamlanmış yaşanış | 6 | `completed`, kol B, son düğüm kolun sonu, anı, doğrulama | TEST EDİLDİ |
| S04 Aynı yaşamın iki yaşanışı | 7 | B13'ten yeniden yaşa: iki ayrı kayıt; ilk yaşanış **bayt bayt aynı**; D-4; aynı günlükle üçüncü kez yeni kayıt açılmaz | TEST EDİLDİ |
| S05 A·TAKSİ ve A·ARABA | 6 | İkisi de kol A'da (tek panel), tek A anısı, varsayılan en son; sabitlenmiş anı yeni yaşanışla değişmez | TEST EDİLDİ |
| S06 B ve C | 5 | Kolların bayrakları karışmaz; B1 ikisinde ortak; B'de C0 yok, C'de B0 yok | TEST EDİLDİ |
| S07 Birden fazla iç hikâye | 9 | B yaşanışında Yanlış Kapı, 200 TL, Son Mektup; iç 200 TL yalnızca **aynı yaşanıştaki** Yanlış Kapı'yı okur (K-49); koridorda ayrıca oynanan 200 TL ayrı kayıt; ikinci B yaşanışına iç kapı aktarılmaz; iç hikâyenin ortasında kapat-aç: iki oturum da geri gelir | TEST EDİLDİ |
| S08 Bozuk JSON | 13 | Kesik, çöp, boş, dizi, geçersiz şema → `save.bak` ile açılır, bozuk dosya `save.broken.*` olarak saklanır. İkisi bozuksa `save.v1.json`'dan yeniden göç. Hepsi bozuksa yeni oyun; dosyalar silinmez. Sürüm 99 → salt okunur | TEST EDİLDİ |
| S09 Yarım yazım | 5 | Yazımın 5 aşamasında yapay çökme: her durumda geçerli bir kayıt açılır, son ya da bir önceki durum | TEST EDİLDİ |
| S10 Epilog sırasında kapanma | 5 | Son kol bittikten sonra, epilogdan sonra ya da final seçilmeden kapanınca final **yeniden sunulur**; görüldükten sonra sunulmaz | TEST EDİLDİ |
| S11 İki kez göç | 16 | 8 v1 örneğinde aynı girdi → aynı çıktı; ikinci açılışta göç yapılmaz; `save.v1.json` asla üzerine yazılmaz; göçün 4 aşamasında çökme → v1 kaybolmaz, ikinci açılış tamamlar | TEST EDİLDİ |
| S12 Eski sürümden göç | 65 | 17 dosya (Faz 0'ın 7'si + bu gecenin 10'u). 11 v1 kaydı göç etti: v1 kopyası birebir; kapı sayaçları ve her hayatın bayrakları korunur. Okunamayan 4 dosya saklandı. Sürüm 99 salt okunur açıldı. Türleri bozuk olanın göçü reddedildi; `save.json` değişmedi. | TEST EDİLDİ |

### 2.4 Atomik yazım: Godot 4.7'nin kendi işlemleriyle

Yazım sırası: önce metin hazırlanır, sonra `save.tmp` yazılır, `flush`, geri okunur. Ardından yedek alınır ve `DirAccess.rename_absolute(save.tmp → save.json)` yapılır.

| Yöntem | `kill -9` | Kurtarılan | `save.json` eksik kalan | Etiket |
| --- | --- | --- | --- | --- |
| v1 (bugün) | 40 | 8 | 32 boş | BAŞARISIZ |
| **cr:** `save.json` kopyalanır → `save.bak`, sonra rename | 40 | **40** | **0** | DOĞRULANDI |
| rr: `save.json` → `save.bak` rename, sonra rename | 40 | **40** | 10 (`save.bak`'tan açıldı) | DOĞRULANDI |

### 2.5 Yaşam ağacı: 17 kontrol, 0 başarısız

§7'de.

### 2.6 Oyuncu deneyimi ölçümleri

§8'de.

---

## 3. Bulunan hatalar

### 3.1 Bugünkü oyunda (0.5.0), oyunculara bugün etki edebilecekler

| # | Hata | Kanıt | Etki | Etiket |
| --- | --- | --- | --- | --- |
| **H-1** | **Bozuk ya da yarım `save.json` sessizce boş oyun olarak açılıyor; ilk kayıtta eski ilerleme kalıcı olarak siliniyor.** "Devam" düğmesi görünür ama durum boştur. Yedek yok. | Kesik, çöp, boş ve dizi biçimlerinin dördünde de durum boş açıldı; ilk `save()` dosyayı 110 baytlık boş bir kayıtla ezdi. Ayrıntı: M-2. | Bütün ilerlemenin kaybı | BAŞARISIZ |
| **H-2** | **Kayıt yazımı atomik değil.** `FileAccess.open(WRITE)` dosyayı önce boşaltıyor, JSON metni **dosya açıldıktan sonra** hazırlanıyor. | M-3: sürekli yazımda 40 öldürmenin 32'sinde boş dosya. Pencere her kayıtta 0,25–0,9 ms (bu makinede). Kayıt her ekranda ve uygulama arka plana düşerken yazılıyor; işletim sisteminin uygulamayı öldürdüğü an tam da bu. | H-1'e götürür | BAŞARISIZ |
| **H-3** | **Final kaybolabiliyor.** Son hayat bitince `pending_epilogue` kayda yazılmıyor, `finale_seen` ise ancak "Bin / Vazgeç" seçilince yazılıyor. Arada uygulama kapanırsa final **hiç gelmiyor**: bütün kapılar karanlık, Son Tren girilemez. | M-5: yeniden açılış + Devam → final yok (durumlar: MENU, INTRO, IDLE). Aynı kayıt koridora dönüşle açılırsa → final var (FINALE). | Oyunun sonu kalıcı olarak kapanır. R46'nın sandığından ağır: yalnızca epilog değil, final. | BAŞARISIZ |
| H-3b | Türleri bozuk bir v1 kaydı (`life_flags` metin) `from_dict`'te `SCRIPT ERROR` veriyor; sonraki kayıt bayrakları kaybediyor | M-2 | Elle bozulmuş kayıtlarda | BAŞARISIZ |

### 3.2 Yeni mimariyle (0.4 hikâyeleri Mert'in oyununda) bugünkü motorun uyuşmazlıkları

| # | Uyuşmazlık | Kanıt | Etiket |
| --- | --- | --- | --- |
| **H-4** | `save.json` tek oturum tutuyor. İç hikâyenin ilk kararında dış BV oturumu kayıttan düşüyor. İç hikâyedeyken uygulama kapanırsa BV ilerlemesi kaybolur. | M-9 | BAŞARISIZ |
| **H-5** | `from_dict()` dış oturuma geri dönünce `yanlis_kapi:lived` bayrağını ekliyor (R40 doğrulandı) | M-9: fazladan 1 bayrak | BAŞARISIZ |
| **H-6** | İç hikâye profil düzeyindeki 0.4 bayraklarını okuyor (K-49'a aykırı). İç hikâyenin tamamlanması koridordaki kapıyı da kapatıyor. | M-9: 3 profil bayrağı okundu; `completed = true` | BAŞARISIZ |
| H-7 | BV bayrakları 0.4 hikâyelerine kopyalanıyor (14 anahtar); hiçbir 0.4 metni okumuyor | M-6 ve dosya taraması: 0.4 dosyalarında `bos_vardiya:` okuması 0 | DOĞRULANDI |

### 3.3 Faz 1b uygulamasını doğrudan etkileyen

| # | Hata | Kanıt | Etiket |
| --- | --- | --- | --- |
| **H-8** | **Onaylı K4 kaza koşulu, 21. belgede yazıldığı biçimde (`any` / `all` / `not`) motorda çalışmıyor.** Hikâye dosyalarındaki `if` yalnızca düz VE biçimini anlıyor; `any`, `all` ve `not` yalnızca `world.json` gerçeklerinde çalışıyor. Bugünkü hiçbir hikâye dosyası bu biçimi kullanmıyor. | Godot: 100 oyunun **100'ü A'ya** gitti, `SCRIPT ERROR: Invalid operands 'bool' and 'Array'`. `validate_story.py`: B ve C'nin bütün düğümleri ulaşılmaz. Düz koşulla (iki koşul, ikisi de aynı satır ya da hedef) 400 oyun A 187, B 95, C 118; Python ile 400/400 aynı. | BAŞARISIZ |
| **H-9** | **Faz 1b'nin B koluna eklediği B14c kartını v1 oyuncusu hiç görmedi.** Göç belgesi (K-52) yalnızca Kavşak'ı ele alıyor. Eski B günlüğü yeni dosyada B14c'de duruyor. | Ağaç testi ilk denemede: "günlük B16 bekliyor, motor B14c". Prototip bayrak yazmayan tarafı (◀) işaretli olarak ekledi: 300/300 doğru. Hangi taraf: AÇIK KARAR K-56. | BAŞARISIZ |

### 3.4 Prototipin kendi hataları (gece bulundu, düzeltildi; bilgi için)

- D-8 denetimi zinciri yanlış noktadan kuruyordu.
- Her yazımda tam yeniden oynatma, oturum süresini karesel büyüttü (bkz. Ö-4).
- İç kapı koşulu "B14'e ulaşıldı" diye yanlış yazılmıştı; doğrusu "B13'ün kararından sonra".

Bunlar oyunun değil, prototipin hatalarıydı.

---

## 4. Çözülen sorunlar (prototipte doğrulandı; oyuna uygulanmadı)

| # | Sorun | Prototipteki çözüm | Kanıt | Etiket |
| --- | --- | --- | --- | --- |
| Ç-1 | H-1, H-2 | Metin önce; `save.tmp` + `flush` + geri okuma; `save.json` **kopyalanır** → `save.bak`; rename. Yükleme sırası `save.json` → `save.bak` → `save.v1.json` → yeni oyun; okunamayan her dosya `save.broken.*` olarak saklanır. | 80/80 kurtarma (Godot); S08, S09 | DOĞRULANDI |
| Ç-2 | H-3 | Final **hesaplanır:** üç anı var ve `finale_seen` yoksa final sunulur. Ayrı bir "bekleyen" bayrağına gerek yok. | S10: her kapanma noktasında final yeniden sunuldu | DOĞRULANDI |
| Ç-3 | H-4 | `sessions` yığını (derinlik 2), dış oturumda `paused_at` | S07: iç hikâyede kapat-aç, iki oturum geri | DOĞRULANDI |
| Ç-4 | H-5, H-6 | İç hikâyenin bağlamı yalnızca dış yaşanışın `inner` kayıtlarından kurulur; iç tamamlanma koridor kapısına yazmaz | S07 | DOĞRULANDI |
| Ç-5 | H-8 | Kaza koşulu iki düz koşulla: `{k_promised: true, k_texted: false}` ya da `{k_promised: false, k_texted: true}`. Koşullu satır iki ayrı satır olarak yazılır, en fazla biri görünür. Motor değişmez. | Godot 400/400 = Python; 3.136 yol | DOĞRULANDI |
| Ç-6 | H-9 | B14c ◀ ("Hallettim", bayrak yok) eklenir ve `synth` ile işaretlenir | Göç: 11 v1 kaydının 11'i; final 300/300 | DOĞRULANDI (taraf: K-56) |
| Ç-7 | Daha yeni sürümün kaydı | Sürümü 2'den büyük kayıt **salt okunur**; oyun yazmaz, oyuncuya söyler | S08, S12 | DOĞRULANDI |

---

## 5. Henüz çözülemeyen sorunlar

| # | Sorun | Durum | Etiket |
| --- | --- | --- | --- |
| **K-55** | **B14c: maaş listesinin şubeden Banu'ya, oradan Derya'ya geçişi.** Bu gece kaynaklar yeniden tarandı (aşağıda). Kaynağın desteklediği bir yol **bulunamadı.** | Açık | AÇIK KARAR |
| **K-55 ek** | **Onaylı B14c'deki "Derya gündüz şubede" ifadesinin de kaynakta dayanağı yok.** Kaynak Derya'yı şubede değil, tahsilat hattında gösteriyor (Bible satır 137; 06 satır 278). A11a'da Derya müşteriye "Şubeye gidin" diyor (06 satır 323): şube, Derya'nın bulunmadığı bir yer gibi okunuyor. B9b: "Gündüz **bankada**, gece burada." | Yeni bulgu | DOĞRULANDI |
| R-güç | Elektrik kesilmesinde dosya sisteminin davranışı: `fsync` Godot'da GDScript'ten çağrılamıyor, `flush` yalnızca arabelleği boşaltıyor | Bu ortamda güç kesilmesi benzetilemez | TEST EDİLEMEDİ |
| R-win | Windows'ta `rename_absolute` var olan hedefin üzerine atomik yazıyor mu? | Windows yok | TEST EDİLEMEDİ |
| R-and | Android'in uygulama klasöründe aynı test | Cihaz yok (R43) | TEST EDİLEMEDİ |
| R-oyuncu | Gerçek oyuncuların anlama ve sıkılma davranışı (§8) | Oyuncu yok | TEST EDİLEMEDİ |
| R-ui | Ağaç ekranı, Hatırla, eski yaşanış bildirimi (K-51) | Henüz yapılmadı (Faz 2–4) | TEST EDİLEMEDİ |

**K-55 için kaynak taraması (bu gece):**

| Kaynak | Söylediği | B14c'nin ikinci adımına katkısı |
| --- | --- | --- |
| Bible 137 | Tahsilat hattında; ekibi Otogar şubesinin portföyünü arar; Otel Lale'nin maaşları bu şubeden yatar | 1. adımı destekler (liste şubeye gelir). Derya'nın şubede olduğunu söylemez. |
| Bible 139, 145 | Personelin kendi bankasına gecikmiş borcu disiplin konusu; bankada ikinci iş yasak | Banu'nun neden ilgileneceğini açıklar; nasıl göreceğini açıklamaz |
| Bible 180, 220 | Nuri personel dosyasındaki numarayı arar; "iyi niyetle söylenen, söylenmemesi gereken bir gerçek" | Kaynakta, bir sırrı iyi niyetle açığa çıkaran tek kişi Nuri |
| 06 A7 (278), A8 (287) | Ekip şubenin müşterilerini arar; yan masada Ece | Bir çağrı merkezi düzeni; şube evrakı yok |
| 06 A9a (296–302) | Banu personel kredisini tanır; dosyayı **kendi listesine** aktarır | Banu'nun Derya'nın amiri olduğu ve dosya taşıyabildiği. Bir kurumun maaş listesini görmesi yok. |
| 06 A10 (310) | "İşyeri: Lale Turizm" | Borçlunun işyerini bilmek; listeye erişim değil (V-52) |
| 06 A11a (323) | "Şubeye gidin…" | Derya'nın şubede **olmadığını** düşündürür |
| 06 B9b (637), B18 (757) | "Gündüz bankada"; "amiri ikinci kez uyardı" | Banu'nun Derya'yı gözlemlediği; liste yok |
| 04 Z3 (94) | "Yumuşatılmış tesadüf" notu | Mert'in listede olmasını açıklar; Derya'nın maaş listesi için bir şey söylemez |

**Sonuç [KAYNAK]:** Kaynak birinci adımı destekliyor. İkinci adım için kaynakta ne bir olay ne bir bilgi var. Y-A (Nuri'nin notu) bile şubede listeyi işleyen birinin onu amire iletmesine dayanıyor; bu bir banka işleyişi değil ama kaynakta da olmayan bir insan eylemi. Boşluğu **azaltır, kapatmaz.** Bu yüzden 21. belgedeki önerimi (Y-A) geri çekmiyorum ama zayıflatıyorum; seçenekler §10'da.

---

## 6. Kayıt ve göç sisteminin güvenilirlik durumu

| Alan | Bugün (0.5.0) | Prototip v2 | Etiket |
| --- | --- | --- | --- |
| Yazım sırasında çökme | 40'ta 32 boş dosya | 80'de 80 kurtarma | DOĞRULANDI |
| Bozuk dosya | Sessiz boş oyun, sonra silinme | `save.bak`; dosya saklanır; oyuncuya söylenir | DOĞRULANDI |
| Final ve epilog | Kaybolabiliyor | Hesaplanır; kaybolmaz | DOĞRULANDI |
| İç hikâyede kapanma | Dış oturum kaybolur | İki oturum geri gelir | DOĞRULANDI |
| Tamamlanmış yaşanışların değişmezliği | Yeniden oynama ezer | Her yazımdan önce denetlenir; bütün senaryolarda ihlal 0 | DOĞRULANDI |
| Göç | — | 11 v1 kaydı; tekrarlanabilir; v1 kopyası bir kez, değişmez; çökmeye dayanıklı; bozuk 6 dosyanın hiçbiri silinmedi | DOĞRULANDI |
| Eski 0.4 yaşanışları | — | 16 `legacy` yaşanışın 16'sında bilinen önek hatasız oynatılır; a2 / m2 / s1'de durur (18. belge §6.3 ile aynı) | DOĞRULANDI |
| Güç kesilmesi, Windows, Android | — | — | TEST EDİLEMEDİ |

**18. belgeye eklenmesi gerekenler (ÖNERİ, K-59):**

| # | Ekleme | Neden |
| --- | --- | --- |
| Ö-1 | Yaşanışa `ctx: {hayat: yaşanış kimliği}` alanı | Bir 0.4 yaşanışının günlüğü ancak başladığı bağlamla yeniden oynatılabilir (D-5). Koridorda oynanan bir 0.4 hikâyesi o anki "en son" yaşanışları okur; bunlar sonra değişebilir. İç hikâyede `ctx` = dış yaşanışın o ana kadarki `inner`'ı. v1'den gelende `null` (alt kümeler denenir). |
| Ö-2 | Yaşanışa `synth: [düğüm]` alanı | Göçün eklediği, oyuncunun vermediği kararlar (CAT2, CAT3, B14c) görünür kalsın; ağaçta "eski kayıttan" diye gösterilebilir |
| Ö-3 | `save.bak` = `save.json`'un **kopyası** (rename değil) | `save.json` hiçbir anda eksik kalmaz (§2.4) |
| Ö-4 | Doğrulamayı ikiye ayırmak: **yüklemede** D-1…D-10 tam (D-5 yeniden oynatma dahil); **her yazımda** D-5 hariç hepsi + "tamamlanmış yaşanış değişmedi" denetimi | Her ekranda bütün arşivi yeniden oynatmak oturum boyunca karesel yavaşlıyor; tamamlanmış yaşanışlar zaten değişmediği için gereksiz |
| Ö-5 | Sürümü 2'den büyük kayıt: salt okunur, oyuncuya "güncelleyin" | Eski sürüm, yeni kaydın üstüne yazmasın |
| Ö-6 | Göç girdisi: `save.json`'daki v1. `save.v1.json` yalnızca ilk yedek. Sonradan farklı bir v1 gelirse ayrı bir kopya. | 18. belge §6.1 adım 0 "göç her zaman kopyadan" diyor. S11 gösterdi: oyuncu eski sürüme dönüp oynarsa, yeni sürüme geçişte o ilerleme **yok sayılır.** Risk düşük (geri dönüş nadir), ama kural veri kaybettiriyor. |
| Ö-7 | Final için ayrı "bekleyen" bayrağı yerine hesap: `üç anı ∧ ¬finale_seen` | H-3'ü yapısal olarak kapatır |

---

## 7. Yaşam ağacı mimarisinin mevcut motorla uyumu

### 7.1 Ağaç kontrolleri (prototip, bütün yollar)

| # | İddia (GECE GÖREVİ §4) | Kanıt | Etiket |
| --- | --- | --- | --- |
| A-1 | Yaşanış = gövde + kök kararlar + tek kol | 3.136 yolun hiçbiri iki kola girmiyor; B1 ve CAT3 yalnızca B ve C'de | DOĞRULANDI |
| A-2 | Ana akışta Kavşak yok | Prototipte `hub` düğümü 0; K5 ve K5~hub yok; kollar `END_A/B/C`'de biter | DOĞRULANDI |
| A-3 | A, B, C bağımsız yaşanışlar | Kolun bayrakları yalnızca gövde + kendi önekleri (T-6: kollar arası okuma 0; T-8: gövde yalnızca `p_` ve `k_` yazar) | DOĞRULANDI |
| A-4 | A·TAKSİ ve A·ARABA aynı A panelinde iki yaşanış | Bütün yollarda hayat: TAKSİ 384, ARABA 960, B 768, C 1.024 (T-3); S05 | DOĞRULANDI |
| A-5 | Tamamlanmış yaşanışlar arşivde kalır | S03–S07, S10: ihlal 0 | DOĞRULANDI |
| A-6 | Eski bir karar noktasından yeni yaşanış | S04 (B13), S05 (A2); motorda M-8 240/240 | DOĞRULANDI |
| A-7 | Önceki yaşanışın kayıtları değişmez | S04: bayt bayt aynı | DOĞRULANDI |
| A-8 | Final, farklı yaşanışların anılarını doğru birleştirir | 300 oyunda üç anının bayrakları çakışmasız birleşiyor. Final metni, bugünkü dosyada aynı kararlarla oynanan tek oyunun finaliyle **aynı**; tek fark onaylı F4 satırı ("Bankaya adını…"), 300/300. A anısını değiştirmek yalnızca A'ya bağlı satırları değiştiriyor (489 değişen ekran; başka nedenle 0). | DOĞRULANDI |
| A-9 | T-2: kök kararlar kolu her yolda doğru belirler; ağaç taslağındaki `via_any` eksiksiz ve çakışmasız | 3.136/3.136 | DOĞRULANDI |
| A-10 | Godot motoru prototip dosyasını oynatır; Python aynasıyla aynı | 400/400 | DOĞRULANDI |

### 7.2 Mevcut motorla karşılaştırma

| Gereksinim | Bugünkü motor | Faz 2'de gereken | Etiket |
| --- | --- | --- | --- |
| Kart, dallanma, metin, ara sahne, final | Prototip dosyası **değişiklik olmadan** oynanıyor | — | DOĞRULANDI |
| Günlükten yeniden oynatma | Deterministik (M-7) | `history`'den karar günlüğü; oturumda düğüm | DOĞRULANDI |
| Kavşak'sız akış | `hub` olmadan çalışıyor | — | DOĞRULANDI |
| Bileşik koşul (`any`) | Hikâye dosyasında yok (H-8) | Ya düz koşul (önerim, motor değişmez) ya `world.json` gerçeği | BAŞARISIZ |
| Yaşanış arşivi | Yok; tek `life_flags` | `archive` (prototipte) | ÖNERİ |
| Oturum yığını | Yok; tek `StoryManager` (H-4) | `sessions` (derinlik 2) | ÖNERİ |
| İç hikâye bağlamı | Global (H-5, H-6) | `StoryManager.start(id, path, inherited)`: bağlam dışarıdan verilir, `GameManager.life_flags` okunmaz | ÖNERİ |
| Final | `finale` bayrağıyla kapı sayımı | Anılardan kurulur; `start` F0 | ÖNERİ |

**Değerlendirme:** Yeni mimari, bugünkü motorun hikâye yürütücüsünü olduğu gibi kullanabiliyor; kanıtı A-10 ve M-7. Değişmesi gereken yer hikâye motoru değil, onun çevresi:
- kayıt;
- oturum;
- bağlam;
- arşiv.

Bu iş, 0.2 §17'deki Faz 2 planıyla uyumlu.

---

## 8. Oyuncu deneyimindeki riskler

**Birim:** Ekran = bir dokunuş. Ara sahnenin her vuruşu ayrı ekran sayıldı; bu yüzden sayılar `validate_story.py`'nin düğüm sayısından büyük. Süre **TAHMİN**: dakikada 150–220 kelime, ekran başına 1,5–3 sn. Açılış koridoru, kapı ritüeli, duraklamalar ve animasyonlar dahil değil.

### 8.1 Ölçümler

| Ölçüm | Bugün | Prototip (Faz 1b yapısı) | Etiket |
| --- | --- | --- | --- |
| Gövde (P0 … K4, CAT2) | — | A 34–36, B 36–38, C 35–37 ekran | DOĞRULANDI |
| Bir yaşanış | Tek oyun: 170–186 ekran, 3.358–3.767 kelime, ~21–33 dk | A 65–78, B 84–88, C 87–95 ekran; 1.197–1.770 kelime | DOĞRULANDI |
| İlk kapı anına kadar | B önce seçilirse: 71 ekran, ~8–12 dk | B: 68 ekran, 1.254 kelime, ~7,4–11,8 dk (B13'ün kararından sonra). A: kapalı an A20'de, 66 ekran. C: kapalı an C10a'da, yalnızca `c_showed` ile (400 oyunun 193'ünde). | DOĞRULANDI |
| Baştan yaşa: daha önce görülmüş ekran | — | 2. yaşanış (A) 69 ekranın 34'ü (%49, ~3–5 dk); 3. yaşanış (C) 90 ekranın 35'i (%39) | DOĞRULANDI |
| Buradan yeniden yaşa: karara kadar yeniden okunan | — | CAT2'den: 10 ekran (P7a'dan başlar). K3: 2. CAT3: 10. A2: 6. B13: 15. | DOĞRULANDI |

### 8.2 Sorulara cevaplar

| Soru | Cevap | Etiket |
| --- | --- | --- |
| İlk kez oynayan Mert'in hikâyesini doğal anlıyor mu? | Gerçek oyuncu yok. Metin değişmedi; 0 taşma; final tek oyunla aynı. | TEST EDİLEMEDİ |
| İç oyunun THE UNCHOSEN olduğu ne zaman anlaşılıyor? | Yapısal olarak en erken B'de, B13'ün kararından sonra (~68. ekran). A'da yalnızca kapalı an (A20). C'de kapalı an yalnızca `c_showed` ile: ölçümde oyunların yaklaşık yarısı (193/400). İlk yaşanışı A ya da C olan oyuncu açık bir iç kapıyı ilk yaşanışta görmez. Anlamanın kendisi oyuncu testi ister. | TEST EDİLEMEDİ |
| İlk kapıya kadar süre çok mu uzun? | ~7–12 dk okuma + açılış. 8. belgedeki ~13 dk tahminiyle uyumlu. Eşik bir oyuncu testi kararı. | TEST EDİLEMEDİ |
| Ortak gövde (29–32 düğüm, 34–38 ekran) tekrarında sıkılma? | Baştan yaşamada 2. yaşanışın **yarısı** daha önce görülmüş ekran (~3–5 dk). "Buradan yeniden yaşa" bunu 2–15 ekrana indiriyor. CAT2'den çatallanma 10 ekran öncesinden (P7a) başlıyor. **Risk:** Oyuncu ağaçtan değil baştan girerse tekrar yüksek. **Önerim:** İlk yaşanıştan sonra ağaçta varsayılan eylem "buradan yeniden yaşa" olsun; görülmüş ekranlar hızlı geçsin (`profile.seen`). | ÖNERİ |
| Hayat ağacı anlaşılır mı? | Ekran yok | TEST EDİLEMEDİ |
| Eski yaşanışa dönüp yeni karar vermek kolay mı? | Veri tarafı hazır ve test edildi (A-6, S04, S05). Etkileşim yok. | TEST EDİLEMEDİ |
| Hangi hayat tamamlanmış, hangisi yarım, ayırt edilebiliyor mu? | Veride ayrım kesin: `completed` / `in_progress` / `legacy` (S02–S05, S12). Gösterim yok. | TEST EDİLEMEDİ |

**Ek risk (veriden):**
- Göçle gelen B yaşanışlarında oyuncunun hiç görmediği Liste (B14c) "◀ Hallettim" olarak sayılıyor.
- Bu yüzden finalde "Bankaya adını bir liste söyledi." satırı çıkıyor; oyuncu o sahneyi hiç görmedi.
- Bu da K-56'nın bir parçası.

Etiket: AÇIK KARAR.

---

## 9. Faz 2 için hazır olan işler

| İş | Hazır olan | Etiket |
| --- | --- | --- |
| Kayıt v2 şeması | 18. belge + bu gecenin 7 eklemesi (§6); 146 kontrolle denenmiş prototip | DOĞRULANDI |
| Atomik yazım | Godot 4.7'de denenmiş yöntem (`atomic_probe.gd`) | DOĞRULANDI |
| Yükleme sırası ve kurtarma | Prototip; S08, S09, S11 | DOĞRULANDI |
| v1 → v2 göçü | 11 v1 kaydında geçerli; K-52 ve B14c çevirisi dahil; 17 test kaydı hazır | DOĞRULANDI |
| Ağaç tanımı | `bos_vardiya.tree.json` taslağı; T-2, T-3, T-5, T-6, T-8, T-9 kontrolleri `test_tree.py`'de (K-53 onayıyla `tree_check.py` olur) | DOĞRULANDI |
| Final birleşimi | Anılardan; bugünkü finalle 300/300 aynı | DOĞRULANDI |
| Test paketleri | 146 + 17 kontrol, Godot'ya taşınmayı bekliyor; Godot yoklamaları regresyon testi olabilir (H-1…H-6 düzeldi mi?) | DOĞRULANDI |
| Faz 1b uygulamasının JSON kısmı | Prototip dosyası, `bv_build.py`'nin üreteceği dosyanın yapısal karşılığı. Yapı doğrulandı; metin kaynağı `06_SCENES.md` olacak. | DOĞRULANDI |
| Ölçüm tabanı | §8 | DOĞRULANDI |

---

## 10. Faz 2'den önce senin karar vermen gereken konular

### 10.1 Faz 1b: bütün onaylar ve açık sorunlar, tek tablo

| # | Konu | Ekran | Durum | Uygulama | Bu gecenin notu |
| --- | --- | --- | --- | --- | --- |
| Ö-1 | Ç2 · Söz | CAT2, K1b | Onaylı (V-50) | Uygulanmadı | Prototipte çalışıyor |
| Ö-2 | K3a satırları | K3a | Onaylı (V-50) | Uygulanmadı | Prototipte çalışıyor |
| Ö-3′ | K3 etiketi; K4 satırı ve dallanma | K3, K4 | Onaylı (V-51) | Uygulanmadı | **H-8:** koşul düz biçimde yazılmalı (K-57) |
| Ö-4 | Ç3 · Altı hafta | CAT3 | Onaylı (V-50) | Uygulanmadı | Prototipte çalışıyor |
| Ö-5‴ (b) | Avans ve bordro | B9 | Onaylı (V-53) | Uygulanmadı | — |
| Ö-6 | Liste | B14c, B14d, B14e | Onaylı (V-50) | Uygulanmadı | **K-55** açık; "gündüz şubede" de kaynaksız (§5) |
| Ö-7 | Liste'nin izleri | B18, F4 | Onaylı (V-50) | Uygulanmadı | Finalde tek fark bu satır (A-8) |
| K-52 | Kavşak'ın kaldırılması | K5, K5~hub | Onaylı (V-48) | Uygulanmadı | Prototipte kaldırıldı; 3.136 yol |
| **K-55** | B14c geçişi | B14c | **Açık** | — | §5 |
| **K-56** | v1 B göçünde B14c | Göç | **Yeni, açık** | — | §10.2 |
| **K-57** | K4 koşulunun yazım biçimi | K4 | **Yeni, açık** | — | §10.2 |

### 10.2 Kararlar

| # | Karar | Seçenekler (önerim ilk sırada) | Etiket |
| --- | --- | --- | --- |
| **K-58** | **Bugünkü oyunun kayıt hataları (H-1, H-2, H-3) Faz 2'yi beklesin mi?** Bu bir kod değişikliğidir, onayın gerekir. | **(a)** Faz 2'den önce küçük bir 0.5.x düzeltmesi: atomik yazım + `save.bak` + finalin hesaplanması. Kayıt biçimi değişmez (v1 kalır); yalnızca `save_manager.gd` ve `corridor.gd`'de birkaç satır; mevcut testler + bu gecenin yoklamaları. (b) Faz 2'de v2 ile birlikte. (c) Yalnızca H-3 şimdi. | AÇIK KARAR |
| **K-55** | B14c geçişi (güncellendi) | **(c)** Y-C: geçiş açık kalır; Faz 3 oyun testinde "Banu listeyi nereden buldu?" sorusu gözlenir. Faz 1b B14c'nin onaylı hâliyle uygulanır. (a) Y-A: Nuri'nin notu; boşluğu azaltır, kapatmaz (§5). (b) Y-B: Banu'nun kendi gözlemi; liste düşer, Ö-6 ve Ö-7 yeniden açılır. **Ayrı soru:** "Derya gündüz şubede" → "Derya gündüz bankada" (B9b'nin kendi kelimesi) düzeltme önerisi olarak hazırlansın mı? Onaylı metni değiştirir; ayrı onay ister. | AÇIK KARAR |
| **K-56** | v1'den gelen B yaşanışlarında B14c | **(a)** ◀ "Hallettim" (bayrak yok; v1 bayraklarıyla birebir). Yaşanış `synth: [B14c]` ile işaretlenir; ağaçta "eski kayıttan" görünür. Finalde "bir liste söyledi" satırı çıkar. (b) Aynı, ama göçle gelen B anısında F4'ün Liste satırı gösterilmez (yeni koşul; metin değişmez, JSON'a koşul eklenir). (c) B yaşanışları `legacy` sayılır, günlük B14c'de kesilir (Hatırla B14c'de durur). | AÇIK KARAR |
| **K-57** | K4 kaza koşulunun yazım biçimi | **(a)** İki düz koşul (prototipte doğrulandı; motor ve `world.json` değişmez). (b) `world.json`'a `@bv_kaza` gerçeği (tek yerde tanım; 0.4 gerçekleriyle aynı dosyada). (c) Motoru `any` / `all` / `not`'u anlayacak biçimde genişletmek (kod; Python aynası da değişir). | AÇIK KARAR |
| **K-59** | 18. belgeye bu gecenin 7 eklemesi (§6: `ctx`, `synth`, kopya yedek, doğrulamanın ikiye ayrılması, yeni sürüm salt okunur, göç girdisi, finalin hesaplanması) | (a) Hepsi 18. belgeye işlensin. (b) Tek tek. | AÇIK KARAR |
| Bekleyen | Faz 1b uygulaması (`06_SCENES.md` + `bv_build.py` + Kavşak'ın kaldırılması) | V-46, V-48: ayrı onay. K-55, K-56 ve K-57 bu uygulamanın içeriğini etkiler. | AÇIK KARAR |

---

## 11. Önerilen sonraki çalışma sırası [ÖNERİ]

1. **K-58:** Oyuncuların bugünkü kayıtlarını korumak için en kısa yol. Yalnızca H-1, H-2 ve H-3 düzeltilir. Bu gecenin Godot yoklamaları regresyon testi olur. Onay verirsen ilk iş.
2. **K-55, K-56 ve K-57 kararları,** sonra **Faz 1b uygulaması:**
   - önce yedek;
   - `06_SCENES.md`;
   - `bv_build.py`;
   - K4 düz koşulla;
   - Kavşak kaldırılır;
   - denetimler: `bv_check`, `narrative_check --map <geçici>`, Godot testleri, bu gecenin `test_tree.py` kontrolleri gerçek dosyada.
3. **18. belge güncellemesi (K-59).**
4. **Faz 2'nin başı:**
   - `bos_vardiya.tree.json` ve `tree_check.py` (K-53);
   - `SaveManager` v2: prototipten Godot'ya, atomik yazım, yükleme sırası, ikiye ayrılmış doğrulama;
   - göç, test kayıtlarıyla;
   - oturum yığını ve bağlamın dışarıdan verilmesi (`StoryManager.start(..., inherited)`);
   - final hesaplaması.

   146 + 17 kontrol Godot testlerine taşınır.
5. **Gerçek kayıtlara göç:** Ayrı onayla (V-46). Önce bütün test kayıtları.
6. **Faz 3 oyun testi:**
   - §8'in TEST EDİLEMEDİ satırları;
   - K-55 gözlemi;
   - ilk kapı süresi;
   - gövde tekrarı.
