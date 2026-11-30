# BOŞ VARDİYA — Sahne Metinleri (tam oyun metni)

Bu belge oyunda görünecek metnin kendisidir. Özet değildir. Her ekran, oyundaki tek bir düğüme karşılık gelir.

**Okuma kuralları**

| İşaret | Anlamı |
| --- | --- |
| `[P3] KART` | Ekran kimliği ve düğüm tipi: BÖLÜM (chapter), METİN (text), KART (card), ARA SAHNE (interlude), DALLANMA (branch), SON (ending) |
| `⟨p_tea⟩` | Satır yalnızca bu bayrak açıksa görünür |
| `⟨¬p_tea⟩` | Satır yalnızca bu bayrak kapalıysa görünür |
| `◀ / ▶` | Kartın sol ve sağ seçeneği |
| `→ bayrak` | Seçeneğin yazdığı bayrak |
| `⇢ P3a` | Sonraki ekran |
| `sfx:` | Ses notu. Mevcut ses kütüphanesinden seçilir; yeni ses üretilmez |

- Her ekran en fazla 70 kelime olacak şekilde yazıldı (0.4'teki `_fit_text` sınırı).
- Bir ekran ortalama 18–22 saniye okunur.
- Tek oyunda yaklaşık 88 ekran görülür, bu da yaklaşık 30 dakika eder.

---

## PROLOG — Bir önceki perşembe
*12 ekran · ~4 dk · Prolog ve Kırılma bir kez oynanır; seçimleri üç hayatın ortak geçmişi olur.*

**[P0] BÖLÜM**
> PROLOG
> *Bir önceki perşembe*
>
> **MERT**
> Yirmi dokuz yaşında. Otel Lale'de gece resepsiyonisti.
> Dört yıldır. Geçici olarak.

**[P1] METİN · Mert'in odası, 21:30**
> Masada bir laptop. Yanında yarısı yenmiş, soğumuş bir tost.
> Ekranda bir klasör: *Lobi_son_SON*.
> İçinde tek bir bölüm var. Bir otel lobisi, bir resepsiyon masası ve kimsenin girmediği bir kapı.
> Üç yıldır o kapının arkasına tek satır yazmadı.

**[P2] METİN**
> Telefon titrer.
> **KAAN:** Fon başvurusu açıldı. Son gün yedi hafta sonra, cuma.
> **KAAN:** Bir bölüm daha yaz, gerisini ben çizerim. Bu sefer ciddiyim.
> Mert mesajı okur. Cevap yazmaz.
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

**[P3b] METİN** *(¬p_answered)*
> Telefon susar.
> Ekranda: *1 cevapsız arama.* Altında, dünden: *2 cevapsız arama.*
> Mert telefonu yüzüstü masaya bırakır.
> *Sonra ararım.* Dört yıldır en çok kurduğu cümle.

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

**[P6] METİN**
> Pencerenin yanındaki koltukta yaşlı bir adam oturuyor. Paltosu dizlerinde, gözü döner kapıda.
> Oda kiralamaz, kimseyi aramaz. Saat sekizde gelir, gece yarısından önce gider.
> Mert ona içinden "perşembe amcası" der. Dört yıldır adını bilmiyor.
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
> Mert çayı koltuğun yanındaki sehpaya bırakır.
> Adam bardağı bulmak için elini sehpanın üstünde gezdirir. Bulunca iki eliyle tutar.
> — Sağ ol. Kızım da böyle açık içerdi.
> — Kızınız mı var?
> Adam cevap vermez, kapıya bakar.
> "On bir buçuk," der Mert sonunda. Adam başını sallar. Sanki saati hiç sormamış gibi.

**[P8] METİN · 23:40**
> Adam kalkar, paltosunu giyer.
> — Hayırlı nöbetler.
> Döner kapı döner. Adam kaldırıma çıkar ve kenara olması gerekenden bir adım fazla yaklaşır. Sonra arabasına biner.
> Karşıdaki durakta bir kadın var. Otobüs gelmeden yürüyüp gider.
> Mert ikisini de görür. İkisini de hemen unutur.

**[P9] METİN · 03:00**
> Lobi boş. Buzdolabı uğulduyor.
> Mert laptopu açar: *Lobi_son_SON.*
> Kimsenin girmediği kapının arkasına üç satır yazar:
> `kapi.acik = true`
> `# sonra ne olacak`
> `# bilmiyorum`
> Kaydeder, kapatır. Uyumaz.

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

`sfx: korna yarıda kesilir, ardından tam sessizlik (0.3 "pause" düğümü)`

**[K5] DALLANMA · Kavşak**
> Her şey durur.
> Farın ışığı, havada asılı kalmış yağmur, durakta bir kadının yarıya kadar kalkmış başı.
> Direksiyona eğilmiş yaşlı bir adam. Perşembe amcası.
> Kavşağın ortasında üç kapı var.

- **A · FREN:** Mert frene basar. Zamanında.
- **B · EKRAN:** Mert frene basar. Geç. Sonra bir yatak, bir ekran.
- **C · EV:** Mert frene basar. Geç. Sonra bir yatak, bir pencere.

*Oyuncu üç kapıyı istediği sırayla açar. Her kapı açılmadan önce K5 kısa haliyle (yalnızca son satır ve üç kapı) yeniden görünür.*

---

## A · FREN — Kaza olmadı
*~22 ekran · ~7 dk · Bakış açıları: Mert, Selim, Derya*

**[A0] BÖLÜM**
> A · FREN
> *Kaza olmadı.*

**[A1] METİN · 23:40**
> Lastikler bağırır. Scooter yan yatar ama düşmez.
> Arabanın tamponu Mert'in dizinden bir karış ötede durur.
> Silecekler çalışıyor. Başka hiçbir şey çalışmıyor.
> Kapı açılır. Perşembe amcası, eliyle kaportaya dayanarak iner.
> — Görmedim seni evlat. Vallahi görmedim.

**[A2] KART · Anahtar**
> Adamın elleri titriyor. Anahtar hâlâ elinde.
> ⟨p_tea⟩ Mert bir hafta önceki çayı hatırlar: bardağı bulmak için sehpanın üstünde gezinen eli.
> ⟨¬p_tea⟩ Adam arabanın kapısını bulmak için elini iki kez uzatır.

- ◀ **"Bir şey olmadı amca. İyi geceler."** ⇢ A3b
- ▶ ⟨¬p_tea⟩ **"Arabayı bırakın. Size taksi çağırayım."** / ⟨p_tea⟩ **"Gözleriniz görmüyor, değil mi? Taksi çağırayım."** → `a_taxi` ⇢ A3a

**[A3a] METİN** *(a_taxi)*
> Taksi gelir. Adam binmeden anahtarı Mert'in avucuna bırakır.
> — Nuri'ye ver. Ben sonra alırım.
> Gelip almayacak. Araba bir hafta sonra satılacak.
> Durakta bir kadın taksinin arkasından bakıyor. Otobüse binmez, yürüyüp gider.

**[A3b] METİN** *(¬a_taxi)*
> Adam arabasına biner. Farlar yanar. Dikkatle, çok dikkatle uzaklaşır.
> Mert scooterı kaldırıma çeker. Dizleri ancak şimdi titremeye başlar.
> Durakta bir kadın ayakta duruyor, elini ağzına götürmüş.
> Mert ona bakınca kadın başını çevirir.

**[A4] METİN · Lobi, 00:05**
> Nuri Bey bir şey sormaz. Mert'in yüzüne bakar, çaydanlığı ocağa koyar.
> ⟨k_texted⟩ — Yavaş gel dedim ben sana.
> ⟨¬k_texted⟩ — Geç kalacaksan bir haber ver. Merak ediyorum.
> Paltosunu alır, kapıda durur.
> — Selim iyi mi?
> — Kim?
> — Koltuktaki.
> Mert dört yıldır ilk defa adamın adını duyar.
> — İyi.

**[A5] BÖLÜM · SELİM · Birinci hafta, perşembe**
> **SELİM**
> Altmış bir yaşında. Otuz yıl şehirlerarası otobüs kullandı.
>
> ⟨a_taxi⟩ Otobüs 19:40'ta otogara girer. Selim inen son yolcudur.
> Otuz yıl otobüs kullandı. İlk defa birinin arkasında, yolcu olarak oturdu.
> Saat sekizde koltuğuna oturur, kapıya bakar.
>
> ⟨¬a_taxi⟩ Selim arabayı otelin arkasına geri geri park eder.
> Bir şey çarpar. Önce metal, sonra cam. Bir direk.
> Sol elinin üstünden kan sızar. Mendili bastırır.
> Kimse görmedi. Saat sekizde koltuğuna oturur. Mendil cebinde, el cebinde.

**[A6] METİN · Lobi, 23:40**
> ⟨a_taxi⟩ Adam kalkar. Döner kapıdan çıkınca bu sefer arabaya değil, karşıya, durağa yürür.
> Durakta bir kadın var. Adam yanında durur. Aralarında bir kişilik boşluk.
> 74 gelir. Adam biner. Kadın binmez.
>
> ⟨¬a_taxi⟩ Adam kalkarken sol elini cebinden çıkarmaz.
> — Elinize ne oldu?
> — Kapıya sıkıştı.
> Pencereden bakınca arabanın arka lambasının kırık olduğu görünüyor.
> Durakta bu gece kimse yok.

**[A7] BÖLÜM · DERYA · İkinci hafta, salı**
> **DERYA**
> Yirmi yedi yaşında. Bir bankanın tahsilat hattında borçlulara borçlarını hatırlatıyor.
> Bugün 140. arama. Saat 16:20.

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
> Sistem bir sonraki ismi getirir. Derya sesine aynı nezaketi koyar:
> — İyi günler, bankanızdan arıyorum.

**[A10] BÖLÜM · MERT · Üçüncü hafta, pazartesi, 13:00**
> Mert uyuyor. Telefon üçüncü kez çalınca açar.
> — Abi, annen aradı beni.
> — Seni mi? Nereden...
> — Üniversitedeki numaram duruyormuş. Sana ulaşamıyormuş. Haftaya pazartesi ameliyat oluyormuş. Küçükmüş, korkmasın dedi. Sana söylememi de istemedi.
> ⟨p_answered⟩ *Kadın şeyleri işte.* Önemli değil demişti.
> ⟨¬p_answered⟩ Mert telefonun ekranına bakar: on bir cevapsız arama. Hepsi ANNEM.

**[A11] KART · Pazartesi**
> Ameliyat pazartesi sabahı, Eskişehir'de.
> Pazar gecesi vardiyası var, pazartesi gecesi de.
> Nuri Bey'den başka masaya bakacak kimse yok.

- ◀ **Nuri Bey'den izin iste** → `a_went` ⇢ A11a
- **Ara, para gönder** ▶ ⇢ A11b

**[A11a] METİN** *(a_went)*
> Nuri Bey "Git," der. Başka bir şey demez. İki gece masada kendisi oturur.
> Annesi narkozdan uyanınca yatağın ucunda Mert'i görür.
> — Kaan söyledi değil mi? Ben ona söyleme dedim.
> — Şirket izin verdi mi?
> — Verdi.
> Annesi gözlerini kapatır. Gülümseyip gülümsemediğini Mert anlayamaz.

**[A11b] METİN** *(¬a_went)*
> Mert annesine para gönderir. Açıklamaya "geçmiş olsun" yazar, siler, "annecim" yazar.
> Pazartesi sabah dokuzda arar; açılmaz. On birde Kaan'dan mesaj gelir: *Çıktı. İyi. Uyuyor.*
> O gece Mert telefonu masaya ekranı yukarı bakacak şekilde koyar.
> Dört yılda ilk defa.

**[A12] METİN · Üçüncü hafta, perşembe, 23:40**
> ⟨¬a_taxi⟩ Adam bu gece paltosunu hiç çıkarmamış. Sol elinde sargı var.
> Kalkar, masaya gelir. Çantasından kenarları yumuşamış bir kitap çıkarır; kapağında bir ayı ve bir tren.
> — Sinop'a gidiyorum. Kız kardeşimin yanına. Gözler artık...
> Kitabı masaya bırakır.
> — Gelirse verirsiniz.
> — Kim gelirse?
> — Gelen.
>
> ⟨a_taxi⟩ Adam bu gece de gelir. Otobüsle, saat sekizde. *214 boş mu? Boş. İyi.*
> 23:40'ta durağa yürür. Kadın orada.
> Mert onları pencereden görür: aynı direğe yaslanmış iki kişi, aralarında bir kişilik boşluk.
> Neden gözünü alamadığını bilmez.

**[A13] METİN · 03:00** *(¬a_taxi)*
> Mert kitabı açar.
> İlk sayfada eski bir mürekkeple yazılmış:
> *Derya'ya, altı yaşına. Babası.*
> Son sayfada yeni ve titrek bir mürekkeple bir telefon numarası. 0368 ile başlıyor.
> Mert hiçbir Derya tanımıyor.

**[A14] KART · Durak · Dördüncü hafta, perşembe, 23:40** *(¬a_taxi)*
> Koltuk boş. Adam artık gelmiyor.
> Durakta yine o kadın var. Dört hafta önce kavşakta elini ağzına götüren kadın.
> Otobüsleri birer birer kaçırıyor.
> Kitap çekmecede.

- ◀ **Kitap çekmecede kalsın** ⇢ A14b
- **Kitabı karşıya götür** ▶ → `a_book` ⇢ A14a

**[A14a] METİN** *(a_book)*
> Mert yolun karşısına geçer. Kadın onu görünce bir adım geri çekilir.
> — Pardon. Siz... Derya mısınız?
> Kadın cevap vermez. Mert kitabı uzatır.
> — Koltuktaki amca bıraktı. "Gelirse verirsiniz," dedi.
> Kadın önce almaz. Sonra alır. Kapağını açmaz.
> 74 gelir. Bu sefer biner.

**[A14b] METİN** *(¬a_book)*
> Kitap çekmecede, faturaların altında kalır.
> Kadın 23:44 otobüsüne binmez. Kaldırımda durup otele bakıyor.

**[A15] BÖLÜM · DERYA · Dördüncü hafta, perşembe**
> ⟨d_a_told⟩ Dilekçeyi yazdı. Annesine de doğrusunu söyledi. Annesi bağırmadı.
> ⟨¬d_a_told⟩ Çantasında bankadan gelmiş ikinci ihtarname duruyor. Açmadı.
>
> ⟨a_taxi⟩ Dört perşembedir babası yanında duruyor. Aynı direk, aynı 74.
> Yirmi bir yıldır görmediği adam. Kokusu hâlâ aynı: kolonya ve mazot.
> Babası yüzüne bakıyor ama onu görmüyor.
> — Kızım, gelen 74 mü? Göremedim.
> *Kızım.* Herkese böyle diyor.
>
> ⟨a_book⟩ Otobüste kitabı açar. İlk sayfada kendi adı, babasının el yazısıyla.
> Altıncı yaş gününde lobide uyuyakalmıştı. Annesi onu kucağında eve taşımıştı. Babası gelmemişti.
> Son sayfada bir numara: 0368.
>
> ⟨¬a_taxi ∧ ¬a_book⟩ Bu perşembe koltuk boş. Yirmi bir yıldır ilk defa.
> Belki hasta. Belki öldü. Belki sadece vazgeçti.
> Otelin döner kapısı ağır ağır dönüyor. İçeride genç bir resepsiyonist.

**[A16] KART** *(üç ayrı kart; hangisinin görüneceği A15'teki duruma bağlıdır)*

**[A16-T] KART · Otobüs** *(a_taxi)*
> Otobüs yaklaşıyor. Babası numarayı görmek için gözlerini kısıyor.

- ◀ **"Evet, 74."** ⇢ A16-Tb
- **"Baba. Benim, Derya."** ▶ → `d_a_named` ⇢ A16-Ta

**[A16-N] KART · Döner kapı** *(¬a_taxi ∧ ¬a_book)*
> Yirmi bir yıldır o kapıdan girmedi.

- ◀ **Eve dön** ⇢ A16-Nb
- **İçeri gir, sor** ▶ → `d_a_asked` ⇢ A16-Na

**[A16-B] KART · Numara** *(a_book ∨ d_a_asked)*
> Gece yarısı. Telefon elinde. 0368.

- ◀ **Ara** → `d_a_called` ⇢ A16-Ba
- **Kaydet, arama** ▶ ⇢ A16-Bb

**[A16-Ta] METİN** *(d_a_named)*
> Adam kımıldamaz. Otobüsün kapısı açılır, kapanır, gider.
> — Derya?
> Eli havada kalır. Yüzünü bulmak ister, bulamaz. Sonunda elini kızının omzuna koyar.
> — Altı yaşındaydın.
> — Yirmi yedi.
> — Biliyorum. Saydım.
> Bir sonraki otobüs 00:25'te. İkisi de binmez.

**[A16-Tb] METİN** *(¬d_a_named)*
> — Evet, 74.
> Adam teşekkür eder, biner. Pencereye değil, önüne bakıyor.
> Derya otobüs köşeyi dönene kadar bekler.
> Haftaya da gelecek. Haftaya söyleyecek.
> Belki.

**[A16-Na] METİN** *(d_a_asked)*
> Masadaki genç adam başını kaldırır.
> — Pencerenin yanındaki koltukta bir amca otururdu. Perşembeleri.
> Adam bir süre ona bakar. Sonra çekmeceyi açar.
> — Sinop'a gitti. Bunu bıraktı. "Gelirse verirsiniz," dedi.
> Faturaların altından bir ayı ve bir tren çıkar.
> Derya ilk sayfayı açar. Kapatır. Yeniden açar.
> ⇢ A16-B

**[A16-Nb] METİN** *(¬d_a_asked)*
> Derya eve yürür. Bir sonraki perşembe gelmez, ondan sonraki de.
> Kitap çekmecede, faturaların altında kalır.

**[A16-Ba] METİN** *(d_a_called)*
> Üçüncü çalışta bir kadın açar.
> — Efendim?
> — Selim Kılıç'la görüşebilir miyim?
> — Abim yattı. Kim arıyor?
> Derya bir süre bir şey diyemez.
> — Kızı.
> Hattın öbür ucunda bir sandalye çekilir, bir kapı açılır. Uzaktan bir ses: "Kim?"
> Sonra çok yakından: "Derya?"

**[A16-Bb] METİN** *(¬d_a_called)*
> Numarayı telefonuna "S." diye kaydeder.
> Aramaz. Silmez de.
> Bazı geceler ekrandaki o tek harfe bakıyor. Kayıtlı olması yetiyor gibi.

**[A17] KART · MERT · Beşinci hafta, perşembe**
> **KAAN:** Abi, gelecek cuma son gün. Bölümü at, gerisini ben toparlarım.
> *Lobi_son_SON*'da hâlâ o üç satır var. Bir de kaza gecesi yazılmış yarım bir sahne: *masada başka biri.*

- ◀ **"Bu sefer de olmadı."** ⇢ A17b
- **Olduğu kadarını gönder** ▶ → `a_sent` ⇢ A17a

**[A17a] METİN** *(a_sent)*
> Mert klasörü sıkıştırır: 4,2 MB. Üç yıl bu kadar tutuyor.
> *Gönder.*
> **KAAN:** Geldi. Bakıyorum.
> Sonra uzun bir sessizlik. Gece ikide bir mesaj daha:
> **KAAN:** Kapının arkasına ne koyacağını buldun mu?
> Mert "Hayır" yazar. Silmez, gönderir.

**[A17b] METİN** *(¬a_sent)*
> Mert klasörü açar, kapatır.
> **KAAN:** Tamam abi. Bu sefer Bora'yla giriyorum. Kızma.
> Mert kızmaz. Kızmamak, dört yıldır en iyi yaptığı şey.

⇢ A kapısı kapanır. Diğer hayatlar yaşandıysa: FİNAL.

---

## B · EKRAN — Kaza oldu, oyunu yaptı
*~21 ekran · ~7 dk · Bakış açıları: Mert, Selim, Derya*

**[B0] BÖLÜM**
> B · EKRAN
> *Kaza oldu.*

**[B1] ARA SAHNE · Kaldırım, 23:41**
> Islak asfalt yanağının altında. Bir far, yan yatmış.
> ⟨k_texted⟩ Biri koşarak geliyor. Nuri Bey. Paltosu açık, ayağında terlikler.
> — Kımıldama oğlum. Kımıldama.
> ⟨¬k_texted⟩ Biri yanına diz çöküyor. Bir kadın. Mert yüzünü göremiyor, yalnızca sesini duyuyor.
> — Seni bekleyen var mı? Kimi arayayım?
> — Lale. İşe geç kaldım.
> Sonra siren.

`sfx: yağmur; siren yalnızca son satırda, uzaktan`

**[B2] METİN · Hastane, cuma**
> Sol bacak, kaval kemiği. Altı hafta alçı.
> Komodinde polis tutanağı. *Karşı taraf: Selim Kılıç, 61. Alkol: yok. Beyan: "Görmedim."*
> Perşembe amcası. Mert adını ilk defa bir tutanakta okuyor.
> ⟨p_tea⟩ Saat kaç diye sormuştu. Saat tam karşısındaydı.

**[B3] METİN · Ev**
> Annesi arar.
> — Bacağım burkuldu anne. Merdivenden düştüm.
> — Şirkete gidebiliyor musun?
> — Uzaktan çalışıyorum ya zaten.
> Telefonu kapatınca tavana bakar. Altı hafta.
> Sonra yatağın yanındaki laptopa bakar.
> Açar. *Lobi_son_SON.* Defterdeki satır: *masada başka biri.*

**[B4] KART · Kulaklık · İkinci hafta, gece 02:00**
> Kod ilk defa yüzlerce satırı buluyor. Kulaklıkta Kaan'ın gönderdiği müzik çalıyor.
> Telefon hoparlörde; annesi konuşuyor. Mert arada bir "hı hı" diyor.
> — ...pazartesi... sabah yedide yatış... sen gelme, Nermin teyzen gelir...

- ◀ **"Hı hı anne."** ⇢ B4b
- **Kulaklığı çıkar** ▶ → `b_heard` ⇢ B4a

**[B4a] METİN** *(b_heard)*
> — Anne, dur. Ne pazartesisi?
> Annesi bir süre susar.
> — Küçük bir ameliyat. İki hafta sonra.
> ⟨p_answered⟩ — Tahlil?
> ⟨p_answered⟩ — Tahlil.
> ⟨¬p_answered⟩ — Ne zamandan beri biliyorsun?
> ⟨¬p_answered⟩ — Bir süredir. Sen meşguldün.
> — Geleyim.
> — O bacakla mı? Sen işine bak.
> Ekranda imleç yanıp sönüyor.

**[B4b] METİN** *(¬b_heard)*
> — Tamam mı oğlum?
> — Tamam anne.
> Tam o anda bir hatayı çözer. Mutludur.
> Neye "tamam" dediğini iki hafta sonra Nermin teyzesinin mesajından öğrenecek:
> *Annen ameliyattan çıktı, merak etme.*

**[B5] BÖLÜM · SELİM · Birinci hafta**
> **SELİM**
> Karakolda iki saat. Polis memuru genç ve kibar.
> — Amca, şu levhayı okuyabilir misin?
> Selim levhaya bakar. Bir beyazlık, bir kırmızılık.
> Ehliyetini masaya bırakır. Kimse istemeden.
> Perşembe akşamı otogara otobüsle gelir, koltuğuna oturur.
> Saat on birde masaya başka biri geçer. Bir kız sesi:
> — Hoş geldiniz. Çay ister misiniz?

**[B6] BÖLÜM · DERYA · Birinci hafta, perşembe**
> **DERYA**
> Gündüz bankada, gece burada. Haftada dört gece, geçici olarak.
> Nuri Bey sormuştu: "Perşembe istemezsin herhalde."
> "Perşembe olur," demişti.
> ⟨k_texted⟩ Kaza gecesi her şeyi duraktan görmüştü: babasının arabasını, Nuri Bey'in terliklerle koşmasını. Ertesi gün kapıya asılmış ilanı.
> ⟨¬k_texted⟩ Kaza gecesi kaldırımda diz çökmüştü. Çocuk "Lale" demişti. Üç gün sonra nasıl olduğunu sormaya geldiğinde Nuri Bey ona bir ilan uzatmıştı.

**[B7] METİN · İlk gün**
> Nuri Bey kimliğine uzun uzun bakmıştı.
> — Kılıç.
> — Yaygın soyadı.
> — Öyle.
> Başka bir şey dememişti. Yalnızca, "Perşembeleri 214'ü kimseye verme," demişti.

**[B8] METİN · 23:00**
> Babası koltukta, kapıya bakıyor.
> Derya çayı sehpaya bırakır. Babası bardağı eliyle arayarak bulur, iki eliyle tutar.
> — 214 boş mu kızım?
> — Boş.
> — İyi.
> Derya masaya döner. Ellerini masanın altına saklar. Titriyorlar.

**[B9] BÖLÜM · MERT · Üçüncü hafta, perşembe, 22:30**
> Kaan bir şey istemişti: *Gerçek bir lobi lazım abi. Gece. Ses kaydı, fotoğraf.*
> Mert koltuk değnekleriyle otogarın dibine iner. Neden perşembe olduğunu bilmiyor. Belki biliyor.
> Döner kapı. Masada bir kız. Yaka kartında: DERYA.
> ⟨¬k_texted⟩ — Bacağın... Pardon. Hoş geldiniz.
> ⟨¬k_texted⟩ Ses. Kaldırımdaki ses.
> ⟨k_texted⟩ — Hoş geldiniz. Oda için mi?
> ⟨k_texted⟩ — Ben Mert. Burada çalışıyordum.

**[B10] METİN**
> Koltukta perşembe amcası, değneklerin sesine başını çevirir.
> ⟨p_tea⟩ — Çayı getiren çocuk. Sen misin?
> ⟨¬p_tea⟩ Adı tutanakta okumuştu. Şimdi sesini duyuyor.
> Selim zorlukla kalkar.
> — Görmedim seni. Görmedim, ama çarptım. İkisi de doğru.
> Mert ne diyeceğini bilmez.
> — Sarıda geçiyordum, der sonunda. O da doğru.
> Masanın arkasında Derya, elindeki kalemi bırakmayı unutmuş.

**[B11] METİN · 23:40**
> Selim masaya gelir, çantasından bir kitap çıkarır. Kapağında bir ayı ve bir tren var.
> — Kızım, Sinop'a gidiyorum. Bu son perşembem.
> Kitabı masaya, kızının önüne koyar.
> — Gelirse verirsiniz.
> — Kim gelirse?
> — Gelen.
> Döner kapı döner.

**[B12] KART · Yaka kartı**
> Kitap masada açık kalmış. İlk sayfada:
> *Derya'ya, altı yaşına. Babası.*
> Mert yaka kartına bakar, sonra kızın yüzüne. Kız kitaba bakıyor ama dokunmuyor.
> Pencereden durak görünüyor. Bir adam. 74'ün gelmesine dört dakika var.

- ◀ **Fotoğrafı çek, sus** ⇢ B12b
- **"Durakta. Daha gitmedi."** ▶ → `b_told` ⇢ B13

**[B12b] METİN** *(¬b_told)*
> Mert lobinin fotoğrafını çeker: boş koltuk, döner kapı, masa ve masanın arkasında kitaba bakan kız.
> Otobüs geçer. Kız başını kaldırmaz.
> Fotoğrafı Kaan'a göndermez. Telefonunda kalır.
> ⇢ B13b

**[B13] KART · DERYA · Durak, 23:42** *(b_told)*
> Derya ona bakar. "Nereden biliyorsun?" demez.
> Kitabı alır, masayı bırakıp çıkar.
> Durakta babası direğe yaslanmış, gelen otobüsün numarasını seçmeye çalışıyor.
> Yirmi bir yıl dokunmayı bekledi. Şimdi kitabı elinden bırakamıyor.

- ◀ **Yanında dur, hiçbir şey deme** ⇢ B13b
- **"Baba."** ▶ → `d_b_named` ⇢ B13a

**[B13a] METİN** *(d_b_named)*
> Adam döner. Gözleri onun yüzünü arıyor.
> — Masadaki kız... sendin.
> — Üç haftadır.
> — Görmedim.
> — Biliyorum. Ben gördüm.
> 74 gelir, kapısını açar, kapatır, gider.
> Otele dönerler. Masada değnekleri yanında Mert oturuyor. Derya 214'ün anahtarını ister.
> Mert dört yıldır kimseye vermediği anahtarı verir.

**[B13b] METİN · 03:00** *(¬d_b_named)*
> ⟨b_told⟩ Derya babasının yanında durur. 74 gelir. Adam biner. Kapı kapanmadan:
> ⟨b_told⟩ — Hayırlı nöbetler kızım.
> Gece üçte kitabın son sayfasını açar. Yeni, titrek bir mürekkep:
> *Bu perşembe bir çocuğa çarptım. Gözlerim artık seni görse de tanımaz. Gidiyorum. Gelirsen bil ki her perşembe buradaydım. Sinop, 0368...*
> Derya numarayı bir kâğıda yazar. Kâğıdı yaka kartının arkasına koyar.

**[B14] KART · MERT · Beşinci hafta**
> *Lobi*'nin ikinci bölümü neredeyse bitti: masada yeni bir resepsiyonist, koltukta yaşlı bir adam, bir çocuk kitabı.
> **KAAN:** Abi bu çok iyi. Nereden buldun bunu?
> Gerçek bir şeyi koyarsa oyun iyi olacak. Mert bunu biliyor. Bunu bilmek hoşuna gitmiyor.

- ◀ **Kitabı çıkar. Onların.** → `b_left_out` ⇢ B14a
- **Kalsın, isimleri değiştir** ▶ → `b_used` ⇢ B14b

**[B14a] METİN** *(b_left_out)*
> Mert kitabı, kızı ve adamı oyundan siler.
> Kapının arkası yine boş kalır. Ama artık neden boş olduğunu biliyor.
> **KAAN:** Olsun abi. Boş kapı da güzel.

**[B14b] METİN** *(b_used)*
> Resepsiyonistin adı Deniz olur, adamınki Sadık. Kitabın kapağında ayı yerine bir tilki.
> **KAAN:** Tamam.
> Kaan başka bir şey yazmaz. Mert bunun iyi bir işaret olduğunu bilir.

**[B15] KART · DERYA · Beşinci hafta**
> Nuri Bey bir zarf uzatır: kadrolu gece resepsiyonistliği sözleşmesi.
> — Mert dönmeyecek mi?
> — Bacağını bilmem. Ben yaşlıyım, sen titizsin. Bir de... perşembeleri masa boş kalmasın istiyorum.
> Bankada amiri iki kez uyardı: *Ekranın başında uyuyorsun.*
> ⟨d_b_named⟩ Babası artık pazar günleri Sinop'tan arıyor. Gözleri kötü, sesi iyi.

- ◀ **"Bankada kalıyorum."** ⇢ B15b
- **"Kabul."** ▶ → `d_stayed` ⇢ B15a

**[B15a] METİN** *(d_stayed)*
> Derya imzalar. Bankaya istifa dilekçesi verir. Kredi personel faizinden çıkacak, taksit büyüyecek. Hesapladı. Yine de imzaladı.
> O gece annesini arar: "Bir otelde çalışıyorum. Gece."
> Annesi uzun süre susar. Sonra sorar: "Hangi otel?"

**[B15b] METİN** *(¬d_stayed)*
> Derya zarfı geri verir.
> — Mert'in yeri.
> Nuri Bey başını sallar.
> Son gece 214'ün kapısını açıp içeri bakar: bir yatak, bir pencere, otogarın ışığı. Altı yaşındayken burada uyuyakalmıştı.
> Kapıyı kapatır.

⇢ B kapısı kapanır.

---

## C · EV — Kaza oldu, oyunu yapmadı
*~22 ekran · ~7 dk · Bakış açıları: Mert, Gülten, Selim, Derya*

**[C0] BÖLÜM**
> C · EV
> *Kaza oldu.*

**[C1] ARA SAHNE · Hastane, cumartesi**
> Sol bacak, kaval kemiği. Altı hafta alçı.
> Kaan İstanbul'dan gelmiş; onu taksiyle eve getirir. Laptop çantası kaza gecesi sırtındaydı; ekran çatlamamış.
> Mert çantayı kapının yanına koyar.
> Açmaz.

**[C2] METİN · Birinci hafta**
> Pencere. Karşı apartmanın balkonunda bir kadın her sabah çamaşır asıyor. Mert saatleri onun çamaşırlarıyla sayıyor.
> Çanta kapının yanında duruyor.
> **KAAN:** Abi yazdın mı?
> **KAAN:** Abi?
> **KAAN:** Tamam, önce iyileş.

**[C3] KART · Telefon · Birinci hafta, cuma**
> Annesi arar. Mert açar; başka yapacak işi yok.
> Bir saat konuşurlar. Yıllardır ilk defa.
> — Sesin bir tuhaf. Ne oldu?
> — Küçük bir kaza anne. Bacak. Altı hafta.
> — Geliyorum.

- ◀ **"Gelme anne, iyiyim."** ⇢ C3b
- **"Gel. Ama sabah gel."** ▶ → `c_called_her` ⇢ C3a

**[C3a] METİN** *(c_called_her)*
> — Gece kapıyı açamam, değneklerle merdiven...
> — Tamam oğlum. Sabah.
> Annesi 22:30 otobüsüne biner. Sabahı beklemeye sabrı yok.

**[C3b] METİN** *(¬c_called_her)*
> — Gelme. Gerçekten.
> — Peki.
> Bir saat sonra annesi bilet alır.

**[C4] BÖLÜM · GÜLTEN · Cumartesi, 02:10**
> **GÜLTEN**
> Altmış yaşında. Otuz yıl ilkokul öğretmenliği yaptı. Bir oğlu var.
> Gece ikide otogar başka bir şehir gibi: taksiler, çay ocakları ve bir otel tabelası, OTEL ALE.
> Oğlunu gece kaldırmayacak. Sabaha kadar bir yerde oturacak.

**[C5] METİN · Otel Lale**
> Masada genç bir kız. Gözaltları mor.
> — Bir gece. Sabaha kadar yani.
> ⟨¬c_called_her⟩ — Oğlum "gelme" dedi. Geldim.
> ⟨c_called_her⟩ — Oğlum "sabah gel" dedi. Sabahı burada bekleyeceğim.
> Kız formu uzatır. Gülten gözlüğünü takar.
> — Oğlum bu şehirde. Geçen perşembe kaza geçirmiş, işe giderken. Bir oyun şirketinde çalışıyor, gece de çalışıyorlar maşallah.
> Kız kalemi bırakır.
> — Mert mi?

**[C6] METİN**
> — Mert Aydın. Tanıyor musun?
> — Ben onun yerine bakıyorum. Geçici olarak. O burada gece resepsiyonistiydi.
> Gülten formu doldurmayı sürdürür: adres, imza, tarih. Kalemi bırakınca bir süre masaya bakar.
> — Dört yıl önce şirket kapandı dedi. Yenisini buldum dedi. İnanmak kolaydı.
> ⟨¬k_texted⟩ — O gece kaldırımda yanındaydım, der kız çok yavaş. "Lale," dedi. "İşe geç kaldım."
> ⟨¬k_texted⟩ Gülten kızın elini tutar. Bir şey söylemez.

**[C7] KART · Gece üç**
> Gülten odaya çıkmamış. Pencerenin yanındaki koltukta oturuyor, perşembe amcasının koltuğunda. Bilmiyor.
> Derya iki çay koyar, birini götürür.
> — Sen niye gece çalışıyorsun kızım? Gündüz de çalışıyorsun, belli.

- ◀ **"Para lazım."** ⇢ C7b
- **Anlat** ▶ → `d_c_opened` ⇢ C7a

**[C7a] METİN** *(d_c_opened)*
> Derya anlatır: bankayı, krediyi, "Hallettim" dediği annesini.
> Sonra, kimse sormadığı hâlde, babasını. Bu koltuğu. Perşembeleri.
> Gülten dinler. Bitince çayını iki eliyle tutar.
> — Ben üç pazartesi sonra ameliyat olacağım. Oğluma söylemedim. Sana söylüyorum, bak.
> İkisi de güler. Nedenini bilmeden.
> — Bir kere söyle kızım. Sonra ne olursa olsun.

**[C7b] METİN** *(¬d_c_opened)*
> — Para lazım.
> Gülten başını sallar, başka bir şey sormaz. Öğretmen; ne zaman sormaması gerektiğini bilir.

**[C7c] METİN · 06:00** *(her iki yoldan sonra)*
> Gülten kalkar, bardağını tezgâha bırakır.
> Bir peçeteye numarasını yazar: *Gülten Aydın, Eskişehir.*
> — Bir şey isteyeceğim kızım. Mert'e beni gördüğünü söyleme. Bildiğimi de.
> — Neden?
> — Kendi söylesin.

**[C8] BÖLÜM · MERT · Cumartesi, 07:10**
> Kapı çalar. Annesi, elinde bir poşet simitle.
> ⟨¬c_called_her⟩ — Gelme demiştim.
> ⟨c_called_her⟩ — Sabah gel demiştin. Sabah oldu.
> Annesi içeri girer. Mutfağı bulur, çaydanlığı bulur. Kapının yanındaki laptop çantasını görür, sormaz.
> Simit tabağını çantanın üstüne koyar.

**[C9] KART · İkinci hafta, akşam**
> Annesi on gündür burada. "Şirket" kelimesini bir kez bile söylemedi.
> Televizyonun sesi kısık. Annesi alçının ucundan taşan parmaklar için çorap örüyor.
> — İşe ne zaman dönersin? Seni bekliyorlar mı?

- ◀ **"Anne, şirket yok."** → `c_confessed` ⇢ C9a
- **"Bekliyorlar. Uzaktan hallederim."** ▶ ⇢ C9b

**[C9a] METİN** *(c_confessed)*
> — Dört yıl önce kapandı. Otogarın dibinde bir otelde çalışıyorum. Gece. Resepsiyon.
> Annesi örgüyü bırakmaz.
> — Biliyorum.
> — Nasıl?
> — Geldiğim gece o otelde kaldım. Senin yerine bir kız bakıyor. İyi bir kız.
> Mert gülmeye başlar. Annesi de. Şiş halıya düşer.
> — Neden bir şey demedin?
> — Sen diyesin diye.

**[C9b] METİN** *(¬c_confessed)*
> — Bekliyorlar. Uzaktan hallederim.
> — Hı.
> Annesi bir sıra daha örer.
> Mert annesinin bildiğini hiçbir zaman öğrenmeyecek. Annesi de bunu böyle bırakacak.

**[C10] METİN · Üçüncü hafta, perşembe**
> Annesi bavulunu kapatıyor. Cuma sabahı Eskişehir'de ön tetkik var.
> — Pazartesi küçük bir ameliyat olacağım.
> ⟨p_answered⟩ — Tahlil?
> ⟨p_answered⟩ — Tahlil.
> ⟨¬p_answered⟩ — Ne ameliyatı?
> ⟨¬p_answered⟩ — Bir şey alacaklar. Küçük.
> — Söyleyecektim, söyleyemedim. Senden öğrenmişim demek.

**[C11] KART · Otogar, 23:30**
> Son otobüs 23:59'da. Mert alçılı bacağıyla annesini peronlara kadar getirdi.
> Annesinin bileti cebinde. Mert'in cebinde bir şey yok.

- ◀ **Gişeye git, bir bilet al** → `c_went` ⇢ C11a
- **"Ameliyattan sonra gelirim."** ▶ ⇢ C11b

**[C11a] METİN** *(c_went)*
> Mert bacağını koridora uzatır. Muavin üç kez üstünden atlar.
> Otobüs kavşaktan dönerken pencerede bir an OTEL ALE görünür.
> Eskişehir'e girerken annesi başını onun omzuna koyar, uyuyor numarası yapar. Mert de yapar.
> Laptop evde kaldı, kapının yanında.

**[C11b] METİN** *(¬c_went)*
> Annesi camdan el sallar, Mert de. Otobüs gidene kadar ikisi de elini indirmez.
> Dönerken otelin önünden geçer. Durakta kimse yok.
> ⟨¬d_c_named⟩ Masada bir kız oturuyor. Pencerenin yanındaki koltuk boş.
> ⟨d_c_named⟩ Masada bir kız, karşısında perşembe amcası. İkisi de gülüyor.
> İçeri girmez.
> Pazartesi öğlen Nermin teyzesinden mesaj gelir: *Çıktı. İyi.*

**[C12] BÖLÜM · SELİM · Üçüncü hafta, perşembe, 19:00**
> **SELİM**
> Telefonda kız kardeşi Hatice'nin sesi:
> — Ehliyeti verdin, arabayı sattın. Daha ne bekliyorsun abi? Gel artık.
> — Bir perşembe daha.
> — Üç perşembedir "bir perşembe daha" diyorsun.
> — Bu son.
> Kitabı çantasına koyar. Son sayfaya dün gece bir şeyler yazdı. Satırlar birbirine binmiş olabilir. Göremiyor.

**[C13] KART · DERYA · Üçüncü hafta, perşembe, 23:40**
> Babası masaya gelir. Çantasından bir kitap çıkarır; kapağında bir ayı ve bir tren.
> — Kızım, Sinop'a gidiyorum. Gelirse verirsiniz.
> — Kim gelirse?
> — Gelen.
> ⟨d_c_opened⟩ Kulağında Gülten Hanım'ın sesi: *Bir kere söyle. Sonra ne olursa olsun.*
> Babası döner kapıya yürüyor.

- ◀ **"Veririm."** ⇢ C13b
- **"Baba. Gelen benim."** ▶ → `d_c_named` ⇢ C13a

**[C13a] METİN** *(d_c_named)*
> Döner kapı yarıda durur. Adam geri döner.
> — Ne dedin?
> — Gelen benim. Derya.
> Adam masaya tutunur. Uzun süre bir şey demez. Sonra:
> — Üç perşembedir çay verdin.
> — Açık. Sen öyle içerdin.
> — Ben koyu içerim kızım. Açık içen sendin.
> Derya güler. Yirmi bir yıllık yanlış bir hatıra. Düzeltilebilecek bir şey.
> Anahtar dolabına bakar. Soruyu bu sefer o sorar:
> — 214 boş mu?
> Adam güler.
> — Boş.

**[C13b] METİN** *(¬d_c_named)*
> — Veririm.
> Adam başını sallar, gider, 74'e biner.
> Gece üçte Derya kitabın son sayfasını açar:
> *Bu perşembe bir çocuğa çarptım. Gözlerim artık seni görse de tanımaz. Gidiyorum. Gelirsen bil ki her perşembe buradaydım. Sinop, 0368...*
> Satırlar birbirine binmiş. Derya hepsini okur.

**[C14] KART · DERYA · Beşinci hafta**
> Nuri Bey bir zarf uzatır: kadrolu gece resepsiyonistliği sözleşmesi.
> — Perşembeleri 214'ü kimseye verme. Sen de. Nedenini biliyorsun.
> Derya ona bakar. Nuri Bey ilk günden beri biliyormuş.
> ⟨d_c_opened⟩ Gülten Hanım'la konuştuğu gecenin ertesi günü Derya annesine her şeyi anlattı. Annesi önce ağladı, sonra kızdı, sonra çay koydu.
> ⟨d_c_named⟩ Pazar günleri Sinop'tan bir telefon geliyor.

- ◀ **"Bankada kalıyorum."** ⇢ C14b
- **"Kabul."** ▶ → `d_stayed` ⇢ C14a

**[C14a] METİN** *(d_stayed)*
> Derya imzalar. Masanın camının altına iki kâğıt koyar.
> Birinde Sinop'un kodu: 0368. Ötekinde, sabah altıda bırakılmış bir peçete: *Gülten Aydın, Eskişehir.*

**[C14b] METİN** *(¬d_stayed)*
> Derya zarfı geri verir.
> — Mert dönsün. Annesi... iyi bir kadın.
> Nuri Bey bir şey demez. Zarfı çekmeceye koyar. Çekmeceyi kilitlemez.

⇢ C kapısı kapanır.

---

## FİNAL — Son Perşembe
*6 ekran · ~2 dk · Üç kapı da yaşandıktan sonra açılır.*

**[F0] BÖLÜM**
> SON PERŞEMBE
> *Altıncı hafta · 23:40*
> Fon başvurusunun bitmesine yirmi dört saat var.

**[F1] METİN · A · FREN**
> Mert masada.
> ⟨a_taxi ∧ d_a_named⟩ Durakta iki kişi var. Aralarında boşluk yok. 74 geçiyor, ikisi de binmiyor.
> ⟨a_taxi ∧ ¬d_a_named⟩ Durakta iki kişi var. Aralarında bir kişilik boşluk. Bu perşembe de öyle.
> ⟨¬a_taxi ∧ d_a_called⟩ Durak boş. Mert bilmiyor ama Sinop'ta bir telefon bu saatte hâlâ meşgul.
> ⟨¬a_taxi ∧ (a_book ∨ d_a_asked) ∧ ¬d_a_called⟩ Durak boş. Çekmecede artık kitap yok.
> ⟨¬a_taxi ∧ ¬a_book ∧ ¬d_a_asked⟩ Durak boş. Çekmecede, faturaların altında bir ayı ve bir tren.
> ⟨a_sent⟩ Ekranda bir e-posta: *Başvurunuz alınmıştır.* ⟨¬a_sent⟩ Laptop kapalı.
> ⟨a_went⟩ Annesinden mesaj: *Dikişler alındı.* Mert hemen cevap yazar.

**[F2] METİN · B · EKRAN**
> Alçı dün çıktı. Bacağı ince ve bembeyaz.
> *Lobi*'nin ikinci bölümü yükleniyor: %87.
> ⟨b_used⟩ Oyunda Deniz adında bir resepsiyonist, bir tilki kitabını çekmeceye koyuyor.
> ⟨b_left_out⟩ Oyunda kapı hâlâ boş. Ama artık bir anahtar deliği var.
> ⟨d_stayed⟩ Öğleden sonra Nuri Bey aradı: *Oğlum, yerine birini aldım. Kızma.*
> ⟨¬d_stayed⟩ Öğleden sonra Nuri Bey aradı: *Pazartesi başlıyorsun.*
> ⟨b_heard⟩ Telefonu masada, ekranı yukarı bakıyor.
> ⟨¬b_heard⟩ Annesinden mesaj: *Sen yorulma oğlum.* Mert ameliyatın hangi gün olduğunu hâlâ tam bilmiyor.

**[F3] METİN · C · EV**
> ⟨c_went⟩ Eskişehir. Annesinin mutfağı.
> ⟨¬c_went⟩ Mert'in penceresi. Yarın Eskişehir'e gidecek.
> Laptop çantası kapının yanında. Hâlâ.
> **KAAN:** Bora'yla gönderdik. Senin üç satırını da koydum. Kızma.
> ⟨c_confessed⟩ Annesi sabah sordu: "Otele dönecek misin?" Mert "Bilmiyorum," dedi. İlk defa doğru söylüyordu.
> ⟨¬c_confessed⟩ Annesi sabah sordu: "Şirket ne diyor?" "Bekliyorlar." Annesi "Hı," dedi.
> ⟨d_stayed⟩ Nuri Bey'den mesaj: *Yerine o kızı aldım.* Mert'in annesi yalnızca "İyi kız," der.
> ⟨¬d_stayed⟩ Nuri Bey'den mesaj: *Masa seni bekliyor.*
> Annesi çay koyar. Açık.

**[F4] METİN · Otel Lale, 23:40**
> **Ekran:** Masada Derya. ⟨B:d_stayed⟩ Kadrolu. ⟨¬B:d_stayed⟩ Son perşembesi.
> ⟨B:d_b_named⟩ Telefonu titrer: *Uyudun mu kızım?* Sinop'tan.
> **Ev:** Masada Derya. ⟨C:d_stayed⟩ Camın altında iki kâğıt. ⟨¬C:d_stayed⟩ Son perşembesi.
> ⟨C:d_c_named⟩ 214'ün ışığı yanıyor. Sinop'tan bir misafir var, bir geceliğine.
> Tabelada ikinci L hâlâ yanmıyor. Kimse tamir ettirmedi. Artık kimse fark etmiyor bile.

**[F5] SON**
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
| Prolog | 11–12 | 2 | ~4 dk |
| Kırılma | 6–7 | 1 | ~2,5 dk |
| A · Fren | 21–23 | 5–6 | ~7 dk |
| B · Ekran | 20–22 | 4–5 | ~7 dk |
| C · Ev | 22–23 | 6 | ~7 dk |
| Final | 6 | 0 | ~2 dk |
| **Toplam** | **~88** | **~19** | **~30 dk** |
