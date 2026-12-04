# 23 · Kayıt Güvenliği Raporu: 0.5.x Düzeltmesi (K-58)

*Revizyon 19 · K-58 (a) onaylandı (V-54). Yalnızca H-1, H-2 ve H-3 düzeltildi. Kayıt biçimi **v1** kaldı; kayıt v2 bu düzeltmeye karışmadı.*

*`06_SCENES.md`, oyun JSON'u, Story Bible, görsel ve ses değişmedi. `bv_build.py` çalıştırılmadı. Gerçek kullanıcı kayıtlarına dokunulmadı. Faz 1b ve Faz 2 başlamadı.*

Etiketler: **DOĞRULANDI**, **TEST EDİLDİ, BAŞARISIZ**, **TEST EDİLEMEDİ**, **ÖNERİ**, **AÇIK KARAR**.

---

## 0. Özet

| | Düzeltmeden önce (0.5.0) | Düzeltmeden sonra | Etiket |
| --- | --- | --- | --- |
| Kayıt yazılırken `kill -9` | 40 denemenin **30'unda** ilerleme kayboldu (boş `save.json`) | 40 denemenin 40'ında, ek 200 denemenin 200'ünde ilerleme geri geldi | DOĞRULANDI |
| Bozuk, kesik, boş, yanlış türde kayıt | Sessizce boş oyun ya da yarım durum; ilk kayıtta dosya ezildi; bir biçimde `SCRIPT ERROR` | Dosya silinmez, kenara alınır; varsa yedekten açılır; oyuncuya söylenir; `SCRIPT ERROR` yok | DOĞRULANDI |
| Final | 8 senaryonun 4'ünde kayboldu | 8 senaryonun 8'i doğru | DOĞRULANDI |
| Mevcut test paketleri | Hepsi geçti | Hepsi geçti; sonuçlar aynı | DOĞRULANDI |
| Yeni kayıt güvenliği testleri | 69 kontrolün 41'i başarısız | 69 kontrolün 69'u geçti | DOĞRULANDI |
| Eski oyuncu ilerlemesi | — | Hiçbir testte kaybolmadı | DOĞRULANDI |
| Windows, Android, Web, gerçek güç kesintisi | — | Denenmedi | TEST EDİLEMEDİ |

---

## 1. Değiştirilen dosyalar

| Dosya | Satır (+ / −) | Ne değişti |
| --- | --- | --- |
| `scripts/save_manager.gd` | +157 / −16 | Atomik yazım, yedek, yükleme sırası, kayıt doğrulaması, okunamayan dosyayı kenara alma, oyuncu bildirimi |
| `scripts/game_manager.gd` | +7 / −0 | `finale_due()`: final üç hayat ve `finale_seen` üzerinden hesaplanır |
| `scripts/corridor.gd` | +25 / −1 | Final koridora her girişte hesaplanır; kayıt bildirimi koridorun kendi altyazısıyla bir kez gösterilir |

Başka kod, sahne, veri, ses ya da görsel dosyası değişmedi. `project.godot`'taki sürüm (`0.5.0`) ve `CHANGELOG.md` değiştirilmedi: izin verilen kapsamda değiller (§10, adım 1).

---

## 2. Her değişikliğin gerekçesi

### 2.1 H-2: Kayıt yazımı atomik değildi → atomik yazım (`save_manager.gd`)

**Eski davranış:** `FileAccess.open(WRITE)` dosyayı önce boşaltıyor, JSON metni ancak sonra hazırlanıyordu. Kayıt her ekranda ve uygulama arka plana düşerken yazılıyor; işletim sisteminin uygulamayı öldürdüğü an tam bu.

**Yeni sıra (`_write_atomic`):**
1. Metin önce, bellekte hazırlanır.
2. `save.tmp`'ye yazılır, `flush` edilir, hata denetlenir.
3. `save.tmp` geri okunur ve metinle bayt bayt karşılaştırılır. Tutmazsa `save.json`'a dokunulmaz.
4. Var olan `save.json`, `save.bak`'a **kopyalanır** (taşınmaz: `save.json` hiçbir anda eksik kalmaz; 22. belge Ö-3).
5. `save.tmp`, `save.json`'un üzerine yeniden adlandırılır.
6. Yeniden adlandırma başarısız olursa (dosyanın üzerine adlandırmayan bir platform) `save.tmp` kopyalanır. Önceki dosya zaten `save.bak`'ta.

`settings.json` da aynı yolla yazılır (yedeksiz).

**Ölçülen bedel:** 9,1 KB'lık kayıtta (Boş Vardiya'nın ortası) ortanca yazım süresi 0,40 ms'den 0,60 ms'ye çıktı (p95: 0,50 → 0,81 ms; bu makinede, 300 yazım).

### 2.2 H-1: Bozuk kayıt sessizce boş oyun açıyordu → doğrulama, yedek, kenara alma (`save_manager.gd`)

**Eski davranış:** Okunamayan `save.json` boş durum veriyordu; "Devam" görünüyordu ama durum boştu; ilk kayıt eski dosyayı kalıcı olarak eziyordu. Türleri bozuk bir kayıt `from_dict`'te `SCRIPT ERROR` veriyordu (H-3b).

**Yeni davranış (`load_game`):**
- **Yükleme sırası:** `save.json` → `save.tmp` → `save.bak`. Okunabilen bir `save.tmp` yalnızca yazım yeniden adlandırmadan hemen önce kesildiyse bulunur; `save.bak`'tan yenidir.
- **Okunabilir sayılma (`_valid`):** JSON nesnesi; `version` sayı ve `≤ 1`; `game`, `story`, `door_states`, `life_flags` doğru türde; kapı sayaçları sayı, `entered` / `completed` / `finale_seen` bool; süren hayatın alanları doğru türde. Eksik alanlar eskisi gibi varsayılanla dolar (0.2 ve 0.3 kayıtları açılmaya devam eder).
- **Okunamayan `save.json` ya da `save.bak` silinmez:** `save.broken.<unix>.json` olarak kenara alınır. Böylece sonraki yazım onun üzerine yazamaz.
- **Geri getirilen kayıt** (`save.tmp` ya da `save.bak`'tan) hemen atomik olarak `save.json`'a yazılır; tek kopya olarak kalmaz.
- **Yarım hayat açılamazsa** (süren hayatın düğümü ya da hikâye dosyası yoksa) kapılar ve yaşanmış hayatlar yüklenir; dosyanın o anki hâli `save.broken.*` olarak **kopyalanır**, oyuncuya söylenir.
- **"Devam"** yalnızca okunabilen bir kayıt yüklendiyse ya da yazıldıysa görünür (`has_save()` artık dosyanın varlığına değil yüklemenin sonucuna bakar).
- **Yeni oyun** eski kaydı önce silmez; yeni kayıt onu tek adımda değiştirir, eskisi `save.bak` olarak kalır.
- JSON ayrıştırması `JSON.new().parse()` ile yapılır: bozuk dosya motor günlüğüne hata basmaz; durum uyarı olarak yazılır.

**Oyuncuya bildirim (`corridor.gd`):** Sessiz kalmamak için koridorun kendi altyazısı (`caption` + `note`) bir kez kullanılır. Yeni çizim, ses ya da düzen yok.

| Durum | Altyazı | Alt satır |
| --- | --- | --- |
| Hiçbir kayıt okunamadı | Kayıt okunamadı. | Dosya silinmedi, yanına saklandı. |
| `save.json` okunamadı, yedekten açıldı | Son kayıt okunamadı. | Bir önceki kayıttan devam ediliyor. |
| Yarım hayat açılamadı | Yarım kalan hayat açılamadı. | Kayıt dosyası silinmedi, yanına saklandı. |

Görüntüler: `kayit_guvenligi/goruntuler/unreadable.png` (hiçbir kayıt okunamadı), `from_bak.png` (yedekten açıldı). Bu üç metin oyuncuya görünen yeni metinlerdir; ifadeleri değiştirmek istersen tek dosyada (`save_manager.gd`) duruyorlar.

### 2.3 H-3: Final kaybolabiliyordu → final hesaplanır (`game_manager.gd`, `corridor.gd`)

**Eski davranış:** Final yalnızca `pending_epilogue` doğruyken açılıyordu; bu bayrak kayda yazılmıyor. `finale_seen` ise ancak "Bin / Vazgeç" seçilince yazılıyor. Arada uygulama kapanırsa final bir daha gelmiyordu.

**Yeni davranış:**
- `GameManager.finale_due() = all_lives_completed() ∧ ¬finale_seen` (22. belge Ö-7). Ayrı bir "bekleyen final" bayrağı yok; bilgi kayıtta zaten var.
- Koridor bunu iki yerde sorar: hayattan dönüşte (`_start_return`, eskiden `pending_epilogue` şartı vardı) ve menüden koridora girişte (`_walk_in`, eskiden hiç sormuyordu).
- `pending_epilogue` yalnızca "Arkanda bir kapı kapandı." altyazısını yönetmeye devam eder (R46).
- Final, kayıt bildiriminden önce gelir. Bildirim beklemede kalır ve finalden sonraki ilk koridor girişinde gösterilir.

---

## 3. Test ortamı ve kayıtların korunması

- **Gerçek kayıt yedeklendi:** Bu kapsayıcıdaki `user://save.json` (`ae220ecb…`) işe başlamadan önce geçici klasöre kopyalandı. İş bittiğinde aynı özet: **dokunulmadı.** Hiçbir test gerçek kullanıcı klasörünü kullanmadı.
- **Her test koşusu ayrı bir kullanıcı veri klasöründe** (`XDG_DATA_HOME`, `XDG_CONFIG_HOME`, `XDG_CACHE_HOME` geçici klasörde) ve her senaryo için sıfırdan.
- **Önce / sonra:** Düzeltmeden önceki kod, geçici klasörde projenin bir kopyasına (`base`) konuldu. Aynı test betikleri iki projede de çalıştı.
- **Senaryo kayıtları:** Faz 0'ın ve gece çalışmasının v1 örnekleri, bu kapsayıcının gerçek kaydının kopyası, `test_logic.gd`'deki 0.2 ve 0.3 biçimli kayıtlar, yedi bozuk biçim.
- **Betikler:** `kayit_guvenligi/betikler/` (`save_probe.gd`, `run_tests.py`, `suites.sh`, `notice_shot.gd`, `k56_check.py`). Sonuçlar: `kayit_guvenligi/sonuclar/`.

---

## 4. Önceki ve sonraki test sonuçları

### 4.1 Mevcut test paketleri

| Paket | Önce | Sonra | Etiket |
| --- | --- | --- | --- |
| `test_logic.gd` | 50.054 / 0 | **50.054 / 0** | DOĞRULANDI |
| `test_engine_ext.gd` | 32 / 0 | **32 / 0** | DOĞRULANDI |
| `test_bos_vardiya.gd` | 3.495 / 0 | **3.495 / 0** | DOĞRULANDI |
| `test_engine_ext.py` | 17 / 0 (gece) | **17 / 0** | DOĞRULANDI |
| `validate_story.py` (4 hikâye) | OK | **OK** | DOĞRULANDI |
| `bv_check.py` | OK + C13b | **OK + C13b** (bilinen açık) | DOĞRULANDI |
| `narrative_check.py --map <geçici>` | 142 / 142, sızıntı 0 | **142 / 142, sızıntı 0** | DOĞRULANDI |
| `bv_fit_check.gd` | 0 taşma | **0 taşma** | DOĞRULANDI |
| `screenshot_tour.gd` | 55 görüntü | **55 görüntü** | DOĞRULANDI |
| `finale_tour.gd` | 2 görüntü | **2 görüntü** | DOĞRULANDI |

Python paketleri Godot kodunu çalıştırmaz; düzeltmeden etkilenmezler. Onların "önce" değerleri aynı kaynak dosyalarla yapılan gece koşusundan (22. belge §2.1); "sonra" bu düzeltmeden sonra yeniden çalıştırıldı. Tur görüntüleri gerçek zamanla çekildiği için koşudan koşuya piksel farkı veriyor (iki "önce" koşusu arasında da aynı ölçüde); görüntüler gözle karşılaştırıldı, düzen ve içerik aynı.

### 4.2 Yeni kayıt güvenliği testleri (69 kontrol)

| Bölüm | Kontrol | Önce: başarısız | Sonra: başarısız |
| --- | --- | --- | --- |
| Kayıt biçimleri ve kurtarma | 45 | 31 | **0** |
| Yazımın aşamalarında kapanma | 14 | 5 | **0** |
| `kill -9` (40 deneme) | 1 | 1 (30 kayıp) | **0** |
| Final | 8 | 4 | **0** |
| Yazım süresi | 1 | ölçüm | ölçüm |
| **Toplam** | **69** | **41** | **0** |

"Önce" sütunundaki başarısızlıkların bir kısmı yalnızca yeni düzeni sınar (ör. "eski dosyanın kopyası `save.bak`'ta duruyor"); 0.5.0'da `save.bak` yoktu. Oyuncuya etki eden önce-başarısızlıkları §5–§7'de ayrı ayrı.

---

## 5. Çökme testleri

### 5.1 Gerçek `kill -9`

Oyunun kendi `SaveManager.save()`'i, Boş Vardiya'nın ortasındaki dolu bir kayıtla (9,1 KB) durmadan yazar; süreç rastgele bir anda (`0,05–0,6 sn`) `SIGKILL` ile öldürülür; sonra oyun yeniden açılır ve yüklenen durum ilk kayıtla karşılaştırılır (yalnızca her yazımda artan sayaç farklı olabilir).

| | Deneme | İlerleme kayboldu | Hangi dosyadan açıldı | Etiket |
| --- | --- | --- | --- | --- |
| Önce | 40 | **30** (`save.json` 0 bayt) | 10'u `save.json` | TEST EDİLDİ, BAŞARISIZ |
| Sonra | 40 | **0** | 40'ı `save.json` | DOĞRULANDI |
| Sonra (ek) | 200 | **0** | 200'ü `save.json` | DOĞRULANDI |

### 5.2 Yazımın her aşamasında bırakılan dosya durumu

Gerçek öldürme bu pencerelere seyrek düşer; bu yüzden her aşamada diskte kalacak dosyalar ayrıca kuruldu ve oyun bunlarla açıldı. "Eski" = bir önceki kayıt, "yeni" = yazılmakta olan.

| # | Kapanma anı | Diskte kalan | Açılan | Kayıp | Etiket |
| --- | --- | --- | --- | --- | --- |
| P-1 | `save.tmp` yazılırken | `save.json` eski, `save.tmp` yarım, `save.bak` | `save.json` (eski) | Yok; yazılmakta olan karar | DOĞRULANDI |
| P-2 | `save.tmp` yazıldı, kopyadan önce | `save.json` eski, `save.tmp` yeni | `save.json` (eski) | Yok; yazılmakta olan karar | DOĞRULANDI |
| P-3 | `save.bak` kopyalanırken | `save.json` eski, `save.tmp` yeni, `save.bak` yarım | `save.json` (eski) | Yok | DOĞRULANDI |
| P-4 | Kopyadan sonra, yeniden adlandırmadan önce | `save.json` eski, `save.tmp` yeni, `save.bak` eski | `save.json` (eski) | Yok | DOĞRULANDI |
| P-5 | Yeniden adlandırmadan sonra | `save.json` yeni, `save.bak` eski | `save.json` (yeni) | Yok | DOĞRULANDI |
| P-6 | Yeniden adlandırma "sil + taşı" ise, arada (Windows olasılığı) | `save.tmp` yeni, `save.bak` eski; `save.json` yok | `save.tmp` (yeni) | Yok | DOĞRULANDI |
| P-7 | 0.5.0'ın bıraktığı boş `save.json` | `save.json` 0 bayt | Yeni oyun; dosya kenara alındı; oyuncuya söylendi | Dosyada ilerleme yoktu | DOĞRULANDI |

**Sınır:** Yazım kesildiğinde, **o an yazılmakta olan** son karar kaybolabilir (P-1 … P-4). Daha önceki her şey kalır. Bu, kaydı her ekranda yazan bir oyunda önlenemeyen en küçük kayıptır.

Önce: P-1 … P-5'te 0.5.0 yalnızca `save.json`'u okuduğu için aynı sonucu verdi; P-6'da (`save.json` yok) ilerlemeyi bulamadı, P-7'de boş oyun açtı ve dosyayı ezdi.

---

## 6. Kayıt kurtarma sonuçları

### 6.1 Bozuk kayıt, yedek yok

| Biçim | Önce | Sonra | Etiket |
| --- | --- | --- | --- |
| Boş dosya | "Devam" boş oyun; ilk kayıtta dosya ezildi | Kenara alındı; "Devam" yok; oyuncuya söylendi | DOĞRULANDI |
| Kesik JSON | Aynı | Aynı | DOĞRULANDI |
| Çöp | Aynı | Aynı | DOĞRULANDI |
| JSON dizi | Aynı | Aynı | DOĞRULANDI |
| Türleri bozuk (`life_flags` metin, `completed: "evet"`) | **`SCRIPT ERROR`**; yaşanmış hayatların bayrakları kayboldu, dosya ezildi | Kenara alındı; `SCRIPT ERROR` yok | DOĞRULANDI |
| Sürümü yeni (`version: 99`) | v1 gibi yüklendi, **üzerine yazıldı** | Kenara alındı, silinmedi (R54) | DOĞRULANDI |
| Süren hayatın düğümü yok | Kapılar ve hayatlar yüklendi; süren hayat düştü; dosya ezildi | Kapılar ve hayatlar yüklendi; dosyanın kopyası saklandı; oyuncuya söylendi | DOĞRULANDI |

### 6.2 Yedekten kurtarma

| Durum | Önce | Sonra | Etiket |
| --- | --- | --- | --- |
| `save.json` kesik / çöp / boş / türleri bozuk, `save.bak` geçerli (4 senaryo) | Yedek okunmuyor: boş oyun ya da yarım durum | İlerleme yedekten; bozuk dosya kenarda; yedek silinmedi; yeniden açılışta aynı | DOĞRULANDI |
| Yalnızca `save.bak` | Boş oyun | İlerleme geri geldi | DOĞRULANDI |
| Yalnızca tam `save.tmp` | Boş oyun | İlerleme geri geldi | DOĞRULANDI |

### 6.3 Eski kayıtların korunması ve normal yükleme / kaydetme

Altı geçerli kayıt (üç v1 örneği, bu kapsayıcının gerçek kaydının kopyası, 0.2 ve 0.3 biçimi) yüklendi → kaydedildi → oyun yeniden açıldı.

| | Önce | Sonra | Etiket |
| --- | --- | --- | --- |
| İlerleme (kapılar, yaşanmış hayatlar, final, süren hayatın düğümü ve geçmişi) | 6 / 6 aynı | **6 / 6 aynı** | DOĞRULANDI |
| İlk kayıttan sonra eski dosya | Ezildi | `save.bak` olarak bayt bayt duruyor (6 / 6) | DOĞRULANDI |
| `test_logic.gd`'nin kendi kayıt testleri (0.2, 0.3 kaydı, yeni oyun, yeniden yükleme) | Geçti | Geçti | DOĞRULANDI |

---

## 7. Final testleri

Koridor sahnesi gerçekten çalıştırıldı (60 fps sabit, 40 sn) ve görülen durumlar kaydedildi.

| Senaryo | Önce | Sonra | Etiket |
| --- | --- | --- | --- |
| Son hayattan sonra, final ekranından önce kapandı → açılış, Devam | Final **yok** | Final geldi | DOĞRULANDI |
| Son hayatın sonunda kapandı, Devam ile koridora dönüş | Final **yok** | Final geldi | DOĞRULANDI |
| Kesintisiz akış (hayattan dönüş) | Final geldi | Final geldi | DOĞRULANDI |
| Final ekranında, seçimden önce kapandı → yeniden açılış | Final **yok** (ilk açılışta da gelmedi) | İki açılışta da final geldi | DOĞRULANDI |
| Final seçildi, jenerikte kapandı → yeniden açılış | — (final hiç gelmedi) | Final bir daha gelmedi; `finale_seen` kayıtta | DOĞRULANDI |
| Final daha önce görülmüş | Gelmedi | Gelmedi | DOĞRULANDI |
| Yalnızca iki hayat yaşanmış | Gelmedi | Gelmedi | DOĞRULANDI |
| Boş Vardiya'nın ortasında kayıt | Devam hayata döndü | Devam hayata döndü; final yok | DOĞRULANDI |

Görüntü: `kayit_guvenligi/goruntuler/finale_restart.png` (yeniden açılış ve Devam'dan sonra koridor: "Arkanda üç kapı kapandı.").

---

## 8. Bilinen riskler

| # | Risk | Durum | Etiket |
| --- | --- | --- | --- |
| R53 | Gerçek güç kesintisinde `flush` sonrası verinin diskte olup olmadığı. GDScript'ten `fsync` çağrılamıyor. | Yükleme sırası en kötü durumda son yazımı kaybettirir (§5.2); daha eskisini değil. Ölçülemedi. | TEST EDİLEMEDİ |
| R53 | Windows'ta Godot'nun yeniden adlandırması var olan dosyanın üzerine atomik mi? | "Sil + taşı" olsa bile P-6 durumu test edildi ve kayıpsız. Yeniden adlandırma tümden başarısız olursa kopyaya düşen yol **yalnızca kodda**; bu ortamda tetiklenemedi. | TEST EDİLEMEDİ |
| R54 | Kayıt v2 yazan bir sürümden 0.5.x'e geri dönen oyuncunun kaydı okunamaz sayılır, `save.broken.*` olarak kenara alınır. | Silinmez; ama v2 sürümüne dönünce `save.json`'da bulunmaz. Faz 2'de v2 sürümü `save.broken.*` içindeki v2 kayıtlarını aramalı (18. belge Sürüm 2 §2.1). | ÖNERİ |
| R55 | Süren hayatın düğümü hikâye dosyasından kalkarsa (içerik değişikliği) o hayat sürdürülemez. | Kapılar ve hayatlar korunur; dosyanın kopyası saklanır; oyuncuya söylenir. Hayatın içindeki ilerlemeyi kurtarmak Faz 2'nin D-8 kuralının işi. | DOĞRULANDI (davranış), çözüm Faz 2 |
| — | `save.broken.*` dosyaları birikebilir. | Her biri bir bozulma olayı; sıradan oyunda oluşmaz. Temizlik yok; bilinçli olarak. | — |
| — | Bildirim, yedekten açılıp doğrudan yarım hayata dönen oyuncuya o hayat bitene kadar gösterilmeyebilir: hayat bitince koridorda önce "Arkanda bir kapı kapandı." gelir, bildirim bekler. | Oyuncu yedekteki noktadan devam eder; ilerleme kaybı yok. Yalnızca bildirimin zamanı. | DOĞRULANDI (davranış) |
| — | Yeni üç bildirim metni oyuncuya görünür. | İfadeler §2.2'de; değiştirmek tek dosya. | AÇIK KARAR (metin) |

---

## 9. K-55 … K-59 kararlarının güncel durumu

| # | Karar (V-54) | Durum | Nerede |
| --- | --- | --- | --- |
| **K-55** | (c) Y-C: B14c'deki geçiş açıklanmadan kalır; Faz 3 oyuncu testinde gözlenir | Kaydedildi. "Derya gündüz şubede" çelişkisi kaydedildi; **"Derya gündüz bankada" düzeltmesi öneri (Ö-6a), onay bekliyor, uygulanmadı.** | 7. belge; 21. belge §2, §3 |
| **K-56** | (b) Göçle gelen B'de B14c `synth`; F4'te Liste satırı gösterilmez | Kural 18. belge Sürüm 2'de (§2.5, §4.6, §6.1). **Prototipte doğrulandı:** göçle gelen 300 oyunun 300'ünde final bugünkü tek oyunun finaliyle bayt bayt aynı, Liste satırı 0; yeni oynanan 768 B yolunun 768'inde doğru Liste satırı (384 "kendisi", 384 "bir liste"). Oyuna uygulanmadı (Faz 1b + Faz 2). | `kayit_guvenligi/sonuclar/k56.json` |
| **K-57** | (a) K4 kaza koşulu iki düz koşulla; motor genişletilmez | Kaydedildi. Hikâye dosyasına yazılmadı (Faz 1b uygulamasında, ayrı onayla). | 7. belge |
| **K-58** | (a) 0.5.x güvenlik düzeltmesi | **Uygulandı ve test edildi** (bu belge). Kayıt biçimi v1. | §1–§8 |
| **K-59** | (a) Yedi ekleme 18. belgeye | **18. belge Sürüm 2:** `ctx`, `synth`, kopya yedek, yükleme / yazım doğrulaması (D-11, D-12), yeni sürüm salt okunur, göç girdisi, finalin hesaplanması; her biri için gerekçe, veri etkisi, test gereksinimi (§11) | 18. belge |

**Hâlâ açık:** Ö-6a ("Derya gündüz bankada"); §8'deki üç bildirim metninin ifadesi; K-04, K-14, K-18, K-20 (değişmedi).

---

## 10. Bir sonraki güvenli çalışma sırası [ÖNERİ]

Her adım ayrı onayla.

1. **0.5.x'i yayına hazırla:** `project.godot` sürümü `0.5.1`, `CHANGELOG.md` girdisi, Linux / Windows / Android / Web dışa aktarımı. Bu düzeltmede dokunulmadı.
2. **Cihaz doğrulaması (ayrı iş):** Windows ve Android'de `kayit_guvenligi/betikler/run_tests.py`'nin `crash`, `formats`, `finale` bölümleri ve gerçek cihazda uygulamayı kayıt sırasında kapatma. Web'de `user://` tarayıcı deposunda; aynı testler. Sonuçlar bu belgeye eklenir.
3. **Kayıt testlerini kalıcı yapmak:** `save_probe.gd` ve `run_tests.py`'yi `tools/` altına almak; bundan sonraki her kayıt değişikliği bunlardan geçer.
4. **Faz 1b uygulaması:** onaylı yedi metin (+ onaylanırsa Ö-6a), Kavşak'ın kaldırılması (K-52), K4 düz koşul (K-57); önce yedek, `bv_build.py`, denetimler.
5. **Faz 2:** kayıt v2 (18. belge Sürüm 2), göç (K-56 dahil), ağaç tanımı, `tree_check.py`; önce test kayıtlarıyla. Gerçek kayıtlara göç ayrıca onay.

---

## Ekler (`kayit_guvenligi/`)

Godot klasörü içe aktarmaz (`.gdignore`); oyuna bağlı değil. Betikler geçici çalışma klasörünün düzenini varsayar (`../godot/` Godot 4.7, `../gece/probe/saves/` örnek kayıtlar, `base/` düzeltme öncesi kopya); yeniden çalıştırmak için bu düzen kurulur.

| Dosya | İçerik |
| --- | --- |
| `betikler/save_probe.gd` | Godot yoklaması: yükleme raporu, sürekli yazım, koridorda final, yazım süresi |
| `betikler/run_tests.py` | Senaryoları kurar, önce ve sonra projelerinde çalıştırır, sonuçları yazar |
| `betikler/suites.sh` | Mevcut Godot ve Python paketleri, ayrı kullanıcı klasöründe |
| `betikler/notice_shot.gd` | Bildirim ve final görüntüleri |
| `betikler/k56_check.py` | K-56'nın prototip doğrulaması (gece prototipini kullanır) |
| `sonuclar/results_base.json`, `results_fix.json` | 69 kontrolün önce ve sonra sonuçları |
| `sonuclar/kill200_fix.json` | Ek 200 `kill -9` denemesi |
| `sonuclar/suites_*.txt` | Mevcut paketlerin özetleri |
| `sonuclar/k56.json` | K-56 sonuçları |
| `goruntuler/*.png` | Bildirim (okunamayan kayıt, yedekten açılış) ve yeniden açılışta final |
