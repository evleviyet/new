# BOŞ VARDİYA — Üretim Planı (onay sonrası)

Bu belge yalnızca bir plan. Hiçbir şey indirilmedi, oyun dosyalarına dokunulmadı.
Kural: **"Önce var mı kontrol et. Varsa kullan, yoksa indir."** Bu yüzden aşağıdaki her ihtiyaç önce projede arandı.

## 1. İhtiyaçlar ve mevcut karşılıkları

### Ara sahne görselleri
Mevcut 33 ara sahne çizimi `scripts/peek_scene.gd` içinde, kodla çiziliyor. Mevcut sanat yönetimi bu.

| Sahne | İhtiyaç | Projede var mı? | Karar |
| --- | --- | --- | --- |
| P1, P9, B3 | Oda, masa, laptop | `home_inside`, `phone_table` | Kullan |
| P4, K4 | Islak yol, kavşak, sarı ışık | `red_light`, `empty_street` | Kullan; ışık rengi parametreyle sarı |
| A14, A16-N | Çekmece | `drawer` | Kullan |
| C2, F3 | Pencere ve karşı apartman | `window_street` | Kullan |
| C11 | Bavul | `suitcase` | Kullan |
| P5–P8, B8–B12, C5–C7, F4 | **Otel lobisi:** masa, koltuk, döner kapı | Yok | Yeni çizim, mevcut paletle ve aynı kodla |
| P8, A6, A16-T, B13 | **Durak** ve 74 | Yok (`empty_street` yakın) | Yeni çizim ya da `empty_street` varyantı |
| B1, C1 | Kaldırım ve far / hastane | Yok | Yeni çizim (2 adet) |
| A12–A13, B11, C13 | **Kitap:** "Ayıcık ile Gece Treni" | Yok (`letter` yakın) | Yeni çizim |
| C11a | Otogar peronu ve otobüs içi | `car_window` yakın | `car_window` varyantı |

**Sonuç:** 9 sahne mevcut çizimle karşılanıyor. 5–6 yeni çizim gerekiyor.

Yeni çizimler dışarıdan indirilmeyecek, mevcut `peek_scene.gd` diliyle çizilecek. Gerekçe: dışarıdan alınan piksel art, kodla çizilen mevcut sahnelerle aynı dili konuşmaz ve sanat yönetimini bozar.

### Ses efektleri

| İhtiyaç | Projede var mı? | Karar |
| --- | --- | --- |
| Yağmur, korna, trafik | `rain`, `horn`, `door_traffic` | Kullan |
| Döner kapı, adımlar, kâğıt, kalem | `door_open`, `steps`, `paper`, `pen` | Kullan |
| Lobi uğultusu (floresan) | `door_fluorescent`, `room` | Kullan |
| Telefon titreşimi | `tap` yakın | Önce `tap` ile dene |
| **Klavye** (B, P9) | Yok | CC0 kaynak ara |
| **Uzak siren** (B1) | Yok | CC0 kaynak ara |
| **Çaydanlık** (A4, C8, F3) | Yok | CC0 kaynak ara; bulunamazsa çıkar |
| Koltuk değneği | Yok | Gerekli değil; `steps` yeterli |

**Sonuç:** 3 ses eksik. Kaynak, projenin zaten kullandığı ve `CREDITS` dosyasında kayıtlı olan CC0 kaynaklar (OpenGameArt ve benzerleri). İndirmeden önce lisans kontrol edilecek.

### Müzik
Mevcut `music_life`, `music_corridor` ve `music_ending` yeterli. Yeni müzik yok. Zaten "müziği değiştirme" kuralı var.

## 2. Teknik adımlar

1. **Veri:** 06_SCENES.md'yi mevcut düğüm tiplerine çevir. Üç hikâye JSON'u ve bir final yazılacak; yeni düğüm tipi yok.
2. **Dünya gerçekleri:** Prolog bayraklarını ve F4'ün `<life>:<flag>` okumalarını `data/world.json`'a ekle.
3. **Doğrulama:** `tools/narrative_check.py`'yi yeni hikâyeyle çalıştır: ölü bayrak, okunmayan bayrak ve sızıntı sıfır olmalı. 07'deki elle yapılan denetimi mekanik olarak tekrarla.
4. **Görsel ve ses:** Bölüm 1'deki 5–6 çizim ve 3 ses.
5. **Test:** Mevcut test betiği, eski kayıt uyumluluğu ve her yolun simülasyonu. Telefon ekranında `_fit_text` kontrolü.
6. **Sürüm:** Android, Web, Linux ve Windows dışa aktarımı. Godot projede yoksa indirilecek, iş bitince silinecek; önce mevcut kopya aranacak.

## 3. Onay bekleyen kararlar

| Karar | Seçenekler |
| --- | --- |
| Metin | Olduğu gibi / değişiklikle |
| Koridor | Tek kapı ("Boş Vardiya") / üç kapı (Fren, Ekran, Ev) |
| Yeni ses | 3 CC0 ses eklensin / mevcut seslerle idare edilsin |
