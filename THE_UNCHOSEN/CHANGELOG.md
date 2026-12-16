# Değişiklikler

## Yayınlanmamış: Zindan, ikinci sürüm

Geri bildirimden sonra: sebep–sonuç daha görünür olsun, sürpriz olsun, yenilgi bir duvar olmasın. Belge: `docs/stories/zindan/TASARIM.md` §12.

- **Keşif katları:** İki kat vardır ve her katta kapı seçilir (motorun kapı seçimi ekranı).
  - Birinci kat: boş oda, mum (tüccar), köprü.
  - İkinci kat: sandıklar, delik, son kapı.
  - Aşağı inen kapı geri dönülmezdir.
- **Sürprizler:**
  - Boş odanın karanlık köşesinde bir sandık; içinde güç yüzüğü.
  - Tüccar yüzüğü görünce onu ister, karşılığında haritanın öbür yarısını verir.
  - Parlak sandık bir tuzaktır: ısırır, ve yüzüğü yutabilir.
  - Eski sandıkta altın ve bir kalkan vardır. Altın bir tuzaktır: cepler şıngırdar.
- **Her eşyanın savaşta bir anı var:** yüzük ("— O benimdi"), harita, kalkan, altın. Eskileri (zırh, balta, ışık, pelerin, sunak) yerinde kaldı.
- **Kayıt:** Sonuçtan sonra üç satır görünür: seni taşıyan, pahalıya patlayan, geride bıraktığın.
- **Yeniden dene:** Şarj bitene kadar sürer (yüzde 14, 6, 3); en fazla üç oyun.
  - Eşyalar gider, öğrenilenler kalır. Yeni oyunda yeni bir oda açılır.
  - Oyun bunu dolaylı söyler ("Burayı biliyorsun. Her yerini değil.").
  - Üçüncü yenilgide ekran kararır.
- **Son Mektup:** "ilk denemede değil" ve "şarjı bitene kadar" satırları.
- **Çizimler:** 11 yeni sahne: iki kat, boş oda, sandık, yüzük, iki sandık, dişli sandık, altın ve kalkan, kayıt, yeniden dene, kararan ekran. Pil göstergesi her denemede düşer. Savaşçı kalkanını, yüzüğünü ve altınını taşır.
- **Araçlar:**
  - `narrative_check` kat seçimlerini oynar; motorun kendi `_` sayaçlarını karar saymaz.
  - `screenshot_tour` kat kapılarını seçebilir.
  - `test_zindan.gd` yeniden yazıldı.

## Yayınlanmamış: Zindan

Eski hayatlar değişmedi. Son Mektup'ta yalnızca oğlun son sayfasına, Zindan oynandıysa, bir satır eklendi. Belge: `docs/stories/zindan/TASARIM.md`.

- **Kapı:** ZİNDAN. Sağda, Yanlış Kapı'nın karşısında, Son Tren'den önce durur.
  - Yalnızca 200 TL yaşandıktan sonra belirir.
  - Altından mavi, titreyen bir ekran ışığı sızar (yeni ışık deseni: `screen`).
  - Yaşandıktan sonra önünde babanın çatlak ekranlı eski telefonu durur.
  - Son Tren finalini etkilemez.
- **Hayat:** 200 TL'deki çocuğun o gece, babasının eski telefonunda oynadığı oyun.
  - Babanın o akşamki hâli (sert, sessiz, havlu) zindanın sesini, odalarını ve Hükümdar'ın davranışını değiştirir.
  - Çocuğun kendi günü dört iz olarak taşınır: çikolata, geri verilen mal, kaçış, geç kalma.
  - Kart tabanlı bir Hükümdar savaşı vardır. Ekranda sayı yoktur.
  - Üç sonuç: zafer, kıl payı, yenilgi. Babanın her hâlinde üçü de mümkündür.
  - Gerçek odaya üç kez dönülür.
- **Son Mektup:** Oğlun son sayfasına, Zindan'ın sonucuna göre tek bir satır eklendi.
- **Motor:**
  - Sayaçlar: `"add"` ve `{"gte"|"lte"|"eq": n}` koşulları. Kayıttan ondalık gelen sayılar tamsayıya çevrilir.
  - Kapılarda `"appears_after"` alanı.
  - Olumlu yankı artık sayaç koşullarında hata vermez.
- **Görseller:** 20 yeni sahne, hepsi çatlak bir telefon ekranının içinde. Çocuğun odası, zindan kapısı, zırh, köprü, tüccar, muhafız, pelerin, küçük ışık, sunak, taht, savaş, zafer ve yenilgi ekranları bunlardan bazılarıdır.
- **Araçlar:**
  - `tools/test_zindan.gd`.
  - `tools/fixtures/counter_test.json`.
  - `validate_story.py` birkaç yeni şey yapar:
    - `--lived` artık birden çok kez verilebilir.
    - `appears_after` kapılarını, okunan bayrakların bütün birleşimleriyle yürür.
    - Sayaç hatalarını yakalar.
  - `narrative_check.py` Zindan'ı 200 TL'den sonra oynar. `docs/narrative/CAUSAL_MAP.md` yeniden üretildi.

## Yayınlanmamış: Üst Kat (mühürlü)

Boş Vardiya ve 0.4'ün üç hayatı değişmedi. Belge: `docs/stories/ust_kat/README.md`.

- **Mühür:** Kapılara `"sealed": true` eklendi. Mühürlü kapı koridorda görünmez, ama verisi, hikâyesi ve ona bağlı bir kayıt çalışmaya devam eder (`DoorManager.get_door`). Üst Kat mühürlüdür; koridor yine altı kapıdır.

- **Kapı (mühürlü):** ÜST KAT (mühür kalkınca sağda, Son Tren'den önce).
  - Işığı bir merdiven otomatiği gibi yanıp söner.
  - Yaşandıktan sonra önünde bir ekmek torbası durur.
  - Son Tren finalini etkilemez.
- **Hayat:** Saniye (71) ve üst kattaki kiracısı Yusuf, on beş gün.
  - Üç sabit an: belediyenin mektubu, deprem gecesi, on beşinci gün.
  - Aralarda üç sahne havuzu.
  - Dört son: Numune, Doksan gün, Köln, Yokuşun aşağısı.
  - Son sayfası, oyuncunun yaşadığı neden-sonuç zincirini satır satır verir.
- **Motor: `pick` düğümü (sahne havuzu).**
  - Önceki kararlar tek bir sonraki kartı değil, hangi sahnelerin geleceğini seçer.
  - Havuzun ortasında kaydedip devam etmek mümkündür.
  - Gizli sayaçlar (`_seen_*`, `_took_*`) başka hayatlara sızmaz.
  - Python ikizi ve doğrulayıcı desteği eklendi.
- **Görseller:** Bina, merdiven (çiçeksiz), kapıdaki ekmek, fırın, kuyumcu vitrini, on dördüncü kat, deprem gecesi, gece sokağı, kolon, şantiye çiti, Kerem'in araması.
- **Araçlar:**
  - `tools/test_ust_kat.gd`.
  - `tools/fixtures/pick_test.json`.
  - `bv_fit_check.gd` içinde `FIT_STORY` ile başka bir hikâyeyi ölçme.
- **Belge:** `docs/stories/bos_vardiya/hayat_agaci/SONRAKI_ASAMA_KARAR_RAPORU.md` (önceki inceleme görevi).

## 0.5.0 — Boş Vardiya (oynanabilir sürüm)

Hikâye metni Revizyon 02.2'den birebir aktarıldı (`docs/stories/bos_vardiya/06_SCENES.md`); hiçbir cümle değiştirilmedi.

- **Koridorda yeni kapı:** BOŞ VARDİYA (Son Tren'den önce). Son Tren finali yine yalnızca 0.4'ün üç hayatını sayar.
- **Hayat:** Prolog → Kırılma → FREN / EKRAN / EV (istenen sırada, her biri bir kez) → Son Perşembe.
- **Motor:** Satır koşulları, kapı seçim ekranı (en fazla 3 seçenek), uzun seçeneklerde büyüyen düğmeler, *italik* metin, ara sahnelerde saat/yer satırı. Yankı yalnızca olumlu bir koşulda çalar; kapı seçiminde kapalıdır. Eski hayatların davranışı aynıdır.
- **Görseller:** Yeni sahneler mevcut piksel dili, palet ve dither ile çizildi: otel lobisi, kavşak, durak, daire, telefon, çağrı merkezi, hastane, mutfak, 214 numaralı oda, kitap, otobüs, sokak, Selim'in odası. Kapı aralığı artık otel lobisini gösterir; yaşanmış kapının önünde bir anahtar durur.
- **Sesler:** Anahtar, siren, çaydanlık ve lobi ambiyansı (sentez).
- **Araçlar:** `tools/bv_build.py` (belgeden oyun verisi), `tools/bv_check.py` (metin sadakati), `tools/bv_fit_check.gd` (ekrana sığma), `tools/test_bos_vardiya.gd`.

## 0.4.0 — Anlatı derinliği ve nedensel bağlar

Görsel kimlik, atmosfer, müzik ve ara sahneler aynen korundu. Bu sürüm hikâyelerin birbirini doğurması üzerine.
Belgeler: `docs/narrative/NARRATIVE_MAP.md` (analiz ve zincirler), `docs/narrative/CAUSAL_MAP.md` (otomatik), `docs/narrative/TEST_RESULTS.md`.

- **Dünya gerçekleri** (`data/world.json`): Hayatlar arasında paylaşılan koşullar tek yerde tanımlanıyor; hikâyeler bunları `@gerçek` diye okuyor. Örnekler: `@debt_forgiven`, `@courier_saw_her_fear`, `@boy_saw_the_car_go`. Yaşanmış bir hayat `<hayat>:lived` olarak işaretleniyor; hayat yaşanmadıysa ona bağlı hiçbir gerçek doğru olamıyor.
- **Seçenek varyantları:** Önceki kararlar seçenek açıyor ya da değiştiriyor.
  - Kadın sırasını verdiyse "Bekle" yerine **"Arkasından koş"** çıkıyor.
  - Kurye kadının korkusunu gördüyse babanın akşamında **"Bir havlu getir"** seçeneği açılıyor.
- **Zincir A, sıra ve koşu:** Eczane önlüklü kadın markette çocuğa sırasını verir. Çocuk arabanın gittiğini görür ve arkasından koşar. Beyaz kamyonet onu ıslatır. Baba aynı anı kamyonetin içinden görür. Akşam oğlu anlatır, baba susar. Yirmi iki yıl sonra mektup gecesinde baba, kamyoneti kimin kullandığını oğluna hiç söylemediğini hatırlar.
- **Zincir B, uyarı ve borç:** Yanlış Kapı'daki kadın, babanın borçlu olduğu eczanenin eczacısıdır. Kurye onu uyarırsa ya da merdivenin başında durursa (yeni karar), yirmi iki yıl sonra kız kardeş "Borç: 200 TL. Silindi. —S." yazan bir yaprak bulur. Altında babanın el yazısıyla "Neden?" yazar. Diğer olasılıklar da aynı yaprakta görünür: "ertesi gün ödendi" ya da "bir ay sonra ödendi".
- **Zincir C, korku ve havlu:** Kuryenin gördüğü korku, akşam yeni bir seçeneğe dönüşür. Havlu getiren baba mektubunda bunun nedenini yazar.
- **Zincir D, pencere:** Çocuğun gördüğü pencere gölgesi, babanın bölümünde bekleyen bir baba olarak geri gelir.
- **Zincir E, döngü:** Oğul kırmızı ışıkta, Adam'ın ritmi ve Adam'ın satırlarıyla karşılaşır.
- **Sonuçsuz kararlara sonuç:** "Bir saat daha kal", "Hemen eve koş", "Bekle, belki döner", camı indirmek ya da başını çevirmek, "Sonra ararım", "Önce sen oku", "Abine sor". Kalıntı bayraklar temizlendi.
- **Yeni sahneler:**
  - 200 TL: markette sıra (`c_queue`), koşu (`c_ran`, `c_after_run`).
  - Yanlış Kapı: kadın kuryeyi tanır (`y_known`, `y_debt`), merdivende durmak (`y_stand`), kadın kuryeyi tanır (`s_knows`), ertesi sabah (`s_morning`).
  - Son Mektup: eczane yaprağı (`k_receipt`).
- **Düzeltilen çelişkiler:**
  - Kuryenin "az önce" kırmızı ışığı (aslında iki saat önce).
  - Elden verilen paket ile hiç açılmayan kapı.
  - Kuryenin artık unutamayacağı bir yüz.
  - Hiç görünmeyen üç varyant; biri 0.2'den kalmaydı.
- **Araçlar:**
  - `tools/story_logic.py`: oyunun koşul kurallarının Python ikizi.
  - `tools/narrative_check.py`: hayatlar arası simülasyon ve nedensellik haritası.
  - `tools/narrative_04.py`: tekrar çalıştırılabilir veri geçişi.
  - `validate_story.py` seçenek varyantlarını ve dünya gerçeklerini anlıyor.
- **Uyumluluk:** 0.3 ve 0.2 kayıtları açılıyor. Eski kayıtlara yaşanmış hayat işaretleri yüklenirken ekleniyor.
- **Metin sığdırma:** Uzun paragraflar otomatik olarak biraz küçük puntoyla gösteriliyor; hiçbir metin kartın arkasında kalmıyor.

## 0.3.0 — Duygusal derinlik

Yeni hikâye yok. Mevcut üç hayatın metinlerinden hiçbiri değişmedi ya da kısalmadı. Yeni içerik yalnızca `next` işaretçileri ve koşullu varyantlarla eklendi (`tools/add_depth_03.py`).

- **Ara sahneler** (`"type": "interlude"`): Dokundukça ilerleyen kısa anlar. Yeni bir kontrol yok.
  - 200 TL: markete yürüyüş, arabanın uzaklaşması, eve dönüş.
  - Son Mektup: mektubun yazıldığı gece.
  - Yanlış Kapı: ışığın söndüğü merdiven.
- **Yankılar:** Yaşanmış hayatlar ara sahnelere koşullu anlar ve yeni varyantlar ekliyor. Örnekler: babanın gecesine bir apartman merdiveni, Kurye'nin eline az önce çalınan korna.
- **Sessizlik:**
  - Müzik yalnızca menüde, bölüm açılışlarında ve finalde çalıyor.
  - 12 ağır kararın ardından `pause` süresince sesler kısılıyor ve ekran kararıyor.
- **Kapılar:**
  - Beklemeye kapının ardından ikinci bir ses ipucu ve geçen bir gölge cevap veriyor.
  - Kol, kilit sarsıntısı ve aralığın açılışı ayrı ayrı canlandırılıyor.
- **Yaşayan koridor:**
  - Yaşanmış kapıların önünde iz nesneleri var.
  - Karanlık her hayatla biraz ısınıyor ve sondaki kapı daha belirgin nefes alıyor.
  - "Hafıza" ses katmanları duyuluyor: yağmur, oda, merdiven. Arada uzaktan tek tük sesler geliyor.
- **Görsel:**
  - Yürüyen figürler.
  - Quintic kamera geçişleri ve yürürken baş sallantısı.
  - Kartlar arasında arka planın yumuşak geçişi.
- **Teknik:**
  - Metin, varyant, ara sahne ve final satırı için ortak çözücü (`StoryManager.resolve`).
  - Ortak solma yardımcısı (`scripts/fx.gd`).
  - Denetleyici ara sahneleri ve sessizlik süresini kontrol ediyor.
  - Testler: eski (0.2) kaydın 0.3'te açılması, yankıların yalnızca yaşanmış hayatlarda görünmesi, her hayatta ara sahnelere ulaşılması.

## 0.2.0

- Üç hayat: 200 TL, Son Mektup, Yanlış Kapı.
- Gizli final.
- Meta Open Sound (CC0) ile gerçek piyano ve saha kayıtları; OpenGameArt (CC0) kalem ve parazit sesleri.
- Metin ve görsel cila.

## 0.1.0

- Koridor, beş kapı, aralama ve içeri girme.
- Reigns tarzı kart motoru.
- 200 TL hikâyesi.
