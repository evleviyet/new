# BOŞ VARDİYA — Uygulama Planı
*Aşama 0: proje incelemesi ve plan. Kod değişikliği yapılmadı.*

**Tek hikâye kaynağı:** Revizyon 02.2 belgeleri, özellikle [06_SCENES.md](06_SCENES.md). Bu plan metni değiştirmez; yalnızca oyuna nasıl taşınacağını tarif eder.

---

## 0. Mevcut durum ve yedek

| Konu | Durum |
| --- | --- |
| Son kod sürümü | **0.4.0**, commit `9e2fc89` ("THE UNCHOSEN 0.4"). Uzak dalda (`ccr-8c697fd2-kcgi60`) duruyor. |
| 0.4'ten sonra değişen | Yalnızca `docs/stories/bos_vardiya/` (5 commit, 2.600 satır belge). `git diff 9e2fc89 HEAD`, bu klasör dışında hiçbir dosya göstermiyor. |
| Çalışma ağacı | Temiz. Revizyon 02.2 commit edildi (`376f71e`). |
| Yedek 1 | Yerel etiket `v0.4.0-yedek` → `9e2fc89`. Yalnızca yerelde. Uzak depoya etiket göndermek ayrı bir ref olduğu için senin iznine bağlı. |
| Yedek 2 | `git archive` ile 0.4 projesinin tam arşivi: scratchpad'de `backup/THE_UNCHOSEN_0.4_9e2fc89.tar.gz` (4,2 MB). Scratchpad oturumla birlikte silinebilir; asıl kalıcı yedek uzaktaki `9e2fc89` commit'i. |
| Silinen ya da değişen | Hiçbir şey. |

---

## 1. Mevcut Godot mimarisi

**Motor:** Godot 4.7, GL Compatibility, dikey 720×1280 (stretch: canvas_items). Ana sahne `scenes/corridor.tscn`.

### 1.1 Otomatik yüklenenler (autoload)
| Tekil | Görev |
| --- | --- |
| `DoorManager` | `data/doors.json` içinden kapıları okur. Kapı = bir hayat. Kod değişmeden yeni kapı eklenebilir. |
| `GameManager` | Kapı durumları (bakıldı, vazgeçildi, girildi, tamamlandı). Yaşanmış hayatların bayrakları (`life_flags`). Final (Son Tren) durumu. |
| `StoryManager` | Bir hayatı JSON'dan yürütür. Düğüm tipleri: `chapter`, `text`, `card`, `interlude`, `branch`, `ending`. Bayraklar, varyantlar, seçenek varyantları, `@dünya_gerçekleri`, `<hayat>:<bayrak>`. |
| `AudioManager` | Ortam sesi, müzik (`corridor`, `life`, `ending`), efektler, kapı döngüleri, "hafıza" katmanları. |
| `SaveManager` | `user://save.json`. Her kararda yazılır; uygulama kapanırsa kaldığı yerden devam eder. |

### 1.2 Sahneler
| Sahne | Görev |
| --- | --- |
| `corridor.tscn` + `corridor.gd` (574 satır) | Menü, koridor, kapıya yaklaşma, bakma, girme. Son Tren finali ve jenerik. Yaşanmış hayatların uzaktan sesleri (`MEMORY`). |
| `corridor_world.gd`, `door.gd` | 3B koridor; kapı ışık desenleri (`traffic`, `candle`, `tv`, `fluorescent`, `passing`); kapı önündeki eşyalar (`tissues`, `envelope`, `flowers`). |
| `story_scene.tscn` + `story_scene.gd` (492 satır) | Hikâye ekranı. Kart kaydırma, metin daktilosu, `_fit_text`, ara sahneler, final ekranı, hayattan çıkış. |
| `decision_card.tscn` | Kaydırılan kart; resmi kendi SubViewport'unda piksel olarak çizilir. |
| `peek_scene.gd` (1.254 satır) | Bütün resimler **kodla çiziliyor**: 33 ara sahne ve kart resmi, ayrıca 5 kapı aralığı resmi. Piksel ve dither görünümünü `pixel_dither` shader'ı veriyor. Bu, mevcut sanat dilinin kendisi. |

### 1.3 Veri ve araçlar
- **Veri:**
  - `data/stories/*.json`: 3 hayat, 117 düğüm.
  - `data/world.json`: 11 dünya gerçeği.
  - `data/doors.json`: 5 kapı; 3'ü girilebilir.
- **Araçlar:**
  - `tools/story_logic.py`: StoryManager'ın Python ikizi.
  - `validate_story.py`: bütün oyun yollarını yürütür.
  - `narrative_check.py`: 30.000 simülasyon, sızıntı ve ulaşılamayan metin denetimi.
  - `test_logic.gd`: başsız mantık testleri.
  - `screenshot_tour.gd`, `finale_tour.gd`: görüntü turları.
- **0.4 test sonucu:** `narrative_check` 142/142, 0 sızıntı. `test_logic` hatasız.

### 1.4 Planı doğrudan etkileyen bulgular
| # | Bulgu | Etkisi |
| --- | --- | --- |
| F1 | **Metin uzunluğu.** 0.4'teki en uzun oyun metni 206 karakter, ortanca 85. `_fit_text` 220 karakterin üstünü öngörmüyor. 06'daki ekranların ortancası ~245 karakter; 75 ekran 230'u aşıyor. | Metin değiştirilmeden **sayfalama** gerekiyor (§3.1). |
| F2 | **Satır düzeyinde koşul yok.** Motor bir metni yalnızca bütün olarak değiştirebiliyor (ilk eşleşen varyant). Satır koşulu yalnızca final satırlarında ve ara sahne anlarında var. 06 ise ekranların çoğunda satır koşulu kullanıyor (⟨…⟩). | Küçük ve geriye dönük uyumlu bir motor eklentisi (E1). |
| F3 | **Üç yollu seçim yok.** Kartın yalnızca iki yanı var. K5'teki üç kapı (A, B, C) ve "istediğin sırayla" kuralı için üç seçenekli bir seçim düğümü gerekiyor. | Yeni bir düğüm tipi (E2, `hub`). |
| F4 | **Koridor finali üç hayata göre yazılmış.** `all_lives_completed()` bütün girilebilir kapıları sayıyor. `_finale()` "Arkanda üç kapı kapandı" diyor ve son sıradaki kapıyı Son Tren sanıyor. `MEMORY` ve `warmth = lived/3` üç hayata sabitlenmiş. `test_logic` "five doors" bekliyor. | Boş Vardiya finale sayılırsa 0.4'ün finali değişir. Karar gerekiyor (K2). |
| F5 | **Hayattan yarıda çıkılamıyor.** Geri tuşu kaydedip uygulamayı kapatıyor. | 36 dakikalık bir hayat için devam etme şart; zaten çalışıyor. A, B, C arasında koridora dönmek ise mümkün değil. Bu, tek kapı tasarımında doğal (§6). |
| F6 | Godot şu an bu ortamda yok. Önceki aşamalardan sonra silindi. Android SDK ve imza anahtarı scratchpad'de duruyor. | Aşama 1'de önce var mı diye bakılacak, yoksa indirilecek; iş bitince silinecek. |

---

## 2. Belge ekranlarının oyun düğümleriyle eşleşmesi

| 06'daki tip | Oyun düğümü | Not |
| --- | --- | --- |
| BÖLÜM | `chapter` | Başlık (MERT, DERYA, SELİM, GÜLTEN), alt başlık ve metin. Her karakter bir `perspective` (ad ve renk). Mevcut üç hayattaki gibi. |
| METİN | `text` | `art` anahtarıyla bir resim. Dokununca ilerler. |
| KART | `card` | Metin ve sol/sağ etiket. `set` ile bayrak. Seçenek etiketi varyantları (A2, A11, C11) **zaten destekleniyor** (option `variants`). |
| ARA SAHNE | `interlude` | P4, K4, B1, C1. Anlar (`beats`), `art`, `walk`, `pause` (K4'teki sessizlik). |
| DALLANMA (K5) | **`hub` (yeni, E2)** | Henüz yaşanmamış kapıları listeler. |
| SON (F6) | `ending` | `lines` ve `closing`. Hayattan çıkış ve koridora dönüş mevcut akışla. |
| ⟨koşul⟩ satırları | **satır koşulları (yeni, E1)** | `text` bir dizi olabilir: `[{"text": "...", "if": {...}}, "koşulsuz satır", ...]`. |
| ⟨a ∨ b⟩ | İki ayrı satır | 06'daki bütün VEYA koşulları birbirini dışlayan dallardan geliyor. Örneğin `d_a_named` yalnızca taksi yolunda, `d_a_called` yalnızca taksisiz yolda var. Yeni bir mantık işleci gerekmiyor. Gerekirse `world.json`'daki `any` kullanılır. |
| `sfx:` notları | `sfx` alanı | Mevcut ses adlarıyla (§7). |

**Sayılar:**
- 06'da 139 ekran (bayrak yazan 26 kart dâhil).
- Sayfalamadan sonra tahminen 200–220 oyun düğümü.
- Okuma süresi değişmez (~36 dk); dokunma sayısı artar.

---

## 3. Eksik sahneler ve yeni ekranlar

### 3.1 Sayfalama (F1)
- 06'daki bir ekran, oyunda **1–3 sayfaya** bölünür. Bölme yalnızca satır sonlarında yapılır; **hiçbir kelime değiştirilmez, eklenmez, çıkarılmaz.**
- **Kart ekranlarında:** kartın üstündeki son sayfa seçimle birlikte görünür. Önceki sayfalar `text` düğümü olarak kartın önüne gelir.
- **Sayfa sınırı:** 0.4'ün rahat okunan sınırı (~200–230 karakter). Aşama 1'de cihaz boyutunda ölçülecek; tahmin üzerine kurulmayacak.
- **Metnin doğruluğu otomatik denetlenecek:** 06'daki her satır, JSON'da harfi harfine bulunmak zorunda (§8, T3).

### 3.2 Yeni resimler
Her şey mevcut `peek_scene.gd` diliyle, kodla çizilecek. Dışarıdan piksel art yok.

| Anahtar | Kullanıldığı ekranlar (yaklaşık) | Mevcut karşılığı |
| --- | --- | --- |
| `lobby` | P5–P9, A4, A6, A12, A15–A17, B9–B13, C5–C7, C13b, C15, C16, F5 (~35 sayfa) | Yok. **En önemli yeni çizim:** masa, lamba, pencere yanındaki koltuk, döner kapı, anahtar dolabı. |
| `bus_stop` | P8b, A3a, A6, A19-T, B14, F1 | `empty_street` yakın; durak direği ve 74 için bir varyant yeterli olabilir. |
| `hospital` | B2, C1 | Yok. |
| `call_center` | A7–A11 | Yok. Ekran, kulaklık, liste. |
| `kitchen` | C8, C10c, C11, F3 | `home_inside` yakın. Masa ve duvar saati eklenmiş bir varyant olabilir. |
| `room_214` | B18b, C15a2 | `door_inside` yakın. Kapının arkasındaki kurşun kalem çizgileri için küçük bir ek gerekiyor. |
| Sarı ışık | K4, F6 | `red_light`; ışık rengi bir bayrakla sarıya dönebilir. Küçük bir ek. |
| Kapı aralığı resmi (koridor) | Boş Vardiya kapısı | Yok. Gece lobisinin kapı aralığından görünüşü; `lobby` çiziminin uzak hâli. |

**Toplam:** 5 yeni çizim, 3 varyant ve 1 kapı aralığı resmi. Mevcut 33 resimden 9'u doğrudan kullanılıyor.

### 3.3 Koridor
- `doors.json`'a bir kapı eklenir: **Boş Vardiya**.
- **Yer:** Sol duvarda, Bekleme Salonu'nun karşısı (z ≈ 5,85). İki "bekleme" kapısı yüz yüze gelir. Kesin yer Aşama 3'te ekran görüntüsüyle onaylanacak.
- **Işık:** Mevcut `fluorescent` deseni. İstersen tabeladaki yanmayan L için küçük bir `sign` deseni eklenebilir (Aşama 3, isteğe bağlı).
- **Kapı önündeki eşya:** 214'ün anahtarı (`key`). `door.gd`'de 3–4 satırlık bir çizim.
- **Ses ve metinler:**
  - Kapı döngüsü: `door_fluorescent`.
  - `sound`: "Bir döner kapı. Uzakta bir otogar anonsu."
  - `moment`: "Bir otel lobisi. Pencerenin yanındaki koltukta yaşlı bir adam. Masada kimse yok."
  - Bu iki metin 01 Bible §7'deki "otogar anonsu" fikrinden geliyor. **Yeni metin oldukları için onayına sunuluyor.**

---

## 4. Seçim ve bayrak sisteminin mimariye entegrasyonu

- **Tek hikâye dosyası:** `data/stories/bos_vardiya.json`. Prolog, Kırılma, A, B, C ve Final aynı hayatın içinde. Prolog bayrakları (`p_answered`, `p_tea`, `k_texted`) üç kolda doğrudan okunur; hayatlar arası okuma gerekmez.
- **Bayrak adları 06 ile aynı.** Tek bir çakışma var: `d_stayed` hem B'de hem C'de kullanılıyor ve Final ikisini ayrı okuyor (`B:d_stayed`, `C:d_stayed`). Veride `d_b_stayed` ve `d_c_stayed` olacak. Bu bir yeniden adlandırma; anlamı ve metni aynı.
- **Hub bayrakları (yeni, iç kullanım):** `a_done`, `b_done`, `c_done`. Bir kolun son ekranından K5'e dönerken yazılır.
- **Diğer hayatlarla bağ:** Yok (Bible §7). Boş Vardiya tamamlanınca bayrakları `life_flags["bos_vardiya"]` olarak saklanır, ama 0.4'ün üç hayatı onları okumaz. Sızıntı riski yok.
- **Motor eklentileri.** İkisi de veri formatını genişletir, eskisini değiştirmez:

| Kod | Ne | Nerede | Eski hayatlara etkisi |
| --- | --- | --- | --- |
| E1 | `text` bir satır dizisi olabilir; her satır `resolve()` ile çözülür (finaldeki satırlarla aynı kural) ve satır sonlarıyla birleştirilir | `story_manager.gd: current()`, `story_logic.py` | Yok. Eski metinler düz dize olarak kalıyor; o yol değişmiyor. |
| E2 | `hub` düğümü: en fazla 3 seçenek (`label`, `if`, `set`, `next`). Koşulu tutmayan seçenek gösterilmez. Dikey düğmeler hâlinde, kartın altında, mevcut `choices` stiliyle. | `story_manager.gd` (`current`, `choose_option`), `story_scene.gd` (`_show_hub`), `story_logic.py` | Yok. Eski hayatlarda `hub` yok. |

Bunların dışında yeni sistem, sayaç ya da puan **yok**.

---

## 5. A, B ve C kollarının bağımsız çalışması

- **Hub'ın kuralı:**
  - Her kol K5'ten başlar.
  - Kol yalnızca Prolog ve Kırılma bayraklarını ve **kendi** bayraklarını okur.
  - Kol bitince `x_done` yazılır ve K5'e dönülür.
- **Denetlenecek kural (yeni, T4):**
  - A düğümleri `b_*`, `c_*`, `d_b_*`, `d_c_*` bayraklarını okuyamaz. B ve C için de aynı kural geçerli.
  - Yalnızca Final düğümleri hepsini okur.
  - İhlal, doğrulama aracında hata sayılır.
- **Revizyon 02.2 denetimi:** 06'da her kolun kendi geçmişi kurulu (C3c, C2b vb.). Uygulama bu bağımsızlığı yalnızca korumak zorunda.
- **Sıra:**
  - 3 kol için 6 farklı sıra var. Testler altısını da yürütecek.
  - Kolların hiçbirinde "önce şu oynanmış olmalı" varsayımı yok.

---

## 6. Ortak Prolog, Kırılma ve Final akışı

```text
Koridor: Boş Vardiya kapısı
  └─ P0 … P9  (Prolog, 13 ekran)
  └─ K0 … K4  (Kırılma; K4'te 'pause' sessizliği)
  └─ K5  HUB (tam hâli: "Her şey durur…")
        ├─ A0 … A20 ─┐
        ├─ B0 … B18 ─┼─ x_done yaz → K5 HUB (kısa hâli: yalnızca son satır ve kalan kapılar)
        └─ C0 … C16 ─┘
  └─ üçü de bitince: F0 … F5 → F6 ending → hayat tamamlanır → koridor
```

- **K5'in iki hâli:** İlk girişte tam metin; sonra yalnızca "Kavşağın ortasında üç kapı var" ve kalan kapılar (06'daki not). Varyant olarak tek bir hub düğümünde.
- **Kaydetme:** Her karar ve dokunuşta yazılıyor. Uygulama A'nın ortasında kapanırsa A'nın ortasından devam eder.
- **Final:** Ancak üç kol bitince açılır (`a_done ∧ b_done ∧ c_done`). F6 bir `ending` düğümü; hayatı tamamlar ve koridora döner.
- **Koridor finaliyle (Son Tren) ilişkisi:** Karar K2.

---

## 7. Görsel ve ses varlıklarının eşleştirilmesi

### 7.1 Resimler (mevcut 33 resimden kullanılanlar)
| Mevcut anahtar | Boş Vardiya'da |
| --- | --- |
| `home_inside` | P1, K1, K2, K3, B3, B5, B15, B17, C9, C10a |
| `phone_table` | P2, P3, A12, A20, B3b, B6, C3 |
| `red_light` (+ sarı) | P4, K4, K5, A1, A2, B1 |
| `empty_street` | A3b, C2b (galeri), A17 |
| `drawer` | A16, A17b, A19-Na |
| `window_street` | C2, C13b |
| `suitcase` | C12, C13 |
| `car_window` | C13a (otobüs camı) |
| `stairwell` | C15a2 |
| `letter` / `letter_blank` | B14b, C15b (son sayfa) |

### 7.2 Ses
| İhtiyaç | Mevcut | Karar |
| --- | --- | --- |
| Yağmur, korna (yarıda kesilen), adım, kapı, kâğıt, kalem, döner kapı | `rain`, `horn`, `steps`, `door_open`, `door_close`, `paper`, `pen` | Kullan |
| Lobi uğultusu | `door_fluorescent`, `room` | Kullan (Boş Vardiya'nın ortam sesi) |
| Telefon titreşimi | `tap` | Kullan |
| Otobüs | `door_traffic` | Kullan |
| Müzik | `music_life`, `music_ending` | Kullan. Yeni müzik yok. |
| **Klavye** (P9, B5) | Yok | Önce `tap` ile dene. Yetersizse raporla. |
| **Uzak siren** (B1) | Yok | Önce sessiz bırak (K4'ün sessizliği zaten var). Yetersizse raporla. |
| **Çaydanlık** (A4, C8) | Yok | Sessiz bırak. |

Yeni ses ancak sen onaylarsan, CC0 kaynaktan ve lisansı kontrol edilerek eklenir (K4).

---

## 8. Test planı

| Kod | Test | Araç | Ölçüt |
| --- | --- | --- | --- |
| T1 | **Eski hayatlarda regresyon** | `validate_story.py`, `narrative_check.py`, `test_logic.gd` | 0.4 sonuçlarıyla birebir: 142/142, 0 sızıntı. Eski testlerin hepsi geçer. |
| T2 | Eski kayıtlar | `test_logic.gd` | 0.2, 0.3 ve 0.4 kayıtları açılır. Boş Vardiya kapısı "girilmemiş" görünür. |
| T3 | **Metin sadakati** | Yeni: `tools/bv_build.py --check` | 06'daki her satır JSON'da harfi harfine var; JSON'da 06'da olmayan metin yok. Tek istisna 06'nın kendisinin söylediği yapı metinleri (kapı adları). |
| T4 | **Kol bağımsızlığı** | Yeni: `tools/bv_check.py` | A, B ve C düğümleri başka kolun bayrağını okumaz. 6 sıranın hepsinde her kolun ekranları aynı koşullarla görünür. |
| T5 | Bayrak yazma ve okuma | `bv_check.py` | 26 bayrak (ve 3 hub bayrağı) yazılıyor ve okunuyor. Okunup yazılmayan 0. Kopuk bağlantı 0. |
| T6 | Ulaşılabilirlik | `bv_check.py` (simülasyon) | Her koşullu satır, seçenek varyantı ve hub seçeneği en az bir kez görünür. Ulaşılamayan düğüm yok. |
| T7 | Sayfa sığması | Godot ekran turu (Xvfb) | Her sayfa 720×1280'de kartın arkasına taşmadan okunur. Görüntü dosyaları ekte. |
| T8 | Akış | `test_logic.gd` (yeni testler) | Prolog bir kez. Hub'da kalan kapılar doğru. Final yalnızca üçü bitince. A'nın ortasında kaydet → devam. Hayat tamamlanınca koridora dönüş. |
| T9 | Koridor | `test_logic.gd` ve ekran görüntüsü | 6 kapı. K2 kararına göre Son Tren finalinin koşulu. Eski üç hayatın `MEMORY` sesleri değişmedi. |
| T10 | Cihazlar | Dışa aktarma ve tarayıcı testi | Linux, Windows, Web (Playwright ile tıklama turu) ve imzalı Android APK. |

## 8.1 Riskler
| Risk | Olasılık | Önlem |
| --- | --- | --- |
| Sayfalama ritmi bozar: bir cümle bir sayfada, devamı ötekinde | Orta | Bölme yalnızca satır sonlarında yapılır. Ekran turunda gözle bakılır, gerekirse sayfa sınırı ayarlanır. Metin değişmez. |
| 36 dakika, tek oturuşta uzun | Orta | Kayıt zaten her adımda yazılıyor. Hub, doğal bir durma noktası. |
| Hub, yeni bir arayüz öğesi | Düşük | Mevcut düğme stiliyle, en fazla 3 düğme. Eski hayatlarda hiç görünmez. |
| Son Tren finalinin değişmesi | Karara bağlı | K2. |
| Yeni çizimlerin mevcut dille uyumsuz olması | Orta | Aynı palet, aynı `_person`, `_glow` ve `_rect` yardımcıları. `art_gallery.gd` ile eski resimlerle yan yana görüntü. |
| Kayıt dosyasının büyümesi (~220 geçmiş adımı) | Düşük | Birkaç KB. Sorun değil. |
| Godot'nun yeniden indirilmesi | Kesin | Önce var mı diye bakılır. İş bitince silinir. |

---

## 9. Uygulama aşamaları

Her aşamanın sonunda değişen dosyaları, yapılan işi ve test sonuçlarını raporlayıp onayını bekleyeceğim. Her aşama ayrı commit'lerle ilerler; her biri tek başına geri alınabilir.

| Aşama | İş | Değişecek dosyalar | Çıktı |
| --- | --- | --- | --- |
| **1 · Motor** | E1 (satır koşulları), E2 (hub). Python ikizi. Sayfa kapasitesinin ölçülmesi. Eski hayatlarla tam regresyon (T1, T2). | `story_manager.gd`, `story_scene.gd`, `story_logic.py`, `validate_story.py`, `test_logic.gd` | 0.4 davranışı birebir aynı. Yeni özellikler küçük bir deneme hikâyesiyle test edilmiş. Sayfa sınırı ölçülmüş. |
| **2 · Veri** | `bv_build.py`: 06'yı ayrıştırıp `bos_vardiya.json` üretir (sayfalama, bayraklar, hub). `bv_check.py` (T3–T6). Bu aşamada resimler geçici olarak mevcut anahtarlarla. | `data/stories/bos_vardiya.json` (yeni), `tools/bv_build.py` ve `tools/bv_check.py` (yeni) | Hikâye uçtan uca oynanabilir (başsız). Metin sadakati ve kol bağımsızlığı kanıtlanmış. |
| **3 · Koridor** | Kapı (`doors.json`), anahtar eşyası, `MEMORY` girişi. K2'ye göre final koşulu ve metni. | `doors.json`, `door.gd`, `corridor.gd`, `game_manager.gd` (K2'ye göre), `test_logic.gd` | Koridordan girilebilir. Eski final K2'ye göre korunmuş ya da güncellenmiş. Ekran görüntüleri. |
| **4 · Resim ve ses** | 5 yeni çizim, 3 varyant, kapı aralığı resmi. Ses eşleştirmesi. | `peek_scene.gd`, `bos_vardiya.json` (yalnızca `art` ve `sfx` alanları) | Galeri görüntüsü; eski ve yeni resimler yan yana. |
| **5 · Doğrulama ve sürüm** | T1–T10 tam koşu, ekran turları, dışa aktarmalar. Sürüm 0.5.0; CHANGELOG, README ve TEST_RESULTS. | `project.godot` (sürüm), belgeler, `export_presets.cfg` (Android `version/code`) | Test raporu, oynanabilir sürümler. |

---

## 10. Senin kararını bekleyen konular

| # | Karar | Seçenekler | Önerim |
| --- | --- | --- | --- |
| **K1** | Kapı yapısı | (a) Koridorda tek "Boş Vardiya" kapısı; Fren, Ekran ve Ev içeride, K5'teki hub'da. (b) Koridorda üç ya da dört ayrı kapı. | **(a).** Koridorun geometrisi ve 0.4'ün kapı düzeni neredeyse hiç değişmez. 06'daki K5 zaten kavşakta üç kapı anlatıyor. (b), kapı görünürlük koşulları ve koridorun uzatılması gibi yeni koridor mekanikleri gerektirir. |
| **K2** | Son Tren finali | (a) Boş Vardiya finale **sayılmaz**; Son Tren, 0.4'teki gibi üç hayattan sonra açılır. (b) Sayılır; final dört hayattan sonra açılır ve "Arkanda üç kapı" metni değişir. | **(a).** Boş Vardiya bilinçli olarak bağımsız bir hayat (Bible §7). 0.4'ün finali ve metni olduğu gibi kalır. Teknik olarak `doors.json`'da kapıya `"finale": false` alanı eklenir. |
| **K3** | Uzun metin | (a) Sayfalama, metin değişmez. (b) Uzun metinler için resmi küçülten yeni bir okuma düzeni. | **(a).** Sanat dili ve ritim korunur. |
| **K4** | Eksik 3 ses | (a) Mevcut seslerle ya da sessizlikle. (b) CC0 kaynaktan ekle. | **(a)** ile başla, Aşama 4'te dinleyip raporla. |
| **K5** | Koridordaki kapı metinleri | §3.3'teki `sound` ve `moment` önerileri | Onaylarsan ya da değiştirirsen kullanırım. |
| **K6** | Yedek etiketi | `v0.4.0-yedek` etiketini uzak depoya da gönder / yalnızca yerelde kalsın | İstersen gönderirim; zorunlu değil, `9e2fc89` zaten uzakta. |

Bu kararlar alınmadan Aşama 1'e başlamayacağım. Aşama 1, K1 ve K3'e bağlı; K2, K4 ve K5 Aşama 3 ve 4'e kadar beklenebilir.
