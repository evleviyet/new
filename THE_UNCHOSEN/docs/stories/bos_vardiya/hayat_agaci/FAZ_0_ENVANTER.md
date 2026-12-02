# 17 · Faz 0: Mevcut Sistemin Envanteri

*Ana doküman 0.2 §18, Faz 0. İzin: V-45 (Godot yalnızca test için).*

*Hiçbir kaynak dosya değişmedi. Testlerin ve turların çıktıları ile kayıt örnekleri depoya değil, geçici klasöre yazıldı. Depodaki `.godot/` içe aktarma önbelleği `.gitignore`'da.*

İşaretler: **[KAYNAK]** kod ve veri; **[ÖLÇÜM]** bu faz için yapılan ölçüm.

---

## 0. Özet

| Kabul ölçütü (ana doküman §18) | Durum |
| --- | --- |
| Hiçbir kaynak dosya değişmemiş | ✔ `git status` temiz; yalnızca belgeler eklendi |
| Mevcut sürümün davranışı ölçülmüş | ✔ Godot 4.7 testleri; 3 tur; Python doğrulayıcıları. **Hepsi geçti.** |
| Yeni mimariyle çelişen teknik noktalar listelenmiş | ✔ §6 (ayrıntı: 16. belge §3) |
| Gerçek kod envanteri, veri akışı, kayıt örnekleri, risk listesi | ✔ §2–§5; riskler 7. belgede (R36–R43) |

---

## 1. Testler [ÖLÇÜM]

**Ortam:** Godot `4.7.stable.official.5b4e0cb0f`. Proje `config/features = 4.7, GL Compatibility`.
- Başsız testler `--headless` ile çalıştı.
- Görsel turlar `xvfb-run` ve `opengl3` ile çalıştı.
- Kapta ses aygıtı yok; Godot sahte ses sürücüsüne düştü. Bu, sonuçları etkilemiyor.

| Araç | Sonuç |
| --- | --- |
| `test_logic.gd` | **50.054 denetim, 0 hata.** Örnekler: Son Mektup (200 TL'den sonra) 27 son, 1.321 yankı ekranı; Yanlış Kapı 18 son. |
| `test_engine_ext.gd` | **32 denetim, 0 hata** |
| `test_bos_vardiya.gd` | **3.495 denetim, 0 hata.** Altı kol sırası × 20 oyun; oyun başına 162–169 ekran. Hikâye ortasında kayıt ve geri yükleme denendi. |
| `bv_fit_check.gd` | 0 taşma (720×1280) |
| `finale_tour.gd` | 2 görüntü |
| `screenshot_tour.gd` | 55 görüntü |
| `validate_story.py` (dört hikâye) | Tamam. 200 TL 944, BV 3.000, Son Mektup 700, Yanlış Kapı 80 oynanış. |
| `bv_check.py` | Tamam. Tek açık bilinen C13b (K-41). |
| `narrative_check.py` | 30.000 oyun, 142/142 koşullu metin, 0 sızıntı |
| `test_engine_ext.py` | 17/17 |

Turlar kapanırken "ObjectDB instances leaked" ve "resources still in use" uyarıları veriyor. Bunlar `--script` ile çalışan turların çıkışında oluşuyor; oyunun kendisini etkilemiyor. 0.5.0 sürecinde de vardı.

**Bugünkü çıta:** Sonraki fazlar bu sonuçları bozmamalı. Bunlar regresyon ölçütüdür.

---

## 2. Kod envanteri [KAYNAK]

| Dosya | Satır | Görev | Yeni mimaride |
| --- | --- | --- | --- |
| `story_manager.gd` (autoload) | 410 | Düğüm yürütme: chapter, text, card, interlude, branch, hub, ending. Koşullar, varyantlar, dünya gerçekleri, `history`, `to_dict` / `from_dict`. `start()` öbür hayatların bayraklarını `hayat:bayrak` olarak kopyalar. | **Yeniden kullanılır.** Eklenecekler: yaşanış bağlamı, günlükten kurma, hatırla modu, kapsamlı okuma (V-42). |
| `game_manager.gd` (autoload) | 114 | `door_states`, `life_flags` (hayat başına **son** bayraklar), `finale_seen`, `pending_epilogue` (kaydedilmiyor), `all_lives_completed()` | Kapı kuralları kalır. `life_flags` arşivden türetilir. |
| `save_manager.gd` (autoload) | 76 | Tek `user://save.json`, `VERSION 1`. `{version, game, story}` ve ayrıca `settings.json`. | Sürüm 2 ile yeniden yazılır |
| `door_manager.gd` (autoload) | 61 | `doors.json`'u normalize eder; `finale` varsayılan olarak `true` | Kalır |
| `audio_manager.gd` (autoload) | 262 | Ortam, kapı döngüleri, MEMORY katmanları | Kalır |
| `corridor.gd` | 574 | Menü, yürüyüş, yaklaşma, aralama, giriş, dönüş, final | İki mod: açılış ve iç; kapalı an |
| `corridor_world.gd`, `door.gd`, `door_glow.gd`, `world.gd` | 598 | Koridor çizimi, kapı çizimi, eşya (`token`), ışık | Kalır |
| `story_scene.gd` | 589 | Sunum, yazı efekti, kart, Kavşak kutusu, ara sahne, `_leave_life()` → `complete_life` | Bitiş yönlendirmesi değişir; hatırlanan ekranın hızı buraya eklenir |
| `decision_card.gd`, `hold_button.gd`, `ui_style.gd`, `fx.gd` | 297 | Kart sürükleme, basılı tutma, stil | Kalır |
| `peek_scene.gd` | 1.702 | Kapı aralığı sahneleri | Kalır |

**Sahneler:** `corridor.tscn` (ana sahne), `story_scene.tscn`, `decision_card.tscn`, `door.tscn`, `peek_scene.tscn`.

**Veri:**
- `doors.json`: altı kapı.
- `world.json`: dünya gerçekleri.
- Dört hikâye:
  - `bos_vardiya.json`: 215 düğüm, 26 kart. Kaynağı `06_SCENES.md`; `bv_build.py` ile üretilir.
  - Üç 0.4 hikâyesi: 200 TL'de 16, Son Mektup'ta 13, Yanlış Kapı'da 10 kart.

### 2.1 Yeniden kullanılabilir davranışlar [KAYNAK]

| Davranış | Yer | Neden önemli |
| --- | --- | --- |
| Kayıt her karardan sonra yazılıyor | `choose`, `choose_option`, `advance` | §16.2: yarım hayat bugün de doğru yerden sürer |
| Yazı akarken dokunmak yalnızca o ekranın yazısını tamamlıyor; sonraki dokunuş ilerletiyor | `story_scene.gd` `_unhandled_input`, `_typewrite` | Hatırlanan ekranın kuralının (V-33, K-43) mekaniği **zaten var**. Yalnızca akış süresi kısalır. |
| Motor deterministik: koşullar yalnızca bayraklara bağlı | `story_manager.gd` | Günlükten kurma ve hatırla mümkün; Python ikizi aynı sonucu veriyor (§4) |
| `to_dict()` / `from_dict()` hikâye ortasında doğru dönüyor | `test_bos_vardiya.gd` | Oturum yığını bunun üzerine kurulur |
| Android'de geri tuşu hayatın ortasından çıkarmaz | `story_scene.gd` `_notification` | Oturum kuralı korunur |
| Eşya ve MEMORY `door_states.completed`'dan türetiliyor | `door.gd` `token`, `corridor.gd` `MEMORY` | K-15: ilk tamamlanmada kazanılır; değişmeden kalır |

---

## 3. Veri akışı (bugün) [KAYNAK]

```
corridor.gd ──"İçeri gir"──▶ GameManager.enter_life(id)
                                 │  door_states[id].entered = true
                                 │  StoryManager.start(id, story)
                                 │     ├─ flags = {}  history = []
                                 │     └─ her life_flags[x] → flags["x:bayrak"], flags["x:lived"]
                                 │  SaveManager.save()
                                 ▼
                         story_scene.gd ◀──────────────┐
                           │ kart → StoryManager.choose │ her adımda
                           │ metin → advance            │ SaveManager.save()
                           │ Kavşak → choose_option ────┘  (BV: K5~hub)
                           ▼ son düğüm
                         _leave_life()
                           │ lived = own_flags()   (":" içermeyen bayraklar)
                           │ StoryManager.stop()
                           │ GameManager.complete_life(id, lived)
                           │     door_states[id].completed = true
                           │     life_flags[id] = lived   ← ÜZERİNE YAZAR
                           │     pending_epilogue = true; save()
                           ▼
                         corridor.gd _start_return()
                           └─ üç 0.4 hayatı tamam ve final görülmedi ise → _finale() (Son Tren)
```

**BV'de tek oynanış [ÖLÇÜM]:**
1. Gövde: P0 … K4, 29–32 ekran, kartlar P3, P7, K3.
2. `K5~hub` gelir.
3. Bir kol oynanır; kol yeniden `K5~hub`'a döner.
4. İkinci ve üçüncü kol aynı şekilde oynanır.
5. F0 … F6 gelir; son düğümde `complete_life("bos_vardiya", …)` çağrılır.

Toplam 155–174 ekran ve 24–28 karar. Üç kolun bayrakları tek sözlükte toplanır.

---

## 4. Sürüm 1 kayıt örnekleri [ÖLÇÜM]

Yedi örnek, oyunun kendi motoruyla, başsız Godot'ta üretildi. Örnekleri üreten betik geçici klasörde; depoya JSON yazılmadı.

| Örnek | Durum |
| --- | --- |
| `v1_01_bos` | Yeni oyun, hiç kayıt yok |
| `v1_02_200tl_yarim` | 200 TL'nin ortasında, `c_market1` |
| `v1_03_04_tamam_final_goruldu` | Üç 0.4 hayatı tamam, Son Tren görüldü |
| `v1_04_bv_kavsakta_A_bitti` | BV: FREN bitti, Kavşak'ta |
| `v1_05_bv_B_ortasi` | BV: FREN bitti, EKRAN'da B5 |
| `v1_06_bv_finalde` | BV: üç kol bitti, Son Perşembe'de F6 |
| `v1_07_bv_tamam` | BV tamamlandı |

**Biçim** (`v1_05`ten kısaltılmış):

```json
{
 "version": 1,
 "game": {
  "door_states": {"200_tl": {"completed": true, "entered": true, "peeks": 0, "turned_away": 0}, "…": "…"},
  "finale_seen": true,
  "life_flags": {"200_tl": {"…": true}, "son_mektup": {"…": true}, "yanlis_kapi": {"…": true}}
 },
 "story": {
  "door_id": "bos_vardiya",
  "story_path": "res://data/stories/bos_vardiya.json",
  "node_id": "B5",
  "flags": {"p_tea": true, "p_answered": true, "k_texted": true, "a_taxi": true, "d_a_helped": true, "a_done": true,
            "200_tl:lived": true, "200_tl:…": true, "son_mektup:lived": true, "yanlis_kapi:lived": true},
  "history": [{"node": "P0", "choice": ""}, {"node": "P0~2", "choice": ""}, "…",
              {"node": "K5~hub", "choice": "hub:0"}, "…", {"node": "B4", "choice": ""}]
 }
}
```

**Gözlemler:**
1. `history` her ekranı tutar: kararlar `left` / `right` / `hub:i`, metin ekranlarında boş. Yarım hikâyenin günlüğü buradan tam çıkar.
2. **Tamamlanmış hikâyenin `history`'si kayda geçmez.** `stop()` siler. Geriye yalnızca son bayraklar (`life_flags`) kalır.
3. `pending_epilogue` kayda yazılmıyor. Uygulama tam dönüş anında kapanırsa epilog kaybolur. Küçük bir risk; sürüm 2'de yazılır.
4. Tamamlanmış BV'nin `life_flags`'i üç kolun ve gövdenin bayraklarını birlikte tutar. `a_done`, `b_done` ve `c_done` hepsi `true`.
5. Godot JSON'u yüklerken sayıları kayan nokta olarak okur. Göç, sayaçları (`peeks`, `turned_away`) tamsayıya çevirmeli.

---

## 5. Kayıt güvenliği [KAYNAK]

| Bulgu | Etkisi |
| --- | --- |
| `_write()` dosyayı kesip üstüne yazıyor | Yazım yarıda kalırsa dosya bozulur |
| `_read()` bozuk JSON'u `{}` olarak döndürüyor | Oyun "kayıt yok" sanar. İlk kayıtta eski dosyanın üstüne yazılır; **bütün geçmiş sessizce gider** (R39). |
| Yüklemede `version` okunmuyor | Sürüm 2 için şart |
| `new_game()` kaydı siliyor | V-43 (K-50) ile değişir |

---

## 6. Yeni mimariyle çelişen teknik noktalar

Ayrıntı ve öneriler: 16. belge §3. Hepsi kararlarla çözüldü.

| # | Nokta | Karar |
| --- | --- | --- |
| 1 | BV'de bir oynanış üç kolu kapsıyor; Kavşak | V-39 (K-46); uygulama adımı K-52 |
| 2 | `life_flags` hayat başına yalnızca son yaşanışı tutuyor; üzerine yazıyor | Arşiv (18. belge) |
| 3 | `start()` bütün hayatların bayraklarını kopyalıyor; BV'ninkiler dahil | V-42 (K-49) |
| 4 | Tamamlanmış hikâyenin geçmişi siliniyor | Sürüm 2'de günlük saklanır. Sürüm 1'den gelenler: 18. belge §6. |
| 5 | Yaşanmış kapı kilitli | V-44 (K-15) |
| 6 | Açılışta beş kapı yanıyor | V-10; Faz 4 |
| 7 | Kayıt güvenliği | V-43 (K-50) |
| 8 | Kök kartlar (CAT2, CAT3) yok | Faz 1b (V-38) |

---

## 7. Kayıt dışı notlar

- Godot bu kaba geçici olarak kuruldu. Kap kapanınca silinir; Faz 2'de yeniden indirilir.
- Android cihaz testi bu fazda yapılmadı ve buluttan yapılamaz.
