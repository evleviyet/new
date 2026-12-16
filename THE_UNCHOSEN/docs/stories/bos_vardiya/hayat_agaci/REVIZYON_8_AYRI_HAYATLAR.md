# 13 · Revizyon 8: Ayrı Hayatlar: A·TAKSİ ile A·ARABA, B ve C'de Ayrışma, Büyüme Adayları

*Revizyon 8. Revizyon 9'da karara bağlandı: K-32 eşiksiz onaylandı (V-28), K-33 (V-29), K-34 (V-30), K-35 tasarım olarak (V-31). Bu belgedeki ≥ %50 eşikleri geçersiz; yerine 14. belge §1.2. §3.3'teki B·TANIK / B·ARACI doğrulamada kaldı (14. belge §3).*

**Senin kararların (Revizyon 7'ye):**

| # | Karar |
| --- | --- |
| **V-24** | **K-29 onaylandı.** Ayrı hayat: kalan haftalar başka yaşanır. Farklı son: aynı haftalar, başka gelecek. |
| **V-25** | **K-30 onaylandı.** A'nın dalı A2'de ikiye ayrılır: **A·TAKSİ** ve **A·ARABA**. |
| **V-26** | **K-31 onaylandı.** Sonlar yıllar, ilişkiler ve kimlik eksenleriyle işaretlenir. |
| **V-27** | **C7, A9 ve B13 Faz 4 büyüme adayları listesinde.** İçerik yazılmaz. |

**Korunan ilke (senin cümlen):** Oyuncu bir hayatı tekrar oynadığında yalnızca farklı bir son görmemeli. Bazen tek bir kararın ardından bambaşka insanlarla, bambaşka sorunlarla ve hiç yaşamadığı olaylarla karşılaşabilmeli.

Kod, oyun verisi, sahne metni, görsel ve ses değişmedi. Bu belgede **yeni sahne metni yok.** Büyüme önerileri yalnızca işlev olarak yazıldı: hangi olay, hangi ilişki, hangi karar değişmeli. Her öneri kaynaktaki bir satıra dayanıyor; dayanmayanlar §4'te reddedildi.

**İşaretler:**
- [KAYNAK] Rev 02.2 metni, Story Bible, Zaman Çizelgesi, Nedensellik Haritası ve onaylı belgeler.
- [ÖLÇÜM] `bos_vardiya.json` üzerinde sayım.
- [YORUM] Kaynaktan çıkarım.
- [ÖNERİ] Onay bekleyen tasarım.

---

## 0. Kısa sonuç
1. **A·TAKSİ ile A·ARABA iki ayrı hikâye** (§1).
   - **A·TAKSİ: "Yan yana, görmeden."** Selim kalır, yolcu olur. Dört perşembe Derya'nın yanında durur, ama onu göremez. Derya'nın kararı, onu göremeyen bir adama adını söylemek.
   - **A·ARABA: "Emanet."** Selim bir direğe çarpar, yarasını saklar, kitabı bir yabancıya bırakıp gider. Kitap Selim'den Mert'e, Mert'ten Derya'ya geçer ya da çekmecede kalır. Babayla kız hiç yüz yüze gelmez; yalnızca bir telefon. Mert ile Derya yüz yüze gelir. Hatice'nin sesi yalnızca bu hayatta var.
   - Ortak kalan: Derya'nın bankası ve Mert'in annesinin ameliyatı (A7–A14). Bu bölüm iki hayatta aynı.
2. **B'de A2 kadar güçlü bir karar bugün yok. C'de bir aday var: C13 (Eskişehir).** (§2)
   - Nedeni yapısal [YORUM]. A2'nin gücü Selim'in gidip gitmeyeceğini belirlemesinden geliyor. B ve C'de bunu kaza zaten belirlemiş: Selim her durumda gider. Mert de alçı yüzünden altı hafta yerinden kıpırdayamıyor.
   - Bu iki sabitin dışında kalan tek karar C13: Mert'in kalan haftaları başka bir şehirde geçirip geçirmeyeceği. Bugün yalnızca 1–3 ekran ve bir final satırı fark ediyor; büyürse A2 düzeyine çıkabilir.
   - B'de en güçlü aday B13 (zaten Faz 4 listesinde). B16'nın "B·Yalnız" büyümesi kaynakla çelişiyor ve geri çekilmeli (§2.3).
3. **C7, A9, B13 ayrı hayata dönüşebilir, ama her biri farklı bir sınırla karşılaşıyor** (§3).
   - **C7:** Mert'in ilk üç haftası "bildiği" bir anneyle başka yaşanmalı. Kaynakta tohum var (C8, C12). Sınır: Derya ile Mert C'de hiç karşılaşmaz; Nevin sahneye çıkmaz.
   - **A9:** Derya'nın A'daki 3.–5. haftası kendi sahneleriyle yaşanmalı. Bugün bu haftalar tek ekran (A18). Sınır: Derya'nın annesiyle ilişkisi yalnızca aktarılan cümlelerle yürür.
   - **B13:** Ayrışma Selim'de değil (Selim her durumda gider), Mert'te: tanık mı, aracı mı? Bu, B17'deki oyun kararının ağırlığını değiştirir. Sınır: Derya oyundan hiç haberdar olmaz; romantik bağ yok.
4. **Hiçbir hayat yeni bir kişiyle büyütülmüyor.** "Bambaşka insanlar" bu kadroda yeni eşleşmeler ve bugün yalnızca adı geçen kişilerin sahneye çıkması demek: Hatice (bugün yalnızca A·ARABA'da), Nermin teyze, Banu Hanım (§6).
5. **Yeni mimari önerisi:** Hayat, ağaçta mevcut bayraklardan türetilen birinci sınıf bir varlık olur. Buna ortak bölüm işareti ve bir büyüme sözleşmesi eşlik eder (§7). JSON değişmez. Yeni riskler R24–R29.

---

## 1. A·TAKSİ ve A·ARABA: iki ayrı hayat

### 1.1 Haftalara göre olay örgüsü [KAYNAK]
Sütunlar iki hayatı yan yana gösteriyor. "Ortak" satırları iki hayatta aynı yaşanıyor.

| Zaman | A·TAKSİ (`a_taxi`) | A·ARABA (`¬a_taxi`) |
| --- | --- | --- |
| **H0 23:40** | Taksi gelir. Selim binmeden anahtarı Mert'in avucuna bırakır: "Nuri'ye ver. Ben sonra alırım." Gelip almayacak; araba bir hafta sonra satılacak. Yola bir adım atmış kadın, taksi gidince kaldırıma döner ve yürür. [A3a] | Selim arabasına biner, "dikkatle, çok dikkatle" uzaklaşır. Kaldırımda bir kadın elini ağzına götürmüş; Mert ona bakınca kadın başını çevirir, karşıya geçmez. [A3b, A3b~2] |
| H0 00:05 | *Ortak:* Nuri: "Selim iyi mi?" Mert adı ilk kez duyar. [A4] | *Ortak* |
| **H1 perşembe** | Selim 19:40'ta otobüsle gelir. "Otuz yıl otobüs kullandı; ilk defa yolcu." Kitabın ilk cümlesini içinden söyler. 23:40'ta durağa yürür. Durakta bir kadın var; aralarında bir kişilik boşluk. 74 gelir, adam biner, kadın binmez. [A5~2, A6] | Selim arabayı park ederken bir direğe çarpar. Elinden kan sızar. Kimse görmedi. Lobide: "Elinize ne oldu?" "Kapıya sıkıştı." Pencereden arka lambanın kırık olduğu görünüyor. [A5~2, A6] |
| H2 salı | *Ortak:* Derya kendi dosyasını görür (A9), Mert'i arar (A11). [A7–A11] | *Ortak* |
| H3 pazartesi | *Ortak:* Kaan ameliyat haberini getirir; Mert gider ya da para gönderir (A13), narkoz gecesi (A14). [A12–A14] | *Ortak* |
| **H3 perşembe** | Adam bu gece de otobüsle gelir. "214 boş mu? Boş. İyi." 23:40'ta durakta kadın yine orada; aralarında bir kişilik boşluk. Mert pencereden bakar, neden gözünü alamadığını bilmez. [A15~y] | Adam paltosunu çıkarmamış, sol elinde sargı. Kitabı masaya bırakır: "Sinop'a gidiyorum. Gözler artık..." "Gelirse verirsiniz." "Kim gelirse?" "Gelen." Mert ilk sayfayı okur: *Derya'ya, altı yaşına. Babası.* Son sayfada bir numara: 0368... [A15~n, A16] |
| **H4 perşembe** | Derya'nın gözünden: "Dört perşembedir babası yanında duruyor. Kokusu hâlâ aynı: kolonya ve mazot. Yüzüne bakıyor ama onu görmüyor." Babası: "Kızım, gelen 74 mü? Göremedim." **Derya'nın kararı (A19-T):** adını söyler ("O gün geldim. Saat ondaydı. Lobi boştu." "Biliyorum. İçmiştin."; 00:25'e ikisi de binmez) ya da "Evet, 74." ("Haftaya söyleyecek. Belki."). [A18~2, A19-T] | Koltuk boş. Durakta "dört hafta önce kavşakta elini ağzına götüren kadın" otobüsleri kaçırıyor. **Mert'in kararı (A17):** yolun karşısına geçer ("Siz Derya mısınız?"), kitap Derya'ya geçer; ya da kitap çekmecede kalır. **Derya'nın kararları:** içeri girer ve sorar (A19-N: 21 yıldır o kapıdan girmemişti) ya da eve döner ve bir daha gelmez. Kitap elindeyse gece yarısı numarayı arar (A19-B): Hatice açar, sonra Selim; "Okul kapısı... 'Gitsin' dedim." "Ben o gün de içmiştim kızım. İyi ki dedin." Ya da numarayı "S." diye kaydeder. [A17–A19-B] |
| H5 | *Ortak:* Kaan, Berlin, dosya. [A20] | *Ortak* |
| **H6 final** | "Durakta iki kişi var. Aralarında boşluk yok. 74 geçiyor; ikisi de binmiyor." ya da "aralarında bir kişilik boşluk." [F1] | "Durak boş. Çekmecede artık kitap yok." ya da "Çekmecede, faturaların altında bir ayı ve bir tren." [F1] |

[ÖLÇÜM] A2'den sonra en benzer devamlar arasında bile kalan A ekranlarının %48'i (21/44) farklı. Yalnızca bir hayatta bulunan düğümler:
- A·TAKSİ: A3a, A15~y, A19-T, A19-Ta (2), A19-Tb (2).
- A·ARABA: A3b (2), A15~n (2), A16 (2), A17, A17a (2), A17b, A19-N, A19-Na, A19-Nb, A19-B, A19-Ba (2), A19-Bb.
- Ortak düğümlerde iki hayatı ayıran satırlar: A5~2, A6, A18~2, F1.

### 1.2 Karakter ilişkileri: kim kiminle karşılaşıyor?

| İlişki | A·TAKSİ | A·ARABA |
| --- | --- | --- |
| **Selim ↔ Derya** | **Yüz yüze, dört perşembe.** Yan yana duruyorlar ama Selim onu göremiyor. Bible §3.7: "Kızı karşısına gelse tanımayacağını biliyor. Asıl korkusu bu." Bu hayat, o korkunun gerçekleştiği hayat. | **Hiç yüz yüze gelmezler.** Bağ, kitabın yazısı ve bir telefon sesi (A19-Ba). |
| **Selim ↔ Mert** | Anahtar: "Nuri'ye ver." Sonra yalnızca pencereden bakış. | Yalan ("Kapıya sıkıştı") ve emanet (kitap). Selim, kızına ait olanı bir yabancıya bırakır. |
| **Mert ↔ Derya** | Yüz yüze gelmezler. Mert'in bildiği bir telefon sesi ve penceredeki bir kadın. "Mert, taksi yolunda hiçbir şeyi bilmez." (Zaman Çizelgesi H4) | **Yüz yüze:** "Siz Derya mısınız?" (A17a) ya da masada (A19-Na). Mert bankadaki sesle bu kadının aynı kişi olduğunu sezebilir, emin olamaz (Zaman Çizelgesi §5). |
| **Derya ↔ Hatice** | Yok. Sinop'a gidilmez. | Yalnızca bu hayatta: "Abim yattı. Kim arıyor?" "Kızı." (A19-Ba) |
| **Mert ↔ Nuri** | Arabanın anahtarı Nuri'ye gider. | Kitap çekmecede, Nuri'nin masasında durur. |

[YORUM] Kadro aynı, eşleşmeler farklı. A·TAKSİ'de baba ile kız aynı kaldırımda; A·ARABA'da aralarına bir şehir, bir kitap ve bir yabancı giriyor.

### 1.3 Karakterlerin sorunu ve kimliği

| Karakter | A·TAKSİ | A·ARABA |
| --- | --- | --- |
| **Selim** | Otuz yıllık şoför yolcu olur. Gitmek için bir nedeni kalmaz: "Hiçbir şey onu gitmeye zorlamaz. Otobüse geçer ve bekleyişini durakta sürdürür." (Bible §3.8) **Sorunu: tanımak.** | Direk, kendisinin tehlikeli olduğunun kanıtıdır (Bible §3.8). Yarasını saklar ve gider. **Sorunu: bırakmak.** |
| **Derya** | Babası her perşembe yanında. Kitap ona hiç ulaşmaz [ÖLÇÜM: A19-T dalında kitap metni yok]. **Kararı:** onu göremeyen birine adını söylemek. | Babası gitmiştir. **Kararları:** bir kapıdan 21 yıl sonra girmek, bir numarayı aramak. A19-Nb'de vazgeçebilir; "Bir sonraki perşembe gelmez, ondan sonraki de." Bu, bir yıllık bekleyişinin bitmesidir. |
| **Mert** | **Tanık.** A2'den sonra Selim ve Derya hakkında hiçbir karar vermez. Kendi ipleri kalır: borç, ameliyat, dosya. | **Taşıyıcı.** Kitabı okur, A17'de yolun karşısına geçip geçmeyeceğine karar verir. Bible'daki sorusu, "Taşıdığım şeyi birine verebilir miyim?", burada somut bir nesneye dönüşür. |

### 1.4 Gelecekte açabileceği ihtimaller [YORUM · yalnızca kaynağın açtığı]
Bu satırlar yeni olay önermiyor. Kaynağın zaten açık bıraktığı kapıları gösteriyor.

| | A·TAKSİ | A·ARABA |
| --- | --- | --- |
| Selim'in yeri | Şehirde kalır. Perşembeler finalden sonra da sürer: "74 geçiyor; ikisi de binmiyor." [F1] | Sinop'ta, Hatice'nin yanında. "Uyudun mu kızım?" mesajı telefonla gelir (`d_a_called`) [F4]. |
| Açık kalan karar | "Haftaya söyleyecek. Belki." [A19-Tb]. Kararın dünyada tekrarlanabildiği tek yer: her perşembe yeniden. | "S." [A19-Bb]: "Aramaz. Silmez de." Arama hep mümkün kalır. |
| Kitap | Selim'de kalır (04 Z4). Derya ilk sayfadaki yazıyı bu hayatta hiç okumaz. | Derya'da ya da çekmecede, faturaların altında (F1). |
| Bilinmeyen | Kimse taksinin Selim'i bir direkten kurtardığını öğrenmez (Zaman Çizelgesi §5). | Direği yalnızca Selim bilir. Mert de bilmez. |
| Mert | Hiçbir şey öğrenmez; dünyası değişmeden kalır. | Bir kadının adını ve yüzünü bilir. |

**Dikkat [ÖLÇÜM]:** F4'teki "Uyudun mu kızım?" mesajı iki hayatta da var. A·TAKSİ'de `d_a_named`, A·ARABA'da `d_a_called` ile geliyor: iki ayrı yoldan aynı son görüntü. Sonun etiketi aynı olsa da yaşanmış hayat farklı. K-31 işaretlemesi bunu "ilişki" ekseninde aynı, yol bakımından farklı gösterir.

### 1.5 Ortak bölüm: dürüst bir not
- A7–A14 (Derya'nın bankası, Kaan'ın telefonu, ameliyat) iki hayatta aynı.
- A·TAKSİ'yi bitirip A·ARABA'ya giren oyuncu bu bölümü yeniden yaşar. Bu bölümdeki kararları (A9, A11, A13) değiştirebilir, ama dünya aynı kalır.
- Önlem: Hatırlanan ekran (K-12) ve "buradan" (A2'den başlatma). Ortak bölüm ağaçta işaretlenir (§7, M3).
- **Önerim:** İki hayatı ayrıştırmak için ortak bölüme içerik eklenmesin. Ayrışma kaynakta zaten H1, H3 ve H4 perşembelerinde; yani hikâyenin taşıyıcı olduğu yerlerde.

---

## 2. B ve C'de A2 kadar güçlü ayrışma yaratabilecek mevcut kararlar

### 2.1 A2'yi güçlü yapan nedir? Altı test
A2'den çıkarılan testler. Bir karar ne kadar çoğunu geçerse ayrı bir hayata o kadar yakındır.

| Test | Soru | A2 |
| --- | --- | --- |
| **T1 · Yer/rutin** | Bir karakterin kalan haftalardaki yeri ya da rutini değişiyor mu? | ✔ Selim: durak ya da Sinop |
| **T2 · İnsanlar** | Kalan sahnelerde kimin kiminle karşılaştığı değişiyor mu? | ✔ Selim–Derya ya da Mert–Derya, Hatice |
| **T3 · Sorun** | Karakterlerin yüzleştiği sorun değişiyor mu? | ✔ Tanımak ya da bırakmak |
| **T4 · Sonraki kararlar** | Sonraki kartlar değişiyor ya da başka birine geçiyor mu? | ✔ A19-T ya da A17, A19-N, A19-B |
| **T5 · Zaman** | Karardan sonra en az iki hafta yaşanıyor mu? | ✔ H0'dan H6'ya |
| **T6 · Tohum** | Kaynakta zaten var mı? | ✔ |

### 2.2 Adaylar [ÖLÇÜM · KAYNAK]
"Kalan fark" sütunu Revizyon 6'nın ölçümü: karardan sonraki en benzer devamlarda farklı ekranların oranı. A2'de bu oran %48.

| Karar | Kimin | Kalan fark | T1 | T2 | T3 | T4 | T5 | T6 | Bugün | Büyürse |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **C13** `c_went` | Mert | %20 | ◐ | ◐ | ◐ | ✗ | ✔ | ✔ | Farklı ara olay | **Ayrı hayat adayı** (§2.4) |
| B13 `b_told` | Mert | %19 | ✗ | ✔ | ◐ | ✔ | ✔ | ✔ | Farklı son | Ayrı hayat adayı (§3.3) |
| C7 `d_c_opened` | Derya | %31 | ✗ | ✔ | ✔ | ◐ | ✔ | ✔ | Farklı ilişki | Ayrı hayat adayı (§3.1) |
| B14 `d_b_named` | Derya | %41 | ✗ | ◐ | ✗ | ✗ | ✔ | ✔ | Farklı son (yıllar) | Hayır: Selim her durumda gider |
| B16 `b_shared` | Mert | %22 | ✗ | ✗ | ◐ | ✗ | ◐ | ◐ | Farklı son (kimlik) | Hayır: "B·Yalnız" kaynakla çelişir (§2.3) |
| B6 `b_heard` | Mert | %9 | ✗ | ✗ | ◐ | ✗ | ✔ | ✗ | İz | Hayır: "O bacakla mı?" (B6a~2) |
| K3 (B) | Mert | %14 | ✗ | ◐ | ✗ | ✗ | ✔ | ✔ | Farklı başlangıç | Hayır |
| B17 | Mert | %33 | ✗ | ✗ | ✔ | ✗ | ✗ | ✔ | Farklı son (kimlik) | Hayır: sonra yalnızca final var |
| B18 | Derya | %100 (4/4) | — | — | — | — | ✗ | ✔ | Son | Hayır |
| C10 `c_showed` | Mert | %26 | ✗ | ✗ | ◐ | ✗ | ✔ | ◐ | İz | Hayır: C'de oyun yazılmaz (Bible) |
| C11 `c_confessed` | Mert | %24 | ✗ | ✗ | ✔ | ✗ | ✔ | ✔ | Farklı son (ilişki, kimlik) | C13 ile birlikte (§2.4) |
| C15 `d_c_named` | Derya | %73 (8/11) | ✗ | ◐ | ✗ | ✗ | ◐ | ✔ | Farklı son (yıllar) | Hayır: Selim her durumda gider |
| C3 `c_half` | Mert | %9 | ✗ | ✗ | ✗ | ✗ | ✔ | ✔ | Metin | Hayır |
| K3 (C) | Mert | — | ✗ | ◐ | ✗ | ✗ | ✔ | ✔ | Farklı başlangıç (C6) | Hayır |
| C16 | Derya | %100 (2/2) | — | — | — | — | ✗ | ✔ | Son | Hayır |

✔ geçer · ◐ kısmen · ✗ geçmez

**Okuma [YORUM]:**
- **T1'i bugün hiçbir B ya da C kararı geçmiyor.** B ve C'de iki sabit var:
  - **Selim'in gidişi:** Kaza → ehliyet → araba satılır → üç perşembe → Sinop (04 Z4; Zaman Çizelgesi B H3 cumartesi). Derya adını söylese de söylemese de (B14, C15) Selim gider.
  - **Mert'in alçısı:** Altı hafta. Mert evde (C) ya da masa başında (B).
- **A2, A'da tam olarak kazanın yaptığı işi yapıyor:** Selim'i gitmeye zorlayan şeyin olup olmayacağını belirliyor. B ve C'de bu iş kazayla zaten yapılmış. Bu yüzden B ve C'de A2'nin karşılığı Selim'de aranamaz; başka bir karakterin yerinde aranmalı.
- **Kalan tek hareketli karakter C'deki Mert:** C13'te annesiyle otobüse binebilir. B'de Mert'in yerini değiştiren bir karar yok; B6'da kaynak bunu açıkça kapatıyor ("— Geleyim." "— O bacakla mı? Sen işine bak.").

### 2.3 B'nin dürüst sonucu
- **B'de A2 düzeyinde bir mevcut karar yok.** En yakın aday B13. Ayrışmayı Selim'de değil, Mert'in kimliğinde yaratabilir (§3.3).
- **B16'nın büyüme notu düzeltilmeli.** 3. belge §7'de "B · Yalnız ve B · Ekip: oyun ortak mı, tek kişilik mi?" yazıyor.
  - Kaynak bunu desteklemiyor. B16b'de Mert parayı reddettiğinde Kaan şunu söylüyor: "Tamam. Ama oyun ikimizin." Oyun iki dalda da ortak.
  - B16'nın ayırdığı şey oyun değil, borç. Mert'in kusuru olan "her şeyi tek başına taşımak" yalnızca bu kararda bir kez kırılabiliyor (04 Z9). Bu güçlü bir kimlik sonucu, ama farklı son sınıfında kalır.
  - **Önerim:** 3. belge §7'deki B16 satırı "farklı son (kimlik)" olarak yeniden yazılsın; "B·Yalnız/B·Ekip" büyümesi geri çekilsin (K-33).
- **B14 ve C15 (Derya'nın "Baba" kararları):** Yıllar ekseninde güçlü sonlar (pazar telefonları, 214, "Sinop'tan bir misafir"). Selim'in gidişi değişmediği için ayrı hayat olamazlar. Değiştirmek kaynakla çelişir (§4).

### 2.4 C13: C'deki en güçlü aday [KAYNAK · ÖNERİ]
*Revizyon 10: Doğrulandı (15. belge). C13 ayrı hayat değil: farklı ara olay ve farklı son. Aşağıdaki büyüme önerisinin geri çekilmesi önerildi (K-40).*
**Bugün:**
- C13 (H3 perşembe, 23:59): Mert alçılı bacağıyla annesini perona getirmiş.
  - **Sol:** Bilet alır (`c_went`). Otobüste bacağını koridora uzatır; camda bir an OTEL ALE görünür; Eskişehir'e girerken annesi başını omzuna koyar. "Laptop evde kaldı, kapının yanında." [C13a]
  - **Sağ:** "Ameliyattan sonra gelirim." Annesi camdan el sallar. Dönerken otelin önünden geçer, içeri girmez. Pazartesi Nermin teyzesinden mesaj: "Çıktı. İyi." [C13b, C13b~2]
- F3: "Mert'in penceresi; yarın Eskişehir." ya da "Eskişehir. Annesinin mutfağı."
- [ÖLÇÜM] Bugün C13'ten sonra Mert'in yalnızca 1–3 ekranı ve bir final satırı kalıyor. Kalan C, Selim (C14) ve Derya'nın (C15–C16) gözünden.

**Neden aday:**
- **T1:** Mert'in H3–H6 arası yeri değişir. Ya annesinin şehrinde, ameliyat haftasında; ya da tek başına, otelin olduğu şehirde.
- **T2:** Kaynakta adı geçen ama sahneye çıkmayan biri var: **Nermin teyze** (B6, B6b, C13b~2, Zaman Çizelgesi B H4). C·ESKİŞEHİR'de ameliyatın yanında olan kişi o. C·OTEL'de Mert, Derya ile Selim'i camdan görebilecek tek tanık (Zaman Çizelgesi C H3 23:40: "Mert (`¬c_went` ise camdan görür, anlamaz)").
- **T3:** C·ESKİŞEHİR: annesinin evi, 04:10 ritüelinin evde sürmesi (C10c; F3 "Annesinin mutfağı"). C·OTEL: dört yıl oturduğu masaya artık başkasının oturduğunu dışarıdan görmek ("İçeri girmez.").
- **T5:** Üç hafta (H3 perşembe → H6).
- **T6:** 3. belge §7 (C · Eskişehir / C · Otel), C13a, C13b~2, F3.

**Büyümesi için ne değişmeli [ÖNERİ · içerik yazılmaz]:**

| Katman | C·ESKİŞEHİR | C·OTEL |
| --- | --- | --- |
| **Olay** | Ameliyat haftası Mert'in gözünden (H4 pazartesi). Bugün C'de ameliyat yalnızca bir mesaj. | Mert'in H4–H5'i şehirde, alçıyla. Otelin önünden geçiş (C13b~2) bir kez değil, bir rutin olabilir. |
| **İlişki** | Mert ↔ Gülten (aynı ev); Mert ↔ Nermin teyze (bugün yalnızca adı geçiyor). | Mert ↔ otel, dışarıdan: Derya ve Selim'e camdan bakan tanık. Mert ↔ Nuri (Z7: kadro kararı Mert'in işini belirliyor). |
| **Karar** | T4 bugün ✗: C13'ten sonra Mert'in kararı yok. Büyürse Mert'e kaynakta tohumu olan bir karar gerekir: F3~2'deki "Otele dönecek misin?" sorusu. | "İçeri girmez" (C13b~2) bugün bir eylem; büyürse bir karar olabilir. |
| **C11 ile bağı** | `c_confessed` ise annesiyle ev, söylenmiş bir gerçeğin evi. Değilse söylenmemiş bir gerçeğin evi. | `c_confessed` ise annesi uzakta, bildiğini bilerek. |

**Sınırlar ve riskler:**
- **C13b açığı (R13):** C·OTEL'in tanıklığı bugün C13b~2'deki `d_c_named` satırına dayanıyor. Bu satır okunamıyor, çünkü bayrak daha sonra C15'te konuluyor. Açığı senin kararınla açık tuttuk. C·OTEL'i büyütmek bu satıra dokunur; büyüme kararı aynı zamanda C13b kararıdır (R25).
- **Kopya riski (R24):** C·ESKİŞEHİR, A13'ün `a_went` dalına (Mert ameliyat için Eskişehir'e gider, A14 narkoz gecesi) ve beklemedeki E·YOL'a benzer. Ayırıcılar kaynakta:
  - C'de Mert alçılı, annesiyle birlikte gidiyor ve iki hafta onunla aynı evde yaşamış;
  - "asıl gece" C11'de söylenmiş ya da söylenmemiş;
  - A13'te ise annesini üç yıldır görmemiş ve iki gece kalıyor.
  - ~~Büyürse ölçüt: çatal sonrası ekranların ≥ %50'si A14'ten de farklı olmalı.~~ *Revizyon 9: Eşik kaldırıldı (V-28); kopya denetimi gerekçeyle (14. belge §1.2).*
- **C'nin kimliği:** C'de oyun yazılmaz (Bible §4 Mert: "Oyunu yazmaz"). C·ESKİŞEHİR'de laptop evde kalır (C13a). İki dalda da bu korunur.

---

## 3. C7, A9 ve B13: ayrı hayata dönüşmek için ne değişmeli?
Her aday için: bugün ne yapıyor, A2 testlerinden hangisinde eksik, hangi olay, ilişki ve karar değişmeli, kaynaktaki tohum ne, neyin icat edilmemesi gerekiyor.

### 3.1 C7 · Derya Gülten'e açılır (`d_c_opened`)
**Bugün [KAYNAK]:**
- C7a: Derya krediyi, "Hallettim"i, dekontları, babasını, "Gitsin"i anlatır. Gülten kocasının gecesini ve ameliyatı anlatır.
- C7a~2: "Söyleyin. Bir kere." / "Sen de, kızım."
- C8~2: Gülten ameliyatı Mert'e ilk sabah söyler.
- C12: "Ameliyatı ilk sabah söylemişti. Bugün yalnızca saatini söyler."
- C15~2: Derya'nın kulağında "Sen de, kızım."
- C16~2: Derya annesine her şeyi anlatmış; "Annesi ağlamış, kızmış, sonra çay koymuştu."

**Eksik [ÖLÇÜM]:** T1 ✗, T4 ◐.
- Mert ameliyatı üç hafta önce öğreniyor, ama bu üç hafta (C10, C10c, C11, C13) iki dalda aynı ekranlarla yaşanıyor. Fark yalnızca C12'de bir satır.
- Kaynak farkı kendisi söylüyor ama oynamıyor.

**Ayrı hayat olması için:**

| Katman | Değişmesi gereken | Tohum |
| --- | --- | --- |
| **Olay** | Mert'in 1.–3. haftası, ameliyatı bilen biri olarak başka yaşanmalı. Bugün aynı olan C10 (kapı ve laptop), C10c (04:10) ve C11 (örgü), "bilinen bir pazartesi"nin gölgesinde farklı ağırlık taşımalı. | C8~2, C12 |
| **İlişki** | Gülten ↔ Mert: annesinin sırrı ilk gün açılmış; sırrı kalan tek kişi Mert (şirket ve asıl gece). İlişkinin dengesi tersine döner. Derya ↔ Gülten: peçete ("Gülten Aydın, Eskişehir", C7c) bir bağ olarak anlam kazanır. | C7c, C7c~2, C16a |
| **Karar** | C11 ve C13'ün ağırlığı değişir: annesi kendi gerçeğini söylemişken Mert'in susması ya da gitmemesi başka bir şey olur. Yeni kart değil; mevcut kartların bağlamı. | C11a2 ("Neden hiç sormadın?" "Sen diyesin diye.") |

**İcat edilmemesi gerekenler:**
- Derya ile Mert'in C'de karşılaşması. Bible: "C'de onu hiç görmez, annesini tanır."
- Gülten'in "Mert'e beni gördüğünü söyleme. Bildiğimi de." isteğinin bozulması.
- Derya'nın annesiyle konuşmasının sahnelenmesi. Nevin sahneye çıkmaz; tepki yalnızca C16~2'deki gibi aktarılır.

**Hayatın adı (çalışma adı):** C·İLK SABAH ile C·BAVUL (C12: ameliyat bavul kapanırken söylenir).

**Değerlendirme [YORUM]:**
- Gerçek bir ayrı hayat olabilir, çünkü C'nin kimliği olan "ev, aynı oda, asıl gece" iki dalda da korunuyor; değişen, o odadaki gerçeğin sırası.
- Maliyeti yüksek: C'nin orta bölümü (dört kart çevresi) iki kez yazılır.
- C13 ile aynı anda büyürse dört C hayatı çıkar. Önerim: **önce yalnızca biri** (K-34).

### 3.2 A9 · Derya amirine gerçeği söyler (`d_a_told`)
**Bugün [KAYNAK]:**
- A9a: Banu Hanım: "Yapılandırma dilekçesi yaz. Bugün." A9b: "Ulaşılamadı."
- A11: Seçenek değişir: "Yapılandırma hakkınız var. Ben de bugün dilekçe verdim."
- A18~2: "Yapılandırma onaylandı. Annesine doğrusunu söyledi... 'Dekontları buldun demek.' Çeviri yirminci sayfada." ya da "İkinci ihtarname... on ikinci sayfada; artık geceleri uyuyamıyor."
- F4: Otuzuncu sayfa ya da on altıncı sayfa.

**Eksik [ÖLÇÜM]:** T1 ✗, T2 ◐, T4 ✗.
- Derya A'da yalnızca A7–A11 (H2) ve A18–A19 (H4) arasında görünüyor. H2 ile H4 arası ve H5 hiç yaşanmıyor.
- A9'un bütün sonucu tek ekranda (A18~2) ve finalde bir satırda.

**Ayrı hayat olması için:**

| Katman | Değişmesi gereken | Tohum |
| --- | --- | --- |
| **Olay** | Derya'nın 3. ve 5. haftaları kendi sahneleriyle yaşanmalı: yapılandırmalı bir hayat (uyku, çeviri ilerliyor) ya da ihtarnameli bir hayat (ikinci ihtarname, uykusuzluk, "Ulaşılamadı"nın sürmesi). | A9a, A9b, A18~2, A7 (teslim altıncı haftanın cuması) |
| **İlişki** | Derya ↔ Banu: tek sahnelik amir, bir müttefik olur ya da hiç bilmez. Derya ↔ annesi: "Hallettim" yalanı söner ya da sürer; yalnızca aktarılan cümlelerle. | A9a~2 ("Annen biliyor mu?" "Hallettim dedim."), A18~2 |
| **Karar** | Perşembe kararları (A19-T, A19-N, A19-B) başka bir Derya tarafından verilir: yalanı bitmiş ya da süren biri. Yeni kart gerekmez; büyürse kararın öncesindeki haftalar değişir. | 04 Z5; Bible Derya "Yalandan nefret ediyor ama her gün annesine yalan söylüyor." |

**İcat edilmemesi gerekenler:**
- Nevin sahnesi ya da yeni Nevin cümlesi. "Dekontları buldun demek" mevcut ve aktarılan tek satır olarak kalır.
- Disiplin sonucu: kovulma ya da bankada yeni bir olay. Bible yalnızca "disiplin konusu" diyor; sonucu yazılmamış.
- Banu'nun geçmişi.
- Çevirinin kabul edilip edilmediği. A'da kaynak teslim tarihini veriyor (H6 "Derya'nın çevirisi yarın teslim"), sonucu vermiyor.

**Hayatın yeri:** A9 A2'den sonra, ortak bölümde geliyor. Büyürse **iki A hayatının ikisinde de** bir alt dal açar (A·TAKSİ × A9, A·ARABA × A9). Bu, 3. belge §7'deki "Derya'nın ağacı" ile aynı iş. Önerim: A9 büyümesi Derya'nın ağacının A ayağı olarak ele alınsın, ayrı bir hayat çiftine dönüşmesin (K-34).

**Değerlendirme [YORUM]:** Hedefin üç ekseninde de (yıllar, ilişki, kimlik) en güçlü karar bu, ama bir hayatın değil Derya'nın kimliğini taşıyor. Ayrı hayat olabilmesi için A'nın yarı yarıya Derya'nın gözünden anlatılması gerekir. Bu, A'nın kimliğini ("Fren": hiçbir şey kırılmaz, küçük kapılar açılır) zorlayabilir (R29).

### 3.3 B13 · Mert Derya'ya söyler (`b_told`)
*Revizyon 9: Doğrulandı (14. belge §3). B13 ayrı hayat değil, farklı rol. Aşağıdaki tanık/aracı ayrımının sonraki haftalarda kaynakta tohumu yok; öneri geri çekildi (K-38).*
**Bugün [KAYNAK]:**
- **Sol:** Mert lobinin fotoğrafını çeker: boş koltuk, döner kapı, kitaba bakan kız. Otobüs geçer; kız başını kaldırmaz. "Fotoğrafı Kaan'a göndermez. Telefonunda kalır." [B13b] Derya gece üçte son sayfayı okur, numarayı yazar [B14b~2–3].
- **Sağ:** "Durakta. Daha gitmedi." Derya kitabı ve zarfı alıp çıkar. B14: "Baba." (dekontlar, "Otele dönerler", Mert 214'ün anahtarını verir) ya da yanında durur ("Hayırlı nöbetler kızım").
- B18~2: "Pazar günleri Sinop'tan bir telefon geliyor." (`d_b_named`)

**Eksik [ÖLÇÜM]:** T1 ✗. Selim her durumda cumartesi Sinop'a gider (Zaman Çizelgesi B H3 cumartesi). T3 ◐. B15–B17 iki dalda aynı.

**Ayrışmanın kaynağı Selim değil, Mert [YORUM]:**
- B'nin kimliği ekran: Mert'in ilk kez bir şeyi bitirmesi. B17'de *Lobi*'nin ikinci bölümü "masada çeviri yapan bir resepsiyonist, koltukta yaşlı bir adam, bir çocuk kitabı" ile yapılıyor.
- B13 Mert'in bu malzemeyle ilişkisini belirliyor:
  - **B·TANIK (sol):** Malzeme izinsiz çekilmiş bir fotoğraf. Mert onların hikâyesine dokunmadı; yalnızca kaydetti.
  - **B·ARACI (sağ):** Mert hikâyenin içindeydi. Bir cümleyle kızı babasına gönderdi, dört yıldır kimseye vermediği anahtarı verdi.
- Böylece B17 ("Kitabı çıkar. Onların." / "Kalsın, isimleri değiştir") iki hayatta başka bir soru olur: bir fotoğrafı mı kullanıyor, yoksa içinde olduğu bir geceyi mi?

**Ayrı hayat olması için:**

| Katman | Değişmesi gereken | Tohum |
| --- | --- | --- |
| **Olay** | B15–B17 (Kaan'ın gelişi, borç, oyun) Mert'in o gece ne yaptığını taşımalı. B·TANIK'ta fotoğraf var (B13b), B·ARACI'da anahtar ve 214 gecesi (B14a~2). | B13b, B14a~2, B17 |
| **İlişki** | Mert ↔ Derya: B·ARACI'da Derya "Nereden biliyorsun?" demez (B14); bir yabancının sözüne güvenir. B·TANIK'ta aralarında yalnızca bir masa. Mert ↔ Kaan: fotoğraf "Kaan'a göndermez"; büyürse bu, B17'de Kaan'ın "Nereden buldun?" sorusunun cevabı olur. | B14, B13b, B17~2 |
| **Karar** | B17 iki hayatta aynı kart, başka ağırlık. Derya tarafında B18'in arka planı: pazar telefonları ya da yalnızca bir numara. | B17~2, B18~2 |

**İcat edilmemesi gerekenler:**
- Derya'nın oyunu öğrenmesi. Zaman Çizelgesi §5: "Oyundaki Deniz'in kendisi olduğu: Derya hiç öğrenmez."
- Romantik bir bağ. Bible: "Romantik bir bağ yok."
- Selim'in şehirde kalması.
- Mert'in 214 gecesine tanıklığı. Kaynak yalnızca anahtarı veriyor.

**Hayatın adı (çalışma adı):** B·TANIK ile B·ARACI.

**Değerlendirme [YORUM]:**
- B'nin kimliğini (ekran, bitirmek) koruyarak ayrışan tek yol bu.
- B'de iki ayrı hayat Derya'nın değil, Mert'in yazarlığının iki ahlakı olur. Bu da oyun-içinde-oyun katmanına (5. belge, K-18: otel kapısında Deniz ve Sadık ya da anahtar deliği) doğrudan bağlanır.

### 3.4 Üç adayın karşılaştırması

| | C7 | A9 | B13 |
| --- | --- | --- | --- |
| Değişen kim? | Mert ve Gülten (ev) | Derya | Mert (yazar) |
| Kalan hafta | 3 hafta (H1 → H3) | 3–4 hafta (H2 → H6) | 2–3 hafta (H3 → H6) |
| En güçlü eksen | İlişki | Yıllar, ilişki, kimlik | Kimlik |
| Kaynak sınırı | Derya–Mert karşılaşmaz; Nevin aktarılır | Nevin aktarılır; disiplin sonucu yazılmamış | Derya oyunu öğrenmez; Selim gider |
| Hayatın kimliğini korur mu? | Evet (ev) | Kısmen: A Mert'in hayatı | Evet (ekran) |
| Yaklaşık yeni ekran [TAHMİN] | 10–14 | 8–12 (her A hayatında) | 6–10 |
| Önerdiğim sıra (K-34) | 2 | 3 (Derya'nın ağacıyla) | 1 |

---

## 4. Reddedilen yapay dallar
Bu fikirler bir hayatı "farklı" göstermek için çekici, ama kaynakta karşılıkları yok ya da kaynakla çelişiyorlar.

| Fikir | Neden reddedildi |
| --- | --- |
| B ya da C'de Selim'in şehirde kalması | Bible §3.8 ve Zaman Çizelgesi: kaza → ehliyet → Sinop. Selim'in kalması yalnızca A·TAKSİ'ye ait. |
| B·Yalnız (oyunun tek kişilik olması) | B16b: "Ama oyun ikimizin." |
| B'de Mert'in ameliyata gitmesi (B6'dan) | B6a~2: "— Geleyim." "— O bacakla mı? Sen işine bak." |
| C'de Mert'in oyunu yazması (C10'dan) | Bible §4: "Oyunu yazmaz." F3: Kaan dosyayı Bora'yla gönderir. |
| C'de Derya ile Mert'in karşılaşması | Bible: "C'de onu hiç görmez, annesini tanır." |
| Nevin'in sahneye çıkması ya da yeni Nevin cümlesi | V-19 ve sabit kural |
| A·TAKSİ'de Hatice ya da Sinop | Kaynakta yok; Selim gitmiyor (Bible §3.8). |
| A·TAKSİ'de kitabın durakta verilmesi | 04 Z4: "Selim'de kalır." Verip vermediği yazılmamış. |
| Hastane gecesinin (Derya dört yaşında) açılması | Bible §3.9: "Oyunda yok. Yalnızca yazar bilir." |
| Mert'in direği ya da taksinin Selim'i kurtardığını öğrenmesi | Zaman Çizelgesi §5: "Herkes" öğrenmez. |
| Derya'nın Sinop'a gitmesi | Kaynakta yok. |
| Bir hayatı ayırmak için yeni bir kişi (yolcu, komşu, yeni iş arkadaşı) | Kadro dışı; hiçbir kaynak satırına dayanmıyor. |
| Banu Hanım'a geçmiş, Derya'ya disiplin cezası | Bible yalnızca "disiplin konusu" diyor. |
| A'nın ortak bölümüne (A7–A14) iki hayatı ayırmak için içerik eklemek | Ayrışma kaynakta zaten perşembelerde. Ortak bölüm ayrışmanın yeri değil. |
| D·MASA ve E·YOL'u yeniden açmak | V-8: beklemede, senin kararınla. |
| C13b açığını kapatmak | Senin kararınla açık (R13). |

---

## 5. Her hayatın kendi hikâyesi
Bir hayatın kimliği, sonundan önce bütün haftalarında hissedilmeli. Bu tablo yeni metin değil, mevcut metnin özeti.

| Hayat | Tek cümle | Yeri | Taşınan nesne | Tanık | Hiç öğrenilmeyen |
| --- | --- | --- | --- | --- | --- |
| **A·TAKSİ** | Yan yana, görmeden. | Durak | Arabanın anahtarı | Mert, pencereden | Taksinin bir direği önlediği |
| **A·ARABA** | Emanet. | Lobi, çekmece, telefon | Kitap | Mert, taşıyıcı olarak | Direk; bankadaki ses ile kitaptaki adın aynı kişi olduğu |
| **B** | Başkasının gecesinden bir oyun. | Masa ve ekran | Lobinin fotoğrafı ya da 214'ün anahtarı | Mert, yazar olarak | Annesinin Nuri'den öğrendiği; Deniz'in Derya olduğu |
| **C** | Aynı oda, asıl gece. | Ev | Laptop çantası (kapalı) | Gülten | `¬c_confessed`: Mert annesinin bildiğini |

**Büyüme adaylarının kimlik cümlesi (çalışma) [ÖNERİ]:**
- C·İLK SABAH / C·BAVUL: Bilinen bir pazartesiye doğru ya da bilinmeyen bir pazartesiye doğru.
- C·ESKİŞEHİR / C·OTEL: Annesinin evinde ya da masasının dışında.
- B·TANIK / B·ARACI: Kaydeden ya da içinde olan.
- A9 (Derya'nın ağacı): Yalan biten ya da süren bir ay.

**Kural [ÖNERİ]:** Büyüyen her hayat, ana hayatın kimlik cümlesini bozmadan kendi cümlesini taşır. C'nin büyümeleri ev olarak, B'ninkiler ekran olarak kalır.

---

## 6. Tekrar oynama ilkesi: bambaşka insanlar, sorunlar, olaylar

### 6.1 Bugün [ÖLÇÜM · KAYNAK]
| Çatal | Başka insanlar | Başka sorunlar | Hiç yaşanmamış olaylar |
| --- | --- | --- | --- |
| **A2** | ✔ Eşleşmeler: Selim–Derya ya da Mert–Derya. Hatice'nin sesi yalnızca A·ARABA'da. | ✔ Tanımak ya da bırakmak | ✔ Otobüs, durakta dört perşembe, "Kızım, gelen 74 mü?" ya da direk, sargı, kitap, telefon |
| K3 (Ç3) | ✔ Kök: A, B, C'nin kadrosu ayrışır | ✔ | ✔ |
| C7 | ◐ Gülten–Derya bağı | ◐ | ◐ Bir sahne ve aktarılan satırlar |
| C13, B13, A9 | ✗ Bugün | ◐ | ◐ 1–3 ekran |

**Dürüst sonuç:**
- Kollar içinde ilkeyi bugün yalnızca A2 tam karşılıyor.
- Kadro sekiz kişi. "Bambaşka insanlar" bu oyunda yeni kişiler değil:
  - aynı kişilerin başka eşleşmeleri;
  - yalnızca adı geçen kişilerin sahneye çıkması.

### 6.2 Büyürse [ÖNERİ]
| Aday | Sahneye çıkabilecek, kaynakta adı geçen kişi | Başka sorun | Başka olay |
| --- | --- | --- | --- |
| C13 | Nermin teyze (B6, C13b~2) | Ameliyat haftası ya da dışarıdan bakılan masa | Ameliyat günü, ya da otelin önünden geçişler |
| B13 | — (Derya ve Selim, başka bir yakınlıkta) | Gerçek bir geceyi oyuna koymak | 214'ün anahtarı ya da bir fotoğraf |
| C7 | Gülten, başka bir sırayla | Sır sahibi değişir | Üç hafta, bilinen bir ameliyatla |
| A9 | Banu Hanım (A9a) | Borç ve çeviri | Derya'nın haftaları |

**Sınır:** Nermin teyze ve Banu Hanım'ın sahneye çıkması Bible'a birer karakter satırı eklenmesini gerektirir. Bugün Bible'da yoklar. Bu, Faz 4'te ayrı bir onaydır (R26).

---

## 7. Yeni mimari önerileri ve riskler

### 7.1 Mimari [ÖNERİ · Faz 2'de uygulanır; JSON değişmez]
| # | Öneri | Ayrıntı |
| --- | --- | --- |
| **M1 · Hayat birinci sınıf varlık** | Ağaçta dal = hayat. Hayat, mevcut bayraklardan türetilen bir kayıt: `{kol, çatal_kartı, seçenek, ad, kimlik_cümlesi}`. | Bugün: A·TAKSİ = (A, A2, sol: `a_taxi`), A·ARABA = (A, A2, sağ), B, C. Veri `tree_manager`'da, hikâye JSON'unda değil. Büyüyen hayat eklendiğinde yeni bir kayıt gelir; eskiler değişmez. |
| **M2 · Ortak bölüm işareti** | Çataldan sonra iki hayatın aynı yaşadığı aralık (A7–A14) ağaçta tek bir gövde parçası olarak çizilir. | Oyuncu bu aralığın iki hayatta aynı olduğunu görür; "buradan" A2'den başlatır; hatırlanan ekran (K-12) bu aralıkta kullanılır. |
| **M3 · Hayat, son ve kararın ayrılması** | Ağaçta üç düzey: hayat (dal), son (uç; K-31 eksenleri), karar (dalın üstünde nokta). | Sonlar hayatlara aittir. F4'teki "Uyudun mu kızım?" gibi iki hayatta aynı olan bir son, iki ayrı uçtur. |
| **M4 · Büyüme sözleşmesi** | Bir aday ancak şu koşullarla ayrı hayat olarak ağaca girer: T1–T6'dan en az beşini geçer; çatal sonrası ekranların ≥ %50'si kardeşinden ve en yakın benzerinden (C·ESKİŞEHİR için A14) farklıdır; her yeni olay için kaynak satırı gösterilir; §4'teki reddedilenlerden birine dokunmaz; bir kimlik cümlesi taşır. | 3. belge §7'deki ölçütün (≥ %50) yerine geçer ve onu genişletir. K-28'in dört ölçütünü kapsar. |
| **M5 · Final sayımı** | Değişmez. Final triptiği kol başına okur (K-11). A·TAKSİ ve A·ARABA aynı kolun iki hayatıdır; F1 bugün de `a_taxi` okuyor. | Yeni bayrak yok. |
| **M6 · Denetim** | `tree_check.py` (Faz 2) her hayat için yalnızca o hayatta bulunan ekran oranını ve kaynak sabitlerini denetler: B ve C'de Selim gider; C'de laptop açılırsa yalnızca C10a; Derya oyunu öğrenmez. | Büyüyen hayat bu sabitleri bozarsa test kırılır. |

### 7.2 Riskler
| # | Risk | Önlem |
| --- | --- | --- |
| **R24** | **Kopya:** C·ESKİŞEHİR, A13'ün Eskişehir dalına ve E·YOL'a benzer. | M4: A14'e karşı ≥ %50 fark. Ayırıcılar kaynakta (alçı, birlikte yolculuk, C11). |
| **R25** | **C13b açığına dokunmak:** C·OTEL'in tanıklığı okunamayan satıra dayanıyor. | C13 büyümesi, C13b kararıyla birlikte senin onayına gelir. O zamana kadar açık kalır. |
| **R26** | **Bible'a yeni karakter satırı:** Nermin teyze, Banu Hanım. | Yalnızca kaynakta adı geçen kişiler; Faz 4'te ayrı onay. Nevin hariç. |
| **R27** | **Kaynak sabitlerinin aşınması:** büyüme baskısıyla Selim'in kalması, Derya'nın oyunu öğrenmesi gibi. | §4 listesi ve M6 denetimi. |
| **R28** | **Ortak bölüm yorgunluğu:** A·TAKSİ ile A·ARABA arasında A7–A14 aynı. | M2, K-12, "buradan". Ortak bölüme içerik eklenmez. |
| **R29** | **Hayat sayısının yeni hedefe dönüşmesi** (R22'nin hayat düzeyindeki karşılığı). Ayrıca büyümelerin kolun kimliğini bozması: A9'un A'yı Derya'nın hikâyesine çevirmesi. | Önce tek büyüme (K-34). Kimlik cümlesi kuralı (§5). A9 Derya'nın ağacı içinde. Ağaç hayat sayısı göstermez (K-09). |

Önceki riskler sürüyor; özellikle R1 (kapsam), R2 (yeniden oynamada tekrar) ve R13 (C13b).

---

## 8. Onay bekleyen kararlar

| # | Karar | Önerim | Seçenekler |
| --- | --- | --- | --- |
| **K-32** | Ayrı hayata büyümenin ölçütü | **(a)** A2'den çıkarılan altı test (T1–T6) ve M4 büyüme sözleşmesi. | (b) Yalnızca 3. belge §7'deki ≥ %50 ölçütü. |
| **K-33** | 3. belge §7'deki büyüme listesinin düzeltilmesi | **(a)** B16 "B·Yalnız/B·Ekip" geri çekilir ("farklı son: kimlik" olarak kalır). C13 (C·ESKİŞEHİR / C·OTEL) en güçlü C adayı olarak işaretlenir. A13 · 04:10 ve Derya'nın ağacı aynen kalır. | (b) Liste olduğu gibi kalır. |
| **K-34** | Faz 4 büyüme sırası | **(a)** Tek seferde tek büyüme: 1) B13 (B·TANIK / B·ARACI), 2) C7 ya da C13'ten yalnızca biri, 3) A9 Derya'nın ağacıyla. Her biri ayrı onay. | (b) Önce C13. (c) Sıra senin. |
| **K-35** | Mimari | **(a)** M1–M6 Faz 2'ye alınır: hayat ağaç varlığı olarak bayraklardan türetilir, ortak bölüm işaretlenir, JSON değişmez. | (b) Faz 2'de yalnızca M1 ve M3; M2, M4 ve M6 Faz 4'te. |

**Bu belgede yapılmayanlar:** Yeni sahne metni, yeni karakter satırı, yeni bayrak ya da JSON değişikliği yok. C13b açığı açık. D ve E beklemede.
