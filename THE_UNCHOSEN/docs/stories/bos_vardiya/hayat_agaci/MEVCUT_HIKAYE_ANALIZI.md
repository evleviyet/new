# 1 · Mevcut Hikâye Analizi

*Hayat Ağacı tasarımı · Aşama 1 · Yalnızca analiz. Kaynak metinlerde değişiklik yok.*

*Revizyon 2: §7'ye not ve §8 eklendi. Analizin geri kalanı değişmedi.*

*Revizyon 3: §3'teki doğal karar noktaları tablosuna durum sütunu notu eklendi: K2 sonu ("yarım satır") kaldırıldı, K1 sonu (D) beklemede, yerine K1'in içinde Ç2 · Söz önerildi.*

*Revizyon 4: K1'deki söz kazayı tek başına belirlemez; K3 ile birlikte belirler (aşağıdaki tablo; 9. belge §1).*

## İşaretler

Bu klasördeki bütün belgelerde aynı işaretler kullanılır:

| İşaret | Anlamı |
| --- | --- |
| **[KAYNAK]** | Rev 02.2 metninde (06_SCENES) ya da onaylı tasarım belgelerinde (01, 03, 04, 05) açıkça bulunan bilgi. Ekran kimliğiyle verilir. |
| **[ÖLÇÜM]** | Oyun verisi üzerinde çalıştırılan ölçümün sonucu (`data/stories/bos_vardiya.json`). |
| **[YORUM]** | Kaynakta açıkça söylenmeyen, ama kaynaktaki bilgilerden çıkardığım okuma. Kaynakta varmış gibi sunulmaz. |
| **[ÖNERİ]** | Benim tasarım önerim. Onay bekler. Kaynakta yoktur. |

Kaynaklar: `06_SCENES.md` (Rev 02.2, 139 ekran), `01_STORY_BIBLE.md`, `03_TIMELINE.md`, `04_CAUSAL_MAP.md`, `05_CHOICE_MATRIX.md`, `docs/narrative/NARRATIVE_MAP.md` (0.4), `data/doors.json`, `scripts/game_manager.gd`, `scripts/save_manager.gd`, `scripts/corridor.gd`, `15_PLAYABLE_BUILD_REPORT.md`.

---

## 1. Ana olay örgüsü [KAYNAK]

**Öncül (01 §1):** Kaza, birbirinden bağımsız üç kararın kesiştiği yerdir:
- Mert'in sarıda gaz vermesi;
- Selim'in gözlerine rağmen direksiyona geçmesi;
- Derya'nın kaldırımdan ilk kez inmesi.

Tek bir suçlu yoktur.

### Ortak gövde
- **Prolog (H-1, perşembe):**
  - Mert (29) Otel Lale'de gece resepsiyonisti. Laptopta yarım oyun *Lobi_son_SON* var.
  - Kart borcu var. Kaan fonu haber verir: başvuru yedi hafta sonra, "son başvurum".
  - Annesi arar (P3).
  - Nuri Bey: "214'ü kimseye verme." (P5)
  - Pencere kenarında yaşlı adam ve çocuk kitabı (P6–P7).
  - 23:40'ta adam gider; durakta zarflı bir kadın karşıya geçmez (P8).
  - Derya ve 162 dekont (P8b).
  - 03:00'te `kapi.acik = true`; her gece 04:10'dan sonra çevrilen telefon (P9).
- **Kırılma (H0):**
  - Kaan'ın araması ve fikir: *masada başka biri* (K1).
  - Mert yazmaya dalar; 23:20'de geç kaldığını fark eder (K2).
  - Kask ya da Nuri'ye mesaj (K3).
  - Sarı ışık, "Geçerim", far (K4).
  - Donmuş an ve üç kapı (K5).

### Üç hayat
| Hayat | Olay | Mert'in çizgisi (06'daki "çizgi" kutuları) |
| --- | --- | --- |
| **A · FREN** | Kaza olmaz. Kıl payı. | Hiçbir şey olmadı; borç, yalan, gece sürüyor. Başkalarının kapıları açılırken kendi kapısı kapalı. Son: küçük ama gerçek bir hareket; telefon artık yüzü yukarı. |
| **B · EKRAN** | Kaza olur; oyunu yapar. | Altı hafta yatak, yarım maaş, yalan. Fırsat: zaman. Çatışma: bitirme korkusu, annesini duymamak, başkalarının hikâyesini kullanmak, Kaan'ın bildiği borç. Son: bir şey bitiyor. |
| **C · EV** | Kaza olur; oyunu yapmaz. | Yazacak gücü yok. Annesi gelir. Şirket yalanının altında babasının öldüğü gece. Son: oyun yok; ama bir odada iki kişi aynı gerçeği biliyor, ya da biri saklamaya devam ediyor. |

### Final
- **Son Perşembe (H6, 23:40):** F1–F3, Mert'in üç hayatının triptiği.
- F4: Derya'nın üç hayatı.
- F5: Tabela.
- F6: Sabit son: "Üç hayatta, aynı kavşakta, ışık sarıya döner…"

---

## 2. Yapının iskeleti

### 2.1 Sayılar
| | Değer | Tür |
| --- | --- | --- |
| Belgedeki ekran | 139 (BÖLÜM 20, METİN 87, KART 26, ARA SAHNE 4, DALLANMA 1, SON 1) | [KAYNAK] |
| Oyun düğümü | 215 (sayfalanmış) | [ÖLÇÜM] |
| Bayrak | 26 + `a_done`, `b_done`, `c_done` | [KAYNAK] |
| Tek bir hayatın süresi | 23–30 ekran, ~8–9,5 dk | [KAYNAK] |
| Üç hayat ve final | ~104 ekran, ~36 dk | [KAYNAK] |
| Tam oyun (prolog dahil, sayfalanmış) | 155–174 ekran | [ÖLÇÜM] |

### 2.2 Şekil [ÖLÇÜM + YORUM]
Bugünkü yapı bir ağaç değil. Şekli şöyle:
1. Bir gövde var: prolog ve kırılma.
2. Gövdeden **tek bir büyük çatal** çıkıyor: K5, üç kapı.
3. Her kolda kartlar var. Kartlar 1–5 ekranlık **yerel kıvrımlar** açıyor, sonra aynı yola dönüyor.
4. Kollar finalde yeniden birleşiyor.

Üç hayatın hepsi de finalde, **hepsi birden** okunuyor.

### 2.3 Ölçüm: her kart ne kadar ayrıştırıyor? [ÖLÇÜM]

Yöntem: 6.000 rastgele tam oyun oynatıldı.
- Kartın sol ya da sağ tarafı seçilen oyunlar ayrı ayrı toplandı.
- Bir ekran bir tarafta %95'ten çok, öbür tarafta %5'ten az görünüyorsa o tarafa "özel" sayıldı.

| Kart | Yalnızca solda görünen | Yalnızca sağda görünen | Toplam ayrışma |
| --- | --- | --- | --- |
| P3 | P3b | P3a | 2 |
| P7 | P7a | — | 1 |
| K3 | — | K3a | 1 |
| **A2** | A3b, A16, A17 | A3a, A19-T | **5** |
| A9 | A9b | A9a | 2 |
| A11 | A11a | A11b | 2 |
| A13 | A13a, A14 | A13b | 3 |
| A14 | A14b | A14a | 2 |
| A17 | A17b, A19-N | A17a | 3 |
| A19-T / -N / -B | birer ekran | 1–2 ekran | 2–3 |
| A20 | A20b | A20a | 2 |
| B6, B13, B14, B16, B17, B18 | birer ekran | birer ekran | 2 |
| C3, C7, C10, C13, C16 | birer ekran | birer ekran | 2 |
| C11, C15 | 1–2 ekran | 1–2 ekran | 3 |

**Sonuç:**
- Bugün **hiçbir kart yeni bir hayat açmıyor.** Kartlar hayatın dokusunu değiştiriyor:
  - bir ekran;
  - sonraki satırlarda varyantlar;
  - finalde bir satır.
- Gerçek ayrışma yalnızca K5'te.
- En büyük iç çatal A2 (taksi). Selim'in yolunu, kitabın yolunu ve Derya'nın durak sahnesini değiştiriyor.

Bu, kartların kötü yazıldığı anlamına gelmiyor. Kaynağın tasarım ilkesi bu: kartlar "iz" bırakır, hayatı K5 belirler. Hayat Ağacı'nın değiştirmesi gereken asıl yer burası.

### 2.4 Bütün karar noktaları

Sütunlar:
- **Kim:** kararı veren bakış açısı.
- **Final:** kararın bayrağı F1–F4'te okunuyor mu.
- **Diğer hayat:** başka bir hayatta okunuyor mu.

| Nokta | Kim | Karar | Bayrak | Final | Diğer hayat | Karar türü [YORUM] |
| --- | --- | --- | --- | --- | --- | --- |
| P3 | Mert | Annesini açmak | `p_answered` | — | A, B, C | Hayat kararı (yakınlık) |
| P7 | Mert | Yaşlı adama çay götürmek | `p_tea` | — | A, B | Hayat kararı (dikkat) |
| K3 | Mert | Nuri'ye haber vermek | `k_texted` | — | A, B, C | Hayat kararı (yalnız taşımak) |
| **K5** | Oyuncu | Fren / Ekran / Ev | — | hepsi | — | **Olay seçimi** |
| A2 | Mert | Anahtarı almak, taksi | `a_taxi` | F1 | — | Hayat kararı |
| A9 | Derya | Kendi dosyasını amirine götürmek | `d_a_told` | F4 | — | Hayat kararı (Derya) |
| A11 | Derya | Mert'e yapılandırmayı söylemek | `d_a_helped` | — | A içi | Kural ile insan arasında |
| A13 | Mert | Ameliyata gitmek | `a_went` | (A14 üzerinden) | — | Hayat kararı |
| A14 | Mert | Narkozdaki annesine gerçeği söylemek | `a_truth` | F1 | — | Hayat kararı |
| A17 | Mert | Kitabı karşıya götürmek | `a_book` | F1 | — | Hayat kararı |
| A19-T | Derya | "Baba." | `d_a_named` | F1, F4 | — | Hayat kararı (Derya) |
| A19-N | Derya | İçeri girip sormak | `d_a_asked` | F1 | — | Hayat kararı (Derya) |
| A19-B | Derya | Sinop'u aramak | `d_a_called` | F4 | — | Hayat kararı (Derya) |
| A20 | Mert | Dosyayı göndermek | `a_sent` | F1 | — | Hayat kararı (hayal) |
| B6 | Mert | Kulaklığı çıkarmak | `b_heard` | F2 | — | Dikkat |
| B13 | Mert | Derya'ya "Durakta. Daha gitmedi." demek | `b_told` | — | B içi | Hayat kararı |
| B14 | Derya | "Baba." | `d_b_named` | — | B içi | Hayat kararı (Derya) |
| B16 | Mert | Borcu paylaşmak | `b_shared` | F2 | — | Hayat kararı (yalnız taşımak) |
| B17 | Mert | Gerçek insanları oyunda tutmak | `b_used` / `b_left_out` | F2 | — | Hayat kararı (sanat ve etik) |
| B18 | Derya | Kadroyu kabul etmek | `d_stayed` (B) | F2, F4 | — | Hayat kararı (Derya) |
| C3 | Mert | Kazanın yerini söylemek | `c_half` | — | C içi | Yarı gerçek |
| C7 | Derya | Gülten'e anlatmak | `d_c_opened` | — | C içi | Hayat kararı (Derya) |
| C10 | Mert | Laptopu annesine göstermek | `c_showed` | — | C içi | Hayat kararı |
| C11 | Mert | "Anne, şirket yok." | `c_confessed` | F3 | — | Hayat kararı |
| C13 | Mert | Annesiyle gitmek | `c_went` | F3 | — | Hayat kararı |
| C15 | Derya | "Baba. Gelen benim." | `d_c_named` | F4 | — | Hayat kararı (Derya) |
| C16 | Derya | Kadroyu kabul etmek | `d_stayed` (C) | F3, F4 | — | Hayat kararı (Derya) |

**Gözlemler [YORUM]:**
1. **26 kartın 25'i zaten hayat kararı.** Kaynak, kullanıcının istediği dili büyük ölçüde konuşuyor: telefonu açmak, çay götürmek, gerçeği söylemek, borcu paylaşmak.
2. **Tek olay seçimi K5.** Oyuncu kazanın olup olmayacağını bir menüden seçiyor. Kapı adları (A · FREN, B · EKRAN, C · EV) karar değil, **sonuç** anlatıyor. Yeni vizyonla çatışan tek yer burası.
3. **Gövde kararları bilerek bütün hayatlara dağıtılmış:** `p_answered`, `p_tea`, `k_texted`.
   - Ö: `k_texted` B'de Nuri'nin koşmasını (B1) ya da Derya'nın diz çökmesini belirler. Derya'nın işi nasıl bulduğunu da (B8, C3c) o belirler.
   - Bu nedenle **mevcut bir kartı kazanın nedeni yapmak, diğer hayatlardaki varyantları ulaşılamaz bırakır.**
   - Ayrıntı: [KARAR_VE_DALLANMA_HARITASI.md](KARAR_VE_DALLANMA_HARITASI.md) §2.

---

## 3. Alternatif hayatlar için doğal karar noktaları

Bir kararın yeni bir *hayat* açabilmesi için dört koşul öneriyorum:
1. Bir insanın hayatını yönlendiren bir seçim olmalı; refleks olmamalı.
2. İki tarafı da metinde dayanağı olan, farklı bir yaşam biçimine gitmeli.
3. Sonucu yalnızca yerel olmamalı; haftalara yayılmalı.
4. Mevcut varyantları ulaşılamaz bırakmamalı.

| Nokta | Kaynaktaki dayanak | Hayat açar mı? |
| --- | --- | --- |
| **K1 sonu: fikri nerede yazacak?** (D · MASA; **beklemede**) | [KAYNAK] Mert gece masada yazıyor (P9: `kapi.acik = true`, 03:00). K1'de evde, vardiyadan önce. Vardiya 23:00'te başlıyor (03). | **Evet [ÖNERİ]:** Evde hemen yazmak geç kalmaya götürür. Masada yazmak kavşağa hiç uğramamaya götürür. Kullanıcının "Eve git / Otelde kal" örneğinin bu hikâyedeki doğal karşılığı. |
| ~~**K2 sonu (23:20): yarım satır**~~ | [KAYNAK] "İlk defa bir şey akıyor." | **Revizyon 3'te kaldırıldı** (senin kararın): bitirilen satır kazanın doğrudan nedeni olmamalı. |
| **K1 içinde: Kaan'a söz** (Revizyon 3) | [KAYNAK] P2: Mert Kaan'a "Cevap yazmaz." K1: "Koyacağım." / "Üç yıldır koyacaksın." C2: "Abi yazdın mı?" A1: "bir karış". | **Evet [ÖNERİ]:** Söz, Kaan'la arasında o gece cevapsız bir şey bırakır. Kazayı K3 ile birlikte belirler (Revizyon 4). Söz kazanın nedeni değil, beş bağımsız halkanın yanındaki altıncıyı mümkün kılan iki karardan biri (3. belge §3.1; 9. belge §1). |
| **K3: telefonu almak** (Revizyon 4'te kök düzeyine çıkar) | [KAYNAK] K3 "Telefon şarjda."; K3a; A4, B1, B8, C3c, C6 `k_texted` varyantları. | **Evet [ÖNERİ]:** Telefonu eline alan Mert, Kaan'la arasındaki bekleyişi ya kapatır ya da yenisini açar. Kaza = `k_promised ≠ k_texted`. Bütün `k_texted` varyantları dört durumda da anlamlı kalır. |
| **Kazadan sonra: altı hafta neyle geçecek?** | [KAYNAK] B3 "laptopa... Açar." C1 "Mert çantayı kapının yanına koyar. Açmaz." | **Evet [ÖNERİ]:** B ile C'nin farkı zaten bir hayat kararı. Kaynak bunu metinde anlatıyor ama oyuncuya seçtirmiyor. |
| P3, P7, K3 | Bütün hayatlarda okunuyor | **Hayır.** İz olarak kalmalı (§2.4, gözlem 3). |
| A2, A13, B16, B17, C11, C13 | Finalde okunuyor; hayatın yönünü değiştiriyor | **Hayatın içinde dal açabilir [ÖNERİ].** Bugün 2–5 ekranda birleşiyor. Ayrıntı 3. belgede. |

---

## 4. Üç hayat nasıl ayrışıyor? [KAYNAK]

| | A · FREN | B · EKRAN | C · EV |
| --- | --- | --- | --- |
| Kaza | Yok. Tampon bir karış ötede. | Var: kaval kemiği, 6 hafta. | Var: aynısı. |
| Selim | Taksi (`a_taxi`): otobüs ve durak. Taksi yok: direk, el yarası; Sinop. | Ehliyeti bırakır; özür; kitap; Sinop. | Arabayı satar; Hatice'ye "Bu son"; kitap. |
| Derya | Bankada tahsilat; kendi dosyası; Mert'i "Lale Turizm" diye arar. | Boş kalan gece vardiyasına girer; "Kılıç", "Perşembe olur". | Aynı işe girer; Gülten'le gece konuşması. |
| Gülten | Ameliyat haberi Kaan'dan; narkoz. | Nuri'nin aramasıyla her şeyi bilir; oğlunun sesi canlı olduğu için gelmez. | Oğlunun sesi boş olduğu için gelir; 04:10'u onunla paylaşır. |
| Nuri | "Selim iyi mi?" | Kapıya ilan asar; geceleri masayı kendisi tutar; Gülten'i arar. | Aynısı; sonunda itiraf eder: "Gelmeyecek diyen bendim." |
| Kaan | Ameliyat haberi; Berlin. | Gece çizimleri; Berlin; borç. | İstanbul'dan gelir; başvuruyu Bora'yla gönderir. |
| Oyun (*Lobi*) | Dosya gönderilir ya da gönderilmez. | Bölüm 2 yüklenir (%87). | Çanta kapının yanında. "Senin üç satırını da koydum." |
| 04:10 | Telefon yüzü yukarı. | (motif olarak kayıtsız) | Mutfakta iki kişi aynı saati bekler. |

**Kilit ilişki [KAYNAK, 04 Z1]:** Boş vardiya, yani Mert'in yokluğu, Derya'nın masasını doğurur. Kaza yoksa (A) Derya otele çalışmak için girmez; Mert'le banka üzerinden kesişir.

## 5. Karakterler hayatlar arasında nasıl değişebilir?

**[KAYNAK] Değişmeyen çekirdek.** Her hayatta aynı; geçmişte kalmış:
- 21 yıl önceki doğum günü ve Nuri'nin "Gelmeyecek"i;
- 162 dekont;
- Selim'in gözleri ve gece yasağı;
- Mert'in babasının 04:10'da ölümü ve "İstanbul'daydım" yalanı;
- Kuyruk'un batışı ve kart borcu;
- Gülten'in ameliyatının tarihi (H4 pazartesi);
- Derya'nın çeviri teslimi (H6 cuma);
- Selim'in Sinop'a gitme kararının nedeni (01).

**[KAYNAK] Değişen kabuk:** Kim neyi öğreniyor, kim kime ne söylüyor, kim nerede çalışıyor, kim kiminle aynı odada.

**[YORUM]:** Yeni hayatlar çekirdeğe dokunmadan yalnızca kabuğu değiştirmeli. Ayrıntı: [KARAKTERLERIN_ALTERNATIF_HAYATLARI.md](KARAKTERLERIN_ALTERNATIF_HAYATLARI.md).

## 6. Final yeni mimaride nerede durur?

**[KAYNAK]:**
- Son Perşembe, üç hayatın **hepsinin** yaşanmasını gerektirir.
- F1, A'nın; F2, B'nin; F3, C'nin bayraklarını okur. F4 üçünü birden okur.
- F6 sabittir ve "Üç hayatta" der.
- Boş Vardiya, 0.4'ün Son Tren sayımına girmez (`"finale": false`).

**[ÖNERİ]:** Final ağacın sonu değil, ağacın **kökündeki üç kolun buluştuğu yer** olarak kalmalı:
- Üç kolun her biri en az bir kez yaşandığında açılır; bugünkü koşulun aynısı.
- Sonra ağaç büyümeye devam eder.
- Ayrıntı: [HAYAT_AGACI_MIMARISI.md](HAYAT_AGACI_MIMARISI.md) §6.

## 7. Mevcut motorun hayat kavramı [KAYNAK: kod]

- Bir hayat bir kez yaşanır. `GameManager`, yaşanmış kapıyı bir daha açmaz: "Yaşanan bir hayatın kapısı bir daha açılmaz."
- Bayraklar hayat başına **düz** bir sözlükte tutulur. Hayatlar yalnızca adlandırmayla ayrılır:
  - `a_` / `b_` / `c_` önekleri;
  - B ve C'deki `d_stayed` çakışması için `d_b_stayed` / `d_c_stayed` yeniden adlandırması.
- Tek kayıt yuvası vardır (`user://save.json`, sürüm 1). `life_flags` yalnızca hayat **bittiğinde** yazılır.
- Hub en fazla üç seçenek gösterir. BV finali tek ve sabittir.

**Sonuç [YORUM]:** Motor "bir hayat = bir kapı = bir kez" varsayımıyla kurulmuş. Hayat Ağacı için şunlar gerekiyor:
- hayatı kapıdan ayırmak;
- aynı kökten birden fazla hayatı ayrı ayrı saklamak;
- bir çatala geri dönebilmek.

Ayrıntı: [TEKNIK_SISTEM_ONERISI.md](TEKNIK_SISTEM_ONERISI.md).

**Revizyon 2 notu:** Senin kararınla (V-1) bu kilit Boş Vardiya'da ve 0.4 hayatlarında kalkıyor. Teknik karşılığı: [TEKNIK_SISTEM_ONERISI.md](TEKNIK_SISTEM_ONERISI.md) §3–5.

## 8. Mert'in oyunu ile koridor arasında kaynakta zaten duran tohumlar [KAYNAK + YORUM]

Senin kararın (V-2): Mert'in oyunu, oyuncunun elindeki THE UNCHOSEN. Kaynakta bu bağ söylenmiyor, ama iki tarafta da tohumları var:

| BV [KAYNAK] | Koridor / 0.4 [KAYNAK] | [YORUM] |
| --- | --- | --- |
| P1: *Lobi_son_SON*, bir lobi, bir masa, kimsenin girmediği bir kapı | Kapılarla dolu bir koridor; aralanan, basılı tutularak girilen kapılar | Tek kapılı lobi, kapılı bir koridora dönüşebilir. |
| K1: Kaan, "Bir oda, bir koridor, bir kedi." | Koridor | Kapının arkasına konacak şeylerden biri "bir koridor" |
| P9: `kapi.acik = true` | Aralanan kapılar | — |
| K4: ıslak asfalt, sarı ışık, korna yarıda kesilir | 200 TL: "Motor sesi. Bir klakson. Yağmur camlara vuruyor." Kırmızı ışık. | Kavşak |
| B12: *Ayıcık ile Gece Treni*: "Gece treni her istasyonda bir dakika durur." | Son Tren: peron, açık kapılar. "Bin" ya da "Vazgeç". | Kitaptaki ayıcık her istasyonda inip inmemeye karar verir. |
| B14b: kitabın son sayfasındaki mektup | Son Mektup | Geç kalmış bir babanın sözü |
| Babanın gecesi: 02:00 arama, 04:10 | Bekleme Salonu (girilemez): "Bir kadın telefonunu elinde çevirip duruyor. Arayamıyor." | Mert'in bitiremediği kapı |
| 01 §7: "uzak bir otogar anonsu" | Son Tren'in sesi: "Bir anons." | Bible'ın izin verdiği tek temas zaten bir anonstu. |
