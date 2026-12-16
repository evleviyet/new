# BOŞ VARDİYA — Seçim noktaları ve seçenekler
*Revizyon 02.2 · `06_SCENES.md`'den otomatik çıkarıldı; metinler değiştirilmedi.*

Oyunda iki tür seçim var:
- **Kart (KART):** İki seçenek: ◀ sol, ▶ sağ. Seçenek bir bayrak yazabilir (`→ bayrak`) ve sonraki ekranı belirler (`⇢ X`).
- **Kapı seçimi (DALLANMA, K5):** Üç hayattan biri seçilir. Yaşanmış kapı bir daha seçilemez.

Toplam **26 kart** ve **1 kapı seçimi** var.

## 1. Özet tablo

| # | Ekran | Bölüm | Başlık | Ekranın görünme koşulu | Seçenek | Yazdığı bayrak | Sonraki ekran |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | P3 | PROLOG | ANNEM | — | ◀ **Sonra ararım** | — | P3b |
| 1 | P3 | PROLOG | ANNEM | — | ▶ **Aç** | `p_answered` | P3a |
| 2 | P7 | PROLOG | Saat | — | ◀ **Bir çay götür** | `p_tea` | P7a |
| 2 | P7 | PROLOG | Saat | — | ▶ **"On bir buçuk."** | — | P8 |
| 3 | K3 | KIRILMA | Geç kaldın | — | ◀ **Kask, anahtar, kapı** | — | K4 |
| 3 | K3 | KIRILMA | Geç kaldın | — | ▶ **Nuri Bey'e yaz** | `k_texted` | K3a |
| 4 | A2 | A · FREN | Anahtar | — | ◀ **"Bir şey olmadı amca. İyi geceler."** | — | A3b |
| 4 | A2 | A · FREN | Anahtar | — | ▶ ⟨¬p_tea⟩ **"Arabayı bırakın. Taksi çağırayım."** / ⟨p_tea⟩ **"Gözleriniz görmüyor, değil mi? Taksi çağırayım."** | `a_taxi` | A3a |
| 5 | A9 | A · FREN | Kendi dosyası | — | ◀ **"Ulaşılamadı" yaz** | — | A9b |
| 5 | A9 | A · FREN | Kendi dosyası | — | ▶ **Banu Hanım'a git** | `d_a_told` | A9a |
| 6 | A11 | A · FREN | Senaryo | — | ◀ ⟨d_a_told⟩ **"Yapılandırma hakkınız var. Ben de bugün dilekçe verdim."** / ⟨¬d_a_told⟩ **"Size bir şey söyleyeyim: yapılandırma diye bir şey var."** | `d_a_helped` | A11a |
| 6 | A11 | A · FREN | Senaryo | — | ▶ **Senaryoyu oku** | — | A11b |
| 7 | A13 | A · FREN | Pazartesi | — | ◀ **Nuri Bey'den izin iste** | `a_went` | A13a |
| 7 | A13 | A · FREN | Pazartesi | — | ▶ **Ara, para gönder** | — | A13b |
| 8 | A14 | A · FREN | Narkoz | a_went | ◀ **"İstanbul'daydım anne."** | — | A14b |
| 8 | A14 | A · FREN | Narkoz | a_went | ▶ **"Üç saat ötedeydim. Bir otelin masasında. Telefon yüzüstüydü."** | `a_truth` | A14a |
| 9 | A17 | A · FREN | Durak · Dördüncü hafta, perşembe, 23:40 | ¬a_taxi | ◀ **Kitap çekmecede kalsın** | — | A17b |
| 9 | A17 | A · FREN | Durak · Dördüncü hafta, perşembe, 23:40 | ¬a_taxi | ▶ **Kitabı karşıya götür** | `a_book` | A17a |
| 10 | A19-T | A · FREN | Otobüs | a_taxi | ◀ **"Evet, 74."** | — | A19-Tb |
| 10 | A19-T | A · FREN | Otobüs | a_taxi | ▶ **"Baba. Benim, Derya."** | `d_a_named` | A19-Ta |
| 11 | A19-N | A · FREN | Döner kapı | ¬a_taxi ∧ ¬a_book | ◀ **Eve dön** | — | A19-Nb |
| 11 | A19-N | A · FREN | Döner kapı | ¬a_taxi ∧ ¬a_book | ▶ **İçeri gir, sor** | `d_a_asked` | A19-Na |
| 12 | A19-B | A · FREN | Numara | a_book ∨ d_a_asked | ◀ **Ara** | `d_a_called` | A19-Ba |
| 12 | A19-B | A · FREN | Numara | a_book ∨ d_a_asked | ▶ **Kaydet, arama** | — | A19-Bb |
| 13 | A20 | A · FREN | MERT · Beşinci hafta, perşembe | — | ◀ **"Bu sefer de olmadı."** | — | A20b |
| 13 | A20 | A · FREN | MERT · Beşinci hafta, perşembe | — | ▶ **Olduğu kadarını gönder** | `a_sent` | A20a |
| 14 | B6 | B · EKRAN | Kulaklık · İkinci hafta, gece 02:00 | — | ◀ **"Hı hı anne."** | — | B6b |
| 14 | B6 | B · EKRAN | Kulaklık · İkinci hafta, gece 02:00 | — | ▶ **Kulaklığı çıkar** | `b_heard` | B6a |
| 15 | B13 | B · EKRAN | Yaka kartı | — | ◀ **Fotoğrafı çek, sus** | — | B13b |
| 15 | B13 | B · EKRAN | Yaka kartı | — | ▶ **"Durakta. Daha gitmedi."** | `b_told` | B14 |
| 16 | B14 | B · EKRAN | DERYA · Durak, 23:42 | b_told | ◀ **Yanında dur, hiçbir şey deme** | — | B14b |
| 16 | B14 | B · EKRAN | DERYA · Durak, 23:42 | b_told | ▶ **"Baba."** | `d_b_named` | B14a |
| 17 | B16 | B · EKRAN | Borç | — | ◀ **"Tamam."** | `b_shared` | B16a |
| 17 | B16 | B · EKRAN | Borç | — | ▶ **"Benim borcum."** | — | B16b |
| 18 | B17 | B · EKRAN | Lobi · Beşinci hafta | — | ◀ **Kitabı çıkar. Onların.** | `b_left_out` | B17a |
| 18 | B17 | B · EKRAN | Lobi · Beşinci hafta | — | ▶ **Kalsın, isimleri değiştir** | `b_used` | B17b |
| 19 | B18 | B · EKRAN | DERYA · Beşinci hafta | — | ◀ **"Bankada kalıyorum."** | — | B18b |
| 19 | B18 | B · EKRAN | DERYA · Beşinci hafta | — | ▶ **"Kabul."** | `d_stayed` | B18a |
| 20 | C3 | C · EV | Telefon · Birinci hafta, cuma | — | ◀ **"Evin önünde."** | — | C3b |
| 20 | C3 | C · EV | Telefon · Birinci hafta, cuma | — | ▶ **"Otogarın orada."** | `c_half` | C3a |
| 21 | C7 | C · EV | Gece üç | — | ◀ **"Para lazım."** | — | C7b |
| 21 | C7 | C · EV | Gece üç | — | ▶ **Anlat** | `d_c_opened` | C7a |
| 22 | C10 | C · EV | Çanta | — | ◀ **Çantayı aç, göster** | `c_showed` | C10a |
| 22 | C10 | C · EV | Çanta | — | ▶ **"İş şeyleri, anne."** | — | C10b |
| 23 | C11 | C · EV | Örgü · Ertesi akşam | — | ◀ **"Anne, şirket yok."** | `c_confessed` | C11a |
| 23 | C11 | C · EV | Örgü · Ertesi akşam | — | ▶ ⟨c_showed⟩ **"Bir süre, anne."** / ⟨¬c_showed⟩ **"Bekliyorlar."** | — | C11b |
| 24 | C13 | C · EV | Otogar, 23:30 | — | ◀ **Gişeye git, bir bilet al** | `c_went` | C13a |
| 24 | C13 | C · EV | Otogar, 23:30 | — | ▶ **"Ameliyattan sonra gelirim."** | — | C13b |
| 25 | C15 | C · EV | DERYA · Üçüncü hafta, perşembe, 23:40 | — | ◀ **"Veririm."** | — | C15b |
| 25 | C15 | C · EV | DERYA · Üçüncü hafta, perşembe, 23:40 | — | ▶ **"Baba. Gelen benim."** | `d_c_named` | C15a |
| 26 | C16 | C · EV | DERYA · Beşinci hafta | — | ◀ **"Bankada kalıyorum."** | — | C16b |
| 26 | C16 | C · EV | DERYA · Beşinci hafta | — | ▶ **"Kabul."** | `d_stayed` | C16a |

## 2. Kapı seçimi (K5)

Oyuncu kapıları istediği sırayla açar. Oyun verisindeki karşılığı:

| Düğme | Açıklama satırı (06'dan) | Görünme koşulu | Gittiği ekran |
| --- | --- | --- | --- |
| FREN | A · FREN: Mert frene basar. Zamanında. | ⟨¬a_done⟩ | A0 |
| EKRAN | B · EKRAN: Mert frene basar. Geç. Sonra bir yatak, bir ekran. | ⟨¬b_done⟩ | B0 |
| EV | C · EV: Mert frene basar. Geç. Sonra bir yatak, bir pencere. | ⟨¬c_done⟩ | C0 |
| *(düğme yok)* | — | üç kapı da yaşandıysa | F0 |

## 3. Her seçim noktası, belgedeki tam hâliyle

Kartın sorusu, koşullu satırları ve seçenekleri aşağıda `06_SCENES.md`'deki gibidir.

### PROLOG — Bir önceki perşembe

**[P3] KART · ANNEM**
> Telefon yine titrer. Bu sefer arama.
> **ANNEM**
> Bu hafta dördüncü kez.

- ◀ **Sonra ararım** ⇢ P3b
- **Aç** ▶ → `p_answered` ⇢ P3a

**[P7] KART · Saat**
> 23:30. Adam bileğine bakar, sonra duvara, sonra Mert'e.
> — Saat kaç oldu evlat? Gözlüğümü unutmuşum.
> Duvardaki saat tam karşısında.

- ◀ **Bir çay götür** → `p_tea` ⇢ P7a
- **"On bir buçuk."** ▶ ⇢ P8

### KIRILMA — Kavşak

**[K3] KART · Geç kaldın**
> Vardiya 23:00'te başladı. Nuri Bey masada, paltosu üstünde, bekliyor.
> Telefon şarjda. Kask kapının yanında.

- ◀ **Kask, anahtar, kapı** ⇢ K4
- **Nuri Bey'e yaz** ▶ → `k_texted` ⇢ K3a

**[K5] DALLANMA · Kavşak** ✎
> Her şey durur.
> Farın ışığı. Havada asılı kalmış yağmur. Kaldırımdan yola ilk adımını atmış, elinde zarf tutan bir kadın.
> Direksiyona eğilmiş yaşlı bir adam. Perşembe amcası.
> Kavşağın ortasında üç kapı var.

- **A · FREN:** Mert frene basar. Zamanında.
- **B · EKRAN:** Mert frene basar. Geç. Sonra bir yatak, bir ekran.
- **C · EV:** Mert frene basar. Geç. Sonra bir yatak, bir pencere.

*Oyuncu kapıları istediği sırayla açar. Her kapıdan önce K5'in kısa hâli (son satır ve üç kapı) görünür.*

### A · FREN — Kaza olmadı

**[A2] KART · Anahtar**
> Adamın elleri titriyor. Anahtar hâlâ elinde.
> ⟨p_tea⟩ Mert bir hafta önceki çayı hatırlar: bardağı bulmak için sehpanın üstünde gezinen el.
> ⟨¬p_tea⟩ Adam arabanın kapısını bulmak için elini iki kez uzatır.

- ◀ **"Bir şey olmadı amca. İyi geceler."** ⇢ A3b
- ▶ ⟨¬p_tea⟩ **"Arabayı bırakın. Taksi çağırayım."** / ⟨p_tea⟩ **"Gözleriniz görmüyor, değil mi? Taksi çağırayım."** → `a_taxi` ⇢ A3a

**[A9] KART · Kendi dosyası**
> Sistem, bu numarayı atlamak için bir gerekçe istiyor.

- ◀ **"Ulaşılamadı" yaz** ⇢ A9b
- **Banu Hanım'a git** ▶ → `d_a_told` ⇢ A9a

**[A11] KART · Senaryo** ✚

- ◀ ⟨d_a_told⟩ **"Yapılandırma hakkınız var. Ben de bugün dilekçe verdim."** / ⟨¬d_a_told⟩ **"Size bir şey söyleyeyim: yapılandırma diye bir şey var."** → `d_a_helped` ⇢ A11a
- **Senaryoyu oku** ▶ ⇢ A11b

**[A13] KART · Pazartesi** ✎
> Ameliyat pazartesi sabahı, Eskişehir'de. Pazar ve pazartesi geceleri vardiya var.
> ⟨d_a_helped⟩ Geçen çarşamba şubeye gitti; cuma onay geldi. Bu ay ödeme yok, maaşın tamamı elinde. Bilet parası var.
> ⟨¬d_a_helped⟩ Kart bloke. Bilet için Nuri Bey'den avans istemesi gerekecek. Avans istemek, izin istemekten zor.

- ◀ **Nuri Bey'den izin iste** → `a_went` ⇢ A13a
- **Ara, para gönder** ▶ ⇢ A13b

**[A14] KART · Narkoz** *(a_went)* ✚

- ◀ **"İstanbul'daydım anne."** ⇢ A14b
- **"Üç saat ötedeydim. Bir otelin masasında. Telefon yüzüstüydü."** ▶ → `a_truth` ⇢ A14a

**[A17] KART · Durak · Dördüncü hafta, perşembe, 23:40** *(¬a_taxi)*
> Koltuk boş. Adam artık gelmiyor.
> Durakta yine o kadın var. Dört hafta önce kavşakta elini ağzına götüren kadın.
> Otobüsleri birer birer kaçırıyor.
> Kitap çekmecede.

- ◀ **Kitap çekmecede kalsın** ⇢ A17b
- **Kitabı karşıya götür** ▶ → `a_book` ⇢ A17a

**[A19-T] KART · Otobüs** *(a_taxi)*
> — Kızım, gelen 74 mü? Göremedim.
> *Kızım.* Herkese böyle diyor.

- ◀ **"Evet, 74."** ⇢ A19-Tb
- **"Baba. Benim, Derya."** ▶ → `d_a_named` ⇢ A19-Ta

**[A19-N] KART · Döner kapı** *(¬a_taxi ∧ ¬a_book)*
> İçeride genç bir resepsiyonist.
> Yirmi bir yıldır o kapıdan girmedi.

- ◀ **Eve dön** ⇢ A19-Nb
- **İçeri gir, sor** ▶ → `d_a_asked` ⇢ A19-Na

**[A19-B] KART · Numara** *(a_book ∨ d_a_asked)*
> Gece yarısı. Kitabın son sayfası. Titrek bir el yazısıyla bir numara: 0368...

- ◀ **Ara** → `d_a_called` ⇢ A19-Ba
- **Kaydet, arama** ▶ ⇢ A19-Bb

**[A20] KART · MERT · Beşinci hafta, perşembe** ✎
> **KAAN:** Abi, gelecek cuma son gün. Bir şey söyleyeyim: Berlin'den teklif var. Fon çıkmazsa gidiyorum.
> *Lobi_son_SON*'da hâlâ o üç satır var. Bir de kaza gecesi başlanmış yarım bir sahne: *masada başka biri.*

- ◀ **"Bu sefer de olmadı."** ⇢ A20b
- **Olduğu kadarını gönder** ▶ → `a_sent` ⇢ A20a

### B · EKRAN — Kaza oldu, oyunu yaptı

**[B6] KART · Kulaklık · İkinci hafta, gece 02:00**
> Kod yüzlerce satırı buluyor. Kulaklıkta Kaan'ın gönderdiği müzik.
> Telefon hoparlörde, annesi konuşuyor. Mert arada bir "hı hı" diyor.
> — ...pazartesi... sabah yedide yatış... sen gelme, Nermin teyzen gelir...

- ◀ **"Hı hı anne."** ⇢ B6b
- **Kulaklığı çıkar** ▶ → `b_heard` ⇢ B6a

**[B13] KART · Yaka kartı**
> Kitap masada açık kalmış. İlk sayfada: *Derya'ya, altı yaşına. Babası.*
> Mert yaka kartına bakar, sonra kızın yüzüne. Kız kitaba bakıyor ama dokunmuyor.
> Pencereden durak görünüyor. Bir adam. 74'ün gelmesine dört dakika var.

- ◀ **Fotoğrafı çek, sus** ⇢ B13b
- **"Durakta. Daha gitmedi."** ▶ → `b_told` ⇢ B14

**[B14] KART · DERYA · Durak, 23:42** *(b_told)*
> Derya ona bakar. "Nereden biliyorsun?" demez.
> Kitabı ve çantasındaki zarfı alır, masayı bırakıp çıkar.
> Durakta babası direğe yaslanmış, gelen otobüsün numarasını seçmeye çalışıyor.

- ◀ **Yanında dur, hiçbir şey deme** ⇢ B14b
- **"Baba."** ▶ → `d_b_named` ⇢ B14a

**[B16] KART · Borç** ✚
> Kaan telefonunu uzatır. Banka uygulaması açık.
> — Yarısını ben yatırıyorum. Ben de oradaydım abi.

- ◀ **"Tamam."** → `b_shared` ⇢ B16a
- **"Benim borcum."** ▶ ⇢ B16b

**[B17] KART · Lobi · Beşinci hafta** ✎
> *Lobi*'nin ikinci bölümü neredeyse bitti: masada çeviri yapan bir resepsiyonist, koltukta yaşlı bir adam, bir çocuk kitabı.
> Kaan görüntülü aramada ekranı uzun süre izler.
> — Bu çok iyi. Nereden buldun?
> Gerçek bir şeyi koyarsa oyun iyi olacak. Mert bunu biliyor. Bunu bilmek hoşuna gitmiyor.

- ◀ **Kitabı çıkar. Onların.** → `b_left_out` ⇢ B17a
- **Kalsın, isimleri değiştir** ▶ → `b_used` ⇢ B17b

**[B18] KART · DERYA · Beşinci hafta** ✎
> Aynı hafta iki zarf. Gece masasında erken biten denemeye yayınevinden: *Kabul edilmiştir.* Nuri Bey'den: kadrolu gece resepsiyonistliği.
> — Mert dönmeyecek mi?
> — Bacağını bilmem. Sen titizsin. Perşembeleri masa boş kalmasın.
> Bankada amiri ikinci kez uyardı: *Ekranın başında uyuyorsun.*
> ⟨d_b_named⟩ Pazar günleri Sinop'tan bir telefon geliyor.

- ◀ **"Bankada kalıyorum."** ⇢ B18b
- **"Kabul."** ▶ → `d_stayed` ⇢ B18a

### C · EV — Kaza oldu, oyunu yapmadı

**[C3] KART · Telefon · Birinci hafta, cuma** ✎
> Yeni telefon. İlk arayan annesi. Mert açar; başka yapacak işi yok. Bir saat konuşurlar. Sesi boş; bunu kendisi de duyuyor.
> — Küçük bir kaza geçirdim anne. Bacak.
> — Kaza nerede oldu oğlum?

- ◀ **"Evin önünde."** ⇢ C3b
- **"Otogarın orada."** ▶ → `c_half` ⇢ C3a

**[C7] KART · Gece üç**
> Gülten odaya çıkmamış. Pencerenin yanındaki koltukta oturuyor, perşembe amcasının koltuğunda. Bilmiyor.
> Derya iki çay koyar, birini götürür.
> — Sen niye gece çalışıyorsun kızım? Gündüz de çalışıyorsun, belli.

- ◀ **"Para lazım."** ⇢ C7b
- **Anlat** ▶ → `d_c_opened` ⇢ C7a

**[C10] KART · Çanta** ✚

- ◀ **Çantayı aç, göster** → `c_showed` ⇢ C10a
- **"İş şeyleri, anne."** ▶ ⇢ C10b

**[C11] KART · Örgü · Ertesi akşam** ✎
> Televizyonun sesi kısık. İkisi de dün geceden beri saatten söz etmedi. Annesi, alçının ucundan taşan parmaklar için çorap örüyor.
> ⟨c_showed⟩ — O masada dört yıl mı oturdun?
> ⟨¬c_showed⟩ — İşe ne zaman dönersin? Şirket bekliyor mu?

- ◀ **"Anne, şirket yok."** → `c_confessed` ⇢ C11a
- ▶ ⟨c_showed⟩ **"Bir süre, anne."** / ⟨¬c_showed⟩ **"Bekliyorlar."** ⇢ C11b

**[C13] KART · Otogar, 23:30**
> Son otobüs 23:59'da. Mert alçılı bacağıyla annesini perona kadar getirdi.
> Annesinin bileti cebinde. Mert'in cebinde bir şey yok.

- ◀ **Gişeye git, bir bilet al** → `c_went` ⇢ C13a
- **"Ameliyattan sonra gelirim."** ▶ ⇢ C13b

**[C15] KART · DERYA · Üçüncü hafta, perşembe, 23:40** ✎
> Babası masaya gelir, kitabı bırakır.
> — Kızım, Sinop'a gidiyorum. Gelirse verirsiniz.
> — Kim gelirse?
> — Gelen.
> ⟨d_c_opened⟩ Kulağında Gülten Hanım'ın sesi: *Sen de, kızım.*
> Babası döner kapıya yürüyor.

- ◀ **"Veririm."** ⇢ C15b
- **"Baba. Gelen benim."** ▶ → `d_c_named` ⇢ C15a

**[C16] KART · DERYA · Beşinci hafta** ✎
> Aynı hafta iki zarf: yayınevinden *kabul*, Nuri Bey'den bir sözleşme.
> — Perşembeleri 214'ü kimseye verme. Nedenini biliyorsun.
> — Babam.
> — Bir de ben. O gece annene "Gelmeyecek" diyen bendim. Bir saat sonra geldi.
> ⟨d_c_opened⟩ Annesine her şeyi anlatmıştı. Annesi ağlamış, kızmış, sonra çay koymuştu.

- ◀ **"Bankada kalıyorum."** ⇢ C16b
- **"Kabul."** ▶ → `d_stayed` ⇢ C16a
