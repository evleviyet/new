# Zindan: tasarım

Durum: **onaylandı ve uygulandı.** §10'daki dört önerinin dördü de kabul edildi. Uygulamada değişen ve ölçülen her şey §11'dedir.
Adlar: hayat **Zindan**, boss **Hükümdar**.

## 0. Alınmış kararlar

| Karar | Seçim |
| --- | --- |
| Bağlantı | **Bağlı zindan.** 200 TL'deki çocuğun o gece oynadığı oyun. |
| Dönüşüm | Gerçek olayların birebir karşılığı yok. Olaylar zindana çocuğun yorumu olarak geçer. |
| Seçicilik | 200 TL'nin her kararı taşınmaz. Yalnızca çocuğun iç dünyasını gerçekten değiştirenler taşınır (bkz. §2). |
| Savaş | Gerçek zamanlı değil; anlatı ve kartlarla ilerler. |
| Gizlilik | Bir seçimin bedeli söylenir, ama boss'un onu nasıl kullanacağı söylenmez. Ekranda sayı, can barı ya da puan görünmez. |
| Boss | Babanın kötü bir kopyası değil. Çocuğun zihnindeki otorite, korku, güven ve beklentinin yansıması. |

## 1. Çerçeve: oyun ne zaman, nerede oynanıyor?

200 TL'nin babası o akşamın sonunda iki şey görür:

> Oğlun odasına gidiyor. Kapı kapanıyor. (b5)
> Gece. Uyuyamıyorsun. Oğlunun kapısının altından ince bir ışık sızıyor. (b_night)

**O ince ışık bu oyundur.** Zindan, bu iki an arasında geçer. Çocuk odasında, babasının eski, ekranı çatlak telefonunda oynamaktadır.

- Baba kapıya dokunmazsa 200 TL şöyle biter: *"Ne gördüğünü hiç bilmeyeceksin."* Oyuncu bu kapıyı açınca babanın hiç bilmediği şeyi görür.
- Baba kapıyı aralarsa (`father_peeked`) çocuğu uyumuş bulur. Oyun o saatte çoktan bitmiştir. Bu yüzden bu bayrak zindanın gidişatını **etkilemez**; yalnızca son satırda görünür (§6). Nedensellik ters işlemez.

**İki katman.** Ekranın çoğu zindandır. Gerçek odaya yalnızca üç kez dönülür, her seferinde bir ya da iki satırla:
- başta: telefon, çatlak, şarj;
- ortada: evin bir sesi;
- sonda: ışık.

Gerçek dünya hiçbir zaman açıklama yapmaz. Bağlantıyı oyuncu kurar.

## 2. 200 TL'den zindana ne taşınır?

### 2.1 Omurga: babanın o akşamki hâli

Bu üç durum birbirini dışlar. Zindanın **sesini**, bazı **kapılarını** ve **Hükümdar'ın davranışını** belirler.

| 200 TL'de | Bayrak | Çocuğun yorumu | Zindanda |
| --- | --- | --- | --- |
| Baba sesini yükseltti | `200_tl:father_harsh` | Bir şeyi yanlış yaptı, ama neyi bilemiyor. | **Sistem emir verir.** Her kararda iki seçenekten birini buyurur ("Zırhı giy."). Buyruğa uyup uymadığını Hükümdar bilir. Savaş bir buyrukla açılır: savaşçı ilk turda bir an donar, ancak buyruğa karşı gelmiş bir savaşçı donmaz. |
| Baba sustu | `200_tl:lived` ve `father_harsh`, `father_tender` yok | Babasının sessizliğini düşünüyor. | **Sistem susar.** Hiçbir karar öncesi ipucu yoktur. Bazı kapılar çalınır ama cevap vermez: bir oda hep kapalı kalır. Hükümdar konuşmaz; savaş sessiz geçer, hamleleri önceden sezilmez. |
| Baba bir havlu getirdi | `200_tl:father_tender` | Ne olduğunu anlamadı, ama oldu. | **Gizli bir oda açılır.** İçinde kuru bir pelerin vardır. Savaşın en kötü anında beklenmedik bir savunma olarak geri döner: *"Omzuna kuru bir pelerin düşüyor."* Bu seçenek nadirdir, çünkü yalnızca Yanlış Kapı'da kurye kadının korkusunu gördüyse açılır. |
| 200 TL yaşanmadı | — | — | Hükümdar'ın yüzü yoktur. Sistem nötrdür. Zindan oynanabilir ama "bilinmeyen bir evde" geçer. |

**İlke:** Babanın hâli savaşın *nasıl* geçtiğini değiştirir, *kazanılıp kazanılamayacağını* değil. Sert bir baba çocuğu yenilgiye mahkûm etmez; sessiz bir baba da zaferi garanti etmez. Oyun ahlak dersi vermez.

### 2.2 Çocuğun kendi günü (dört iz)

| 200 TL'de | Bayrak | Zindanda (dönüşmüş hâli) |
| --- | --- | --- |
| Kardeşi için çikolata aldı | `chocolate` | **Küçük bir ışık** savaşçının peşinden gelir; konuşmaz. Hükümdar ona yönelirse savaşçı ya onu korur (yara alır) ya da saldırır (açık bulur). |
| Poşeti markete geri verdi ("Bu para artık kimin?") | `returned_goods` | **Tüccar sahnesi değişir.** Tüccar baltayı vermeden önce "Bu kılıç kimin?" diye sorar. Kılıcı geri vermeyi seçen savaşçı, Hükümdar'ın zırhı hakkında bir şey öğrenir. |
| Arabanın arkasından koştu, kamyonet onu ıslattı | `c_ran` | **Köprüde su arkadan gelir.** Savaşçı bunu bilir (bilgi): atlamayı seçerse yaralanmaz. Bilgi oyuncuya söylenmez; yalnızca seçenek değişir. |
| Bir saat daha yağmurda kaldı | `stayed_late` | **Elleri üşümüş.** Savaşçı zindana bir yarayla girer: *"Kılıcın sapını tam kavrayamıyorsun."* |

### 2.3 Bilerek taşınmayanlar

- `father_honked`: Çocuk kornanın kimden geldiğini hiç öğrenmez. Zindan çocuğun bilmediğini bilemez.
- `man_turned`, `gift`, `waited_long`, `man_left`: Adam'ın hikâyesidir. Çocuğun gecesine birer ayrıntı olarak sızar, ama bir mekanik taşımaz. Yazarken en fazla tek bir cümleye izin verilir; hiçbiri sahne açmaz.
- `c_ahead` (eczacı kadın sıra verdi): İyi bir aday, ama dördü yeterli. İleriye bırakıldı.
- Senin tablondaki **"Baba çocuğa bir şey öğretir"** satırının 200 TL'de karşılığı yok; o akşam baba bir şey öğretmiyor. Bunun yerine çocuğun **kendi gününden öğrendiği** şey kullanılıyor (suyun arkadan gelmesi, §2.2). Karşılığı olmayan bir anı uydurmamak için bu satırı böyle değiştirdim.

**Ölçüt:** Taşınan her bağ zindanda **en az bir sahneyi, bir seçeneği ya da bir boss davranışını** değiştirir. Yalnızca "göz kırpan" bir gönderme yoktur.

## 3. Zindanın akışı

```
G0–G2  ÇERÇEVE: oda, çatlak ekran, "YENİ OYUN"
Z0     Zindanın kapısı (sabit). Sistemin ilk sözü (baba hâline göre).
H1     Havuz 1 · üst kat · 3 oda
         Zırh (herkes) · Köprü (herkes; c_ran → arkadan su)
         Tüccar (herkes; returned_goods → "Bu kılıç kimin?")
         Kapalı kapı (sessiz baba) · Yağmur odası (stayed_late)
Z1     Ara: evin bir sesi (ÇERÇEVE, tek satır)
M0     Muhafız (sabit). KART: savaş | gizli geçit
H2     Havuz 2 · alt kat · 2 oda
         Sunak (herkes) · Pelerin odası (father_tender)
         Küçük ışık (chocolate) · Gözetleme odası (Hükümdar'ın seni izlediği yer)
B0     Hükümdar'ın kapısı (sabit). Hükümdar'ın açılış sözü.
B1–B3  Savaş: üç tur (§5)
S      Sonuç: Zafer · Kıl payı · Yenilgi
E      ÇERÇEVE: ışık (father_peeked → tek satır)
```

Hedef boyut: 60–80 düğüm, oyun başına 8–10 karar.

Havuzların sırası önemlidir. Bağlı odalar (pelerin, küçük ışık, kapalı kapı, yağmur) havuzun **başına** konur, böylece gerçekleştiklerinde görünmeleri garanti olur. Herkesin gördüğü odalar sona konur.

## 4. Savaşçının durumu (gizli)

Oyuncu bunların hiçbirini sayı olarak görmez. Hepsi cümleyle hissettirilir.

| Unsur | Nasıl tutulur | Nasıl hissettirilir |
| --- | --- | --- |
| **Sağlık** | sayaç `yara` (0–3) | "Sol kolun artık kalkmıyor." Metin `yara` değerine göre değişir. |
| **Ekipman** | `zirh` / `hafif`, `balta` / `kilic` | Seçeneklerin dili: ağır zırhla "Darbeyi karşıla", hafifken "Yana kaç". |
| **Bilgi** | `zayif_nokta` (muhafız), `su_arkadan` (c_ran), `zirh_bilgisi` (tüccar) | Savaşta yeni bir seçenek olarak belirir. Önceden "bilgi kazandın" denmez. |
| **Yetenek** | `sunak` (gücü bedeliyle) | Bir turda çok güçlü bir seçenek; kullanıldıktan sonra bedeli görünür. |
| **Hükümdar'ın hazırlığı** | sayaç `gozlem` (0–3) | Gürültülü ilerleme, buyruğa uyma, sunak kullanımı gibi şeyleri Hükümdar not eder. Savaşta "Seni duydum." gibi tek satırlarla anlaşılır. |

## 5. Hükümdar savaşı

### 5.1 Hükümdar oyuncunun geçmişini tanır

| Savaşçının geçmişi | Hükümdar'ın karşılığı |
| --- | --- |
| Ağır zırh giydi | Ezici saldırılar kullanır (zırh yavaşlığı cezalandırılır). |
| Hafif kaldı / köprüden atladı | Alan saldırısıyla kaçış yollarını kapatır. |
| Gürültülü ilerledi (`gozlem` arttı) | Hazırlıklıdır: ilk turdaki baskın işe yaramaz. |
| Muhafızı yendi | Zırhının zayıf noktası savaşçı tarafından bilinir; bir tur kolaylaşır. |
| Sunağı kullandı | Büyüyü hisseder ve bir turda onu bastırır. |
| Lanetli baltayı aldı | Vuruştan sonraki açığı bekler. |
| *(baba sertse)* | Savaşı bir buyrukla açar. |
| *(baba sessizse)* | Hiç konuşmaz; hamlesi önceden anlatılmaz, yalnızca sonucu anlatılır. |
| *(baba havlu getirdiyse)* | En kötü turda pelerin seçeneği belirir. |
| *(çikolata)* | Bir turda küçük ışığa yönelir. |

**Kural:** Her güçlü yanın bir cevabı vardır, ve o cevap ancak başka bir seçimle hazırlanmış olabilir. Hiçbir donanım tek başına kazandırmaz. Oyuncunun güçlü olduğu yer hedef alınır; tıpkı istediğin gibi.

### 5.2 Tur yapısı

Savaş üç turdur. Her turda:
1. **Hükümdar'ın hamlesi** koşullu metin olarak gelir. Geçmişe göre en öncelikli karşılık seçilir.
2. **İki seçenek** çıkar. Etiketleri ve sonuçları ekipmana ve bilgiye göre değişir.
3. **Turun sonucu** gizli sayaçlara yazılır: savaşçı ya `ustunluk +1` alır ya da `yara +1` alır.

### 5.3 Sonuç

| Sonuç | Koşul (taslak) |
| --- | --- |
| **Zafer** | `ustunluk` ≥ 2 ve `yara` ≤ 1 |
| **Kıl payı zafer** | `ustunluk` ≥ 2 ve `yara` ≥ 2 |
| **Yenilgi** | `ustunluk` ≤ 1 |

Eşikler, bütün yollar ölçüldükten sonra ayarlanacak (§9).

Yenilgi bir "oyun bitti" ekranı değildir. Hikâyenin bir parçasıdır. Telefonun ekranında *OYUN BİTTİ* yazar, ve çocuğun o anki hâli tek satırla verilir.

## 6. Son sayfası ve sonraki yaşam

Son sayfası, Üst Kat'ta denenen biçimdedir: yaşanan zincir satır satır verilir. Ancak bu kez satırlar **iki katmanlıdır**: zindandaki olay ve onun gerçek hayattaki gölgesi yan yana durur. Örnek (yazılmamış, yalnızca biçim):

> Savaşçı ağır zırhı giydi.
> Hükümdar onu ezmek için iki eliyle vurdu.
> Omzuna kuru bir pelerin düştü.
> *Odanın kapısının altından ince bir ışık sızıyordu.*

Son satır `father_peeked`'e göre değişir:
- Baba kapıyı araladıysa: kapı aralanır, çocuk uyuyordur, görmez.
- Aralamadıysa: ışık söner.

**Sonraki yaşama etkisi.** Zindanın sonucu `zindan:zafer`, `zindan:kil_payi` ya da `zindan:yenildi` olarak yazılır. Bunu okuyabilecek doğal tek yer **Son Mektup**: yirmi yıl sonra o çocuk büyümüş bir oğuldur. Öneri: Son Mektup'ta oğlun bölümüne bir ya da iki koşullu satır eklemek; örneğin eski bir telefonun içinde yarım kalmış bir oyun. **Bu, sevdiğin bir hikâyeye dokunmak demek. Onayın olmadan yapılmaz** (§10).

## 7. Kapı

- **Görünme:** Yalnızca 200 TL yaşandıktan sonra görünür. Koridorda o gece babanın önünde durduğu kapı belirir.
- **Işık:** Kapının altından ince, mavimsi, titreyen bir ekran ışığı sızar. Yeni ışık deseni: `screen`.
- **Belirteç:** Yaşandıktan sonra kapının önünde kaloriferin üstüne dizilmiş ıslak mendil paketleri durur (200 TL'deki görüntü).
- **Final:** `finale: false`. Son Tren finali yine 0.4'ün üç hayatını sayar.

## 8. Motor ihtiyaçları

Sahne havuzu (`pick`) zaten var. Gereken iki küçük ek:

1. **Sayaçlar.** Bir seçeneğe `"add": {"yara": 1}` yazılabilir; bir koşul `{"yara": {"gte": 2}}` biçiminde sayı karşılaştırabilir.
   - Var olan evet/hayır koşulları aynen çalışır.
   - Kayıt dosyası sayıları ondalık olarak geri okur, bu yüzden okurken tamsayıya çevrilecek. Kaydet ve yeniden aç testiyle doğrulanacak.
   - Python ikizi (`story_logic.py`) ve doğrulayıcı da güncellenecek.
2. **Kapının görünme koşulu.** Kapı tanımına `"appears_after": "200_tl"` alanı eklenecek. Mühürde (`sealed`) olduğu gibi, kapının verisi her zaman yüklenir, ama koridorda yalnızca koşul tutunca görünür.

## 9. Kabul ölçütleri

- Babanın dört hâlinin (sert, sessiz, havlu, yaşanmadı) her biri zindanda en az bir sahneyi, bir seçeneği ve Hükümdar'ın en az bir davranışını değiştirir.
- Babanın her hâlinde **üç sonucun üçü de** mümkündür.
- Rastgele oyunlarda hiçbir sonuç %50'yi geçmez, hiçbiri %10'un altında kalmaz.
- Taşınan dört günlük izin her biri en az bir yerde okunur. Okunmayan bayrak kalmaz.
- Eski üç hayatın bütün testleri aynen geçer. Son Mektup'a dokunulursa `narrative_check` sızıntı vermez.
- Telefon ekranında hiçbir sayfa taşmaz (`FIT_STORY`).

## 10. Kararlar (hepsi önerildiği gibi kabul edildi)

1. **Kapının görünme anı:** yalnızca 200 TL'den sonra görünsün (önerim), ya da baştan görünsün ve 200 TL yaşanmadıysa "yüzsüz" bir Hükümdar olsun?
2. **Son Mektup'a dokunmak:** zindanın sonucu Son Mektup'ta bir ya da iki satırla görünsün mü? (Önerim: evet, ama yalnızca oğlun bölümünde ve en fazla iki satır.)
3. **İsimler:** "Zindan" ve "Hükümdar" kalsın mı?
4. **Çerçevenin dozu:** gerçek odaya üç kez dönmek yeterli mi, yoksa daha mı az olsun?

Onaydan sonra yapılacaklar sırasıyla şöyle:
1. motor eklentileri ve testleri;
2. hikâye metni;
3. kapı ve çizimler (zindanın kendi "telefon oyunu" paleti ve çatlak ekran çerçevesi);
4. ölçümler;
5. APK.

## 11. Uygulama

**Dosyalar**
- Hikâye: `data/stories/zindan.json` (77 düğüm). JSON kaynağın kendisidir; üretici betik yoktur.
- Kapı: `data/doors.json` içindeki `zindan`.
- Çizimler: `scripts/peek_scene.gd` içinde `z_*` stilleri (20 sahne). Hepsi çatlak bir telefon ekranının içinde çizilir.
- Son Mektup: yalnızca `o_end` düğümüne bir satır eklendi. Zindan yaşanmadıysa satır görünmez ve metin birebir eskisi gibidir.
- Dünya gerçekleri (`data/world.json`): `father_harsh_that_night`, `father_tender_that_night`, `father_silent_that_night`.

**Tasarımdan sapmalar**
- **Babanın hâli üçtür, dört değil.** Kapı yalnızca 200 TL'den sonra göründüğü için "yaşanmadı" hâli oyunda hiç oluşmaz. Hâller şunlardır:
  - sert (`father_harsh`);
  - havlu (`father_tender`);
  - sessiz (ikisi de yoksa).
- **Belirteç.** Kapının önünde mendil paketleri değil, babanın çatlak ekranlı eski telefonu durur. Ekranı hâlâ hafifçe yanar. Telefon, kapının ne olduğunu koridorda tek başına anlatıyor.

**Sonuç kuralı (gizli).** İki sayaç vardır: `yara` ve `ust` (üstünlük). Hiçbiri ekranda görünmez.

| Koşul | Sonuç |
| --- | --- |
| `ust` ≥ 2 ve `yara` ≤ 3 | Zafer |
| `ust` ≥ 2 | Kıl payı |
| `ust` ≥ 1 ve `yara` ≤ 2 | Kıl payı |
| geri kalan | Yenilgi |

Pelerin, yara 4 ya da daha fazlaysa bir yarayı geri alır.

**Ölçümler**

Rastgele kaydırmalar kullanıldı; 200 TL'nin hâli ve günlük izleri eşit olasılıkla seçildi.

| Babanın hâli | Zafer | Kıl payı | Yenilgi |
| --- | --- | --- | --- |
| sert | %33 | %30 | %38 |
| sessiz | %33 | %24 | %43 |
| havlu | %40 | %23 | %37 |
| **hepsi** | **%35** | **%26** | **%39** |

Yuvarlama nedeniyle satır toplamları 100'den bir puan sapabilir. Hiçbir sonuç %50'yi geçmez, hiçbiri %10'un altında kalmaz.

- **Doğrulayıcı.** `validate_story.py`, kapının `appears_after` alanını okur. Hikâyeyi, Zindan'ın okuduğu 200 TL bayraklarının bütün evet/hayır birleşimleriyle (128 küme) yürür. Sonuç: 221.184 oyun, hata yok.
  - Oyun başına 9–12 karar ve 28–33 ekran.
  - Okunmayan düğüm yok.
- **Anlatı denetimi.** `narrative_check`: 179/179 koşullu metin gösterildi, sızıntı yok.
- **Godot testi.** `tools/test_zindan.gd` şunları denetler:
  - Kapı 200 TL'den önce görünmez.
  - Dokuz sabit yol Python araçlarıyla aynı düğümlerden geçer ve aynı sonuçla biter.
  - 600 rastgele oyunda her düğüme ulaşılır, ve her hâlde üç sonucun üçü de görülür.
  - Savaşın ortasında kaydedilen oyun, sayaçlarıyla birlikte devam eder.
  - Son Mektup satırı, sonuca göre ve yalnızca Zindan oynandıysa görünür.

**Motor**
- Sayaçlar: `"add"` ile artırılır; koşullarda `{"gte"|"lte"|"eq": n}` ile karşılaştırılır.
- Kapılarda `"appears_after"` alanı.
- Olumlu yankı (`"echo": "positive"`) artık sayaç koşullarında hata vermez: sayı karşılaştırması bir yankı sayılmaz.
