# 20 · Faz 1b Düzeltmeleri: Ö-3 (K4) ve Ö-5 (B9)

*Revizyon 14 · Durum: **öneri, onay bekliyor.***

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
