# 18 · Faz 1a: Veri Modeli ve Göç Planı · Sürüm 2

*Sürüm 2 (Revizyon 19, K-59 · V-54): gece çalışmasının yedi eklemesi işlendi. Değişen yerler **[S2]** ile işaretli; her eklemenin gerekçesi, veri yapısına etkisi ve test gereksinimi §11'de. K-56 (göçte B14c ve F4) §4.6 ve §6.1'de. Kayıt v2 hâlâ yalnızca bir sözleşme: oyuna girmesi Faz 2'de, ayrı onayla. Bugünkü oyunun v1 kaydı 0.5.x'te aynı yazım ve yükleme kurallarına geçti (23. belge).*

*Ana doküman 0.2 §11–§16 ve §18, Faz 1a. Bu belge veri sözleşmesidir. Oyun kodu, JSON ve kayıt sistemi değişmedi.*

*Modeli denemek için geçici klasörde yazılmış Python prototipleri kullanıldı:*
- *`sim.py`: oyun motorunun `tools/story_logic.py` üzerinden Python ikizi;*
- *`migrate.py`: v1 → v2 göçü.*

*Prototipler depoya girmedi. Faz 2'de onayla araç olur (`tree_check.py`, göç testleri).*

İşaretler: **[KAYNAK]**, **[ÖLÇÜM]**, **[ÖNERİ]**.

---

## 0. Özet

| Kabul ölçütü (ana doküman §18, Faz 1a) | Durum |
| --- | --- |
| Aynı hayat iki farklı karar dizisiyle bağımsız kaydedilebilmeli | ✔ Prototipte gösterildi (§8.2): A·TAKSİ yaşanışından A2'de çatallanan yeni yaşanış A·ARABA oldu; eski kayıt bayt bayt aynı kaldı. |
| Eski kayıtların kaybolmayacağı gösterilmeli | ✔ Faz 0'ın 7 v1 örneğinin 7'si hatasız göçtü. Her yaşanış yeniden oynatılarak doğrulandı. Göç iki kez çalıştırıldı; çıktılar aynı (idempotent). |
| Henüz oyun kodu değişmemeli | ✔ |
| Çıktılar: veri şeması, örnek kayıtlar, göç planı, doğrulama kuralları | §2–§8 |

**Faz 1a'nın yeni bulguları [ÖLÇÜM]:**
1. **Eski 0.4 kayıtlarının günlüğü çoğunlukla tam kurulamıyor.** Kurulabilen oranlar: 200 TL'de %4, Son Mektup'ta %23, Yanlış Kapı'da %0. Bilinmeyen her zaman **tek bir kart** ve son her zaman aynı. Ana doküman §11.4'ün "eski kayıt hatırlanabilir" maddesi bu yüzden sınırlı uygulanabilir (K-51).
2. **Ortak bölüm düğümle değil, çözülmüş metinle tanımlanmalı.** İki A hayatı A4–A6, A18 ve A20'de de aynı düğümlerden geçiyor, ama bu ekranların metni `a_taxi`'ye göre değişiyor.
3. **Günlük tek başına süren ekranı göstermiyor.** Son karardan sonraki metin ekranı oturumda ayrıca tutulmalı.
4. **"Çatal kartından önceki ilk metin ekranı" = önceki karardan sonraki ilk ekran.** A2'den çatallanan oyuncu A0'dan ("Kaza olmadı.") başlar.

---

## 1. Dayanaklar

Bu modelin dayandığı onaylı kararlar:
- V-38 … V-44: K-45 … K-50 ve K-02, K-05, K-10, K-11, K-12, K-15, K-16, K-17, K-19, K-40 … K-43;
- V-5 (yeniden oynama);
- V-10 (K-25: eski oyuncunun koridoru);
- V-26 (K-31).

Açık kararlar §9'da.

---

## 2. Kayıt sürüm 2: şema

### 2.1 Dosyalar

| Dosya | Ne | Kural |
| --- | --- | --- |
| `user://save.json` | Geçerli kayıt | Atomik yazılır **[S2, Ö-3]**: metin önce hazırlanır → `save.tmp` yazılır, `flush` → geri okunur ve doğrulanır → var olan `save.json` `save.bak`'a **kopyalanır** → `save.tmp`, `save.json`'un üzerine yeniden adlandırılır. `save.json` hiçbir anda boş ya da eksik kalmaz. |
| `user://save.tmp` | Yarım kalmış yazım | Yalnızca yazım rename'den önce kesildiyse bulunur. Okunabiliyorsa `save.bak`'tan yenidir. |
| `user://save.bak` | Bir önceki geçerli kayıt | Her başarılı yazımda `save.json`'un kopyası olarak yenilenir (taşınmaz) |
| `user://save.v1.json` | Göçten önceki ilk v1 kaydı | **Bir kez** yazılır; asla üzerine yazılmaz ve silinmez. Sonradan farklı bir v1 gelirse ayrı bir kopya: `save.v1.<unix>.json` **[S2, Ö-6]** |
| `user://save.broken.<unix>.json` | Okunamayan kayıt | Silinmez |
| `user://settings.json` | Ayarlar (`muted`) | Değişmez |

**Yükleme sırası [S2]:**
1. `save.json` okunur. `version` 1 ise göç (§6). `version` 2'den büyükse kayıt **salt okunur** açılır (Ö-5, aşağıda).
2. Okunamazsa `save.tmp` okunur (yalnızca tam ve geçerliyse).
3. O da okunamazsa `save.bak` okunur.
4. Hiçbiri okunamazsa ve `save.v1.json` varsa göç yeniden yapılır.
5. Hiçbiri yoksa yeni oyun açılır ve oyuncuya söylenir.

Okunamayan `save.json` ya da `save.bak` silinmez: `save.broken.<unix>.json` olarak kenara alınır, böylece sonraki yazım onun üzerine yazamaz. Geri getirilen kayıt hemen `save.json`'a yazılır (atomik). Okunamaz sayılan: JSON değil, kök nesne değil, D-1'i geçmiyor ya da yükleme doğrulaması (§7.1) başarısız.

**Daha yeni sürüm [S2, Ö-5]:** `version > 2` olan kayıt okunmaz ve **üzerine yazılmaz**. Oyun bu açılışta kayıt yazmaz; oyuncuya "Bu kayıt oyunun daha yeni bir sürümünden. Güncelleyin." gibi bir bildirim gösterilir (metin Faz 2'de öneri). Dosya yerinde kalır.

**0.5.x ile ilişki (K-58):** Bugünkü v1 kaydı da aynı yazım sırasını ve 1–3, 5. adımları kullanıyor (23. belge). Bir fark var: 0.5.x, sürümünü tanımadığı bir kaydı (ör. v2) okunamaz sayıp `save.broken.*` olarak kenara alır. v2 sürümü bu yüzden açılışta `save.broken.*` içindeki v2 kayıtlarını da aramalı (R54).

### 2.2 Kök

| Alan | Tür | Zorunlu | Anlam |
| --- | --- | --- | --- |
| `version` | int | ✔ | `2` |
| `written` | int | ✔ | Unix saniyesi |
| `profile` | nesne | ✔ | §2.3 |
| `archive` | `{hikâye: Arşiv}` | ✔ | §2.4 |
| `sessions` | `[Oturum]`, en fazla 2 | ✔ | §2.6 |
| `legacy` | nesne | — | `{"v1_copy": "user://save.v1.json", "v1_later": ["user://save.v1.<unix>.json"], "migrated": unix}` **[S2, Ö-6]** |

### 2.3 Profil

| Alan | Tür | Kaynak / kural |
| --- | --- | --- |
| `doors` | `{kapı: {peeks: int, turned_away: int, entered: bool, completed: bool}}` | v1'deki `door_states`. Eşya, MEMORY ve sayım buradan türetilir; ilk tamamlanmada kazanılır (K-15). |
| `revealed` | `[kapı]` | Yalnızca büyür. Sürüm 1'den gelen oyuncuda bütün kapılar (K-25). Yeni oyuncuda `["bos_vardiya"]`. Faz 4'e kadar okunmaz; koridor bugünkü gibi davranır. |
| `seen` | `{hikâye: [anahtar]}` | Hatırlanan ekranlar. Anahtar: `düğüm#özet8`. `özet8`, çözülmüş metnin SHA-1 özetinin ilk 8 karakteri. Ayrıntı §2.7. |
| `finale_seen` | bool | Son Tren görüldü mü (v1'den). **[S2, Ö-7]** Final bayrakla değil hesapla gelir: `finale_due = (üç kolun anısı var) ∧ ¬finale_seen`. Ayrı bir "bekleyen final" alanı yok. |
| `pending_epilogue` | bool | Artık kayda yazılır (17. belge §4). Yalnızca "Arkanda bir kapı kapandı." altyazısını yönetir; **finali yönetmez** (Ö-7). |
| `last_finale` | `{A, B, C}` ya da null | Son Perşembe en son hangi anılarla görüldü. Yeniden ziyaret içindir; bilgi amaçlı. |

### 2.4 Arşiv: hikâye başına

| Alan | Tür | Kural |
| --- | --- | --- |
| `next_id` | int | Yalnızca artar |
| `runs` | `[Yaşanış]` | Silme yok |
| `memories` | `{kol: yaşanış kimliği}` | BV: `A`, `B`, `C` (V-41). 0.4: `_`. Varsayılan en son tamamlanan; oyuncu değiştirebilir (K-11). |
| `pinned` | `{kol: bool}` | Oyuncu anıyı kendisi seçtiyse `true`: yeni tamamlanan yaşanış anıyı değiştirmez. "Varsayılana dön" ile `false` olur. |

### 2.5 Yaşanış

| Alan | Tür | Zorunlu | Kural |
| --- | --- | --- | --- |
| `id` | int | ✔ | Hikâye içinde benzersiz. Tam kimlik `story#id`. |
| `story` | metin | ✔ | |
| `origin` | `play` \| `v1_log` \| `v1_flags` | ✔ | Nereden geldiği |
| `parent` | int \| null | ✔ | Buradan yeniden yaşanan yaşanış |
| `fork` | `{at: int, node: metin}` \| null | ✔ | `log[:at]` başlangıç koşuludur (V-40). `node`, `log[at][0]` ile aynı olmalı. |
| `log` | `[[düğüm, "left"\|"right"]]` | ✔ | Yalnızca kart kararları. Kavşak kaldırılana kadar `["K5~hub","hub:i"]` da girer (K-52). |
| `log_complete` | bool | ✔ | `v1_flags`'te `false`: `log` yalnızca kesin bilinen önektir |
| `candidates` | int | — | `v1_flags`: bayraklara uyan günlük sayısı |
| `status` | `in_progress` \| `completed` \| `legacy` | ✔ | `legacy` = günlüğü eksik, tamamlanmış eski yaşanış |
| `end` | düğüm \| null | ✔ | Son düğüm. BV'de kolun son düğümü (ör. `A20b`). |
| `kol` | `A` \| `B` \| `C` \| null | BV'de ✔ | Ağaç tanımından türetilir (§4) |
| `life` | `A_TAKSI` \| `A_ARABA` \| `B` \| `C` \| null | BV'de ✔ | Ağaç tanımından türetilir. A'da A2'den önce null. |
| `content` | metin | ✔ | `hikâye@` ve hikâye dosyasının SHA-1 özetinin ilk 8 karakteri. Yaşanış açılırken yazılır. |
| `created` | int \| null | ✔ | Göçle gelenlerde null |
| `completed` | int \| null | ✔ | |
| `seq` | int \| null | ✔ | Tamamlanma sırası; süren yaşanışta null |
| `inner` | `{kapı: yaşanış kimliği}` | ✔ | Bu yaşanışta oynanan 0.4 hikâyeleri (V-42). Kapının **yapılmış** olması kaydedilmez; hesaplanır (§4.5). |
| `cache` | `{flags: {}, reached: []}` | ✔ | Günlükten türetilir. `legacy` yaşanışta tek doğru budur. |
| `ctx` | `{hikâye: yaşanış kimliği}` \| null | ✔ **[S2, Ö-1]** | Yaşanış açılırken okuduğu öbür yaşanışlar: günlüğün yeniden oynatılacağı başlangıç bağlamı (D-5). Açılış koridorunda oynanan 0.4 yaşanışında o anki anılar; iç hikâyede dış yaşanışın o ana kadarki `inner`'ı; BV'de `{}`. v1'den gelende `null` (§6.1 adım 3'teki gibi alt kümeler denenir). Bir kez yazılır, değişmez. |
| `synth` | `[düğüm]` | ✔ **[S2, Ö-2]** | Günlükte bulunan ama oyuncunun vermediği kararlar: göçün eklediği CAT2, CAT3 (K-52) ve B14c (K-56). Oynanan yaşanışta `[]`. Ağaç bu düğümleri "eski kayıttan" diye gösterebilir; final B14c için bunu okur (§4.6). |

### 2.6 Oturum

| Alan | Tür | Kural |
| --- | --- | --- |
| `story` | metin | |
| `run` | int \| null | Süren yaşanış. Son Perşembe oturumunda null. |
| `mode` | `play` \| `finale` | Hatırla oturumu kayda yazılmaz (§8.3) |
| `node` | düğüm | Şu an gösterilen düğüm. Günlükten kurulan konumun **otomatik zincirinde** olmalı (D-8). |
| `paused_at` | metin \| null | Dış oturumda `game:<kapı>` |
| `parent_run` | metin \| null | İç oturumda dış yaşanışın tam kimliği |
| `memories` | `{A, B, C}` | Yalnızca `finale` modunda: hangi anılarla açıldığı |

**Derinlik en fazla 2.** `sessions[0]` dış, `sessions[1]` iç oturumdur.

### 2.7 Hatırlanan ekranın anahtarı

Anahtar = düğüm ve **çözülmüş metnin** özeti. Böylece aynı düğüm başka bir metinle çözülürse "görülmüş" sayılmaz. Örnek: A5~2'nin `a_taxi` satırı.

Kartlarda anahtar yalnızca kartın metnidir. Etiketler sayılmaz; kart zaten her zaman boş gelir.

---

## 3. Yaşanışın yaşam döngüsü

```
              ┌──────────── Baştan yaşa ────────────┐
              │                                     ▼
 ağaç ──┬─ Buradan yeniden yaşa (parent, fork) ─▶ in_progress ──kolun sonu──▶ completed ──▶ anı? (varsayılan: en son)
        │                                           │  ▲
        │                                           │  └── uygulama kapanır / açılır: sessions[0]
        │                                           └── başka yaşanışa geçilir: in_progress olarak kalır ("yarım")
        └─ Hatırla (salt okunur, kayda yazılmaz)
 göç ──▶ completed (v1_log) | legacy (v1_flags) | in_progress (yarım v1)
```

**Kurallar:**

1. **Kolun sonu (V-39).**
   - Yaşanış `completed` olur. `end` ve `seq` yazılır.
   - Kol anısı yoksa ya da oyuncu varsayılanı değiştirmediyse anı bu yaşanış olur.
   - Oyuncu iç oyundaysa önce iç oturum kapanır.
2. **Aynı günlük.** Aynı hikâyede aynı `log` ile ikinci kez tamamlanan yaşanış yeni kayıt açmaz. Var olan yaşanışın `completed` zamanı güncellenmez; o yaşanış anı yapılır (6. belge §3.3).
3. **Yarım yaşanış.**
   - Aynı hikâyede en fazla **bir** yarım yaşanış oturumda tutulur. Başkası açılınca öncekisi `in_progress` olarak arşivde kalır ve ağaçta "yarım" görünür.
   - Yarım yaşanıştan sürmek, onun son kararından sonraki ilk ekrandan başlar.
4. **Son Perşembe** bir yaşanış değildir. `finale` oturumu anılardan kurulur (§4.6).

---

## 4. Ağaç tanımı (taslak, belge olarak)

Veri dosyası `data/trees/bos_vardiya.tree.json` Faz 2'de ayrı onayla eklenir (K-53). Aşağıdaki taslak, 6. belge §3.2'nin Revizyon 7–11'e göre güncellenmiş halidir.

```json
{
  "id": "bos_vardiya",
  "story": "res://data/stories/bos_vardiya.json",
  "forks": {
    "CAT2": {"tier": "root"}, "K3": {"tier": "root"}, "CAT3": {"tier": "root"},
    "A2": {"tier": "life"},
    "B13": {"tier": "point"}, "C13": {"tier": "point"}
  },
  "default_tier": "twig",
  "kols": {
    "A": {"title": "FREN",  "via_any": [{"CAT2": "left", "K3": "left"}, {"CAT2": "right", "K3": "right"}]},
    "B": {"title": "EKRAN", "via_any": [{"CAT2": "left", "K3": "right", "CAT3": "left"}, {"CAT2": "right", "K3": "left", "CAT3": "left"}]},
    "C": {"title": "EV",    "via_any": [{"CAT2": "left", "K3": "right", "CAT3": "right"}, {"CAT2": "right", "K3": "left", "CAT3": "right"}]}
  },
  "lives": {
    "A_TAKSI": {"kol": "A", "title": "A · TAKSİ", "via": {"A2": "right"}},
    "A_ARABA": {"kol": "A", "title": "A · ARABA", "via": {"A2": "left"}},
    "B": {"kol": "B", "title": "B · EKRAN"},
    "C": {"kol": "C", "title": "C · EV"}
  },
  "common": [{"lives": ["A_TAKSI", "A_ARABA"], "from": "A7", "to": "A14"}],
  "finale": {"node": "F0", "requires": ["A", "B", "C"], "memory": "latest",
             "compose": {"A": ["a_", "d_a_"], "B": ["b_", "d_b_"], "C": ["c_", "d_c_"]}},
  "inner": "6. belge §3.2'deki blok; koşullar 0.2 §10.3"
}
```

### 4.1 Kol ve hayatın türetilmesi

- **Kol:** günlükteki kök kararlardan (`via_any`) türetilir. Kavşak varken `hub:i` kullanılır: 0 → A, 1 → B, 2 → C.
- **Hayat:** A'da A2'nin tarafından (`via`). B ve C'de kolun kendisi.
- `kol` ve `life` kayıtta önbellektir. Yüklemede yeniden türetilir ve karşılaştırılır.

### 4.2 Çatal düzeyleri

| Düzey | Düğümler | Ağaçtaki çizgi |
| --- | --- | --- |
| `root` | CAT2, K3, CAT3 | Kalın (kök çatalları) |
| `life` | A2 | Kalın (hayat çatalı) |
| `point` | B13, C13: karar noktası, hayat değil (V-34, V-44) | Orta |
| `branch` | 12. belgedeki yön kataloğundan, K-31 eksenleriyle | Orta. Faz 3'te ayrı tablo olarak yazılır. |
| `twig` | Geri kalan kartlar | İnce |

### 4.3 Ortak bölüm [ÖLÇÜM]

İki A hayatının bütün yolları sayıldı: gövde sabitken 48 TAKSİ ve 120 ARABA yolu, gövdeyle birlikte toplam 1.344.

**Her iki hayatta her yolda geçilen düğümler:**
- A0, A1, A2 (çataldan önce);
- A4, A4~2, A5, A5~2, A6;
- A7 … A13;
- A18, A18~2, A20.

**Sonuç:** Düğüm kesişimi ortak bölümü vermiyor. A4–A6, A18 ve A20 iki hayatta da geçiliyor, ama metinleri `a_taxi`'ye göre değişiyor. Örnek: A5~2 "ilk defa yolcu".

**Kural:** Ortak bölüm, iki hayatın bütün yollarında **aynı düğüm ve aynı çözülmüş metin** olan, A2'den sonraki kesintisiz aralıktır. `tree_check.py` bu aralığı hesaplar ve beyan edilenle (`A7`–`A14`, alt düğümleriyle) karşılaştırır. Farklıysa hata verir.

### 4.4 Gövde [ÖLÇÜM]

- Gövde P0 … K4: 29–32 ekran.
- Kartlar bugün P3, P7 ve K3. Faz 1b'den sonra CAT2 eklenir.
- Gövdede yalnızca gövde bayrakları (`p_*`, `k_*`) yazılır.

### 4.5 İç koridor hesabı (V-42, 0.2 §10.3)

Her yaşanış için `inner_state(run)` şöyle hesaplanır:
1. `cache.reached` ve `cache.flags` ağaç tanımının `inner` kurallarına uygulanır. Sonuç, her kapı için `yok`, `ses`, `yapılmış` ya da `bulunur`.
2. `run.inner` içindeki kapılar `yaşanmış` olur.

**Hesap yalnızca o yaşanışın verisini okur.** D-6 bunu denetler.

### 4.6 Son Perşembe'nin bayrakları

```
flags_finale = ∪ { k: v ∈ anı[kol].cache.flags  |  k, compose[kol] öneklerinden biriyle başlar }
```

- [ÖLÇÜM] F düğümleri 17 bayrak okuyor; hepsi kol önekli. Birleşim çakışmasız.
- Final hiçbir yaşanışa yazmaz.
- `a_done`, `b_done` ve `c_done` artık okunmaz. F0'a ancak üç anı varken girilir.

**[S2] K-56 (V-54): göçle gelen B anısında Liste.** B anısının `synth` listesinde `B14c` varsa oyuncu Liste'yi hiç görmedi. Final bileşimi bunu bir türetilmiş bayrakla taşır:

```
flags_finale["b_list_seen"] = "B14c" ∉ anı[B].synth
```

- F4'ün iki Liste satırı ("Bankaya adını kendisi söyledi." / "Bankaya adını bir liste söyledi.") bu bayrağı da ister. Böylece göçle gelen B anısıyla Liste satırı **hiç** görünmez; yeni oynanan B'de B14c gerçekten yaşandıysa davranış normaldir.
- Bayrağın adı ve F4 koşulunun yazımı Faz 1b uygulamasında, JSON'la birlikte ve ayrı onayla yazılır. Bu belge yalnızca kuralı tanımlar.
- [ÖLÇÜM, prototip] Göçle gelen 300 oyunun 300'ünde final, bugünkü tek oyunun finaliyle bayt bayt aynı; Liste satırı 0. Yeni oynanan 768 B yolunun 768'inde doğru Liste satırı (384'ünde "kendisi", 384'ünde "bir liste"). 23. belge §9.

---

## 5. Konum: günlük ve düğüm

- Motor her metin ekranını tek tek ilerletir. Günlük ise yalnızca kararları tutar.
- Günlüğü yeniden oynatan motor, son karardan sonra bir **otomatik zincirden** geçer: metin, chapter ve interlude düğümleri, bir sonraki karta kadar.
- Oturumdaki `node` bu zincirin bir halkasıdır.
- [ÖLÇÜM] v1 örneğinde 200 TL'nin ortasındaki kayıt `c_market1`'de. Günlüğün son kararından sonraki zincir `c_market1 → c_market2 → …`.

**Kural D-8:** `node`, zincirde değilse oturum geçersizdir. Kurtarma sırası:
1. son kararın hemen sonrası;
2. o da olmazsa yaşanışın başı.

Hiçbir şey silinmez.

**"Buradan yeniden yaşa" (V-40):**
- Oyuncu, `log[:at]` yeniden oynatıldıktan sonraki zincirin **ilk** düğümünde başlar.
- [ÖLÇÜM] A2'den çatallanınca zincir A0 → A1 → A2. Oyuncu A0'dan ("Kaza olmadı.") başlar.
- Gövdedeki ilk karttan (bugün P3) çatallanınca P0'dan başlar.

---

## 6. Sürüm 1'den 2'ye göç

**Uygulama:** Faz 2'de ve önce test kayıtlarıyla. Gerçek oyuncu kayıtlarına uygulamak ayrı onay ister (V-46).

### 6.1 Algoritma

| Adım | İş |
| --- | --- |
| 0 | **[S2, Ö-6]** Göç girdisi **`save.json`'daki v1**'dir. `save.v1.json` yoksa ondan kopyalanır (ilk yedek). Varsa ve içerik farklıysa (oyuncu eski sürüme dönüp oynadıysa) ayrı bir kopya `save.v1.<unix>.json` yazılır; hiçbir kopyanın üzerine yazılmaz. Göç `save.v1.json`'dan yalnızca `save.json` okunamıyorsa yeniden yapılır (§2.1 adım 4). |
| 1 | `profile.doors` ← `door_states` (sayaçlar tamsayıya). `finale_seen` olduğu gibi kalır. `revealed` ← bütün kapılar (K-25). `pending_epilogue` ← false. |
| 2 | **Tamamlanmış BV** (`life_flags.bos_vardiya`). Bayraklar gövde (`p_`, `k_`) ve kollar (A: `a_`, `d_a_`; B: `b_`, `d_b_`; C: `c_`, `d_c_`) olarak ayrılır. Gövde günlüğü gövde bayraklarından bulunur. Her kolun günlüğü, gövde ve kol seçimi sabitken kol bayraklarından bulunur. Üç yaşanış `v1_log` ve `completed` olur; `seq` A, B, C sırasıyla verilir. Üçü de kolunun anısı olur. |
| 3 | **Tamamlanmış 0.4 hayatı.** Sıra bilinmediği için öbür tamamlanmış 0.4 hayatlarının **her alt kümesi** bağlam olarak denenir. Bayraklara uyan bütün günlükler toplanır. Tek günlükse `v1_log`, `completed`. Birden fazlaysa `v1_flags`, `legacy`: `log` ortak önek, `log_complete: false`, `candidates: n`, `end` ortaksa yazılır. Her durumda anı olur. |
| 4 | **Yarım hikâye** (`story` dolu). `history`'den kararlar süzülür. BV'de: `hub:i` kayıtları günlüğü gövde ve kollara böler. Biten kollar `completed`, süren kol `in_progress` ve `sessions[0]` olur. Düğüm F'deyse üç kol tamam sayılır; `finale` oturumu açılır. 0.4'te: tek `in_progress` yaşanış ve oturum. |
| 5 | **Doğrulama.** Her günlüklü yaşanış yeniden oynatılır: hata yoksa ve `cache.flags` tutuyorsa geçer. Oturum düğümü zincirde olmalı (D-8). Tamamlanmış BV'de üç kolun bayrak birleşimi v1 bayraklarına eşit olmalı. |
| 6 | **Yazım.** Atomik olarak yazılır. Herhangi bir adım başarısız olursa `save.json`'a dokunulmaz, oyun v1 kaydıyla açılır ve hata kaydedilir. |

**Kavşak ve kök kartlar (K-52).** Göç kodu Faz 2'de yazılır. Faz 1b'deki kök metinler uygulanmışsa göç, Kavşak kayıtlarını doğrudan kök kararlara çevirir (6. belge §8):
- `hub:0`, yani A → `CAT2` tarafı `k_promised = k_texted` olacak biçimde;
- `hub:1`, `hub:2` → `CAT2 ≠ K3` biçiminde, ardından `CAT3` sol ya da sağ.

Böylece günlüklerin içinde Kavşak hiç kalmaz. Göçün seçtiği CAT2 ve CAT3 kararları yaşanışın `synth` listesine yazılır **[S2, Ö-2]**.

**[S2] Faz 1b'nin yeni kartı B14c (K-56, V-54).** v1 B oyuncusu B14c'yi hiç görmedi. Göç, eski B günlüğünü yeni hikâyede yeniden oynatırken B14c kartına gelince ◀ "Hallettim." tarafını ekler (bayrak yazmaz; v1 bayraklarıyla birebir) ve `B14c`'yi `synth`'e yazar. Günlük B14c'nin hemen önünde bitiyorsa (yarım v1 B) kart eklenmez; oyuncu orada sürer ve kararı kendisi verir. Finalde bu anıyla Liste satırı gösterilmez (§4.6).

### 6.2 Sonuçlar: Faz 0'ın 7 örneği [ÖLÇÜM]

| Örnek | Çıkan arşiv | Oturum | Doğrulama | İki kez göç |
| --- | --- | --- | --- | --- |
| `v1_01_bos` | — | — | ✔ | aynı |
| `v1_02_200tl_yarim` | 200 TL #1 `in_progress` | 200 TL, `c_market1` | ✔ | aynı |
| `v1_03_04_tamam_final_goruldu` | 200 TL #1 `legacy` · Son Mektup #1 `completed` (günlük tam) · Yanlış Kapı #1 `legacy` | — | ✔ | aynı |
| `v1_04_bv_kavsakta_A_bitti` | 0.4 gibi; BV #1 A·TAKSİ `completed` | — | ✔ | aynı |
| `v1_05_bv_B_ortasi` | BV #1 A·TAKSİ `completed`, #2 B `in_progress` | BV, `B5` | ✔ | aynı |
| `v1_06_bv_finalde` | BV #1 A·TAKSİ (son A20b), #2 B (B18b~2), #3 C (C16b): üçü de `completed` | Son Perşembe, `F6` | ✔ | aynı |
| `v1_07_bv_tamam` | BV #1–#3 `completed`, anılar A=1, B=2, C=3 | — | ✔ | aynı |

**BV için [ÖLÇÜM]:** Kol başına bütün yollarda bayrak kümesi yolu tek başına belirliyor: FREN 1.344 / 1.344, EKRAN 384 / 384, EV 1.024 / 1.024. Tamamlanmış BV'nin günlüğü **her zaman** kurulur.

### 6.3 0.4 hayatlarının günlüğü [ÖLÇÜM]

**Kartlar:** Her hikâyede bir ya da iki kartın iki tarafı aynı bayrağı yazıyor ya da hiç yazmıyor. Bu kartlar 200 TL'de a2, Son Mektup'ta m2 ve m5, Yanlış Kapı'da s1.

**Bağlamsız sayım (bütün yollar):**

| Hikâye | Yol | Bayrak kümesi | Tek anlamlı yol |
| --- | --- | --- | --- |
| 200 TL | 944 | 448 | 16 (%2) |
| Son Mektup | 700 | 300 | 60 (%9) |
| Yanlış Kapı | 80 | 40 | 0 |

**Belirsizliğin biçimi:** Belirsiz kümelerin **hepsinde** son düğüm aynı (432 / 432, 240 / 240, 40 / 40). Adaylar yalnızca tek bir kartta ayrılıyor:

| Hikâye | Ayrılan kart | Ortak önek (ortalama) |
| --- | --- | --- |
| 200 TL | a2 | 0 karar (a2 ilk kart) |
| Son Mektup | m2 ya da m5 | 0,5 karar |
| Yanlış Kapı | s1 | 2,4 karar |

**Gerçek oyuncu benzetimi:** 400 oyuncu, rastgele sıra ve rastgele kararlarla. Göç sırayı bilmiyor. Günlüğü tam kurulan:
- 200 TL: 18 / 400 (%4);
- Son Mektup: 93 / 400 (%23);
- Yanlış Kapı: 0 / 400.

Kalanlarda aday sayısı çoğunlukla 2, bazen 4. Sıra belirsizliği bağlamı değiştirdiğinde ikinci bir kart da bilinmez olabiliyor.

**Sonuç:** Sürüm 1'den gelen 0.4 yaşanışlarının çoğu `legacy` olur:
- sonu ve bayrakları kesin bilinir; eşya, MEMORY ve sayım korunur;
- günlüğün yalnızca ilk bilinmeyen karta kadarki kısmı bilinir.

Bunun oyuncuya nasıl gösterileceği K-51'de onaylandı (V-47): "eski yaşanış"; bilinen kısım ve son ekranlar hatırlanır; bilinmeyen karar tahmin edilmez; oyuncuya geçmişin eksik olduğu açıkça bildirilir (UI metni Faz 2'de öneri).

---

## 7. Doğrulama kuralları

### 7.1 Kayıt doğrulaması **[S2, Ö-4]: yüklemede tam, her yazımda hafif**

| Ne zaman | Kurallar |
| --- | --- |
| **Yüklemede** (açılış, göçten sonra, yedekten dönüşte) | D-1 … D-10'un hepsi, D-5'in yeniden oynatması dahil |
| **Her yazımdan önce** | D-5 hariç hepsi (D-1 … D-4, D-6 … D-10) ve D-11 |
| **Göçte** | Yükleme doğrulaması; ek olarak §6.1 adım 5 |

Yazım doğrulaması başarısızsa kayıt yazılmaz; `save.json` olduğu gibi kalır ve hata kaydedilir.

| # | Kural |
| --- | --- |
| D-1 | `version == 2` (`> 2`: salt okunur, §2.1). Bütün zorunlu alanlar var ve türleri doğru; `ctx` ve `synth` dahil **[S2]**. |
| D-2 | `id`'ler hikâye içinde benzersiz ve `< next_id` |
| D-3 | `memories[kol]`, o kola ait `completed` ya da `legacy` bir yaşanışı gösterir |
| D-4 | `parent` varsa `fork.at ≤ len(parent.log)`. `log[:fork.at] == parent.log[:fork.at]`. `log[fork.at][0] == fork.node`. |
| D-5 | Günlüklü her yaşanış yeniden oynatılır, hatasız biter ve `cache.flags` aynı çıkar. Yaşanışın `content`'i mevcut hikâyeninkinden farklıysa ve oynatma başarısızsa yaşanış "eski yol" olarak işaretlenir (6. belge §3.4). Hatırla ve Baştan yaşa çalışır; geçersiz noktadan sonrası kapanır. **Silinmez.** |
| D-6 | `inner[kapı]` → `archive[kapı]` içinde var olan bir yaşanış. O yaşanışın oturum kaydı aynı dış yaşanışı gösterir. |
| D-7 | `sessions` uzunluğu ≤ 2. İç oturum varsa dış oturumun `paused_at` değeri dolu. |
| D-8 | Oturum düğümü, günlüğün otomatik zincirinde (§5) |
| D-9 | Aynı hikâyede aynı `log`'a sahip iki `completed` yaşanış yok |
| D-10 | `revealed` önceki kayıttakini kapsar (yalnızca büyür) |
| D-11 **[S2]** | `completed` ve `legacy` yaşanışlar bir önceki geçerli kayıttakiyle aynı (`id`, `log`, `synth`, `ctx`, `cache`, `end`). Değişebilenler yalnızca `memories` ve `pinned`. D-5'in her yazımda yerine geçer: tamamlanmış yaşanış yüklemede bir kez doğrulanır, sonra değişmediği denetlenir. |
| D-12 **[S2]** | `synth` içindeki her düğüm aynı yaşanışın `log`'unda var; `origin: play` yaşanışta `synth` boş |

### 7.2 Ağaç ve içerik doğrulaması (yeni `tree_check.py`, Faz 2)

| # | Kural |
| --- | --- |
| T-1 | Her kart düğümü `forks` içinde ya da `default_tier` ile bir düzeye düşer |
| T-2 | `kols.via_any` dört kök kombinasyonunu kapsar ve çakışmaz (0.2 §5.3) |
| T-3 | Her BV yolu tam olarak bir `life`'a düşer |
| T-4 | Ortak bölüm hesaplanır ve beyan edilenle aynıdır (§4.3) |
| T-5 | F düğümlerindeki her okuma `compose` öneklerinden biriyle başlar |
| T-6 | Kollar birbirinin bayrağını okumaz. [ÖLÇÜM bugün: 0 okuma.] |
| T-7 | `inner` kuralları yalnızca o yaşanışın bayraklarını ve düğümlerini okur |
| T-8 | Gövde yalnızca gövde bayraklarını yazar |
| T-9 | B13 ve C13 `life` düzeyinde değildir (V-34, V-44) |

### 7.3 Mevcut araçlarla ilişki

| Araç | Değişiklik |
| --- | --- |
| `bv_check.py` | Yaşanış kapsamlı çalışır. `a_done`, `b_done` ve `c_done`, Kavşak kalkınca "yazılan ama okunmayan" bayrak olur; belgeli istisna olarak işaretlenir. |
| `narrative_check.py` | 0.4 okumalarını iki bağlamda dener: yaşanış içi ve açılış koridoru (V-42) |

---

## 8. Örnek kayıtlar (prototip çıktısından, §2'nin alan adlarıyla, kısaltılmış)

### 8.1 Göç: `v2_05_bv_B_ortasi`

```json
{
 "version": 2,
 "profile": {"doors": {"200_tl": {"peeks": 0, "turned_away": 0, "entered": true, "completed": true}, "…": "…"},
             "revealed": ["200_tl", "bos_vardiya", "son_mektup", "yanlis_kapi"], "seen": {},
             "finale_seen": true, "pending_epilogue": false},
 "archive": {
  "bos_vardiya": {"next_id": 3, "memories": {"A": 1}, "runs": [
   {"id": 1, "origin": "v1_log", "status": "completed", "kol": "A", "life": "A_TAKSI", "end": "A20b", "seq": 1,
    "log": [["P3","right"],["P7","left"],["K3","right"],["K5~hub","hub:0"],["A2","right"],["A9","left"],
            ["A11","left"],["A13","right"],["A19-T","left"],["A20","left"]], "log_complete": true,
    "parent": null, "fork": null, "content": "bos_vardiya@3d89a8c7", "created": null, "completed": null, "inner": {},
    "cache": {"flags": {"p_answered": true, "p_tea": true, "k_texted": true, "a_taxi": true, "d_a_helped": true, "a_done": true}}},
   {"id": 2, "origin": "v1_log", "status": "in_progress", "kol": "B", "life": "B", "end": null, "seq": null,
    "log": [["P3","right"],["P7","left"],["K3","right"],["K5~hub","hub:1"]], "log_complete": true, "…": "…"}]},
  "200_tl": {"next_id": 2, "memories": {"_": 1}, "runs": [
   {"id": 1, "origin": "v1_flags", "status": "legacy", "log": [], "log_complete": false, "candidates": 2,
    "cache": {"flags": {"brought_bag": true, "c_ahead": true, "c_ran": true, "errand": true, "father_harsh": true,
                        "father_honked": true, "father_peeked": true, "man_left": true}}, "…": "…"}]}
 },
 "sessions": [{"story": "bos_vardiya", "run": 2, "node": "B5", "mode": "play", "paused_at": null}],
 "legacy": {"v1_copy": "user://save.v1.json"}
}
```

**[S2] Not:** Bu örnek Sürüm 1 şemasıyla ve Faz 1b'den önceki (Kavşaklı) günlükle yazıldı. Sürüm 2'de her yaşanış `ctx` ve `synth` alanlarını da taşır. Faz 1b uygulandıktan sonra aynı göçte #1'in günlüğünde `["K5~hub","hub:0"]` yerine `CAT2` kararı bulunur ve `synth: ["CAT2"]` olur; B yaşanışında `CAT2`, `CAT3` ve (B14c'ye ulaşmışsa) `B14c` `synth`'tedir. BV yaşanışlarında `ctx: {}`. Gece prototipinin çıktıları bu biçimdedir (`gece_calismasi/prototip/v2.py`).

### 8.2 Buradan yeniden yaşa: aynı hayat kolunda iki bağımsız yaşanış

- Kaynak: `v2_07` içindeki BV #1 (A·TAKSİ).
- Oyuncu A2'den yeniden yaşar ve öbür tarafı seçer. Sonraki kartları yeni verir.

```json
{"id": 4, "origin": "play", "parent": 1, "fork": {"at": 4, "node": "A2"}, "life": "A_ARABA", "end": "A20b"}
```

| | Bayraklar |
| --- | --- |
| #1 (değişmedi) | `a_done`, `a_taxi`, `d_a_helped`, `k_texted`, `p_answered`, `p_tea` |
| #4 | `a_book`, `a_done`, `d_a_called`, `d_a_helped`, `k_texted`, `p_answered`, `p_tea` |

- [ÖLÇÜM] #1'in kaydı işlemden önce ve sonra bayt bayt aynı.
- Oyuncu A0'dan başladı (§5).
- Gövde bayrakları başlangıç koşulu olarak #1'den geldi; A2 ve sonrası yeni seçim.

---

## 9. Onayına sunulan kararlar

| # | Karar | Seçenekler (önerim ilk sırada) |
| --- | --- | --- |
| **K-51** *(onaylandı, V-47; ek şart: eksik geçmiş açıkça bildirilir)* | Günlüğü eksik eski 0.4 yaşanışı (`legacy`) | **(a)** Ağaçta "eski yaşanış" olarak görünür.<br>• Hatırla, bilinen öneki ilk bilinmeyen karta kadar oynatır, sonra sonun ekranlarını gösterir. Son her zaman aynı [ÖLÇÜM].<br>• Buradan yeniden yaşa, önekteki kararlardan **ve ilk bilinmeyen karttan** açıktır; çünkü o karta kadar yol kesin.<br>• Yeni metin gerekmez.<br>**(b)** Hatırla kapalı; yalnızca "Baştan yaşa".<br>**(c)** Hatırla, iki adaydan birini gösterir. Önermem: oyuncunun yaşamadığı bir geçmişi gösterebilir. |
| **K-52** *(onaylandı, V-48)* | Kavşak'ın kaldırılma adımı | **(a)** Faz 1b'nin JSON uygulamasında (ayrı onayla), CAT2 ve CAT3 ile **aynı değişiklikte**. Kolun sonu (`→ K5~hub`) yaşanışın sonuna, F0 bağımsız girişe döner. `06_SCENES.md` → `bv_build.py`, önce yedek. Tek bir içerik değişikliği, tek bir göç kuralı.<br>**(b)** JSON'a dokunmadan motor Kavşak'ı atlar. Kaynakta ölü bir düğüm bırakır. |
| **K-53** *(onaylandı, V-49)* | Ağaç tanımının veri dosyası olması | **(a)** `data/trees/bos_vardiya.tree.json`, Faz 2'nin başında §4'teki taslaktan, ayrı onayla. `tree_check.py` ile doğrulanır. Hikâye metnine dokunmaz.<br>**(b)** Tanım kodun içinde; veri dosyası yok. |

**Hâlâ açık:** K-04, K-14, K-18, K-20. Faz 1b ve Faz 4'ten önce gerekiyorlar; Faz 2'yi engellemiyorlar.

**Sürüm 2'de eklenen (V-54):** K-56 (b) §4.6, §6.1; K-59 (a) §11. K-55 (c) ve K-57 (a) bu belgenin veri modelini değiştirmez (K-57: hikâye dosyasının koşul yazımı, 22. belge §3.3).

---

## 10. Sonraki adım

Faz 1b: kök dallanma ve Liste metinleri **öneri olarak** (0.2 §5.5).

Bu adım senin onayınla başlar. Kaynak dosyalara uygulamak ayrıca onay ister.

---

## 11. Sürüm 2 eklemeleri (K-59, V-54) **[S2]**

Kaynak: 22. belge §6. Test kimlikleri: S01 … S12 gece prototipi (`gece_calismasi/prototip/test_saves.py`, 146 kontrol); "0.5.x" bugünkü oyunun v1 düzeltmesi (23. belge).

| # | Ekleme | Gerekçe | Veri yapısına etkisi | Test gereksinimi | Bugünkü kanıt |
| --- | --- | --- | --- | --- | --- |
| **Ö-1** | `ctx` | Bir 0.4 yaşanışının günlüğü ancak başladığı bağlamla aynı yolu verir. Koridorda oynanan 0.4 hikâyesi o anki anıları okur; anılar sonra değişebilir. Bağlam saklanmazsa D-5 yanlış "başarısız" der ya da yanlış bayraklar üretir. | Yaşanışa `ctx` (§2.5). D-1, D-11. Göçte `null`. | (1) Anı değiştikten sonra eski 0.4 yaşanışı aynı bayraklarla yeniden oynatılır. (2) İç hikâyenin `ctx`'i yalnızca dış yaşanışın `inner`'ı (K-49). (3) `null` bağlamda alt kümeler denenir, sonuç §6.3 ile aynı. | S07 (iç hikâye bağlamı), S12 (göç); 0.5.x'te yok (v1) |
| **Ö-2** | `synth` | Göçün eklediği kararlar (CAT2, CAT3, B14c) oyuncunun vermediği kararlardır. Görünür kalmazsa ağaç ve final onları oyuncunun seçimi gibi gösterir (H-9). | Yaşanışa `synth` (§2.5); D-12; final bileşiminde `b_list_seen` (§4.6). | (1) Göçle gelen her B yaşanışında `B14c ∈ synth`. (2) Bu anıyla F4'te Liste satırı yok. (3) Oynanan yaşanışta `synth = []`. (4) Yarım v1 B, B14c önünde durursa kart eklenmez. | Göç 11/11; K-56: 300/300 ve 768/768 (23. belge §9) |
| **Ö-3** | `save.bak` **kopya** | Taşıma (rename) ile yedek alınırsa `save.json` iki rename arasında **yoktur**; o anda kapanma kaydı yedeğe düşürür. Kopya ile `save.json` hiçbir anda eksik kalmaz. | §2.1 yazım sırası. Yeni alan yok. | `kill -9` ile sürekli yazım: her denemede ilerleme geri gelir; `save.json` hiçbir denemede eksik değil. Yazımın her aşamasında bırakılan dosya durumları (P-1 … P-6). | Gece Godot: kopya 40/40, `save.json` hiç eksik değil; taşıma 40/40 ama 10'u yedekten. 0.5.x: 40/40, P-1 … P-6 (23. belge §5) |
| **Ö-4** | Yükleme / yazım doğrulaması ayrı | D-5 her yazımda bütün arşivi yeniden oynatır; ekran başına bir yazım olduğu için oturum boyunca yavaşlama karesel büyür. Tamamlanmış yaşanış zaten değişmemeli; bunu yeniden oynatmak yerine karşılaştırmak yeter. | §7.1 tablo; D-11. | (1) Yüklemede bozulmuş bir tamamlanmış yaşanış yakalanır (D-5). (2) Yazımda tamamlanmış bir yaşanışı değiştirmeye çalışan kod reddedilir (D-11). (3) Yazım süresi arşiv büyüklüğüyle doğrusal kalır. | Gece prototipi: her yazımda tam D-5 ile senaryo takımı makul sürede bitmedi; ayrılınca 146/146. 0.5.x yazımı: 300 kayıtta ortanca 23. belge §6 |
| **Ö-5** | Daha yeni sürüm salt okunur | Eski sürümün, yeni sürümün kaydını kendi biçimiyle ezmesi geri dönüşsüz kayıptır (0.5.0 bunu yapıyordu: `version: 99` kaydı yüklenip üzerine yazıldı). | §2.1; D-1. Kayda alan eklenmez; oturum durumu. | (1) `version: 3` kaydı açılır, oynanır, kapatılır: dosya bayt bayt aynı. (2) Oyuncuya bildirim. (3) Yeni oyun başlatmak da dosyayı ezmez. | S08, S12 (`c_future`); 0.5.x: kenara alınır, silinmez (R54) |
| **Ö-6** | Göç girdisi `save.json` | "Göç her zaman kopyadan" kuralı, oyuncu eski sürüme dönüp ilerledikten sonra yeni sürüme geçtiğinde o ilerlemeyi yok sayar (S11). | §6.1 adım 0; `legacy.v1_later`; `save.v1.<unix>.json`. | (1) İlk göç `save.v1.json` yazar. (2) Farklı bir v1 ile ikinci göç yeni kopya yazar, ilk kopya değişmez, göç yeni v1'den yapılır. (3) Aynı v1 ile ikinci göç aynı çıktıyı verir (idempotent). (4) Göç ortasında kapanma: v1 kopyası tek, `save.json` v1 olarak kalır. | S11 (16 kontrol), S12 (65 kontrol) |
| **Ö-7** | Final hesaplanır | Ayrı bir "bekleyen" bayrağı yazılmadan önce ya da kullanılmadan önce uygulama kapanırsa final bir daha gelmez (H-3). Hesap, kayıtta zaten olan bilgiden çıkar. | `profile.finale_seen` (§2.3); `pending_epilogue` finali yönetmez. | Son hayattan sonra her kapanma noktasında final yeniden gelir; seçimden sonra bir daha gelmez; iki hayatla gelmez. | S10; 0.5.x: 8 senaryo (23. belge §7) |

**Faz 2'de bu tablonun testleri `tools/` altına kalıcı test olarak girer (ayrı onay).** Gece prototipi ve 0.5.x betikleri başlangıç noktasıdır.
