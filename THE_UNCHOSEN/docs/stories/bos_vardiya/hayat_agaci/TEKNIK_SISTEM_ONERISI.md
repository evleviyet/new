# 6 · Teknik Sistem Önerisi

*Revizyon 3: yeniden oynanabilir hayatlar; iç katman (Mert'in oyunu = THE UNCHOSEN); oyuncu Mert'le başlar ve açılış koridoru Mert'in oyunuyla büyür; Ç2 · Söz. Revizyon 4: kaza Ç2 ile K3'ün birlikte belirlediği koşul; kapalı oyun anı; Derya'nın iki yeni kartı. Revizyon 5: K-24 (c) onaylandı; A'daki kapalı an A20'nin metni ile kararı arasında (A20'nin bölünmesi Faz 3'te; 10. belge §4).*

*Bu belge kod değildir. Bu aşamada hiçbir Godot dosyası, veri dosyası ya da araç değiştirilmedi. Örnek JSON'lar biçim önerisidir.*

## 1. Bugünkü durum [KAYNAK: kod]

| Bileşen | Bugün | Sorun |
| --- | --- | --- |
| `GameManager` | `door_states` (`peeks`, `turned_away`, `entered`, `completed`), `life_flags` (hayat bitince), `finale_seen`. Yaşanmış kapıya yeniden girilmez. | Kilit, yeni ilkeye aykırı. Hayat başına tek bayrak sözlüğü. |
| `StoryManager` | Bir hikâyeyi baştan sona yürütür. Bayraklar tek sözlükte. `<hayat>:<bayrak>` ve `@dünya_gerçeği` okuması var. | Bir karardan başlayamaz. İç içe iki hikâyeyi tutamaz. |
| `SaveManager` | Tek yuva: `user://save.json`, sürüm 1, `{game, story}`. Her karardan sonra kayıt. | Arşiv yok; iç içe oturum yok. |
| BV verisi | 215 düğüm. K5 bir `hub`. A, B ve C bayrakları öneklerle ayrılmış; `d_b_stayed` / `d_c_stayed` yeniden adlandırması. | Hub kök çatalının yerini tutamaz. |
| Koridor | 0.4 kapıları; MEMORY; `_finale()` Son Tren. Açılışta bütün kapılar sırayla yanar (`_start_menu`, `_walk_in`). `_after` metinleri herhangi bir hayat yaşanınca değişir. | "Mert'in yaptığı kadarı" modu yok. Kapının varlığı kayda bağlı değil. |

## 2. Gereksinimler
1. Her yaşanışı kalıcı arşivlemek. Hiçbir şeyi silmemek.
2. Herhangi bir yaşanışı baştan ya da herhangi bir kararından yeniden yaşamak.
3. Herhangi bir yaşanışı salt okunur olarak yeniden görmek ("Hatırla").
4. Yaşanışların bayraklarını birbirinden ayırmak.
5. Her yaşanış için Mert'in oyununun durumunu (iç koridor) o yaşanıştan hesaplamak.
6. Bir hayatın ortasında Mert'in oyununa girip 0.4 hayatını oynamak, sonra kalınan yere dönmek.
7. 0.4 hayatlarının da yeniden oynanabilmesi (K-15). Bu yapılırken nedensellik zincirleri, eşyalar ve Son Tren sayımı bozulmamalı.
8. Final triptiği için kol başına bir "anı".
9. 0.4 metinlerinin ve çıktılarının bayt bayt aynı kalması; eski kayıtların taşınması.
10. 2.752 yol (bugün) ve sonrası için okunur bir ağaç.
11. Açılış koridorunda bir kapının ışığını, oyuncunun o kapıyı Mert'in oyununda yaşamış olmasına bağlamak; görüntüyü değiştirmeden.

---

## 3. Veri modeli [ÖNERİ]

### 3.1 İçerik değişmez, üstüne tanım gelir
- **İçerik grafiği** (`bos_vardiya.json`) olduğu gibi kalır. Değişen düğümler:
  - Ç2 · Söz kartı (K1'in içinde) ve Ç3 kartı;
  - K3a'ya iki koşullu satır (`k_promised` ve ¬`k_promised`);
  - K4'e koşullu satır ("Telefon titrer.", kaynakta var); koşul ve K4'ün `next`'i aynı ifadeden: `k_promised ≠ k_texted` ise B1, değilse A0. Bugünkü koşul sözdizimiyle [KAYNAK `story_manager.gd` `all` / `any` / `not`]:
    ```json
    {"any": [{"all": [{"flag": "k_promised"}, {"not": {"flag": "k_texted"}}]},
             {"all": [{"not": {"flag": "k_promised"}}, {"flag": "k_texted"}]}]}
    ```
  - B1'in ortaklaşması; K5'in akıştan çıkması;
  - üç oyun anı düğümü; iki kapalı oyun anı düğümü (A20'nin metni ile kararı arasında; C10a içinde, `c_showed`);
  - B3, B5, B11 ve B12'ye; A4'e ve C2'ye ses notu;
  - Derya (K-26): B9 ve C3c'ye birer satır; B14c "Liste" kartı (`d_b_owned`) ve iki sonucu; (Rev 7: C11d "Zarf", `d_c_home`, C15 ve C16 satırları geri çekildi, V-20); B18'e ve F4'e Liste'nin koşullu satırları; C16'daki mevcut satırın koşulu `d_c_opened` → `d_c_home`.
- Kartlara bir alan eklenir: `"fork": "CAT2"`. Kartın düzeyi ağaç tanımından gelir. Eski kod bu alanı görmezden gelir.
- **Yeni düğüm türü `game`** (oyun anı):
  ```json
  {"type": "game", "door": "200_tl", "text": "...", "next": "B17"}
  ```
  Oyun anı koridorun ritüeliyle açılır (ses → "Arala" → "İçeri gir"). "Geri dön" `next`'e geçer; oyun anı ağaçta bekler. `text` Mert'in odasındaki tek çerçeve satırıdır.
- **Kapalı oyun anı** aynı tür, `"closed": true` ile (K-27):
  ```json
  {"type": "game", "door": null, "closed": true, "next": "A20c"}
  ```
  Kapı yapılmamış durumda çizilir (K-22): ışık, ses ve gölge yok. "Arala" bugünkü girilemez kapı davranışını kullanır: "Kapı bundan fazla açılmıyor." [KAYNAK `corridor.gd`]. "İçeri gir" yoktur. Yeni metin yok. Ağaçta "yazılmamış kapı" işareti bırakır; `corridor.revealed`'e hiçbir şey eklemez.
  **Revizyon 5 (10. belge §4):** A'da kapalı an A20'nin metni ile kararı arasına girer. Bunun için A20 iki düğüme bölünür: `A20` metin düğümü (metin aynen) → kapalı an → `A20c` kart (seçenekler aynen). Metin değişmez; yalnızca veri yapısı (Faz 3). Aralık süresince dış sahnenin ortam sesi kısılır; "Vazgeç" bugünkü `_turn_away`'i çağırır ("Bu ihtimal olduğu yerde kalıyor."). Kapı kendiliğinden kapanmaz.
  **Revizyon 6 (11. belge §6.2; Revizyon 7'de onaylandı, V-21):** "Kapalı an modu" için dokuz sapma: hikâyeden girip aynı yere dönmek; aralık sahnesi yok; beklemede gölge ve ayak sesi yok; boşta gölge ve uzak sesler yok; "Vazgeç"te kamera kapıda kalır (`IDLE_POS`'a gitmez); geri tuşu hikâyeye döndürür; dış koridor kaydına yazılmaz; dış sahnenin ortam sesi sürer ve kısılır, öbür kapılar yapılmamış; A20'nin bölünmesi.
- **Kimlik notu:** Belgelerdeki Ç0–Ç3 veride `CAT0`–`CAT3` olur. `C1`, `C2` ve `C3` zaten C'nin ekran kimlikleri.

### 3.2 Ağaç tanımı: `data/trees/bos_vardiya.tree.json`
```json
{
  "id": "bos_vardiya",
  "story": "res://data/stories/bos_vardiya.json",
  "forks": {
    "CAT2": {"tier": "root", "label": "Söz"},
    "K3":   {"tier": "root", "label": "Geç kaldın"},
    "CAT3": {"tier": "root", "label": "Altı hafta"},
    "A2": {"tier": "branch"}, "A13": {"tier": "branch"},
    "B16": {"tier": "branch"}, "B17": {"tier": "branch"},
    "C11": {"tier": "branch"}, "C13": {"tier": "branch"}
  },
  "default_tier": "twig",
  "branches": {
    "A": {"title": "FREN",  "via_any": [{"CAT2": "left",  "K3": "left"},
                                         {"CAT2": "right", "K3": "right"}]},
    "B": {"title": "EKRAN", "via_any": [{"CAT2": "left",  "K3": "right", "CAT3": "left"},
                                         {"CAT2": "right", "K3": "left",  "CAT3": "left"}]},
    "C": {"title": "EV",    "via_any": [{"CAT2": "left",  "K3": "right", "CAT3": "right"},
                                         {"CAT2": "right", "K3": "left",  "CAT3": "right"}]}
  },
  "finale": {"node": "F0", "requires": ["A", "B", "C"], "memory": "latest"},
  "inner": {
    "exists_in": ["B"],
    "doors": {
      "corridor_tone":  {"ses": {"reached": "B3"}},
      "yanlis_kapi":    {"ses": {"reached": "B5"},  "built": {"reached": "B13"}, "frame": "door"},
      "200_tl":         {"ses": {"reached": "B11"}, "built": {"reached": "B16"}, "frame": "corridor"},
      "son_mektup":     {"ses": {"reached": "B12"}, "built": {"any": [{"flag": "b_used"}, {"flag": "b_heard"}]}},
      "son_tren":       {"present": {"flag": "b_used"}},
      "bekleme_salonu": {"present": true},
      "bos_vardiya":    {"present": {"any": [{"flag": "b_used"}, {"flag": "b_left_out"}]},
                         "variant": {"b_used": "otel_deniz", "b_left_out": "anahtar_deligi"}}
    },
    "traces": {
      "A": {"yanlis_kapi": {"ses": {"flag": "a_sent"}},
            "closed_moment": {"reached": "A20"}, "corridor_tone": {"reached": "A4"}},
      "C": {"names": true, "drawing": {"flag": "c_showed"},
            "closed_moment": {"flag": "c_showed"}, "corridor_tone": {"reached": "C2"}}
    }
  }
}
```
- `left` / `right`: Ç2'de bayrak yazan taraf sağdır (`k_promised`), BV kartlarının kuralı gibi; K3'te de sağ taraf `k_texted`'dir [KAYNAK]. Ç3'ün tarafları Faz 1'de kesinleşir.
- `via_any`: bir kola giden yolların listesi. Revizyon 4'te her kola iki yol gider (Ç2 × K3). Kavşak bu listeden K4'ü kesişim olarak çizer.
- `frame`: oyun anının kadrajı. `door` yalnızca kapının önü (`view_approach`), `corridor` koridorun ortası (K-24). Varsayılan `corridor`; bir yaşanıştaki ilk oyun anı ve bütün kapalı anlar `door`.
- `return`: (K-24 c, onaylandı) ilk oyun anından dönüşte `corridor`: bugünkü `_start_return` iç koridorda oynatılır, sonra Mert'in odası. Sonraki oyun anlarında da `corridor`.
- **Kural:** `inner` içindeki bütün koşullar **yalnızca o yaşanışın** bayraklarını ve ziyaret ettiği düğümleri okur. Ağaç geneli sorgu yoktur. Doğrulayıcı bunu denetler.

### 3.3 Arşiv: yol ağacı
Her hikâye için (bos_vardiya, 200_tl, son_mektup, yanlis_kapi) ayrı bir **yol ağacı** tutulur. Bu, yaşanmış karar günlüklerinin önek ağacıdır.

```json
"archive": {
  "bos_vardiya": {
    "runs": [
      {"id": 7, "log": [["P3","right"],["P7","left"],["CAT2","right"],["K3","left"],["CAT3","left"],["B6","right"]],
       "end": "B18a", "branch": "B", "seq": 3,
       "cache": {"flags": {"b_heard": true}, "inner": {"yanlis_kapi": "built", "200_tl": "built", "son_mektup": "built"}}}
    ],
    "memory": {"A": 2, "B": 7, "C": 5}
  },
  "200_tl": {"runs": [{"id": 1, "log": [], "end": "...", "seq": 1}], "memory": 1}
}
```
- **Yaşanış (`run`):** karar günlüğü, son düğüm, sıra numarası. `cache` hızlı gösterim içindir; her zaman günlükten yeniden hesaplanabilir.
- **Aynı günlük ikinci kez biterse** yeni kayıt açılmaz; o yaşanış anı yapılır.
- **Silme yok.** "Yeni oyun" yine her şeyi siler, ama onay ister (bugünkü davranış).

### 3.4 Neden karar günlüğü?
- Motor deterministik [KAYNAK]: koşullar yalnızca bayraklara bağlı. Bu yüzden bir yaşanışın herhangi bir anı, günlüğün o ana kadarki kısmı yeniden oynatılarak birebir kurulur.
  - **Buradan yeniden yaşa:** `log[:i]` yeniden oynatılır, i'inci kararda oyuncuya bırakılır.
  - **Hatırla:** Günlüğün tamamı salt okunur oynatılır. Arşive yazılmaz.
- Kayıt küçük kalır. İçerikte bir yazım düzeltmesi yaşanışları bozmaz.
- **Dayanıklılık:** İçerik değişip bir günlük artık geçerli bir yol olmazsa (ör. bir kart silindi), yaşanış "eski yol" diye işaretlenir. Hatırla ve baştan yaşa çalışır; geçersiz noktadan sonrası için yeniden yaşa kapanır. Hiçbir şey silinmez.

### 3.5 Oturum yığını (oyun anı)
```json
"sessions": [
  {"story": "bos_vardiya", "run_draft": {"from": 7, "log": []}, "node": "B16a", "paused_at": "game:200_tl"},
  {"story": "200_tl", "run_draft": {"log": []}, "node": "..."}
]
```
- **Oyun anı açılınca:** Dış oturum beklemeye alınır. İç koridor, o taslak yaşanışın `inner` durumuyla açılır.
- **Bir 0.4 kapısına girilince:** O hikâyenin oturumu yığına eklenir.
- **0.4 hayatı bitince:**
  1. Arşive yazılır.
  2. `GameManager` güncellenir (eşya, MEMORY, sayım).
  3. Oturum yığından çıkar; oyuncu iç koridora döner.
- **İç koridordan çıkınca:** Dış oturum `next`'ten sürer.
- **Yığın derinliği en fazla 2'dir.** İç koridordaki otel kapısı girilemez; BV'nin içinden BV'ye girilmez.

---

## 4. Bayrak sistemi yeterli mi?

**Hayatın içi için: evet.** Mantıksal bayraklar, VE, dünya gerçekleri ve varyantlar yetiyor. [KAYNAK] Sayaç ve puan istenmiyor.

**Gerekli ekler:**

| Ek | Ne |
| --- | --- |
| Yaşanış kapsamı | Bayraklar yaşanış kaydında tutulur. Yaşanışlar birbirini görmez. |
| Yaşanış içi ziyaret | `reached`: "bu yaşanışta şu düğüm görüldü". İç kapıların ses ve yapılma koşulları için. |
| Anı kapsamı | Final, her kolun anı yaşanışının bayraklarıyla değerlendirilir. `B:d_stayed` gösterimi doğrudan çalışır. Yeniden adlandırma geriye uyum için kalabilir. |
| 0.4 anısı | `life_flags[hayat]` = o hayatın anı yaşanışının bayrakları. Zincir A–E koşulları değişmeden bunu okur. `<hayat>:lived` = en az bir kez tamamlandı. |
| Ön ek | `d_` = Derya (kaynak); yeni `d_b_owned` (K-26; `d_c_home` geri çekildi). `k_promised` K'nin öneki (`k_texted` gibi). D ve E beklemede; ayrılmış önekleri `m_`, `e_`. |

**0.4 nedenselliği ve yeniden oynama:**
- 0.4'ün kuralı korunur: "Yaşanmamış bir hayatın olayı oyuncunun geçmişine eklenmez." Bir hayat en az bir kez yaşanmadıkça onu okuyan bütün koşullar yanlıştır.
- Yeniden oynamanın tek yeni sonucu şudur: Oyuncu bir hayatı, öbürlerini yaşadıktan sonra yeniden oynarsa, ilk seferde göremediği varyantları görebilir.
  - Ö: Yanlış Kapı'dan sonra yeniden oynanan 200 TL'de "Bir havlu getir".
  - Bu, keşfi zenginleştirir ve kuralı bozmaz.

## 5. Motor değişiklikleri (Faz 2 ve 3)

| Dosya | Değişiklik |
| --- | --- |
| `story_manager.gd` | Günlükten başlatma (`log[:i]`). Her kararı günlüğe yazma. `fork` olayı. `game` düğümü. Salt okunur "Hatırla" modu. |
| Yeni: `tree_manager.gd` (autoload) | Ağaç tanımı, arşiv, anılar, yaşanış başına iç durum hesabı, oturum yığını |
| `game_manager.gd` | **Kilit kalkar:** tamamlanmış kapıya yeniden girilebilir. `completed` ve eşya ilk yaşanışta kazanılır, geri alınmaz. `life_flags` anıdan gelir. 0.4'ün yaşanma sırası ilk tamamlanmalara göre tutulur. |
| `save_manager.gd` | Sürüm 2: arşiv, oturum yığını, anılar. Sürüm 1'den geçiş (§8). |
| `corridor.gd` | **Açılış modu:** Işık sırası ve yürüyüş yalnızca açılmış kapıları yakar (§5.1). Açılmamış kapı: ışık 0, ses ve gölge yok, yaklaşılır, yalnızca "Geri dön". **İç mod:** Kapıların varlığı ve ışığı verilen iç durumdan. Kadraj `door` ya da `corridor`. Çıkış eşikten Mert'in ekranına. MEMORY aynen. `_finale` iç modda yalnızca Son Tren `present` ise, açılış modunda yalnızca Son Tren açılmışsa. |
| `door.gd` | `_after` metinleri yalnızca 0.4 hayatları yaşandıysa (`any_story_completed` BV'yi saymaz). Yeni bir "açılmamış" durumu: bugünkü `light_level = 0`, artı gölgesiz ve sessiz. |
| Yeni: `tree_scene` (Kavşak) | Ağaç ekranı (§6) |
| `story_scene.gd` | Hatırlanan ekran hızlı geçişi. Ses anı. `game` düğümünün iki düğmesi. |
| `bv_build.py` / `bv_check.py` | Yeni düğümler, `fork` alanları, akış değişiklikleri. Sadakat denetimi yaşanış başına. |

**Değişmeyenler:**
- 0.4 metinleri, JSON'ları, `world.json`, `doors.json`, `validate_story.py` ve `narrative_check.py` çıktıları.
- **Değişen tek 0.4 beklentisi:** `test_logic.gd` içindeki "yaşanmış kapıya yeniden girilemez" kontrolü, "yeniden girilir; eşya ve sayım korunur" olur. K-15 onaylanırsa.

### 5.1 Açılış koridoru: hangi kapı yanar? [ÖNERİ · K-21, K-23, K-25]
Kayda tek bir alan eklenir:
```json
"corridor": {"revealed": ["bos_vardiya"]}
```
| Olay | `revealed`'e eklenen |
| --- | --- |
| Yeni oyun | Yalnızca `bos_vardiya` |
| Bir 0.4 hayatı, bir iç koridordan girilip **tamamlanınca** | O kapı |
| Bekleme Salonu bir iç koridorda **görülünce** | `bekleme_salonu` |
| Son Tren bir iç koridorda **görülünce** | `son_tren` (açılması ayrıca bugünkü koşula bağlı) |
| 0.5'ten geçiş | Bütün kapılar (koridor olduğu gibi kalır) |

- `revealed` yalnızca büyür. Hiçbir yaşanış onu küçültmez.
- Hayat başına iç durum (`inner`) bundan bağımsızdır; yalnızca o yaşanıştan hesaplanır (§3.2).
- Görüntü: açılmamış kapı bugünkü çizimin `light_level = 0` halidir. Yeni çizim yok.
- **Yayın sırası:** `revealed` yalnızca iç katmanla birlikte (Faz 3) devreye girer. Faz 2 sürümünde koridor bugünkü gibi bütün kapılarıyla açılır. Yoksa yeni oyuncu hiçbir 0.4 kapısına ulaşamaz.

## 6. Ağaç ekranı (Kavşak)
- **Biçim:** Dikey, mobil öncelikli (720×1280). Gövde altta, kollar yukarıda; kaydırılabilir. Açılışta K5'in metni aynen.
- **Kalınlık:** Kök çatalları kalın, dal çatalları orta, ince dallar ince. İnce dallar yalnızca yaşanmış ya da yaşanmış bir yola bitişik ise görünür.
- **Düğüme dokunma:**
  - **Yaşanmış:** "Hatırla", "Buradan yeniden yaşa", "Anı yap" (kolun ucunda).
  - **Görülmüş ama yaşanmamış taraf:** "Buradan yaşa", basılı tutarak (0.4'teki giriş mantığı).
  - **Tomurcuk:** Yalnızca bir işaret.
- **Kapı simgeleri:** B yaşanışlarının ucunda: ses, yapılmış, yaşanmış. Bekleyen oyun anları da burada; oradan girilebilir.
- **Kök:** "Baştan yaşa".
- **Gösterilmeyenler:** Yüzde, sayaç, "tamamlandı" çubuğu (R9).
- **Dokunma hedefi:** En az 96 × 150 px (`MIN_TARGET`).

## 7. Tekrarı azaltmak: hatırlanan ekran
*Revizyon 10 (V-33, öneri K-43): Hatırlanan ekran bir kısayol değildir. Dokunmak yalnızca o ekranın akışını tamamlar; toplu atlama yok; kartlar her zaman boş gelir ve önceki seçim taşınmaz. Aşağıdaki "dokunmak atlatır" bu anlamda okunur. 15. belge §7.*
- Daha önce görülmüş ve çözülmüş metni birebir aynı olan ekran sönük ve hızlı akar; dokunmak atlatır.
- Metni farklıysa normal hızda akar.
- Ayardan kapatılabilir.
- Görülmüş ekranlar oyuncu başına tutulur (`seen`: düğüm kimliği ve metin özeti).

## 8. Sürüm 1'den 2'ye geçiş
- **BV:** `a_done`, `b_done` ve `c_done`'ın her biri bir yaşanış olur.
  - [KAYNAK] Her BV kartının tam bir tarafı bayrak yazar. Bu yüzden günlük, kartlarda bayraklara göre taraf seçilerek yeniden oynatılıp kurulur.
  - Gövde kararları (P3, P7, K3) üç yaşanışa da aynen verilir.
  - Ç2 ve Ç3, kolun kendisinden ve kayıttaki `k_texted`'den çıkarılır. K3 kaydı olduğu gibi kalır; Ç2 kuralla tamamlanır: A'da `k_promised = k_texted`, B ve C'de `k_promised = ¬k_texted`. Böylece her eski yaşanış yeni kuralla aynı kola düşer.
  - Derya'nın yeni kartı (`d_b_owned`) eski yaşanışlarda sol taraf (bayrak yok) sayılır; hiçbir eski metin değişmez.
- **Koridor:** 0.5 kaydında `corridor.revealed` bütün kapılardır (K-25).
- **0.4:** Tamamlanmış her hayat için `life_flags`'ten tek yaşanış kurulur.
  - Bayraklardan günlük çıkarılamıyorsa yaşanış "günlüksüz" kaydedilir: hatırla ve buradan yeniden yaşa yok, baştan yaşa var.
  - Hiçbiri kaybolmaz.
- **Yarım hayat:** `sessions[0]` olur.
- **Test:** Her 0.5.0 kapı sırası ve hayat ortası kaydı sürüm 2'ye çevrilir. Aynı ekrandan devam ettiği doğrulanır.

## 9. Ölçek ve doğrulama
1. **Saklanan yalnızca yaşananlar.** 2.752 olası yolun hepsi değil, oyuncunun yaşadıkları arşivlenir. Kayıt küçük kalır.
2. **Çizim düzeylere göre** (§6). Okunurluk yol sayısından bağımsız.
3. **İçerik modülleri:** Her kolun kaynak belgesi ayrı (ileride yeni bir kol yazılırsa kendi belgesiyle). Bayrak önekleri ayrı.
4. **`tree_check.py` (yeni araç önerisi):**
   - her kol ulaşılabilir; her yeni bayrak okunuyor;
   - hayat metninde başka bir yaşanışın okunması yok;
   - `inner` koşulları yalnızca yaşanış içi;
   - her iç kapı durumu (yapılmış, yapılmamış, `present`) en az bir yolda gerçekleşiyor [ÖLÇÜM: bugün Son Mektup'un yapılmadığı yol oranı %25];
   - her oyun anı düğümü var ve geri dönüş hedefi geçerli;
   - **kopya ölçümü:** kök çatalı kardeşleri arasında ortak ekran ≤ %20; ~~yeni yazılan dallarda ≥ %50 farklı~~ (Revizyon 9: büyüme eşiği kaldırıldı, V-28; oran yalnızca raporlanır, hüküm 14. belge §1.2).
5. **Testler:**
   - ağaç turu: rastgele yaşanışlar, rastgele "buradan yeniden yaşa" ve "hatırla", her adımda kaydet ve yükle;
   - günlükten yeniden oynatma tutarlılığı;
   - oyun anında kapanıp açılma (yığın);
   - 0.4'ü iç koridordan ve oyuncunun koridorundan yaşayıp aynı arşive yazıldığını doğrulama;
   - sürüm geçişi;
   - kaza kuralı: Ç2 × K3'ün dört bileşimi; ikisi A0'a, ikisi B1'e; K3a ve K4'ün koşullu satırları doğru bileşimde;
   - Derya: B'de Liste'nin iki tarafı; B18 ve F4'te sonucunun okunması; B yol sayısının ikiye katlanması ölçülür; her yeni karar K-28 ölçütüne göre denetlenir (sonucu olmayan bayrak hata sayılır);
   - kapalı anlar: A20'nin metni ile kararı arasında her A yaşanışında, C10a'da yalnızca `c_showed` ile; `revealed` değişmez; "İçeri gir" yok;
   - yeni oyun: açılışta yalnızca Boş Vardiya yanar; bir B yaşanışında Yanlış Kapı oyun anı `door` kadrajıyla gelir; Yanlış Kapı tamamlanınca açılış koridorunda yanar; A ve C yaşanışları `revealed`'i değiştirmez;
   - `_after` metinleri yalnızca bir BV hayatı yaşanmışken değişmez;
   - 0.4 çıktılarının bayt bayt aynılığı.

## 10. Teknik riskler
- Kayıt geçişi.
- Günlüğün içerik değişikliğine dayanıklılığı (§3.4).
- Oturum yığını ve koridor durum makinesi: iç mod, `pending_epilogue`.
- Mobilde ağaç okunurluğu.
- 0.4'te kilidin kalkmasının Son Tren akışına etkisi: finale yalnızca bir kez otomatik girilir, sonra yeniden ziyaret edilir.
