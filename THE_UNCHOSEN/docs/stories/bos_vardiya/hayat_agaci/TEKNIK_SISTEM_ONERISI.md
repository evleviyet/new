# 6 · Teknik Sistem Önerisi

*Bu belge kod değildir; uygulama önerisidir. Bu aşamada hiçbir Godot dosyası, veri dosyası ya da araç değiştirilmedi. Örnek JSON'lar biçim önerisidir.*

## 1. Bugünkü durum [KAYNAK: kod]

| Bileşen | Bugün | Hayat Ağacı için sorun |
| --- | --- | --- |
| `StoryManager` | Bir hikâyeyi baştan sona yürütür. Bayraklar tek bir sözlükte. Çapraz okuma: `<hayat>:<bayrak>`, `@dünya_gerçeği`. | Bir çataldan başlayamaz. Aynı hikâyenin iki ayrı hayatını ayrı tutamaz. |
| `GameManager` | `door_states` (`peeks`, `turned_away`, `entered`, `completed`), `life_flags` (hayat bitince yazılır), `finale_seen`. | Hayat = kapı. Kapı başına tek bayrak sözlüğü. |
| `SaveManager` | Tek yuva: `user://save.json`, sürüm 1, `{game, story}`. Her karardan sonra kayıt. | Hayat listesi ve karar günlüğü yok. |
| BV verisi | `bos_vardiya.json`: 215 düğüm. K5 bir `hub` (≤3 seçenek). A, B, C aynı bayrak sözlüğünde, öneklerle ayrılıyor. | Hub, kök çatalının yerini tutamaz. `d_stayed` çakışması yeniden adlandırmayla çözülmüş. |
| Koridor | Yaşanmış 0.4 kapıları için MEMORY sesleri. `_finale()` Son Tren. | BV kapısı bir ağaca açılmalı. |
| Araçlar | `bv_build.py` (06 → JSON), `bv_check.py` (sadakat), `test_bos_vardiya.gd`, `bv_fit_check.gd`, `story_logic.py` | Yaprak, çatal ve kimlik kavramları yok. |

## 2. Gereksinimler

1. Bir hayat bitince Kavşak'a dönmek.
2. Yaşanmış bir yoldaki bir çatala dönmek; o ana kadarki durumun birebir aynı olması.
3. Her hayatın kararlarını ayrı saklamak. Bir hayatın bayrakları başka bir hayata sızmamalı.
4. Biten hayatları kalıcı kaydetmek.
5. Keşfedilmiş ve keşfedilmemiş çatalları göstermek.
6. Lobi kapılarının durumunu bütün ağaçtan hesaplamak.
7. Finalin her koldan bir "anı" okuması.
8. 0.4 davranışının ve eski kayıtların bozulmaması.
9. Yüzlerce yaprağa kadar yönetilebilir kalmak.

## 3. Veri modeli [ÖNERİ]

### 3.1 İçerik değişmez, üstüne bir ağaç tanımı gelir
- **İçerik grafiği** (`data/stories/bos_vardiya.json`) olduğu gibi kalır. Değişen düğümler:
  - yeni Ç2 ve Ç3 kartları;
  - K4'ün `next`'i;
  - B1'in ortaklaşması;
  - K5'in akıştan çıkması.
- Kart düğümlerine bir alan eklenir: `"fork": "A2"`. Eski kod bunu görmezden gelir.
- **Ağaç tanımı** ayrı bir dosyadır: `data/trees/bos_vardiya.tree.json`. İçerik ile yapı ayrı tutulur. Aynı içerik üstünde başka bir ağaç kurulabilir (ör. Derya'nın ağacı, 4. belge §9).

```json
{
  "id": "bos_vardiya",
  "story": "res://data/stories/bos_vardiya.json",
  "forks": {
    "CAT2": {"tier": "root",   "label": "Yarım satır"},
    "CAT3": {"tier": "root",   "label": "Altı hafta"},
    "A2":  {"tier": "branch", "label": "Anahtar"},
    "A13": {"tier": "branch", "label": "Pazartesi"},
    "B16": {"tier": "branch", "label": "Borç"},
    "B17": {"tier": "branch", "label": "Lobi"},
    "C11": {"tier": "branch", "label": "Örgü"},
    "C13": {"tier": "branch", "label": "Otogar"}
  },
  "branches": {
    "A": {"title": "FREN",  "via": {"CAT2": "right"}},
    "B": {"title": "EKRAN", "via": {"CAT2": "left", "CAT3": "left"}},
    "C": {"title": "EV",    "via": {"CAT2": "left", "CAT3": "right"}}
  },
  "finale": {"node": "F0", "requires": ["A", "B", "C"], "memory": "latest"},
  "lobi": {
    "yanlis_kapi": {"ses": {"reached": "B5"},  "kapi": {"any": [{"reached": "B13"}]}},
    "200_tl":      {"ses": {"reached": "B15"}, "kapi": {"any": [{"flag": "B.b_shared"}, {"flag": "C.c_confessed"}]}},
    "son_mektup":  {"ses": {"reached": "B12"}, "kapi": {"any": [{"flag": "B.b_used"}, {"flag": "B.b_heard"}, {"flag": "A.a_truth"}]}}
  },
  "reveal": {"CAT1": {"all": [{"lived": "200_tl"}, {"lived": "son_mektup"}, {"lived": "yanlis_kapi"}]}}
}
```

`left` / `right` değerleri kartların bugünkü taraf düzenine göre yazılacak; yukarıdakiler yer tutucudur. Belgelerdeki Ç1, Ç2 ve Ç3 veride `CAT1`, `CAT2` ve `CAT3` olur. `C1`, `C2` ve `C3` zaten C hayatının ekran kimlikleri; çakışmamalı.

### 3.2 Hayat = karar günlüğü
Bir hayatın tam durumunu saklamak yerine yalnızca **karar günlüğünü** saklamayı öneriyorum.
- **Kayıt:** Her girdi `[düğüm, taraf]` biçiminde.
- **Yeniden kurma:** Motor deterministik [KAYNAK: koşullar yalnızca bayraklara bağlı]. Bu yüzden durum, günlüğün başlangıçtan yeniden oynatılmasıyla birebir kurulur.
- **Çatala dönüş:** Günlüğü çatala kadar kes, yeniden oynat, çatalda öbür tarafı seç.
- **Neden:**
  - Kayıt küçük kalır.
  - Eski içerikte bir düzeltme yapılırsa hayatlar bozulmaz, yeniden hesaplanır.
  - Test edilmesi kolaydır.
- **Tutarlılık testi:** Her yaprak için "günlükten yeniden oynat, aynı son düğüme ve aynı bayraklara var" testi.

### 3.3 Kayıt biçimi, sürüm 2
```json
{
  "version": 2,
  "game": {"door_states": {}, "life_flags": {}, "finale_seen": false},
  "trees": {
    "bos_vardiya": {
      "lives": [
        {"id": 1, "log": [["P3","right"],["P7","left"],["CAT2","right"],["K3","left"],["A2","right"]],
         "end": "A20a", "branch": "A", "order": 1}
      ],
      "current": {"from": 1, "fork": "CAT2", "log": []},
      "memory": {"A": 1},
      "finale_seen": false,
      "seen": ["P1", "P2"]
    }
  },
  "story": {}
}
```
- `lives`: Biten hayatlar. Silinmez.
- `current`: Yarım hayat. Bugünkü "her karardan sonra kaydet" davranışı aynen sürer.
- `memory`: Finalin okuyacağı yaprak, kol başına.
- `seen`: Görülmüş düğümler. "Hatırlanan ekran" ve Lobi'deki `reached` koşulları için.
- `game` bölümü 0.4 için **aynen** kalır.

### 3.4 Sürüm 1'den 2'ye geçiş
- Sürüm 1'de BV'nin üç hayatının bayrakları tek sözlükte, öneklerle duruyor.
- [KAYNAK] Her kartın tam bir tarafı bayrak yazar. Bu yüzden bir kartın hangi tarafının seçildiği bayraklardan çıkarılabilir.
- Geçiş adımları:
  1. Sözlükteki `a_done`, `b_done` ve `c_done` için birer hayat kaydı oluştur.
  2. Her kaydın günlüğünü, kartlarda bayraklara göre taraf seçerek yeniden oynatıp üret.
  3. Gövde izlerini (P3, P7, K3) üç hayata da aynen ver.
- Yarım bir hayat varsa `current` olur.
- Geçiş testi: 0.5.0 kayıtları, yani her kapı sırası ve hayatın ortası, sürüm 2'ye çevrilip aynı ekrandan devam ettirilir.

## 4. Bayrak sistemi yeterli mi?

**Hayatın içi için: evet.**
- Mantıksal bayraklar, VE, dünya gerçekleri (`all`, `any`, `not`) ve varyant satırlar BV'nin bütün koşullarını taşıyor.
- [KAYNAK] Kaynağın "sayaç yok, ahlak puanı yok" ilkesi de sayaç eklemeyi gereksiz kılıyor.

**Ağaç için: hayır.** Dört şey eksik:

| Eksik | Önerilen ek |
| --- | --- |
| Hayat kapsamı | Bayraklar hayat kaydında tutulur. Bir hayat başka bir hayatın bayrağını göremez. |
| Ağaç sorguları | Yalnızca çerçevenin okuyabildiği sorgular: `{"flag": "B.b_used"}` (B kolunun herhangi bir yaprağında), `{"reached": "B5"}`, `{"lived": "200_tl"}`. Hayat metninde kullanılamaz; doğrulayıcı bunu denetler. |
| Final kapsamı | F1–F4, her kolun anı yaprağının bayraklarıyla değerlendirilir. `B:d_stayed` gösterimi doğrudan desteklenir. Bugünkü `d_b_stayed` / `d_c_stayed` yeniden adlandırması gereksiz kalır, ama geriye uyum için bırakılabilir. |
| Ziyaret | Hangi düğümün görüldüğü (`seen`) |

**Ad çakışması uyarısı:** Kaynakta `d_` öneki **Derya** demek (`d_a_told`, `d_c_named`). D hayatının bayrakları bu yüzden `d_` ile başlamamalı. Önerim `m_` (masa).

## 5. Motor değişiklikleri (Faz 2'de yapılacaklar)

| Dosya | Değişiklik |
| --- | --- |
| `story_manager.gd` | `start(..., log)`: günlükten yeniden oynatarak bir noktadan başlamak. Her karar günlüğe yazılır. `fork` alanlı kartta "çatal" olayı yayınlanır. |
| Yeni: `tree_manager.gd` (autoload) | Ağaç tanımını okur. Hayatları, anıları ve Lobi durumlarını tutar. Ağaç sorgularını değerlendirir. |
| `save_manager.gd` | Sürüm 2 ve geçiş. Ayarlar ayrı dosyada kalır. |
| `game_manager.gd` | 0.4 için değişiklik yok. BV kapısının "girilebilir" durumu `tree_manager`'dan gelir. |
| Yeni: `tree_scene` (Kavşak) | Ağaç ekranı (§6) |
| Yeni: `lobi_scene` | Mert'in oyunu. Kapılar `doors.json`'dan; 0.4'e giriş bugünkü kapı girişinin aynısı. |
| `story_scene.gd` | "Hatırlanan ekran": görülmüş ve metni aynı düğümlerde hızlı geçiş (§7). |
| `corridor.gd` | BV kapısı: ilk girişte prolog, sonra Kavşak. MEMORY ve `_finale` aynen. |
| `bv_build.py` | K5'in akıştan çıkması, B1'in ortaklaşması, Ç2 ve Ç3 düğümleri, `fork` alanları |

0.4 dosyaları, `world.json`, `doors.json` ve `test_logic.gd` beklentileri değişmez.

## 6. Ağaç ekranı (Kavşak): görünüş ve davranış [ÖNERİ]

- **Dikey ve mobil öncelikli (720×1280):**
  - Gövde altta, kollar yukarı doğru.
  - Zaman aşağıdan yukarı akar; kaydırılabilir.
- **Açılış:** K5'in metni aynen. "Her şey durur. Farın ışığı…"
- **Düğümler:** Çatallar; dokunma hedefi en az 96 × 150 px (koridordaki `MIN_TARGET`).
- **Durumlar:** 2. belge §7.
  - Yaşanmış: ışıklı.
  - Görülmüş ama yaşanmamış: sönük ve etiketli.
  - Tomurcuk: etiketsiz.
  - Gizli: yok.
- **Etkileşim:**
  - Sönük bir tarafa dokun: "Buradan yaşa" (basılı tut, 0.4'teki giriş mantığı). Hayat o kararla başlar.
  - Yaprağa dokun: o hayatın izleri, salt okunur.
  - Lobi düğümü: B kolunda, ilk B yaprağından sonra.
  - Son Perşembe düğümü: açıldıktan sonra.
- **Ses:** Mevcut kütüphaneden; yeni müzik ya da görsel bu aşamada yok.

## 7. Tekrarı azaltmak: "hatırlanan ekran"
- Dönüşten sonra bir düğüm daha önce görülmüşse ve o anki çözülmüş metni birebir aynıysa:
  - ekran sönük ve hızlı akar;
  - dokunmak atlatır;
  - ayarlardan kapatılabilir.
- Metni farklıysa, yani bir varyant satırı değiştiyse, normal hızda gösterilir. Oyuncu farkı kaçırmaz.
- Görsel romanlardaki "okunmuşu atla" ile aynı ilke. Hiçbir metin değişmez.

## 8. Ölçek: nasıl yönetilebilir kalır?

1. **Kimlik, izlere değil çatallara bağlı.** Yaprak sayısı yalnızca çatal sayısıyla büyür:
   - bugün 12;
   - D ile 14–16;
   - Faz 5 büyümeleriyle birkaç düzine.
2. **İçerik modülleri:** Her kolun kaynak belgesi ayrı tutulur. Ö: D için yeni bir `07_D_SCENES.md`. `bv_build.py` hepsini tek JSON'da birleştirir; düğüm kimlikleri kol önekli.
3. **Bayrak önekleri:** Gövde `p_`, `k_`; kollar `a_`, `b_`, `c_`, `m_`; Derya `d_<kol>_`.
4. **Ağaç tanımı ayrı:** Yeni bir dal eklemek yalnızca tanımda bir çatal satırı ve içerikte yeni düğümler demek.
5. **Kural doğrulayıcı (yeni araç önerisi: `tree_check.py`):**
   - Her yaprak ulaşılabilir; her kimlik tek.
   - Her yeni bayrak en az bir yerde okunuyor (0.4 kuralı).
   - Hayat metninde ağaç sorgusu yok; bir kolun metni başka kolun önekini okumuyor.
   - Lobi ve `reveal` koşullarındaki düğüm ve bayraklar gerçekten var.
   - Final koşulları her anı kombinasyonunda en az bir satır üretiyor.
   - **Kopya ölçümü (§9).**
6. **Testler:**
   - Ağaç turu: rastgele hayatlar, rastgele dönüşler, her adımda kaydet ve yükle.
   - Günlükten yeniden oynatma tutarlılığı.
   - Sürüm geçişi.
   - 0.4 testlerinin çıktısının bayt bayt aynı kalması (bugünkü kontrol).

## 9. Kopya ölçümü (alternatif hayatlar birbirinin kopyası olmasın)
- Kardeş iki tarafın çatal sonrası ekran kümeleri karşılaştırılır (çözülmüş metinle). Ortak oran hesaplanır.
- Bu aşamada yapılan ölçüm aynı yöntemin ilk hali [ÖLÇÜM, 1. belge §2.3].
- **Eşikler (öneri):**
  - Kök çatalları: ortak ekran ≤ %20. A, B ve C bugün bunu sağlıyor; B1 dışında ortak ekran yok.
  - Mevcut dal çatalları: yalnızca raporlanır. Bugün 2–5 ekran fark var.
  - Yeni yazılacak dallar: ≥ %50 farklı olmalı; değilse dal açılmaz, iz kalır.

## 10. Uygulama sırası ve riskleri
Fazlar ve onay noktaları: [RISKLER_VE_TASARIM_KARARLARI.md](RISKLER_VE_TASARIM_KARARLARI.md) §3.

Teknik riskler:
- Kayıt geçişi;
- günlük yeniden oynatmanın içerik değişikliğine dayanıklılığı;
- Lobi'den 0.4'e girişte koridor durum makinesi (`pending_epilogue`);
- mobilde ağaç ekranının okunurluğu.
