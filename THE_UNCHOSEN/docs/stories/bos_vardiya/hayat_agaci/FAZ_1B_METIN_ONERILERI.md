# 19 · Faz 1b: Kök Dallanma ve Liste Metin Önerileri

*Revizyon 13 · Durum: bütün Faz 1b metinleri onaylandı; nihai durum ve metinlerin yeri: [21. belge](FAZ_1B_NIHAI_DURUM.md). Ö-1, Ö-2, Ö-4, Ö-6, Ö-7 **onaylandı** (V-50). Ö-3 ve Ö-5 için düzeltme önerileri: [20. belge](FAZ_1B_DUZELTMELER.md); bu belgedeki Ö-3 ve Ö-5 metinleri onların yerine geçmez, karşılaştırma için kalır.*

Bu belge yalnızca öneridir.
- `06_SCENES.md`, JSON, kod, oyun verisi, görsel ve ses değişmedi.
- Metinler kaynağa ancak ayrı onayından sonra uygulanır (V-38, V-46).
- K-52'ye göre Kavşak, bu metinler uygulanırken aynı değişiklikte kaldırılır (V-48). Bu belge yalnızca o uygulamanın planını verir (§7).

**Kapsam:** yalnızca kök dallanma ve Liste metinleri (0.2 §5.5):
- **Kök dallanma:**
  - Ç2 · Söz kartı (`CAT2`) ve Kaan'ın sağ taraftaki cevabı;
  - K3a'nın iki koşullu satırı;
  - K4'teki koşullu "Telefon titrer." satırı;
  - Ç3 · Altı hafta kartı (`CAT3`).
- **Liste:**
  - B9'da işi kabul satırı;
  - Liste kartı ve iki sonucu;
  - B18'in kurulum satırı;
  - F4'ün "Ekran" satırı.

**Kapsam dışı (ayrıca önerilecek):** Story Bible güncellemeleri (Derya bölümü ve karar tablosu, K-04), K-51'in "eksik geçmiş" bildirimi (UI metni, Faz 2), ses ve oyun anları (Faz 3).

**İşaretler:**
- [KAYNAK] mevcut metin;
- [ÖLÇÜM] önerilen metinler üzerinde sayım ya da benzetim;
- [YORUM] kaynaktan çıkarım;
- [ÖNERİ] onay bekleyen metin.

Ekran biçimi `06_SCENES.md` ile aynıdır:
- ⟨bayrak⟩ ve ⟨¬bayrak⟩ koşullu satır;
- ◀ / ▶ kartın iki tarafı;
- ⇢ sonraki ekran;
- ✚ yeni ekran, ✎ değişen ekran.
- **Kalın satırlar yenidir.** İşaretsiz satırlar kaynakta zaten var ve kelimesi kelimesine korunur.

---

## 0. Kısa sonuç

| # | Metin | Yeni satır | Yeni bayrak | En fazla kelime [ÖLÇÜM] |
| --- | --- | --- | --- | --- |
| 1 | `CAT2` · Söz (K1'in kartı) | 1 seçenek etiketi | `k_promised` | 29 |
| 2 | K1b (K1'in kalanı) | 3 satır (Kaan'ın cevabı) | — | 37 |
| 3 | K3a | 4 koşullu satır | — | 28 |
| 4 | K4 | 1 koşullu satır (kaynakta zaten olan cümle) | — | 19 |
| 5 | `CAT3` · Altı hafta | 1 kart | — | 29 |
| 6 | B9 | 4 satır | — | 58 |
| 7 | B14c · Liste | 1 kart | `d_b_owned` | 38 |
| 8 | B14d / B14e | 2 kısa ekran | — | 24 / 29 |
| 9 | B18 | 2 koşullu satır | — | 56 |
| 10 | F4 | 2 koşullu satır | — | 31 |

- Bütün ekranlar, her bayrak bileşiminde 70 kelimenin altında.
- Dört kaza akışı (9. belge §1, 10. belge §1) önerilen metinlerle benzetildi; dördü de beklenen sonuca çıkıyor (§6).
- **Söz, iki durumda da kazanın doğrudan nedeni değil:**
  - Söz verilen bir gecede kaza olabilir (③) ya da olmayabilir (④).
  - Söz verilmeyen bir gecede kaza olabilir (②) ya da olmayabilir (①).
  - Kazanın doğrudan eylemi her hayatta aynı kaynak cümledir: "*Geçerim,* der Mert. Gaz verir." Titreşim bu cümleden **sonra** gelir (§3.4).

---

## 1. Akışın yeni hâli

```
P9 → K0 → CAT2 (K1) → K1b → K2 → K3 ─┬─ ◀ ───────────────┐
                                     └─ ▶ K3a (k_texted) ┤
                                                         K4
                                   k_promised = k_texted │ k_promised ≠ k_texted
                                       ┌─────────────────┴──────────────┐
                                      A0 → A1 …                         B1 (ortak)
                                                                         │
                                                                       CAT3
                                                                   ◀ ┌───┴───┐ ▶
                                                                    B0 → B2 … C0 → C1 …
```

- **Bugün:** K4 → K5 (Kavşak) → üç kapı.
- **Önerilen:** K4'ten sonra kol kararlarla belirlenir. K5 akıştan çıkar; metni Kavşak ekranının (ağaç ekranının) açılışı olur (K-10, V-44). Bu belge K5'in metnine dokunmaz.
- **B1** iki kolda ortaktır (K-02). B0 ve C0 bölüm başlıkları Ç3'ten sonra gelir (K-10).

---

## 2. Ç2 · Söz

### 2.1 Tam ekran metni [ÖNERİ]

**[CAT2] KART · 21:50** ✚ *(K1'in ilk iki satırı kartın gövdesi olur)*
> Kaan görüntülü arıyor. Arkasında stüdyonun mor ışıkları var.
> — Abi, kapının arkasına bir şey koy artık. Ne olursa. Bir oda, bir koridor, bir kedi.

- ◀ **"Koyacağım."** ⇢ K1b
- **"Bu gece bir şey gönderiyorum."** ▶ → `k_promised` ⇢ K1b

**[K1b] METİN** ✎ *(K1'in kalanı)*
> ⟨¬k_promised⟩ — Koyacağım.
> ⟨¬k_promised⟩ — Üç yıldır koyacaksın.
> **⟨k_promised⟩ — Bu gece bir şey gönderiyorum.**
> **⟨k_promised⟩ Kaan bir an susar.**
> **⟨k_promised⟩ — Uyumuyorum o zaman. Bekliyorum abi.**
> Kapatınca Mert ekrandaki kapıya bakar. Aklına bir şey gelir: kapının arkasında yine aynı lobi. Ama masada o yok.
> Defterine yazar: *masada başka biri.*

⇢ K2 (değişmez)

**Neden ayrı bir K1b ekranı?** Kartın gövdesi Kaan'ın isteğidir. Seçilen cevap bir sonraki ekranda diyalog olarak görünür. Böylece K1'in bütün satırları kelimesi kelimesine korunur; yalnızca "— Koyacağım. / — Üç yıldır koyacaksın." satırları koşullu olur.

**Alternatif sağ etiketler** (anlam aynı): "Bu gece gönderiyorum." · "Bu gece koyuyorum." Önerim "Bu gece bir şey gönderiyorum."; Kaan'ın "bir şey koy" isteğine aynı kelimeyle cevap verir.

### 2.2 Nedensellik

| Önce [KAYNAK] | Bu ekran | Sonra |
| --- | --- | --- |
| P2: "Bu benim son başvurum abi." Mert "son" kelimesini abartı sayar, cevap yazmaz; iki mavi tik. P9: telefon yüzüstü. | Mert üç yıldır ilk kez Kaan'a bir şey **söz verebilir** ya da her zamanki cevabı verir. | Fikir ("masada başka biri") iki tarafta da aynı ekranda gelir. K2: yazı akar, saat kaçar (iki tarafta aynı). K3a ve K4'te sözün izi (§3, §4). |

- **Doğrudan sonuç:** Yok. Fikir, yazı ve geç kalış iki tarafta da aynıdır [KAYNAK K1, K2].
- **Gecikmeli sonuç:** Yalnızca K3 ile birlikte. Kaan'ın o geceki hâlini belirler: işinde ya da bekliyor (10. belge §1.1).

### 2.3 A / B / C'ye etkisi

| | Söz yok | Söz var |
| --- | --- | --- |
| K3 ◀ kask | ① A | ③ kaza → B ya da C |
| K3 ▶ Nuri'ye yaz | ② kaza → B ya da C | ④ A |

- Söz tek başına hiçbir kolu seçmez. Her iki taraf da A'ya ve kazaya çıkar.
- **A:** Söz verildiyse A20'deki karar (dosyayı göndermek) beş hafta ertelenmiş bir sözün kararı olarak okunur. Verilmediyse ilk gönderme [YORUM; A20 metni değişmez].
- **B ve C:** C2'deki "Abi yazdın mı?" söz verildiyse sözün sorusu, verilmediyse fotoğrafa gelen soru olarak okunur [YORUM; C2 metni değişmez].

### 2.4 Oyuncu ne biliyor, ne bilmiyor?

| Bilir | Bilmez |
| --- | --- |
| P2'den: başvurunun Kaan için "son" olduğu, Mert'in üç yıldır cevap vermediği | Bu kararın kazayla bir ilgisi olup olmadığı |
| Söz verdiyse: Kaan'ın bu gece uyumadan beklediği | Sözün K3'teki kararla birlikte bir anlam kazanacağı |
| Söz vermediyse: Kaan'ın "Üç yıldır koyacaksın" ile konuşmayı kapattığı | Kaan'ın o gece ne zaman yazacağı |

Kart saat, yol, telefon ya da tehlike söylemez (R4, 3. belge §3.1).

### 2.5 Karakter tutarlılığı

- **Mert** [KAYNAK P2, P9, K1]: Cevap vermemek bir alışkanlık, ilke değil. "Koyacağım." üç yıllık kaçamak cevabıdır. Söz, Kaan'ın "son başvurum" cümlesinden bir hafta sonra gelen, ilk kez geri adım atmayan cevaptır. İki taraf da Mert'in içinden çıkar.
- **Mert'in fikri sözden sonra gelir** [YORUM]: Söz verdiğinde ne göndereceğini bilmiyor. Fikir, kapatınca gelir. Bu, sözü bir planın değil, bir kararın sonucu yapar.
- **Kaan** [KAYNAK K1, P2, A20, B17a]: Israrcı ama sabırlı; "abi" diye konuşur; kısa cümleler. Üç yıl sonra gelen bir söze kısa bir sessizlikle ve tek bir cümleyle karşılık verir. "Uyumuyorum o zaman." stüdyoda gece çalışan biri için doğal (K1: "stüdyonun mor ışıkları").
- **Yeni olgu yok:** Kaan'ın cevabı yalnızca bekleyişini söyler. Başvuru, Berlin teklifi ya da Bora anılmaz (A20 ve B15'te kaynakta zaten anlatılıyorlar).

---

## 3. K3a: iki koşullu satır

### 3.1 Tam ekran metni [ÖNERİ]

**[K3a] METİN** *(k_texted)* ✎
> **MERT:** Geliyorum abi, on beş dakika. Kusura bakma.
> **NURİ:** Yavaş gel.
> **⟨k_promised⟩ Mert Kaan'a da yazar: *Vardiyada gönderiyorum.***
> **⟨¬k_promised⟩ Defterdeki sayfanın fotoğrafını çeker, Kaan'a da gönderir. Altına bir şey yazmaz.**
> **⟨¬k_promised⟩ İki tik. Gri.**
> Mert kaskı alır.
> **⟨k_promised⟩ Telefon elinde titrer. KAAN: Tamam abi. Bekliyorum.**

⇢ K4 (değişmez)

K3a yalnızca K3 ▶ (`k_texted`) yolunda görünür. Bu yüzden ⟨¬k_promised⟩ satırları ② akışını, ⟨k_promised⟩ satırları ④ akışını taşır.

### 3.2 Nedensellik

| Akış | Önce | Bu ekran | Sonra |
| --- | --- | --- | --- |
| ② söz yok + Nuri | K1b: "Üç yıldır koyacaksın." Kaan işine döndü. K2: "İlk defa bir şey akıyor." | Telefon elindeyken Mert, Kaan'a defterin fotoğrafını gönderir. Söz yükü yok; yalnızca bir şey gösterir. **İki gri tik:** iletildi, okunmadı. | K4: Kaan molada fotoğrafı görür, yazar; telefon kavşakta titrer. |
| ④ söz + Nuri | K1b: Kaan bekliyor. | Mert Kaan'a da yazar; sözü vardiyaya erteler. Kaan bekliyordu; cevabı hemen gelir. **Titreşim kapıda.** | K4: konuşma kapandı; telefon yolda susar. |

- **İki gri tik** P2'deki "iki mavi tik"in tersidir [KAYNAK P2]. Bu dünyada okundu bilgisinin görüldüğü kaynakta zaten kurulu; yeni bir dil kurulmaz.
- **Titreşim kapıda** (④): Oyuncu titreşimi görür ve hiçbir şey olmaz. "Titreşim = kaza" kuralı öğrenilemez (10. belge §1.3).

### 3.3 A / B / C'ye etkisi

- ② → kaza. B1'de Nuri koşarak gelir [KAYNAK B1 ⟨k_texted⟩]. B8, C3c, B10'daki `k_texted` satırları değişmeden okunur.
- ④ → A. A4'te Nuri: "Yavaş gel dedim ben sana." [KAYNAK A4 ⟨k_texted⟩]. A20: "*Lobi_son_SON*'da hâlâ o üç satır var." Söz vardiyada da tutulmamıştır [YORUM].

### 3.4 Oyuncu ne biliyor, ne bilmiyor?

| Akış | Bilir | Bilmez |
| --- | --- | --- |
| ② | Fotoğrafın gittiğini ve okunmadığını | Kaan'ın ne zaman bakacağını |
| ④ | Kaan'ın cevap verdiğini; konuşmanın kapandığını | Mert'in dosyayı vardiyada gerçekten gönderip göndermeyeceğini (A20'de öğrenir) |

### 3.5 Karakter tutarlılığı

- **Mert, ②:** Üç yıldır hiçbir şey göstermemiş biri, söz vermediği gece bir sayfanın fotoğrafını gönderir. [YORUM] Yük taşımadığı için gösterebilir. Altına bir şey yazmaması, P2'deki "cevap yazmaz" alışkanlığıyla uyumlu.
- **Mert, ④:** Nuri'ye yazmak için telefonu almıştır; sözü hatırlar ve dürüstçe erteler. Sözü sessizce bozmaz; ③'ten farkı budur.
- **Kaan, ④:** Bekliyordu, hemen cevap verir. "Tamam abi." Kaan'ın kaynaktaki cevaplarıyla aynı ton [KAYNAK A20b "Tamam abi.", B17b "Tamam."].
- **Nuri:** Satırları değişmez.

---

## 4. K4: koşullu satır

### 4.1 Tam ekran metni [ÖNERİ]

**[K4] ARA SAHNE · 23:39** ✎
> Islak asfalt. Otogarın ışıkları.
> Kavşakta ışık sarı.
> *Geçerim,* der Mert. Gaz verir.
> **⟨k_promised ≠ k_texted⟩ Telefon titrer.**
> Soldan bir far. Çok yakın.

`sfx: korna yarıda kesilir, ardından tam sessizlik` (değişmez)

- "Telefon titrer." kaynakta zaten var (P2: "Telefon titrer."). Yeni cümle değil.
- **Koşul motorda bugünkü işleçlerle yazılır** (yeni işleç gerekmez): `{"any": [{"all": [{"k_promised": true}, {"not": {"k_texted": true}}]}, {"all": [{"not": {"k_promised": true}}, {"k_texted": true}]}]}`. `any`, `all` ve `not` hem `scripts/story_manager.gd` hem `tools/story_logic.py` içinde var [KAYNAK].
- **Sonraki ekran:** Aynı koşulla B1, değilse A0. Bugünkü `branch` düğüm türüyle yazılır (`cases` / `if` / `next`; örnek: A15, B14b) [KAYNAK `bos_vardiya.json`].

### 4.2 Nedensellik: titreşim neden doğrudan neden değil?

| Halka | Kaynak | Kararlara bağlı mı? |
| --- | --- | --- |
| Yağmur, ıslak asfalt | P4, K4 | Hayır |
| Fikir, yazı, saatin kaçması | K1b, K2 | Hayır: dört akışta da aynı |
| Geç kalış; sarı ışıkta "Geçerim", gaz | K3, K4 | Hayır: dört akışta da aynı |
| Selim 23:40'ta çıkar; gözleri görmüyor | P8, A1, B2 "Görmedim." | Hayır |
| Derya kaldırımdan iner | P8b | Hayır |
| 23:39'da Kaan'ın mesajı | C2 | Ç2 ve K3 **birlikte** |

- **Metindeki sıra:** "*Geçerim,* der Mert. Gaz verir." önce gelir. Titreşim ondan sonra gelir. Işıkta geçme kararı titreşimden önce verilmiştir.
- **Ekran nedeni söylemez.** Mert'in telefona baktığı yazılmaz. "Eğer", "keşke", "yüzünden" yok. K4 göndereni söylemez.
- [YORUM] Titreşim yalnızca aynı yarım saniyede olan bir şeydir. Fark, A1'deki "bir karış"tır. Oyuncu bağı ancak birkaç yolu yaşayınca kendisi kurar (V-3).

### 4.3 Söz ve kaza: iki durumda da doğal

| | Kaza oldu | Kaza olmadı |
| --- | --- | --- |
| **Söz verildi** | ③ Mert sözü unutup telefona dokunmadan çıkar. Kaan yarım saat sonra sorar: "Abi yazdın mı?" [KAYNAK C2]. | ④ Mert sözü erteler, Kaan kapıda cevap verir; yolda telefon susar. |
| **Söz verilmedi** | ② Mert bir sayfa gösterir. Kaan molada görür, cevap yazar. | ① Kimse bir şey beklemiyor; telefon susar. |

- **Söz ahlaki bir ceza değil:** Söz verip kaza geçiren Mert'in hayatlarında (B, C) bir şey biter ya da bir oda gerçeği paylaşır. Söz verip kazasız kalan Mert'in hayatı (A) "Borç, yalan ve gece aynen sürüyor" [KAYNAK A çizgisi].
- **Söz vermemek koruma değil:** ② kazaya çıkar.
- **"İyi" davranışlar da cezalandırılmıyor:** Nuri'ye haber vermek ve Kaan'a bir şey göstermek ②'de kazaya, ④'te kıl payına çıkar (10. belge §1.4).

### 4.4 Oyuncu ne biliyor, ne bilmiyor?

| Akış | K4'te titreşim | Oyuncu kaynağını nereden bilir? |
| --- | --- | --- |
| ① | Yok | — |
| ② | Var | K3a: okunmamış fotoğraf (iki ekran önce) |
| ③ | Var | K1b: Kaan bekliyor; K3 ◀: Mert telefona dokunmadan çıktı (üç ekran önce) |
| ④ | Yok | K3a'da titreşim zaten geldi |

Oyuncu bilmez: titreşimin bir şeyi değiştirip değiştirmediğini. Hiçbir ekran bunu söylemez; ağaç da etiketlemez (10. belge §1.3, madde 6).

### 4.5 Karakter tutarlılığı

- **Mert** [KAYNAK P9, K4]: Telefona bakmadan çıkması alışkanlığı (P9: "Telefon masada, yüzüstü."). "Geçerim" de alışkanlık; oyuncunun seçmediği tek eylem.
- **Kaan:** Bekleyen Kaan sonunda sorar (③); işindeki Kaan geç görür (②). Dakika rastlantıdır ve hiçbir ekranda vurgulanmaz (10. belge §1.1).
- **Bilinen bir boşluk** [YORUM]: K3 "Telefon şarjda." der; K3 ◀'de Mert'in telefonu aldığı yazılmaz. ③'te K4'teki titreşim telefonun cebinde olduğunu gösterir. Mert'in her gece telefonu yanında taşıdığı P9'dan bellidir. Ek satır önermiyorum; ek satır ③'ü işaret ederdi.

---

## 5. Ç3 · Altı hafta

### 5.1 Tam ekran metni [ÖNERİ]

**[CAT3] KART · Hastane, ilk gece** ✚
> **Kapının altından koridorun ışığı sızıyor. Bir sedye geçiyor; tekerleklerinden biri gıcırdıyor.**
> **Bacağı ağır, kımıldamıyor. Çantası sandalyede.**
> **Uyku gelmiyor. Aklında defterdeki satır: *masada başka biri.***

- ◀ **Kapının arkasını düşün** ⇢ B0
- **Odayı dinle** ▶ ⇢ C0

Bayrak yazmaz. Kol, ağaç tanımında kök kararlardan türetilir (18. belge §4: `CAT3` ◀ → B, ▶ → C).

**Alternatif etiketler:**
- ◀ "Satırı düşün" / ▶ "Tavana bak";
- ◀ "Kapıyı düşün" / ▶ "Sessizliği dinle".

Önerim ilk çift. "Kapının arkası" K1'deki "Kapının arkasına bir şey koy" ile aynı kelimeler; hastane odasının gerçek kapısıyla da örtüşür. "Oda", C'nin sonuyla (bir odada iki kişi aynı gerçeği biliyor) örtüşür.

### 5.2 Nedensellik

| Önce [KAYNAK] | Bu ekran | Sonra [KAYNAK] |
| --- | --- | --- |
| B1: kaldırım, 23:41; Nuri ya da Derya; siren. | Kazanın ilk gecesi. Fikir hâlâ Mert'in aklında. Gece onu hangisine çekecek: kafasındaki kapıya mı, bulunduğu odaya mı? | **B:** B0 → B2 (hastane, cuma) → B3: "Sonra yatağın yanındaki laptopa. Açar." **C:** C0 → C1 (hastane, cumartesi): "Mert çantayı kapının yanına koyar. Açmaz." |

- **Doğrudan sonuç:** B3 "Açar." / C1 "Açmaz." Kartın kendisi laptopu açtırmaz; o eylem kaynakta zaten var ve tekrarlanmaz.
- **Kartın gövdesi B2 ve C1'in bilgisini önceden vermez:** kırık kemik, altı hafta alçı, kırık telefon ekranı, laptopun sağlamlığı orada açıklanır.
- **Çantanın hastanede olması** C1 ile tutarlı: "Laptop çantası sırtındaydı." [KAYNAK].

### 5.3 A / B / C'ye etkisi

- Yalnızca kaza yollarında görünür. A'yı etkilemez.
- ◀ → **B · EKRAN**: yazı, Kaan, oyun, iç koridor.
- ▶ → **C · EV**: boş ses, annesi, ev, itiraf.
- B1 ortaktır; B1'deki `k_texted` satırları iki kolda da aynı okunur.

### 5.4 Oyuncu ne biliyor, ne bilmiyor?

| Bilir | Bilmez |
| --- | --- |
| Kazanın olduğunu (B1) | Yaralanmanın ağırlığını ve süresini (B2 / C1'de öğrenir) |
| Fikrin hâlâ Mert'te olduğunu | Bu gecenin altı haftayı belirleyeceğini |
| P2'den: Kaan'ın başvurusuna kalan süreyi (yedi haftanın biri geçti) | Hangi tarafın oyuna, hangisinin eve götüreceğini |

### 5.5 Karakter tutarlılığı

- **Mert:** İki taraf da onun içinden çıkar. B'nin Mert'i: "Fırsat: Zaman. Kaan'ın ısrarı." C'nin Mert'i: "Yazacak gücü yok; ses tonu bunu ele veriyor." [KAYNAK kol başlıkları]. Hiçbiri doğru ya da yanlış cevap değil.
- **Yeni olgu yok:** Hastane odası, koridor ışığı ve sedye sahne ayrıntısıdır. Yeni kişi, olay ya da bilgi eklenmez. Kaan, Nuri ve annesi bu ekranda yoktur (B4, C1, C4 ile çelişmesin diye).

---

## 6. Dört akışın benzetimi [ÖLÇÜM]

Önerilen satırlar koşullarıyla birlikte scratchpad'de benzetildi. Kaynak dosyalar okunmadı ve değişmedi.

| Söz | K3 | K1b | K3a | K4 | Kol | B1 | C2 okuması | A4 | A20 okuması |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| — | kask | "Üç yıldır" | — | sessiz | A | — | — | "Merak ediyorum." | ilk gönderme |
| — | Nuri | "Üç yıldır" | fotoğraf, iki gri tik | titrer | B1 → Ç3 | Nuri koşar | fotoğrafın devamı | — | — |
| ✓ | kask | Kaan bekliyor | — | titrer | B1 → Ç3 | Derya diz çöker | sözün sorusu | — | — |
| ✓ | Nuri | Kaan bekliyor | satır; cevap kapıda | sessiz | A | — | — | "Yavaş gel dedim." | ertelenmiş söz |

- Kaynağın bütün `k_texted` varyantları dört akışta da anlamlı kalır. Ölü satır yok.
- [YORUM] ②'de B5'teki "Kapının arkasında ne var abi?" sorusu, Kaan'ın gördüğü bir sayfadan sonra da doğal: sayfayı görmüş, devamını soruyor. B13b'deki "Fotoğrafı Kaan'a göndermez." başka bir fotoğraftır (lobi); çelişmez.

---

## 7. B9: işi kabul satırı

### 7.1 Tam ekran metni [ÖNERİ]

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
> **— Veririm. Bordroya yazıyorum.**
> **Gecikmiş taksitler doksan gün dolmadan kapanacak. Eve zarf gelmeyecek.**
> **Otelin maaşları kendi şubesinden yatıyor. Bunu biliyor.**
> Bankaya söylemeyecek. İkinci iş yasak.

### 7.2 Nedensellik

| Önce [KAYNAK] | Bu ekran | Sonra |
| --- | --- | --- |
| Bible: kendi bankasından 35.000 TL kredi; üç taksit gecikti; personelin gecikmiş borcu disiplin konusu; annesine "Hallettim". B8: "Üç taksiti gecikmiş bir kredi." | Derya annesini korumayı seçer: avansla taksitleri 90 gün dolmadan kapatır; eve ihtarname gelmez. Bedelini de bilir: bordrolu olunca adı, kendi şubesinden geçen maaş listesine girecek. | B14c · Liste: dördüncü hafta, liste şubeye gelir. |

- [YORUM] A8'de ikinci haftanın salısında gecikme 94 gün [KAYNAK]. Kaza haftasında 80'lerde. Birinci haftanın avansı sınırı aşmadan kapatır. A'daki "kendi dosyası" (A8–A9) B'de bu yüzden hiç gelmez.

### 7.3 A / B / C'ye etkisi

- Yalnızca B'de. A'da B9 yok.
- **C değişmez.** C3c kaynakta olduğu gibi kalır ("Borcunu söyledi; Nuri Bey yine de aldı. Bankaya söylemedi."). Zarf geri çekildiği için C'ye bordro ya da elden ödeme satırı eklenmez (V-20; 11. belge §2.3).

### 7.4 Oyuncu ne biliyor, ne bilmiyor?

| Bilir | Bilmez |
| --- | --- |
| Derya'nın borcunu, bankada ikinci işin yasak olduğunu, maaşların kendi şubesinden geçtiğini | Bunun ne zaman ve nasıl ortaya çıkacağını |
| Nuri'nin "Kılıç" soyadını fark ettiğini | Nuri'nin avansı neden bu kadar kolay verdiğini [YORUM: Selim'in kızı] |

### 7.5 Karakter tutarlılığı

- **Derya** [KAYNAK Bible]: "Başkasını korumak için kendini görünmez kılmak." B'de annesini korur ve bunun için görünür olmayı göze alır. Tahsilatta çalışan biri olarak 90 gün sınırını bilir.
- **Nuri** [KAYNAK B9, C16, A4]: Az konuşur, sessizce korur. Soyadını görüp "Perşembe istemezsin herhalde" diyen biri, avansı sormadan verir.
- **Yeni olgu:** Bordro ve avans. 10. belge §3.1'de onaylı yön (K-26, V-20). Tutar söylenmez.

---

## 8. Liste

### 8.1 Tam ekran metinleri [ÖNERİ]

**[B14c] KART · DERYA · Dördüncü hafta** ✚
> **Çeviri bu hafta yayınevine gidiyor. Derya gündüz şubede, gece masada.**
> **Otel Lale'nin maaş listesi şubeye gelir. Bir satırda: *KILIÇ, DERYA. Gece resepsiyonisti.***
> **Banu Hanım listeyi onun masasına bırakır.**
> **— Bu sen misin? Yanlışlıksa düzelttir.**

- ◀ **"Hallettim."** ⇢ B14d
- **"Benim. Geceleri orada çalışıyorum."** ▶ → `d_b_owned` ⇢ B14e

**[B14d] METİN** *(¬d_b_owned)* ✚
> **— Hallettim.**
> **Banu Hanım listeyi alır, gider.**
> **Annesine de böyle diyor. Kelime ağzına kolay geliyor.**
> **Cuma gecesi çeviriyi gönderir. Otuz sayfa.**
> **Yalan bir hafta tutacak.**

**[B14e] METİN** *(d_b_owned)* ✚
> **— Benim. Geceleri orada çalışıyorum.**
> **Banu Hanım listeye bakar, sonra Derya'ya.**
> **— Kural belli. Ay sonuna kadar tek iş.**
> **— Biliyorum.**
> **Cuma gecesi çeviriyi gönderir. Otuz sayfa.**
> **Bankada saklayacak bir şeyi kalmadı.**

⇢ B15 (iki ekrandan da)

**Yeri:** B14a ya da B14b'den (ve onlardan sonraki Yanlış Kapı oyun anından) sonra, B15'ten önce (3. belge §5).

### 8.2 Nedensellik

| Önce | Bu karar | Sonra |
| --- | --- | --- |
| B9: bordro ve avans; maaşlar kendi şubesinden [ÖNERİ §7]. Bible: dördüncü haftada çeviriyi teslim eder [KAYNAK]. | Banu Hanım ona bir çıkış yolu bırakır ("Yanlışlıksa düzelttir"). Derya ya kendi sesiyle söyler ya da annesine söylediği kelimeyi bu kez bankada söyler. | **B18:** iki tarafta da aynı hafta karar vermek zorunda; ama bir tarafta Banu'nun verdiği süre, öbüründe yeniden gelen liste (§9). **F4:** "Bankaya adını kendisi söyledi." / "bir liste söyledi." (§10) |

- **Çeviri iki tarafta da gider.** Teslim haftası Liste haftasıdır; baskı artar, takvim değişmez [KAYNAK Bible; 10. belge §3.6].
- **"Hallettim":** Bible'daki annesine söylediği kelime [KAYNAK]. A9a'da da aynı kelimeyi annesi için söyler: "Hallettim dedim." [KAYNAK].
- **Yankı:** Bu kartın listesindeki satır biçimi A8'deki "*KILIÇ, DERYA. Gecikme: 94 gün.*" satırıyla aynıdır [KAYNAK A8]. A'da adı borçlu olarak, B'de çalışan olarak görünür. Banu'nun "listeye bakar, sonra Derya'ya" hareketi A9a'daki "dosyaya bakar, sonra Derya'ya" ile aynı [KAYNAK].

### 8.3 A / B / C'ye etkisi

- Yalnızca B'de.
- **K-28 ölçütü (V-23):** Kararın belirlenmiş bir sonucu var.
  - Yakın vadede: B14d / B14e.
  - İleride bir olayda: B18'in kurulumu.
  - Bir ilişkide: Banu, Derya'yı ondan mı yoksa listeden mi öğrenir.
  - Finalde: F4.
- **Ahlaki ödül ya da ceza yok:**
  - `d_b_owned` bir rahatlık getirmez; süre işlemeye başlar.
  - Yalan bir hafta Derya'ya zaman kazandırır; sonra liste kendiliğinden söyler.
  - B18'in iki seçeneği iki tarafta da aynı kalır.

### 8.4 Oyuncu ne biliyor, ne bilmiyor?

| Bilir | Bilmez |
| --- | --- |
| B9'dan: maaşların şubeden geçtiğini; ikinci işin yasak olduğunu | Banu'nun yalanı ne kadar süre kabul edeceğini |
| Derya'nın aynı hafta çeviriyi teslim ettiğini | Derya'nın sonunda hangi işte kalacağını (B18) |
| Derya'nın annesine "Hallettim" dediğini (B14d'de söylenir; A9a'yı oynadıysa da bilir) | Annesinin öğrenip öğrenmeyeceğini (B18a: "Hangi otel?" açık kalır) |

### 8.5 Karakter tutarlılığı

- **Derya** [KAYNAK Bible]: "Yalandan nefret ediyor ama her gün annesine yalan söylüyor." Kart bu çelişkiyi işe taşır: Aynı kelimeyi bir kez daha söyler ya da ilk kez kendi adını kendisi söyler. İkisi de onun içinden çıkar.
- **Banu Hanım** [KAYNAK A9a]: Kısa konuşur, kurala bağlı ama insanca. A'da dosyayı kendi listesine aktarır ve "Bugün." der. B'de önce bir çıkış yolu bırakır, sonra kuralı söyler ama süre verir. Yeni bir kişilik eklenmez.
- **Annesi:** Sahneye çıkmaz. Yeni bir Nevin sözü yok (V-19). Annesi B'de yine bilmez [KAYNAK 0.2 §6.2].
- **Derya'nın B'si ile C'si:** C'ye dokunulmaz. C'de Derya'nın kendi kararı C7, C15 ve C16'dadır [KAYNAK].

---

## 9. B18: kurulum satırı

### 9.1 Tam ekran metni [ÖNERİ]

**[B18] KART · DERYA · Beşinci hafta** ✎
> Aynı hafta iki zarf. Gece masasında erken biten denemeye yayınevinden: *Kabul edilmiştir.* Nuri Bey'den: kadrolu gece resepsiyonistliği.
> — Mert dönmeyecek mi?
> — Bacağını bilmem. Sen titizsin. Perşembeleri masa boş kalmasın.
> Bankada amiri ikinci kez uyardı: *Ekranın başında uyuyorsun.*
> **⟨d_b_owned⟩ Banu Hanım'ın verdiği süre ay sonunda doluyor.**
> **⟨¬d_b_owned⟩ Banu Hanım listeyi yeniden masasına bıraktı. Bu kez bir şey sormadı.**
> ⟨d_b_named⟩ Pazar günleri Sinop'tan bir telefon geliyor.

- ◀ **"Bankada kalıyorum."** ⇢ B18b
- **"Kabul."** ▶ → `d_stayed` ⇢ B18a

(Seçenekler, B18a ve B18b değişmez. JSON'da bayrağın adı `d_b_stayed`; `06_SCENES.md`'de `d_stayed` yazılı [KAYNAK]. Bu belge bu farka dokunmaz.)

### 9.2 Nedensellik ve etki

| | `d_b_owned` | ¬`d_b_owned` |
| --- | --- | --- |
| B18'de baskı | Bilinen bir süre: ay sonu | Ortaya çıkmış bir yalan |
| "Kabul." (B18a) | Bankadan, söylediği kurala göre ayrılır | Bankadan, liste söyledikten sonra ayrılır |
| "Bankada kalıyorum." (B18b) | Otelden ayrılır; söz verdiği gibi tek iş | Otelden ayrılır; banka zaten öğrenmiş |

- [YORUM] Kaynakta B18'in kararı bankanın uyarısıyla zaten kurulu. Liste bu baskıya bir yön verir: kendi söylediği bir gerçek ya da ortaya çıkan bir yalan.
- **F4 ile tutarlılık:** "Ay sonu" altıncı haftaya denk gelir. F4'teki "Son perşembesi." (B18b) bu süreyle örtüşür.

### 9.3 Oyuncu ve karakter

- Oyuncu iki tarafta da bankanın bildiğini görür. Bilmediği: Derya'nın hangi işi seçeceği.
- **Nuri**'nin satırları değişmez. Nuri, Liste'yi bilmez [YORUM]; kadroyu Derya'nın titizliği için önerir.

---

## 10. F4: "Ekran" satırı

### 10.1 Tam ekran metni [ÖNERİ]

**[F4] METİN · Derya** ✎
> **Fren:** ⟨d_a_told⟩ Evde, çevirinin otuzuncu sayfası. ⟨¬d_a_told⟩ Evde, on altıncı sayfa. Gözleri kapanıyor.
> ⟨d_a_named ∨ d_a_called⟩ Telefon titrer: *Uyudun mu kızım?*
> **Ekran:** Masada. ⟨B:d_stayed⟩ Kadrolu. ⟨¬B:d_stayed⟩ Son perşembesi.
> **⟨B:d_b_owned⟩ Bankaya adını kendisi söyledi. ⟨¬B:d_b_owned⟩ Bankaya adını bir liste söyledi.**
> **Ev:** Masada. ⟨C:d_c_named⟩ 214'ün ışığı yanıyor; Sinop'tan bir misafir, bir geceliğine.
> ⟨¬C:d_c_named⟩ 214 boş.

### 10.2 Nedensellik, etki, oyuncu ve karakter

- **Okuduğu bayrak:** `d_b_owned`; B kolunun anısından gelir. Ana doküman 0.2'deki finalin bileşimi B için `b_` ve `d_b_` öneklerini okur (18. belge §4); `d_b_owned` bu kapsamda.
- **İki satır da her `d_stayed` değeriyle doğru** [ÖLÇÜM, §11]:
  - Kadrolu olsa da bankada kalsa da bankanın nasıl öğrendiği değişmez.
- **Ad teması:** B'de Derya'nın kararları ad söylemek üzerine kurulu: "Baba." (B14) [KAYNAK]. Liste'nin izi aynı dili kullanır: kendi adını kendisi mi söyledi?
- **Oyuncu:** Finalde altıncı haftanın bir gerçeğini görür. Bir ekranın tamamı Derya'ya ayrılmış; satır yalnızca o hayatın bir sonucunu söyler, yargılamaz.

---

## 11. Ölçümler [ÖLÇÜM]

**Kelime sayısı** (görünen satırlar, her bayrak bileşimi; `—` ve işaretler sayılmadı):

| Ekran | Bileşimler | En az | En çok |
| --- | --- | --- | --- |
| CAT2 (gövde + iki etiket) | 1 | 29 | 29 |
| K1b | `k_promised` 2 | 27 | 37 |
| K3a | `k_promised` 2 | 27 | 28 |
| K4 | koşul 2 | 17 | 19 |
| CAT3 (gövde + iki etiket) | 1 | 29 | 29 |
| B9 | 1 | 58 | 58 |
| B14c (gövde + iki etiket) | 1 | 38 | 38 |
| B14d / B14e | 1 / 1 | 24 | 29 |
| B18 (gövde + iki etiket) | `d_b_owned` × `d_b_named` 4 | 46 | 56 |
| F4 | bütün dallar | — | 31 |

B9'un bugünkü hâli 34 kelime; öneriyle 58.

**Liste bileşimleri** (Liste × B18):

| `d_b_owned` | `d_stayed` | B18 kurulumu | F4 |
| --- | --- | --- | --- |
| — | — | liste yeniden, soru yok | Son perşembesi. Bankaya adını bir liste söyledi. |
| — | ✓ | liste yeniden, soru yok | Kadrolu. Bankaya adını bir liste söyledi. |
| ✓ | — | süre ay sonunda | Son perşembesi. Bankaya adını kendisi söyledi. |
| ✓ | ✓ | süre ay sonunda | Kadrolu. Bankaya adını kendisi söyledi. |

`d_b_named` yalnızca kaynaktaki pazar telefonu satırını ekler; çelişki yok.

**Yeni bayraklar ve okundukları yerler** (ölü bayrak yok):

| Bayrak | Yazıldığı yer | Okunduğu yerler |
| --- | --- | --- |
| `k_promised` | CAT2 ▶ | K1b, K3a, K4 (satır ve dallanma), ağaç tanımı (kol) |
| `d_b_owned` | B14c ▶ | B14e (ekranın kendisi), B18, F4 |

---

## 12. Uygulama planı (yalnızca plan; uygulanmadı)

Onayından sonra, tek bir değişiklikte (K-52, V-48):

1. **Yedek:** `06_SCENES.md` ve `data/stories/bos_vardiya.json`.
2. **`06_SCENES.md`:**
   - K1 → CAT2 kartı + K1b;
   - K3a, K4, B9, B18, F4'e onaylanan satırlar;
   - CAT3, B14c, B14d, B14e yeni ekranlar;
   - K4'ten sonra dallanma (A0 ya da B1); B1'den sonra CAT3; CAT3'ten B0 ya da C0;
   - K5 akıştan çıkar. Metni Kavşak ekranının açılışı için saklanır (K-10).
   - Kolların sonundaki "⇢ X kapısı kapanır." satırları yaşanışın sonu olur.
3. **JSON:** `bv_build.py` ile üretilir. Bu belge onu çalıştırmadı.
4. **Denetimler:** `bv_check.py`, `narrative_check.py --map <scratchpad yolu>`, Godot testleri.
   - `a_done`, `b_done`, `c_done` Kavşak kalkınca yazılıp okunmayan bayrak olur; belgeli istisna (18. belge §7.3).
5. **Rapor:** Değişen dosyalar ve test sonuçları.

**Gerçek kayıtlar:** Bu değişiklik kayıt göçünü gerektirir (18. belge §6). Göç Faz 2'de, önce test kayıtlarında; gerçek kayda uygulamak ayrı onay (V-46).

---

## 13. Onayına sunulanlar

| # | Metin | Seçenekler (önerim ilk sırada) |
| --- | --- | --- |
| **Ö-1** | CAT2 kartı ve K1b (§2) | (a) Yazıldığı gibi. (b) Sağ etiket "Bu gece gönderiyorum." (c) Değişiklikle. |
| **Ö-2** | K3a'nın satırları (§3) | (a) Yazıldığı gibi. (b) Değişiklikle. |
| **Ö-3** | K4'ün koşullu satırı ve dallanma (§4) | (a) Yazıldığı gibi. (b) Değişiklikle. |
| **Ö-4** | CAT3 kartı (§5) | (a) "Kapının arkasını düşün / Odayı dinle". (b) "Satırı düşün / Tavana bak". (c) Değişiklikle. |
| **Ö-5** | B9 (§7) | (a) Yazıldığı gibi. (b) Değişiklikle. |
| **Ö-6** | Liste: B14c, B14d, B14e (§8) | (a) Yazıldığı gibi. (b) Değişiklikle. |
| **Ö-7** | B18 ve F4 satırları (§9, §10) | (a) Yazıldığı gibi. (b) Değişiklikle. |

Bunlar 7. belgede **K-54** olarak kayıtlı. Onay metinlerin kendisi içindir. `06_SCENES.md` ve JSON'a uygulamak ayrıca onayını bekler (V-46).

**Sonra önerilecekler:**
- Story Bible: Derya bölümüne bordro ve Liste; karar tablosuna Liste; Bible §7 (K-04).
- K-51'in bildirimi (V-47): oyuncuya karar geçmişinin eksik olduğunu söyleyen kısa UI metni. Faz 2'de öneri olarak.
