# THE UNCHOSEN · YAŞAM AĞACI — ANA TASARIM VE MİMARİ DOKÜMANI

| | |
| --- | --- |
| **Belge türü** | Ana ürün, anlatı ve teknik mimari şartnamesi. **Üst şartname** (V-37). |
| **Sürüm** | 0.2: 0.1'in düzeltilmiş ve onaylı kararlarla güncellenmiş hali |
| **Kaynak** | BOŞ VARDİYA Revizyon 02.2; Hayat Ağacı belgeleri 1–18; onaylı kararlar V-1 … V-46 |
| **Proje** | THE UNCHOSEN · ana hikâye BOŞ VARDİYA · yayındaki sürüm 0.5.0 · çalışma dalı `ccr-8c697fd2-kcgi60` |
| **Durum** | Onaylı kararlarla güncellendi. Açık kararlar §19.5'te. |

**Belgeler arası düzen (V-37):**
- Bu belge üst şartnamedir.
- [7. belge](RISKLER_VE_TASARIM_KARARLARI.md) karar defteridir. Çelişkide V kayıtları geçerlidir.
- Ayrıntılı gerekçe ve ölçümler 1–18. belgelerdedir:
  - [16. belge](ANA_DOKUMAN_UYUM_RAPORU.md): 0.1 ile kod arasındaki çelişkiler;
  - [17. belge](FAZ_0_ENVANTER.md): Faz 0 envanteri;
  - [18. belge](FAZ_1A_VERI_MODELI.md): kesin veri modeli.

### 0.1'den 0.2'ye değişenler

| § | Değişiklik | Dayanak |
| --- | --- | --- |
| 1.2 | Son Tren oynanabilir hikâyeler listesinden çıktı. Son Tren 0.4 koridorunun sonudur. | 16. belge Ç-3 |
| 1.4 | "Ayna" aşamasının tanımı düzeltildi | 5. belge §6 |
| 3 | K-31 eksenleri ile "farklı başlangıç" ve "farklı ilişki" alt türleri eklendi | V-26, V-32 |
| 3.8 | Yaşanışın sınırı eklendi: gövde, kök kararlar ve tek kol | V-39 (K-46) |
| 4.1, 4.2 | A·TAKSİ ve A·ARABA cümleleri kaynağa göre düzeltildi | 13. belge §0, §1 |
| 4.5, 7.2, 19 | C13'ün hükmü onaylı | V-44 (K-40) |
| 5 | Kök dallanma onaylı. Kavşak akıştan çıkar. Metinler henüz yazılmadı. | V-39, V-44 (K-02, K-10) |
| 6.1, 6.2 | A18'in tek bayrağa bağlı olduğu belirtildi. Liste düzeltildi. | 16. belge §2 |
| 7.3 | Bekleyen oyun anı ve kapı işaretinin halleri eklendi | 2. belge §8 |
| 8.2 | "Buradan yeniden yaşa"nın kuralı eklendi | V-40 (K-47) |
| 10.2, 10.3 | Kapı koşulları öneri değil, **onaylı yeni koşul**. B17 tabloya girdi. Bekleme Salonu ve Son Tren ayrıldı. | V-44 (K-05, K-16, K-17) |
| 11 | Kayıt modeli kesinleşti | 18. belge |
| 11.4 | Eski kayıtların gerçek durumu ölçüldü | 18. belge §6 |
| 13.4 | 0.4 hikâyelerinin birbirini okuması tanımlandı | V-42 (K-49) |
| 14 | A'nın tek anısı; Son Tren düzeltildi | V-41 (K-48), V-44 (K-11) |
| 16 | "0.4 kayıtları" yerine "sürüm 1 kayıtları (0.3–0.5.0)"; atomik yazım ve "Yeniden başla" | V-43 (K-50) |
| 18 | Faz sırası 0 → 1a → 1b → 2 → 3 → 4 → 5 | V-38 (K-45) |
| 21 | Onayların sınırları | V-45, V-46 |

---

## 0. Bu dokümanın amacı

THE UNCHOSEN'ın mevcut yapısını gerçek bir yaşam ağacı sistemine dönüştürmek. Bu sistemde:
- oyuncunun kararlarıyla farklı yaşamlar ortaya çıkar;
- tamamlanmış hayatlar tekrar oynanabilir;
- geçmiş seçimler kaybolmaz;
- hikâyeler birbirinden bağımsız yaşanır.

Bu belge önceki revizyonlarda ayrı ayrı ele alınmış tasarımları tek sistem altında birleştirir: anlatı, ağaç, kayıt, tekrar oynama, Mert'in oyunu ve koridor.

Amaç yeni hikâyeler üretmek ya da mevcut hikâyeleri yeniden yazmak değildir. Önce elimizdeki içeriğin doğru bir mimariyle çalışmasını sağlamaktır.

### 0.1 Ana hedef

Oyuncu bir karar verdiğinde yalnızca farklı bir metin ya da farklı bir son görmemelidir. Bazen tek bir karar şunları değiştirebilmelidir:
- sonraki haftaları;
- yaşanan mekânları;
- karşılaşılan insanları;
- kurulan ilişkileri;
- üstlenilen sorumlulukları;
- sonraki kararları;
- kişinin kendisi ve diğer karakterler hakkındaki gerçekleri.

Oyuncu tamamladığı bir hayatı yeniden yaşayabilmeli, daha önce verdiği bir karara dönebilmeli ve farklı bir seçimle daha önce karşılaşmadığı olayların içine girebilmelidir.

**Yeni yaşanış eski yaşanışı silmez.**

### 0.2 Oyunun temel sorusu

> "Taşıdığım şeyi birine verebilir miyim?"

Bu soru yalnızca Mert'in hikâyesine ait değildir. Farklı karakterler ve hayatlar boyunca değişen biçimlerde karşılık bulur.

### 0.3 Başarı ölçütü

Başarı yol sayısıyla ölçülmez (V-19, V-22):
- Yol sayısını 2.752'den 4.160'a çıkarmak tek başına ilerleme değildir. 4.160 yolun yalnızca 38'i hayatın yönünü değiştiriyordu.
- B13 ile C13'ün güçlü görünen ayrışmaları sonraki haftalara taşınmıyor.

**Başarı ölçütleri:**
1. Gerçekten farklı yaşamların oluşması.
2. Kararların nedensel sonuçlarının korunması.
3. Karakterlerin alternatif hayatlarda anlamlı biçimde değişmesi.
4. Tamamlanmış hayatların kayıpsız saklanması.
5. Geçmiş kararların yeniden keşfedilebilmesi.
6. Mert'in oyununun dış hikâyeyle organik biçimde birleşmesi.
7. Mevcut 0.4 içeriklerinin bütünlüğünün korunması.

---

## 1. Projenin genel yapısı

### 1.1 Dış katman: Mert'in hayatı

Oyuncu önce Mert'in hayatını yaşar. Mert:
- 29 yaşında;
- gece resepsiyonisti;
- borçları ve ailesiyle ilgili çözülmemiş meseleleri var;
- yazmak ve bir oyun yapmak istiyor;
- kendi hayatındaki bazı gerçeklerle yüzleşmekten kaçınıyor.

Mert'in hayatı bir olayın ardından farklı ihtimallere ayrılır:
- kaza olabilir ya da olmayabilir;
- oyun geliştirmeye başlayabilir ya da başlamayabilir;
- ilişkileri ve geçmişiyle yüzleşme biçimi değişebilir.

Mert'in hikâyesi oyunun yalnızca başlangıcı değildir. Kendi başına tamamlanmış, alternatif yaşamları olan ana hikâyedir.

### 1.2 İç katman: Mert'in geliştirdiği oyun

Mert belirli bir hayatında oyun geliştirmeye başlar. Bu oyun, oyuncunun elindeki THE UNCHOSEN'dır (V-2).

İç katmanın parçaları:

| Parça | Ne |
| --- | --- |
| Koridor | İç koridor: Mert'in oyununun ekranı |
| **200 TL, Son Mektup, Yanlış Kapı** | Mevcut 0.4 sürümündeki gerçek, oynanabilir hikâyeler (V-9). Özet olarak değil, tam içerikleriyle oynanır. |
| Son Tren | Oynanabilir bir hikâye değil. **0.4 koridorunun sonu:** üç 0.4 hayatı tamamlanınca kendiliğinden açılan son sahne. İç koridorda yalnızca `b_used` yaşanışlarında bulunur (K-05). |
| Bekleme Salonu | Koridorda var. Girilemez; hiçbir hayatta açılmaz. |
| Otel kapısı | İç koridordaki Boş Vardiya kapısı. Girilemez (K-18 açık). |

### 1.3 İki katman arasındaki ilişki

| Dış katman | İç katman |
| --- | --- |
| Mert'in gerçek hayatı | Mert'in geliştirdiği oyun |
| Mert'in kararları | Oyuncunun iç hikâyelerde verdiği kararlar |
| Mert'in odası | Koridorun açıldığı alan |
| Mert'in oyunu geliştirmesi | Yeni kapıların ortaya çıkması |
| Oyun anının bitişi | Oyuncunun Mert'in odasına, ayrıldığı ana dönmesi |

- İki katman aynı dünyanın parçalarıdır. Karakterler bu bağlantıyı bilmez.
- Bir hayatın karakterleri başka bir hayatın yaşandığını hatırlamaz. Mert'in farklı hayatları birbirinin olaylarını bilmez.
- Bunları birleştiren oyuncudur.

### 1.4 Anlatıdaki büyük keşif

Oyuncu başlangıçta Mert'in geliştirdiği oyunun kendi oynadığı oyun olduğunu bilmez. Bağlantı altı aşamada anlaşılır (5. belge §6; 2. belge §6):

| Aşama | Ne olur |
| --- | --- |
| **0 · Tohum** | Tek ışıklı koridor, kapı ve "Telefon titrer." *Lobi*'nin kimsenin girmediği kapısı. |
| **1 · Yankı** | Mert'in odasında koridorun uğultusu: B'de odada, A'da lobide, C'de çantada |
| **2 · Sezgi** | Mert'in yarım oyununda tek bir kapı: B'de ilk oyun anı; A ve C'de kapalı an |
| **3 · Tanıma** | İlk oyun anından dönüş. Kadraj açılır: Mert'in ekranındaki koridor, oyuncunun oyuna başladığı koridordur. |
| **4 · Ayna** | Mert'in iç koridorunda otel kapısı: Deniz ve Sadık (`b_used`) ya da yalnızca bir anahtar deliği (`b_left_out`). Oyuncunun koridorunda aynı yerdeki kapı onu Mert'in kendisine götürmüştü. |
| **5 · Soru** | Hayat biter; oyuncu kendi koridoruna döner. Açılışta karanlık olan kapılar yanıyor. "Ben şimdi kimin hikâyesini oynuyorum?" |

**Kurallar (K-19, V-44):**
- Hiçbir karakter bağlantıyı açıklamaz.
- "THE UNCHOSEN" ve "koridor" Mert'in hayatında yazılmaz.
- Oyuncu bağlantıyı kendisi keşfeder.

---

## 2. Değişmez tasarım ilkeleri

Aşağıdaki ilkeler bütün mimari ve içerik kararlarının üzerindedir.

### 2.1 Karar hayattan doğar

- Oyuncuya "kaza olsun / olmasın" seçeneği verilmez.
- Kararlar karakterin içinde bulunduğu durumdan doğar.
- Kaza gibi büyük olaylar birden fazla bağımsız etkenin birleşmesiyle olur.

### 2.2 Bir kararın sonucu gecikebilir

Her kararın iki ekran içinde görünmesi gerekmez (V-23). Sonuç şu yollarla gelebilir:
- birkaç dakika sonra;
- haftalar sonra;
- bir ilişkinin değişmesiyle;
- başka bir karakterin kararıyla;
- finalde.

Önemli olan kararın belirlenmiş ve izlenebilir bir sonucunun olmasıdır. Yalnızca metin varyasyonu üreten kararlar anlamlı yaşam dallanması sayılmaz.

### 2.3 Hayatlar birbirini bilmez

- B'de Mert'in yaptığı oyun C'de kendiliğinden yapılmış olmaz.
- Bir yaşanışta açılan iç oyun kapısı başka bir yaşanışın iç koridorunu değiştirmez.
- Bir karakter başka bir ihtimalde yaşanan olaydan söz etmez.

### 2.4 Oyuncunun geçmişi korunur

Oyuncunun yaşadığı her karar dizisi saklanır. Yeni bir hayat ya da yeni bir karar:
- eski yaşanışı silmez;
- eski yaşanışın sonunu değiştirmez;
- eski yaşanışın karakter ilişkilerini geriye dönük değiştirmez;
- eski yaşanışın kapılarını başka bir yaşanışa taşımaz.

"Yeniden başla" da arşivi silmez (§16.4).

### 2.5 Yeni hayat yapay biçimde üretilmez

Tek başına şunlar yeni hayat sayılmaz: bir mekânın değişmesi, bir gecenin farklı yaşanması, tek bir karakter rolünün değişmesi (V-36).

Yeni hayatın sonraki haftaları, olayları, ilişkileri ve kararları da değişmelidir.

### 2.6 Mevcut hikâyenin kimliği korunur

Yeni mimari BOŞ VARDİYA'yı ortadan kaldırmak için değil, onu doğru biçimde dallandırmak için kurulur. Korunacaklar:
- ton ve diyaloglar;
- karakter ilişkileri;
- görsel dil ve ses atmosferi;
- oyun ritmi;
- sonlar.

Yeni mimari nedeniyle gereksiz yeniden yazım yapılmaz.

---

## 3. Temel kavramlar ve tanımlar

### 3.1 Hayat

Kendi nedensel geçmişi, olay örgüsü, karakter ilişkileri ve sonraki haftaları olan bağımsız yaşam kolu.

**Altı test** birlikte, gerekçeyle değerlendirilir (V-28):

| Test | Soru |
| --- | --- |
| Yer / rutin | Karakterin günlük yaşamı değişiyor mu? |
| İnsanlar | Karşılaştığı ya da ilişki kurduğu insanlar değişiyor mu? |
| Sorun | Haftalar boyunca yaşadığı temel sorun değişiyor mu? |
| Sonraki kararlar | Yeni yaşamda farklı kararlar mümkün oluyor mu? |
| Zaman | Ayrışma sonraki haftalara taşınıyor mu? |
| Tohum | Sonraki olayların kaynakta dayanağı var mı? |

**Hüküm kuralı (V-32):** Ayrı hayat için şunların hepsi gerekir:
- Zaman testi geçer;
- devamı için Tohum testi geçer;
- haftalar boyunca Yer/rutin ya da Sorun testi geçer;
- İnsanlar ya da Sonraki kararlar testi geçer.

Yüzde farkı ya da ekran sayısı tek başına ayrı hayat kararı vermez.

### 3.2–3.4 Ayrı hayat olmayan farklar (V-24, V-32)

| Alt tür | Tanım | Örnek |
| --- | --- | --- |
| **Farklı rol** | Bir karakterin belirli bir olayda farklı görev ya da konum üstlenmesi: tanık, aracı, başlatan, yardım eden | B13 |
| **Farklı ara olay** | Genel akış korunurken bir olayın farklı yaşanması | C13 |
| **Farklı son** | Aynı haftalar, başka gelecek | C11 × C13 |
| **Farklı başlangıç** | Aynı hayata başka bir giriş | — |
| **Farklı ilişki** | Aynı olaylarda bir ilişkinin başka kurulması | A11 (`d_a_helped`) |

**Sonların eksenleri (K-31, V-26):** Sonlar üç eksenle işaretlenir: yıllar, ilişkiler, kimlik.

### 3.5 Yankı

Bir kararın başka bir ekranda bıraktığı küçük iz: metin, ses, eşya ya da hatırlama. Yankılar anlatıyı zenginleştirir ama tek başına yeni hayat sayılmaz.

### 3.6 Karar noktası

Oyuncunun yeniden dönebileceği seçim noktası. Her kart bir karar noktasıdır; ağaçta düzeyine göre çizilir (§7.1).

### 3.7 Yol

Bir başlangıçtan itibaren verilen kararların oluşturduğu benzersiz karar dizisi. Aynı dizi yeniden yaşanırsa yeni bir yol oluşmaz.

### 3.8 Yaşanış

Oyuncunun bir hikâyeyi belirli kararlarla oynadığı tek deneyimin kaydı. Aynı yol tekrar oynanabilir. Her yaşanışın kendi kimliği ve geçmişi vardır.

**BOŞ VARDİYA'da bir yaşanış (V-39, K-46):**
- gövde (Prolog ve Kırılma);
- kök kararlar;
- **tek bir hayat kolu**.

Kolun sonu yaşanışın sonudur. Son Perşembe hiçbir yaşanışın parçası değildir (§14).

### 3.9 Ortak bölüm

Birden fazla hayatın **aynı düğümleri aynı metinle** paylaştığı bölüm. Örnek: A·TAKSİ ve A·ARABA'nın A7–A14 bölümü.

- Ortak bölüm tekrar oynamada silinmez ve hatırlanan ekran dışında hızlandırılmaz.
- [ÖLÇÜM, 18. belge §4.3] Aynı düğümü paylaşmak yetmez. A4–A6, A18 ve A20 iki hayatta da görünür, ama metinleri `a_taxi`'ye göre değişir. Bu yüzden ortak bölüm sayılmazlar.

### 3.10 Anı

Bir hayat kolunun finalde temsil edilmek üzere seçilmiş tamamlanmış yaşanışı. Final triptiği her koldan bir anı okur.

---

## 4. Mevcut hayat ağacının kesin durumu

Dört hayat onaylıdır (V-25): A·TAKSİ, A·ARABA, B·EKRAN, C·EV. Hayatların adları kesinleşmiştir.

### 4.1 A · TAKSİ: "Yan yana, görmeden"

A2'de Mert, Selim'e taksi çağırır.
- Selim otuz yıl otobüs kullandıktan sonra ilk kez yolcu olur.
- Arabayı kullanmaz. ARABA'daki direk kazası bu hayatta yaşanmaz.
- Dört perşembe Derya'nın yanında durur. Derya onu görür; Selim onu göremez.
- Derya sonunda babasına adını söyleyebilir.
- Mert çoğunlukla pencereden bakan bir tanıktır.
- Kitap Derya'ya ulaşmaz.

**Soru:** Bir insanın yanında olmak, onu gerçekten görmek midir?

### 4.2 A · ARABA: "Emanet"

Mert taksi çağırmaz.
- Selim arabasına biner; otelin arkasında direğe çarpar.
- Sol elini yaralar ve bunu gizler.
- Sinop'a gitmeye karar verir.
- Kitap Selim'den Mert'e geçer. Mert kitabı Derya'ya ulaştırabilir ya da çekmecede bırakabilir.
- Baba ile kız **hiç yüz yüze gelmez.** Bağ, kitabın yazısı ve bir telefon sesidir (A19-Ba).
- Mert ile Derya yüz yüze gelir.
- Hatice'nin sesi yalnızca bu hayatta duyulur.

**Soru:** Birinden kalan şeyi başka birine emanet etmek mümkün müdür?

### 4.3 Ortak bölüm A7–A14 [ÖLÇÜM]

| Ölçüm | Değer |
| --- | --- |
| Ortalama uzunluk | 14,7 ekran |
| A'nın kelimeleri içindeki payı | %42 |
| İki hayatta metin | Birebir aynı |
| İkinci yaşanışta daha önce görülmüş ekran | Oynama sırasına göre %57–70 |

Ayrışma A2'de olur. Ortak bölümün içeriği silinmez ve kısaltılmaz.

### 4.4 B · EKRAN

Mert kazadan sonra oyun geliştirmeye başlar.
- Ana çatışması: bitirme korkusu ve kendi hikâyesiyle yüzleşmek.
- Kaan'la oyun geliştirme ilişkisi önemli.
- Borç, aile ve başkalarının hikâyelerini kullanma meselesi sürer.
- Selim'le yüz yüze gelir; Derya ile otel çevresinde karşılaşır.
- Mert'in oyunu, iç koridorun ve kapıların ortaya çıkmasını sağlar.

**Soru:** Bir hikâyeyi bitirmek, onun sorumluluğunu da üstlenmek midir?

### 4.5 C · EV

Mert oyun geliştirmez.
- Evde kalır. Gülten'in gelişiyle anne-oğul ilişkisi öne çıkar.
- Babanın öldüğü gece ve Mert'in geçmişi konuşulur.
- C11: gerçeği söyleme ya da söylememe kararı.
- C13: ameliyat haftasında annesinin yanında olma ya da olmama kararı.

**Soru:** Bir gerçeği söylemek, geçmişteki yokluğu telafi edebilir mi?

### 4.6 Dört hayatın dışında kalanlar

- Yeni hayat eklenmez (V-8, V-44 / K-42).
- **Beklemede:** D · MASA, E · YOL.
- B13 farklı roldür (V-34). C13 farklı ara olay ve farklı sondur (V-44 / K-40). İkisi de büyütülmez.
- C7 ile A9 beklemededir.

---

## 5. Kök dallanma ve kazanın nedenselliği

**Onaylı:** K-01 (V-16), K-02, K-10 (V-44), K-46 (V-39).

**Durum:** Metinler henüz yazılmadı. Faz 1b'de öneri olarak sunulur; kaynak dosyalara ancak ayrı onayla uygulanır (V-38).

**Kavşak** (`K5~hub`) ana hikâye akışından çıkar. Kol kök kararlarla seçilir:

### 5.1 Ç2 · Söz (`CAT2`)

Kaan'ın isteğinden sonra Mert'in cevabı: "Koyacağım." Bu gece göndereceğine söz vermek (`k_promised`). Bu karar tek başına kazayı doğurmaz.

### 5.2 K3 · Geç kaldın (kaynakta var)

Seçenekler:
- kask, anahtar ve kapı;
- Nuri Bey'e yaz (`k_texted`).

Bu karar da tek başına kazayı doğurmaz.

### 5.3 Kazanın koşulu: `k_promised ≠ k_texted`

| Ç2 | K3 | Sonuç |
| --- | --- | --- |
| Söz yok | Kaskla çık | A · Fren |
| Söz yok | Nuri'ye yaz | Kaza |
| Söz var | Kaskla çık | Kaza |
| Söz var | Nuri'ye yaz | A · Fren |

- Kaan'ın mesajının geliş gerekçesi her kombinasyonda sahne akışına dayanır (10. belge §1). Kaan'ın mesajı bir ila üç ekran öncesinden doğal bir bağlam kazanır.
- Kaza bir seçimin cezası değildir. Oyuncuya ahlaki ders vermek için kullanılmaz.
- Telefonun titremesi tek başına kaza işareti değildir.

### 5.4 Ç3 · Altı hafta (`CAT3`)

Kaza sonrası:
- yazı ya da laptopu açmak → **B · EKRAN**;
- sessizlik ya da çantayı kapalı bırakmak → **C · EV**.

B1 iki kolda ortaktır (K-02).

### 5.5 Faz 1b'de öneri olarak yazılacak metinler

- CAT2 kartı ve sağ tarafında Kaan'ın cevabı;
- K3a'nın iki koşullu işlev satırı;
- K4'te "Telefon titrer." satırının koşulu;
- CAT3 kartı;
- Liste kartı ile B18 ve F4 satırları;
- B9'da işi kabul satırı.

Kaynak: 7. belge §3.

---

## 6. Derya'nın yaşam ağacı

Derya'nın kendi kararları, ekonomik koşulları, ailesi ve babasıyla ilişkisi vardır. Hikâyesi yalnızca Mert'in hayatındaki bir yan karakter anlatısı değildir.

### 6.1 A hayatı

- Borcu ve çeviri işi öne çıkar.
- **A9:** Kendi borcunu yöneticisi Banu Hanım'a söyler ya da söylemez (`d_a_told`).
- **A11:** Arayan kişiye yapılandırma hakkını anlatır ya da yalnızca senaryoyu okur (`d_a_helped`).
- **A18:** Sonuçlar tek bir bayrağa (`d_a_told`) bağlıdır:
  - söylediyse yapılandırma onaylanmış, annesine gerçeği söylemiş, çeviri yirminci sayfada;
  - söylemediyse ikinci ihtarname gelmiş, çeviri on ikinci sayfada.
- A2'nin sonucuna göre Selim'le ilişkisi değişir.

### 6.2 B hayatı: Liste (V-20; metin Faz 1b'de)

B'de Derya'nın iş dünyası ve ekonomik bağımsızlığı öne çıkar.
- Bordroya girer, avans alır, borcu kapanır. Annesi kızının nerede çalıştığını bilmez.
- **Dördüncü hafta:** Maaş listesinde adı görünür. "Liste" kartı (`d_b_owned`):
  - Derya işte doğruyu söyler; ya da
  - bir "Hallettim" daha der ve yalan bir hafta daha tutar.
- Liste'nin sonucu B18'in kurulumunda ve F4'te okunur.
- Annesi yine bilmez. B18'deki "Hangi otel?" sorusu açık kalır.

### 6.3 C hayatı

Aile ve dürüstlük ekseni öne çıkar. Zarf önerisi geri çekildi (V-20). Mevcut C içeriği korunur:
- Derya'nın kendi kararı;
- Nevin ve Gülten ile aile ilişkileri;
- Nuri'nin itirafı;
- C15 ve C16'daki kararlar.

Nevin'in Selim'in 22:00'de geldiğini bilip bilmediği konusunda kaynakta olmayan yeni bir gerçek üretilmez (V-19).

### 6.4 Temel kural

Derya'nın alternatif hayatları Mert'in kararlarının otomatik sonucu gibi tasarlanmaz. Derya'nın kendi hayatı, seçimleri ve nedenselliği vardır (V-12).

---

## 7. Yaşam ağacının görünümü ve etkileşimi

Yaşam ağacı, oyuncunun geçmişini keşfettiği ana arayüzdür.

### 7.1 Görsel hiyerarşi

| Düzey | Anlam | Çizgi |
| --- | --- | --- |
| Kök çatalları | Hayatları ayıran kararlar: CAT2, K3, CAT3; hayat çatalı A2 | Kalın |
| Dal çatalları | Bir hayatın içindeki önemli ayrımlar; yön kataloğundan, K-31 eksenleriyle | Orta |
| İnce dallar | Küçük varyasyonlar ve yankılar | İnce |

Ağaç oyuncuya şunları göstermez (V-22):
- yol sayısı ya da puan;
- yüzde;
- başarı çubuğu;
- kombinasyon sayısı.

### 7.2 Dört hayatın görünümü

- A·TAKSİ, A·ARABA, B·EKRAN ve C·EV görünür.
- A2'de A ikiye ayrılır. A7–A14 ortak bölüm olarak işaretlenir.
- B ve C ayrı hayat olarak kalır.
- C13 ve B13 karar noktasıdır. Bunlardan "C·Eskişehir / C·Otel" ya da "B·Tanık / B·Aracı" adlı hayat dalları oluşturulmaz.

### 7.3 Ağaçta durumlar

| Durum | Gösterim |
| --- | --- |
| Yaşanmış | Işıklı dal. Dokununca o yaşanışın izleri; "Hatırla" ve "Buradan yeniden yaşa". |
| Görülmüş ama yaşanmamış | Sönük dal: kartta görülen öbür seçeneğin etiketi |
| Henüz keşfedilmemiş | Tomurcuk: yaşanmamış bir tarafın içindeki bir sonraki çatal; etiketsiz |
| Tamamlanmış yaşanış | Arşivlenmiş kayıt |
| Yarım yaşanış | Kaldığı yerde işaret; oradan sürer |
| Eski yaşanış (sürüm 1) | Arşivlenmiş kayıt; günlüğü eksikse "eski" işaretiyle (§11.4) |
| Seçilmiş anı | Kolun ucunda anı işareti |
| Mert'in oyun kapıları | Yaşanışın yanında küçük simgeler: ses, yazılmamış (kapalı an), yapılmış, yaşanmış |
| Bekleyen oyun anı | "Geri dön" denen oyun anı, o yaşanışın dalında; oradan girilir |

### 7.4 Karar noktasına geri dönme

Oyuncu şunları yapabilir:
- baştan yaşamak;
- herhangi bir karar noktasından yeniden başlamak;
- önceki bir yaşanışı hatırlamak;
- tamamlanmış bir hayatı yeniden oynamak.

Önceki seçimler yeni yaşanışın seçimi olarak taşınmaz. Oyuncu kararları yeniden verir. Tek istisna §8.2'dir.

---

## 8. Tekrar oynama ve hatırlanan ekran

Amaç içeriği azaltmak değil, daha önce yaşanmış bölümlerin deneyimini akıcı hale getirmektir.

### 8.1 Baştan yaşa

Yeni bir yaşanış oluşturulur. Bütün kararlar yeniden seçilir.

### 8.2 Buradan yeniden yaşa (V-40, K-47)

1. Oyuncu ağaçta bir karar noktası seçer.
2. O noktaya kadarki kararlar önceki günlükten **sessizce** kurulur. Bu kararlar yeni yaşanışın seçimleri sayılmaz; yalnızca yaşanışın **başlangıç koşullarıdır**. Yeni kayıtta `parent` ve `fork` olarak saklanır.
3. Oyuncu, çatal kartından önceki ilk metin ekranından başlar.
4. Çatal kartı ve ondan sonraki bütün kartlar boş gelir.
5. Eski yaşanış değişmez.

Ortak bölüm, çatal noktası ondan önceyse yeniden yaşanır; sonraysa başlangıç koşuludur. Bu, ortak bölümün atlanması değil, oyuncunun bilerek seçtiği bir dönüş noktasıdır (V-5).

### 8.3 Hatırla

Tamamlanmış bir yaşanış salt okunur olarak yeniden gösterilir.
- Bayraklar, oyun kapıları ve final anısı değişmez.
- Yeni seçim alınmaz; yeni yaşanış oluşturulmaz.
- Hatırlama kayda yazılmaz.

### 8.4 Hatırlanan ekranın davranışı (V-33, V-44 / K-12, K-43)

- Daha önce görülmüş ve **birebir aynı çözülmüş metne** sahip ekranlar hızlı akar.
- Her ekran yine gösterilir. Dokunmak yalnızca o ekranın akışını tamamlar.
- Tek hareketle birden fazla ekran atlanamaz. "İleri sar", "bölümü geç" ya da "karara kadar git" yoktur.
- Kartlar her zaman boş gelir. Önceki seçim otomatik taşınmaz.
- Önceki seçimin izi gösterilirse varsayılan seçim gibi gösterilmez.
- Görünüm sönük olabilir ama okunabilir olmalıdır.
- Oyun testinde oyuncu hatırlanan ekranları okumadan sürekli dokunuyorsa hızlandırma azaltılır. İçerik kısaltılmaz.
- Hatırlanan ekranın bir ayar seçeneği yoktur; hızı oyun testine göre ayarlanır.

---

## 9. Ortak bölümler ve A7–A14 tekrarı

A7–A14, A·TAKSİ ile A·ARABA'nın ortak geçmişidir. Tekrar oynanması tasarımın doğal parçasıdır.

### 9.1 Korunacaklar

- Hiçbir ekran silinmez; metinler kısaltılmaz.
- Yeni fark yaratmak için yapay satır eklenmez.
- Önceki yaşanışın kararları otomatik seçilmez; kartlar yeniden sorulur.

### 9.2 Ağaç işareti

A7–A14 iki hayatın ortak bölümü olarak görünür. Oyuncu bu bölümün iki hayatta da aynı olduğunu anlayabilmelidir.

### 9.3 Önceki seçimin izi

İlk aşamada kartta gösterilmez. Yalnızca oyun testinde tekrar yorgunluğu kanıtlanırsa yeniden değerlendirilir (V-33).

### 9.4 Tekrar yorgunluğu testi

Ölçülecekler:
- Oyuncu ortak ekranları okuyor mu, yoksa sürekli dokunmaya mı başlıyor?
- Karar kartlarını yeniden düşünüyor mu? Önceki seçimleri hatırlıyor mu?
- Ortak bölümün hikâye açısından önemini anlıyor mu?

Çözüm sahneleri atmak değil, tekrar deneyimini doğru hızlandırmaktır.

**Gövde de tekrar eder (R36).** Her yeni yaşanışta gövde 29–32 ekran, 3 kart sürer [ÖLÇÜM]. Burada da aynı kurallar uygulanır: hatırlanan ekran ve ağaçtan K3 ya da CAT3'ten "buradan yeniden yaşa".

---

## 10. Mert'in oyunu ve koridor sistemi

### 10.1 Açılış (V-6, V-10)

Oyun Mert'in hayatıyla başlar.
- Koridorda yalnızca BOŞ VARDİYA kapısı ışıklıdır.
- Diğer kapılar karanlık ve sessizdir; yapılmamış ama yaklaşılabilir.
- Mevcut koridor çizimi, müzik, ses ve yaklaşma ritüeli korunur.
- Oyuncu henüz 200 TL, Son Mektup ve Yanlış Kapı'nın Mert'in oyunu olduğunu bilmez.

**[KAYNAK]** Bugün açılışta beş kapı sırayla yanıyor. Tek ışıklı açılış Faz 4'te iç katmanla birlikte gelir. Daha önce gelirse yeni oyuncu hiçbir 0.4 hayatına ulaşamaz.

### 10.2 Kapıların ortaya çıkması

Mert bir hayatında oyun geliştirdikçe kapılar yapılır.
- Kapının **yapılması** ile oyuncunun onu **yaşaması** ayrı durumlardır.
- Girilebilen iç kapılar: Yanlış Kapı, 200 TL, Son Mektup.
- Bulunan ama girilmeyenler: Son Tren, Bekleme Salonu, otel kapısı.

### 10.3 İç oyun kapılarının koşulları (onaylı yeni koşullar: K-05, K-16, K-17; V-44)

Bunlar 0.4'ün koşulları değil, bu tasarımın onaylı koşullarıdır. 0.4'te üç kapı baştan girilebilir. Bu tablonun dışında kapı koşulu icat edilmez.

**B'deki sıra (K-16):**

| # | Kapı | Ses (duyulur) | Yapılır |
| --- | --- | --- | --- |
| 1 | Yanlış Kapı | B5 | B13'ten sonra |
| 2 | 200 TL | B11 | B16'dan sonra |
| 3 | Son Mektup | B12 | **B17'den sonra**, `b_used` ya da `b_heard` ise |

**Bulunan ama girilmeyenler:**

| Kapı | Koşul |
| --- | --- |
| Son Tren | İç koridorda yalnızca `b_used` yaşanışlarında bulunur; girilmez (K-05). Oyuncunun koridorunda bugünkü koşul korunur: üç 0.4 hayatı tamamlanınca. |
| Bekleme Salonu | Bulunur; hiçbir hayatta girilemez |
| Otel kapısı | `b_used`: Deniz ve Sadık; `b_left_out`: anahtar deliği. Girilemez (K-18 açık). |

A ve C'deki izler 5. belge §4.6'dadır.

### 10.4 İlk oyun-içi kapı (K-24 c, V-14)

1. İlk oyun anında yalnızca tek kapı gösterilir.
2. Oyuncu kapıya yaklaşır, mevcut ses ritüelini duyar ve "Arala"yı kullanır.
3. "İçeri gir" ile kapının ardındaki tam hikâyeye geçer.
4. Dönüşte oyuncu Mert'in koridorunda durur. Yaşanmış kapı görünür; diğer çerçeveler karanlık ve sessizdir. Bu, Tanıma aşamasıdır.

Oyuncunun eşyalarının iç koridorda görünmesi K-20'ye bağlıdır.

### 10.5 Sonraki oyun anları

- İlk dönüşten sonra oyuncu koridorun daha geniş görünümünü tanır.
- O yaşanışta yapılmış kapılar görünür. Her kapı mevcut 0.4 hikâyesine açılır.
- Hikâye bitince oyuncu iç koridora, iç koridordan çıkınca da Mert'in odasına, ayrıldığı ana döner.

### 10.6 A ve C'deki kapalı oyun anları (K-27, V-21)

Mert'in oyunu yapmadığı hayatlarda iç koridora girilemez, ama kapalı oyun anı yaşanabilir.

- **A:** A20'nin metni ile kararı arasında, her A yaşanışında.
  - A20'nin metni değişmez.
  - Veri yapısında düğüm ikiye ayrılır. Bu bir JSON değişikliğidir; Faz 4'te ayrıca onaylanır.
- **C:** C10a'da, yalnızca `c_showed` ile. Annenin "Açılmıyor." satırıyla oyuncunun etkileşimi birbirini yankılar.

Kapalı an açılması gereken bir bulmaca değildir.

### 10.7 Kapalı an modu

Dokuz davranış sapması tek mod altında yönetilir (V-21):
- Kapı açılmaz.
- Kapının arkasında ayak sesi ya da gölge yoktur.
- Işık ya da ses, ulaşılabilir bir alan izlenimi vermez.
- "İçeri gir" seçeneği yoktur. "Vazgeç" mevcut hikâyeye döndürür.
- Kamera oyuncuyu koridorun ortasına taşımaz.
- Dış hayatın kaydı bozulmaz.
- Yeni metin ya da görsel gerekmez.

Oyuncu bunun bilinçli bir anlatı anı olduğunu anlamalıdır. Testte "Açmanın bir yolu var mı?" sorusuna oyuncunun "Bu hayatta yok" anlamını çıkarması hedeflenir (V-18).

---

## 11. Hayat kayıtları ve arşiv sistemi

Mimarinin en kritik teknik gereksinimi. Kesin şema: [18. belge](FAZ_1A_VERI_MODELI.md).

### 11.1 Temel kural

Her yaşanış bağımsızdır. Bir yaşanışın şunları başka bir yaşanışla karışmaz:
- karar günlüğü;
- bayrakları;
- son düğümü;
- tamamlanma durumu;
- iç oyun kapıları;
- anı durumu.

### 11.2 Yaşanış kaydı (kesin alanlar)

| Alan | Tür | Anlam |
| --- | --- | --- |
| `id` | tamsayı | Hikâye içinde sıra numarası. Tam kimlik `story#id`. |
| `story` | metin | `bos_vardiya`, `200_tl`, … |
| `origin` | metin | `play`, `v1_log` ya da `v1_flags` |
| `parent`, `fork` | tamsayı ya da null; `{at, node}` ya da null | Buradan yeniden yaşa (§8.2) |
| `log` | `[[düğüm, "left"\|"right"], …]` | Karar günlüğü |
| `log_complete` | mantıksal | Sürüm 1'den eksik gelen günlükte `false` |
| `status` | metin | `in_progress`, `completed` ya da `legacy` |
| `end` | düğüm ya da null | Son düğüm. BV'de kolun son düğümü. |
| `kol`, `life` | metin | `A`, `B` ya da `C`; `A_TAKSI`, `A_ARABA`, `B` ya da `C` |
| `content` | metin | Hikâye dosyasının özeti |
| `created`, `completed` | Unix saniyesi ya da null | |
| `seq` | tamsayı | Tamamlanma sırası |
| `inner` | `{kapı: yaşanış kimliği}` | Bu yaşanışta oynanan 0.4 hikâyeleri |
| `cache` | `{flags, reached}` | Günlükten türetilir. Günlüğü eksik eski kayıtta tek doğrudur. |

Süren düğüm yaşanışta değil, oturumda tutulur (§12).

### 11.3 Karar günlüğü

Her kart kararı kaydedilir:

```json
[["P3","right"],["P7","left"],["CAT2","right"],["K3","left"],["CAT3","left"],["B6","right"]]
```

- Bayraklar günlükten yeniden hesaplanabilir; motor deterministiktir.
- Günlük tek başına süren ekranı göstermez. Son karardan sonraki metin ekranı oturumda tutulur (18. belge §5).

### 11.4 Eski kayıtlar (sürüm 1) [ÖLÇÜM, 18. belge §6]

**Tamamlanmış BV:**
- Tek kayıttaki üç kol üç yaşanışa bölünür. Gövde kararları üçünde de aynıdır.
- Günlük bayraklardan **%100** kurulur.
- Her kol kendi anısı olur.

**Tamamlanmış 0.4 hayatları:**
- Çoğunda bir kartın iki tarafı aynı bayrağı yazar ya da hiç bayrak yazmaz: 200 TL'de a2, Son Mektup'ta m2 ve m5, Yanlış Kapı'da s1. Oynama sırası da kayıtta yoktur.
- Bu yüzden günlüğün yalnızca o karta kadarki kısmı kesin bilinir.
- Bu kayıtlar silinmez:
  - ağaçta "eski yaşanış" olarak görünür;
  - hatırlanabilir ve yeniden yaşanabilir; ayrıntısı K-51'e bağlı;
  - eşya, MEMORY ve sayım korunur.

**Yarım hikâye:** Sürer.
- BV'de Kavşak kayıtları günlüğü kollara böler.
- Son Perşembe'deyse üç kol tamamlanmış sayılır; oyuncu finale döner.

Oyuncuya eski kayıtların durumu açıkça gösterilir.

### 11.5 Kayıt bütünlüğü

Şunlar hiçbir zaman olmamalı:
- bir yaşanışın bayraklarının başka bir yaşanışa geçmesi;
- bir kapının başka hayatın iç koridorunda açılması;
- yeni yaşanışın eski yaşanışı değiştirmesi;
- eski bir finalin yeni kararlarla geriye dönük değişmesi;
- yarım kalan yaşanışın yanlış düğümden devam etmesi;
- kayıt bozulduğunda bütün arşivin kaybolması.

Bugünkü 0.5.0'da bu son madde gerçek bir risk: yazım atomik değil, yedek yok (R39). Sürüm 2'de giderilir.

---

## 12. Oyun oturumları ve iç içe hikâyeler

Mert'in oyununa girilince dış hikâye duraklar. İç hikâye bitince dış hikâye kaldığı yerden sürer.

### 12.1 Oturum yığını

```
BOŞ VARDİYA (yaşanış)
   │ oyun anı
   ▼
Mert'in iç koridoru
   │ 0.4 kapısı
   ▼
200 TL / Son Mektup / Yanlış Kapı (iç hikâyenin kendi yaşanışı)
   │ hikâye tamamlandı
   ▼
İç koridora dönüş
   │ çıkış
   ▼
Mert'in odası → BOŞ VARDİYA kaldığı yerden
```

### 12.2 Oturum kuralları

- Dış hikâye, iç hikâyeye girilince kaydedilir.
- İç hikâyenin kendi yaşanışı ve günlüğü vardır.
- İç hikâyenin tamamlanması dış hikâyeyi tamamlamaz.
- İç hikâye bitince iç koridor güncellenir.
- İç koridordan çıkınca dış hikâye kaldığı düğümden sürer.
- **Yığın derinliği en fazla 2'dir.** [KAYNAK] Bu derinlik motorla uyumlu: dış oturum `to_dict()` ile yığına alınır, dönüşte `from_dict()` ile geri gelir (16. belge §5.5).
- Hatırla oturumu kayda yazılmaz.

---

## 13. Kapı durumu: oyuncunun koridoru ve yaşanışın koridoru

### 13.1 Oyuncunun koridoru

Oyuncunun oyun boyunca keşfettiği ortak koridor.
- Burada açık bir kapı, oyuncunun o kapıyı daha önce yaşadığını gösterir.
- `revealed` kaydı yalnızca büyür.

### 13.2 Mert'in yaşanışa özel koridoru

Her Mert yaşanışının kendi iç oyun durumu vardır. Bu durum yaşanışın günlüğünden ve ağaç tanımının kurallarından hesaplanır; ayrıca kaydedilmez.

Örnekler:
- Bir B yaşanışında Yanlış Kapı yapılmış olabilir, başkasında yapılmamış.
- Bir B yaşanışında Son Mektup yapılmış olabilir; başkasında yalnızca sesi duyulmuş.

Bunlar birbirine aktarılmaz.

### 13.3 Temel ayrım

| Durum | Kapsam |
| --- | --- |
| Oyuncunun bir kapıyı keşfetmesi | Oyuncu profili (`revealed`) |
| Mert'in bir kapıyı yapması | Yaşanış (hesaplanır) |
| Oyuncunun kapıyı o yaşanışta oynaması | Yaşanış (`inner`) |
| Kapının içindeki hikâyenin tamamlanması | İç hikâyenin kendi arşivi |
| Eşya ve MEMORY | Profil; ilk tamamlanmada kazanılır (K-15) |

Bir yaşanışta yapılmış kapı başka bir yaşanışta kendiliğinden yapılmış olmaz.

### 13.4 0.4 hikâyelerinin birbirini okuması (V-42, K-49)

- **Mert'in yaşanışı içinde:** Bir 0.4 hikâyesi yalnızca **aynı yaşanışta** oynanmış öbür 0.4 hikâyelerini okur.
- **Açılış koridorundan bağımsız oynanan hikâye:** Bugünkü profil düzeyindeki davranış korunur: her 0.4 hayatının en son tamamlanmış yaşanışı okunur.
- BV bayrakları 0.4 hikâyelerine kopyalanmaz. [ÖLÇÜM] Okuyan yok.

---

## 14. Son Perşembe ve anılar

Son Perşembe, A, B ve C kollarının bir araya geldiği finaldir. Hiçbir yaşanışın parçası değildir (V-39).

### 14.1 Açılma koşulu

A, B ve C kollarının her birinde en az bir yaşanış tamamlanınca açılır. Ağaçtan ve koridordan girilir.

### 14.2 Anı seçimi (V-41, V-44 / K-11, K-48)

- Her kolun **tek** anısı vardır.
- A'nın anısı A·TAKSİ ya da A·ARABA yaşanışlarından herhangi biri olabilir. İki ayrı A final paneli yoktur.
- **Varsayılan:** kolda en son tamamlanan yaşanış. Oyuncu başka bir tamamlanmış yaşanışı anı yapabilir.

### 14.3 Finalin davranışı

- Final her anı yaşanışından yalnızca kendi kolunun bayraklarını alır:
  - A anısından `a_` ve `d_a_`;
  - B anısından `b_` ve `d_b_`;
  - C anısından `c_` ve `d_c_`.

  [ÖLÇÜM] F düğümleri bugün 17 bayrak okuyor; hepsi kol önekli. Bu yüzden birleşim çakışmasızdır.
- Final başka bir bayrak kullanmaz ve hiçbir yaşanışa yazmaz.
- F1–F6 metinleri korunur.
- Final seçilen anılara göre farklılaşır ve tekrar ziyaret edilebilir.

### 14.4 Son Tren

- Son Tren, **0.4 koridorunun** sonudur: üç 0.4 hayatı tamamlanınca açılır. Bu koşul korunur.
- BOŞ VARDİYA bu sayıma girmez (`"finale": false`).
- [YORUM] Son Tren, Mert'in oyununun da sonudur. İç koridorda yalnızca `b_used` yaşanışlarında bulunur (K-05).

---

## 15. Teknik mimari

Bu bölüm teknik tasarım temelidir; kod değişikliği izni değildir.

### 15.1 Bugünkü sistemin sınırları [KAYNAK, 17. belge'de doğrulandı]

- `GameManager` hayat başına **son** bayrakları tutuyor; yaşanış arşivi yok.
- `StoryManager` bir hikâyeyi baştan sona yürütüyor. Karar noktasından yeniden başlatma ve iç içe oturum yok.
- `SaveManager` tek kayıt yuvası kullanıyor:
  - yazım atomik değil;
  - yedek yok;
  - sürüm denetimi yok;
  - "Yeniden başla" kaydı siliyor.
- Koridorun açılışında beş kapı sırayla yanıyor.
- Yaşanmış kapılar kilitli: "Kapı artık açılmıyor."
- Ağaç ve yaşanış geçmişi için ayrı bir sistem yok.
- BV'de tek oynanış Kavşak'la üç kolu kapsıyor.

### 15.2 Bileşenler

| Bileşen | Sorumluluk |
| --- | --- |
| `StoryManager` | Düğümleri yürütmek; günlüğe yazmak; yaşanış kapsamlı bayraklar; günlükten kurmak; hatırla modu |
| `TreeManager` (yeni) | Ağaç tanımı; arşiv; çatal ve dal eşlemesi; anılar; ortak bölüm; iç koridor hesabı; oturum yığını |
| `SaveManager` | Sürüm 2; göç; atomik yazım; yedek; kurtarma |
| `GameManager` | 0.4 kapı ve eşya kuralları; tamamlanmış kapıların yeniden oynanması (K-15); Son Tren sayımı |
| `Corridor` | İki mod: açılış ve iç koridor. Aynı görsel dil ve ritüel. Kapalı an modu. |
| `TreeScene` (yeni) | Mobil öncelikli ağaç ekranı: hayatlar, ortak bölüm, yaşanışlar, Hatırla, Buradan yeniden yaşa, Anı yap |

### 15.3 İçerik ve ağaç tanımı ayrımı

Hikâye JSON'u anlatıyı taşır. Ağaç tanımı (`data/trees/bos_vardiya.tree.json`, taslak: 18. belge §4) şunları tanımlar:
- çatal düzeyleri;
- hayatlar;
- ortak bölüm;
- iç kapı kuralları;
- final birleşimi.

Böylece her yeni hayat için hikâyenin tamamını kopyalamak gerekmez.

### 15.4 Veri kapsamı

| Veri | Kapsam |
| --- | --- |
| Karar günlüğü, hikâye bayrakları, ziyaret edilen düğümler, iç koridor durumu | Yaşanış |
| Gövde bayrakları (`p_*`, `k_*`) | Yaşanış (her yaşanış kendi gövdesini yaşar) |
| İç hikâye kayıtları | İlgili hikâyenin arşivi |
| 0.4'ün hayatlar arası okuması | §13.4 |
| Final bayrakları | Anıların kol öneklerinin birleşimi (§14.3) |
| Keşfedilen kapılar, eşya, MEMORY, hatırlanan ekranlar | Oyuncu profili |
| Seçilmiş anılar | Hayat kolu |
| Açık oturum | Oturum yığını |

Bu kapsamlar birbirine karışmaz.

---

## 16. Kayıt sürümü ve geriye uyumluluk

### 16.1 Sürüm 1'den 2'ye geçiş

Sürüm 1, bugünkü `save.json` kaydıdır (0.3–0.5.0). Geçişin adımları (18. belge §6):

1. Kayıt `save.v1.json` olarak kalıcı biçimde yedeklenir. Bu yedeğin üzerine bir daha yazılmaz.
2. Göç her seferinde bu yedekten hesaplanır. Böylece tekrarlanabilir ve idempotenttir.
3. Her yaşanış yeniden oynatılarak doğrulanır. Doğrulama başarısızsa orijinal kayıt korunur.

**Gerçek oyuncu kayıtlarına uygulamak ayrıca onay ister** (V-46).

### 16.2 Yarım kalan hayat

Oyuncu uygulamayı kapatıp açtığında:
- yanlış düğüme dönmez;
- kararları kaybolmaz;
- iç hikâyedeyse doğru oturuma döner;
- iç hikâyeden çıkmışsa dış hikâyede doğru noktadan sürer.

[KAYNAK] Kayıt bugün de her karardan sonra yazılıyor.

### 16.3 Veri kaybına karşı önlemler (V-43; sürüm 2'nin zorunlu parçası)

- Atomik yazım: geçici dosyaya yaz, doğrula, `save.bak` al, adını değiştir.
- Sürüm numarası ve yüklemede sürüm denetimi.
- Bozuk kayıtta yedekten dönüş. Bozuk dosya silinmez, saklanır.
- Eski kayıtların salt okunur korunması.
- Migrasyonun tekrarlanabilir ve idempotent olması.
- Migrasyon başarısızsa orijinal kaydın korunması.

### 16.4 Yeniden başla ve silme (V-43, K-50)

- "Yeniden başla" arşivi silmez. "Baştan yaşa" yeni bir yaşanış oluşturur.
- Bütün kayıtları silmek ayrı bir ayardadır: iki aşamalı onay ve önce yedek.

---

## 17. Test ve doğrulama planı

Sistem yalnızca çalışıyor göründüğü için kabul edilmez. Araç eşlemesi: 16. belge §9.

| § | Testler |
| --- | --- |
| 17.1 Yaşam ağacı | Dört hayatın doğru dallanması; A2 ayrımı; ortak bölümün **hesaplanan ve beyan edilen** halinin aynı olması; B ve C'nin bağımsız kalması; C13 ve B13'ün hayat olarak gösterilmemesi |
| 17.2 Yeniden oynama | Baştan; her karar noktasından; aynı günlükle yeni kayıt açılmaması; bir kararı değiştirerek yeni yaşanış; eski yaşanışın **bayt bayt** aynı kalması; hatırla modunun salt okunur olması |
| 17.3 Ortak bölüm | TAKSİ'den ARABA'ya ve tersi; kartların her seferinde boş gelmesi; önceki kararların taşınmaması; hatırlanan ekranların toplu atlanmaması |
| 17.4 İç oyun | Oyun yapılmadan kapı açılmaması; kapıların doğru yaşanışta görünmesi; giriş, tamamlama, iç koridora ve dış hikâyeye dönüş; başka yaşanışın etkilenmemesi; 0.4 okumalarının §13.4'e uyması |
| 17.5 Kapalı an | A20'nin bölünmesi (metin aynı); C10a; ayak sesi ve gölge olmaması; kamera; "Vazgeç"; kayıt ve ses; bulmaca sanılmaması |
| 17.6 Kayıt | Her karardan sonra kapatıp açma; iç hikâyede kapatma; yarım dış ve iç hikâye; v1 örneklerinden göç (17. belge'deki 7 örnek); bozuk dosya ve `.bak`; yaşanışların birbirini etkilememesi |
| 17.7 Anlatı | Dört kaza durumunun nedenselliği; Kaan'ın mesajının bayrak kontrolü gibi görünmemesi; Derya'nın B ve C'si; kademeli keşif; karakterlerin başka hayatları hatırlamaması; finalin doğru anıları okuması |

**Android:** APK bulutta üretilir. Cihaz testi kullanıcının cihazında yapılır.

---

## 18. Uygulama aşamaları (V-38, K-45)

Her fazın sonunda:
- test sonuçları ve değişen dosyaların listesi;
- kısa rapor;
- **kullanıcı onayı**.

Bir faz onaylanmadan sonraki başlamaz.

| Faz | Amaç | İşler | Değişebilen | Kabul ölçütü |
| --- | --- | --- | --- | --- |
| **0 · Envanter** | Gerçek kaynak durumunu doğrulamak | Kod ve sahne envanteri; veri akışı; v1 kayıt örnekleri; mevcut testler | Hiçbir kaynak dosya | Kaynak değişmemiş; davranış ölçülmüş; çelişkiler listelenmiş. **Durum: çıktı 17. belgede.** |
| **1a · Veri modeli** | Veri sözleşmesini kesinleştirmek | Yaşanış, günlük, bayrak kapsamı, ortak bölüm, hayat-son ilişkisi, ağaç tanımı, göç | Yalnızca belge | Aynı hayat iki farklı dizide bağımsız kaydedilebiliyor; eski kayıt kaybolmuyor (prototipte gösterildi). **Durum: çıktı 18. belgede.** |
| **1b · Metin önerileri** | Kök dallanma ve Liste | §5.5'teki metinler **öneri olarak** | Önce yalnızca belge. `06_SCENES.md` ve JSON ancak ayrı onayla (önce yedek). | Kaynakla çelişki yok; yeni bayraklar belgeli; ölü bayrak yok; `bv_check` ve `narrative_check` temiz |
| **2 · Yaşanış ve arşiv** | Karar dizilerini kayıpsız saklamak | Sürüm 2 kaydı; göç (önce test kayıtları); arşiv; baştan / buradan / hatırla; anı; kilidin kalkması (K-15) | Kod | Aynı hayat farklı seçimlerle yeniden oynanabiliyor; eski yaşanış değişmiyor; kapat-aç doğru; 0.4 bozulmuyor |
| **3 · Ağaç arayüzü** | Geçmiş hayatların görünmesi | Dört hayat, A2, ortak bölüm, düzeyler, durumlar, işlemler | Kod, sahne | Oyuncu hangi hayatı yaşadığını anlıyor; eski yaşanışlara ulaşıyor |
| **4 · İç katman** | Dış hikâye ile iç oyunun birleşmesi | Tek ışıklı açılış; iç koridor; oyun anları; kapalı anlar; oturum yığını; Son Tren koşulu | Kod; JSON (A20, oyun anı düğümleri) ayrı onayla | Oyun yapılmadan kapı açılmıyor; kapı durumu yaşanışa özel; iç hikâyeler tam |
| **5 · Son Perşembe ve bütünleşik test** | Dört hayatın finalde buluşması | Anı birleşimi; finalin yeniden ziyareti; bütün kayıt kombinasyonları; göç; APK | Kod | Dört hayat tamamlanabiliyor; A'nın anısı TAKSİ ya da ARABA olabiliyor; final doğru anıları okuyor; eski kayıtlar korunuyor |
| **Büyüme** | — | Beklemede (V-44 / K-42) | — | — |

---

## 19. Kapsam dışı ve bekleyenler

### 19.1 Yeni hayatlar

D · MASA ve E · YOL beklemede. Yeni hayat için önce dört hayatın mimarisi tamamlanmalı.

### 19.2 Büyüme adayları

| Aday | Durum |
| --- | --- |
| B13 | Farklı rol; ayrı hayat değil; büyütülmez (V-34) |
| C13 | Farklı ara olay ve farklı son; büyütülmez (V-44 / K-40) |
| C7, A9 | Beklemede (V-44 / K-42) |
| B·Yalnız; B·Tanık / B·Aracı; C·Eskişehir / C·Otel | Geri çekildi |
| D · MASA, E · YOL | Beklemede |

### 19.3 Açık kaynak gerilimleri (V-44 / K-41)

C13b ile F3'teki zaman ve mekân gerilimleri açık bırakıldı. Yeni metin ya da olayla kendiliğinden düzeltilmez; düzeltmek ayrı onay ister.

### 19.4 Görsel ve ses

Mevcut koridorun görsel dili, ışık davranışı, sesleri, yaklaşma ritüeli ve atmosferi korunur. Yeni görsel ya da ses üretimi bu belgenin kapsamında değildir.

### 19.5 Açık kararlar

| Karar | Konu |
| --- | --- |
| K-04 | Story Bible §7'nin ifadesi |
| K-14 | Mert'in oyununa ağaçtan ve açılış koridorundan da girilir mi? |
| K-18 | İç koridordaki otel kapısı |
| K-20 | Oyuncunun eşyaları iç koridorda |
| K-54 | Faz 1b metin önerileri (19. belge). Ö-1, Ö-2, Ö-4, Ö-6, Ö-7 onaylandı (V-50); Ö-3′ onaylandı (V-51); Ö-5‴ (b) onaylandı (V-53). Bütün metinler onaylı, uygulanmadı (21. belge). |

**Bu sürümden sonra onaylananlar (Revizyon 13):** K-51 (V-47), K-52 (V-48), K-53 (V-49). Ayrıntı: 7. belge. K-51'e göre oyuncuya karar geçmişinin eksik olduğu açıkça bildirilir.

**Revizyon 19'da onaylananlar (V-54):** K-55 (c): B14c'deki geçiş açıklanmadan kalır, Faz 3 testinde gözlenir. K-56 (b): göçle gelen B anısında B14c `synth`, F4'te Liste satırı yok. K-57 (a): K4 kaza koşulu iki düz koşul. K-58 (a): 0.5.x kayıt güvenliği düzeltmesi (uygulandı, 23. belge). K-59 (a): 18. belge Sürüm 2. Onay bekleyen yeni metin: Ö-6a, "Derya gündüz bankada" (21. belge §3).

---

## 20. Veri ve içerik koruma politikası

- `bos_vardiya.json` yedeklenmeden değiştirilmez. Kaynağı `06_SCENES.md`'dir; JSON `bv_build.py` ile üretilir, elle düzenlenmez.
- 0.4 hikâyeleri silinmez. 200 TL, Son Mektup ve Yanlış Kapı özetlenmez ya da kısaltılmaz.
- Story Bible, zaman çizelgesi ve nedensellik haritası bağımsız kaynaklar olarak korunur.
- Bir kaynakla çelişen yeni gerçek üretilmez. Her yeni anlatı değişikliği kaynak satırıyla gerekçelenir.
- Her yeni bayrağın nerede yazıldığı ve okunduğu belgelenir. Ölü bayrak ve erişilemeyen düğüm denetlenir.
- Eski kayıtlar migrasyondan önce yedeklenir ve geri yüklenebilir.

---

## 21. Claude için çalışma ve yetki sınırları

- Claude projenin üretim ve uygulama sorumlusudur. Kullanıcı proje yöneticisi ve nihai karar vericidir.
- Bu belge teknik ve yaratıcı yönü gösterir. **Uygulama izni değildir.**

### 21.1 Claude'un sorumlulukları

- Kaynakları ve kodu incelemek; çelişkileri ve eksik gereksinimleri bulmak.
- Veri modelini ve test planını hazırlamak.
- Mevcut içerikleri korumak.
- Her fazın sonunda ölçülebilir rapor sunmak: test sonuçları ve değişen dosyalar.

### 21.2 Kullanıcı onayı gerekenler

- yeni hayat;
- hikâye metni değişikliği;
- yeni karakter ya da olay;
- karakter geçmişinin değişmesi;
- görsel ve ses;
- akış değişikliği;
- açık kaynak gerilimlerinin düzeltilmesi;
- kapı koşullarının değişmesi;
- **migrasyonun gerçek kullanıcı kayıtlarına uygulanması**;
- yayın sürümünün değişmesi.

### 21.3 Onayların sınırı (V-45, V-46)

- Mimari ve tasarım kararlarının onayı, uygulama aşamalarına toplu izin değildir.
- Yeni metinler önce öneri olarak sunulur. `06_SCENES.md` ve JSON değişiklikleri ayrı onaydan sonra yapılır.
- Kayıt migrasyonu önce test kayıtlarında doğrulanır.
- Godot yalnızca test için kurulur ve çalıştırılır (V-45). Bu izin şunları kapsamaz: oyun dosyası, sahne, JSON üretimi, kod.

---

## 22. Nihai kabul ölçütleri

- [ ] Oyuncu Mert'in hayatıyla başlar.
- [ ] Mert'in oyunu kademeli olarak keşfedilir.
- [ ] A·TAKSİ ve A·ARABA ayrı hayatlar olarak oynanabilir.
- [ ] B ve C bağımsız hayatlar olarak korunur.
- [ ] A7–A14 ortak bölüm olarak tanımlıdır.
- [ ] Bir yaşanış = gövde, kök kararlar ve tek kol. Kavşak akışta yoktur.
- [ ] Her yaşanışın bağımsız karar geçmişi ve ayrı bayrakları vardır.
- [ ] Tamamlanmış hayatlar yeniden oynanabilir; herhangi bir karar noktasından yeniden başlanabilir.
- [ ] Eski yaşanışlar değişmeden arşivlenir. Hatırla salt okunurdur.
- [ ] Hatırlanan ekranlar toplu atlanmaz. Önceki seçimler otomatik taşınmaz.
- [ ] İç hikâyeler tam içerikleriyle oynanır.
- [ ] Mert'in iç koridoru yaşanışa özeldir. Oyuncunun keşfettiği koridor geçmişi korunur.
- [ ] Kapalı an bulmaca gibi davranmaz.
- [ ] Son Perşembe kol başına tek anıyı okur. A'nın anısı TAKSİ ya da ARABA olabilir.
- [ ] Sürüm 1 kayıtları kayıpsız korunur ya da güvenli biçimde dönüştürülür. "Yeniden başla" arşivi silmez.
- [ ] Bütün sistem Android cihazda test edilir (kullanıcının cihazında).

---

## 23. Son tasarım ilkesi

THE UNCHOSEN yalnızca farklı seçimler sunan bir hikâye oyunu değildir.

Oyuncu bir hayatı yaşar. O hayatın içinde verdiği kararlar, daha önce bilmediği insanlara ve olaylara ulaşmasını sağlar.

Bir kararın ardından başka bir evde uyanabilir. Başka bir insanla tanışabilir. Daha önce hiç karşılaşmadığı bir sorunla uğraşabilir. Bir karakterin hayatında daha önce hiç sahip olmadığı bir yere gelebilir.
