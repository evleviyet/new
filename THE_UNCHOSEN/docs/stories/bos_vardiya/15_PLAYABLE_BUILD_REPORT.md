# Boş Vardiya — Oynanabilir Sürüm 0.5.0 · Test Raporu

Hikâye metni Rev 02.2 ile birebir aynı (`tools/bv_check.py`: sadakat, sıra, bayraklar). Hiçbir cümle, sahne sırası, seçenek veya final değiştirilmedi.

## Teslim edilenler
- Android APK `export/the_unchosen_0.5.0.apk`: imzalı, apksigner doğrulamasından geçti, versionCode 5, sürüm 0.5.0.
- Web: `export/the_unchosen_web.zip`.
- Windows: `export/the_unchosen_windows.zip`.
- Linux: `export/linux/the_unchosen.x86_64`.

## Bu aşamada yapılanlar
- Yeni sahne görselleri mevcut piksel dili, palet, ışık ve dither ile çizildi:
  - lobi (Selim'li, boş, laptoplu), kavşak, kavşak ve araba, durak (tek, iki kişi), daire (ışıklı, karanlık), telefon (KAAN, ANNEM), çağrı merkezi, hastane, mutfak, 214, kitap (kapalı, açık), otobüs, sokak, Selim'in odası.
- Kapı aralığı artık otel lobisini gösteriyor.
- Yaşanmış Boş Vardiya kapısının önünde bir anahtar duruyor (diğer kapılardaki eşya mantığıyla).
- Yeni sesler: anahtar, siren, çaydanlık, lobi ambiyansı. Mevcut sesler ilgili ekranlara bağlandı.
- Uzun seçenekler: yazı küçültülmedi; düğme yazının tamamı sığacak kadar uzuyor, ekran dışına taşmıyor.
- İtalik metin, ara sahnelerde saat ve yer satırı.
- Yankı yalnızca olumlu bir koşulda çalıyor; kapı seçim ekranında kapalı.

## Testler (hepsi geçti)

| Test | Sonuç |
|---|---|
| `test_logic.gd`: 0.4 mantığı, kayıt ve yükleme, koridor | 50.054 kontrol, 0 hata. Çıktı 0.4 ile aynı; fark yalnızca yeni kapı için eklenen 5 kontrol. |
| `validate_story.py`: 200 TL, Son Mektup, Yanlış Kapı | 0.4 çıktısıyla bayt bayt aynı |
| `narrative_check.py`: hayatlar arası nedensellik | 0.4 çıktısı ve haritası aynı |
| `test_bos_vardiya.gd`: 6 kapı sırası × 20 oyun | 3.495 kontrol, 0 hata |
| `test_engine_ext.gd` / `.py` | 32 + 17 kontrol, 0 hata |
| `bv_check.py`: belgeye sadakat (1.800 oyun) | OK, 1 bilinen açık (C13b) |
| `bv_fit_check.gd`: her ekranın her olası hâli gerçek arayüzde | 0 taşma |

`test_bos_vardiya.gd` şunları doğruladı:
- Prolog bir kez görünüyor.
- Kapı seçiminde 3, 2, 1, sonra 0 kapı kalıyor.
- Yaşanmış kapı tekrar seçilemiyor.
- Son Perşembe yalnızca üç kapıdan sonra açılıyor.
- EKRAN'ın ortasında kaydedip devam etmek çalışıyor.
- Boş Vardiya, Son Tren sayımını etkilemiyor.

Gerçek oyunda ekran görüntüsüyle oynanış:
- Koridordan kapıya gidip aralayarak içeri girildi.
- Hayat iki farklı kapı sırasıyla oynandı (EKRAN, EV, FREN ve EV, FREN, EKRAN; rastgele kart seçimleriyle).
- Web sürümü başsız Chromium'da açıldı:
  - Menü, koridor, Boş Vardiya kapısı, aralık, basılı tutarak giriş ve prolog ekranları çalıştı.
  - Konsolda hata yok.

## Açık konular (gizlenmedi)
1. **C13b:** Senin kararınla açık bırakıldı. C13b'nin bir satırı (C13b~2, t.2) belgedeki sıra yüzünden hiçbir oyunda görünmüyor. Metne ve sıraya dokunulmadı.
2. **APK gerçek cihazda denenmedi.** İmzası ve içeriği doğrulandı, ama telefonda çalıştırılmadı.
3. **Web oturumu kısmi denendi.** Web sürümü yalnızca prologun başına kadar tarayıcıda oynandı. Hayatın tamamı masaüstü motorunda oynandı.
4. **Koridor hafızası:** Yaşanmış hayatların uzaktan gelen sesleri Boş Vardiya için eklenmedi. Eklemek 0.4 koridorunun davranışını değiştirirdi.
5. **B10:** Kapı sesi çalmıyor, çünkü ses o ekranın ikinci sayfasına düşüyor. Ses yalnızca ilk sayfada çalıyor. Küçük bir sorun.
6. **Süre:** Bir oyun 155–174 ekran sürüyor; uzunluk kararı sende.
7. **Anahtar:** Yaşanmış kapının anahtarı, kapıya yakın bakışta "Geri dön" düğmesinin arkasında kısmen kalıyor; koridordan bakınca görünüyor. Diğer kapıların eşyalarıyla aynı yerde çiziliyor.
