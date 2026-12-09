# Üst Kat: tasarım ve nedensellik haritası

Oyun verisi: `data/stories/ust_kat.json`. Kaynak bu dosyadır; elle yazıldı. Başka bir belgeden üretilmez ve `bv_build.py` ile ilgisi yoktur.

## Fikir

Saniye 71 yaşında. Yokuşun ortasındaki 1974 yapımı üç katlı binanın zemin katında oturuyor. Kocası Rasim öleli iki yıl oldu. Üst kattaki kiracısı Yusuf 24 yaşında ve Karslı. İnşaat mühendisliğini bırakmış, fırında çalışıyor. İki aydır kira veremedi, borcu on sekiz bin.

Ayın ikisinde Saniye on dokuz basamağı çıkıp kirayı isteyecek mi?

Bu tek karar, on beş gün boyunca hangi sahnelerin yaşanacağını belirler. Kimin kimi tanıyacağını, deprem gecesi kimin evde olacağını ve belediyenin kentsel dönüşüm mektubuna karşı elinde ne kalacağını da bu karar seçer. Oyuncu hiçbir göstergede bunu görmez. Sonda yalnızca kendi yaşadığı zinciri okur:

> Ayın ikisinde on dokuz basamağı çıktı, kirayı istedi.
> Yusuf parayı bulmak için gece vardiyasına girdi.
> Deprem gecesi üst kat boştu.
> …

## Neden ağaç değil, havuz?

Ağaçta her karar ikiye ayrılır; üç kararda sekiz dal olur ve her dal ayrı yazılmak zorundadır. Bu yüzden yazar ya ağacı budar (kararlar boşa çıkar) ya da yazmaktan yorulur.

Üst Kat'ın yapısı şöyle:

- **Üç sabit an.** Bunlar herkesin yaşadığı darboğazlardır: mektup, deprem gecesi ve on beşinci gün. Hikâyenin omurgası bunlardır.
- **Aralarda üç sahne havuzu.** Havuzdaki her sahnenin bir koşulu (`when`) vardır. Oyun, koşulu tutan sahnelerden ilk birkaçını sırayla gösterir. Önceki kararlar böylece *hangi sahnelerin* geleceğini seçer, tek bir sonraki kartı değil.
- **Bir gerçek ayrılış.** Deprem gecesi, Yusuf'un nerede olduğuna göre iki ayrı yola bölünür.
- **Dört son.** Hangisine varılacağını birikmiş bayraklar seçer. Sonun metni de bu bayraklardan kurulur.

Bir sahne eklemek için havuza bir satır ve bir düğüm eklemek yeterlidir. Sahne yalnızca koşulu tutan oyunlarda görünür; öbür yolların hiçbiri değişmez.

## Karakterler

| Kişi | Kim | Nerede görünür |
| --- | --- | --- |
| **Saniye** | Zemin kat, dul, 71. Bakış açısı. | Her yerde |
| **Yusuf** | Üst kat kiracısı, 24, Karslı fırıncı; mühendisliği bıraktı. İkinci bakış açısı. | Y1/Y2, deprem gecesi, havuzlar |
| **Rasim** | Saniye'nin ölmüş kocası. Basamakları o saymıştı; alet çantası hâlâ evde. | Anılar, sonlar |
| **Kerem** | Saniye'nin oğlu, Köln'de. Kızı Mira. | Pazar araması, H3, Köln sonu |
| **Necdet Bey** | Müteahhidin adamı. | N1, sonlar |
| **Fevziye** | Karşı binadan otuz yıllık komşu; geçen yıl evini satıp bir sitenin on dördüncü katına taşındı. | H2, H3 |
| **Gönül** | 14 numaradan komşu; otuz yıldır selamlaşıyorlar. | Deprem gecesi (sokak), H3 |
| **Garbis** | Kuyumcu. | Vitrin sahnesi, saat |
| **Kemal Usta** | Fırının sahibi. | Yusuf'un sahneleri, sonlar |

## Akış

```
U0–U2   Ayın ikisi. Üçüncü basamak.           KART: Geri in, sorma | Çık, kirayı iste
H1      Havuz 1 · ilk iki hafta · 3 sahne      Y1, Y2, S_ekmek, S_kerem, S_kitap
M0–M1   Belediyenin mektubu (sabit)            KART: Çekmeceye koy | Aç, oku
N1      Necdet Bey (sabit)                     KART: Kapıda konuşalım | İçeri gelin, çay
H2      Havuz 2 · mektup haftası · 3 sahne     S_cekmece, S_odeme, S_rapor, S_vitrin,
                                               S_yakin, S_fevziye, S_bakkal
D0–D2   SEKİZİNCİ GECE: deprem (sabit)
        ├ gece_isi → DY1/DY2  Yusuf fırında; Saniye tek başına, bileği kırılır
        └ yoksa    → DS0  KART: "Evimden çıkmam" (merdiven) | sokağa çık
H3      Havuz 3 · depremden sonra · 2 sahne    S_hastane, S_liste, S_kolon, S_kerem_gelir,
                                               S_kerem_ev, S_fevziye2, S_bakkal2
SON0    ON BEŞİNCİ GÜN (sabit)                 KART: imzala | itiraz et
W0      saat geri alındıysa → W1 (saat Yusuf'a döner)
E0      Son: Numune · Doksan gün · Köln · Yokuşun aşağısı
```

Bir oyunda 9–12 karar ve 29–36 ekran vardır. Toplam 88 düğüm bulunur.

## Bayraklar: kim yazar, kim okur

| Bayrak | Yazan | Okuyan |
| --- | --- | --- |
| `kira_istedi` / `sormadi` | U2 | H1 koşulları (Y1 / Y2), S_odeme, son zinciri |
| `gece_isi` / `saat_satildi` | Y1 (Yusuf'un seçimi) | D2 ayrılışı, S_kitap seçenek varyantı, S_vitrin, S_odeme fiş satırı, Köln sonu |
| `ekmek` | Y2 | H1 koşulu (S_ekmek), Köln sonu |
| `tanisti`, `kitap_sordu` | S_ekmek (ya da S_kitap) | S_kitap koşulu, S_yakin, S_rapor, Yokuşun aşağısı |
| `kerem_bildi` | S_kerem | N1 metni, S_kerem_gelir |
| `mektup_sakli` | M1 | N1 metni, S_cekmece, son zinciri ("yedi gün") |
| `teklif_dinledi` | N1 | SON metni (sözleşme / broşür), Yokuşun aşağısı sonu |
| `gec_okudu` | S_cekmece | son zinciri |
| `rapor_supheli` | S_rapor | SON seçenek etiketi, E0 → Numune, EN1 |
| `saati_aldi` | S_vitrin | W0 → W1 |
| `yakin` | S_yakin | DS1 ve S_kolon metinleri |
| `fevziye_gordu` | S_fevziye | S_fevziye2 koşulu, S_kerem_ev varyantı |
| `bilek` | DY1 | S_hastane, S_kerem_gelir (değil), SON metni |
| `merdiven` / `sokakta` | DS0 | S_kolon / S_liste |
| `saglam`, `itiraz_listesi` | S_kolon, S_liste | SON etiketleri, E0 → Numune, EN1 |
| `kerem_geldi` | S_hastane, S_kerem_gelir | S_kerem_ev, SON, E0 → Köln, Doksan gün |
| `kerem_dinledi` | S_kerem_ev (Fevziye varyantı) | SON metni, Doksan gün sonu |
| `itiraz` | SON | E0 |
| `imza` | SON | — (yalnızca kayıt için) |

`imza` dışında her bayrağın en az bir okuyanı vardır. Seçilip de hiçbir yere varmayan karar yoktur.

## Nedensellik zincirleri

**Z1: kira → gece vardiyası → yalnız gece → Köln.**
Saniye kirayı isterse Yusuf parayı bulmak zorunda kalır (Y1): ya gece vardiyasına girer ya da babasının saatini satar. Gece vardiyasındaysa deprem gecesi üst kat boştur. Saniye merdivende tek başına düşer ve bileği kırılır (DY1). Hastaneyi Kerem öğrenir ve Köln'den gelir (S_hastane). Kerem'in getirdiği sözleşme masadadır.

**Z2: kira → saat → fiş → vitrin → saat geri döner.**
Yusuf saati satarsa Saniye'nin eline geçen paranın arasında kuyumcu fişi vardır (S_odeme). Fişi gören Saniye Garbis'in vitrininde saati bulur ve bileziğiyle takas eder (S_vitrin). Son ne olursa olsun, o akşam saat Yusuf'a döner (W1).

**Z3: sormadı → ekmek → kitaplar → rapor → Numune.**
Saniye kirayı sormazsa Yusuf kapıya ekmek bırakır (Y2). Ekmek bir tanışmaya dönüşür. Saniye odadaki mühendislik kitaplarını görür (S_ekmek). Mektubu "kitapları okuyan biri okusun" diye yukarı çıkarır. Yusuf zemin etüdü raporunda başka binanın numarasını bulur: 14; bu bina 12 (S_rapor). Saniye itiraz ederse numune yeniden alınır.
Z1'in yan etkisi: gece vardiyasındaki Yusuf'la tanışma olmaz, kitaplar hiç öğrenilmez, bu yüzden rapor şüphesi de doğmaz.

**Z4: Pazar araması → Necdet Bey → Kerem gelir.**
Pazar araması havuzda her oyunda çıkar. Saniye, Kerem'e "İki aydır ödemiyor" derse (`kerem_bildi`) Necdet Bey kapıya "Oğlunuz Kerem Bey aradı bizi" diye gelir. Deprem gecesinden sonra Kerem bilek kırılmadan da gelir (S_kerem_gelir).

**Z5: mektup çekmecede → yedi gün kayıp.**
Mektup açılmazsa on beş günlük itiraz süresinin yedisi çekmecede geçer (S_cekmece). On beşinci günün metni bunu söyler.

**Z6: deprem gecesi merdiven ya da sokak.**
Yusuf evdeyse fenerle iner, Saniye seçer. "Ben evimden çıkmam" derse Yusuf da merdivende onunla kalır; ertesi gün kolonların fotoğrafını çeker (S_kolon → `saglam`). Sokağa çıkarsa Gönül'le karşılaşır; yokuştaki yirmi üç daire birlikte itiraz eder (S_liste → `itiraz_listesi`). İkisi de itirazı güçlendirir: Saniye itiraz ederse iki yol da Numune sonuna varır, ama başka insanlarla.

**Z7: Fevziye → Kerem'le konuşma → Köln satırı.**
Fevziye'nin on dördüncü kattaki yeni evini gören Saniye bunu Kerem'e anlatır (S_kerem_ev varyantı). Kerem yapışkanları söker: "Sen karar ver anne." Doksan gün sonunda Kerem "Son hafta ben de gelirim" der.

## Sonlar

| Son | Koşul | Rastgele oyunda |
| --- | --- | --- |
| **Numune** (`EN1/EN2`) | itiraz + (rapor şüphesi ya da Gönül'ün listesi ya da kolon fotoğrafları) | %30 |
| **Doksan gün** (`ET1/ET2`) | yalnız itiraz | %20 |
| **Köln** (`EK1/EK2`) | imza + Kerem geldi | %31 |
| **Yokuşun aşağısı** (`EY1/EY2`) | imza, Kerem yok | %19 |

İlk kararın etkisi (rastgele kaydırmalarla, `validate_story` örneklemesi):

| İlk karar | Numune | Doksan gün | Köln | Yokuşun aşağısı |
| --- | --- | --- | --- | --- |
| Sormadı | %40 | %9 | %25 | %26 |
| Kira istedi | %20 | %30 | %37 | %13 |

Her sonun ilk sayfası o sona özgüdür. İkinci sayfa, yaşanan zincirin satırlarını sırayla verir; koşulu tutmayan satır görünmez. Doğrulayıcıya göre 1088 farklı oynanışta 104 farklı son metni çıkar.

## Motor: `pick` düğümü

```json
"H1": {"type": "pick", "pool": ["Y1", "Y2", "S_ekmek", "S_kerem", "S_kitap"], "take": 3, "next": "M0"}
"Y1": {"type": "card", "when": {"kira_istedi": true}, ... , "next": "H1"}
```

- Oyun `pick` düğümüne her girişte havuzdaki sahnelere sırayla bakar. Henüz görülmemiş ve `when` koşulu tutan **ilk** sahneye gider.
- En fazla `take` sahne seçer. Ardından ya da uygun sahne kalmadığında `next` düğümüne geçer.
- Havuz sahnesi (ya da onun son düğümü) `next` ile havuza döner.
- Kayıt için iki gizli bayrak tutulur: `_seen_<sahne>` ve `_took_<havuz>`. Alt çizgiyle başlayan bayraklar hayatın kalıcı bayraklarına (`own_flags`) yazılmaz. Böylece başka hayatlar onları göremez.
- Havuzun ortasında kaydedip yeniden açınca aynı yerden devam edilir.
- Python ikizi: `tools/story_logic.py` içinde `pick(ctx, nodes, nid)`.
- `validate_story.py` şunları denetler: boş havuz, `take < 1`, iki havuzda birden bulunan sahne, havuza ait olmayan `when`.

**Sıra önemlidir.** Koşullu sahneleri havuzun başına, herkesin görebileceği dolgu sahnelerini (S_bakkal, S_bakkal2) sona koy. Böylece kararların sonuçları dolgu sahnelerinin önüne geçer.

## Bir sahne eklemek

1. Düğümü yaz. Havuz sahnesine bir `when` koşulu ver; son düğümünün `next` alanı havuzun kimliği olsun.
2. Kimliği ilgili havuzun `pool` listesine, önceliğine uygun yere ekle.
3. Yeni bayrak yazıyorsan yukarıdaki tabloya ekle ve en az bir okuyan yaz.
4. `python3 tools/validate_story.py data/stories/ust_kat.json -v` komutunu çalıştır.
5. `FIT_STORY=res://data/stories/ust_kat.json` ile `tools/bv_fit_check.gd` çalıştır; hiçbir sayfa taşmamalı.
6. `tools/test_ust_kat.gd` dosyasını çalıştır. Kaydırma yolları değiştiyse oradaki `PATHS` tablosunu yeniden hesapla.

## Kapı ve görseller

**Kapı mühürlüdür** (`"sealed": true`). Koridorda görünmez; hikâye, çizimler ve testler yerinde durur. Mührü kaldırmak için `data/doors.json` içindeki satırı silmek yeter.

- Mühür kalkınca koridorun sağında, girişe yakın yeni bir kapı var: **ÜST KAT** (`data/doors.json`, Son Tren'den önce).
  - Işığı bir merdiven otomatiği gibi yanar, sonra söner (`light_pattern: "timer"`).
  - Yaşandıktan sonra önünde bir ekmek torbası durur (`token: "bread"`).
  - `finale: false`: Son Tren finali yine yalnızca 0.4'ün üç hayatını sayar.
- Sahne çizimleri `scripts/peek_scene.gd` içinde, mevcut piksel diliyle yapıldı: `uk_building`, `uk_stairs`, `uk_door_bread`, `uk_bakery`, `uk_jeweler`, `uk_tower`, `uk_tremor`, `uk_street_night`, `uk_column`, `uk_fence`, `uk_phone_kerem`.

## Test

```bash
python3 tools/validate_story.py data/stories/ust_kat.json -v
python3 tools/validate_story.py tools/fixtures/pick_test.json
python3 tools/test_engine_ext.py
godot --headless --path . --script res://tools/test_ust_kat.gd
godot --headless --path . --script res://tools/test_engine_ext.gd
FIT_STORY=res://data/stories/ust_kat.json xvfb-run godot --path . --rendering-driver opengl3 \
  --resolution 720x1280 --script res://tools/bv_fit_check.gd
```

`test_ust_kat.gd` şunları denetler:
- beş kaydırma yolunun referans sonunu;
- 400 rastgele oyunda bütün sonlara ve düğümlere ulaşıldığını;
- metinlerin ve çizimlerin var olduğunu;
- havuzun ortasında kaydedip yeniden açınca kalınan yerden devam edildiğini;
- gizli bayrakların `own_flags` dışında kaldığını;
- yeni kapının finali tetiklemediğini.

Godot testlerini ayrı bir `XDG_DATA_HOME` ile çalıştır; gerçek kayıtlara dokunmasınlar.

## Bilinen sınırlar

- Hukuki süreç basitleştirildi. 6306 sayılı Kanun'daki tebligat, itiraz ve "riskli yapı" adımları tek bir on beş günlük süreye indirildi. Gerçek süreç daha uzun ve daha karmaşıktır.
- Kapı sesi `door_tv` döngüsünü yeniden kullanıyor. Hikâye için yeni ses üretilmedi; ambiyans `room`.
- Diğer hayatlarla nedensel bağ yok. Üst Kat bilerek bağımsız tutuldu.
- Masaüstü Linux'ta headless ve görsel olarak test edildi. Windows, Android ve Web dışa aktarımlarında denenmedi. Gerçek oyuncu testi yapılmadı.
- Metin elle yazıldı; bir editör okumasından geçmedi.
