# 2 · Hayat Ağacı Mimarisi

*Tasarım önerisi. Bu belgedeki her şey **[ÖNERİ]**'dir ve onay bekler. Dayandığı kaynak bilgiler **[KAYNAK]** olarak işaretlendi.*

## 0. Tek cümlede
Oyuncu, Mert'in hayatında **olayları değil kararları** seçer. Bir hayat bitince **Kavşak**'a döner. Orada yaşadığı yolu ve yaşamadığı çatalları görür. Bir çatala geri dönüp gerçekten başka bir hayatı yaşar.

Mevcut A, B, C bu ağacın ilk üç koludur. Metinleri değişmez; yalnızca oraya **nasıl varıldığı** değişir.

---

## 1. İlkeler

1. **Karar hayattan, olay karardan doğar.** Oyuncu hiçbir zaman "kaza olsun / olmasın" seçmez. Kazayı, Mert'in o gece yaptığı bir şeyin saniyeleri getirir.
2. **Hayatlar birbirini bilmez; ağaç bilir.**
   - Bir hayatın metni, başka bir kolda olanı asla okumaz. A, B, C aynı gecenin birbirini dışlayan dünyalarıdır.
   - 0.4'teki üç hayat ise aynı dünyadaydı. Bu ayrım bilerek korunuyor.
   - Kollar arası etki yalnızca **çerçevede** olur: ağaç, Lobi'deki kapılar, koridor ve final triptiği (final zaten böyle; [KAYNAK] F1–F4).
3. **Yaşanmış bir hayat bir daha yaşanmaz; ama çatalları açık kalır.**
   - 0.4 kuralı [KAYNAK]: "Yaşanan bir hayatın kapısı bir daha açılmaz." Bu kural yaprak düzeyinde korunur.
   - Aynı karar dizisi ikinci kez oynanamaz. Ancak her çatalın yaşanmamış tarafı açık kalır.
4. **Sayı için dal yok.** Bir çatal ancak iki tarafı da haftalara yayılan, metinde dayanağı olan farklı bir yaşama gidiyorsa hayat açar. Öbür kararlar "iz" olarak kalır.
5. **Çekirdek değişmez, kabuk değişir.** Geçmiş her hayatta aynıdır: doğum günü, dekontlar, 04:10, borç, gözler. Değişen, kimin neyi öğrendiği ve kimin kiminle aynı odada olduğudur.
6. **Her yol felakete çıkmaz.** Kazasız iki hayat (A ve önerilen D) var. Kazalı hayatların da sonu yıkım değil (B'de bir şey biter, C'de bir gerçek paylaşılır).

---

## 2. Düğüm türleri

| Tür | Ne | Geri dönülebilir mi? | Örnek |
| --- | --- | --- | --- |
| **Gövde** | Bütün hayatların ortak geçmişi | — | Prolog P0–P9, K0–K1 [KAYNAK] |
| **Kök çatalı** | Bir hayatı başka bir hayattan ayıran karar | Evet | Ç1, Ç2, Ç3 (yeni kartlar) |
| **Dal çatalı** | Bir hayatın içinde, o hayatın sonunu değiştiren büyük karar | Evet, o hayat yaşandıktan sonra | A2, A13, B16, B17, C11, C13 [KAYNAK kartlar] |
| **İz** | Dokuyu değiştiren karar; varyant satırlar, finalde ya da başka yerde bir satır | Hayır. Kaydedilir ve hayatın kartında görünür. | P3, P7, K3 ve kalan kartlar |
| **Yaprak** | Bir karar dizisinin sonu. Bir hayat. | Hayır (yaşandı) | Ö: "A · taksi · ameliyata gitti" |
| **Kavşak** | Ağacın ekranı ve dönüş noktası | — | K5'in donmuş anı [KAYNAK metin, yeni işlev] |
| **Lobi kapıları** | Mert'in oyunundaki kapılar. 0.4 hayatlarına ikinci giriş. | Yaşanmamışsa | 200 TL, Son Mektup, Yanlış Kapı |
| **Son Perşembe** | Üç ana kolun buluştuğu yer | Yeniden ziyaret edilebilir | F0–F6 [KAYNAK] |

---

## 3. Ağacın biçimi

```mermaid
flowchart TB
  G["GÖVDE<br/>Prolog P0–P9 · K0–K1<br/>izler: P3 annem, P7 çay"]
  Q1{"Ç1 · K1 sonu<br/>Fikir nerede yazılacak?<br/>(Faz 4)"}
  K2["K2 · yazmaya dalar"]
  Q2{"Ç2 · 23:20<br/>Yarım satır"}
  KX1["K3 (iz) · K4 · sarı ışık"]
  KX2["K3 (iz) · K4 · sarı ışık"]
  A["A · FREN<br/>dal çatalları: A2, A13"]
  B1["B1 · kaldırım<br/>(ortak çarpışma)"]
  Q3{"Ç3 · altı hafta"}
  B["B · EKRAN<br/>dal çatalları: B16, B17<br/>Lobi kapıları"]
  C["C · EV<br/>dal çatalları: C11, C13"]
  D["D · MASA<br/>yeni hayat (Faz 4)"]
  F(["SON PERŞEMBE<br/>A, B, C'nin her birinde ≥1 yaprak"])
  G --> Q1
  Q1 -- "masaya götür" --> D
  Q1 -- "şimdi, evde" --> K2 --> Q2
  Q2 -- "yarıda bırak, çık" --> KX1 --> A
  Q2 -- "satırı bitir" --> KX2 --> B1 --> Q3
  Q3 -- "laptop" --> B
  Q3 -- "çanta kapıda" --> C
  A -.-> F
  B -.-> F
  C -.-> F
```

Ç1, D yazılana kadar oyunda görünmez. O zamana dek K1 doğrudan K2'ye bağlanır. İlk üretim fazında ağaç Ç2 ve Ç3 ile başlar.

### 3.1 Kök çatalları ve nedenleri

| Çatal | Yer | Taraflar (işlev; metin yazılmadı) | Nedensellik | Dayanak |
| --- | --- | --- | --- | --- |
| **Ç1** | K1'in son satırından ("*masada başka biri*") sonra | **Şimdi, evde yaz** / **Masaya götür, vardiyada yaz** | Evde yazmak, zamanın akıp gitmesi demektir (K2), yani geç kalmak ve kavşak. Masaya götürmek, vardiyaya zamanında gitmek ve 23:39'da kavşakta olmamak demektir. | [KAYNAK] P9: Mert gece masada yazıyor. Vardiya 23:00'te. Selim 23:40'ta çıkıyor (03). Kullanıcının "Eve git / Otelde kal" örneğinin bu hikâyedeki karşılığı. |
| **Ç2** | K2'nin son satırından ("Fark eder.") sonra, K3'ten önce | **Satırı bitir** / **Yarıda bırak, çık** | Bitirmek bir dakikaya mal olur. O dakika, kavşakta tamponla diz arasındaki karıştır. Bitirirse çarpışma (B/C). Bırakırsa kıl payı (A). | [KAYNAK] Mert'in istediği şey bir şeyi bitirmek (01). [YORUM] A'nın sonu "Olduğu kadarını gönder"dir (A20). C'de Kaan "Senin üç satırını da koydum" der (F3). B "Bir şey bitiyor" diye biter. Ç2 bu üç sona görünmez bir kök verir. |
| **Ç3** | B1'den (ortak çarpışma) sonra, B2 ve C1'den önce | Altı haftayı neyle geçireceğine dair karar: **yazı** / **sessizlik** | Laptopu açmak oyunu ve yalnızlığı getirir (B). Açmamak boş bir sesi getirir, sonra annesini ve evi (C). | [KAYNAK] B3: "laptopa... Açar." C1: "Mert çantayı kapının yanına koyar. Açmaz." F3: "Laptop çantası kapının yanında." Fark metinde zaten bir karar; yalnızca oyuncuya verilmemiş. |

**Neden mevcut bir kart kullanılmıyor?**
- P3, P7 ve K3'ün bayrakları üç hayatta da okunuyor.
- Bunlardan birini kazanın nedeni yapmak, diğer hayatlardaki varyantları kalıcı olarak ulaşılamaz bırakır.
  - Ö: `k_texted` kazayı önleseydi, B1'de Nuri'nin terlikle koşması ve C3c'deki "kazadan iki gün sonra, otelin kapısında" satırı hiçbir oyunda görünmezdi.
- Kanıt tablosu: [KARAR_VE_DALLANMA_HARITASI.md](KARAR_VE_DALLANMA_HARITASI.md) §2.

### 3.2 Dal çatalları (ağacın yeniden dallandığı yerler)
Her hayatta iki tane öneriyorum. Seçim ölçütleri:
- Mert'in en büyük hayat kararları olmaları;
- finali değiştirmeleri;
- ölçülen ayrışmalarının en yüksek olması.

| Hayat | Dal çatalı | Neden bu |
| --- | --- | --- |
| A | **A2** (anahtarı al, taksi) | 5 ekran ayrışıyor (en yüksek). Selim'in, kitabın ve Derya'nın yolunu değiştiriyor. |
| A | **A13** (ameliyata git / para gönder) | 04:10'un tekrarı ya da kırılması; A14'teki gerçeğe kapı. |
| B | **B16** (borcu paylaş) | Mert'in kusuru: her şeyi tek başına taşımak. Lobi kapısı açar (5. belge). |
| B | **B17** (gerçek insanlar oyunda) | Oyun içinde oyunun menteşesi. |
| C | **C11** (itiraf) | Babanın gecesi. C'nin kalbi. |
| C | **C13** (annesiyle git) | Ev mi, otel mi: C'nin adı. |

Sonuç: her hayatın 2 × 2 = **4 yaprağı** olur. İlk ağaçta **12 yaprak** var. D ile 16 ya da daha fazla.

**Sınır:** Yeni dal çatalı yalnızca ayrışmayı derinleştiren yeni içerik yazılacaksa eklenir. Bugünkü kartlar 2–5 ekranda birleşiyor. Bu, "dal" için yeterli; "hayat" için değil. Hangi dalların ileride gerçek hayata büyüyebileceği: [KARAR_VE_DALLANMA_HARITASI.md](KARAR_VE_DALLANMA_HARITASI.md) §7.

---

## 4. Ana dalların olay örgüsü

**[KAYNAK]:** A, B ve C'nin başlangıç, gelişme, kırılma ve sonu 06'daki "Mert'in çizgisi" kutularından ve 03'ten alındı. Kısaltıldı; metin değil, yapı.

| | Başlangıç | Gelişme | Kırılma | Son |
| --- | --- | --- | --- | --- |
| **A · FREN** | Kıl payı. Hiçbir şey olmadı; borç, yalan, gece sürüyor. | Selim'in anahtarı (A2). Derya tahsilatta kendi dosyasını görür ve Mert'i arar (A9–A11). Kart borcu yapılandırılır. | Ameliyat haberi (A12–A13). Narkozdaki anneye gerçek (A14). Kitap durağa (A17). | Berlin ve dosya (A20). Telefon yüzü yukarı. "Küçük ama gerçek bir hareket." |
| **B · EKRAN** | Kaval kemiği. Altı hafta. "Merdivenden düştüm." | Laptop (B3). Kaan'la gece çizimleri (B5). Derya boş vardiyaya girer (B8–B9). | Kulaklık (B6). Selim'le yüzleşme ve kitap (B10–B14). Kaan borcu bilir (B15–B16). | *Lobi* bölüm 2: gerçek insanlar ya da boş kapı (B17). "Bir şey bitiyor." |
| **C · EV** | Aynı kaza. Çanta kapıda. Ses boş. | "Kaza nerede oldu?" (C3). Gülten otele gelir. Derya'yla gece konuşması (C4–C7). | 04:05, mutfak: ikisi de 04:10'u bekliyor (C10c). "Anne, şirket yok" (C11). | Otogar (C13). "Baba. Gelen benim" (C15). Nuri'nin itirafı (C16). "Bir odada iki kişi aynı gerçeği biliyor." |

### D · MASA [ÖNERİ, Faz 4; yalnızca yapı, metin yok]
- **Başlangıç:**
  - Mert fikri masaya götürür ve vardiyaya zamanında gelir.
  - 23:39'da kavşakta değildir. Kaza da kıl payı da yoktur. Boş vardiya hiç oluşmaz.
- **Gelişme:**
  - 23:40'ta Selim lobiden çıkar. Durağın kadını bu gece ilk kez kaldırımdan iner.
  - Onu durduracak bir far olmadığı için karşıya geçer ve döner kapıdan girer.
  - Masada Mert vardır. Defterindeki satır ters döner: masadaki kendisidir, giren başkasıdır.
  - [YORUM] F6'nın imgesi ("Döner kapı döner. Biri girer. Kim olduğunu görmeden kapı kapanır") D'de bir hayatın açılışı olur.
- **Kırılma:**
  - Selim'in gözleri hâlâ bir tehlikedir, ama kimse yaralanmadığı için bunun bir kanıtı yoktur.
  - Birinin, kimse zarar görmeden, "Sürmeyin" demesi gerekir.
  - Bunu kim diyecek, Mert mi Derya mı? Bu, D'nin dal çatalı.
- **Son:**
  - Kaza hiç olmaz ve kimse bilmez.
  - Oyun gece masasında, işten vazgeçmeden yavaşça büyür.
  - Ağacın tek "hiçbir şey olmadı ve iyi ki olmadı" hayatı.
- **A'dan farkı:** A'yı bir şok değiştirir. D'de şok yoktur; değişim yalnızca dikkatten gelir. Kopya riski ve önlemleri: [RISKLER_VE_TASARIM_KARARLARI.md](RISKLER_VE_TASARIM_KARARLARI.md) R3.

---

## 5. Geri dönme kuralları

1. **Ne zaman:** Bir hayat bitince (A20b/a, B18a/b, C16a/b ve sonrası `⇢ X kapısı kapanır`) oyuncu koridora değil Kavşak'a döner.
2. **Nereye:** Yalnızca yaşanmış bir yolun üstündeki çatallara: kök ve dal çatalları. İzlere geri dönülmez.
3. **Ne korunur:** Çatala kadar olan her şey ("aynı geçmiş"), izler dahil. Ö: P3'te annesini açtıysa, Ç2'ye dönüşte de açmıştır.
4. **Ne yeniden seçilir:** Çataldan sonraki her kart, izler dahil. Ö: Ç2'ye dönen oyuncu K3'ü yeniden seçer.
5. **Hangi taraf:** Bir çatala dönen oyuncu **yaşanmamış tarafı** yaşar.
   - Bir çatalın iki tarafı da yaşandıysa o çatal "dolu"dur ve dönüş listesinde görünmez.
   - Alt çatalı boş kalan bir tarafa yine girilebilir. Ö: Ç2 "bitir" tarafında C yaşandı, B yaşanmadı. Ç2 dolu değildir; Ç3'e dönülür.
6. **Tekrar:** Dönüşten sonra daha önce görülmüş, metni birebir aynı olan ekranlar "hatırlanan ekran" olarak hızlı geçilebilir. Metin değişmez; yalnızca hız. Ayrıntı 6. belge §7.
7. **Geçmişi değiştirmek:** Gövdedeki izler (P3, P7) bir ağaç için bir kez seçilir. "Başka bir hafta" seçeneği, yani yeni bir ağaç, Faz 5 önerisidir. Bugün yok.

---

## 6. Son Perşembe'nin yeri

- **Açılma** [KAYNAK koşulu korunur]: A, B ve C kollarının her birinde en az bir yaprak yaşandığında. Bugünkü kapı sayımının aynısı; ilk oyun deneyimi değişmez.
- **Okuduğu hayat [ÖNERİ]:** Her koldan **anı** olarak işaretlenmiş yaprak.
  - Varsayılan: o kolda en son yaşanan yaprak.
  - F1–F4'ün metni değişmez; hangi varyantın görüneceğini anı seçer.
- **Sonra:**
  - Final bitince oyuncu koridora çıkar (bugünkü davranış). Kapı açık kalır.
  - Final ağaçta bir düğüm olarak durur ve yeniden ziyaret edilebilir.
  - Her ziyarette, o anki anılarla farklı bir triptik görülebilir. F6 sabit kalır.
- **D ve final:** F6 "Üç hayatta" der ve D bu triptiğe girmez. Önerim: bu bilinçli bir sessizlik olsun. Kazanın hiç olmadığı hayatı kimse hatırlamaz, final bile. Onay gerekir: K-08.
- **Son Tren:** Boş Vardiya, 0.4 finalinin sayımına girmemeye devam eder (`"finale": false`).

---

## 7. Keşfedilenler ve keşfedilmeyenler (oyuncu ne görür?)

| Durum | Ağaçta görünüş | Bilgi |
| --- | --- | --- |
| **Yaşandı** | Işıklı dal | Çatalın seçilen tarafının etiketi |
| **Yaşanmadı (görüldü)** | Sönük dal | Kartta görülen öbür seçeneğin etiketi. Oyuncu onu zaten okudu; sır değil. |
| **Tomurcuk** | Yaşanmış bir dala bitişik, adı olmayan bir çıkıntı | Yalnızca "burada bir şey var". Yaşanmamış bir tarafın içindeki bir sonraki çatal. Sis bir kat derinde. |
| **Gizli** | Hiç görünmez | Koşulu sağlanmamış Lobi kapıları; yazılana kadar Ç1 |
| **Anı** | Dalın ucunda küçük bir işaret | Finalin okuyacağı yaprak |

Her yaprağın kartında yalnızca o hayatın izleri yazar. Ö: "çay götürdün", "Nuri'ye yazdın". Metin değil, etiket.

**Sırlar** (keşfetme isteği için):
- Tomurcuklar.
- Lobi'de sesi duyulan ama açılmayan kapılar.
- [KAYNAK] "Hiç öğrenilmeyenler" (03 §5): Bunları karakterler hiç öğrenmez. Oyuncu ise iki tarafı yaşayınca öğrenir. Ağaç bunu söylemez; oyuncu birleştirir.

---

## 8. Koridorla ilişki

- [KAYNAK] Koridorda Boş Vardiya bir kapıdır.
- [ÖNERİ] Bu kapı artık **bir insanın** kapısıdır, bir hayatın değil. Kapıdan girildiğinde:
  - ilk kez: Prolog;
  - sonra: Kavşak.
- Kapı, keşfedilmemiş çatal kaldıkça açık kalır. Bütün çatallar dolarsa Kavşak "tamam" der, kapı yine açılır ve ağaç seyredilir.
- 0.4'ün üç kapısı aynen kalır. Lobi'den girilse de koridordan girilse de **aynı** hayattır. Bir kez yaşanır. Ayrıntı: [OYUN_ICINDE_OYUN.md](OYUN_ICINDE_OYUN.md).
- 0.4'teki "Yaşanan bir hayatın kapısı bir daha açılmaz" kuralı Boş Vardiya için yeniden yorumlanır: "hayat" = yaprak. Bu bir kural değişikliği ve onay bekliyor: K-03.
