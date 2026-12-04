# 16 · Ana Doküman Uyum Raporu

*Konu: "THE UNCHOSEN / YAŞAM AĞACI — ANA TASARIM VE MİMARİ DOKÜMANI", Sürüm 0.1. Kopyası: [ANA_DOKUMAN_0.1_KULLANICI.txt](ANA_DOKUMAN_0.1_KULLANICI.txt), yapıştırıldığı gibi; tablolar düz satır olarak geldi.*

*Ana dokümanın §21.3 maddesi uygulandı. Kod, JSON, oyun verisi, sahne metni, görsel ve ses değiştirilmedi. Yalnızca salt okunur doğrulayıcılar çalıştırıldı. Çıktıları geçici klasöre yazıldı.*

İşaretler: **[KAYNAK]** kod, veri ya da onaylı belge; **[ÖLÇÜM]** bu rapor için yapılan ölçüm; **[YORUM]**; **[ÖNERİ]** onay bekler.

---

## 0. Özet

**Ana doküman, 1–15. belgelerin onaylı çizgisini doğru topluyor.** Bölümlerin çoğu kaynakla uyumlu:
- değişmez ilkeler;
- altı test ve hüküm kuralı;
- dört hayat;
- hatırlanan ekranın kuralları;
- kapalı an modu;
- veri kapsamı;
- oturum yığını;
- koruma politikası.

**Uygulamaya geçmeden önce düzeltilmesi gereken 9 çelişki buldum.** Önem sırasıyla:

1. **Yaşanışın sınırı motorda yok.** Bugün tek bir BV oynanışı şunları içerir:
   - Prolog bir kez oynanır;
   - Kavşak'tan üç kol art arda geçilir;
   - sonra Son Perşembe gelir.

   Ana doküman ise bir yaşanışı tek bir hayat sayıyor. Bu fark mimarinin en büyük değişikliği (§3, Ç-1).
2. **Kök dallanmanın metni yok, ana dokümanın faz listesinde metin aşaması da yok.** Şu metinlerin hiçbiri yazılmadı:
   - Ç2 kartı;
   - K3a ve K4 satırları;
   - Ç3 kartı;
   - Liste kartı.

   7. belgenin "Faz 1 · Metin önerileri" aşaması ana dokümanda kaybolmuş (Ç-2).
3. **Son Tren'in anlamı ters yazılmış** (§1.2, §10.3, §14.4). Son Tren oynanabilir bir hikâye değildir; 0.4 koridorunun sonudur. Sayıma girmeyen Son Tren değil, Boş Vardiya'dır (Ç-3).
4. **Kapı koşulları "mevcut 0.4 koşulları" diye geçiyor.** Oysa bunlar onay bekleyen önerilerdir (K-16, K-17). 0.4'te üç kapı baştan açıktır (Ç-4).
5. **İki A hayatının finaldeki yeri belirsiz.** §14.1 ile §18 / Faz 5 çelişiyor; triptikte tek bir A paneli var (Ç-5).
6. **0.4 hikâyelerinin birbirini okuması tanımsız.** 28 hayatlar arası okuma var. Yaşanış kapsamına girince hangi kaydı okuyacakları belli değil (Ç-6).
7. **"Buradan yeniden yaşa" ile "önceki seçimler otomatik taşınmaz" kuralı arasında bir boşluk var** (Ç-7).
8. **"Yeniden başla" düğmesi bugün bütün kaydı siliyor,** ve kayıt yazımı atomik değil. Bu durum §2.4 ile §11.5'e aykırı ve bugünkü 0.5.0'da da bir risk (Ç-8).
9. **Ana doküman, onay bekleyen 13 kararı verilmiş sayıyor** (§4, Ç-9).

**İyi haberler [ÖLÇÜM]:**
- Son Perşembe (F düğümleri) yalnızca kol bayraklarını okuyor; 17 bayrağın 17'si kol önekli. Bu yüzden final, üç ayrı yaşanışın anılarından çakışmasız kurulabilir.
- A, B ve C birbirinin bayrağını hiç okumuyor. Yaşanış kapsamına geçiş içerikte metin değişikliği gerektirmiyor.
- Eski (sürüm 1) kayıtlardaki tamamlanmış BV'nin karar günlüğü bayraklardan **%100** yeniden kurulabiliyor (2.752 yolun hepsi).

**Senden istediğim:**
- §11'deki kararlar (K-44 … K-50);
- §4'teki örtük kararların açıkça onaylanması.

Onaydan sonra ana dokümanın 0.2 sürümünü düzeltmelerle hazırlarım (K-44).

---

## 1. Yöntem

| Karşılaştırılan | Nasıl |
| --- | --- |
| Kod | `save_manager.gd`, `game_manager.gd`, `story_manager.gd`, `door_manager.gd`, `corridor.gd`, `story_scene.gd`, `data/doors.json`: satır satır okundu |
| Hikâye verisi | `bos_vardiya.json` (215 düğüm, 26 kart), üç 0.4 hikâyesi: betikle tarandı |
| Belgeler | 1–15. belgeler, 7. belgedeki V-1 … V-36 ve K listesi |
| Ölçümler | Gövde uzunluğu; kolların birbirini okuması; finalin okuduğu bayraklar; günlüğün bayraklardan kurulabilirliği (Revizyon 6'nın 2.752 yolu) |

**Bugünkü testler [ÖLÇÜM].** Salt okunur Python doğrulayıcıları çalıştırıldı; hepsi geçti:

| Araç | Sonuç |
| --- | --- |
| `validate_story.py` (dört hikâye) | 200 TL: 944 oynanış, 31 son. BV: 3.000 oynanış, oynanış başına 155–174 ekran, 24–28 karar. Son Mektup: 700 oynanış. Yanlış Kapı: 80 oynanış. |
| `bv_check.py` | Tamam. Kayıtlı tek açık: C13b~2 (bilinen, K-41). |
| `narrative_check.py` | 30.000 oyun; 142/142 koşullu metin gösterildi; sızıntı 0; 28 hayatlar arası okuma |
| `test_engine_ext.py` | 17 denetim, 0 hata |

- Godot bu kapta kurulu değil. Godot testleri (`test_bos_vardiya.gd`, `test_logic.gd`, `test_engine_ext.gd`, turlar) Faz 0'da çalıştırılmalı (§8).
- Android cihaz testi buluttan yapılamaz. APK üretilebilir; cihazda deneme senin cihazında olur.

---

## 2. Bölüm bölüm doğrulama

| § | Konu | Durum | Not |
| --- | --- | --- | --- |
| 0 | Amaç, başarı ölçütü | ✔ | 2.752 / 4.160 / 38 sayıları [KAYNAK 11. ve 12. belge] |
| 1.1–1.3 | İki katman | ✔ / **düzelt** | §1.2'deki listede Son Tren "oynanabilir hikâye" sayılmış (Ç-3) |
| 1.4 | Altı keşif aşaması | ✔ / **düzelt** | Adlar ve sıra 5. belge §6 ile aynı. "Ayna" yanlış tanımlanmış. Ayna, Mert'in iç koridorunda otel kapısıdır: Deniz ve Sadık ya da anahtar deliği. Oyuncunun Boş Vardiya kapısının aynasıdır. Ana dokümandaki tanım Tanıma'nın tanımı. |
| 2 | Değişmez ilkeler | ✔ | V-1, V-3, V-23, V-36 ile uyumlu |
| 3 | Tanımlar | ✔ / eksik | Altı test ve hüküm kuralı doğru (V-28, V-32). Eksikler: K-31'in son eksenleri (yıllar, ilişkiler, kimlik; V-26) ile 14. belgedeki "farklı başlangıç" ve "farklı ilişki" alt türleri. |
| 4.1 | A·TAKSİ | **düzelt** | "Otelin arkasındaki arabaya çarpmaz" yanlış. Doğrusu: Selim arabayı kullanmaz; ARABA'daki direk kazası bu hayatta yaşanmaz [KAYNAK 13. belge §0, §1.1]. |
| 4.2 | A·ARABA | **düzelt** | "Baba ile kız yüz yüze gelmeyebilir" değil: **hiç yüz yüze gelmezler**; bağ, kitabın yazısı ve bir telefondur (A19-Ba) [KAYNAK 13. belge §1.2]. |
| 4.3–4.4 | B, C | ✔ | |
| 4.5 | Dışarıda kalanlar | **karar bekliyor** | "B13 ve C13 büyütülmeyecek": B13 onaylı (V-34); C13 K-40, onay bekliyor |
| 5 | Kök dallanma | ✔ mantık / **eksik** uygulama | Dört durum tablosu K-01 ile birebir aynı [KAYNAK 3. belge §3]. Ama K-10 ve K-02 onay bekliyor; metinler yok (Ç-2). |
| 6.1 | Derya · A | ✔ / küçük düzeltme | A9, A11, A18 kaynakla aynı. A18'deki üç sonuç ("yapılandırma", "annesine söyledi", "çeviri ilerledi") birbirinden bağımsız değildir; üçü de tek bayrağa (`d_a_told`) bağlı [KAYNAK A18~2]. |
| 6.2 | Derya · B · Liste | **düzelt** | Liste, Derya'nın **işte** doğruyu söylemesi. Annesi yine bilmez; B18'de "Hangi otel?" [KAYNAK 10. belge §3.2]. "Annesinden sakladığı bir sırrın bulunması" ifadesi, annesinin öğrendiği gibi okunabilir. Bordro, avans ve borcun kapanması öneridir; henüz metin yok. K-26 (a)'nın şartı eksik: Liste'nin sonucu B18'de ve F4'te okunur. |
| 6.3–6.4 | Derya · C; kural | ✔ | V-19 ve V-20 ile aynı |
| 7.1–7.2 | Ağacın görünümü | ✔ / karar bekliyor | "C13 bir karar noktasıdır" ifadesi K-40'a bağlı |
| 7.3 | Durumlar | eksik | 2. belge §8'deki iki durum yok: "Bekleyen oyun anı" ile kapı işaretinin dört hali (ses, yazılmamış, yapılmış, yaşanmış) |
| 7.4, 8.2 | Karara dönme | **boşluk** | Ç-7 |
| 8.4 | Hatırlanan ekran | ✔ / karar bekliyor | K-43'ün (a) seçeneği ile ek ilke (V-33) aynı. Yeni bir kural eklenmiş: "Oyuncu okumadan dokunuyorsa hızlandırma azaltılır." Bu kural iyi. |
| 9 | Ortak bölüm | ✔ | V-33. §3.9'daki "atlanmaz" kuralı Ç-7'deki kuralla birlikte okunmalı. |
| 10.1 | Açılış | ✔ | V-10 (K-21). Bugünkü kodda beş kapı sırayla yanıyor [KAYNAK `corridor.gd` `_start_menu`]. Bu değişiklik onaylı. |
| 10.2–10.3 | İç kapılar | **düzelt** | Ç-3 ve Ç-4 |
| 10.4–10.5 | İlk ve sonraki oyun anları | ✔ | V-14 (K-24 c). Oyuncunun çiçekleri (K-20) belirtilmemiş. |
| 10.6–10.7 | Kapalı an | ✔ | V-15, V-18, V-21. A20'nin ikiye bölünmesi bir JSON değişikliği; Faz 4'te ayrıca onaylanır. |
| 11 | Yaşanış kaydı | ✔ yön / **kesinleşti** | Alan adları §5'te |
| 12 | Oturum yığını | ✔ | Derinlik 2 [KAYNAK 6. belge §3.5]. Motorla uyumu §6'da. |
| 13 | İki koridor | ✔ | Eşya ve MEMORY bugün `door_states.completed`'dan türetiliyor [KAYNAK `door.gd` token, `corridor.gd` MEMORY] |
| 14 | Son Perşembe | **düzelt** | Ç-5. §14.4'te Ç-3. |
| 15.1 | Bugünkü sorunlar | ✔ doğrulandı | Altı tespitin altısı da kodda doğru. Ek bulgular Ç-8'de. |
| 15.2–15.4 | Bileşenler, kapsam | ✔ / eksik | Veri kapsamı tablosuna iki satır eklenmeli: Ç-6 ve finalin bayrak birleşimi (§5.4) |
| 16 | Kayıt sürümü | **düzelt** | "0.4 kayıtları" ifadesi yanlış. Yayındaki sürüm **0.5.0**, kayıt `VERSION 1` [KAYNAK `project.godot`, `save_manager.gd`]. Doğrusu: "sürüm 1 kayıtları (0.3–0.5.0)". |
| 17 | Testler | ✔ / eşleme | §9'da araçlara eşlendi |
| 18 | Fazlar | **çelişki** | Metin aşaması yok; 7. belgenin planıyla eşlenmeli (§8) |
| 19 | Kapsam dışı | ✔ / karar bekliyor | §19.2'deki C13 satırı K-40'a, §19.3 K-41'e bağlı |
| 20–21 | Koruma, yetki | ✔ | Bu rapor bunlara uydu |
| 22 | Kabul ölçütleri | ✔ / düzelt | "A·TAKSİ ve A·ARABA ayrı anılar olabilir" maddesi Ç-5'e bağlı. "Android üzerinde test" için §9'daki nota bakılmalı. |

---

## 3. Çelişkiler (önem sırasıyla)

### Ç-1 · Yaşanışın sınırı: bugün bir oynanış üç kolu kapsıyor [KAYNAK + ÖLÇÜM]

**Bugün** `bos_vardiya.json` şöyle akar:
1. Gövde: P0 → … → K4, 29–32 ekran, 3 kart (P3, P7, K3).
2. `K5~hub` (Kavşak) gelir. FREN, EKRAN ve EV seçenekleri `a_done`, `b_done` ve `c_done` ile kapanır.
3. Kolun sonu yine `K5~hub`'a döner. Örneğin A20a~2 → K5~hub.
4. Üç kol bitince F0 gelir.

- Tek oynanış 155–174 ekran sürer.
- Bayraklar tek bir sözlükte toplanır.
- Hayat `complete_life("bos_vardiya", own_flags)` ile **bir kez** tamamlanır.

**Ana doküman** bir yaşanışı tek bir hayat sayıyor (§3.8, §11, §14.1). Gerekenler:
- Kavşak akıştan çıkar. Kol kök kararlarla (Ç2 × K3, Ç3) seçilir. Bu, K-10'un (a) seçeneği.
- Kolun sonu yaşanışın sonudur.
- F0 bağımsız bir giriş olur. Üç kolun anısı varken ağaçtan ya da koridordan açılır.

**Sonuçları:**
- Son Perşembe'ye ulaşmak için en az üç yaşanış gerekir. Her biri gövdeden başlar; yaklaşık 30 ekranlık gövde tekrar eder.
- Bu yükü iki şey hafifletir:
  - Gövdede hatırlanan ekran (V-33);
  - ağaçtan "Buradan yeniden yaşa" (K3'ten ya da Ç3'ten).
- [ÖLÇÜM] İçerik bu bölünmeye hazır:

  | Kol | Okuduğu bayraklar |
  | --- | --- |
  | A | Kendi bayrakları (`a_book`, `a_taxi`, `d_a_helped`, `d_a_told`) ve gövde (`p_tea`, `p_answered`, `k_texted`) |
  | B | `b_told`, `d_b_named` ve gövde |
  | C | `c_half`, `c_showed`, `d_c_named`, `d_c_opened` ve gövde |

  Hiçbir kol başka bir kolun bayrağını okumuyor.

**Öneri:** K-46.

### Ç-2 · Kök dallanmanın metni yok; metin aşaması fazlardan düşmüş

**Hiçbiri yazılmadı:**
- Ç2 · Söz kartı ve Kaan'ın cevabı;
- K3a'nın iki koşullu satırı;
- K4'teki "Telefon titrer." koşulu;
- Ç3 kartı;
- Liste kartı ile B18 ve F4 satırları;
- B9'daki işi kabul satırı.

7. belgenin planında bunlar **Faz 1 · Metin önerileri** aşamasıdır ve senin onayına bağlıdır (§21.2: "Mevcut hikâyelerin akışını değiştirmek").

Ana dokümanın Faz 1'i ise veri modeli, Faz 2'si arşivdir. Kök kararlar yazılmadan yaşanışlar kola göre ayrılamaz (Ç-1).

**Öneri:** K-45.

### Ç-3 · Son Tren'in anlamı

**[KAYNAK] Son Tren bir hikâye değil:**
- `doors.json`'da `"wall": "end"`, `"enterable": false`.
- Koridorun sonundaki sahnedir: `corridor.gd` `_finale()` ve `_finale_choice(boarded)`.
- `GameManager.all_lives_completed()` ile açılır: girilebilir ve `finale: true` olan üç 0.4 kapısının hepsi tamamlandığında.
- **Boş Vardiya** `"finale": false` taşır; sayıma girmeyen odur.

**Ana dokümandaki hatalar:**

| § | Ne yazıyor | Sorun |
| --- | --- | --- |
| §1.2 | Son Tren, 0.4'ün "gerçek, oynanabilir hikâyeleri" arasında sayılmış | Son Tren oynanabilir bir hikâye değil |
| §10.2 | Bekleme Salonu "ortaya çıkan kapılar" arasında | Bekleme Salonu hiçbir hayatta açılmaz [KAYNAK 5. belge §4.6] |
| §14.4 | "Mevcut 0.4 final sayımına dahil edilmez" | Son Tren 0.4 final sayımının **kendisidir** |

**Doğrusu:**
- Son Tren, 0.4 koridorunun sonudur. Koşulu korunur.
- Boş Vardiya bu sayıma girmez.
- İç koridorda Son Tren yalnızca `b_used` yaşanışlarında bulunur (K-05, onay bekliyor).

### Ç-4 · Kapı koşulları "mevcut" değil, öneri

§10.3'teki koşullar (B5/B13, B11/B16, B12 ve `b_used` / `b_heard`) 5. belge §4.3'ün önerileridir: K-16 ve K-17, ikisi de onay bekliyor.

0.4'te üç kapı baştan girilebilir. Ana dokümanın kendi notu doğru: "Yeni bir kapı koşulu icat edilmemelidir." Ama tabloya "mevcut" yerine "onaylanacak öneri" yazılmalı.

**Tabloda bir eksik:** Son Mektup B17'den sonra yapılır, `b_used` ya da `b_heard` ile. "B17'den sonra" kısmı düşmüş.

### Ç-5 · İki A hayatı ve final

- §14.1: "Seçilmiş A anısı üzerinden belirlenmeli."
- Faz 5 kabul ölçütü: "A·TAKSİ ve A·ARABA ayrı anılar olabilir."
- [KAYNAK] Triptikte tek bir A paneli var: F1 · Fren. Bu panel `a_taxi` ile `a_book`'u kendi içinde ayırır.

**Doğrusu:** A kolunun **bir** anısı olur. Bu anı A·TAKSİ ya da A·ARABA yaşanışlarından herhangi biri olabilir. Varsayılan, kolda en son tamamlanan yaşanıştır (K-11).

**Öneri:** K-48.

### Ç-6 · 0.4 hikâyeleri birbirini nereden okuyacak?

**[KAYNAK] Bugün:**
- `StoryManager.start()` başka her hayatın `life_flags`'ini `"hayat:bayrak"` olarak yeni hayata kopyalar.
- 0.4'ün zincirleri bu yolla çalışır: 28 hayatlar arası okuma [ÖLÇÜM `narrative_check`].
- BV'nin bayrakları da 0.4 hikâyelerine kopyalanıyor ama hiçbir 0.4 hikâyesi onları okumuyor [ÖLÇÜM].

**Ana doküman** iç koridorun yaşanışa özel olduğunu söylüyor (§2.3, §13.2). Ama içerideki 0.4 hikâyesinin hangi kayıtları okuyacağını tanımlamıyor.

**Öneri:** K-49.

### Ç-7 · "Buradan yeniden yaşa" ile "önceki seçimler taşınmaz"

- §8.2: "O ana kadarki kararlar yeniden kurulabilir."
- §7.4 ve §8.4: "Önceki seçimler otomatik taşınmaz; kartlar her zaman boş gelir."
- §3.9: "Ortak bölüm … atlanmaz."

Bir karar noktasından yeniden başlamak, tanımı gereği o noktaya kadarki kararları taşır. V-5 bunu onayladı: "Herhangi bir karar noktasına dönülür."

İki kural birlikte yazılmazsa uygulamada çatışır. Örnek: ARABA yaşanışında A13'ten yeniden yaşamak A7–A12'yi atlar mı?

**Öneri:** K-47.

### Ç-8 · Kayıt güvenliği bugün §11.5'e aykırı [KAYNAK `save_manager.gd`]

| Bulgu | Sonuç |
| --- | --- |
| Kayıt her karardan sonra yazılıyor (`choose`, `choose_option`, `advance`) | ✔ §16.2 için iyi |
| Yazım atomik değil: dosya kesilip üstüne yazılıyor | Yazım yarıda kalırsa dosya bozulur |
| Bozuk JSON `{}` olarak okunuyor | Oyun "kayıt yok" sanır; ilk yazımda eski kaydın üstüne yazar. Bütün geçmiş sessizce kaybolur. |
| Yüklemede sürüm denetimi yok | Sürüm 2'de şart |
| Yedek yok | §16.3'e aykırı |
| "Yeniden başla" kaydı siliyor (`new_game`) | §2.4'e aykırı: "Oyuncunun geçmişi korunur" |

**Öneri:** K-50. Atomik yazım ve yedek, sürüm 2'nin parçası olarak §5.6'da.

### Ç-9 · Onay bekleyen kararlar verilmiş sayılmış

§4'te tek tek. Bunlar senin kararların; ana doküman bunları sessizce kapatmamalı.

---

## 4. Ana dokümanın örtük olarak karara bağladıkları

| Karar | Ana dokümandaki yeri | Doküman hangi seçeneği varsayıyor | Önerim |
| --- | --- | --- | --- |
| **K-02** Ç3 kartı; B1 ortak | §5.4 | (a) | Onayla |
| **K-05** İç koridorda Son Tren | §10.3 "b_used" | (a) | Onayla |
| **K-10** Akış değişiklikleri | §5 | (a) | Onayla; Kavşak'ın kaldırılması dahil (Ç-1, K-46) |
| **K-11** Finalin anısı | §14.2 | (a) en son tamamlanan; oyuncu değiştirebilir | Onayla; Ç-5 ile birlikte |
| **K-12** Hatırlanan ekran | §8.4 | Evet | Onayla. "Ayarlanabilir" maddesi düşer; hız oyun testine göre ayarlanır. |
| **K-15** 0.4 hayatlarının yeniden oynanması | §15.2 "Tamamlanmış kapıların yeniden oynanması" | (a) eşya, MEMORY ve sayım ilk yaşanışta kazanılır | Onayla |
| **K-16** Kapı sırası | §10.3 | (a) | Onayla |
| **K-17** Yapılma koşulları | §10.3 | (a) | Onayla; tabloya B17 eklenmeli (Ç-4) |
| **K-19** Bağ hiç söylenmesin | §1.4 "Hiçbir karakter bağlantıyı açıklayan bir konuşma yapmamalıdır" | (a) | Onayla |
| **K-40** C13'ün hükmü | §3.3, §4.5, §7.2, §19.2 | (a) | Onayla |
| **K-41** C13b ve F3 açık kalır | §19.3 | (a) | Onayla |
| **K-42** Büyüme doğrulamaları durur | §4.5, §19 | (a) | Onayla |
| **K-43** Hatırlanan ekranın kuralları | §8.4 "Onaylanan kurallar" | (a) ve ek kural | Onayla |

**Ana dokümanın karar vermediği, açık kalanlar:**
- **K-04:** Story Bible §7'nin ifadesi.
- **K-14:** Mert'in oyununa ağaçtan ve açılış koridorundan da girilir mi? Doküman yalnızca oyun anını anlatıyor.
- **K-18:** İç koridordaki otel kapısı. Doküman bundan hiç söz etmiyor; ama "Ayna" aşaması bu kapıya dayanıyor (§1.4).
- **K-20:** Oyuncunun eşyaları iç koridorda. Bunlar Tanıma aşamasının ana işareti.

---

## 5. Kesin veri modeli (kayıt sürüm 2) [ÖNERİ]

Ana doküman §11.2'deki taslağın alanları gerçek motora göre kesinleştirildi.

### 5.1 Üst yapı: `user://save.json`

```json
{
  "version": 2,
  "written": 1764000000,
  "profile": {
    "doors": {"200_tl": {"peeks": 1, "turned_away": 0, "entered": true, "completed": true}},
    "revealed": ["bos_vardiya", "yanlis_kapi"],
    "seen": {"bos_vardiya": ["A7#3f2a91c0", "A7~2#8c01d2aa"]},
    "finale_seen": false,
    "pending_epilogue": false
  },
  "archive": {
    "bos_vardiya": {"next_id": 8, "runs": [], "memories": {"A": 5, "B": 7, "C": 3}},
    "200_tl":      {"next_id": 2, "runs": [], "memories": {"_": 1}}
  },
  "sessions": [],
  "legacy": {"v1_copy": "user://save.v1.json", "migrated": 1764000000}
}
```

**Alanların kaynağı:**

| Alan | Kaynak |
| --- | --- |
| `profile.doors` | v1'deki `game.door_states`, aynen |
| `profile.revealed` | 6. belge §5.1; yalnızca büyür |
| `profile.seen` | Hatırlanan ekranlar. Anahtar: düğüm kimliği, `#` ve **çözülmüş** metnin kısa özeti. Böylece metni farklı çözülen bir ekran "birebir aynı" sayılmaz (§8.4). |
| `finale_seen` | v1'den aynen |
| `pending_epilogue` | Bugün kayda yazılmıyor. Sürüm 2'de yazılır: uygulama hayat dönüşünde kapanırsa epilog kaybolmaz. |

### 5.2 Yaşanış (`run`)

```json
{
  "id": 7,
  "story": "bos_vardiya",
  "origin": "play",
  "parent": 5,
  "fork": {"at": 4, "node": "CAT3"},
  "log": [["P3","right"],["P7","left"],["CAT2","right"],["K3","left"],["CAT3","left"],["B6","right"]],
  "status": "completed",
  "end": "B18a",
  "kol": "B",
  "life": "B",
  "content": "bos_vardiya@a41c09e2",
  "created": 1764000000,
  "completed": 1764003600,
  "seq": 3,
  "inner": {"yanlis_kapi": 1, "200_tl": 1},
  "cache": {"flags": {}, "reached": []}
}
```

**Ana doküman §11.2 ile eşleşme:**

| §11.2 | Sürüm 2 | Not |
| --- | --- | --- |
| `run_id` | `id` | Hikâye içinde sıra numarası. Tam kimlik: `bos_vardiya#7`. |
| `story_id` | `story` | |
| `parent_run_id`, `fork_node` | `parent`, `fork` | `fork.at`: günlükteki sıra. `fork.node`: denetim içindir. |
| `decision_log` | `log` | Yalnızca kart kararları: `[düğüm kimliği, "left" \| "right"]`. Bugünkü `history`'den süzülür; metin ekranları atlanır. Kavşak kaldırılana kadar `["K5~hub", "hub:1"]` da günlüğe girer. |
| `flags`, `reached_nodes` | `cache.flags`, `cache.reached` | **Türetilir.** Yüklemede günlük yeniden oynatılır ve karşılaştırılır. Uyuşmazsa içerik değişmiştir; yaşanış "eski yol" olur (6. belge §3.4). Günlüksüz eski yaşanışlarda tek doğru `cache.flags`'tir. |
| `current_node` | `sessions[i].node` | Yalnızca süren yaşanışın vardır; tamamlanmış kayıtta tutulmaz |
| `ending` | `end` | |
| `branch` | `kol` ve `life` | `kol`: A, B ya da C; finalin anısı için. `life`: A_TAKSI, A_ARABA, B ya da C; ağaç için. İkisi de ağaç tanımından türetilir. |
| `status` | `status` | `in_progress`, `completed` ya da `legacy`. Silme yok; terk edilen yaşanış `in_progress` olarak kalır ve ağaçta "yarım" görünür. |
| `created_at`, `completed_at` | `created`, `completed` | Unix saniyesi. Göçle gelen kayıtlarda `null`. |
| `inner_game_state` | `inner` | Yalnızca bu yaşanışta **oynanan** 0.4 hikâyelerinin kayıt kimlikleri. Hangi kapının **yapıldığı** kaydedilmez; günlükten ve ağaç tanımının `inner` kurallarından hesaplanır (§13.2). |
| — | `origin` | Yeni alan: `play`, `v1_log` ya da `v1_flags` (§6) |
| — | `content` | Yeni alan: hikâye dosyasının özeti. İçerik değişince günlüğün geçerliliğini denetlemek içindir (R41). |

**Değişmezler** (doğrulayıcı ve testler denetler):
1. Tamamlanmış bir yaşanış bir daha yazılmaz. Yalnızca `memories` başka bir yaşanışı gösterebilir.
2. Aynı hikâyede aynı `log` ile tamamlanan ikinci yaşanış yeni kayıt açmaz; o yaşanış anı yapılır (6. belge §3.3; §3.7 "yeni benzersiz yol oluşmaz").
3. Bir yaşanışın bayrakları yalnızca kendi günlüğünden hesaplanır.
4. `inner` yalnızca aynı yaşanışın içinde açılan oturumlardan yazılır.

### 5.3 Bayrak kapsamı (§15.4'ün kesin hali)

| Veri | Kapsam | Bugün | Sürüm 2 |
| --- | --- | --- | --- |
| Gövde bayrakları (`p_tea`, `p_answered`, `k_texted`, yeni `k_promised`) | Yaşanış | Tek oynanışta üç kola ortak | Her yaşanış kendi gövdesini yaşar |
| Kol bayrakları (`a_*`, `b_*`, `c_*`, `d_a_*`, `d_b_*`, `d_c_*`) | Yaşanış | Tek sözlükte | Yaşanış |
| `a_done`, `b_done`, `c_done` | Yaşanış | Kavşağı kapatır | Yazılmaya devam eder; okuyan kalmaz (Kavşak kalkınca). `bv_check` ölü bayrak saymaz, belgelenir. |
| Dünya gerçekleri (`@ad`) | Yaşanış | Bayraklardan | Değişmez |
| `"hayat:bayrak"`, `"hayat:lived"` | **K-49** | Profil düzeyinde | K-49 |
| Final bayrakları | Anı birleşimi | Tek sözlük | §5.4 |
| Kapı keşfi, eşya, MEMORY | Profil | `door_states` | `profile.doors` ve `revealed` |
| Hatırlanan ekranlar | Profil | Yok | `profile.seen` |
| Anılar | Kol | Yok | `archive.<hikâye>.memories` |
| Açık oturum | Oturum yığını | `story` | `sessions` |

### 5.4 Finalin bayrakları [ÖLÇÜM + ÖNERİ]

F düğümleri 17 bayrak okuyor:
- A'dan: `a_book`, `a_sent`, `a_taxi`, `a_truth`, `d_a_asked`, `d_a_called`, `d_a_named`, `d_a_told`;
- B'den: `b_heard`, `b_left_out`, `b_shared`, `b_used`, `d_b_stayed`;
- C'den: `c_confessed`, `c_went`, `d_c_named`, `d_c_stayed`.

Hiçbiri gövde bayrağı değil.

**Kural:** Final, her kolun anı yaşanışından yalnızca o kolun öneklerini alır, şöyle:
- A anısından `a_` ve `d_a_`;
- B anısından `b_` ve `d_b_`;
- C anısından `c_` ve `d_c_`.

Bunları birleştirip F0'ı bu sözlükle oynatır. Çakışma olamaz. Bunu da yeni `tree_check.py` denetler: F'ye eklenen her okuma kol önekli olmalı.

Final hiçbir yaşanışa yazmaz (§14.3).

### 5.5 Oturum yığını

```json
"sessions": [
  {"story": "bos_vardiya", "run": 7, "node": "B16a", "mode": "play", "paused_at": "game:200_tl"},
  {"story": "200_tl", "run": 2, "node": "c_waiting", "mode": "play", "parent_run": "bos_vardiya#7"}
]
```

- **Derinlik en fazla 2** (§12.2). Açılış koridorundan doğrudan girilen bir hikâye derinlik 1'dir.
- **Hatırla oturumu kayda yazılmaz** (§8.3: salt okunur). Uygulama hatırlama sırasında kapanırsa oyuncu ağaca döner.
- **Motor ile uyumu [KAYNAK]:** `StoryManager` tek bir hikâye tutan bir autoload. İç içe oturum şöyle kurulur:
  - Dış oturumun durumu `to_dict()` ile yığına alınır.
  - İç hikâye `start()` ile açılır.
  - Dönüşte dış oturum `from_dict()` ile geri yüklenir.

  Bu yol mevcut kodla mümkün. Tek şart: `from_dict()` bugün `GameManager.life_flags`'ten genel `lived` işaretleri ekliyor; bu işaretler K-49'a göre kapsamlanmalı.

### 5.6 Yazım güvenliği (§16.3)

1. Önce `save.tmp` dosyasına yazılır.
2. Yazılan geri okunur ve JSON olarak doğrulanır.
3. Eski `save.json`, `save.bak` adını alır.
4. `save.tmp`, `save.json` adını alır.

**Yükleme:**
- `save.json` bozuksa `save.bak` okunur.
- İkisi de bozuksa dosyalar **silinmez**. `save.broken.<zaman>` olarak saklanır; oyuncuya söylenir.

**Kalıcı v1 yedeği:** `save.v1.json` bir kez yazılır ve bir daha üzerine yazılmaz.

### 5.7 Ağaç tanımı: `data/trees/bos_vardiya.tree.json`

6. belge §3.2'deki biçim korunur. Revizyon 7–10'a göre güncellenir:

- **Hayatlar:**
  ```json
  "lives": {
    "A_TAKSI": {"kol": "A", "title": "A · TAKSİ", "via": {"A2": "right"}},
    "A_ARABA": {"kol": "A", "title": "A · ARABA", "via": {"A2": "left"}},
    "B": {"kol": "B", "title": "B · EKRAN"},
    "C": {"kol": "C", "title": "C · EV"}
  }
  ```
- **Ortak bölüm:** `"common": {"A": {"lives": ["A_TAKSI", "A_ARABA"], "from": "A7", "to": "A14"}}`. Düğüm listesi elle yazılmaz. `tree_check.py`, iki hayatın yollarında ortak olan düğümleri hesaplar ve beyan edilen aralıkla karşılaştırır.
- **Çatal düzeyleri:**
  - kök: `CAT2`, `K3`, `CAT3`;
  - hayat: `A2`;
  - dal: 12. belgedeki yön kataloğundan, K-31'in eksenleriyle;
  - karar noktası: C13 ve B13 (V-34, K-40).
- **Final:** `"finale": {"node": "F0", "requires": ["A", "B", "C"], "memory": "latest", "compose": {"A": ["a_", "d_a_"], "B": ["b_", "d_b_"], "C": ["c_", "d_c_"]}}`.
- **İç katman:** 6. belgedeki `inner` bloğu. Koşulları K-05, K-16, K-17 ve K-18'e bağlı.

Yeni kartların kimlikleri `CAT2` ve `CAT3` olur: 6. belge ve ana doküman §11.3 ile aynı, ASCII.

---

## 6. Sürüm 1'den 2'ye geçiş: gerçek alanlardan [ÖLÇÜM + ÖNERİ]

**Girdi** (bugünkü kayıt):

```
{version: 1,
 game:  {door_states, life_flags, finale_seen},
 story: {door_id, story_path, node_id, flags, history} | {}}
```

| Adım | Ne olur |
| --- | --- |
| 0 | `save.json`, `save.v1.json` adıyla kopyalanır. Bu kopya varsa dokunulmaz. Göç her zaman bu kopyadan hesaplanır; böylece **tekrarlanabilir ve idempotent** olur. |
| 1 | `profile.doors` ← `door_states`; `finale_seen` olduğu gibi kalır; `revealed` ← bütün kapılar (K-25, V-10: eski oyuncunun koridoru korunur) |
| 2 | **Tamamlanmış BV** (`life_flags.bos_vardiya`) üç yaşanışa bölünür: A, B ve C. Gövde kararları üçüne de aynen verilir. Günlük bayraklardan kurulur (aşağıda). `origin: "v1_log"`. Kavşaktaki sıra kayıtta yok; `seq` A, B, C sırasıyla verilir. Üçü de kendi kolunun anısı olur. |
| 3 | **Tamamlanmış 0.4 hayatları:** her biri için bir yaşanış. Günlük bayraklardan tek anlamlı kurulabiliyorsa `v1_log`; kurulamıyorsa `v1_flags`, yani günlüksüz (aşağıda). |
| 4 | **Yarım hikâye** (`story` dolu): `history`'den günlük çıkar. Kavşak kayıtları (`hub:i`) günlüğü kollara böler. Biten kollar tamamlanmış yaşanış olur, süren kol `sessions[0]` olur. Oyuncu kaldığı düğümden devam eder. |
| 5 | Her yaşanış yeniden oynatılır, `cache` ile karşılaştırılır, sonra atomik olarak yazılır. Bir adım başarısız olursa `save.json`'a dokunulmaz; oyun v1 kaydıyla açılır ve hata kaydedilir. |

**Günlük bayraklardan kurulabilir mi? [ÖLÇÜM]**

- **BV.** Her kartın tam olarak bir tarafı bayrak yazıyor [KAYNAK 6. belge §8]. Bayrak kümesi iki ayrı yolda hiç aynı değil:

  | Kol | Yol | Bayrak kümesi |
  | --- | --- | --- |
  | FREN | 1.344 | 1.344 |
  | EKRAN | 384 | 384 |
  | EV | 1.024 | 1.024 |

  Sonuç: **%100 kurulur.** Ç2 kuralla tamamlanır (6. belge §8): A'da `k_promised = k_texted`; B ve C'de `k_promised ≠ k_texted`.
- **0.4.** Bazı kartların iki tarafı aynı bayrağı yazıyor ya da hiç bayrak yazmıyor:

  | Hikâye | Kart | İki tarafı ayırt edilemeyen | Paylaşılan bayrakla ayrılan |
  | --- | --- | --- | --- |
  | 200 TL | 16 | 1 | 4 |
  | Son Mektup | 13 | 2 | — |
  | Yanlış Kapı | 10 | 1 | 2 |

  Bu yüzden 0.4 hayatlarının bir kısmı **günlüksüz** göçer:
  - hatırlanabilir, çünkü bayraklar ve son bilinir;
  - baştan yaşanabilir;
  - geçersiz noktadan "buradan yeniden yaşa" kapalıdır (§11.4).

  Tam oran Faz 1'de yolların tek tek kurulmasıyla ölçülür.

**Göçü gerçek kayıtlara uygulamak ayrıca onayına bağlı (§21.2).** Faz 2'de yalnızca test kayıtlarıyla çalışılır. Test kayıtları: `tools/fixtures` altına konacak v1 örnekleri.

---

## 7. Motor etkisi: dosya dosya [KAYNAK + ÖNERİ]

| Dosya | Bugün | Değişecek | Yeniden kullanılan |
| --- | --- | --- | --- |
| `story_manager.gd` | Tek hikâye; `start()` öbür hayatların bayraklarını kopyalar; `history` | Yaşanış bağlamıyla başlar (K-49 kapsamı). Günlüğü yeniden oynatarak kurar; oynatırken ses ve kayıt yok. Hatırla modu: seçim kapalı, kayda yazmaz. | Koşullar, varyantlar, `resolve`, dünya gerçekleri, `to_dict` / `from_dict` |
| `game_manager.gd` | `door_states`, `life_flags`, `finale_seen` | `life_flags` arşivden türetilir. Kilit kalkar (K-15). `all_lives_completed()` aynı anlamla kalır. | Kapı durumları, epilog |
| `save_manager.gd` | v1, tek dosya, atomik değil | Sürüm 2, göç, atomik yazım, yedek (§5.6) | Bildirimlerde kayıt |
| **Yeni** `tree_manager.gd` | — | Ağaç tanımı, arşiv, anılar, ortak bölüm, iç koridor hesabı, oturum yığını | — |
| `story_scene.gd` | Son düğümde `complete_life` ve koridora dönüş | Bitişi `TreeManager` yönlendirir: kolun sonu yaşanışın sonudur; iç hikâyenin sonu iç koridora döner. Hatırlanan ekranın hızı buradan ayarlanır. | Bütün sunum |
| `corridor.gd` | Beş kapı sırayla yanar; yaşanmış kapı açılmaz | Açılış modu ve iç mod; `revealed`; kapalı an modu; kilidin kalkması | Ritüel, ışık, MEMORY, final |
| **Yeni** ağaç sahnesi | — | Faz 3 | 0.5'in kavşak görseli (7. belge §3) |
| `bos_vardiya.json` | — | Faz 1b metinleri (K-45); Faz 4'te A20'nin ikiye bölünmesi ve oyun anı düğümleri. Her değişiklikte önce yedek alınır (§20). Kaynak `06_SCENES.md`'dir: JSON elle düzenlenmez, `bv_build.py` ile üretilir. | — |

---

## 8. Uygulama sırası: ana doküman ile 7. belgenin planı birlikte [ÖNERİ · K-45]

| Sıra | Faz | Kapsam | Değişen | Kabul |
| --- | --- | --- | --- | --- |
| 0 | **Envanter** (ana Faz 0) | Bu raporun eksikleri: Godot'un kurulması ve Godot testlerinin, turların çalıştırılması; bugünkü davranışın ölçülmesi; v1 kayıt örneklerinin üretilmesi | Hiçbir kaynak dosya |
| 1a | **Veri modeli** (ana Faz 1) | Bu raporun §5–6'sı. Ağaç tanımının ilk taslağı **belge olarak**. 0.4 günlük oranının ölçümü. | Yalnızca belge |
| 1b | **Metin önerileri** (7. belge Faz 1) | CAT2, K3a, K4, CAT3, Liste (B18, F4), B9 satırı. Önce öneri; onayla `06_SCENES.md` → `bv_build.py`. | Sahne metni (onayla) |
| 2 | **Yaşanış ve arşiv** (ana Faz 2) | Sürüm 2 kaydı, göç (test kayıtlarıyla), arşiv, baştan / buradan / hatırla, anı, kilidin kalkması (K-15) | Kod |
| 3 | **Ağaç arayüzü** (ana Faz 3) | Dört hayat, A2, ortak bölüm, karar noktaları, kalınlıklar | Kod, sahne |
| 4 | **İç katman** (ana Faz 4; 7. belge Faz 3) | Tek ışıklı açılış, iç koridor, oyun anları, kapalı anlar (A20'nin bölünmesi), oturum yığını, Son Tren koşulu | Kod, JSON (onayla) |
| 5 | **Son Perşembe ve bütünleşik test** (ana Faz 5) | Anı birleşimi (§5.4), finalin yeniden ziyareti, bütün kayıt kombinasyonları, APK | Kod |
| — | **Büyüme** (7. belge Faz 4) | Beklemede (K-42) | — |

Her fazın sonunda: test raporu, kısa rapor ve senin onayın.

**Sıranın kuralları:**
- **Kök metinler arşivden önce gelir (1b, sonra 2).** Ters sırada şu olur:
  - Faz 2'de açılan yaşanışlar Kavşak'la kurulur.
  - 1b gelince bu günlükler CAT2 ve CAT3 olmadan kalır.
  - İkinci bir göç gerekir.
- **Tek ışıklı açılış Faz 4'te kalır.** Daha önce gelirse yeni oyuncu hiçbir 0.4 hayatına ulaşamaz [KAYNAK 6. belge §5.1].

---

## 9. Test planı: ana doküman §17, araçlara eşlendi

| §17 | Nasıl | Araç | Faz | Bulutta? |
| --- | --- | --- | --- | --- |
| 17.1 Ağaç | Dört hayatın yolları; A2; ortak bölümün hesaplanan ile beyan edilen hali; C13 ve B13 hayat değil | **Yeni** `tree_check.py` (`story_logic.py` üzerine) | 1a, 2 | ✔ |
| 17.2 Yeniden oynama | Her karar noktasından çatallanma; aynı günlükle yeni kayıt açılmaması; eski kaydın bayt bayt aynı kalması; hatırla modunda kaydın değişmemesi | **Yeni** `test_archive.gd` (başsız Godot) | 2 | ✔ |
| 17.3 Ortak bölüm | TAKSİ'den ARABA'ya ve tersi; kartların boş gelmesi; toplu atlama olmaması | `test_archive.gd`; `screenshot_tour.gd` | 2–3 | ✔ (tıklama testi cihazda) |
| 17.4 İç oyun | Kapıların yaşanışa göre hesaplanması; bir yaşanışın kapısının başkasına geçmemesi; yığın | `tree_check.py` (kurallar), `test_session.gd` (yığın) | 4 | ✔ |
| 17.5 Kapalı an | A20 ikiye bölünür, metin aynı kalır; C10a; ses ve gölge yok; "Vazgeç" | `bv_check.py` eki; `finale_tour.gd` benzeri tur | 4 | ✔ + oyun testi |
| 17.6 Kayıt | Her karardan sonra kapat ve aç; iç hikâyede kapat; v1 örneklerinden göç; bozuk dosya; `.bak` | **Yeni** `test_save_v2.gd`; `tools/fixtures/v1_*.json` | 2 | ✔ |
| 17.7 Anlatı | Dört kaza durumu; sızıntı yok; final anıları okuyor | `narrative_check.py` (yaşanış kapsamlı sürüm); `bv_check.py` | 1b, 5 | ✔ |
| Android | Dokunma, yaşam döngüsü (uygulamanın arka plana alınması), performans | APK bulutta üretilir; deneme senin cihazında | 5 | ✗ |

**Mevcut araçlar korunur.** Bugünkü sonuçlar çıta olarak kalır (§1):
- `bv_check`: tek bilinen açık;
- `narrative_check`: 0 sızıntı;
- `test_engine_ext`: 17/17.

---

## 10. Riskler (7. belgeye eklenecek)

| # | Risk | Karşılığı |
| --- | --- | --- |
| **R36** | **BV'nin ritmi değişir.** Bugün üç kol tek oturuşta, Kavşak'la art arda oynanıyor. Yeni yapıda her kol ayrı bir yaşanış ve gövde (29–32 ekran) her seferinde tekrar ediyor. | Gövdede hatırlanan ekran; ağaçta K3 ve CAT3'ten "buradan yeniden yaşa"; Faz 5'te oyun testi |
| **R37** | Göçte Kavşak sırası kayboluyor | Kayıtta zaten yok. `seq` sabit sıra alır; anlam kaybı yok. |
| **R38** | 0.4 günlüklerinin bir kısmı kurulamıyor | Günlüksüz yaşanış: hatırla ve baştan yaşa çalışır; hiçbir kayıt silinmez |
| **R39** | **Bugünkü kayıt bozulursa bütün geçmiş sessizce gider** (Ç-8). Bu risk 0.5.0'da da var. | Sürüm 2'de atomik yazım ve yedek. Daha önce düzeltilmesi istenirse ayrı bir küçük iş olarak onayına sunulur. |
| **R40** | İç içe oturumda `from_dict()` genel `lived` işaretleri ekliyor | K-49'a göre kapsamlanır; `test_session.gd` |
| **R41** | Metin değişince (1b, A20'nin bölünmesi) eski günlükler geçersizleşir | `content` özeti; yeniden oynatma denetimi; geçersizse "eski yol" (hiçbir şey silinmez). Faz 1b'yi Faz 2'den önce yapmak bu riski küçültür. |
| **R42** | **İki doğru kaynağı.** Ana doküman ile 16 belge ayrı ayrı yaşarsa birbirinden kopar. | Ana doküman 0.2 üst şartname olur. 7. belge karar defteri olarak kalır. Çelişkide V kayıtları geçerlidir. Belgeler ana dokümanın bölümlerine bağlantı verir. |
| **R43** | Android'de cihaz testi buluttan yapılamıyor | APK üretilir; cihaz testleri ve oyun testi senin cihazında; sonuçları rapora işlenir |

---

## 11. Onayına sunulan yeni kararlar

| # | Karar | Seçenekler (önerim ilk sırada) |
| --- | --- | --- |
| **K-44** | Ana dokümanın düzeltilmesi | **(a)** §2 ve §3'teki düzeltmelerle 0.2 sürümünü hazırlarım: Son Tren, kapı koşulları, A·TAKSİ ve A·ARABA cümleleri, Liste, Ayna, "0.4 kayıtları" → "sürüm 1", metin fazı. Senin onayından sonra üst şartname olur. (b) Düzeltmeleri sen yaparsın, ben denetlerim. |
| **K-45** | Faz sırası | **(a)** §8: 0 → 1a → **1b metinler** → 2 → 3 → 4 → 5. (b) Ana dokümanın sırası; metinler Faz 4'ten önce. Bu durumda Faz 2'nin günlükleri Kavşak'la kurulur ve ikinci bir göç gerekir. |
| **K-46** | Yaşanışın sınırı | **(a)** Bir yaşanış = gövde, kök kararlar ve tek bir kol. Kavşak akıştan çıkar; kolun sonu yaşanışın sonu; F0 anılardan açılır (Ç-1). (b) Bugünkü gibi tek oynanışta üç kol. Bu seçenek §11 ve §14 ile bağdaşmaz. |
| **K-47** | "Buradan yeniden yaşa"nın kuralı | **(a)** Çatal noktasına kadarki kararlar günlükten **sessizce** kurulur. Oyuncu çatal kartının hemen önündeki ilk metin ekranından başlar. Çataldan sonraki her kart boş gelir; ortak bölüm ancak çatal noktası ondan önceyse yeniden yaşanır. "Önceki seçimler taşınmaz" kuralı yeni yaşanışın **çataldan sonraki** kararları içindir. (b) Çatala kadar bütün ekranlar hatırlanan ekran olarak akar, kartlar otomatik seçilir. Bu, "kartlar her zaman boş" kuralıyla çelişir. |
| **K-48** | İki A hayatı ve final | **(a)** A kolunun tek anısı olur; A·TAKSİ ya da A·ARABA'dan seçilir; varsayılan en son tamamlanan. Faz 5 ölçütü şöyle yazılır: "A·TAKSİ ve A·ARABA'dan her biri A'nın anısı olabilir." (b) Finale ikinci bir A paneli. Bu seçenek yeni metin ve yeni görsel ister. |
| **K-49** | 0.4 hikâyelerinin birbirini okuması | **(a)** Mert'in yaşanışı içinde oynanan 0.4 hikâyesi, **aynı yaşanışta** oynanmış öbür 0.4 hikâyelerini okur. Açılış koridorundan oynanan, profildeki en son tamamlanmış kaydı okur; bu bugünkü davranıştır. BV bayrakları 0.4'e kopyalanmaz (okuyan yok [ÖLÇÜM]). (b) Her yerde profil düzeyi; bugünkü gibi. Daha basit, ama §2.3 ile §13.2'ye aykırı. |
| **K-50** | "Yeniden başla" ve kayıt güvenliği | **(a)** Ana menüdeki "Yeniden başla" arşivi silmez; ağaçta "Baştan yaşa" olur. Her şeyi silmek ayarlarda, iki onayla ve önce yedek alınarak yapılır. Atomik yazım ve yedek sürüm 2 ile gelir (§5.6). (b) Bugünkü gibi her şeyi siler, ama onay ister. |

**Ayrıca:**
- §4'teki 13 kararın ana dokümandaki biçimiyle onaylanması;
- Faz 0 için Godot'un indirilmesine izin. Kurulu değil. Yalnızca testler için; oyun dosyalarına dokunmaz.

---

## 12. Bu raporun değiştirmedikleri

- Kod, JSON, oyun verisi, sahne metni, görsel ve ses değişmedi.
- Doğrulayıcılar salt okunur çalıştı:
  - `narrative_check` haritası geçici klasöre yazıldı;
  - `bv_check` dosya yazmadı.
- Değişen dosyalar:
  - bu belge;
  - ana dokümanın kopyası;
  - 7. belge (K-44 … K-50, R36 … R43, plan);
  - README.
