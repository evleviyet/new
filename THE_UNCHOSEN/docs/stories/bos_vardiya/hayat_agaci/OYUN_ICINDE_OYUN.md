# 5 · Oyun İçinde Oyun

*Mert'in oyunu *Lobi* ile 0.4'ün üç hayatı (200 TL, Son Mektup, Yanlış Kapı) nasıl bağlanır? İki katman birbirini nasıl besler? **[KAYNAK]** ile **[YORUM]** ve **[ÖNERİ]** ayrı tutuldu.*

## 1. Kaynakta *Lobi* ne? [KAYNAK]

| Ekran | Bilgi |
| --- | --- |
| P1 | *Lobi_son_SON*: bir lobi, bir masa, kimsenin girmediği bir kapı. Üç yıldır kapının arkasında tek satır yok. |
| P9 | 03:00, masada: `kapi.acik = true`. |
| K1 | Kaan: "Kapının arkasına bir şey koy artık. Ne olursa. Bir oda, bir koridor, bir kedi." Mert'in fikri: kapının arkasında aynı lobi, ama masada o yok. *masada başka biri.* |
| B3 | Laptop açılır. İlk satır, ikinci satır. |
| B5 | "Kapının arkasında ne var abi?" / "Masada başka biri. Kim olduğunu bilmiyorum." / "Gerçek bir lobi lazım: gece, ses kaydı, fotoğraf." |
| B13b | Mert lobinin fotoğrafını çeker: boş koltuk, döner kapı, masa ve kitaba bakan kız. |
| B17 | Bölüm 2: çeviri yapan bir resepsiyonist, koltukta yaşlı bir adam, bir çocuk kitabı. Çıkar (`b_left_out`) ya da isimleri değiştirerek tut (`b_used`: Deniz, Sadık, tilki). |
| F2 | Yükleme %87. `b_left_out`: "Oyunda kapı hâlâ boş, ama artık bir anahtar deliği var." |
| C10 | Annesi: "kapı çizerdin". Mert laptopu gösterir ya da göstermez (`c_showed`). |
| F3 | Kaan: "Bora'yla gönderdik. Senin üç satırını da koydum." |
| A20 | "Olduğu kadarını gönder." |

**Kaynakta OLMAYAN:** *Lobi*'nin içinde 200 TL, Son Mektup ya da Yanlış Kapı yok. Mert'in oyunu bugün tamamen kendi hayatından besleniyor: otel, masa, Derya, Selim, kitap.

## 2. Kaynakla çatışma (onay gerekir)

**[KAYNAK] 01 §7:** "Bağımsız bir hayat. Ortak karakter yok. Onay sonrası tartışılabilecek tek temas, koridorun hafıza katmanına eklenecek uzak bir otogar anonsu."

İstenen bağ bu kuralı değiştirir. Önerdiğim değişiklik, kuralın özünü korur:
- **Ortak karakter yine yok.** 0.4'ün hiçbir karakteri BV metninde görünmez. BV'nin hiçbir karakteri 0.4 metninde görünmez.
- **Temas yalnızca kapılardan:** Mert'in oyunundaki kapılar 0.4 hayatlarına açılır. Hikâyeler birbirine karışmaz; birbirine **kapı** olur.

Bu bir Bible değişikliği. Karar: K-04.

## 3. Bağ modelleri

| Model | Nasıl | Artı | Eksi |
| --- | --- | --- | --- |
| **M1 · Aynı kapı, iki giriş** (önerim) | Lobi'deki kapı, koridordaki kapıyla **aynı** hayata açılır. Aynı JSON, aynı ilerleme. Lobi'den yaşanan hayat koridorda da yaşanmış sayılır; tersi de. | 0.4'e dokunulmaz. Kopya yok. "Bir hayat bir kez yaşanır" kuralı korunur. | Son Tren'e BV içinden de ilerlenebilir (K-05). |
| M2 · Mert'in sürümleri | Lobi'deki kapılar Mert'in yazdığı taslaklara açılır, yani 0.4 hayatlarının başka sürümlerine. | Katmanlar birbirine çok yakın olur. | Yeni ve büyük metin gerekir; 0.4'ün kopyaları oluşur. Kullanıcının "kopya yok" ilkesine aykırı. |
| M3 · Yalnızca yönlendirme | Lobi kapıları açılınca koridordaki kapıyı gösterir; içeri koridordan girilir. | En küçük iş. | Katmanlar birbirini beslemez; bağ hissedilmez. |

**Önerim M1.**

## 4. Neden bu üç hikâye Mert'in oyununda olabilir? [YORUM]

Kaynak bu bağı kurmuyor. Ama iki dünya aynı imgelerden yapılmış:

| 0.4 hayatı [KAYNAK: 0.4] | BV'deki karşılığı [KAYNAK: BV] | Ortak damar [YORUM] |
| --- | --- | --- |
| **200 TL:** Kırmızı ışıkta camdan uzatılan para. Eczaneye 200 TL borçlu bir baba. Kornaya basan baba, yağmurda bir çocuk. | Bora'nın maaşları kartla ödendi; 22.400 TL. Derya tahsilatta, kendi borcuyla. 162 nafaka dekontu: bir babanın gönderdiği ama çocuğa ulaşmamış para. | Bir babanın parayla söyleyemediği şey. Bir borcun kimin olduğu. |
| **Son Mektup:** 60 yaşında bir baba yirmi iki yıl sonra mektup yazar. Kırmızı ışıkta bir oğul, evi boşaltan bir kız kardeş. | Kitabın son sayfasındaki mektup (B14b). "Derya'ya, altı yaşına. Babası." Mert'in babası 04:10'da öldü; mektup yok, telefon yüzüstü. | Geç kalan baba sözü. Yazılan, okunan ya da hiç yazılmamış mektup. |
| **Yanlış Kapı:** Bir kapı, kapı deliğinden bakan bir komşu, kaçan bir kadın, tanınan bir kurye ("eczaneye gelen bey"). | Kimsenin girmediği kapı (P1). "Masada başka biri." Derya'nın soyadından tanınması. Döner kapı. 214'ün kapısının arkasındaki D 4, D 5. | Yanlış sanılan kapının doğru kapı çıkması. Bir yabancının tanınması. |

Ayrıca K1'de Kaan'ın önerisi kaynakta duruyor: "Bir oda, **bir koridor**, bir kedi." [YORUM] Koridor, Mert'in kapısının arkasına konabilecek şeylerden biri olarak zaten anılmış.

## 5. Kapılar nasıl açılır? [ÖNERİ]

Üç aşama:

| Aşama | Görünüş | Nerede |
| --- | --- | --- |
| **Tohum** | Hiçbir şey | — |
| **Ses** | Lobi'de bir kapı belirir. Kapalıdır ama ardından sesi gelir. [KAYNAK] `doors.json` içindeki `sound` satırı aynen kullanılır, yeni metin gerekmez. | Lobi ekranı ve ağaç |
| **Kapı** | Aralanabilir. `moment` satırı ve aralık görünür. Basılı tutunca girilir. | Lobi ekranı |

### 5.1 Koşullar: Mert'in geliştirme süreci
Her kapının **birden fazla anahtarı** var. Böylece tek bir "doğru" seçim yok ve hiçbir seçenek cezalandırılmıyor.

| Kapı | Ses (görünür olur) | Açılır (biri yeter) | Gerekçe [YORUM] |
| --- | --- | --- | --- |
| **Yanlış Kapı** | B5'e ulaşılınca: "Kapının arkasında ne var abi?" | B13'e ulaşılınca, iki taraftan da: Mert masada "başka birini" gerçekten görür. Ya kızı babasına yollar (`b_told`), ya fotoğrafını çeker (B13b). | Kimsenin girmediği kapının arkasına ilk kez biri girer. |
| **200 TL** | B15'e ulaşılınca: Kaan, Bora'nın maaşlarını öğrenmiş. | `b_shared` (B16) **ya da** C'de `c_confessed` ("Anne, şirket yok") | Borcun gerçeği söylendiğinde. |
| **Son Mektup** | B12'ye ulaşılınca: Selim kitabı kızının önüne bırakır, "Gelirse verirsiniz." (İthaf, "Derya'ya, altı yaşına. Babası.", B13'te okunur.) | `b_used` (B17) **ya da** `b_heard` (B6, kulaklığı çıkarmak) **ya da** A'da `a_truth` (narkozdaki anneye gerçek) | Bir ebeveyne geç kalmış bir söz söylendiğinde ya da bir mektup oyunda yaşatıldığında. |

**Kurallar:**
- **Ses** yalnızca Mert'in oyununu yaptığı hayatlardan (B; ileride D) gelir. Lobi yalnızca o hayatlarda vardır.
- **Açılma** anahtarlarından bazıları başka kollardan gelir (C11, A14). Bu, "hayatlar birbirini bilmez, ağaç bilir" ilkesinin (2. belge §1) çerçevedeki uygulaması:
  - B'nin metni hiçbir şey bilmez.
  - Yalnızca kapının durumu ağaçtan okunur.
- `b_left_out` hiçbir kapıyı kapatmaz. [KAYNAK] F2'deki "anahtar deliği" o yaprakta Lobi'nin **kendi** boş kapısında görünür. Kapı açılmaz; bu Mert'in kararıdır. [YORUM] Boş Vardiya kapısının önündeki anahtar (0.5.0) bununla kendiliğinden eşleşir.

### 5.2 Lobi nerede oynanır?
- **[ÖNERİ]** Lobi, **Kavşak'tan** (ağaç ekranı) açılan bir düğümdür. Bir hayatın ortasında açılmaz.
- Gerekçe: Bir hayatın ortasında başka bir hayata girmek kayıt yığını gerektirir, ve "tek hayat, tek akış" duygusunu bozar.
- Hayat içindeki tek işaret: bir kapının **Ses** aşamasına geçtiği ekranda, uzaktan tek bir kapı sesi. Mevcut ses kütüphanesinden; metin yok.
- Lobi ekranının görüntüsü: P1'deki *Lobi_son_SON*. Bir lobi, bir masa, bir kapı; artık birden fazla.

## 6. İki katman birbirini nasıl besler?

```
   MERT'İN HAYATI (B, D)                       MERT'İN OYUNU (Lobi)                    0.4 HAYATLARI
   ─────────────────────                       ────────────────────                    ──────────────
   B5  "Kapının arkasında ne var?"  ──ses──▶   Yanlış Kapı  ──────────── aynı hayat ──▶ Yanlış Kapı
   B12 kitap masada                 ──ses──▶   Son Mektup   ──────────── aynı hayat ──▶ Son Mektup
   B15 Bora'nın maaşları            ──ses──▶   200 TL       ──────────── aynı hayat ──▶ 200 TL
   B13 / B16 / B17 / B6             ─açar─▶    (kapılar)
   A14 / C11 (öbür kollar)          ─açar─▶    (ağaç üzerinden)
                                    ◀─────     yaşanan 0.4 hayatı: kapının önünde eşya (token), ağaçta işaret
   Ç1 · D'nin belirmesi             ◀─────     üç Lobi kapısı da yaşanınca (K-06)
```

1. **Hayat → oyun:**
   - Mert'in geliştirme kararları kapıları duyurur ve açar.
   - Farklı B yaprakları farklı kapılar açar. B'nin dal çatallarını keşfetmek, Lobi'yi doldurur.
2. **Oyun → ağaç:**
   - Bir 0.4 hayatı, hangi girişten olursa olsun, yaşanınca Lobi'deki kapısının önüne o hayatın eşyası konur. 0.4'te zaten tanımlı: `tissues`, `envelope`, `flowers`.
   - Üç kapı da yaşanınca ağaçta yeni bir tomurcuk belirir: **Ç1**. Mert'in hayalini işin içine taşıdığı hayat, D. K-06.
   - [YORUM] Mert'in oyunu başkalarının hayatlarına kapı olduktan sonra, oyuncu Mert'in kendi kapısının, yani masanın, başka bir hayata açılabileceğini görür.
3. **Oyun → hayat (metin içinde):** Yok. Bu bilinçli bir karar.
   - Mert'in hayatındaki hiçbir satır, oyuncunun 0.4'te yaşadığını bilmez.
   - [KAYNAK] Bu, 0.4 doğrulayıcı kuralının devamı: "Yaşanmamış bir hayatın olayı oyuncunun geçmişine eklenmez."
4. **Final:** F2 aynen kalır. [YORUM] `b_used` yaprağında "Oyunda Deniz adında bir resepsiyonist, bir tilki kitabını çekmeceye koyuyor" satırı, Lobi'nin artık kapıları olan bir oyun olduğunu bilen oyuncu için başka okunur. Metin değişmez; anlam katmanlanır.

## 7. 0.4'ün korunması

| Konu | Önerim |
| --- | --- |
| 0.4 metinleri, JSON'ları, `world.json` | Hiç değişmez. |
| Koridordaki üç kapı | Aynen kalır. Lobi'den yaşanan hayat koridorda da yaşanmış görünür (token, MEMORY sesleri). |
| Hayatlar arası nedensellik (Zincir A–E) | Aynen çalışır. Yaşama sırası, giriş nereden olursa olsun aynı `GameManager` kaydına yazılır. |
| Son Tren | Sayım değişmez: üç 0.4 hayatı. Lobi'den yaşananlar da sayılır, çünkü aynı hayatlar. Final yalnızca koridorda tetiklenir (bugünkü `pending_epilogue` yolu). K-05. |
| Boş Vardiya'nın Son Tren'e katkısı | Yok. `"finale": false` kalır. |
| Bekleme Salonu | Dokunulmaz. |

## 8. Lobi'den 0.4'e giriş ve çıkış: çerçeve

- **[ÖNERİ]** Giriş ve çıkışta birer kısa çerçeve ekranı olur. Faz 3'te yazılır ve önce sana öneri olarak sunulur.
  - **Giriş:** Mert'in ekranında bir kapı aralanır. Sonra 0.4'ün kendi `entry_text`'i, aynen.
  - **Çıkış:** Hayatın kendi sonu, aynen. Sonra Lobi ekranı ve kapının önündeki eşya.
- **Kısıt:** Çerçeve, 0.4 hayatlarının "gerçek" ya da "kurgu" olduğunu **söylemez**.

## 9. Meta düzey: THE UNCHOSEN, Mert'in oyunu mu?

| Seviye | Ne | Önerim |
| --- | --- | --- |
| **1 · Belirsiz yankı** | Lobi ile koridor birbirine benzer: kapılar, sesler, eşyalar. Kimse bir şey söylemez. | **Evet** |
| 2 · Açık ifşa | Bir yerde "koridor Mert'in oyunuydu" denir. | **Hayır.** 0.4 hayatlarını ve Son Tren'i geriye dönük olarak "yalnızca oyun"a indirger. Kaynağın "bazı sonuçlar hiç öğrenilmez" ilkesine (01) aykırı. |

Karar: K-04.
