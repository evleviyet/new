# 20 · Faz 1b Düzeltmeleri: Ö-3 (K4) ve Ö-5 (B9)

*Revizyon 14–16 · Durum: Ö-3′ **onaylandı** (V-51). Ö-5′ ve Ö-5″ onaylanmadı (V-52); §4'teki gerekçe geri çekildi. Ö-5‴ (b) **onaylandı** (V-53). Nihai durum: [21. belge](FAZ_1B_NIHAI_DURUM.md).*

Bu belge yalnızca öneridir.
- `06_SCENES.md`, JSON, kod, oyun verisi, Story Bible, görsel ve ses değişmedi.
- Ö-1, Ö-2, Ö-4, Ö-6 ve Ö-7 onaylandı (V-50). Bu belge onlara dokunmaz ve onlar için değişiklik önermez.
- Yalnızca Ö-3 ve Ö-5'in eski ve yeni tam metinleri ile değişiklik gerekçeleri burada.

**İşaretler:** [KAYNAK] mevcut metin · [ÖLÇÜM] önerilen metinler üzerinde sayım ya da benzetim · [YORUM] çıkarım · [ÖNERİ] onay bekleyen metin. **Kalın** satırlar yeni ya da değişen satırlardır.

---

## 1. Ö-3 · K4: telefonun konumu

### 1.1 Sorun [KAYNAK]

- K3 kartı: "Telefon şarjda. Kask kapının yanında."
- K3 ◀ etiketi: "Kask, anahtar, kapı". Telefon sayılmıyor.
- K4 (Ö-3): ③ akışında (söz + kask) "Telefon titrer." Telefonun Mert'in yanında olduğu varsayılıyor ama hiçbir ekranda alınmıyor.
- ② ve ④'te (Nuri'ye yaz) boşluk yok. Telefon K3a'da zaten Mert'in elinde (onaylı Ö-2).

Boşluk yalnızca K3'ün sol tarafında. Bu taraf hem ①'de (kıl payı) hem ③'te (kaza) seçilir.

### 1.2 Öneri [ÖNERİ]

Telefon, Mert'in kapıdan çıkarken her gece aldığı şeylerin arasına eklenir. Yeni sahne ya da açıklama yok; mevcut etikete tek kelime eklenir.

**Eski: K3** [KAYNAK]
> **[K3] KART · Geç kaldın**
> Vardiya 23:00'te başladı. Nuri Bey masada, paltosu üstünde, bekliyor.
> Telefon şarjda. Kask kapının yanında.
>
> - ◀ **Kask, anahtar, kapı** ⇢ K4
> - **Nuri Bey'e yaz** ▶ → `k_texted` ⇢ K3a

**Yeni: K3**
> **[K3] KART · Geç kaldın** ✎
> Vardiya 23:00'te başladı. Nuri Bey masada, paltosu üstünde, bekliyor.
> Telefon şarjda. Kask kapının yanında.
>
> - ◀ **Telefon, kask, anahtar, kapı** ⇢ K4
> - **Nuri Bey'e yaz** ▶ → `k_texted` ⇢ K3a

**K4: Ö-3'teki metin aynen kalır**
> **[K4] ARA SAHNE · 23:39** ✎
> Islak asfalt. Otogarın ışıkları.
> Kavşakta ışık sarı.
> *Geçerim,* der Mert. Gaz verir.
> ⟨k_promised ≠ k_texted⟩ Telefon titrer.
> Soldan bir far. Çok yakın.
>
> `sfx: korna yarıda kesilir, ardından tam sessizlik`
>
> ⇢ ⟨k_promised ≠ k_texted⟩ B1 · değilse A0

**Değişen tek şey:** K3'ün sol etiketine "Telefon," eklenmesi. K4'ün metni, koşulu ve dallanması 19. belge §4'teki gibi kalır.

### 1.3 Gerekçe

- **Ne zaman ve nasıl:** Mert telefonu, kapıdan çıkarken kask ve anahtarla birlikte şarjdan alır. Boşluk, olduğu anda kapanır.
- **Doğal:** Etiket zaten Mert'in her gece aynı sırayla yaptığı bir alışkanlık listesi. P9'a göre telefon her gece yanında: "Saat 04:10'u geçince çevirir, her gece." [KAYNAK]. K3'ün gövdesi telefonla kaskı yan yana zaten anıyor. Etiket artık ikisini de topluyor.
- **Kısa:** Tek kelime. Yeni satır, sahne ya da açıklama yok.
- **Kazayı önceden ele vermez:**
  - Sol taraf hem ①'e (kıl payı, titreşim yok) hem ③'e (kaza, titreşim) gider. Etiket iki sonuçta da aynı, dolayısıyla hiçbir şey işaret etmez.
  - Sağ taraf da telefonu kullanır ("Nuri Bey'e yaz"). İki tarafta da telefon Mert'in yanında; aralarındaki fark telefonun alınıp alınmaması değil, kime ne yazıldığı.
- **Titreşimi neden olarak göstermez:** K4'ün sırası değişmez. "*Geçerim,* der Mert. Gaz verir." titreşimden önce gelir. Mert'in telefona baktığı hiçbir yerde yazılmaz.

**Değerlendirilip seçilmeyenler:**

| Seçenek | Neden değil |
| --- | --- |
| K4'te "Telefon titrer." yerine "Cebindeki telefon titrer." | Telefonun nerede olduğunu söyler ama ne zaman alındığını söylemez. Kazadan hemen önce dikkati telefona çeker. |
| K4'ün başına koşulsuz "Telefon cebinde." | Kazadan bir satır önce telefonu öne çıkarır. İlk oyunda bir uyarı gibi okunur. |
| K3'e ya da K4'e ayrı bir satır ("Telefonu şarjdan çeker.") | Ekran ve dikkat ekler. Etiket aynı işi tek kelimeyle görüyor. |
| Hiçbir şey yapmamak (19. belge §4.5'teki önerim) | Senin istediğin süreklilik boşluğu kalır. |

### 1.4 Dört akış [ÖLÇÜM: scratchpad benzetimi]

| Söz | K3 | Telefon nereden geliyor? | K3a | K4 titreşimi | Sonraki | Titreşimin kaynağı ekranda nerede? |
| --- | --- | --- | --- | --- | --- | --- |
| — | ◀ | K3 etiketi: telefonu alır | — | yok | A0 | — |
| — | ▶ | K3a: elinde (fotoğraf, iki gri tik) | 28 kelime | var | B1 | K3a: okunmamış fotoğraf |
| ✓ | ◀ | K3 etiketi: telefonu alır | — | var | B1 | K1b: Kaan bekliyor; K3 ◀: kimseye yazmadan çıktı |
| ✓ | ▶ | K3a: elinde; Kaan'ın cevabı kapıda | 27 kelime | yok | A0 | K3a'da titreşim zaten geldi |

- Dört akışta da telefon Mert'in yanında ve nasıl yanına geldiği ekranda görülüyor.
- Telefonu almak tek başına hiçbir sonucu belirlemiyor: ① ve ③'te aynı etiketle alınıyor, biri kıl payına biri kazaya çıkıyor.
- Sonraki ekranlar değişmiyor: A4'teki ve B1'deki `k_texted` satırları, C2'nin iki okuması (19. belge §6).

**Kelime sayısı:** K3 gövde ve etiketlerle 20 → 21. K4: 17 (titreşim yok) / 19 (titreşim var). Sınır 70.

### 1.5 Etkisi

- **Yeni bayrak:** Yok. **Yeni ekran:** Yok.
- **Uygulamada:** `06_SCENES.md`'deki K3 etiketi ve JSON'daki aynı `label` alanı. Kart kararının kendisi (`K3`, sol/sağ) değişmez. Bu yüzden karar günlüğü ve kayıt göçü etkilenmez (18. belge §6).

---

## 2. Ö-5 · B9: avans ve bordro

### 2.1 Sorun

- 19. belgede (Ö-5) "— Veririm. Bordroya yazıyorum." ile "Otelin maaşları kendi şubesinden yatıyor." arasında bağ kurulmamış. Bordronun neden bir bankaya, o bankanın neden Derya'nın bankası olduğu söylenmiyor.
- "Kendi şubesi" de yanlış anlaşılabiliyor. Bible'a göre Derya bir şubede gişede çalışmıyor. Tahsilat hattında çalışıyor ve **ekibi Otogar şubesinin portföyünü arıyor: esnaf, şoförler, otel çalışanları. Otel Lale'nin maaşları da bu şubeden yatar** [KAYNAK Bible, Derya; 06 A7 aynı cümleyi kuruyor].
- "Bunu biliyor." satırı ileride bir şey olacağını ima ediyor. Liste'yi önceden haber verme riski var.

### 2.2 Eski ve yeni tam metin

**Eski: Ö-5** (19. belge §7)
> **[B9] METİN · Görüşme** ✎
> — Gündüz ne iş yapıyorsun?
> — Bankada. Tahsilat.
> — Gündüz çalışan gece duramaz.
> — Üç ay durur. Borcum var.
> Nuri Bey kimliğine uzun bakar.
> — Kılıç.
> — Yaygın soyadı.
> — Öyle. Perşembe istemezsin herhalde.
> — Perşembe olur.
> — Bir aylık avans verebilir misiniz?
> — Veririm. Bordroya yazıyorum.
> Gecikmiş taksitler doksan gün dolmadan kapanacak. Eve zarf gelmeyecek.
> Otelin maaşları kendi şubesinden yatıyor. Bunu biliyor.
> Bankaya söylemeyecek. İkinci iş yasak.

**Yeni: Ö-5**
> **[B9] METİN · Görüşme** ✎
> — Gündüz ne iş yapıyorsun?
> — Bankada. Tahsilat.
> — Gündüz çalışan gece duramaz.
> — Üç ay durur. Borcum var.
> Nuri Bey kimliğine uzun bakar.
> — Kılıç.
> — Yaygın soyadı.
> — Öyle. Perşembe istemezsin herhalde.
> — Perşembe olur.
> **— Bir aylık avans verebilir misiniz?**
> **— Veririm. Bordroya yazıyorum; maaşlar Yıldız Bank otogar şubesinden.**
> **Derya'nın ekibi o şubenin müşterilerini arıyor; otel çalışanlarını da.**
> **— Olur.**
> **Taksitler doksan gün dolmadan kapanacak; eve ihtarname gelmeyecek, annesi öğrenmeyecek.**
> Bankaya söylemeyecek. İkinci iş yasak.

İlk dokuz satır ve son satır kaynakta zaten var [KAYNAK B9]. Avans isteği ile Nuri'nin "Veririm. Bordroya yazıyorum" cevabı korunuyor.

### 2.3 Değişiklik gerekçeleri

| Satır | Eski | Yeni | Neden |
| --- | --- | --- | --- |
| Nuri'nin cevabı | "Veririm. Bordroya yazıyorum." | "…; maaşlar Yıldız Bank otogar şubesinden." | **Bordro → banka** bağı Nuri'nin ağzından, işe alınan birine söylenen sıradan bir bilgi olarak kurulur. Banka ve şube Bible'daki ve Otel Lale kaydındaki olgu [KAYNAK]. |
| İlişki satırı | "Otelin maaşları kendi şubesinden yatıyor." | "Derya'nın ekibi o şubenin müşterilerini arıyor; otel çalışanlarını da." | **Banka → Derya'nın işi** bağı. "Kendi şubesi" yerine Bible'daki gerçek ilişki: Derya'nın ekibinin aradığı portföy. Cümle 06 A7'deki "esnaf, şoförler, otel çalışanları" ile aynı [KAYNAK]. |
| Derya'nın kararı | "Bunu biliyor." | "— Olur." | Derya ilişkiyi duyduktan sonra kabul eder. Bilerek karar verdiği görülür, ama ileride ne olacağı ima edilmez. |
| Sonuç | "Gecikmiş taksitler doksan gün dolmadan kapanacak. Eve zarf gelmeyecek." | "Taksitler doksan gün dolmadan kapanacak; eve ihtarname gelmeyecek, annesi öğrenmeyecek." | "Zarf" yerine Bible ve A18'deki kelime: ihtarname [KAYNAK]. Annesinin bilmediği kurgusu açıkça korunur. |

**Bağlantının zinciri artık ekranda:**
1. Bordro, maaşın bankadan yatması demek (Nuri).
2. O banka, Derya'nın bankası; o şube, Derya'nın ekibinin aradığı şube (anlatıcı).
3. Derya kabul eder ("Olur.").
4. Avans taksitleri kapatır; annesi bir şey öğrenmez (sonuç).
5. İkinci işi bankaya söylemez (kaynaktaki son satır).

### 2.4 Liste'yi önceden açık etmiyor

- B9'da "liste", "ad", "görünmek", "Banu" ya da "ortaya çıkmak" yok.
- Ekran yalnızca bir ilişki kurar: maaş, Derya'nın ekibinin aradığı şubeden geçecek.
- Bu ilişkinin bir gün ne getireceğini söylemez. Eski metindeki "Bunu biliyor." ima ediyordu; kaldırıldı.
- [YORUM] Oyuncu B14c'de listeyi gördüğünde bağı B9'dan kurabilir. Liste bir rastlantı gibi değil, önceden kurulmuş bir ilişkinin sonucu gibi okunur.

### 2.5 Annesi hâlâ bilmiyor

- B9: "eve ihtarname gelmeyecek, annesi öğrenmeyecek." Annesi ne borcun gecikmesini ne gece işini öğrenir.
- Onaylı ekranlarla uyum:
  - B14d (Ö-6): "Annesine de böyle diyor." [onaylı];
  - B18a: "Annesini arar: 'Bir otelde çalışıyorum.' … — Hangi otel?" [KAYNAK]. Annesi gece işini ilk kez burada ve yalnızca `d_stayed` ise öğrenir;
  - 0.2 §6.2: "Annesi yine bilmez." [KAYNAK].
- Yeni bir Nevin sözü ya da eylemi yok (V-19).

### 2.6 Karakter tutarlılığı

- **Derya** [KAYNAK Bible]: Tahsilatta çalıştığı için 90 gün sınırını da maaşların hangi şubeden geçtiğini de bilen biri. "Olur." kısa ve kararlı; B9'daki "Perşembe olur." ile aynı ses.
- **Nuri** [KAYNAK B9, A4, C16]: Az konuşur, sessizce korur. Avansı sorgusuz verir; maaşın nereden yattığını bir işverenin sıradan bilgisi olarak söyler.
- **Yeni olgu yok:** Yıldız Bank, Otogar şubesi, ekibin portföyü ve otel maaşları Bible'da ve 04 Nedensellik Haritası'nda var [KAYNAK]. Bordro ve avans 19. belgedeki onaylı yön (K-26, V-20).

### 2.7 Bayrak bileşimleri [ÖLÇÜM: scratchpad benzetimi]

B9'da koşullu satır yok. Önceki ve sonraki ekranlarla uyum:

| Önce: B8 | B9 | Uyum |
| --- | --- | --- |
| ⟨`k_texted`⟩ ② akışı: kapıdaki ilan, cumartesi | aynı metin | ✓ |
| ⟨¬`k_texted`⟩ ③ akışı: tezgâhtaki ilan, pazar | aynı metin | ✓ |

| `d_b_owned` | `d_stayed` | B14c–e (onaylı) | B18 kurulumu (onaylı) | F4 (onaylı) | B9 ile uyum |
| --- | --- | --- | --- | --- | --- |
| — | — | "Hallettim."; yalan bir hafta | liste yeniden, soru yok | Son perşembesi. Bankaya adını bir liste söyledi. | ✓ |
| — | ✓ | aynı | aynı | Kadrolu. … bir liste söyledi. | ✓ |
| ✓ | — | "Benim."; ay sonuna kadar tek iş | süre ay sonunda | Son perşembesi. … kendisi söyledi. | ✓ |
| ✓ | ✓ | aynı | aynı | Kadrolu. … kendisi söyledi. | ✓ |

- `d_b_named` yalnızca B18'deki pazar telefonu satırını ekler. B9 ile ilgisi yok.
- B14c'nin onaylı metni ("Otel Lale'nin maaş listesi şubeye gelir.") B9'daki yeni ilişkiyle örtüşür. Onaylı metinde değişiklik gerekmez.
- B9 yalnızca B kolunda. C3c değişmez [KAYNAK].

**Kelime sayısı:** Kaynaktaki B9 34; 19. belgedeki Ö-5 58; yeni Ö-5 **67**. Sınır 70.

---

## 3. Onayına sunulanlar

| # | Öneri | Seçenekler |
| --- | --- | --- |
| **Ö-3′** | K3'ün sol etiketi "Telefon, kask, anahtar, kapı"; K4 19. belgedeki gibi (§1) | (a) Onay. (b) Değişiklikle. |
| **Ö-5′** | B9'un yeni metni (§2) | (a) Onay. (b) Değişiklikle. |

- İki öneri birbirinden bağımsız. Ayrı ayrı onaylanabilir.
- Onay metinler içindir. `06_SCENES.md` ve JSON'a uygulamak, K-52'ye göre Kavşak'ın kaldırılmasıyla birlikte, ayrıca onayını bekler (V-46, V-48).

---

## 4. Ö-5″ · B9: Derya listeyi nasıl görüyor? (Revizyon 15)

*Durum: **onaylanmadı, geri çekildi** (V-52). Gerekçe kaynakta olmayan bir banka işleyişine dayanıyordu; bkz. §5. Kayıt için duruyor.*

### 4.1 Çözülen boşluk

Ö-5′, ekibin otogar şubesinin müşterilerini aradığını söylüyordu. Ama bu, otelin **maaş listesinin** neden Derya'nın ekibine geldiğini açıklamıyordu. Onaylı B14c'de liste şubeye gelir ve Banu Hanım onu Derya'nın masasına bırakır (Ö-6).

**Gerekçe: tahsilat ekibi maaş listeleriyle çalışır** [YORUM, kaynağa dayalı]:
- Ekip, otogar şubesinin müşterilerini arar: esnaf, şoförler, otel çalışanları [KAYNAK A7, Bible].
- Otel Lale'nin maaşları bu şubeden yatar [KAYNAK Bible: Derya ve Otel Lale].
- Ekibin kayıtları borçlunun işyerini zaten gösteriyor: "*AYDIN, MERT. … İşyeri: Lale Turizm.*" [KAYNAK A10]. Yani ekip, şubeden maaş ödeyen kurumların bilgisiyle çalışıyor.
- Tahsilatçı, maaşı yatan borçluyu maaş günü arar: ödeme gücünün olduğu gün. Bunun için şubeye gelen maaş listelerine bakar. Bu bir iş rutini; yeni bir olay ya da kişi değil.
- Banu Hanım ekibin amiri [KAYNAK A9a]. Listeyi ekibe dağıtan o. B14c'deki hareketi ("listeyi onun masasına bırakır") bu rutinin sıradan bir parçası olur.

### 4.2 Tam metin

**[B9] METİN · Görüşme** ✎
> — Gündüz ne iş yapıyorsun?
> — Bankada. Tahsilat.
> — Gündüz çalışan gece duramaz.
> — Üç ay durur. Borcum var.
> Nuri Bey kimliğine uzun bakar.
> — Kılıç.
> — Yaygın soyadı.
> — Öyle. Perşembe istemezsin herhalde.
> — Perşembe olur.
> **— Bir aylık avans verebilir misiniz?**
> **— Veririm. Bordroya yazıyorum; maaşlar Yıldız Bank otogar şubesinden.**
> **Derya'nın ekibi o şubenin borçlularını maaş listelerine bakarak, maaş günü arar.**
> **— Olur.**
> **Taksitler doksan gün dolmadan kapanacak; eve ihtarname gelmeyecek, annesi öğrenmeyecek.**
> Bankaya söylemeyecek. İkinci iş yasak.

**Ö-5′'e göre tek fark:** "Derya'nın ekibi o şubenin müşterilerini arıyor; otel çalışanlarını da." satırının yerine "Derya'nın ekibi o şubenin borçlularını maaş listelerine bakarak, maaş günü arar." gelir. Avans isteği, Nuri'nin kabulü, "— Olur." ve annesiyle ilgili satır aynen kalır.

**Kelime sayısı** [ÖLÇÜM]: 69. Sınır 70. B9'da koşullu satır yok; her akışta aynı.

### 4.3 Nedensellik

| Halka | Ekran | Ne olur |
| --- | --- | --- |
| 1 | B8 [KAYNAK] | Üç taksiti gecikmiş kredi; kapıdaki ilan (`k_texted`) ya da tezgâhtaki ilan (¬`k_texted`). |
| 2 | B9: avans | Derya avans ister; Nuri verir ve onu bordroya yazar. |
| 3 | B9: banka | Bordrolu maaş, Yıldız Bank otogar şubesinden yatar (Nuri). |
| 4 | B9: rutin | Derya'nın ekibi o şubenin borçlularını, maaş listelerine bakarak, maaş günü arar (anlatıcı). |
| 5 | B9: karar | Derya kabul eder: "— Olur." |
| 6 | B9: sonuç | Avans taksitleri 90 gün dolmadan kapatır. Eve ihtarname gelmez; annesi öğrenmez. A'daki "kendi dosyası" (A8–A9) B'de hiç açılmaz [YORUM]. |
| 7 | B14c (onaylı Ö-6) | Dördüncü hafta, ay sonu maaşı: Otel Lale'nin maaş listesi şubeye, oradan ekibe gelir. Banu Hanım listeyi dağıtırken satırı görür ve Derya'nın masasına bırakır. |

**Neden Derya "Olur." der?** [YORUM] Rutin borçlular içindir. Avans taksitleri kapatınca Derya borçlu olmaktan çıkar; kendi adını aranacaklar arasında beklemez. Ama maaş listesinde borçlular değil, bütün çalışanlar yazar. Ekran bunu söylemez. Derya'nın bu ayrımı görmezden gelmesi, onun "Hallettim" diyen tarafıyla tutarlı.

### 4.4 Liste'yi önceden ele vermiyor

- B9 genel bir iş rutinini anlatır. Otel Lale'nin listesinden, Derya'nın adından ya da Banu'dan söz etmez.
- Rutin borçlularla ilgilidir. Avansla borcu kapanan Derya'yı ilgilendirmiyormuş gibi okunur. Bu yüzden ilk okumada bir tehlike işareti değildir.
- [YORUM] Oyuncu B14c'de listeyi gördüğünde bağı B9'dan kurabilir. Liste bir rastlantı gibi değil, Derya'nın her gün içinde çalıştığı bir rutinin sonucu gibi okunur.

### 4.5 Annesi hâlâ bilmiyor

- "Eve ihtarname gelmeyecek, annesi öğrenmeyecek." Annesi ne gecikmeyi ne gece işini öğrenir.
- Onaylı B14d (Ö-6): "Annesine de böyle diyor." B18a [KAYNAK]: annesi gece işini yalnızca `d_stayed` ise ve yalnızca "Bir otelde çalışıyorum" olarak öğrenir; "Hangi otel?" açık kalır.
- Yeni bir Nevin sözü ya da eylemi yok (V-19).

### 4.6 Tutarlılık

- **Yeni karakter yok, yeni olay yok.** Banka, şube, ekip, amir ve işyeri kaydı kaynakta var (A7, A9a, A10, Bible). Yeni olan yalnızca tahsilat işinin bir ayrıntısı: maaş günü araması ve maaş listesi [YORUM].
- **Derya** [KAYNAK Bible]: Tahsilatta çalıştığı için rutini bilir. "Olur." kısa ve kararlı; aynı ekrandaki "Perşembe olur." ile aynı ses.
- **Nuri** [KAYNAK B9, A4, C16]: Az konuşur; avansı sorgusuz verir; maaşın nereden yattığını bir işverenin sıradan bilgisi olarak söyler.
- **A ile çelişmez:** A10'daki işyeri kaydı ve A8'deki kendi dosyası aynı tahsilat sisteminin parçaları.
- **Onaylı metinler değişmez:** B14c "Otel Lale'nin maaş listesi şubeye gelir." ve "Banu Hanım listeyi onun masasına bırakır." B9'daki rutinle örtüşür; düzeltme gerekmez.

**Bayrak bileşimleri** [ÖLÇÜM]: B9 koşulsuz. Önceki B8'in iki hâli (`k_texted` / ¬) ve sonraki Liste bileşimlerinin dördü (`d_b_owned` × `d_stayed`) §2.7'deki gibi tutarlı; `d_b_named` B9'u etkilemez. B9 yalnızca B kolunda; C3c değişmez.

### 4.7 Onayına sunulan

| # | Öneri | Seçenekler |
| --- | --- | --- |
| **Ö-5″** | B9'un §4.2'deki metni | (a) Onay. (b) Değişiklikle. |

Onay metin içindir. `06_SCENES.md` ve JSON'a uygulamak ayrıca onayını bekler (V-46, V-48).

---

## 5. B9: kaynak incelemesi ve öneri (Revizyon 16)

*Durum: (b) **onaylandı** (V-53). Ö-5″ onaylanmadı (V-52). §5.3'teki boşluk açık sorun K-55 olarak kaydedildi (21. belge §2).*

### 5.1 Ö-5″'teki hata

Ö-5″, tahsilat ekibinin maaş listelerine baktığını varsaydı ve buna A10'u dayanak gösterdi. Bu yanlıştı:
- A10'daki "*İşyeri: Lale Turizm.*" yalnızca ekibin borçlunun işyerini bildiğini gösterir.
- Ekibin bir kurumun maaş listesine erişebildiğini göstermez.
- "Maaş günü, maaş listesine bakarak arama" kaynakta olmayan bir banka işleyişiydi. Geri çekiyorum.

### 5.2 Kaynak taraması [KAYNAK]

Taranan belgeler: Story Bible, Timeline (03), Nedensellik Haritası (04), Karar Matrisi (05), `06_SCENES.md`, Süreklilik Denetimi (07), Anlatı Haritası (02). Aranan kelimeler: şube, bordro, maaş, liste, personel, Banu, amir, ikinci iş.

| Kaynakta olan | Yer | Listeyi görmeyi açıklıyor mu? |
| --- | --- | --- |
| Otel Lale'nin maaşları Yıldız Bank otogar şubesinden yatar. | Bible (Derya; Otel Lale) | Listenin **şubeye** geldiğini destekler. Derya'nın ya da Banu'nun onu gördüğünü açıklamaz. |
| Derya tahsilat hattında; ekibi otogar şubesinin müşterilerini arar. | A7, Bible | Hayır. Ekibin şubede oturduğu bile yazmıyor. |
| Kayıtta borçlunun işyeri görünür ("İşyeri: Lale Turizm"). | A10, Timeline H2 | Hayır (§5.1). |
| Derya'nın kendi personel kredisi tahsilat sistemine düşer. | A8–A9a | Yalnızca borç gecikince. B'de avans gecikmeyi kapatırsa düşmez. Listeyle ilgisi yok. |
| Banu Hanım Derya'nın amiri. | A9a, Bible ("Amirine gerçeği söylemek") | Kim olduğunu söyler; listeyi nasıl gördüğünü söylemez. |
| Bankada ikinci iş yasak; personelin gecikmiş borcu disiplin konusu. | Bible, B9 | Riski açıklar; nasıl ortaya çıkacağını açıklamaz. |
| B18: "Bankada amiri ikinci kez uyardı: *Ekranın başında uyuyorsun.*" | B18 | Amirin yorgunluğu gördüğünü söyler; ikinci işi öğrendiğini söylemez. |

**Sonuç:** Mevcut kaynaklarda Derya'nın ya da Banu'nun Otel Lale'nin maaş listesini görmesini doğal biçimde açıklayan **bir olay ya da bilgi yok.** Bu bağı B9'da kurmak, yeni bir banka işleyişi ya da erişim yetkisi uydurmayı gerektiriyor. Bunu önermiyorum.

### 5.3 Boşluğun yeri (bilgi için; değişiklik önerilmiyor)

- Boşluk B9'da değil, onaylı **B14c**'de (Ö-6). Oradaki adım: "Otel Lale'nin maaş listesi şubeye gelir." → "Banu Hanım listeyi onun masasına bırakır."
- **Kaynakla desteklenen kısım:** listenin şubeye gelmesi (maaşlar o şubeden yatar).
- **Açıklanmayan kısım:** şubeye gelen listenin bir tahsilat amirinin eline nasıl geçtiği.
- B14c onaylı olduğu için ona dokunmuyorum. İsterseniz bu adım ileride ayrı bir konu olarak ele alınabilir.

### 5.4 Öneri: B9 kaynaktaki hâliyle kalsın

**(a) Önerim: B9 değişmez** [KAYNAK `06_SCENES.md`, 34 kelime]
> **[B9] METİN · Görüşme** ✚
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

**Dört öncelikli unsurun nedenselliği (a) ile:**

| Unsur | Nereden gelir | Durum |
| --- | --- | --- |
| 1. Derya'nın bordrolu çalışmaya başlaması | B9 "Perşembe olur."; B9b "Gündüz bankada, gece burada. Haftada dört gece." [KAYNAK]. Otel Lale'nin maaşları bir bankadan yatıyor (Bible). [YORUM] Maaşlı bir çalışan olarak otelin maaş listesine girer; ayrıca "bordro" demeye gerek yok. | Korunur, örtük |
| 2. Banu'nun listeyi ona göstermesi | B14c (onaylı) | Korunur. Banu'nun listeye nasıl ulaştığı açıklanmaz (§5.3). |
| 3. Derya'nın adının listede görünmesi | 1'in sonucu; Otel Lale'nin maaşları Derya'nın bankasının otogar şubesinden yatar (Bible); B14c "liste şubeye gelir" | Korunur |
| 4. Annesinin gerçeği öğrenmemesi | B'de annesine kimse söylemez; B14d "Annesine de böyle diyor." (onaylı); B18a'da yalnızca `d_stayed` ise "Bir otelde çalışıyorum." ve "Hangi otel?" açık kalır [KAYNAK] | Korunur |

**(a)'nın bedeli:**
- Avans ve taksitlerin 90 gün dolmadan kapanması ekranda görünmez. Bu, B'de Derya'nın "annesini korumak için görünür olmayı göze alması" fikrinin ekrandaki tek iziydi (10. belge §3.1).
- Onaylı metinlerin hiçbiri avansa dayanmaz. B14c–e, B18 ve F4 (a) ile çelişmez [ÖLÇÜM: metin karşılaştırması].

**(b) Seçenek: Yalnızca avans ve bordro** (52 kelime)

Daha önceki şartınız (avans isteği ve Nuri'nin kabulü korunsun) geçerliyse. Listeye erişimle ilgili hiçbir şey söylemez; banka ya da şube adı da geçmez.
> **[B9] METİN · Görüşme** ✎
> — Gündüz ne iş yapıyorsun?
> — Bankada. Tahsilat.
> — Gündüz çalışan gece duramaz.
> — Üç ay durur. Borcum var.
> Nuri Bey kimliğine uzun bakar.
> — Kılıç.
> — Yaygın soyadı.
> — Öyle. Perşembe istemezsin herhalde.
> — Perşembe olur.
> **— Bir aylık avans verebilir misiniz?**
> **— Veririm. Bordroya yazıyorum.**
> **Taksitler doksan gün dolmadan kapanacak; eve ihtarname gelmeyecek, annesi öğrenmeyecek.**
> Bankaya söylemeyecek. İkinci iş yasak.

- Dört unsuru (a) gibi korur. Bordroyu ve annesinin bilmemesini açıkça söyler.
- Yeni olgu: avans ve bordro, 10. belge §3.1'deki onaylı yön (K-26, V-20). Yeni banka işleyişi yok.
- Liste'yi önceden ele vermez: bordro ile banka arasında hiçbir bağ kurulmaz.
- §5.3'teki boşluk aynen kalır.

**Ortak doğrulama** [ÖLÇÜM]:
- B9 koşulsuz; B8'in iki hâliyle (`k_texted` / ¬) uyumlu.
- Liste'nin dört bileşimiyle (`d_b_owned` × `d_stayed`) uyumlu; `d_b_named` B9'u etkilemez.
- Yalnızca B kolunda; C3c değişmez.
- 70 kelime sınırının altında: (a) 34, (b) 52.

### 5.5 Onayına sunulan

| # | Öneri | Seçenekler (önerim ilk sırada) |
| --- | --- | --- |
| **Ö-5‴** | B9 | (a) Kaynaktaki hâliyle kalır. (b) Yalnızca avans ve bordro satırları eklenir (§5.4). |

Onay metin içindir. Kaynağa uygulamak ayrıca onayını bekler (V-46, V-48).
