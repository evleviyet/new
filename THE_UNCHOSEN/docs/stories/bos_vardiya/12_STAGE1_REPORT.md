# BOŞ VARDİYA — Aşama 1 Raporu: Motor

**Kapsam:**
- Satır düzeyinde koşullu metin.
- Üç seçenekli seçim düğümü (`hub`).
- Python araçlarının motorla eşlenmesi.
- 0.4 regresyonu.

**Kapsam dışında kalanlar:** Boş Vardiya hikâye verisi, koridor, görseller, sesler ve final. Bunlara dokunulmadı.

## 1. Değişen dosyalar

| Dosya | Değişiklik |
| --- | --- |
| `scripts/story_manager.gd` | `resolve()` artık bir satır listesini de çözüyor (`_resolve_lines`, `_body`). Yeni: `hub_options()`, `choose_option()`, `HUB_MAX = 3`. `current()` hub için `options` döndürüyor. `advance()` açık seçenekli bir hub'ı geçmiyor. |
| `scripts/story_scene.gd` | Hub görünümü: en fazla üç düğme, kart düğmelerinin satırında, aynı stilde (`_make_hub_box`, `_show_hub`, `_hide_hub`, `_choose_hub`). Açık seçenekli bir hub'da kaydırma ve dokunma bir şey yapmıyor. Kart düğmeleri ve kart davranışı değişmedi. |
| `tools/story_logic.py` | Python ikizi: satır listesi (`resolve_lines`) ve `hub_options`. Oyunla aynı kurallar. |
| `tools/validate_story.py` | Hub: hedef denetimi, en fazla 3 seçenek kuralı, bütün açık seçeneklerin yürütülmesi. **0.4'ten kalan bir hata düzeltildi:** koşulu tutmayan bir final satırında araç çöküyordu; oyun gibi artık o satırı atlıyor. Eski üç hikâyede böyle satır olmadığı için çıktı değişmedi (bkz. §3). |
| `tools/fixtures/engine_test.json` | **Yeni.** Yalnızca test için bir deneme hikâyesi; `doors.json`'da yok, oyunda görünmez. |
| `tools/test_engine_ext.gd` | **Yeni.** Godot'da 32 kontrol. |
| `tools/test_engine_ext.py` | **Yeni.** Python'da 17 kontrol; Godot testindeki metinlerin aynısı. |

**Hiç dokunulmayanlar:**
- Eski hayatların verisi: `data/stories/*.json`, `world.json`, `doors.json`.
- `test_logic.gd`, `narrative_check.py`.
- Koridor, kapılar, ses, görsel ve kayıt sistemi.

## 2. Mimari kararlar

1. **Veri biçimi genişletildi, değiştirilmedi.** `text`, bir dize yerine bir satır listesi de olabilir. Her satır, final satırlarının ve ara sahne anlarının kullandığı `resolve()` ile çözülür. Koşulu tutmayan satır gösterilmez; kalanlar satır sonuyla birleşir. Varyantların metni de liste olabilir. Düz dize yolu kod olarak da aynı kaldı.
2. **Hub ayrı bir düğüm tipi.**
   - `{"type": "hub", "text", "options": [{"label", "if", "set", "next"}], "next"}`.
   - Koşulu tutmayan seçenek gösterilmez.
   - Hiç seçenek kalmadığında hub, `next` ile bir metin gibi geçilir. Final'e geçiş böyle olacak.
   - Seçim, geçmişe `"hub:<sıra>"` olarak yazılıyor; kayıttan devam ederken bozulmuyor.
3. **Hub düğmeleri yan yana.** İlk denemede düğmeler alt alta diziliyordu ve kartın resminin alt kısmını kapattı (görüntüyle doğrulandı). Kart düğmelerinin satırına, aynı yüksekliğe (110 px) ve aynı stile alındı. Bunun bir sonucu var: **hub etiketleri kısa olmalı** (bkz. §5).
4. **Testler ayrı dosyada.** Eski test dosyalarına tek satır eklenmedi. Regresyon böylece eski testlerin değişmemiş hâliyle kanıtlanıyor.

## 3. Test sonuçları

**Regresyon yöntemi:**
- Değişiklikten **önce**, 0.4 kodu üzerinde bütün paket çalıştırılıp çıktılar kaydedildi.
- Değişiklikten **sonra** aynı paket yeniden çalıştırıldı ve çıktılar dosya dosya karşılaştırıldı.

| Test | Önce (0.4) | Sonra | Karşılaştırma |
| --- | --- | --- | --- |
| `validate_story.py`, 3 hikâye, ayrıntılı çıktı | hatasız | hatasız | **Birebir aynı** |
| `narrative_check.py --games 30000` | 142/142, 0 sızıntı | 142/142, 0 sızıntı | **Birebir aynı** (dosya yolu satırı hariç) |
| `CAUSAL_MAP.md` (narrative_check'in ürettiği) | — | — | **Birebir aynı** |
| `test_logic.gd` | 50.049 kontrol, 0 hata | 50.049 kontrol, 0 hata | **Birebir aynı** (rastgele oynanışlar sabit tohumla) |
| `test_engine_ext.gd` (yeni) | — | 32 kontrol, 0 hata | |
| `test_engine_ext.py` (yeni) | — | 17 kontrol, 0 hata | |
| `validate_story.py` deneme hikâyesi | — | 24 oynanış (2 başlangıç × 6 kapı sırası × 2 A seçimi), hatasız | |

**Yeni testlerin sınadıkları:**
- Eski `resolve()` biçimleri aynı sonucu veriyor.
- Satır koşulları, satır varyantları, boş satırın atlanması, liste hâlinde bütün metin varyantı.
- Hub:
  - Üç kapı açık; dokunma ve kaydırma işlemiyor.
  - Bilinmeyen ya da kapanmış seçenek yok sayılıyor.
  - Seçim bayrak yazıyor ve geçmişe giriyor.
  - Kapı bitince listeden düşüyor; dönüşte kısa metin gösteriliyor.
  - **Bir kapının ortasında kaydedip yeniden yüklemek** çalışıyor.
  - Kapılar bitince hub metin gibi geçiliyor.
  - Final satırlarında koşul ve liste çalışıyor.

**Ekranda ve dokunuşla doğrulama (Xvfb, 720×1280, gerçek `story_scene`):**
- Satır koşullu kart metni doğru görünüyor.
- Üç kapılı ve iki kapılı hub, kartı kapatmadan görünüyor.
- Gerçek bir fare tıklaması: karta dokunmak hiçbir şey yapmıyor; "B" düğmesi B kapısına götürüyor.

## 4. Ortam
- Godot 4.7 ortamda yoktu; yalnızca dışa aktarma şablonları vardı. Aynı sürüm resmi GitHub sürümünden indirildi ve aşama sonunda silindi.
- 0.4 yedekleri yerinde: uzakta `9e2fc89`; yerelde `v0.4.0-yedek` etiketi ve arşiv.

## 5. Kalan riskler ve Aşama 2'ye notlar

| # | Konu | Not |
| --- | --- | --- |
| R1 | **Sayfa kapasitesi henüz ölçülmedi.** Planda Aşama 1'e yazılmıştı. | Ölçüm gerçek metinle anlamlı olduğu için Aşama 2'nin başına bıraktım. Senin "hikâye verisini entegre etme" talimatına da uygun. Aşama 2'nin ilk işi bu olacak. |
| R2 | **Hub etiketleri kısa olmalı** (bir düğme ~210 px). | 06'daki K5 kapıları "A · FREN: Mert frene basar. Zamanında." gibi uzun. Önerim: düğmelerde FREN, EKRAN, EV; açıklama cümleleri hub'ın metninde, satır satır ve kelimesi kelimesine. Metin değişmiyor, yalnızca yerleşim. **Onayına sunuyorum.** |
| R3 | **"Yankı" etkisi.** Koşullu bir satır gösterildiğinde ekran, "önceki bir seçim geri döndü" sesini ve rengini veriyor. Eski hayatlarda da kural bu. | Boş Vardiya'da koşullu satır çok olduğu için bu ses sık çalabilir. Aşama 2'de sayılıp raporlanacak. Gerekirse yalnızca motorda bir ayar olarak (eski hayatlara dokunmadan) ele alınabilir. |
| R4 | Hub'da klavye kısayolu yok. | Kartlarda ←/→ var. Hub düğmelerine Tab ile odaklanılıyor. Masaüstünde küçük bir eksik; dokunmatikte etkisi yok. |
| R5 | `tools/__pycache__/story_logic.cpython-313.pyc` depoda izleniyor (0.4'ten kalma). | Her araç çalıştırıldığında değişiyor. Bu aşamada commit'e katılmadı. Önerim: bir sonraki aşamada `.gitignore`'a eklemek. |
