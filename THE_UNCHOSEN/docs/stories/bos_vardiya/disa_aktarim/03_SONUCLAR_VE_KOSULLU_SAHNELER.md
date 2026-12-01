# BOŞ VARDİYA — Seçimlerin sonuçları ve koşullu sahneler
*Revizyon 02.2*

Bu dosyanın üç bölümü var:
1. **Bayrak dizini:** `06_SCENES.md`'den otomatik çıkarıldı. Her bayrağın hangi seçenekle yazıldığını, hangi ekranları açtığını ve hangi satırları değiştirdiğini gösterir. Satırlar değiştirilmeden alındı.
2. **Choice Matrix:** `05_CHOICE_MATRIX.md`, olduğu gibi. Her kartın doğrudan, gecikmeli ve hayatlar arası sonuçları.
3. **Causal Map:** `04_CAUSAL_MAP.md`, olduğu gibi. Kişiler arası ve dünyalar arası neden-sonuç zincirleri.

**Bayrak adları:**
- `p_` Prolog, `k_` Kırılma, `a_` Fren, `b_` Ekran, `c_` Ev.
- `d_…` bayrakları Derya'nın kararlarıdır: `d_a_…` Fren'de, `d_b_…` Ekran'da, `d_c_…` Ev'de.
- `d_stayed` hem B'de (B18) hem C'de (C16) yazılır. Final bu ikisini ayrı okur: belgede `B:d_stayed` / `C:d_stayed`, oyun verisinde `d_b_stayed` / `d_c_stayed`.
- Bayraklar varsayılan olarak kapalıdır. Bir kez açılan bayrak kapanmaz.
- Yalnızca oyun verisinde olan üç bayrak: `a_done`, `b_done`, `c_done`. Bir kapı yaşanınca açılır (A20a/A20b, B18a/B18b, C16a/C16b). Kapı seçimi bunlara bakar; hikâye metni okumaz.

## 1. Bayrak dizini

### `p_answered`

**Yazan seçenek:**
- **P3** (ANNEM): **Aç** ▶ → `p_answered` ⇢ P3a

**Koşuluna bağlı ekranlar:**
- **P3a** *(p_answered)*
- **P3b** *(¬p_answered)*

**Koşuluna bağlı satırlar:**
- **A12:** ⟨p_answered⟩ *Kadın şeyleri işte.* Önemli değil demişti.
- **A12:** ⟨¬p_answered⟩ Ekranda on bir cevapsız arama. Hepsi ANNEM.
- **B6a:** ⟨p_answered⟩ — Tahlil?
- **B6a:** ⟨p_answered⟩ — Tahlil.
- **B6a:** ⟨¬p_answered⟩ — Ne zamandan beri biliyorsun?
- **B6a:** ⟨¬p_answered⟩ — Bir süredir. Sen meşguldün.
- **C12:** ⟨¬d_c_opened ∧ p_answered⟩ — Tahlil? — Tahlil.
- **C12:** ⟨¬d_c_opened ∧ ¬p_answered⟩ — Ne ameliyatı? — Bir şey alacaklar. Küçük.

### `p_tea`

**Yazan seçenek:**
- **P7** (Saat): ◀ **Bir çay götür** → `p_tea` ⇢ P7a

**Koşuluna bağlı ekranlar:**
- **P7a** *(p_tea)*

**Koşuluna bağlı satırlar:**
- **A2:** ⟨p_tea⟩ Mert bir hafta önceki çayı hatırlar: bardağı bulmak için sehpanın üstünde gezinen el.
- **A2:** ⟨¬p_tea⟩ Adam arabanın kapısını bulmak için elini iki kez uzatır.
- **A2:** - ▶ ⟨¬p_tea⟩ **"Arabayı bırakın. Taksi çağırayım."** / ⟨p_tea⟩ **"Gözleriniz görmüyor, değil mi? Taksi çağırayım."** → `a_taxi` ⇢ A3a
- **A2:** - ▶ ⟨¬p_tea⟩ **"Arabayı bırakın. Taksi çağırayım."** / ⟨p_tea⟩ **"Gözleriniz görmüyor, değil mi? Taksi çağırayım."** → `a_taxi` ⇢ A3a
- **B2:** ⟨p_tea⟩ Saat kaç diye sormuştu. Saat tam karşısındaydı.
- **B11:** ⟨p_tea⟩ — Çayı getiren çocuk. Sen misin?
- **B11:** ⟨¬p_tea⟩ Adı tutanakta okumuştu. Şimdi sesini duyuyor.

### `k_texted`

**Yazan seçenek:**
- **K3** (Geç kaldın): **Nuri Bey'e yaz** ▶ → `k_texted` ⇢ K3a

**Koşuluna bağlı ekranlar:**
- **K3a** *(k_texted)*

**Koşuluna bağlı satırlar:**
- **A4:** ⟨k_texted⟩ — Yavaş gel dedim ben sana.
- **A4:** ⟨¬k_texted⟩ — Geç kalacaksan haber ver. Merak ediyorum.
- **B1:** ⟨k_texted⟩ Biri koşarak geliyor. Nuri Bey; paltosu açık, ayağında terlikler.
- **B1:** ⟨k_texted⟩ — Kımıldama oğlum. Kımıldama.
- **B1:** ⟨¬k_texted⟩ Yanında asfaltta küçük, aynı boyda kâğıtlar. Biri onları toplamadan önce diz çöküyor; bir kadın.
- **B1:** ⟨¬k_texted⟩ — Seni bekleyen var mı? Kimi arayayım?
- **B1:** ⟨¬k_texted⟩ — Lale. İşe geç kaldım.
- **B8:** ⟨k_texted⟩ Kaza gecesi yolun ortasında donup kalmıştı. Cumartesi aynı kaldırıma döndü. Otelin kapısında el yazısıyla bir ilan: *GECE RESEPSİYONİSTİ ARANIYOR. ACİL.*
- **B8:** ⟨¬k_texted⟩ Kaza gecesi kaldırımda diz çökmüş, dekontları asfalttan tek tek toplamıştı. Pazar günü çocuğu sormaya girdi. Masada üç gecedir uyumamış bir adam; tezgâhta el yazısıyla bir ilan.
- **B10:** ⟨¬k_texted⟩ — Bacağın... Pardon. Hoş geldiniz. Kaldırımdaki ses.
- **B10:** ⟨k_texted⟩ — Ben Mert. Burada çalışıyordum.
- **C3c:** İşi bir ilanla buldu: ⟨k_texted⟩ kazadan iki gün sonra, otelin kapısında. ⟨¬k_texted⟩ kaza gecesi yanına diz çöktüğü yaralıyı sormaya girdiği gün, tezgâhta.
- **C3c:** İşi bir ilanla buldu: ⟨k_texted⟩ kazadan iki gün sonra, otelin kapısında. ⟨¬k_texted⟩ kaza gecesi yanına diz çöktüğü yaralıyı sormaya girdiği gün, tezgâhta.
- **C6:** ⟨¬k_texted⟩ — O gece kaldırımda yanındaydım, der kız. "Lale," dedi. "İşe geç kaldım."
- **C6:** ⟨¬k_texted⟩ Gülten kızın elini tutar. Bir şey söylemez.

### `a_book`

**Yazan seçenek:**
- **A17** (Durak · Dördüncü hafta, perşembe, 23:40): **Kitabı karşıya götür** ▶ → `a_book` ⇢ A17a

**Koşuluna bağlı ekranlar:**
- **A17a** *(a_book)*
- **A17b** *(¬a_book)*
- **A19-N** *(¬a_taxi ∧ ¬a_book)*
- **A19-B** *(a_book ∨ d_a_asked)*

**Koşuluna bağlı satırlar:**
- **A18:** ⟨a_book⟩ Otobüste kitabı açar. Kendi adı, babasının el yazısı.
- **A18:** ⟨¬a_taxi ∧ ¬a_book⟩ Bu perşembe koltuk boş. Yirmi bir yıldır ilk defa.
- **F1:** ⟨¬a_taxi ∧ (a_book ∨ d_a_asked)⟩ Durak boş. Çekmecede artık kitap yok.
- **F1:** ⟨¬a_taxi ∧ ¬a_book ∧ ¬d_a_asked⟩ Çekmecede, faturaların altında bir ayı ve bir tren.

### `a_sent`

**Yazan seçenek:**
- **A20** (MERT · Beşinci hafta, perşembe): **Olduğu kadarını gönder** ▶ → `a_sent` ⇢ A20a

**Koşuluna bağlı ekranlar:**
- **A20a** *(a_sent)*
- **A20b** *(¬a_sent)*

**Koşuluna bağlı satırlar:**
- **F1:** ⟨a_sent⟩ Ekranda: *Başvurunuz alınmıştır.*

### `a_taxi`

**Yazan seçenek:**
- **A2** (Anahtar): ▶ ⟨¬p_tea⟩ **"Arabayı bırakın. Taksi çağırayım."** / ⟨p_tea⟩ **"Gözleriniz görmüyor, değil mi? Taksi çağırayım."** → `a_taxi` ⇢ A3a

**Koşuluna bağlı ekranlar:**
- **A3a** *(a_taxi)*
- **A3b** *(¬a_taxi)*
- **A16** *(¬a_taxi)*
- **A17** *(¬a_taxi)*
- **A19-T** *(a_taxi)*
- **A19-N** *(¬a_taxi ∧ ¬a_book)*

**Koşuluna bağlı satırlar:**
- **A5:** ⟨a_taxi⟩ Otobüs 19:40'ta otogara girer. Otuz yıl otobüs kullandı; ilk defa yolcu. Kucağındaki kitabın ilk cümlesini içinden söyler: *Gece treni her istasyonda bir dakika durur.*
- **A5:** ⟨¬a_taxi⟩ Arabayı otelin arkasına geri geri park ederken bir şey çarpar: önce metal, sonra cam. Bir direk. Sol elinden kan sızar. Mendili bastırır. Kimse görmedi.
- **A6:** ⟨a_taxi⟩ Adam kalkar. Döner kapıdan çıkınca bu sefer arabaya değil, karşıya, durağa yürür.
- **A6:** ⟨a_taxi⟩ Durakta bir kadın var. Adam yanında durur. Aralarında bir kişilik boşluk. 74 gelir. Adam biner. Kadın binmez.
- **A6:** ⟨¬a_taxi⟩ Adam kalkarken sol elini cebinden çıkarmaz.
- **A6:** ⟨¬a_taxi⟩ — Elinize ne oldu?
- **A6:** ⟨¬a_taxi⟩ — Kapıya sıkıştı.
- **A6:** ⟨¬a_taxi⟩ Pencereden bakınca arabanın arka lambasının kırık olduğu görünüyor.
- **A15:** ⟨¬a_taxi⟩ Adam bu gece paltosunu hiç çıkarmamış. Sol elinde sargı.
- **A15:** ⟨¬a_taxi⟩ Masaya gelir, kitabı bırakır: kapağında bir ayı ve bir tren.
- **A15:** ⟨¬a_taxi⟩ — Sinop'a gidiyorum. Gözler artık... Okuyamıyorum bile. Ezberledim ama.
- **A15:** ⟨¬a_taxi⟩ — Gelirse verirsiniz.
- **A15:** ⟨¬a_taxi⟩ — Kim gelirse?
- **A15:** ⟨¬a_taxi⟩ — Gelen.
- **A15:** ⟨a_taxi⟩ Adam bu gece de otobüsle gelir. *214 boş mu? Boş. İyi.*
- **A15:** ⟨a_taxi⟩ 23:40'ta durağa yürür. Kadın orada. Aynı direk, aralarında bir kişilik boşluk.
- **A15:** ⟨a_taxi⟩ Mert pencereden bakar. Neden gözünü alamadığını bilmez.
- **A18:** ⟨a_taxi⟩ Dört perşembedir babası yanında duruyor. Kokusu hâlâ aynı: kolonya ve mazot. Yüzüne bakıyor ama onu görmüyor.
- **A18:** ⟨¬a_taxi ∧ ¬a_book⟩ Bu perşembe koltuk boş. Yirmi bir yıldır ilk defa.
- **F1:** ⟨a_taxi ∧ d_a_named⟩ Durakta iki kişi var. Aralarında boşluk yok. 74 geçiyor; ikisi de binmiyor.
- **F1:** ⟨a_taxi ∧ ¬d_a_named⟩ Durakta iki kişi var, aralarında bir kişilik boşluk.
- **F1:** ⟨¬a_taxi ∧ (a_book ∨ d_a_asked)⟩ Durak boş. Çekmecede artık kitap yok.
- **F1:** ⟨¬a_taxi ∧ ¬a_book ∧ ¬d_a_asked⟩ Çekmecede, faturaların altında bir ayı ve bir tren.

### `a_truth`

**Yazan seçenek:**
- **A14** (Narkoz): **"Üç saat ötedeydim. Bir otelin masasında. Telefon yüzüstüydü."** ▶ → `a_truth` ⇢ A14a

**Koşuluna bağlı ekranlar:**
- **A14a** *(a_truth)*
- **A14b** *(¬a_truth)*

**Koşuluna bağlı satırlar:**
- **F1:** ⟨a_truth⟩ Dün annesi telefonda, konuyla ilgisiz, otobüsün kaç saat sürdüğünü sordu. "Üç saat," dedi Mert.

### `a_went`

**Yazan seçenek:**
- **A13** (Pazartesi): ◀ **Nuri Bey'den izin iste** → `a_went` ⇢ A13a

**Koşuluna bağlı ekranlar:**
- **A13a** *(a_went)*
- **A13b** *(¬a_went)*
- **A14** *(a_went)*

### `b_heard`

**Yazan seçenek:**
- **B6** (Kulaklık · İkinci hafta, gece 02:00): **Kulaklığı çıkar** ▶ → `b_heard` ⇢ B6a

**Koşuluna bağlı ekranlar:**
- **B6a** *(b_heard)*
- **B6b** *(¬b_heard)*

**Koşuluna bağlı satırlar:**
- **F2:** ⟨¬b_heard⟩ Eskişehir'de bir çekmecede, üstünde "Nuri Bey, Otel Lale" yazan bir kâğıt duruyor.

### `b_left_out`

**Yazan seçenek:**
- **B17** (Lobi · Beşinci hafta): ◀ **Kitabı çıkar. Onların.** → `b_left_out` ⇢ B17a

**Koşuluna bağlı ekranlar:**
- **B17a** *(b_left_out)*

**Koşuluna bağlı satırlar:**
- **F2:** ⟨b_left_out⟩ Oyunda kapı hâlâ boş, ama artık bir anahtar deliği var.

### `b_shared`

**Yazan seçenek:**
- **B16** (Borç): ◀ **"Tamam."** → `b_shared` ⇢ B16a

**Koşuluna bağlı ekranlar:**
- **B16a** *(b_shared)*
- **B16b** *(¬b_shared)*

**Koşuluna bağlı satırlar:**
- **F2:** ⟨b_shared⟩ Kart ekstresi masada, yarıya inmiş. Yanında Kaan'ın adı.

### `b_told`

**Yazan seçenek:**
- **B13** (Yaka kartı): **"Durakta. Daha gitmedi."** ▶ → `b_told` ⇢ B14

**Koşuluna bağlı ekranlar:**
- **B13b** *(¬b_told)*
- **B14** *(b_told)*

**Koşuluna bağlı satırlar:**
- **B14b:** ⟨b_told⟩ Derya babasının yanında durur. 74 gelir. Kapı kapanmadan: "Hayırlı nöbetler kızım."

### `b_used`

**Yazan seçenek:**
- **B17** (Lobi · Beşinci hafta): **Kalsın, isimleri değiştir** ▶ → `b_used` ⇢ B17b

**Koşuluna bağlı ekranlar:**
- **B17b** *(b_used)*

**Koşuluna bağlı satırlar:**
- **F2:** ⟨b_used⟩ Oyunda Deniz adında bir resepsiyonist, bir tilki kitabını çekmeceye koyuyor.

### `c_confessed`

**Yazan seçenek:**
- **C11** (Örgü · Ertesi akşam): ◀ **"Anne, şirket yok."** → `c_confessed` ⇢ C11a

**Koşuluna bağlı ekranlar:**
- **C11a** *(c_confessed)*
- **C11a2** *(c_confessed)*
- **C11b** *(¬c_confessed)*

**Koşuluna bağlı satırlar:**
- **F3:** ⟨c_confessed⟩ Annesi sordu: "Otele dönecek misin?" "Bilmiyorum." İlk defa doğruydu.
- **F3:** ⟨¬c_confessed⟩ Annesi sordu: "Şirket ne diyor?" "Bekliyorlar." "Hı."

### `c_half`

**Yazan seçenek:**
- **C3** (Telefon · Birinci hafta, cuma): **"Otogarın orada."** ▶ → `c_half` ⇢ C3a

**Koşuluna bağlı ekranlar:**
- **C3a** *(c_half)*
- **C3b** *(¬c_half)*

**Koşuluna bağlı satırlar:**
- **C4:** ⟨c_half⟩ "Otogarın orada," dedi. Yalan değildi. Hepsi de değildi.
- **C4:** ⟨¬c_half⟩ "Evin önünde," dedi.

### `c_showed`

**Yazan seçenek:**
- **C10** (Çanta): ◀ **Çantayı aç, göster** → `c_showed` ⇢ C10a

**Koşuluna bağlı ekranlar:**
- **C10a** *(c_showed)*
- **C10b** *(¬c_showed)*

**Koşuluna bağlı satırlar:**
- **C10c:** ⟨c_showed⟩ Salonda laptop hâlâ açık; ekranda açılmayan kapı.
- **C11:** ⟨c_showed⟩ — O masada dört yıl mı oturdun?
- **C11:** ⟨¬c_showed⟩ — İşe ne zaman dönersin? Şirket bekliyor mu?
- **C11:** - ▶ ⟨c_showed⟩ **"Bir süre, anne."** / ⟨¬c_showed⟩ **"Bekliyorlar."** ⇢ C11b
- **C11:** - ▶ ⟨c_showed⟩ **"Bir süre, anne."** / ⟨¬c_showed⟩ **"Bekliyorlar."** ⇢ C11b

### `c_went`

**Yazan seçenek:**
- **C13** (Otogar, 23:30): ◀ **Gişeye git, bir bilet al** → `c_went` ⇢ C13a

**Koşuluna bağlı ekranlar:**
- **C13a** *(c_went)*
- **C13b** *(¬c_went)*

**Koşuluna bağlı satırlar:**
- **F3:** ⟨c_went⟩ Eskişehir. Annesinin mutfağı. ⟨¬c_went⟩ Mert'in penceresi; yarın Eskişehir.
- **F3:** ⟨c_went⟩ Eskişehir. Annesinin mutfağı. ⟨¬c_went⟩ Mert'in penceresi; yarın Eskişehir.

### `d_a_asked`

**Yazan seçenek:**
- **A19-N** (Döner kapı): **İçeri gir, sor** ▶ → `d_a_asked` ⇢ A19-Na

**Koşuluna bağlı ekranlar:**
- **A19-B** *(a_book ∨ d_a_asked)*
- **A19-Na** *(d_a_asked)*
- **A19-Nb** *(¬d_a_asked)*

**Koşuluna bağlı satırlar:**
- **F1:** ⟨¬a_taxi ∧ (a_book ∨ d_a_asked)⟩ Durak boş. Çekmecede artık kitap yok.
- **F1:** ⟨¬a_taxi ∧ ¬a_book ∧ ¬d_a_asked⟩ Çekmecede, faturaların altında bir ayı ve bir tren.

### `d_a_called`

**Yazan seçenek:**
- **A19-B** (Numara): ◀ **Ara** → `d_a_called` ⇢ A19-Ba

**Koşuluna bağlı ekranlar:**
- **A19-Ba** *(d_a_called)*
- **A19-Bb** *(¬d_a_called)*

**Koşuluna bağlı satırlar:**
- **F4:** ⟨d_a_named ∨ d_a_called⟩ Telefon titrer: *Uyudun mu kızım?*

### `d_a_helped`

**Yazan seçenek:**
- **A11** (Senaryo): ◀ ⟨d_a_told⟩ **"Yapılandırma hakkınız var. Ben de bugün dilekçe verdim."** / ⟨¬d_a_told⟩ **"Size bir şey söyleyeyim: yapılandırma diye bir şey var."** → `d_a_helped` ⇢ A11a

**Koşuluna bağlı ekranlar:**
- **A11a** *(d_a_helped)*
- **A11b** *(¬d_a_helped)*

**Koşuluna bağlı satırlar:**
- **A13:** ⟨d_a_helped⟩ Geçen çarşamba şubeye gitti; cuma onay geldi. Bu ay ödeme yok, maaşın tamamı elinde. Bilet parası var.
- **A13:** ⟨¬d_a_helped⟩ Kart bloke. Bilet için Nuri Bey'den avans istemesi gerekecek. Avans istemek, izin istemekten zor.
- **A13a:** Nuri Bey "Git," der. ⟨¬d_a_helped⟩ Avansı da sormadan uzatır.
- **A16:** ⟨d_a_helped⟩ Geçen hafta bankadan arayan kadın da "Derya" demişti. Yaygın bir ad.
- **A16:** ⟨¬d_a_helped⟩ Mert hiçbir Derya tanımıyor.
- **A17a:** ⟨d_a_helped⟩ Kadın bir an duraksar. Ses tanıdık. *Lale Turizm,* diye geçer aklından; sonra geçer.

### `d_a_named`

**Yazan seçenek:**
- **A19-T** (Otobüs): **"Baba. Benim, Derya."** ▶ → `d_a_named` ⇢ A19-Ta

**Koşuluna bağlı ekranlar:**
- **A19-Ta** *(d_a_named)*
- **A19-Tb** *(¬d_a_named)*

**Koşuluna bağlı satırlar:**
- **F1:** ⟨a_taxi ∧ d_a_named⟩ Durakta iki kişi var. Aralarında boşluk yok. 74 geçiyor; ikisi de binmiyor.
- **F1:** ⟨a_taxi ∧ ¬d_a_named⟩ Durakta iki kişi var, aralarında bir kişilik boşluk.
- **F4:** ⟨d_a_named ∨ d_a_called⟩ Telefon titrer: *Uyudun mu kızım?*

### `d_a_told`

**Yazan seçenek:**
- **A9** (Kendi dosyası): **Banu Hanım'a git** ▶ → `d_a_told` ⇢ A9a

**Koşuluna bağlı ekranlar:**
- **A9a** *(d_a_told)*
- **A9b** *(¬d_a_told)*

**Koşuluna bağlı satırlar:**
- **A11:** - ◀ ⟨d_a_told⟩ **"Yapılandırma hakkınız var. Ben de bugün dilekçe verdim."** / ⟨¬d_a_told⟩ **"Size bir şey söyleyeyim: yapılandırma diye bir şey var."** → `d_a_helped` ⇢ A11a
- **A11:** - ◀ ⟨d_a_told⟩ **"Yapılandırma hakkınız var. Ben de bugün dilekçe verdim."** / ⟨¬d_a_told⟩ **"Size bir şey söyleyeyim: yapılandırma diye bir şey var."** → `d_a_helped` ⇢ A11a
- **A18:** ⟨d_a_told⟩ Yapılandırma onaylandı. Annesine doğrusunu söyledi. Annesi bağırmadı, yalnızca "Dekontları buldun demek," dedi. Çeviri yirminci sayfada.
- **A18:** ⟨¬d_a_told⟩ Çantasında ikinci ihtarname var. Çeviri on ikinci sayfada; artık geceleri uyuyamıyor.
- **F4:** **Fren:** ⟨d_a_told⟩ Evde, çevirinin otuzuncu sayfası. ⟨¬d_a_told⟩ Evde, on altıncı sayfa. Gözleri kapanıyor.
- **F4:** **Fren:** ⟨d_a_told⟩ Evde, çevirinin otuzuncu sayfası. ⟨¬d_a_told⟩ Evde, on altıncı sayfa. Gözleri kapanıyor.

### `d_b_named`

**Yazan seçenek:**
- **B14** (DERYA · Durak, 23:42): **"Baba."** ▶ → `d_b_named` ⇢ B14a

**Koşuluna bağlı ekranlar:**
- **B14a** *(d_b_named)*
- **B14b** *(¬d_b_named)*

**Koşuluna bağlı satırlar:**
- **B18:** ⟨d_b_named⟩ Pazar günleri Sinop'tan bir telefon geliyor.

### `d_c_named`

**Yazan seçenek:**
- **C15** (DERYA · Üçüncü hafta, perşembe, 23:40): **"Baba. Gelen benim."** ▶ → `d_c_named` ⇢ C15a

**Koşuluna bağlı ekranlar:**
- **C15a** *(d_c_named)*
- **C15a2** *(d_c_named)*
- **C15b** *(¬d_c_named)*

**Koşuluna bağlı satırlar:**
- **C13b:** ⟨¬d_c_named⟩ Masada bir kız oturuyor. Pencerenin yanındaki koltuk boş.
- **C13b:** ⟨d_c_named⟩ Masada bir kız, karşısında perşembe amcası. İkisi de gülüyor.

### `d_c_opened`

**Yazan seçenek:**
- **C7** (Gece üç): **Anlat** ▶ → `d_c_opened` ⇢ C7a

**Koşuluna bağlı ekranlar:**
- **C7a** *(d_c_opened)*
- **C7b** *(¬d_c_opened)*

**Koşuluna bağlı satırlar:**
- **C8:** ⟨d_c_opened⟩ Çay demlenirken arkası dönük söyler:
- **C8:** ⟨d_c_opened⟩ — Üç pazartesi sonra küçük bir ameliyat olacağım. Bunu söylemeye geldim. Bir de seni görmeye.
- **C12:** ⟨d_c_opened⟩ Ameliyatı ilk sabah söylemişti. Bugün yalnızca saatini söyler: pazartesi, yedi.
- **C12:** ⟨¬d_c_opened⟩ — Pazartesi küçük bir ameliyat olacağım.
- **C12:** ⟨¬d_c_opened ∧ p_answered⟩ — Tahlil? — Tahlil.
- **C12:** ⟨¬d_c_opened ∧ ¬p_answered⟩ — Ne ameliyatı? — Bir şey alacaklar. Küçük.
- **C12:** ⟨¬d_c_opened⟩ — Söyleyecektim, söyleyemedim. Senden öğrenmişim demek.
- **C15:** ⟨d_c_opened⟩ Kulağında Gülten Hanım'ın sesi: *Sen de, kızım.*
- **C16:** ⟨d_c_opened⟩ Annesine her şeyi anlatmıştı. Annesi ağlamış, kızmış, sonra çay koymuştu.

### `d_stayed`

**Yazan seçenek:**
- **B18** (DERYA · Beşinci hafta): **"Kabul."** ▶ → `d_stayed` ⇢ B18a
- **C16** (DERYA · Beşinci hafta): **"Kabul."** ▶ → `d_stayed` ⇢ C16a

**Koşuluna bağlı ekranlar:**
- **B18a** *(d_stayed)*
- **B18b** *(¬d_stayed)*
- **C16a** *(d_stayed)*
- **C16b** *(¬d_stayed)*

**Koşuluna bağlı satırlar:**
- **F2:** ⟨d_stayed⟩ Nuri Bey aradı: *Oğlum, yerine birini aldım. Kızma.*
- **F2:** ⟨¬d_stayed⟩ Nuri Bey aradı: *Pazartesi başlıyorsun.*
- **F3:** ⟨d_stayed⟩ Nuri'den mesaj: *Yerine o kızı aldım.* Annesi: "İyi kız."

### `C:d_c_named`

**Yazan seçenek:** — *(bir kart yazmıyor; yukarıdaki nota bakın)*

**Koşuluna bağlı satırlar:**
- **F4:** **Ev:** Masada. ⟨C:d_c_named⟩ 214'ün ışığı yanıyor; Sinop'tan bir misafir, bir geceliğine.
- **F4:** ⟨¬C:d_c_named⟩ 214 boş.

### `B:d_stayed`

**Yazan seçenek:** — *(bir kart yazmıyor; yukarıdaki nota bakın)*

**Koşuluna bağlı satırlar:**
- **F4:** **Ekran:** Masada. ⟨B:d_stayed⟩ Kadrolu. ⟨¬B:d_stayed⟩ Son perşembesi.
- **F4:** **Ekran:** Masada. ⟨B:d_stayed⟩ Kadrolu. ⟨¬B:d_stayed⟩ Son perşembesi.

## 2. Koşullu ekranlar (tam liste)

| Ekran | Tip | Koşul | Bölüm |
| --- | --- | --- | --- |
| P3a | METİN | p_answered | PROLOG |
| P3b | METİN | ¬p_answered | PROLOG |
| P7a | METİN | p_tea | PROLOG |
| K3a | METİN | k_texted | KIRILMA |
| A3a | METİN | a_taxi | A · FREN |
| A3b | METİN | ¬a_taxi | A · FREN |
| A9a | METİN | d_a_told | A · FREN |
| A9b | METİN | ¬d_a_told | A · FREN |
| A11a | METİN | d_a_helped | A · FREN |
| A11b | METİN | ¬d_a_helped | A · FREN |
| A13a | METİN | a_went | A · FREN |
| A13b | METİN | ¬a_went | A · FREN |
| A14 | KART | a_went | A · FREN |
| A14a | METİN | a_truth | A · FREN |
| A14b | METİN | ¬a_truth | A · FREN |
| A16 | METİN | ¬a_taxi | A · FREN |
| A17 | KART | ¬a_taxi | A · FREN |
| A17a | METİN | a_book | A · FREN |
| A17b | METİN | ¬a_book | A · FREN |
| A19-T | KART | a_taxi | A · FREN |
| A19-N | KART | ¬a_taxi ∧ ¬a_book | A · FREN |
| A19-B | KART | a_book ∨ d_a_asked | A · FREN |
| A19-Ta | METİN | d_a_named | A · FREN |
| A19-Tb | METİN | ¬d_a_named | A · FREN |
| A19-Na | METİN | d_a_asked | A · FREN |
| A19-Nb | METİN | ¬d_a_asked | A · FREN |
| A19-Ba | METİN | d_a_called | A · FREN |
| A19-Bb | METİN | ¬d_a_called | A · FREN |
| A20a | METİN | a_sent | A · FREN |
| A20b | METİN | ¬a_sent | A · FREN |
| B6a | METİN | b_heard | B · EKRAN |
| B6b | METİN | ¬b_heard | B · EKRAN |
| B13b | METİN | ¬b_told | B · EKRAN |
| B14 | KART | b_told | B · EKRAN |
| B14a | METİN | d_b_named | B · EKRAN |
| B14b | METİN | ¬d_b_named | B · EKRAN |
| B16a | METİN | b_shared | B · EKRAN |
| B16b | METİN | ¬b_shared | B · EKRAN |
| B17a | METİN | b_left_out | B · EKRAN |
| B17b | METİN | b_used | B · EKRAN |
| B18a | METİN | d_stayed | B · EKRAN |
| B18b | METİN | ¬d_stayed | B · EKRAN |
| C3a | METİN | c_half | C · EV |
| C3b | METİN | ¬c_half | C · EV |
| C7a | METİN | d_c_opened | C · EV |
| C7b | METİN | ¬d_c_opened | C · EV |
| C10a | METİN | c_showed | C · EV |
| C10b | METİN | ¬c_showed | C · EV |
| C11a | METİN | c_confessed | C · EV |
| C11a2 | METİN | c_confessed | C · EV |
| C11b | METİN | ¬c_confessed | C · EV |
| C13a | METİN | c_went | C · EV |
| C13b | METİN | ¬c_went | C · EV |
| C15a | METİN | d_c_named | C · EV |
| C15a2 | METİN | d_c_named | C · EV |
| C15b | METİN | ¬d_c_named | C · EV |
| C16a | METİN | d_stayed | C · EV |
| C16b | METİN | ¬d_stayed | C · EV |

---

## 3. Choice Matrix (05_CHOICE_MATRIX.md, olduğu gibi)

### BOŞ VARDİYA — Choice Matrix
*Revizyon 02*

Toplam 26 kart var; tek oyunda 21–25, ortalama 23 kart görülür. Hiçbir seçimin "doğru" etiketi yok.

- **Doğrudan:** Bir sonraki ekranda görülen sonuç.
- **Gecikmeli:** Aynı dünyada, daha sonra görülen sonuç.
- **Kişiler arası:** Başka bir karakterin hayatında görülen sonuç.
- **Hiç öğrenilmeyen:** Karakterin hiç bilmediği, yalnızca oyuncunun gördüğü sonuç.

#### Prolog ve Kırılma

| # | Kart | Bayrak yazmayan | Bayrak yazan | Doğrudan | Gecikmeli | Kişiler arası | Hiç öğrenilmeyen |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | P3 Annem | Sonra ararım | Aç (`p_answered`) | Tahlili duyar ya da cevapsız aramaları görür | A12, B6a, C12 | Gülten'in üç dünyadaki yalnızlığı | Açmak hiçbir şeyi önlemez |
| 2 | P7 Saat | "On bir buçuk." | Çay (`p_tea`) ◀ | Selim'in gözleri ve "kızım" | A2, B2 | B11: "Çayı getiren çocuk"; açık çay zinciri | Selim, Mert'in neden çay getirdiğini sormaz |
| 3 | K3 Geç kaldın | Kask | Nuri'ye yaz (`k_texted`) | "Yavaş gel." | A4 | B/C: kaldırımda Nuri mi Derya mı olduğu → B10 ses, C6 "Yanındaydım" | `¬k_texted`: Mert, C'de kaldırımdaki kadını hiç öğrenmez |

#### A · FREN

| # | Kart | Bayrak yazmayan | Bayrak yazan | Doğrudan | Gecikmeli | Kişiler arası | Hiç öğrenilmeyen |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 4 | A2 Anahtar | "İyi geceler." | Taksi (`a_taxi`) | Taksi / araba | A5, A6, A15 | **Derya'nın bütün A yolu** | Taksi direği önler |
| 5 | A9 Kendi dosyası | "Ulaşılamadı" | Banu Hanım (`d_a_told`) | Dosya amire geçer | A18, F4 (çeviri ilerler) | A11'deki cümle; Nevin'le konuşma | — |
| 6 | **A11 Senaryo** ✚ | Senaryoyu oku | Yapılandırma (`d_a_helped`) ◀ | "Adınız ne?" "Derya." | A13 (bilet parası), A16, A17a | **Mert:** borç hafifler, annesine gidebilir | İkisi de karşısındakinin kim olduğunu bilmez |
| 7 | A13 Pazartesi | Para gönder | İzin iste (`a_went`) ◀ | Hastane ya da telefon | A14 açılır | Nuri iki gece masada oturur | — |
| 8 | **A14 Narkoz** ✚ | "İstanbul'daydım." | Gerçek (`a_truth`) | Bir parmak kayar / uyur | F1: "Üç saat" | Gülten'in üç yıllık sorusu | Annesinin duyup duymadığı |
| 9 | A17 Durak | Çekmecede kalsın | Karşıya götür (`a_book`) | Kitap Derya'ya | A19-B | Derya'nın kitabı kimden aldığı | Mert numarayla olanları bilmez |
| 10 | A19-N Döner kapı | Eve dön | İçeri gir (`d_a_asked`) | 21 yıl sonra lobide | A19-B | Mert'in pasifliği Derya'nın adımıyla telafi edilir | — |
| 11 | A19-T Otobüs | "Evet, 74." | "Baba." (`d_a_named`) | Yaş günü: "İçmiştim." | F1, F4 | Selim gitmez | Mert pencereden izler, bilmez |
| 12 | A19-B Numara | Kaydet | Ara (`d_a_called`) ◀ | "Gitsin" / "İyi ki dedin." | F4 | Derya'nın 18 yıllık suçluluğu | Mert bilmez |
| 13 | A20 Fon | "Olmadı." | Gönder (`a_sent`) | 4,2 MB / Bora | F1 | Kaan'ın Berlin kararı | Fonun sonucu |

#### B · EKRAN

| # | Kart | Bayrak yazmayan | Bayrak yazan | Doğrudan | Gecikmeli | Kişiler arası | Hiç öğrenilmeyen |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 14 | B6 Kulaklık | "Hı hı." | Çıkar (`b_heard`) | Ameliyatı duyar ya da bir hatayı çözer | F2 | Gülten: "Sesin iyi geliyor" | Nuri'nin numarası çekmecede, iki durumda da |
| 15 | B13 Yaka kartı | Sus | "Durakta." (`b_told`) | Derya çıkar ya da kitaba bakar | B14 açılır | **Derya'nın babasına gitme imkânı** | `¬b_told`: Derya, Mert'in anladığını bilmez |
| 16 | B14 Durak | Yanında dur | "Baba." (`d_b_named`) | Dekontlar; 214'ün anahtarı | B18, F4 | Selim: pazar aramaları | — |
| 17 | **B16 Borç** ✚ | "Benim borcum." | "Tamam." (`b_shared`) ◀ | Ucundan biri tutar / "Oyun ikimizin" | F2 | **Kaan:** Berlin birikimi | — |
| 18 | B17 Lobi | — | Çıkar (`b_left_out`) ◀ / Kalsın (`b_used`) | Boş kapı / Deniz, Sadık, tilki | F2 | Derya'nın hikâyesi bir oyuna girer | Derya oyunu hiç görmez |
| 19 | B18 Kadro | Bankada kal | Kabul (`d_stayed`) | İstifa ve çevirmenlik / 214'te D 4, D 5 | F2, F4 | **Mert'in işi** | — |

#### C · EV

| # | Kart | Bayrak yazmayan | Bayrak yazan | Doğrudan | Gecikmeli | Kişiler arası | Hiç öğrenilmeyen |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 20 | **C3 Telefon** ✎ | "Evin önünde." | "Otogarın orada." (`c_half`) | "Evin önünde," diye tekrar eder | C4: Gülten'in yazıyla karşılaştırması | — | Mert, annesinin elinde yazının olduğunu bilmez; cevabı bir sınavdı |
| 21 | C7 Gece üç | "Para lazım." | Anlat (`d_c_opened`) | İki itiraf; "Sen de, kızım." | C8, C12, C15, C16 | **İki yönlü:** Gülten ameliyatı erken söyler; Derya annesine anlatır | Mert bu geceyi hiç öğrenmez |
| 22 | **C10 Çanta** ✚ | "İş şeyleri." | Göster (`c_showed`) ◀ | "Bu masa senin masan." | C11'in sorusu değişir | Gülten oğlunun çocukluk kapılarını tanır | — |
| 23 | C11 Örgü | "Bekliyorlar." / "Bir süre." | "Şirket yok." (`c_confessed`) ◀ | Babanın gecesi: iki yarı | F3 | Gülten'in üç yıllık suçluluğu | `¬`: Mert annesinin bildiğini hiç öğrenmez |
| 24 | C13 Otogar | "Sonra gelirim." | Bilet (`c_went`) ◀ | Otobüste / peronda | C13b: Mert oteli camdan görür | — | `¬c_went ∧ d_c_named`: Mert, Selim ile Derya'yı görür, anlamaz |
| 25 | C15 Döner kapı | "Veririm." | "Gelen benim." (`d_c_named`) | Açık çay; D 27 | C16, F4 | Selim bir geceliğine 214'e döner | `¬`: Selim kitabı kızına verdiğini bilmez |
| 26 | C16 Kadro | Bankada kal | Kabul (`d_stayed`) | Camın altında iki kâğıt / "Bir hafta daha düşün." | F3, F4 | **Mert'in işi** | — |

#### Denge kontrolü

| Ölçüt | Sonuç |
| --- | --- |
| Hiçbir sonucu olmayan kart | Yok. İlk sürümün en zayıfı C3'tü; yerine bir sınav kartı geldi (bkz. 10). |
| Bayrak yazan seçeneğin solda olması | 9 kartta (◀ işaretli): P7, A11, A13, A19-B, B16, B17, C10, C11, C13. 26 kartın üçte biri. |
| Başka bir karakterin hayatını değiştiren | 15 kart. Derya'nın kararlarından 5'i başkasını değiştiriyor: A11, A19-T, A19-B, C7 ve B18/C16. |
| Sonucu hiç öğrenilmeyen | 16 kart, en az bir karakter için. |
| Ahlak puanı | Yok. |

---

## 4. Causal Map (04_CAUSAL_MAP.md, olduğu gibi)

### BOŞ VARDİYA — Causal Map
*Revizyon 02*

"Hayatlar arası nedensellik" burada iki anlama geliyor:
1. **Kişiden kişiye:** Birinin seçimi başka birinin hayatını değiştirir.
2. **Dünyalar arası:** A, B ve C ortak bir kökten ayrılır. Bir dünyadaki seçim başka bir dünyada olay yaratmaz; yalnızca ortak kök (Prolog ve Kırılma) üçünü birden etkiler.

#### 1. Kök: kaza nasıl olur?

```mermaid
flowchart LR
    K1[Kaan: 'kapının arkasına bir şey koy'] --> K2[Mert'in fikri: 'masada başka biri']
    K2 --> L[23:20 · geç kalır] --> Y[Sarıda gaz]
    S0[Gözler · 6 aydır gece yasağı] --> S1[23:40 · Selim kavşağa girer]
    R[21 yıllık ritüel] --> S1
    D0[Dekontlar · H-1 salı] --> D1[Derya: 'gelecek perşembe geçeceğim']
    D1 --> D2[23:39 · kaldırımdan ilk adım]
    Y --> X((KAVŞAK))
    S1 --> X
    D2 --> X
```

Kaza üç kişinin ayrı ayrı verdiği kararların kesiştiği yerdir:
- Mert sarıda gaz verir.
- Selim, gözleri görmediği hâlde araba kullanır.
- Derya o gece ilk kez karşıya geçmeye karar vermiştir.

Hiçbiri tek başına suçlu değildir.

#### 2. Geçmişin zinciri (oyundan önce)

```mermaid
flowchart TD
    A[İçki · hastane gecesi] --> B[Boşanma]
    B --> C[214 · perşembe görüşleri]
    C --> D[Yaş günü: arıza + 'bir tek']
    N[Nuri 21:00: 'Gelmeyecek'] --> E[Nevin bir saat erken gider]
    D --> E
    E --> F[Lobi boş · kitap verilemez]
    F --> G[Nevin tüm kapıları kapatır]
    G --> H[Okul kapısı: 'Gitsin']
    H --> I[Selim: 'Gelirse gelsin' · her perşembe]
    G --> J[162 dekont · Nevin saklar]
    J --> K[H-1: Derya bulur]
    I --> L[Nuri 214'ü perşembeleri boş tutar]
```

#### 3. Kişiler arası zincirler

##### Z1 · Mert'in yokluğu → Derya'nın gece masası → Derya'nın hedefi (B, C)
```mermaid
flowchart LR
    X((Kaza)) --> E[Boş vardiya] --> I[Nuri: ilan]
    T{k_texted} -- evet --> N[Nuri koşar · Derya yolda donar]
    T -- hayır --> DK[Derya diz çöker · dekontlar asfaltta]
    N --> J[Derya cumartesi kapıdaki ilanı görür]
    DK --> J2[Derya 3 gün sonra sormaya gelir]
    J --> V[Görüşme: 'Borcum var' · 'Kılıç' · 'Perşembe olur']
    J2 --> V
    V --> W[Geçici gece resepsiyonisti · bankadan gizli]
    W --> T1[Sessiz geceler → çeviri H4'te biter]
    T1 --> T2[H5: yayınevi kabulü]
    W --> P[Babasıyla aynı lobide 3 perşembe]
```
**A'da** bu masa yoktur. Derya'nın çevirisi Final'in gecesinde hâlâ sürmektedir. Boş vardiya, Derya'ya en çok **zaman** verir.

##### Z2 · Nuri'nin telefonu → Gülten'in bilgisi
```mermaid
flowchart LR
    X((Kaza)) --> P[Mert'in telefonu kırık · 2 gün ulaşılamaz]
    P --> N[Nuri, acil durum numarasından arar:<br/>'Masası bekliyor. Dört yıldır.']
    N --> G[Gülten yalanı öğrenir · oğlunun söylemesini bekler]
    G --> V{H1 cuma: Mert'in sesi}
    V -- B: oyunu açmış, canlı --> B1[Gülten gitmez · kâğıt çekmecede]
    V -- C: oyunu açmamış, boş --> C1[Gülten gelir · Nuri'nin oteline gider]
    C1 --> C2[Derya doğrular · '3 saat, 5 saat']
```
- B ile C arasındaki tek fark, laptopun açılıp açılmaması. Bu fark, Gülten'in otobüse binip binmeyeceğini belirliyor.
- Gülten'in otele gelmesi bir tesadüf değil, bir araştırma. Yalanı açan da bir kötü niyet değil, Nuri'nin iyi niyeti.
- **Revizyon notu:** İlk Revizyon 02 taslağında bu bağ bir SGK "iş kazası" yazısıyla kurulmuştu. Türk mevzuatında işe gidiş yolundaki kaza, yalnızca işverenin sağladığı taşıtla olursa iş kazası sayılır. Mert kendi scooterıyla gidiyordu. Bağ, hukuken doğru ve karakterden doğan bu sürümle değiştirildi.

##### Z3 · Derya'nın tahsilat çağrısı → Mert'in A hayatı
```mermaid
flowchart LR
    DT{A9: d_a_told} --> H{A11: d_a_helped}
    H -- evet --> R[Mert başvurur · cuma onay · ilk taksit 3 ay sonra]
    R --> W[A13: bu ay ödeme yok · bilet parası var]
    H -- hayır --> B[Kart bloke · avans gerekir]
    B --> W2[A13: avans istemek zorunda]
    H -- evet --> V[A16: 'Dünyada kaç Derya var?']
    V --> K[A17a: Derya sesi tanır]
```
- `d_a_told` yalnızca seçeneğin cümlesini değiştirir ("Ben de bugün yaptım"). Yardım etme kararı her iki durumda da açıktır.
- **Yumuşatılmış tesadüf:** Derya'nın ekibi bankanın bütün müşterilerini değil, yalnızca **Otogar şubesinin** portföyünü arıyor (A7). Otel Lale'nin maaşları o şubeden yatıyor; Mert'in kartı da oradan (P1). Bu yüzden Mert'in o listede olması sıradan bir şey. Derya için anlamlı olan, kayıtta "İşyeri: Lale Turizm" yazması: bir yıldır karşısında beklediği otel. Yardım etme kararı bu tanıdıklıktan doğuyor. Mert tarafında hiçbir şey kesinleşmez: "Yaygın bir ad."

##### Z4 · Selim'in gözleri → gidiş → kitap
| Dünya | Yol | Kitap |
| --- | --- | --- |
| A, taksi | Araba satılır, otobüs, durak | Selim'de kalır |
| A, taksi yok | Direk → Sinop | Mert'e; sonra Derya'ya (`a_book` ya da `d_a_asked`) ya da çekmecede |
| B, C | Kaza → ehliyet → 3 perşembe → Sinop | Masadaki kıza, yani kızına |

##### Z5 · Kitap ve yabancıların cümleleri → Derya'nın kapısı
| Dünya | Derya'yı iten | Kart |
| --- | --- | --- |
| A, taksi | Hiç kimse; yalnızca babasının "Kızım"ı | A19-T |
| A, kitap | Mert (kitabı taşır) ya da kendisi (içeri girer) | A19-B |
| B | Mert: "Durakta. Daha gitmedi." Bu olmadan durak kartı açılmaz | B14 |
| C | Gülten: "Sen de, kızım." Satır kartta görünür | C15 |

##### Z6 · Derya ↔ Gülten (C): karşılıklı itiş
```mermaid
flowchart LR
    O{C7: d_c_opened} -- evet --> G1[Derya: 'Söyleyin. Bir kere.']
    G1 --> G2[C8: ameliyat ilk sabah söylenir]
    O -- evet --> D1[Gülten: 'Sen de, kızım.']
    D1 --> D2[C15: satır kartta · Derya annesine anlatır]
    O -- hayır --> N1[C12: ameliyat bavul kapanırken]
```
Bu, hikâyedeki tek **iki yönlü** nedensellik: iki yabancı birbirine, kendi yapamadıkları şeyi yapma cesaretini verir.

##### Z7 · Derya'nın kadro kararı → Mert'in işi
| Dünya | `d_stayed` | Mert'e yansıması |
| --- | --- | --- |
| B | evet | "Yerine birini aldım. Kızma." Geri dönecek bir masa yok; oyun var. |
| B | hayır | "Pazartesi başlıyorsun." Oyun ve masa yan yana. |
| C | evet | "Yerine o kızı aldım." Gülten: "İyi kız." |
| C | hayır | Derya: "Mert dönsün. Annesi iyi bir kadın." Nuri: "Bir hafta daha düşün." |

C'de Derya'nın kararı, Mert'in annesiyle geçirdiği bir geceden etkilenir. Gülten'in oğlunun işini, farkında olmadan, kendi gece konuşması belirler.

##### Z8 · Babanın gecesi (Mert ile Gülten)
| Prolog | A | B | C |
| --- | --- | --- | --- |
| P3b ve P9 ipucu verir | Narkoz: söylenir, ama duyulup duyulmadığı bilinmez (`a_truth`) | Hiç açılmaz; annesi Nuri'den öğrendiğini saklar | Örgü: iki taraf da kendi yarısını söyler; "İkide açsaydın da yetişemezdin" (`c_confessed`) |

##### Z9 · Borç (Mert ile Kaan, B)
`B15` Bora'nın anlatması → `B16` Kaan yarısını ister (`b_shared`) → F2: ekstre yarıya iner, yanında Kaan'ın adı. Mert'in kusuru olan "her şeyi tek başına taşımak", yalnızca bu hayatta bir kez kırılabilir.

##### Z10 · Bir bardak çay (`p_tea`)
| Ekran | Etki |
| --- | --- |
| A2 | Taksi seçeneğinin cümlesi değişir: "Gözleriniz görmüyor, değil mi?" |
| B2 | Mert tutanağı okurken nedeni anlar. |
| B11 | Selim onu tanır: "Çayı getiren çocuk." |
| P7a → B7 → C15a | Açık çay: Mert açık verir; Derya da açık verir. Selim üç perşembe sesini çıkarmadan içer. C15a'da düzeltir. |

#### 4. Gecikme tablosu

| Neden | Sonuç | Arada geçen oyun süresi |
| --- | --- | --- |
| P8b (dekontlar) | K5, B1, B14a, A18 | 2–25 dk |
| P3 `p_answered` | A12, B6a, C12 | 10–25 dk |
| P7 `p_tea` | A2, B2, B11, C15a | 3–25 dk |
| K3 `k_texted` | A4, B1, B8, B10, C6 | 1–25 dk |
| A11 `d_a_helped` | A13, A16, A17a | 2–5 dk |
| A13 `a_went` | A14 | anında |
| B6 `b_heard` | F2 | ~6 dk |
| B13 `b_told` | B14, B18, F4 | 1–7 dk |
| B16 `b_shared` | F2 | ~3 dk |
| C3 `c_half` | C4 | ~1 dk |
| C7 `d_c_opened` | C8, C12, C15, C16 | 1–6 dk |
| C10 `c_showed` | C11 | anında |
| C11 `c_confessed` | F3 | ~4 dk |
| B18 / C16 `d_stayed` | F2, F3, F4 | 1–20 dk |

#### 5. Bilerek bağlanmayanlar
- **Telefonu açmak kazayı önlemez.**
- **Fonun sonucu açıklanmaz.**
- **Mert ile Derya arasında romantik bir bağ yok.**
- **Nevin'in tarafı hiçbir zaman kendi ağzından anlatılmaz.** Dekontları saklaması bir yalan mı, bir koruma mı, bir yorgunluk mu? Oyun karar vermez.
