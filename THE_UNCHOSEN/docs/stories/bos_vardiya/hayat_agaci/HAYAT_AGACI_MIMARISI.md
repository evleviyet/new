# 2 · Hayat Ağacı Mimarisi

*Revizyon 2. Senin iki kararın işlendi:*
- *Tamamlanan hayatlar kilitlenmez, yeniden oynanır.*
- *Mert'in geliştirdiği oyun, oyuncunun elindeki THE UNCHOSEN'dır.*

*Bu belgedeki her şey **[ÖNERİ]**'dir ve onay bekler. Kaynak bilgiler **[KAYNAK]**, kaynaktan çıkarımlar **[YORUM]** olarak işaretlendi. Revizyon 1'den farklar en sonda.*

## 0. Tek cümlede
Bir insan kendi hayatının yaşanmamış ihtimallerini keşfederken, kendi deneyimlerinden başka insanların hayatlarını anlatan bir oyun üretir. Oyuncu hem o insanın hayatını hem de onun ürettiği oyunu oynar. Bu oyun, oyuncunun en başından beri içinde yürüdüğü koridordur.

---

## 1. İlkeler

1. **Karar hayattan, olay karardan doğar.** Oyuncu hiçbir zaman "kaza olsun / olmasın" seçmez. Kazayı, Mert'in o gece yaptığı bir şeyin saniyeleri getirir.
2. **Hiçbir hayat kilitlenmez, hiçbir hayat kaybolmaz.**
   - Her yaşanış arşivlenir.
   - Oyuncu herhangi bir hayatı baştan ya da herhangi bir kararından yeniden yaşayabilir.
   - Daha önce yaşadığı bir hayata istediği zaman dönüp onu yeniden okuyabilir.
   - Yeni bir yaşanış eskisini silmez; yanına yeni bir dal açar.
3. **Her karar bir kapıdır.**
   - Gövdedeki en erken karar dahil her karara geri dönülebilir.
   - Kararlar ağaçta farklı kalınlıkta çizilir: kök çatalları, dal çatalları, ince dallar. Ama hepsi dönülebilir.
4. **İki katman, tek dünya.**
   - **Dış katman:** Mert'in hayatı.
   - **İç katman:** Mert'in oyunu.
   - İç katman, oyuncunun elindeki THE UNCHOSEN'ın ta kendisidir: koridor, kapılar, 200 TL, Son Mektup, Yanlış Kapı.
5. **İç katman dış katmandan doğar.**
   - Mert'in oyunu yalnızca onu gerçekten geliştirdiği hayatlarda var olur.
   - Kapıları, Mert'in o hayatta yaşadıklarından yapılır.
   - Oyunu yapmadığı hayatlarda kapılar kapalı kalır, ya da hiç yoktur.
6. **Bağ söylenmez, anlaşılır.**
   - Hiçbir satır "bu Mert'in oyunu" demez.
   - Oyuncu aynı kapıları, aynı sesleri, kendi bıraktığı eşyaları Mert'in ekranında görür ve kendisi anlar (§6).
7. **Hayatlar birbirini bilmez; ağaç ve oyuncu bilir.**
   - Bir hayatın metni başka bir hayatın olayını okumaz. Hiçbir karakter başka bir hayatı hatırlamaz.
   - Bir hayatta Mert'in oyununda açılan kapı, başka bir hayatta kendiliğinden açılmaz.
   - Bunları birleştiren yalnızca oyuncu, ağaç ve oyuncunun kendi koridoru.
8. **Sayı için dal yok; her yol felakete çıkmaz.**
   - Yeni bir **hayat** ancak gerçekten başka bir yaşam yazıldığında eklenir.
   - Kazasız hayatlar (A, D) ve kazalı ama yıkımla bitmeyen hayatlar (B, C) yan yanadır.
9. **Çekirdek değişmez, kabuk değişir.** Geçmiş her hayatta aynıdır: doğum günü, dekontlar, 04:10, borç, gözler.

---

## 2. Düğüm türleri

| Tür | Ne | Dönülebilir mi? | Örnek |
| --- | --- | --- | --- |
| **Gövde** | Bütün hayatların ortak başlangıcı | Kararlarına dönülebilir | Prolog P0–P9, K0–K1 [KAYNAK] |
| **Kök çatalı** | Hayatı başka bir **hayata** çeviren karar. Ağaçta kalın dal. | Evet | Ç0, Ç1, Ç2, Ç3 |
| **Dal çatalı** | Bir hayatın içinde sonunu değiştiren büyük karar. Orta kalınlıkta dal. | Evet | A2, A13, B16, B17, C11, C13 |
| **İnce dal** | Dokuyu değiştiren karar: varyant satırlar, sonra bir satır. İnce çizgi. | Evet | P3, P7, K3 ve kalan kartlar |
| **Yaşanış** | Bir kez oynanmış tam bir karar dizisi. Arşivde kalır. | Yeniden okunur ya da yeniden yaşanır | "A · taksi · ameliyata gitti", 2 Aralık |
| **Kavşak** | Ağacın ekranı | — | K5'in donmuş anı [KAYNAK metin, yeni işlev] |
| **Oyun anı** | Dış katmanda Mert'in oyununa girilebilen an | Evet | B'de bir kapı bitince (§5) |
| **İç koridor** | Mert'in o hayatta yaptığı oyun: koridor ve kapılar | Her girişte | Oyuncunun koridorunun, Mert'in o haftaki hali |
| **Son Perşembe** | A, B ve C'nin buluştuğu yer | Yeniden ziyaret | F0–F6 [KAYNAK] |

---

## 3. Bütünleşik harita

```mermaid
flowchart TB
  subgraph DIS["DIŞ KATMAN · Mert'in hayatı"]
    G["GÖVDE · Prolog<br/>P3 annem · P7 çay"]
    Q0{"Ç0 · tahlil<br/>(yalnızca P3'te açtıysa)<br/>Faz 6"}
    E["E · YOL<br/>aday hayat"]
    Q1{"Ç1 · fikir nerede?"}
    D["D · MASA<br/>oyun yavaş büyür"]
    Q2{"Ç2 · yarım satır"}
    A["A · FREN<br/>oyun yarım"]
    B1["B1 · ortak çarpışma"]
    Q3{"Ç3 · altı hafta"}
    B["B · EKRAN<br/>oyun yapılır"]
    C["C · EV<br/>oyun yok"]
    F(["SON PERŞEMBE"])
  end
  subgraph IC["İÇ KATMAN · Mert'in oyunu = THE UNCHOSEN"]
    IK["İç koridor"]
    YK["Yanlış Kapı"]
    T2["200 TL"]
    SM["Son Mektup"]
    BS["Bekleme Salonu<br/>(bitmemiş)"]
    ST["Son Tren"]
  end
  G --> Q0
  Q0 -- "bu hafta git" --> E
  Q0 -- "kal" --> Q1
  Q1 -- "masaya götür" --> D
  Q1 -- "şimdi, evde" --> Q2
  Q2 -- "bırak" --> A
  Q2 -- "bitir" --> B1 --> Q3
  Q3 -- "laptop" --> B
  Q3 -- "çanta kapıda" --> C
  A -.-> F
  B -.-> F
  C -.-> F
  B ==>|oyun anları| IK
  D ==>|oyun anları| IK
  A -.->|yalnızca ses| IK
  IK --> YK
  IK --> T2
  IK --> SM
  IK --> BS
  IK --> ST
```

- Ç0 ve E, Faz 6 adayıdır. Ç1 ve D, Faz 4. Bunlar yazılana kadar akışta görünmezler: P3 sonrası ve K1 doğrudan K2'ye bağlanır.
- İlk oynanabilir ağaç Ç2 ve Ç3 ile başlar.

### 3.1 Kök çatalları ve nedenleri

| Çatal | Yer | Taraflar (işlev; metin yazılmadı) | Nedensellik | Dayanak |
| --- | --- | --- | --- | --- |
| **Ç0** (aday) | Prolog sonu. Yalnızca P3'te telefon açıldıysa ("tahlil" öğrenildiyse). | **Bu hafta Eskişehir'e git** / **Kal** | Gitmek: H0 perşembesi şehirde değildir. Kavşak, kaza ve kıl payı yoktur. Kal: bilinen yol. | [KAYNAK] P3a "tahlil". Kullanıcının istediği "en baştaki tek bir karar bambaşka bir hayat açabilmeli" ilkesi. Ayrıntı: 3. belge §3.1. |
| **Ç1** | K1'in son satırından sonra | **Şimdi, evde yaz** / **Masaya götür** | Evde: zaman akar (K2), geç kalır, kavşağa varır. Masada: vardiyaya zamanında gelir; 23:39'da kavşakta değildir. | [KAYNAK] P9: Mert gece masada yazıyor. Vardiya 23:00'te başlıyor. |
| **Ç2** | K2'den ("Fark eder.") sonra, K3'ten önce | **Satırı bitir** / **Yarıda bırak, çık** | Bitirmek bir dakika sürer; o dakika çarpışmaya getirir. Bırakmak kıl payına. | [KAYNAK] Mert bir şeyi bitirmek istiyor (01). A20 "Olduğu kadarını gönder", F3 "üç satır", B "Bir şey bitiyor". |
| **Ç3** | B1'den sonra, B2/C1'den önce | Altı hafta: **yazı** / **sessizlik** | Yazı: oyun ve yalnızlık (B). Sessizlik: boş ses, annesinin gelişi, ev (C). | [KAYNAK] B3 "Açar", C1 "Açmaz", F3 "Laptop çantası kapının yanında." |

Neden mevcut kartlar kazanın nedeni olamıyor: 3. belge §2. Mevcut bütün satırlar korunur.

### 3.2 Dal çatalları ve ince dallar
- **Dal çatalları** (ağaçta öne çıkanlar): A2, A13, B16, B17, C11, C13. Seçim gerekçesi: 3. belge §3.2.
- **İnce dallar:** Kalan bütün kartlar. Bunlar da dönülebilir. Ağaçta daha ince çizilir; böylece harita okunur kalır.

---

## 4. Yeniden oynama

### 4.1 Oyuncunun yapabildikleri
| Eylem | Ne olur |
| --- | --- |
| **Baştan yaşa** | Prologdan başlayan yeni bir yaşanış. Bütün kararlar yeniden seçilir. |
| **Buradan yeniden yaşa** | Herhangi bir yaşanışın herhangi bir kararından başlar. O ana kadarki her şey aynıdır. Oyuncu o kararı yeniden verir: aynısını ya da öbürünü. |
| **Hatırla** | Arşivdeki bir yaşanışı salt okunur olarak, kendi kararlarıyla yeniden görmek. Hızlı akar. Hiçbir şey değişmez. |
| **Devam et** | Yarım kalan yaşanış, olduğu yerden |

### 4.2 Kurallar
1. **Hiçbir şey silinmez.** Her yaşanış arşive yazılır.
   - Aynı karar dizisi ikinci kez yaşanırsa ağaçta aynı yoldur. Yeni bir yol açılmaz, eskisi kaybolmaz.
   - Sayaç ve puan yok (kaynak ilkesi).
2. **Yeni dal, yeni bir karar dizisidir.** Tek bir farklı karar bile, ağaçta o karardan ayrılan yeni bir dal açar.
3. **"Hayat" ile "dal" ayrımı yalnızca adlandırmadır.**
   - Kök çatalları **hayat** adı verilen kolları ayırır: A, B, C, D, E.
   - Diğer kararlar bir hayatın **dallarını** ayırır.
   - Oyuncu açısından hepsi aynı şekilde dönülebilir.
4. **Hatırlanan ekran:** Yeniden yaşarken, daha önce görülmüş ve metni birebir aynı olan ekranlar hızlı geçer. Metin değiştiyse normal hızda akar. Hiçbir metin değişmez.
5. **Anı:** Her hayat kolunda (A, B, C) finalin okuyacağı yaşanış "anı"dır. Varsayılan: o kolda en son tamamlanan yaşanış. Oyuncu ağaçta başka bir yaşanışı anı yapabilir.

---

## 5. Dış ve iç katman

### 5.1 Mert'in oyunu hangi hayatlarda var?
| Hayat | Oyun | İç koridorun hali |
| --- | --- | --- |
| **B · EKRAN** | Yapılır | Kapılar Mert'in yaşadıklarıyla sırayla yapılır (5. belge §4). Oyun anlarında içine girilir. |
| **D · MASA** (Faz 4) | Yavaşça, gece masasında | Başka bir sırayla büyür. Yanlış Kapı ilk gece. |
| **A · FREN** | Yarım kalır | Girilemez. `a_sent` ise Kaan'a giden dosyada tek bir kapının sesi var. Ağaçta yalnızca bir ses işareti. |
| **C · EV** | Yok | Girilemez. [KAYNAK] F3'teki "üç satır", ağaçta üç kapının yalnızca adı olarak görünür. |
| **E · YOL** (aday) | Tasarlanacak | — |

### 5.2 Oyun anı: Mert'in oyununa girmek
- B'de bir kapı yapıldığında, o ekranın arkasına bir **oyun anı** düşer.
- Oyuncu iki şey seçebilir:
  - **gir:** Mert'in ekranından onun oyununa, yani iç koridora geçer.
  - **sonra:** Oyun anı ağaçta bekler; daha sonra oradan girilebilir.
- Oyuncu iç koridorda yalnızca **o hayatta yapılmış** kapılara girebilir. Kapının ardındaki hayat, 0.4'ün aynı hayatıdır.
- O hayat bitince oyuncu Mert'in odasına, ayrıldığı ana döner. Dış hayat bıraktığı yerden sürer.
- Ayrıntılı akış: [OYUN_ICINDE_OYUN.md](OYUN_ICINDE_OYUN.md).

### 5.3 Oyuncunun kendi koridoru
- Oyunun açılışındaki koridor (bugünkü 0.4 koridoru) **bitmiş oyundur.** Bütün kapıları vardır.
- [YORUM] Oyuncunun elindeki oyun, Mert'in onu bitirdiği hayatlardan birinden gelir. Hangisinden geldiği söylenmez.
- Bu koridor Mert'in hayatlarından etkilenmez. Etkilenen, her hayatın kendi **iç koridoru**dur.

---

## 6. Bağın aşama aşama anlaşılması

| Aşama | Ne olur | Ne söylenmez |
| --- | --- | --- |
| **0 · Tohum** [KAYNAK] | *Lobi_son_SON*: bir lobi, bir masa, kimsenin girmediği bir kapı (P1). `kapi.acik = true` (P9). Kaan: "Bir oda, bir koridor, bir kedi" (K1). *Ayıcık ile Gece Treni* (B12). | Hiçbir şey |
| **1 · Yankı** | B'de Mert oyununu denerken odada bir kapı sesi duyulur. Oyuncu bu sesi koridordan tanır: yağmur ve klakson, kalem, televizyon. | Hangi kapı olduğu |
| **2 · Tanıma** | Mert'in ekranında bir koridor ve bir kapı belirir. Kapının aralığında, oyuncunun koridordan bildiği satır yazar. Oyuncu o hayatı yaşadıysa, kendi bıraktığı eşya kapının önündedir. | Koridorun kimin olduğu |
| **3 · Geçiş** | Oyuncu Mert'in ekranından içeri girer ve kendini koridorda bulur. Çıkınca Mert'in odasındadır. | Hiçbir açıklama |
| **4 · Ayna** | Mert'in iç koridorunda bir kapının ardında otel vardır: Deniz, Sadık, tilki kitabı (`b_used`). Ya da yalnızca bir anahtar deliği (`b_left_out`). Oyuncunun koridorunda aynı yerdeki kapı, onu Mert'in kendisine götürmüştü. | Boş Vardiya kapısını oyuncunun koridoruna kimin koyduğu |
| **5 · Soru** | Oyuncu kendi koridoruna döner. Hiçbir şey değişmemiştir; değişen, onun koridoru nasıl gördüğüdür. "Ben şimdi kimin hikâyesini oynuyorum?" | Cevap |

Ayrıntı: 5. belge §6.

---

## 7. Son Perşembe'nin yeri
- **Açılma** [KAYNAK koşulu korunur]: A, B ve C kollarının her birinde en az bir yaşanış tamamlandığında.
- **Okuduğu:** Her koldan anı yaşanışı (§4.2). F1–F6'nın metni değişmez.
- **Sonra:** Final ağaçta bir düğüm olarak kalır ve yeniden ziyaret edilebilir. Anılar değiştikçe triptik de değişir.
- **D ve E:** F6 "Üç hayatta" der; bu iki hayat triptiğe girmez. K-08.
- **Son Tren:** Boş Vardiya, 0.4 finalinin sayımına girmez (`"finale": false`, korunur). [YORUM] Son Tren Mert'in oyununun sonudur. B12'deki çocuk kitabının ilk cümlesi "Gece treni her istasyonda bir dakika durur."dur. Bağ: 5. belge §4.

## 8. Keşfedilenler ve keşfedilmeyenler

| Durum | Ağaçta görünüş |
| --- | --- |
| **Yaşandı** | Işıklı dal. Üstüne dokununca o yaşanışın izleri; "Hatırla" ve "Buradan yeniden yaşa". |
| **Görüldü, yaşanmadı** | Sönük dal. Kartta görülen öbür seçeneğin etiketi. |
| **Tomurcuk** | Yaşanmamış bir tarafın içindeki bir sonraki çatal. Etiketsiz; sis bir kat derinde. |
| **Gizli** | Yazılmamış çatallar (Ç0, Ç1 yazılana kadar) |
| **Kapı işaretleri** | Her yaşanışın yanında, o hayatta Mert'in oyununda kaç kapı yapıldığını gösteren küçük kapı simgeleri: kapalı, ses, açık, yaşanmış |
| **Anı** | Kolun ucunda; finalin okuyacağı yaşanış |

## 9. Koridorla ilişki
- **Boş Vardiya kapısı:** Bir insanın kapısıdır; hep açık kalır.
  - İlk giriş: prolog.
  - Sonraki girişler: Kavşak.
- **0.4 kapıları:** Oyuncunun koridorunda bugünkü gibi baştan açık. Ayrıca B ve D hayatlarında Mert'in iç koridorundan da girilir. İki giriş aynı hayata açılır. Aynı arşive yazılır.
- **0.4 hayatları da yeniden oynanır** (senin ilken, K-15). "Yaşanan bir hayatın kapısı bir daha açılmaz" kuralı kalkar.
  - Kapının önündeki eşya, MEMORY sesleri ve Son Tren sayımı, o hayatın **ilk** yaşanışıyla kazanılır ve kaybolmaz.
- **Son Tren:** Bugünkü koşulla açılır: üç 0.4 hayatı en az bir kez yaşanmış olmalı. Bir kez görüldükten sonra yeniden ziyaret edilebilir.

---

## Revizyon 1'den farklar
| Konu | Revizyon 1 | Revizyon 2 |
| --- | --- | --- |
| Yaşanmış hayat | Yaprak kilitli; yalnızca çatalların öbür tarafı | Kilit yok: baştan, herhangi bir karardan, hatırla. Hiçbir şey silinmez. |
| Dönülebilir kararlar | Kök ve 6 dal çatalı | **Hepsi**, gövde dahil. Kalınlık yalnızca görsel. |
| En erken karar | P3, P7 yalnızca iz | P3 aynı zamanda Ç0'ın kapısı (aday hayat E) |
| Oyun içinde oyun | Mert'in oyunu 0.4'e ikinci bir giriş; belirsiz yankı | **Mert'in oyunu = THE UNCHOSEN.** İç koridor. Aşamalı anlaşılan bağ. |
| Kapıların açılması | Ağaç genelinde, başka kolların kararları da açar | **Hayat başına.** Yalnızca o hayatın yaşadıkları açar. Ağaç yalnızca kaydeder. |
| Lobi | Ayrı bir sahne, ağaçtan | **İç koridor:** mevcut koridor sahnesinin, o hayattaki hali. Hayatın içindeki oyun anından girilir. |
| 0.4 kapıları | Bir kez yaşanır | Yeniden oynanır (K-15) |
