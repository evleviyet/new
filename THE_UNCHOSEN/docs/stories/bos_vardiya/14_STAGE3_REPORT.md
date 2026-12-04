# BOŞ VARDİYA — Aşama 3 Raporu: Koridordaki Kapı

**Kapsam:** Koridorda tek bir Boş Vardiya kapısı ve kapıdan girilen hayatın akışı: Prolog → Kırılma → kavşak (FREN, EKRAN, EV istenen sırayla) → Son Perşembe → koridor.

**Bu aşamada yapılmayanlar:**
- Yeni görsel ya da ses üretilmedi.
- Final yeniden yazılmadı; hikâye revizyonu yapılmadı.
- C13b'ye dokunulmadı.

## 1. Değişen dosyalar

| Dosya | Değişiklik |
| --- | --- |
| `data/doors.json` | Yeni kapı `bos_vardiya`, Son Tren'den **önce** eklendi; Son Tren dizinin son kapısı olarak kalıyor (koridor finali bunu varsayıyor). Diğer beş kapının verisi bayt bayt aynı (fark: +24 satır, −0). |
| `scripts/door_manager.gd` | Kapıya `finale` alanı (yoksa `true`): bu hayat Son Tren'e sayılıyor mu? 3 satır. |
| `scripts/game_manager.gd` | `all_lives_completed()` ve `any_story_completed()` yalnızca `finale` kapılarını sayıyor. 0.4'ün beş kapısında bu alan yok, yani `true`: davranışları aynı. |
| `tools/test_logic.gd` | **İki kontrol güncellendi** (bkz. §3.2). |
| `tools/test_bos_vardiya.gd` | **Yeni.** 3.495 kontrol. |
| `tools/bv_check.py` | C13b artık "bilinen açık konu" olarak her çalıştırmada yazdırılıyor; başka her hata yine başarısızlık. |

Motor (`story_manager.gd`), hikâye ekranı, koridor sahnesi ve kodu (`corridor.gd`), kapı çizimi ve ses değişmedi.

## 2. Kararlar

| # | Konu | Karar |
| --- | --- | --- |
| 1 | **Son Tren** | "Eski final davranışını bozma" kararına göre Boş Vardiya Son Tren'e **sayılmıyor**. Kapıda `"finale": false`. Son Tren 0.4'teki gibi üç hayattan sonra açılıyor; "Arkanda üç kapı kapandı" metni doğru kalıyor. Boş Vardiya oynanmadan da final açılıyor. |
| 2 | **Diğer kapıların "sonrası"** | 0.4'te herhangi bir hayat bitince kapılar "sonrası" metnine ve görüntüsüne geçiyor. Örneğin Son Tren'in "mendil paketleri", 200 TL'den bir iz. Boş Vardiya bağımsız bir hayat olduğu için bunu tetiklememeli; yoksa yaşanmamış bir hayatın izi koridora sızardı. `any_story_completed()` artık yalnızca 0.4'ün hayatlarına bakıyor. Ekran görüntüsüyle doğrulandı. |
| 3 | **Kapının yeri** | Sol duvar, z = 5,95: Yanlış Kapı'dan sonra, Bekleme Salonu'nun hemen karşısında. Kapılar arasında 0,25 m, son duvardan önce 1 m boşluk var. |
| 4 | **Kapının metinleri** | Yeni metin yazmadım; 06'dan iki satır kelimesi kelimesine: ses "Lobi boş. Buzdolabı uğulduyor." (P9), aralıktan görünen "Otogarın ışıkları, bir kavşak, bir trafik lambası." (P4). "Sonrası" metni yok. |
| 5 | **Geçici görüntüler** | Aralıktan görünen resim `red_light`, yani 200 TL'nin kavşağı; P4 satırıyla uyumlu. Işık deseni `fluorescent`, rengi sıcak sarı. Kapı önü eşyası (214'ün anahtarı) yeni çizim gerektirdiği için eklenmedi. Üçü de Aşama 4'te. |
| 6 | **Koridordaki iz** | Koridorun "yaşanmış hayatlar uzaktan duyulur" katmanı (`MEMORY`) yalnızca 0.4'ün üç hayatını içeriyor. Boş Vardiya'nın sesi Aşama 4'te. |

## 3. Testler

### 3.1 İstenen doğrulamalar (`test_bos_vardiya.gd`, 3.495 kontrol, 0 hata)

| İstenen | Nasıl sınandı | Sonuç |
| --- | --- | --- |
| Kapı yalnızca bir kez görünüyor | Kapı listesinde `bos_vardiya` bir kez. Koridorda tek kapı olarak çiziliyor (ekran görüntüsü). | ✓ |
| Prolog ve Kırılma bir kez oynanıyor | 120 tam oyunda P0, P1, P9, K0, K4 ve K5'in ilk sayfası her oyunda **tam 1 kez**. | ✓ |
| Üç hayat altı sırada da tamamlanıyor | 6 sıra × 20 oyun = 120 tam oyun, rastgele kart seçimleriyle. Hepsi Son Perşembe'ye ve son ekrana ulaştı. Kapılar seçilen sırada yaşandı. | ✓ |
| Tamamlanan kapılar tekrar seçilemiyor | Kavşak her oyunda sırayla 3, 2, 1, 0 kapı sundu. Yaşanmış kapı listede yok. Zorla seçilmeye çalışıldığında (`choose_option`) hiçbir şey olmuyor. | ✓ |
| Üç hayat bitmeden Son Perşembe açılmıyor | F0'a her girişte `a_done`, `b_done` ve `c_done`'un üçü de doğru. Kavşak Son Perşembe'ye ancak hiç kapı kalmayınca geçiyor. | ✓ |
| Hayat bitince kapı bir daha açılmıyor | Hayat tamamlandı olarak işaretleniyor. Koridorda "Bu kapının ardındaki hayatı yaşadın. Kapı artık açılmıyor." (ekran görüntüsü). | ✓ |
| Kapının ortasında kaydet ve devam et | EKRAN'ın ortasında kaydedip yeniden yükleme: aynı ekrandan devam ediyor. Kavşağa dönüşte EKRAN yaşanmış sayılıyor. | ✓ |
| 0.4'ün finali etkilenmiyor | Yalnızca Boş Vardiya bitince: Son Tren açılmıyor, diğer kapılar "sonrası"na geçmiyor. 0.4'ün üç hayatı bitince Son Tren açılıyor (Boş Vardiya oynansa da oynanmasa da). | ✓ |

### 3.2 0.4 regresyonu
| Test | Sonuç |
| --- | --- |
| `validate_story.py` (eski 3 hikâye) | **Birebir aynı** |
| `narrative_check.py --games 30000` (142/142, 0 sızıntı) ve `CAUSAL_MAP.md` | **Birebir aynı** |
| `test_logic.gd` | Çıktının tek farkı son satır: 50.049 → **50.054 kontrol, 0 hata** |
| `test_engine_ext` (.gd / .py) | 32 / 17, geçti |
| `bv_check.py` | Geçti (1 bilinen açık konu: C13b) |

**`test_logic.gd`'de neden ve nasıl değişiklik yapıldı?**

Eski paket değiştirilmeden çalıştırıldığında 50.052 kontrolden yalnızca 2'si kırıldı. İkisi de kapı **sayısını** sabit olarak denetliyordu:

```diff
-	check(doors.size() == 5, "five doors")
+	check(doors.size() == 6, "six doors (the five of 0.4 and Boş Vardiya)")
-	check(enterable == 3, "three lives can be entered")
+	check(enterable == 4, "four lives can be entered")
+	check(corridor_lives == ["200_tl", "son_mektup", "yanlis_kapi"], "the corridor's ending still counts the three lives of 0.4")
+	check(String(doors[doors.size() - 1]["id"]) == "son_tren", "Son Tren is still the last door (the finale opens it)")
```

- Sayılar yeni kapıya göre güncellendi.
- İki yeni kontrol, değişikliğin 0.4'ü korduğunu ayrıca denetliyor: Son Tren hâlâ yalnızca üç eski hayatı sayıyor ve hâlâ son kapı.
- Başka hiçbir eski kontrole dokunulmadı.
- 5 kontrolün farkı: yeni kapı, kapı döngüsündeki 3 kontrolden geçiyor (hikâye dosyası, kapı metinleri, kapı sesi); artı 2 yeni kontrol.

### 3.3 Ekran turu (Xvfb, 720×1280, gerçek koridor)
1. Koridor: altı kapı.
2. Kapının önü.
3. Aralık.
4. İçeri giriş: PROLOG.
5. Son Perşembe'nin son ekranı.
6. Dönüş: "Arkanda bir kapı kapandı."
7. Yaşanmış kapı.
8. Son Tren'in 0.4'teki "önceki" metni.

Görüntüler ekte.

## 4. Aşama 4'e alınan, onaylanmış kararlar
Bunlar görsel ve ses işi olduğu için Aşama 3'te uygulanmadı:

1. **Uzun seçenekler:** Yazı küçülmeden düğme yüksekliği artacak (A2, A11, A14).
2. **İtalik:** 06'daki `*italik*` vurgular, mevcut görsel dille desteklenecek.
3. **Ara sahnelerde saat ve yer:** P4, K4, B1 ve C1 için sade bir alan eklenecek.
4. **Yankı:** Yalnızca olumlu bir seçim koşulu gerçekleştiğinde çalacak, kapı seçiminde çalmayacak. 0.4'ün hayatları değişmeyecek.
5. **Çağrı merkezi görseli:** "Oğlum" yazısı düzeltilecek.
6. **Boş Vardiya'nın kendi görselleri ve sesleri:** Lobi, durak, hastane, mutfak; kapının aralık görüntüsü, anahtar eşyası ve koridordaki uzak sesi.

## 5. Açık konu
**C13b:** ⟨d_c_named⟩ satırı görünmüyor (06'da C13, C15'ten önce geliyor). Karar gereği dokunulmadı. `bv_check.py` her çalıştırmada bunu bildiriyor.
