# 3 · Karar ve Dallanma Haritası

*Revizyon 4. Kaza Ç2 · Söz ile K3'ün birlikte belirlediği bir zincirden doğar (§3.1; 9. belge §1). Ç3 ölçüldü (§3.4); Derya'nın B ve C'si kendi olaylarıyla ayrışır (§3.5). D ve E beklemede.*

*Revizyon 5: Dört akışın sahne gerekçesi 10. belge §1'de. Derya'nın B ve C'sinin nedensel haritası (kararlar, ilişkiler, sonraki hayat) 10. belge §3'te. A'daki kapalı an A20'nin metni ile kararı arasında.*

*Her karar için neden ve sonuç:*
- *hangi kararın hayat, hangisinin dal, hangisinin ince dal olduğu;*
- *Mert'in oyununun hangi kararlarla büyüdüğü.*

***[KAYNAK]** mevcut metin, **[ÖLÇÜM]** veri üzerinde ölçüm, **[ÖNERİ]** onay bekleyen tasarımdır.*

## 1. Bugünkü harita [KAYNAK + ÖLÇÜM]

```
GÖVDE ── P3 ── P7 ── K1 ── K2 ── K3 ── K4 ── K5 ═╦═ A (A2 A9 A11 A13 A14 A17 A19-* A20) ═╗
                                                 ╠═ B (B6 B13 B14 B16 B17 B18)            ╠═ FİNAL (üçü yaşanınca)
                                                 ╚═ C (C3 C7 C10 C11 C13 C15 C16)         ╝
```
- K5'te oyuncu kapıyı, yani olayı, seçiyor.
- Kartlar 1–5 ekran ayrışıp yola dönüyor (1. belge §2.3).

**Bugünkü içerikteki farklı karar yolları [ÖLÇÜM]** (bütün kombinasyonlar tek tek gezilerek):

| Hayat | Hayatın içindeki farklı yollar | Gövde dahil (P3 × P7 × K3) |
| --- | --- | --- |
| A · FREN | 168 | 1.344 |
| B · EKRAN | 48 | 384 |
| C · EV | 128 | 1.024 |
| **Toplam** | **344** | **2.752** |

Her karar dönülebilir olunca (senin kararın) ağaç bugünkü içerikle bile 2.752 ayrı yol taşıyor. Bu yüzden ağaç **kalınlığa göre** çizilir (§4): her yol kayıtlı ve dönülebilir, ama harita okunur kalır.

## 2. Kaza neden mevcut bir karta bağlanamıyor? [ÖLÇÜM]

| Bayrak | A | B | C |
| --- | --- | --- | --- |
| `k_texted` (K3) | A4 (2) | B1 (5), B8 (2), B10 (2) | C3c (1), C6 (2) |
| `p_tea` (P7) | A2 (3) | B2 (1), B11 (2) | — |
| `p_answered` (P3) | A12 (2) | B6a (4) | C12 (2) |

Bu bayraklardan biri kazayı belirleseydi, bir tarafın varyantları kazalı ya da kazasız hayatlarda hiç görünmezdi:
- `k_texted` kazayı önleseydi, B ve C'de bayrağın açık tarafına ait yaklaşık beş satır ölü kalırdı:
  - Nuri'nin terlikle koşması (B1);
  - ilanın otelin kapısında görülmesi (B8);
  - "Ben Mert. Burada çalışıyordum." (B10).
- `p_tea` kazayı önleseydi, "Saat kaç diye sormuştu" (B2) ve "Çayı getiren çocuk. Sen misin?" (B11) kaybolurdu.

**[ÖNERİ]:** Kaza, kendi bayrağı olan **yeni** bir karttan (Ç2) doğar. Mevcut hiçbir satır kaybolmaz.

## 3. Önerilen harita

```
AÇILIŞ KORİDORU (tek ışıklı kapı)
 │
GÖVDE (P0–P9, K0)                                              ince dallar: P3, P7
 └─ Ç2 · Söz (K1, Kaan'a cevap) ── K1 sonu ── K2 ── K3 · Geç kaldın (kök düzeyi, Ç2 ile birlikte)
      │
      │   kaza = k_promised ≠ k_texted
      ├─ "Koyacağım." + kask                ─→ K4 (telefon susar)  ─→ A · FREN   ⇢ kapalı oyun anı (A20 içinde)
      ├─ söz + Nuri'ye ve Kaan'a yaz        ─→ K4 (telefon susar)  ─→ A · FREN       ├─ A2 · anahtar / taksi
      │                                                                              └─ A13 · ameliyat / para
      ├─ "Koyacağım." + Nuri'ye yaz, foto   ─→ K4 (telefon titrer) ─→ B1 (ortak çarpışma)
      └─ söz + kask                         ─→ K4 (telefon titrer) ─→ B1
                                                                       └─ Ç3 · altı hafta
                                     ├─ yazı ─→ B · EKRAN   ⇢ iç koridor: YK → 200 TL → SM
                                     │           ├─ B16 · borç       (200 TL yapılır)
                                     │           ├─ B17 · Lobi       (SM, Son Tren, otel kapısı)
                                     │           └─ Derya: B14c · Liste (öneri, K-26)
                                     └─ sessizlik ─→ C · EV ⇢ kapalı oyun anı (C10a, c_showed); "üç satır"
                                                  ├─ C11 · itiraf
                                                  ├─ C13 · otogar
                                                  └─ (Zarf geri çekildi, V-20)
SON PERŞEMBE ← A, B, C kollarının her birinde ≥ 1 tamamlanmış yaşanış

BEKLEMEDE (haritada ve akışta yok): Ç1 · D · MASA, Ç0 · E · YOL (§7)
```

### 3.1 Kök çatalları: neden ve sonuç

| | Ç2 · Söz (K3 ile birlikte) | Ç3 · Altı hafta |
| --- | --- | --- |
| **Yer** | K1'in içinde: Kaan "Kapının arkasına bir şey koy artık" der; Mert'in cevabı karttır. | B1'den sonra, B2/C1'den önce |
| **Ne tür karar** | Üç yıldır cevap yazmayan Mert ilk kez birine söz verecek mi? [KAYNAK] P2: "Cevap yazmaz." | Altı hafta: yazı mı, sessizlik mi? |
| **Taraflar** (işlev; metin yazılmadı) | ◀ **"Koyacağım."** Bugünkü satır; Kaan: "Üç yıldır koyacaksın." Bayrak yok. ▶ **Bu gece göndereceğine söz verir.** `k_promised` | Laptop açılır ya da çanta kapıda kalır. |
| **Doğrudan sonuç** | Yok. Fikir, yazı ve geç kalış iki tarafta da aynıdır. | B3 "Açar." / C1 "Açmaz." |
| **Gecikmeli sonuç** | Tek başına yok. K3 ile birlikte: söz ile K3 "uyuşmazsa" Kaan 23:39'da yazar, telefon sarı ışıkta titrer, yarım saniye, çarpışma. "Uyuşursa" telefon yolda susar; kıl payı (9. belge §1). | Yazı: oyun, Kaan, iç koridor. Sessizlik: boş ses, annesi, ev. |
| **Oyuna etkisi** | Kaza: oyun mümkün (B) ya da yok (C). Kıl payı: oyun yarım (A). | Yazı: kapılar yapılır. Sessizlik: yalnızca adlar. |
| **Başkalarına** | Selim'in ehliyeti, Derya'nın işi, Nuri'nin araması; ya da Selim'in anahtarı, Derya'nın tahsilatı | Gülten gelmez (B4) ya da gelir (C4). |
| **Dayanak** | P2, K1, K4, C2, A1, B3, P8 [KAYNAK] | B3, C1, F3 [KAYNAK] |
| **Yeni metin** | 1 kart (bir etiket, Kaan'ın bir satırı). K3a'ya iki koşullu işlev satırı. K4'e kaynakta zaten duran "Telefon titrer." cümlesi, `k_promised ≠ k_texted` koşuluyla. | 1 kart |

**Kazanın olay zinciri [ÖNERİ · K-01, Revizyon 4]:** Dört durumun ayrıntılı zincirleri, sonraki ekranlarla tutarlılık tablosu ve elenen kurallar: 9. belge §1.

| # | Halka | Kaynak | Kararlara bağlı mı? |
| --- | --- | --- | --- |
| 1 | Yağmur, ıslak asfalt | P4, K4 | Hayır |
| 2 | Fikir gelir, yazı akar, saat kaçar | K1, K2 | Hayır: her hayatta |
| 3 | Geç kalır; "Geçerim," gaz verir. | K3, K4 | Hayır: her hayatta |
| 4 | Selim her perşembe 23:40'ta otelden çıkar. Gözleri görmüyor. | P6–P8; A2; B2 "Görmedim." | Hayır |
| 5 | Derya karşıya geçmek üzere | P8b "Gelecek perşembe karşıya geçecek."; K5 | Hayır |
| 6 | Kaan yazar. Telefon cepte titrer. Mert yarım saniye bakar. | C2 (mesaj kaynakta var); P2 ve BV kapısı "Telefon titrer." | **Ç2 ve K3 birlikte.** Söz verip telefona dokunmadan çıkarsa Kaan sözü sorar. Söz vermeden Nuri'ye yazarken Kaan'a defterin fotoğrafını gönderirse Kaan cevap verir. Söz verip Kaan'a da yazarsa cevap kapıda gelir; yolda telefon susar. Hiçbir şey beklenmiyorsa telefon susar. |

- **Kaynakla tutarlılık [KAYNAK]:**
  - A1: Tampon "dizinden bir karış ötede durur". Kaza ile kıl payı arasındaki fark zaten yarım saniyedir.
  - C2: Kırık ekranda "Abi yazdın mı? / Abi? / Tamam, önce iyileş." Söz verilmiş bir gecede sözün sorusu; söz verilmemiş bir gecede fotoğrafa gelen soru ("Sahneyi yazdın mı?").
  - B3, C1: Telefonun ekranı kazada kırılmış.
  - A20: A'da Mert dosyayı haftalar sonra gönderebilir ("Olduğu kadarını gönder"). [YORUM] Söz verilmişse ertelenmiş bir sözün tutulması; verilmemişse ilk gönderme.
- **Ölü satır yok:** `k_promised` yeni bir bayrak. P3, P7 ve K3'ün bütün varyantları üç hayatta da görünmeye devam eder (§2). Kural `k_texted`'in iki değerini de iki sonuca dağıttığı için §2'deki "K3'e bağlarsak beş satır ölür" sorunu doğmaz.

**Ç2'nin okunma riski ve önlemleri (R4):**
- **Risk:** "Söz vermek kazaya yol açar", "Nuri'ye haber vermek kazaya yol açar" ya da "telefona bakmak" dersi gibi okunması.
- **Önlemler:**
  - Kart zaman, yol ya da telefon söylemez.
  - K4'te yalnızca kaynakta zaten var olan bir cümle eklenir. Hiçbir ekran mesajla kazayı bağlamaz.
  - Söz verilen kollar ceza değildir: B'de bir şey biter; C'de bir oda gerçeği paylaşır.
  - Söz verilmeyen kol ödül değildir. Teması: "Hiçbir şey olmadı. Borç, yalan ve gece aynen sürüyor."
  - Hiçbir seçenek tek başına "doğru" değildir: söz de, Nuri'ye yazmak da iki sonuca da çıkar.
  - Oyuncu bağı ancak birkaç yolu yaşayınca ya da C2'yi okuyunca kendisi kurar.

**Değerlendirilip seçilmeyenler:**

| Seçenek | Neden değil |
| --- | --- |
| Revizyon 2: "Satırı bitir / Yarıda bırak" | Bitirilen satır kazayı doğrudan getiriyor. Senin kararınla kalktı. |
| Yalnızca söz (Revizyon 3) | Kaza tek karara bağlı kalıyor; "söz = kaza" öğrenilir. Senin itirazın (V-11). |
| Yalnızca K3 (`k_texted`) | Yaklaşık beş satır ölür (§2); sorumlu davranış cezalandırılmış gibi okunur. |
| "Veya" / "ve" kuralları | Olasılıklar 3/4 ya da 1/4'e kayar; ④ ya da ③ zinciri inandırıcılığını yitirir (9. belge §1.7). |
| "Telefonu sessize al / açık bırak" | Güvenlik dersi gibi okunur; hayattan doğan bir karar değil. |
| Kazayı rastlantıya bırakmak (karar yok) | Ağaçta dönülecek bir karar kalmaz; yeniden oynama belirlenimci olmaz. |

### 3.2 Dal çatalları (ağaçta orta kalınlık)

| Dal çatalı | Neden | Sonuç | Final | Oyuna etkisi |
| --- | --- | --- | --- | --- |
| **A2** | Titreyen eller | Taksi: A3a, durak, A19-T. Anahtar onda: A3b, direk, A16–A17, A19-N. | F1 | — |
| **A13** | Kaan'ın ameliyat haberi | Git: A13a, A14. Gönder: A13b. | F1 (`a_truth`) | — |
| **B16** | Kaan borcu biliyor | Paylaş: B16a. Paylaşma: B16b. | F2 | **200 TL** yapılır (iki taraf da). |
| **B17** | "Bu çok iyi. Nereden buldun?" | Çıkar: B17a. Kalsın: B17b. | F2 | `b_used`: Son Mektup, Son Tren, otel kapısı (Deniz). `b_left_out`: anahtar deliği; Son Mektup yalnızca `b_heard` ile. |
| **C11** | Örgü | İtiraf: C11a. Etme: C11b. | F3 | — |
| **C13** | Otogar | Git: C13a. Sonra: C13b. | F3 | — |

### 3.3 İnce dallar (ağaçta ince çizgi; hepsi dönülebilir)
P3, P7, A9, A11, A14, A17, A19-T, A19-N, A19-B, A20, B6, B13, B14, B18, C3, C7, C10, C15, C16. K-26 (onaylandı, V-20): B14c "Liste". C11d "Zarf" geri çekildi.

K3, Revizyon 4'te ince dal olmaktan çıkar: Ç2 ile birlikte kök düzeyindedir (§3.1).

Bunlardan oyunu etkileyenler:

| Kart | Etki |
| --- | --- |
| B6 | `b_heard`: Son Mektup'un ikinci anahtarı |
| B13 | Yanlış Kapı yapılır (iki taraf da, başka malzemeyle). |
| A20 | `a_sent`: A'da tek kapı sesi |
| C10 | `c_showed`: C'de kapı çizimi |

### 3.4 Ç3'ün doğrulaması: B ile C yeterince farklı mı? [ÖLÇÜM + YORUM]

Ölçüm Rev 02.2 `06_SCENES.md` üzerinde yapıldı: `>` satırları cümlelere bölündü, bayrak işaretleri çıkarıldı, 12 karakterden kısa cümleler sayılmadı.

| | A | B | C |
| --- | --- | --- | --- |
| Ekran | 42 | 32 | 37 |
| Farklı cümle | 254 | 227 | 245 |

| Ortak cümle | Sayı | Oran |
| --- | --- | --- |
| B ∩ C | 16 | B'nin %7'si, C'nin %6,5'i |
| A ∩ B | 2 | — |
| A ∩ C | 2 | — |

**B ile C'nin ortak 16 cümlesi üç gruba ayrılıyor:**

| Grup | Cümleler | Sayı | Değerlendirme |
| --- | --- | --- | --- |
| Kazanın gerçekleri | "Sol bacak, kaval kemiği." "Altı hafta alçı." "Bacağı kırık ama iyi." "Yeni telefon." "İlk arayan annesi." "İşe geç kaldım." | 6 | İki hayat aynı kazadan geliyor; ortak olmaları doğru. |
| Selim'in mektubu | "Bu perşembe otelin önünde bir gence çarptım." "Yirmi bir yıl önce de geç kalmıştım; içmiştim." "Bu sefer ayıktım ama göremedim." "Gelirsen bil ki her perşembe buradaydım." "Sinop, 0368..." | 5 | Selim'in bağımsız hayatı; Mert'ten bağımsız aynı. |
| Dünyanın sabitleri | "Gelirse verirsiniz." "On birde masaya bir kız geçer." "Çay açık gelir." "Kapının arkasında, kurşun kalemle: *D 4." (Derya ve Selim); "Annesi bir süre susar." (Gülten, B6a ve C3a'da iki ayrı konuşma) | 5 | Aynı dünya, aynı insanlar |

**Mert'in kendi çizgisinde ortak cümle neredeyse yok.** Tek istisna, annesinin iki ayrı telefon konuşmasındaki "Annesi bir süre susar."

| | B · EKRAN | C · EV |
| --- | --- | --- |
| Yer | Yatak ve laptop; 3. hafta lobi; Kaan kanepede (B15) | Ev; annesinin gelişi; mutfak; otogar; Eskişehir |
| Mert'in yanında | Kaan (B5, B15–B17); annesi telefonda (B3b, B6) | Annesi aynı evde (C4–C13) |
| Çatışma | Bitirme korkusu, başkalarının hikâyesini kullanmak, Kaan'ın bildiği borç | Şirket yalanı, babasının öldüğü gece, itiraf |
| Selim'le | Yüz yüze: "Sarıda geçiyordum." (B11) | Yüzleşme yok |
| Derya'yla | Masada yan yana; "Durakta. Daha gitmedi." (B13) | Karşılaşma yok; Derya kararını tek başına verir (C15). |
| Son | Bir şey bitiyor; yükleme %87. | Oyun yok; bir oda, bir gerçek |

**Sonuç [YORUM]:** Ç3 iki ayrı hayatı ayırıyor. Mert'in hikâyesi açısından B ve C neredeyse hiç örtüşmüyor.

**Dürüst not: Derya ile Selim'in çizgisi iki hayatta aynı iskeleti izliyor.**
- Kitap masaya bırakılır → son sayfa okunur → Sinop numarası → beşinci hafta iki zarf ve kadro.
- En yakın ikili **B18 ile C16**: Aynı hafta, aynı iki zarf, aynı karar ("Bankada kalıyorum." / "Kabul."), aynı bayrak (`d_stayed`).
- Metinleri farklı:
  - B18'de Nuri: "Sen titizsin. Perşembeleri masa boş kalmasın."
  - C16'da Nuri'nin itirafı: "O gece annene 'Gelmeyecek' diyen bendim."
- Bu yüzden hatırlanan ekran bu kartı hızlandırmaz; oyuncu aynı kararı iki hayatta yeniden verir.
- [YORUM] Bu, "karakterlerin bağımsız hayatları" ilkesinin doğal sonucu: Derya'nın hayatı Mert'in kazasından bağımsız ilerliyor. Ama yeniden oynamada en çok tekrar hissi verecek yer burası.
- ~~**Önerim:** Şimdi dokunmamak (metin değişmez). Risk R16 olarak izlemek.~~ Revizyon 4'te senin isteğinle değişti: §3.5.

### 3.5 Derya'nın B ve C'si: kendi olaylarıyla ayrışma [ÖNERİ · K-26]

*Revizyon 7: Karar verildi (V-20): yalnızca Liste. Aşağıdaki tablonun C sütunundaki Zarf satırları geçersiz; C16, `d_c_opened` ile kalır.*

*Revizyon 6: Zarf önerisi geri çekildi; yalnızca Liste (11. belge §2). C16, `d_c_opened` ile kalır. B ile C'nin birbirinde mümkün olmayan sonuçları 11. belge §1'de; kararların ölçülen kalınlığı 11. belge §4'te.*

*Revizyon 5: Bu bölüm iki olayı gösteriyor. Olayların Derya'nın kararlarını, ilişkilerini ve altıncı haftadaki hayatını nasıl ayırdığı, nedensel harita olarak 10. belge §3'te: B iş dünyası, C aile.*
Ayrıntı: 9. belge §3. Özet:

| | A | B · EKRAN | C · EV |
| --- | --- | --- | --- |
| Gizli olan | Borç | İkinci iş | Borç ve "Hallettim" |
| Derya'nın kendi kararı (oyuncunun değil) | — (otel yok) | Bordro ve avans: borç kapansın, eve zarf gelmesin | Elden, kayıtsız: bankaya görünmesin |
| Ne görünür olur, nerede? | Kendi dosyası, ekranında (A8) | Adı, Otel Lale'nin maaş listesinde (yeni, dördüncü hafta) | İhtarname, evde; Nevin açar (yeni, ikinci hafta) |
| Kim başlatır? | Derya (A9) | Banu Hanım | Nevin |
| Yeni kart | — | **Liste** · `d_b_owned` | **Zarf** · `d_c_home` |
| Annesi ne zaman ne öğrenir? | `d_a_told`: dördüncü hafta, Derya söyler | `d_stayed`: beşinci hafta, yalnızca otel ("Hangi otel?") | İkinci hafta, zarfla; `d_c_home` ise her şeyi |
| Babasına sesleniş | — | Gizli: annesi bilmiyor | `d_c_home` ise açık: annesi nerede olduğunu biliyor |
| Beşinci hafta kartı | — | Bankanın son tarihi altında (B18 "ikinci kez uyardı") | Nuri'nin itirafı eve gidecek mi (C16)? |

- Mevcut satır silinmez. C16'daki "Annesine her şeyi anlatmıştı…" satırının yalnızca koşulu değişir (`d_c_opened` → `d_c_home`).
- Selim'in perşembesi, kitap, 214 ve son sayfa dünyanın sabitleri olarak kalır.
- Nevin sahneye çıkmaz. Ölüm, hastane gecesi ya da geçmiş değişikliği yok.

## 4. Yollar, hayatlar ve ağacın çizimi

- **Yaşanış:** Bir kez oynanmış tam bir karar dizisi. Arşivde kalır.
- **Yol:** Farklı bir karar dizisi. Aynı yol iki kez yaşanırsa ağaçta tek yoldur.
- **Hayat:** Kök çatallarının belirlediği kol: A, B, C. D ve E beklemede.

| Ağaç düzeyi | Neler | Bugünkü sayı |
| --- | --- | --- |
| Kalın (hayat) | Kök çatalları (Ç2 ve K3 birlikte, Ç3) | 3 kol |
| Orta (dal) | Dal çatalları | 12 dal ucu (her kolda 2 × 2) |
| İnce | Diğer kararlar | 2.752 yolun kalanı [ÖLÇÜM] |

**Çizim kuralı:** Kavşak önce kalın ve orta düzeyi gösterir. İnce dallar yalnızca şu durumlarda görünür:
- yaşanmışlarsa;
- yaşanmış bir yola bitişik iseler (tomurcuk).

Oyuncu bir dala yaklaştıkça o dalın ince dalları açılır.

**Oyun işareti:** B yaşanışlarının ucunda küçük kapı simgeleri. O yaşanışta Mert'in oyununda hangi kapıların yapıldığını gösterir.
- [ÖLÇÜM] Bugünkü içerikte B yollarının %25'inde (384'te 96) Son Mektup yapılmıyor: `b_left_out` ve `¬b_heard`.

## 5. Akış değişiklikleri [ÖNERİ]

Mevcut satırlar değişmez. İstisnalar: K4'e kaynakta zaten duran bir cümle koşullu olarak eklenir; C16'daki bir satırın koşulu değişir (K-26).

| Yer | Bugün | Önerilen |
| --- | --- | --- |
| **Açılış** | Koridorda beş kapı yanar. | Yalnızca Boş Vardiya kapısı yanar (8. belge, Adım 1). |
| **K1** | Tek metin ekranı | Kaan'ın isteğinden sonra Ç2 · Söz kartı. Sonra K1'in kalanı ("Kapatınca..."), iki tarafta da aynı. |
| **K3a** | `k_texted` metni | İki koşullu işlev satırı: ⟨`k_promised`⟩ Kaan'a da yazar, cevap kapıda gelir. ⟨¬`k_promised`⟩ defterin fotoğrafını Kaan'a gönderir. |
| **K4** | K5'e gider | `k_promised ≠ k_texted` ise "Gaz verir." ile "Soldan bir far." arasına "Telefon titrer." Sonra: titreşim yoksa A0, varsa B1. |
| **K5** | Üç kapılı dallanma | Akıştan çıkar. Metni aynen Kavşak'ın, yani ağaç ekranının, açılışı olur. |
| **B1** | Yalnızca B | B ve C'de ortak ([KAYNAK] 03: "C · H0 Çarpışma; B ile aynı") |
| **B0 / C0** | Kapıdan sonra | Ç3'ten sonra (ya da tek bir "Kaza oldu" kartı: K-10) |
| **B3** | — | Laptop açılınca koridorun uğultusu (ses anı). Metin yok. |
| **B5, B11, B12** | — | Ekranın sonunda bir kapı sesi (ses anı). Metin yok. |
| **B14a/b sonrası** | B15 | Oyun anı: Yanlış Kapı (yalnızca kapı kadrajı). Sonra B15. |
| **B16a/b sonrası** | B17 | Oyun anı: 200 TL (koridor kadrajı). Sonra B17. |
| **B17a/b sonrası** | B18 | Oyun anı: Son Mektup, yapıldıysa. Sonra B18. |
| **B9, C3c** | — | Birer işlev satırı: B'de bordro ve avans, C'de elden ve kayıtsız (K-26). |
| **B14b ile B15 arası** | — | B14c · DERYA · Dördüncü hafta: "Liste" kartı ve iki sonucu (K-26). |
| ~~C11 ile C12 arası~~ | — | ~~C11d · Zarf~~: geri çekildi (V-20). C15 ve C16 değişmez. |
| **A4; C2** | — | Ses anı: koridorun uğultusu (A'da lobide, masanın altındaki laptopta; C'de kapının yanındaki çantada). Metin yok (K-27). |
| **A20'nin metni ile kararı arasında; C10a içinde** | — | Kapalı oyun anı: tek kapı, ritüel, "Kapı bundan fazla açılmıyor." (K-27) |

## 6. Dallar arası etki [ÖNERİ]

| Etki | İzin | Örnek |
| --- | --- | --- |
| Bir hayatın metninin başka bir yaşanışı okuması | **Hayır** | B'nin hiçbir satırı A'yı bilmez. |
| Bir yaşanışın iç koridorunun başka bir yaşanışın kararlarına bağlı olması | **Hayır** | Bir yaşanışta yapılan Son Mektup başka bir yaşanışa geçmez (Revizyon 1'deki ağaç geneli anahtarlar kaldırıldı). |
| Ağaç ve arşiv | Evet | Her yaşanış ve kapı işareti kalır. |
| Oyuncunun izleri (eşya, MEMORY) | Evet: iç koridorda da görünür | Oyuncunun yaşadığı 200 TL'nin mendilleri Mert'in iç koridorunda |
| Anlaşılma aşamaları | Oyuncuya ait; geri alınmaz | 5. belge §6 |
| Final triptiği | Evet [KAYNAK] | F1–F4 her kolun anısını okur. |

## 7. İleride büyüyebilecek yerler [ÖNERİ · içerik yazılırsa]

| Yer | Büyürse |
| --- | --- |
| B16 | B · Yalnız ve B · Ekip: oyun ortak mı, tek kişilik mi? |
| C13 | C · Eskişehir ve C · Otel |
| A13 | A · 04:10: ameliyat gecesi masada, telefon yüzü yukarı |
| B18 / C16 | Derya'nın ağacı. Revizyon 4'te B ve C kendi olaylarıyla ayrıştı (§3.5); ağaç açılırsa B9/C3c'deki ödeme biçimi bir karta dönüşebilir. |

~~Her büyüme için ölçüt: çatal sonrası ekranların ≥ %50'si kardeşinden farklı olmalı (6. belge §9).~~ *Revizyon 9: Eşik kaldırıldı (V-28). Ölçüt altı testin gerekçeli değerlendirmesi ve hüküm kuralı (14. belge §1). B·Yalnız geri çekildi (V-29). B13 doğrulandı: farklı rol, büyütülmez (öneri K-38).*

*Revizyon 10: B13 kararı onaylandı (V-34). C13 doğrulandı: ayrı hayat değil, farklı ara olay ve farklı son. Tablodaki "C · Eskişehir ve C · Otel" satırının geri çekilmesi önerildi (K-40; 15. belge).*

*Revizyon 8 (13. belge §2–3, öneri K-32 ve K-33): B16 satırı kaynakla çelişiyor. B16b'de Kaan "Ama oyun ikimizin." diyor; oyun iki dalda da ortak. Bu yüzden "B·Yalnız/B·Ekip" büyümesinin geri çekilmesi önerildi; B16 farklı son (kimlik) olarak kalır. C13, C'nin A2 düzeyine çıkabilecek tek mevcut kararı. Faz 4 adayları (V-27): B13, C7, A9. Önerilen ölçüt altı test ve büyüme sözleşmesi (13. belge §2.1, §7.1). Bu bölümün tablosu onaydan sonra güncellenir.*

**Beklemede (senin kararın):**

| Aday | Not |
| --- | --- |
| Ç1 · D · MASA | Revizyon 2'de K1 sonunda "Şimdi, evde yaz / Masaya götür" kartı. Masada yazarsa kavşağa hiç uğramaz. Kazasız ve oyunun yapıldığı tek hayat olurdu. Yeni Ç2 de K1'de olduğu için, yeniden açılırsa yeri yeniden düşünülmeli. |
| Ç0 · E · YOL | P3'te telefon açıldıysa "bu hafta Eskişehir'e git". Önerilen tek ayırıcı: Bekleme Salonu'nun yapılabildiği tek hayat. C ve D'ye kopya riski yüksek. |

İkisi de mevcut hikâye ağaçta oynanabilir olduktan sonra, gerçekten gerekirse yeniden açılır.

## 8. Gizem ve keşif kancaları

| Kanca | Nerede |
| --- | --- |
| Tomurcuklar | Kavşak |
| Mert'in odasında bir ses; sonra aynı ses bir kapının ardında | B3 (koridorun uğultusu), B5, B11, B12; A ve C'de uğultu |
| Açılmayan kapı | A20'nin kararından önce; C10a'da annesinin "Açılmıyor."u ile oyuncunun eli aynı kapıda |
| "Üç satır" (F3) | C'de; ağaçta yalnızca üç kapı adı |
| Anahtar deliği (F2) | `b_left_out`; iç koridordaki otel kapısı |
| Deniz, Sadık, tilki | `b_used`; iç koridordaki otel kapısı |
| Bekleme Salonu | Hiçbir hayatta açılmıyor; neden? |
| Kavşaktaki titreşim | Kaza olan kollarda K4; kimden geldiği C2'de kırık ekranda okunur. Söz verip Kaan'a da yazan kolda aynı titreşim kapıda gelir. Hiçbir ekran bağlamaz. |
| Hiç öğrenilmeyenler (03 §5) | Oyuncu iki yolu yaşayınca birleştirir. |

## 9. Yazılması gereken yeni metinler (şimdi yazılmadı)

| Metin | Ne zaman |
| --- | --- |
| Ç2 · Söz kartı (bir etiket, Kaan'ın bir satırı) ve Ç3 kartı | Faz 1 (önce öneri) |
| K3a'ya iki koşullu işlev satırı | Faz 1 |
| K4'e "Telefon titrer." (kaynakta zaten var; yeni cümle değil) | Faz 1 |
| Derya: B9'a bir satır; "Liste" kartı ve sonuçları; B18'e ve F4'e Liste'nin koşullu satırları (K-26, V-20) | Faz 1 |
| Kapalı oyun anları ve A/C ses anları: yeni metin yok, yalnızca yerleşim (K-27) | Faz 3 |
| Kavşak etiketleri | Faz 2 |
| Oyun anı çerçeveleri (3 kapı; Mert'in odasında birer kısa satır) | Faz 3 (önce öneri) |
| İç koridordaki otel kapısının aralığı (Deniz ve Sadık hali; anahtar deliği hali) | Faz 3 |
| D · MASA ve Ç1; E · YOL ve Ç0 | Beklemede |
