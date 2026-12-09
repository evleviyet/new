<!-- Kaynak: docs/stories/bos_vardiya/06_SCENES.md, değiştirilmeden kopyalandı (yalnızca belge bağlantıları ../ ile düzeltildi). -->

# BOŞ VARDİYA — Sahne Metinleri (tam oyun metni)
*Revizyon 02.2*

Bu belge, oyunda görünecek metnin kendisidir. Her ekran bir düğüme karşılık gelir.

**İşaretler**

| İşaret | Anlamı |
| --- | --- |
| `[P3] KART` | Ekran kimliği ve tipi: BÖLÜM, METİN, KART, ARA SAHNE, DALLANMA, SON |
| `⟨p_tea⟩` / `⟨¬p_tea⟩` | Satır yalnızca bu bayrak açıksa / kapalıysa görünür |
| `◀ / ▶` | Kartın sol ve sağ seçeneği |
| `→ bayrak` | Seçeneğin yazdığı bayrak |
| `⇢ X` | Sonraki ekran |
| `sfx:` | Mevcut ses kütüphanesinden bir ses notu |

Bir ekranda, görünen satırlar toplamı en fazla 70 kelimedir.

**Revizyon 02'deki değişiklikler** *(Revizyon 02 ve 02.1)*
- `✚` yeni ekran.
- `✎` büyük ölçüde yeniden yazılmış ekran.
- İşaretsiz ekranlar ilk sürümden korundu ya da yalnızca küçük düzeltme aldı.

**Revizyon 02.2'deki değişiklikler**
- `◆` bu turda değişen ekran.
- Yalnızca beş ekran değişti: C2b, C3c (yeni), C10c, B14b, C15b.
- Ayrıntılar: [10_REVISION_02_2_REPORT.md](../10_REVISION_02_2_REPORT.md).

**Revizyon geçmişi**

| Revizyon | Kapsam | Rapor |
| --- | --- | --- |
| 01 | İlk tam metin | [08_QUALITY_REVIEW.md](../08_QUALITY_REVIEW.md) |
| 02 | Geçmiş, karakter derinliği, nedensellik | [10_REVISION_02_REPORT.md](../10_REVISION_02_REPORT.md) |
| 02.1 | Altı hedefli süreklilik düzeltmesi | [10_REVISION_02_REPORT.md](../10_REVISION_02_REPORT.md), "Revizyon 02.1" bölümü |
| 02.2 | Dört hedefli düzeltme | [10_REVISION_02_2_REPORT.md](../10_REVISION_02_2_REPORT.md) |

---

## PROLOG — Bir önceki perşembe
*13 ekran · ~4,5 dk*

**[P0] BÖLÜM**
> PROLOG
> *Bir önceki perşembe*
>
> **MERT**
> Yirmi dokuz yaşında. Otel Lale'de gece resepsiyonisti.
> Dört yıldır. Geçici olarak.

**[P1] METİN · Mert'in odası, 21:30** ✎
> Masada bir laptop. Yanında yarısı yenmiş, soğumuş bir tost.
> Ekranda bir klasör: *Lobi_son_SON*. İçinde tek bir bölüm var: bir otel lobisi, bir masa ve kimsenin girmediği bir kapı.
> Üç yıldır o kapının arkasına tek satır yazmadı.
> Köşede bir bildirim: *Yıldız Bank: Asgari ödemeniz 3 gün gecikmiştir.*
> Batan şirketin son iki maaşı hâlâ bu kartta.

**[P2] METİN** ✎
> Telefon titrer.
> **KAAN:** Fon başvurusu açıldı. Son gün yedi hafta sonra, cuma.
> **KAAN:** Bir bölüm daha yaz, gerisini ben çizerim. Bu benim son başvurum abi.
> Mert "son" kelimesini bir abartı sayar. Cevap yazmaz.
> Kaan'ın ekranında iki mavi tik.

**[P3] KART · ANNEM**
> Telefon yine titrer. Bu sefer arama.
> **ANNEM**
> Bu hafta dördüncü kez.

- ◀ **Sonra ararım** ⇢ P3b
- **Aç** ▶ → `p_answered` ⇢ P3a

**[P3a] METİN** *(p_answered)*
> — Oğlum, yemek yedin mi?
> — Yedim anne.
> — Şirket nasıl? Yoruyorlar mı seni?
> — Yoğun. Normal.
> — Ben bugün bir tahlil verdim. Önemli bir şey değil, söyleyeyim dedim.
> — Ne tahlili?
> — Kadın şeyleri işte. Sen işine bak.
> Annesi kapatır. Mert bir süre "şirket" kelimesini düşünür, sonra tahlili.
> Önce şirketi.

**[P3b] METİN** *(¬p_answered)* ✎
> Telefon susar.
> Ekranda: *1 cevapsız arama.* Altında, dünden: *2 cevapsız arama.*
> Mert telefonu yüzüstü masaya bırakır.
> Üç yıl önceki bir geceden beri geceleri hep böyle durur.
> *Sonra ararım.*

**[P4] ARA SAHNE · 22:40**
> Eski bir scooter. Islak asfalt.
> Otogarın ışıkları, bir kavşak, bir trafik lambası.
> Tabelada OTEL LALE yazması gerekiyor.
> İkinci L yanmıyor. Dört yıldır yanmıyor.

`sfx: yağmur, uzaktan otobüs anonsu`

**[P5] METİN · Lobi, 22:55**
> Nuri Bey anahtarları masaya bırakır, paltosunu giyer. Her perşembe aynı cümleyi kurar:
> — Perşembe. 214'ü kimseye verme.
> İlk yıl Mert "Neden?" diye sormuştu.
> — Vermeyiver, demişti Nuri Bey.
> Mert bir daha sormadı.

**[P6] METİN** ✎
> Pencerenin yanındaki koltukta yaşlı bir adam oturuyor. Gözü döner kapıda.
> Paltosunun üstünde, kenarları yumuşamış bir çocuk kitabı. Hiç açmıyor.
> Oda kiralamaz. Saat sekizde gelir, gece yarısından önce gider.
> Mert ona içinden "perşembe amcası" der. Adını bilmiyor.
> — 214 boş mu evlat?
> — Boş.
> — İyi.

**[P7] KART · Saat**
> 23:30. Adam bileğine bakar, sonra duvara, sonra Mert'e.
> — Saat kaç oldu evlat? Gözlüğümü unutmuşum.
> Duvardaki saat tam karşısında.

- ◀ **Bir çay götür** → `p_tea` ⇢ P7a
- **"On bir buçuk."** ▶ ⇢ P8

**[P7a] METİN** *(p_tea)*
> Mert çayı sehpaya bırakır. Kendi içtiği gibi, açık.
> Adam bardağı bulmak için elini sehpanın üstünde gezdirir. Bulunca iki eliyle tutar.
> — Sağ ol. Kızım da böyle açık içerdi.
> — Kızınız mı var?
> Adam cevap vermez, kapıya bakar.
> "On bir buçuk," der Mert sonunda. Adam başını sallar, sanki saati hiç sormamış gibi.

**[P8] METİN · 23:40** ✎
> Adam kalkar, paltosunu giyer.
> — Hayırlı nöbetler.
> Döner kapı döner. Adam kaldırıma çıkar; kenara olması gerekenden bir adım fazla yaklaşır. Sonra arabasına biner.
> Karşıdaki durakta bir kadın var. Elinde kalın bir zarf.
> Mert ikisini de görür. İkisini de hemen unutur.

**[P8b] METİN · Durak, 23:41** ✚
> Durakta bekleyen kadın zarfı açmaz. İçinde ne olduğunu biliyor.
> Yüz altmış iki banka dekontu. On üç buçuk yıl, her ay. Hiçbiri eksik değil. Gönderen hep aynı ad.
> Annesi yalan söylememişti. Yalnızca hiç söylememişti.
> Kadın otobüse binmez, yürür.
> Gelecek perşembe karşıya geçecek.

**[P9] METİN · 03:00** ✎
> Lobi boş. Buzdolabı uğulduyor.
> Mert laptopu açar ve kapının arkasına üç satır yazar:
> `kapi.acik = true`
> `# sonra ne olacak`
> `# bilmiyorum`
> Kaydeder, kapatır.
> Telefon masada, yüzüstü. Saat 04:10'u geçince çevirir, her gece. Kimse bilmiyor.

---

## KIRILMA — Kavşak
*7 ekran · ~2,5 dk*

**[K0] BÖLÜM**
> BİR HAFTA SONRA
> *Perşembe*

**[K1] METİN · 21:50**
> Kaan görüntülü arıyor. Arkasında stüdyonun mor ışıkları var.
> — Abi, kapının arkasına bir şey koy artık. Ne olursa. Bir oda, bir koridor, bir kedi.
> — Koyacağım.
> — Üç yıldır koyacaksın.
> Kapatınca Mert ekrandaki kapıya bakar. Aklına bir şey gelir: kapının arkasında yine aynı lobi. Ama masada o yok.
> Defterine yazar: *masada başka biri.*

**[K2] METİN**
> Yazmaya başlar. İlk defa bir şey akıyor.
> Masa. Lamba. Yeni bir resepsiyonist ve onun ilk gecesi.
> Saat 22:50 olur. Mert fark etmez.
> Saat 23:20 olur. Fark eder.

**[K3] KART · Geç kaldın**
> Vardiya 23:00'te başladı. Nuri Bey masada, paltosu üstünde, bekliyor.
> Telefon şarjda. Kask kapının yanında.

- ◀ **Kask, anahtar, kapı** ⇢ K4
- **Nuri Bey'e yaz** ▶ → `k_texted` ⇢ K3a

**[K3a] METİN** *(k_texted)*
> **MERT:** Geliyorum abi, on beş dakika. Kusura bakma.
> **NURİ:** Yavaş gel.
> Mert kaskı alır.

**[K4] ARA SAHNE · 23:39**
> Islak asfalt. Otogarın ışıkları.
> Kavşakta ışık sarı.
> *Geçerim,* der Mert. Gaz verir.
> Soldan bir far. Çok yakın.

`sfx: korna yarıda kesilir, ardından tam sessizlik`

**[K5] DALLANMA · Kavşak** ✎
> Her şey durur.
> Farın ışığı. Havada asılı kalmış yağmur. Kaldırımdan yola ilk adımını atmış, elinde zarf tutan bir kadın.
> Direksiyona eğilmiş yaşlı bir adam. Perşembe amcası.
> Kavşağın ortasında üç kapı var.

- **A · FREN:** Mert frene basar. Zamanında.
- **B · EKRAN:** Mert frene basar. Geç. Sonra bir yatak, bir ekran.
- **C · EV:** Mert frene basar. Geç. Sonra bir yatak, bir pencere.

*Oyuncu kapıları istediği sırayla açar. Her kapıdan önce K5'in kısa hâli (son satır ve üç kapı) görünür.*

---

## A · FREN — Kaza olmadı
*~26 ekran · ~8 dk · Mert, Selim, Derya*

**Mert'in A'daki çizgisi**
- **Başlangıç problemi:** Hiçbir şey olmadı. Borç, yalan ve gece aynen sürüyor.
- **Çatışma:** Başkalarının kapıları açılırken kendi kapısı kapalı kalıyor.
- **Kararlar:** Taksi, annesine gitmek, narkozdan uyanan annesine gerçeği söylemek, kitabı yolun karşısına taşımak, Kaan'a dosyayı göndermek.
- **Son:** Küçük ama gerçek bir hareket. Telefonu artık yüzü yukarı duruyor.

**[A0] BÖLÜM**
> A · FREN
> *Kaza olmadı.*

**[A1] METİN · 23:40**
> Lastikler bağırır. Scooter yan yatar ama düşmez.
> Arabanın tamponu Mert'in dizinden bir karış ötede durur.
> Silecekler çalışıyor. Başka hiçbir şey çalışmıyor.
> Kapı açılır. Perşembe amcası eliyle kaportaya dayanarak iner.
> — Görmedim seni evlat. Vallahi görmedim.

**[A2] KART · Anahtar**
> Adamın elleri titriyor. Anahtar hâlâ elinde.
> ⟨p_tea⟩ Mert bir hafta önceki çayı hatırlar: bardağı bulmak için sehpanın üstünde gezinen el.
> ⟨¬p_tea⟩ Adam arabanın kapısını bulmak için elini iki kez uzatır.

- ◀ **"Bir şey olmadı amca. İyi geceler."** ⇢ A3b
- ▶ ⟨¬p_tea⟩ **"Arabayı bırakın. Taksi çağırayım."** / ⟨p_tea⟩ **"Gözleriniz görmüyor, değil mi? Taksi çağırayım."** → `a_taxi` ⇢ A3a

**[A3a] METİN** *(a_taxi)* ✎
> Taksi gelir. Adam binmeden anahtarı Mert'in avucuna bırakır.
> — Nuri'ye ver. Ben sonra alırım.
> Gelip almayacak. Araba bir hafta sonra satılacak.
> Yola bir adım atmış bir kadın, zarfını göğsüne bastırmış duruyor. Taksi gidince kaldırıma geri çıkar ve yürür.

**[A3b] METİN** *(¬a_taxi)* ✎
> Adam arabasına biner. Dikkatle, çok dikkatle uzaklaşır.
> Mert scooterı kaldırıma çeker. Dizleri ancak şimdi titremeye başlar.
> Kaldırımın kenarında bir kadın, elini ağzına götürmüş. Diğer elinde bir zarf.
> Mert ona bakınca kadın başını çevirir. Karşıya geçmez.

**[A4] METİN · Lobi, 00:05**
> Nuri Bey bir şey sormaz. Mert'in yüzüne bakar, çaydanlığı ocağa koyar.
> ⟨k_texted⟩ — Yavaş gel dedim ben sana.
> ⟨¬k_texted⟩ — Geç kalacaksan haber ver. Merak ediyorum.
> Kapıda durur.
> — Selim iyi mi?
> — Kim?
> — Koltuktaki.
> Mert dört yıl sonra ilk defa adamın adını duyar.
> — İyi.

**[A5] BÖLÜM · SELİM · Birinci hafta, perşembe** ✎
> **SELİM**
> Altmış bir yaşında. Yirmi bir yıldır her perşembe buradaydı. Yalnızca bir kez geç kalmıştı.
> ⟨a_taxi⟩ Otobüs 19:40'ta otogara girer. Otuz yıl otobüs kullandı; ilk defa yolcu. Kucağındaki kitabın ilk cümlesini içinden söyler: *Gece treni her istasyonda bir dakika durur.*
> ⟨¬a_taxi⟩ Arabayı otelin arkasına geri geri park ederken bir şey çarpar: önce metal, sonra cam. Bir direk. Sol elinden kan sızar. Mendili bastırır. Kimse görmedi.

**[A6] METİN · Lobi, 23:40**
> ⟨a_taxi⟩ Adam kalkar. Döner kapıdan çıkınca bu sefer arabaya değil, karşıya, durağa yürür.
> ⟨a_taxi⟩ Durakta bir kadın var. Adam yanında durur. Aralarında bir kişilik boşluk. 74 gelir. Adam biner. Kadın binmez.
> ⟨¬a_taxi⟩ Adam kalkarken sol elini cebinden çıkarmaz.
> ⟨¬a_taxi⟩ — Elinize ne oldu?
> ⟨¬a_taxi⟩ — Kapıya sıkıştı.
> ⟨¬a_taxi⟩ Pencereden bakınca arabanın arka lambasının kırık olduğu görünüyor.

**[A7] BÖLÜM · DERYA · İkinci hafta, salı** ✎
> **DERYA**
> Yirmi yedi yaşında. Gündüz Yıldız Bank'ın tahsilat hattında çalışıyor. Ekibi Otogar şubesinin müşterilerini arıyor: esnaf, şoförler, otel çalışanları.
> Gece bir yayınevi için deneme çevirisi yapıyor: bir polisiyenin ilk otuz sayfası, altıncı haftanın cumasına kadar. Kabul edilirse ilk kitabı olacak.
> Dün gece sekizinci sayfada uyuyakaldı.
> Saat 16:20. Bugünkü 140. arama.

**[A8] METİN**
> Ekranda bir sonraki isim belirir.
> *KILIÇ, DERYA. Gecikme: 94 gün. Tutar: 7.812,40 TL.*
> Kendi adı.
> Kulaklıkta hat sinyali bekliyor. Yan masada Ece mandalina soyuyor. Kimse bakmıyor.

**[A9] KART · Kendi dosyası**
> Sistem, bu numarayı atlamak için bir gerekçe istiyor.

- ◀ **"Ulaşılamadı" yaz** ⇢ A9b
- **Banu Hanım'a git** ▶ → `d_a_told` ⇢ A9a

**[A9a] METİN** *(d_a_told)*
> Banu Hanım dosyaya bakar, sonra Derya'ya.
> — Kendi personel kredin mi bu?
> — Annemin dişleri için. Bir de kira.
> — Annen biliyor mu?
> — Hallettim dedim.
> Banu Hanım bir süre susar. Sonra dosyayı kendi listesine aktarır.
> — Yapılandırma dilekçesi yaz. Bugün.

**[A9b] METİN** *(¬d_a_told)*
> Derya "Ulaşılamadı" yazar.
> Bir bakıma doğru da.

**[A10] METİN · 16:31** ✚
> Bir sonraki isim:
> *AYDIN, MERT. Kredi kartı. Gecikme: 34 gün. 22.400 TL. İşyeri: Lale Turizm.*
> Lale. Bir yıldır karşısındaki durakta beklediği otel.
> Telefon uzun çalar. Sonra uykulu bir erkek sesi:
> — Efendim?
> Gündüz uyuyan biri. Gece çalışanlar böyle açar; Derya bunu bilir.
> Ekrandaki senaryo: *Yasal takip sürecinin başlayacağını hatırlatırız.*

**[A11] KART · Senaryo** ✚

- ◀ ⟨d_a_told⟩ **"Yapılandırma hakkınız var. Ben de bugün dilekçe verdim."** / ⟨¬d_a_told⟩ **"Size bir şey söyleyeyim: yapılandırma diye bir şey var."** → `d_a_helped` ⇢ A11a
- **Senaryoyu oku** ▶ ⇢ A11b

**[A11a] METİN** *(d_a_helped)* ✚
> — Şubeye gidin, kart borcunu taksitli krediye çevirsinler. Onay birkaç gün sürer; ilk taksit üç ay sonra başlar. Bunu size ben söylemedim.
> Hattın öbür ucunda uzun bir sessizlik.
> — Sağ olun. Adınız ne?
> — Derya.
> Hat kapanır. Derya bir sonraki ismi açmadan önce bir dakika bekler.
> Sistem bunu "mola" diye kaydeder.

**[A11b] METİN** *(¬d_a_helped)* ✚
> — Ödemenizin gecikmesi hâlinde yasal takip sürecinin başlayacağını hatırlatırız.
> — Biliyorum, der ses. Biliyorum.
> Hat kapanır.
> Derya bir sonraki ismi açar. Sesi hiç değişmez. Bunu iyi yapıyor; iyi yapmasından nefret ediyor.

**[A12] BÖLÜM · MERT · Üçüncü hafta, pazartesi, 13:00**
> Mert uyuyor. Telefon üçüncü kez çalınca açar.
> — Abi, annen aradı beni.
> — Seni mi? Nereden...
> — Üniversitedeki numaram duruyormuş. Sana ulaşamıyormuş. Haftaya pazartesi ameliyat oluyormuş. Küçükmüş. Sana söylememi istemedi.
> ⟨p_answered⟩ *Kadın şeyleri işte.* Önemli değil demişti.
> ⟨¬p_answered⟩ Ekranda on bir cevapsız arama. Hepsi ANNEM.

**[A13] KART · Pazartesi** ✎
> Ameliyat pazartesi sabahı, Eskişehir'de. Pazar ve pazartesi geceleri vardiya var.
> ⟨d_a_helped⟩ Geçen çarşamba şubeye gitti; cuma onay geldi. Bu ay ödeme yok, maaşın tamamı elinde. Bilet parası var.
> ⟨¬d_a_helped⟩ Kart bloke. Bilet için Nuri Bey'den avans istemesi gerekecek. Avans istemek, izin istemekten zor.

- ◀ **Nuri Bey'den izin iste** → `a_went` ⇢ A13a
- **Ara, para gönder** ▶ ⇢ A13b

**[A13a] METİN** *(a_went)* ✎
> Nuri Bey "Git," der. ⟨¬d_a_helped⟩ Avansı da sormadan uzatır.
> İki gece masada kendisi oturur.
> Ameliyattan sonra Mert yatağın ucunda. Annesi narkozdan yarı uyanık, gözleri kapalı:
> — Baban öldüğü gece... sen İstanbul'daydın. Otobüs bulamamıştın.
> Bir soru değil. Bir cümle. Ama sonunda bir boşluk var.

**[A13b] METİN** *(¬a_went)* ✎
> Mert annesine para gönderir. Açıklamaya "geçmiş olsun" yazar, siler, "annecim" yazar.
> Pazartesi sabah dokuzda arar; açılmaz. On birde Kaan yazar: *Çıktı. İyi. Uyuyor.*
> O gece Mert telefonu masaya ekranı yukarı bakacak şekilde koyar. 04:10'da bile.
> Dört yılda ilk defa.

**[A14] KART · Narkoz** *(a_went)* ✚

- ◀ **"İstanbul'daydım anne."** ⇢ A14b
- **"Üç saat ötedeydim. Bir otelin masasında. Telefon yüzüstüydü."** ▶ → `a_truth` ⇢ A14a

**[A14a] METİN** *(a_truth)* ✚
> Annesi gözlerini açmaz.
> Battaniyenin üstündeki eli, oğlunun eline doğru bir parmak kayar. Orada durur.
> Sabah hiçbir şey hatırlamaz.
> Ya da hatırlamadığını söyler. Mert bunu hiçbir zaman kesin bilemeyecek.

**[A14b] METİN** *(¬a_truth)* ✚
> — İstanbul'daydım anne.
> Annesi başını sallar, uyur.
> Mert pencereye bakar. Üç yıldır aynı cümle. Her seferinde biraz daha kolay çıkıyor.
> Kolay çıkması onu korkutuyor.

**[A15] METİN · Üçüncü hafta, perşembe, 23:40** ✎
> ⟨¬a_taxi⟩ Adam bu gece paltosunu hiç çıkarmamış. Sol elinde sargı.
> ⟨¬a_taxi⟩ Masaya gelir, kitabı bırakır: kapağında bir ayı ve bir tren.
> ⟨¬a_taxi⟩ — Sinop'a gidiyorum. Gözler artık... Okuyamıyorum bile. Ezberledim ama.
> ⟨¬a_taxi⟩ — Gelirse verirsiniz.
> ⟨¬a_taxi⟩ — Kim gelirse?
> ⟨¬a_taxi⟩ — Gelen.
> ⟨a_taxi⟩ Adam bu gece de otobüsle gelir. *214 boş mu? Boş. İyi.*
> ⟨a_taxi⟩ 23:40'ta durağa yürür. Kadın orada. Aynı direk, aralarında bir kişilik boşluk.
> ⟨a_taxi⟩ Mert pencereden bakar. Neden gözünü alamadığını bilmez.

**[A16] METİN · 03:00** *(¬a_taxi)* ✎
> Mert kitabı açar. İlk sayfada eski bir mürekkep:
> *Derya'ya, altı yaşına. Babası.*
> İlk cümle: *Gece treni her istasyonda bir dakika durur. Ayıcık her seferinde inip inmemeye karar verir.*
> Son sayfada titrek bir numara: 0368...
> ⟨d_a_helped⟩ Geçen hafta bankadan arayan kadın da "Derya" demişti. Yaygın bir ad.
> ⟨¬d_a_helped⟩ Mert hiçbir Derya tanımıyor.

**[A17] KART · Durak · Dördüncü hafta, perşembe, 23:40** *(¬a_taxi)*
> Koltuk boş. Adam artık gelmiyor.
> Durakta yine o kadın var. Dört hafta önce kavşakta elini ağzına götüren kadın.
> Otobüsleri birer birer kaçırıyor.
> Kitap çekmecede.

- ◀ **Kitap çekmecede kalsın** ⇢ A17b
- **Kitabı karşıya götür** ▶ → `a_book` ⇢ A17a

**[A17a] METİN** *(a_book)* ✎
> Mert yolun karşısına geçer. Kadın bir adım geri çekilir.
> — Pardon. Siz Derya mısınız?
> ⟨d_a_helped⟩ Kadın bir an duraksar. Ses tanıdık. *Lale Turizm,* diye geçer aklından; sonra geçer.
> Mert kitabı uzatır.
> — Koltuktaki amca bıraktı. "Gelirse verirsiniz," dedi.
> Kadın önce almaz. Sonra alır. 74 gelir; bu sefer biner.

**[A17b] METİN** *(¬a_book)*
> Kitap çekmecede, faturaların altında kalır.
> Kadın 23:44 otobüsüne binmez. Kaldırımda durup otele bakar.

**[A18] BÖLÜM · DERYA · Dördüncü hafta, perşembe** ✎
> ⟨d_a_told⟩ Yapılandırma onaylandı. Annesine doğrusunu söyledi. Annesi bağırmadı, yalnızca "Dekontları buldun demek," dedi. Çeviri yirminci sayfada.
> ⟨¬d_a_told⟩ Çantasında ikinci ihtarname var. Çeviri on ikinci sayfada; artık geceleri uyuyamıyor.
> ⟨a_taxi⟩ Dört perşembedir babası yanında duruyor. Kokusu hâlâ aynı: kolonya ve mazot. Yüzüne bakıyor ama onu görmüyor.
> ⟨a_book⟩ Otobüste kitabı açar. Kendi adı, babasının el yazısı.
> ⟨¬a_taxi ∧ ¬a_book⟩ Bu perşembe koltuk boş. Yirmi bir yıldır ilk defa.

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

**[A19-Ta] METİN** *(d_a_named)* ✎
> Adam kımıldamaz. Otobüs gelir, gider.
> — Derya?
> Eli havada kalır; sonunda kızının omzunu bulur.
> — O gün geldim. Saat ondaydı. Lobi boştu.
> — Biliyorum. İçmiştin.
> — İçmiştim.
> Başka bir şey söylemez: ne bir neden, ne bir özür. Derya şaşırır. Tam istediği buymuş.
> Sonraki otobüs 00:25'te. İkisi de binmez.

**[A19-Tb] METİN** *(¬d_a_named)*
> — Evet, 74.
> Adam teşekkür eder, biner. Pencereye değil, önüne bakıyor.
> Derya otobüs köşeyi dönene kadar bekler.
> Haftaya da gelecek. Haftaya söyleyecek.
> Belki.

**[A19-Na] METİN** *(d_a_asked)*
> Masadaki genç adam başını kaldırır.
> — Pencerenin yanındaki koltukta bir amca otururdu. Perşembeleri.
> Adam bir süre ona bakar. Sonra çekmeceyi açar.
> — Sinop'a gitti. Bunu bıraktı. "Gelirse verirsiniz," dedi.
> Faturaların altından bir ayı ve bir tren çıkar.
> ⇢ A19-B

**[A19-Nb] METİN** *(¬d_a_asked)*
> Derya eve yürür. Bir sonraki perşembe gelmez, ondan sonraki de.
> Kitap çekmecede, faturaların altında kalır.

**[A19-Ba] METİN** *(d_a_called)* ✎
> Üçüncü çalışta bir kadın açar.
> — Abim yattı. Kim arıyor?
> — Kızı.
> Bir kapı açılır. Çok yakından bir ses: "Derya?"
> — Okul kapısı, der Derya. Dokuz yaşındaydım. "Gitsin" dedim.
> — Hatırlıyorum.
> — Özür dilerim.
> — Sen mi? Ben o gün de içmiştim kızım. İyi ki dedin.

**[A19-Bb] METİN** *(¬d_a_called)*
> Numarayı telefonuna "S." diye kaydeder.
> Aramaz. Silmez de.
> Bazı geceler o tek harfe bakıyor. Kayıtlı olması yetiyor gibi.

**[A20] KART · MERT · Beşinci hafta, perşembe** ✎
> **KAAN:** Abi, gelecek cuma son gün. Bir şey söyleyeyim: Berlin'den teklif var. Fon çıkmazsa gidiyorum.
> *Lobi_son_SON*'da hâlâ o üç satır var. Bir de kaza gecesi başlanmış yarım bir sahne: *masada başka biri.*

- ◀ **"Bu sefer de olmadı."** ⇢ A20b
- **Olduğu kadarını gönder** ▶ → `a_sent` ⇢ A20a

**[A20a] METİN** *(a_sent)*
> Mert klasörü sıkıştırır: 4,2 MB. Üç yıl bu kadar tutuyor.
> *Gönder.*
> **KAAN:** Geldi. Bakıyorum.
> Gece ikide bir mesaj daha:
> **KAAN:** Kapının arkasına ne koyacağını buldun mu?
> Mert "Hayır" yazar. Silmez, gönderir.

**[A20b] METİN** *(¬a_sent)*
> Mert klasörü açar, kapatır.
> **KAAN:** Tamam abi. Bora'yla giriyorum. Kızma.
> Bora. Son iki maaşını kartından ödediği çocuk. Mert kızmaz.
> Kızmamak, dört yıldır en iyi yaptığı şey.

⇢ A kapısı kapanır.

---

## B · EKRAN — Kaza oldu, oyunu yaptı
*~27 ekran · ~8,5 dk · Mert, Gülten, Selim, Derya, Kaan*

**Mert'in B'deki çizgisi**
- **Başlangıç problemi:** Altı hafta yatak, yarım maaş, borç ve "merdivenden düştüm" yalanı.
- **Fırsat:** Zaman. Kaan'ın ısrarı.
- **Çatışma:**
  - Bitirme korkusu.
  - Annesini duymamak.
  - Başkalarının hikâyesini kullanmak.
  - Kaan'ın bildiği borç.
- **Kararlar:** Kulaklık, "Durakta. Daha gitmedi.", borcu paylaşmak, kitabı oyunda tutmak.
- **Son:** Bir şey bitiyor. Yükleme çubuğu ilerliyor.

**[B0] BÖLÜM**
> B · EKRAN
> *Kaza oldu.*

**[B1] ARA SAHNE · Kaldırım, 23:41** ✎
> Islak asfalt yanağının altında. Bir far, yan yatmış.
> ⟨k_texted⟩ Biri koşarak geliyor. Nuri Bey; paltosu açık, ayağında terlikler.
> ⟨k_texted⟩ — Kımıldama oğlum. Kımıldama.
> ⟨¬k_texted⟩ Yanında asfaltta küçük, aynı boyda kâğıtlar. Biri onları toplamadan önce diz çöküyor; bir kadın.
> ⟨¬k_texted⟩ — Seni bekleyen var mı? Kimi arayayım?
> ⟨¬k_texted⟩ — Lale. İşe geç kaldım.
> Sonra siren.

`sfx: yağmur; siren yalnızca son satırda, uzaktan`

**[B2] METİN · Hastane, cuma**
> Sol bacak, kaval kemiği. Altı hafta alçı.
> Komodinde polis tutanağı: *Karşı taraf: Selim Kılıç, 61. Alkol: yok. Beyan: "Görmedim."*
> Perşembe amcası. Mert adını ilk defa bir tutanakta okuyor.
> ⟨p_tea⟩ Saat kaç diye sormuştu. Saat tam karşısındaydı.

**[B3] METİN · Ev, cumartesi** ✎
> Telefonun ekranı kazada kırılmış; yenisi bir hafta sonra gelecek. Kimse ona ulaşamıyor, o da kimseye.
> Altı hafta. Tavana bakar.
> Sonra yatağın yanındaki laptopa. Açar.
> *Lobi_son_SON.* Defterdeki satır: *masada başka biri.*
> İlk satırı yazar. Sonra ikincisini.

**[B3b] METİN · Birinci hafta, cuma** ✚
> Yeni telefon. İlk arayan annesi.
> — Bacağım burkuldu anne. Merdivenden düştüm.
> — Merdivenden.
> — Uzaktan çalışıyorum zaten. Hatta... bir şey yapıyorum. Bir oyun. Bir lobi var, bir kapı var.
> Bir saat anlatır. Annesi arada bir "Hı" der.
> Sorulmayan her şeyi anlatır. Sorulan tek şeye yalan söylemiştir.

**[B4] BÖLÜM · GÜLTEN · Aynı gün, Eskişehir** ✎
> **GÜLTEN**
> Geçen cumartesi tanımadığı bir adam aradı: *Nuri Bey, Otel Lale. Oğlunuz kazayı atlattı, hanımefendi. Bacağı kırık ama iyi. Masası onu bekliyor; dört yıldır bir gece aksatmadı.*
> Oğlu bugün "Burkuldu, merdivenden" dedi. Sonra bir saat bir oyun anlattı. Sesi yıllardır ilk defa canlı.
> Gülten, Nuri Bey'in numarasını yazdığı kâğıdı çekmeceye koyar.
> Gitmeyecek. Sesi iyi.

**[B5] METİN · Birinci ve ikinci hafta** ✚
> Mert her gün yazıyor. Kaan geceleri görüntülü bağlanıp çiziyor, Kuyruk günlerindeki gibi.
> — Kapının arkasında ne var abi?
> — Masada başka biri. Kim olduğunu bilmiyorum.
> — Git bak o zaman. Gerçek bir lobi lazım: gece, ses kaydı, fotoğraf.
> Mert alçıya bakar.
> — Bakarız.

**[B6] KART · Kulaklık · İkinci hafta, gece 02:00**
> Kod yüzlerce satırı buluyor. Kulaklıkta Kaan'ın gönderdiği müzik.
> Telefon hoparlörde, annesi konuşuyor. Mert arada bir "hı hı" diyor.
> — ...pazartesi... sabah yedide yatış... sen gelme, Nermin teyzen gelir...

- ◀ **"Hı hı anne."** ⇢ B6b
- **Kulaklığı çıkar** ▶ → `b_heard` ⇢ B6a

**[B6a] METİN** *(b_heard)*
> — Anne, dur. Ne pazartesisi?
> Annesi bir süre susar.
> — Küçük bir ameliyat. İki hafta sonra.
> ⟨p_answered⟩ — Tahlil?
> ⟨p_answered⟩ — Tahlil.
> ⟨¬p_answered⟩ — Ne zamandan beri biliyorsun?
> ⟨¬p_answered⟩ — Bir süredir. Sen meşguldün.
> — Geleyim.
> — O bacakla mı? Sen işine bak. Sesin iyi geliyor.

**[B6b] METİN** *(¬b_heard)*
> — Tamam mı oğlum?
> — Tamam anne.
> Tam o anda bir hatayı çözer. Mutludur.
> Neye "tamam" dediğini iki hafta sonra Nermin teyzesinin mesajından öğrenecek:
> *Annen ameliyattan çıktı, merak etme.*

**[B7] BÖLÜM · SELİM · Birinci hafta** ✎
> **SELİM**
> Karakolda polis memuru genç ve kibar.
> — Amca, şu levhayı okuyabilir misin?
> Selim levhaya bakar: bir beyazlık, bir kırmızılık. Ehliyetini masaya bırakır, kimse istemeden.
> Perşembe akşamı otobüsle gelir. On birde masaya bir kız geçer.
> — Çay ister misiniz?
> Çay açık gelir. Selim koyu içer. Bir şey demez. İçer.

**[B8] BÖLÜM · DERYA · Kaza haftası** ✎
> **DERYA**
> Üç taksiti gecikmiş bir kredi, yarım bir deneme çevirisi ve çantasında 162 dekont.
> ⟨k_texted⟩ Kaza gecesi yolun ortasında donup kalmıştı. Cumartesi aynı kaldırıma döndü. Otelin kapısında el yazısıyla bir ilan: *GECE RESEPSİYONİSTİ ARANIYOR. ACİL.*
> ⟨¬k_texted⟩ Kaza gecesi kaldırımda diz çökmüş, dekontları asfalttan tek tek toplamıştı. Pazar günü çocuğu sormaya girdi. Masada üç gecedir uyumamış bir adam; tezgâhta el yazısıyla bir ilan.

**[B9] METİN · Görüşme** ✚
> — Gündüz ne iş yapıyorsun?
> — Bankada. Tahsilat.
> — Gündüz çalışan gece duramaz.
> — Üç ay durur. Borcum var.
> Nuri Bey kimliğine uzun bakar.
> — Kılıç.
> — Yaygın soyadı.
> — Öyle. Perşembe istemezsin herhalde.
> — Perşembe olur.
> Bankaya söylemeyecek. İkinci iş yasak.

**[B9b] METİN · Birinci hafta, perşembe, 23:00** ✎
> Gündüz bankada, gece burada. Haftada dört gece. Masa sessiz; çeviri gece ilerliyor.
> Babası koltukta. Derya çayı sehpaya bırakır; babası bardağı arayarak bulur, iki eliyle tutar.
> — 214 boş mu kızım?
> — Boş.
> — İyi.
> Derya masaya döner. Elleri titriyor.

**[B10] BÖLÜM · MERT · Üçüncü hafta, perşembe, 22:30** ✎
> Mert koltuk değnekleriyle otogarın dibine iner. Neden perşembe olduğunu bilmiyor. Belki biliyor.
> Döner kapı. Masada bir kız; önünde bir roman, yanında el yazısıyla dolu bir defter. Yaka kartında: DERYA.
> ⟨¬k_texted⟩ — Bacağın... Pardon. Hoş geldiniz. Kaldırımdaki ses.
> ⟨k_texted⟩ — Ben Mert. Burada çalışıyordum.
> Dört yıl uyuklayarak geçirdiği masada biri çalışıyor.

**[B11] METİN**
> Koltukta perşembe amcası, değneklerin sesine başını çevirir.
> ⟨p_tea⟩ — Çayı getiren çocuk. Sen misin?
> ⟨¬p_tea⟩ Adı tutanakta okumuştu. Şimdi sesini duyuyor.
> Selim zorlukla kalkar.
> — Görmedim seni. Görmedim, ama çarptım. İkisi de doğru.
> — Sarıda geçiyordum, der Mert sonunda. O da doğru.
> Masanın arkasında Derya, elindeki kalemi bırakmayı unutmuş.

**[B12] METİN · 23:40** ✎
> Selim masaya gelir, kitabı çıkarır. Açmadan ilk cümlesini söyler:
> — "Gece treni her istasyonda bir dakika durur." Okuyamıyorum artık. Ezberledim.
> Kitabı kızının önüne koyar.
> — Sinop'a gidiyorum kızım. Gelirse verirsiniz.
> — Kim gelirse?
> — Gelen.
> Döner kapı döner.

**[B13] KART · Yaka kartı**
> Kitap masada açık kalmış. İlk sayfada: *Derya'ya, altı yaşına. Babası.*
> Mert yaka kartına bakar, sonra kızın yüzüne. Kız kitaba bakıyor ama dokunmuyor.
> Pencereden durak görünüyor. Bir adam. 74'ün gelmesine dört dakika var.

- ◀ **Fotoğrafı çek, sus** ⇢ B13b
- **"Durakta. Daha gitmedi."** ▶ → `b_told` ⇢ B14

**[B13b] METİN** *(¬b_told)*
> Mert lobinin fotoğrafını çeker: boş koltuk, döner kapı, masa ve masanın arkasında kitaba bakan kız.
> Otobüs geçer. Kız başını kaldırmaz.
> Fotoğrafı Kaan'a göndermez. Telefonunda kalır.
> ⇢ B14b

**[B14] KART · DERYA · Durak, 23:42** *(b_told)*
> Derya ona bakar. "Nereden biliyorsun?" demez.
> Kitabı ve çantasındaki zarfı alır, masayı bırakıp çıkar.
> Durakta babası direğe yaslanmış, gelen otobüsün numarasını seçmeye çalışıyor.

- ◀ **Yanında dur, hiçbir şey deme** ⇢ B14b
- **"Baba."** ▶ → `d_b_named` ⇢ B14a

**[B14a] METİN** *(d_b_named)* ✎
> Adam döner.
> — Masadaki kız... sendin.
> — Üç haftadır. Bir de bunu buldum.
> Zarfı onun eline koyar. Adam kâğıtları parmaklarıyla sayar gibi yapar.
> — Yüz altmış iki, der Derya. Hiçbiri eksik değil.
> — Annen saklamış.
> 74 gelir, gider. Otele dönerler.
> Mert, dört yıldır kimseye vermediği 214'ün anahtarını uzatır.

**[B14b] METİN · 03:00** *(¬d_b_named)* ✎ ◆
> ⟨b_told⟩ Derya babasının yanında durur. 74 gelir. Kapı kapanmadan: "Hayırlı nöbetler kızım."
> Gece üçte kitabın son sayfasını açar:
> *Bu perşembe otelin önünde bir gence çarptım. Yirmi bir yıl önce de geç kalmıştım; içmiştim. Bu sefer ayıktım ama göremedim. Gidiyorum. Gelirsen bil ki her perşembe buradaydım. Sinop, 0368...*
> Derya numarayı kâğıda yazar, yaka kartının arkasına koyar.

**[B15] BÖLÜM · MERT · Dördüncü hafta, cumartesi** ✚
> Kaan İstanbul'dan gelir, kanepede uyur. İki laptop, bir masa; Kuyruk günleri gibi.
> Gece üçte Kaan ekrana bakmadan konuşur:
> — Berlin'den teklif var. Fon çıkmazsa gidiyorum.
> — Söylemedin.
> — Sen de söylemedin. Bora'nın son iki maaşını kartından ödemişsin. Bora anlattı.
> Mert bir şey demez. Kod derleniyor.

**[B16] KART · Borç** ✚
> Kaan telefonunu uzatır. Banka uygulaması açık.
> — Yarısını ben yatırıyorum. Ben de oradaydım abi.

- ◀ **"Tamam."** → `b_shared` ⇢ B16a
- **"Benim borcum."** ▶ ⇢ B16b

**[B16a] METİN** *(b_shared)* ✚
> "Tamam" kelimesi ağzından zor çıkar.
> Kaan butona basar.
> Dört yıldır taşıdığı şeyin ucundan biri tutuyor.
> Hafif geliyor. Utandıracak kadar hafif.

**[B16b] METİN** *(¬b_shared)* ✚
> — Benim borcum.
> Kaan telefonu cebine koyar.
> — Tamam. Ama oyun ikimizin.
> Mert başını sallar. Bunu kabul edebiliyor; parayı edemiyor.

**[B17] KART · Lobi · Beşinci hafta** ✎
> *Lobi*'nin ikinci bölümü neredeyse bitti: masada çeviri yapan bir resepsiyonist, koltukta yaşlı bir adam, bir çocuk kitabı.
> Kaan görüntülü aramada ekranı uzun süre izler.
> — Bu çok iyi. Nereden buldun?
> Gerçek bir şeyi koyarsa oyun iyi olacak. Mert bunu biliyor. Bunu bilmek hoşuna gitmiyor.

- ◀ **Kitabı çıkar. Onların.** → `b_left_out` ⇢ B17a
- **Kalsın, isimleri değiştir** ▶ → `b_used` ⇢ B17b

**[B17a] METİN** *(b_left_out)*
> Mert kitabı, kızı ve adamı oyundan siler.
> Kapının arkası yine boş kalır. Ama artık neden boş olduğunu biliyor.
> **KAAN:** Olsun abi. Boş kapı da güzel. Gerçekten.

**[B17b] METİN** *(b_used)*
> Resepsiyonistin adı Deniz olur, adamınki Sadık. Kitabın kapağında ayı yerine bir tilki.
> **KAAN:** Tamam.
> Kaan başka bir şey yazmaz. Mert bunun iyi bir işaret olduğunu bilir.

**[B18] KART · DERYA · Beşinci hafta** ✎
> Aynı hafta iki zarf. Gece masasında erken biten denemeye yayınevinden: *Kabul edilmiştir.* Nuri Bey'den: kadrolu gece resepsiyonistliği.
> — Mert dönmeyecek mi?
> — Bacağını bilmem. Sen titizsin. Perşembeleri masa boş kalmasın.
> Bankada amiri ikinci kez uyardı: *Ekranın başında uyuyorsun.*
> ⟨d_b_named⟩ Pazar günleri Sinop'tan bir telefon geliyor.

- ◀ **"Bankada kalıyorum."** ⇢ B18b
- **"Kabul."** ▶ → `d_stayed` ⇢ B18a

**[B18a] METİN** *(d_stayed)* ✎
> Banka maaşı daha yüksek. Kredi personel faizinden çıkacak, taksit büyüyecek. Hesapladı. Gece masası çeviriye yetiyor.
> İmzalar.
> Annesini arar: "Bir otelde çalışıyorum. Gece. Bir de çevirmen oldum."
> Annesi uzun süre susar. Sonra sorar:
> — Hangi otel?

**[B18b] METİN** *(¬d_stayed)* ✎
> — Mert'in yeri.
> Nuri Bey başını sallar. Çeviri öğle aralarında, otobüslerde sürecek.
> Son gece 214'ün kapısını açar. Kapının arkasında, kurşun kalemle: *D 4. D 5.* Altıncısı yok.
> Kalemi çıkarır. Çizmez.
> Kapıyı kapatır.

⇢ B kapısı kapanır.

---

## C · EV — Kaza oldu, oyunu yapmadı
*~29 ekran · ~9 dk · Mert, Gülten, Derya, Selim*

**Mert'in C'deki çizgisi**
- **Başlangıç problemi:** Altı hafta yatak. Yazacak gücü yok; ses tonu bunu ele veriyor.
- **Çatışma:** Annesi gelir ve aynı evde yaşamak zorunda kalırlar. Şirket yalanının altında başka bir gece yatıyor: babasının öldüğü gece.
- **Kararlar:** Kazanın yerini söylemek, oyunu annesine göstermek, itiraf etmek, annesiyle gitmek.
- **Son:** Oyun yok. Ama bir odada iki kişi aynı gerçeği biliyor; ya da biri bildiğini saklamaya devam ediyor.

**[C0] BÖLÜM**
> C · EV
> *Kaza oldu.*

**[C1] ARA SAHNE · Hastane, cumartesi**
> Sol bacak, kaval kemiği. Altı hafta alçı.
> Kaan İstanbul'dan gelmiş; onu taksiyle eve getirir. Telefonun ekranı kırılmış. Laptop çantası sırtındaydı; laptopun ekranı sağlam.
> Mert çantayı kapının yanına koyar.
> Açmaz.

**[C2] METİN · Birinci hafta**
> Karşı apartmanın balkonunda bir kadın her sabah çamaşır asıyor. Mert saatleri onun çamaşırlarıyla sayıyor.
> Çanta kapının yanında duruyor.
> Telefonun kırık ekranında Kaan'ın mesajları:
> **KAAN:** Abi yazdın mı?
> **KAAN:** Abi?
> **KAAN:** Tamam, önce iyileş.

**[C2b] BÖLÜM · SELİM · Birinci hafta, salı** ✚ ◆
> **SELİM**
> Galerici arabanın etrafında dolanır.
> — Sağ çamurluk ezik, far kırık. Kaza mı?
> — Scooterlı bir gence çarptım. Ehliyetimi cuma günü karakolda bıraktım. Araba boşuna duruyor.
> Galerici bir fiyat söyler. Selim pazarlık etmez.
> Perşembe akşamı otogara ilk kez otobüsle gelir. On birde masaya bir kız geçer. Çay açık gelir. Selim sesini çıkarmaz.

**[C3] KART · Telefon · Birinci hafta, cuma** ✎
> Yeni telefon. İlk arayan annesi. Mert açar; başka yapacak işi yok. Bir saat konuşurlar. Sesi boş; bunu kendisi de duyuyor.
> — Küçük bir kaza geçirdim anne. Bacak.
> — Kaza nerede oldu oğlum?

- ◀ **"Evin önünde."** ⇢ C3b
- **"Otogarın orada."** ▶ → `c_half` ⇢ C3a

**[C3a] METİN** *(c_half)* ✚
> — Otogarın orada mı? Gece?
> — İş... dönüşüydü.
> Annesi bir süre susar.
> — Geliyorum.
> — Gelme anne.

**[C3b] METİN** *(¬c_half)* ✚
> — Evin önünde. Bir araba.
> — Evin önünde, der annesi. Tekrar eder gibi.
> — Geliyorum.
> — Gelme anne.

**[C3c] BÖLÜM · DERYA · Birinci hafta, cuma gecesi** ✚ ◆
> **DERYA**
> İkinci vardiyası. Masada yarım bir deneme çevirisi, çantasında 162 dekont.
> İşi bir ilanla buldu: ⟨k_texted⟩ kazadan iki gün sonra, otelin kapısında. ⟨¬k_texted⟩ kaza gecesi yanına diz çöktüğü yaralıyı sormaya girdiği gün, tezgâhta.
> Borcunu söyledi; Nuri Bey yine de aldı. Bankaya söylemedi.
> Dün akşam babası koltuktaydı. Bu gece koltuk boş.

**[C4] BÖLÜM · GÜLTEN · Cumartesi, 02:10** ✎
> **GÜLTEN**
> Altmış yaşında. Otuz yıl ilkokul öğretmenliği yaptı.
> Bir hafta önce Nuri Bey adında biri aradı: *Oğlunuz kazayı atlattı. Bacağı kırık ama iyi. Masası bekliyor.*
> Kaan'ı aradı; "İyiyim teyze, yanındayım," dedi. Bir hafta oğlunun kendisinin söylemesini bekledi.
> ⟨c_half⟩ "Otogarın orada," dedi. Yalan değildi. Hepsi de değildi.
> ⟨¬c_half⟩ "Evin önünde," dedi.
> Otogarın karşısında bir tabela: OTEL ALE.

**[C5] METİN · Otel Lale** ✎
> Masada genç bir kız, önünde bir defter.
> — Bir gece. Sabaha kadar.
> Kız formu uzatır. Gülten gözlüğünü takar, yazmaz.
> — Mert Aydın burada mı çalışıyor?
> Kız kalemi bırakır.
> — Çalışıyordu. Kaza geçirdi. Ben onun yerine bakıyorum, geçici olarak.
> — Ne iş yapıyordu?
> — Gece resepsiyonistiydi. Dört yıldır.

**[C6] METİN** ✎
> Gülten formu doldurur: adres, imza, tarih.
> Bir hesap yapar. Buradan Eskişehir'e üç saat. İstanbul'dan beş.
> Üç yıl önceki bir gece. İki saatlik bir fark.
> ⟨¬k_texted⟩ — O gece kaldırımda yanındaydım, der kız. "Lale," dedi. "İşe geç kaldım."
> ⟨¬k_texted⟩ Gülten kızın elini tutar. Bir şey söylemez.

**[C7] KART · Gece üç**
> Gülten odaya çıkmamış. Pencerenin yanındaki koltukta oturuyor, perşembe amcasının koltuğunda. Bilmiyor.
> Derya iki çay koyar, birini götürür.
> — Sen niye gece çalışıyorsun kızım? Gündüz de çalışıyorsun, belli.

- ◀ **"Para lazım."** ⇢ C7b
- **Anlat** ▶ → `d_c_opened` ⇢ C7a

**[C7a] METİN** *(d_c_opened)* ✎
> Derya anlatır: krediyi, "Hallettim"i, dekontları. Sonra, kimse sormadan, babasını, bu koltuğu, "Gitsin"i.
> Gülten çayı iki eliyle tutar.
> — Kocamın ağrısı on birde başladı. Oğlumu ikiye kadar aramadım; işini bölmeyeyim dedim. Bir de ameliyat olacağım. Onu da söylemedim.
> — Söyleyin. Bir kere.
> Gülten güler.
> — Sen de, kızım.

**[C7b] METİN** *(¬d_c_opened)*
> — Para lazım.
> Gülten başını sallar, başka bir şey sormaz. Öğretmen; ne zaman sormaması gerektiğini bilir.

**[C7c] METİN · 06:00**
> Gülten kalkar, bardağını tezgâha bırakır. Bir peçeteye numarasını yazar: *Gülten Aydın, Eskişehir.*
> — Bir şey isteyeceğim kızım. Mert'e beni gördüğünü söyleme. Bildiğimi de.
> — Neden?
> — Kendi söylesin.

**[C8] BÖLÜM · MERT · Cumartesi, 07:10** ✎
> Kapı çalar. Annesi, elinde bir poşet simitle.
> — Gelme demiştim.
> — Duydum.
> Mutfağı bulur, çaydanlığı bulur. Laptop çantasını görür, sormaz. Simit tabağını çantanın üstüne koyar.
> ⟨d_c_opened⟩ Çay demlenirken arkası dönük söyler:
> ⟨d_c_opened⟩ — Üç pazartesi sonra küçük bir ameliyat olacağım. Bunu söylemeye geldim. Bir de seni görmeye.

**[C9] METİN · İkinci hafta** ✚
> Annesi merdivenleri birer birer çıkıyor; ikinci katta duruyor. Mert bunu ilk defa görüyor.
> Akşam annesi laptop çantasına bakar.
> — Küçükken defterlere kapı çizerdin. Arkasını hiç çizmezdin. Hatırlıyor musun?
> — Hatırlıyorum.
> — O çantada da bir kapı var mı?

**[C10] KART · Çanta** ✚

- ◀ **Çantayı aç, göster** → `c_showed` ⇢ C10a
- **"İş şeyleri, anne."** ▶ ⇢ C10b

**[C10a] METİN** *(c_showed)* ✚
> Laptop iki haftadır ilk kez açılıyor. *Lobi_son_SON.*
> Annesi gözlüğünü takar, ok tuşlarına basar: bir lobi, bir masa, açılmayan bir kapı.
> — Bu masa senin masan, değil mi?
> Mert "Evet" der. Tek kelime.
> Annesi kapıya bir kez daha basar.
> — Açılmıyor.
> — Arkasını yazmadım.
> — Hiç yazmazdın.

**[C10b] METİN** *(¬c_showed)* ✚
> — İş şeyleri, anne.
> Annesi başını sallar.
> Çanta kapının yanında kalır. Üstünde artık bir simit tabağı yok; annesi kaldırmış. Mert bunu da ilk defa fark ediyor.

**[C10c] METİN · Aynı gece, 04:05** ✚ ◆
> Mert uyuyamaz. Mutfakta ışık yanıyor.
> Annesi masada, önünde soğumuş bir çay, gözü duvardaki saatte.
> — Uyuyamadın mı?
> — Uyanıyorum. Dördü on geçince yeniden uyuyabiliyorum. Üç yıldır.
> Mert sandalyeyi çeker, oturur. Telefonunu cebinden çıkarıp masaya yüzüstü bırakır.
> Saat 04:10'u geçer. İkisi de kalkmaz.
> ⟨c_showed⟩ Salonda laptop hâlâ açık; ekranda açılmayan kapı.

**[C11] KART · Örgü · Ertesi akşam** ✎
> Televizyonun sesi kısık. İkisi de dün geceden beri saatten söz etmedi. Annesi, alçının ucundan taşan parmaklar için çorap örüyor.
> ⟨c_showed⟩ — O masada dört yıl mı oturdun?
> ⟨¬c_showed⟩ — İşe ne zaman dönersin? Şirket bekliyor mu?

- ◀ **"Anne, şirket yok."** → `c_confessed` ⇢ C11a
- ▶ ⟨c_showed⟩ **"Bir süre, anne."** / ⟨¬c_showed⟩ **"Bekliyorlar."** ⇢ C11b

**[C11a] METİN** *(c_confessed)* ✎
> — Dört yıl önce kapandı. Otogarın dibinde bir otel. Gece.
> — Biliyorum. Kazadan iki gün sonra Nuri Bey aradı. Bir hafta senin söylemeni bekledim.
> Mert bir süre bir şey demez. Sonra asıl cümle gelir:
> — Babam öldüğü gece İstanbul'da değildim. Masadaydım, üç saat ötede. Telefon yüzüstüydü.
> Annesi şişleri ilk kez bırakır.

**[C11a2] METİN** *(c_confessed)* ✚
> — Ben de seni ikiye kadar aramadım. Ağrısı on birde başlamıştı. İşini bölmeyeyim dedim.
> Bir süre ikisi de halıya düşen yumağa bakar.
> — Dört onda gitti, oğlum. İkide açsaydın da yetişemezdin.
> — Neden hiç sormadın?
> — Sen diyesin diye.

**[C11b] METİN** *(¬c_confessed)* ✎
> — Bekliyorlar.
> — Hı.
> Annesi bir sıra daha örer.
> O gece mutfakta bir kâğıda iki sayı yazar: *3* ve *5*. Sonra kâğıdı buruşturur.
> Mert annesinin bildiğini hiçbir zaman öğrenmeyecek.

**[C12] METİN · Üçüncü hafta, perşembe** ✎
> Annesi bavulunu kapatıyor. Cuma sabahı Eskişehir'de ön tetkik var.
> ⟨d_c_opened⟩ Ameliyatı ilk sabah söylemişti. Bugün yalnızca saatini söyler: pazartesi, yedi.
> ⟨¬d_c_opened⟩ — Pazartesi küçük bir ameliyat olacağım.
> ⟨¬d_c_opened ∧ p_answered⟩ — Tahlil? — Tahlil.
> ⟨¬d_c_opened ∧ ¬p_answered⟩ — Ne ameliyatı? — Bir şey alacaklar. Küçük.
> ⟨¬d_c_opened⟩ — Söyleyecektim, söyleyemedim. Senden öğrenmişim demek.

**[C13] KART · Otogar, 23:30**
> Son otobüs 23:59'da. Mert alçılı bacağıyla annesini perona kadar getirdi.
> Annesinin bileti cebinde. Mert'in cebinde bir şey yok.

- ◀ **Gişeye git, bir bilet al** → `c_went` ⇢ C13a
- **"Ameliyattan sonra gelirim."** ▶ ⇢ C13b

**[C13a] METİN** *(c_went)*
> Mert bacağını koridora uzatır. Muavin üç kez üstünden atlar.
> Otobüs kavşaktan dönerken camda bir an OTEL ALE görünür.
> Eskişehir'e girerken annesi başını onun omzuna koyar, uyuyor numarası yapar. Mert de yapar.
> Laptop evde kaldı, kapının yanında.

**[C13b] METİN** *(¬c_went)*
> Annesi camdan el sallar, Mert de. Otobüs gidene kadar ikisi de elini indirmez.
> Dönerken otelin önünden geçer.
> ⟨¬d_c_named⟩ Masada bir kız oturuyor. Pencerenin yanındaki koltuk boş.
> ⟨d_c_named⟩ Masada bir kız, karşısında perşembe amcası. İkisi de gülüyor.
> İçeri girmez.
> Pazartesi öğlen Nermin teyzesinden mesaj: *Çıktı. İyi.*

**[C14] BÖLÜM · SELİM · Üçüncü hafta, perşembe, 19:00**
> **SELİM**
> Telefonda kız kardeşi Hatice:
> — Ehliyeti verdin, arabayı sattın. Daha ne bekliyorsun abi? Gel artık.
> — Bir perşembe daha.
> — Üç perşembedir "bir perşembe daha" diyorsun.
> — Bu son.
> Kitabı çantasına koyar. Son sayfaya dün gece bir şeyler yazdı. Satırlar birbirine binmiş olabilir. Göremiyor.

**[C15] KART · DERYA · Üçüncü hafta, perşembe, 23:40** ✎
> Babası masaya gelir, kitabı bırakır.
> — Kızım, Sinop'a gidiyorum. Gelirse verirsiniz.
> — Kim gelirse?
> — Gelen.
> ⟨d_c_opened⟩ Kulağında Gülten Hanım'ın sesi: *Sen de, kızım.*
> Babası döner kapıya yürüyor.

- ◀ **"Veririm."** ⇢ C15b
- **"Baba. Gelen benim."** ▶ → `d_c_named` ⇢ C15a

**[C15a] METİN** *(d_c_named)* ✎
> Döner kapı yarıda durur.
> — Ne dedin?
> — Gelen benim. Derya.
> Adam masaya tutunur. Uzun süre susar.
> — Üç perşembedir açık çay verdin. Ben koyu içerim kızım. Açık içen sendin. Sesimi çıkarmadım.
> Derya güler. Yirmi bir yıllık yanlış bir hatıra; düzeltilebilecek bir şey.
> Anahtar dolabına bakar.
> — 214 boş mu?
> — Boş.

**[C15a2] METİN · 214** *(d_c_named)* ✚
> Merdivenleri birlikte çıkarlar; adam duvara dokunarak.
> Kapının arkasında, kurşun kalemle: *D 4. D 5.*
> — Duruyor mu?
> — Duruyor.
> Derya kapıya yaslanır. Adam elini onun başının üstüne koyar; çizgiyi göremez.
> Derya kalemi alır. Kendi boyunu kendisi çizer:
> *D 27.*

**[C15b] METİN** *(¬d_c_named)* ◆
> — Veririm.
> Adam başını sallar, gider, 74'e biner.
> Gece üçte Derya son sayfayı açar:
> *Bu perşembe otelin önünde bir gence çarptım. Yirmi bir yıl önce de geç kalmıştım; içmiştim. Bu sefer ayıktım ama göremedim. Gidiyorum. Gelirsen bil ki her perşembe buradaydım. Sinop, 0368...*
> Satırlar birbirine binmiş. Derya hepsini okur.

**[C16] KART · DERYA · Beşinci hafta** ✎
> Aynı hafta iki zarf: yayınevinden *kabul*, Nuri Bey'den bir sözleşme.
> — Perşembeleri 214'ü kimseye verme. Nedenini biliyorsun.
> — Babam.
> — Bir de ben. O gece annene "Gelmeyecek" diyen bendim. Bir saat sonra geldi.
> ⟨d_c_opened⟩ Annesine her şeyi anlatmıştı. Annesi ağlamış, kızmış, sonra çay koymuştu.

- ◀ **"Bankada kalıyorum."** ⇢ C16b
- **"Kabul."** ▶ → `d_stayed` ⇢ C16a

**[C16a] METİN** *(d_stayed)*
> Derya imzalar. Masanın camının altına iki kâğıt koyar.
> Birinde Sinop'un kodu: 0368. Ötekinde, sabah altıda bırakılmış bir peçete: *Gülten Aydın, Eskişehir.*

**[C16b] METİN** *(¬d_stayed)* ✎
> — Mert dönsün. Annesi... iyi bir kadın.
> Nuri Bey zarfı çekmeceye koyar. Çekmeceyi kilitlemez.
> — Yirmi bir yıl önce bir saat erken vazgeçtim, der. Bir hafta daha düşün.

⇢ C kapısı kapanır.

---

## FİNAL — Son Perşembe
*7 ekran · ~2,5 dk · Önce Mert'in, sonra Derya'nın üç hayatı.*

**[F0] BÖLÜM**
> SON PERŞEMBE
> *Altıncı hafta · 23:40*
> Fon başvurusunun kapanmasına yirmi dört saat var.

**[F1] METİN · Fren** ✎
> Mert masada. Telefonu ekranı yukarı bakıyor.
> ⟨a_taxi ∧ d_a_named⟩ Durakta iki kişi var. Aralarında boşluk yok. 74 geçiyor; ikisi de binmiyor.
> ⟨a_taxi ∧ ¬d_a_named⟩ Durakta iki kişi var, aralarında bir kişilik boşluk.
> ⟨¬a_taxi ∧ (a_book ∨ d_a_asked)⟩ Durak boş. Çekmecede artık kitap yok.
> ⟨¬a_taxi ∧ ¬a_book ∧ ¬d_a_asked⟩ Çekmecede, faturaların altında bir ayı ve bir tren.
> ⟨a_truth⟩ Dün annesi telefonda, konuyla ilgisiz, otobüsün kaç saat sürdüğünü sordu. "Üç saat," dedi Mert.
> ⟨a_sent⟩ Ekranda: *Başvurunuz alınmıştır.*

**[F2] METİN · Ekran** ✎
> Alçı dün çıktı. *Lobi*'nin ikinci bölümü yükleniyor: %87.
> ⟨b_used⟩ Oyunda Deniz adında bir resepsiyonist, bir tilki kitabını çekmeceye koyuyor.
> ⟨b_left_out⟩ Oyunda kapı hâlâ boş, ama artık bir anahtar deliği var.
> ⟨b_shared⟩ Kart ekstresi masada, yarıya inmiş. Yanında Kaan'ın adı.
> ⟨d_stayed⟩ Nuri Bey aradı: *Oğlum, yerine birini aldım. Kızma.*
> ⟨¬d_stayed⟩ Nuri Bey aradı: *Pazartesi başlıyorsun.*
> ⟨¬b_heard⟩ Eskişehir'de bir çekmecede, üstünde "Nuri Bey, Otel Lale" yazan bir kâğıt duruyor.

**[F3] METİN · Ev** ✎
> ⟨c_went⟩ Eskişehir. Annesinin mutfağı. ⟨¬c_went⟩ Mert'in penceresi; yarın Eskişehir.
> Laptop çantası kapının yanında.
> **KAAN:** Bora'yla gönderdik. Senin üç satırını da koydum. Kızma.
> ⟨c_confessed⟩ Annesi sordu: "Otele dönecek misin?" "Bilmiyorum." İlk defa doğruydu.
> ⟨¬c_confessed⟩ Annesi sordu: "Şirket ne diyor?" "Bekliyorlar." "Hı."
> ⟨d_stayed⟩ Nuri'den mesaj: *Yerine o kızı aldım.* Annesi: "İyi kız."
> Annesi çay koyar. Açık.

**[F4] METİN · Derya** ✚
> **Fren:** ⟨d_a_told⟩ Evde, çevirinin otuzuncu sayfası. ⟨¬d_a_told⟩ Evde, on altıncı sayfa. Gözleri kapanıyor.
> ⟨d_a_named ∨ d_a_called⟩ Telefon titrer: *Uyudun mu kızım?*
> **Ekran:** Masada. ⟨B:d_stayed⟩ Kadrolu. ⟨¬B:d_stayed⟩ Son perşembesi.
> **Ev:** Masada. ⟨C:d_c_named⟩ 214'ün ışığı yanıyor; Sinop'tan bir misafir, bir geceliğine.
> ⟨¬C:d_c_named⟩ 214 boş.

**[F5] METİN · Otel Lale**
> Tabelada ikinci L hâlâ yanmıyor.
> Kimse tamir ettirmedi. Artık kimse fark etmiyor bile.

**[F6] SON**
> Üç hayatta, aynı kavşakta, ışık sarıya döner.
> Bir masada bir lamba yanıyor. Bir mutfakta bir çaydanlık. Bir ekranda bir yükleme çubuğu.
> Döner kapı döner. Biri girer.
> Kim olduğunu görmeden kapı kapanır.
>
> **BOŞ VARDİYA**

---

## Sayım

| Bölüm | Görülen ekran (tek oyun) | Kart | Süre |
| --- | --- | --- | --- |
| Prolog | 12 | 2 | ~4,5 dk |
| Kırılma | 6–7 | 1 | ~2,5 dk |
| A · Fren | 23–26 | 6–9 | ~8 dk |
| B · Ekran | 26–28 | 5–6 | ~9 dk |
| C · Ev | 28–30 | 7 | ~9,5 dk |
| Final | 7 | 0 | ~2,5 dk |
| **Toplam** | **~104** | **~23** | **~36 dk** |
