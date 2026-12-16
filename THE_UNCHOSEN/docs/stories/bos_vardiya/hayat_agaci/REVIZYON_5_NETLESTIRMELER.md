# 10 · Revizyon 5: Kararların Netleştirilmesi

*Revizyon 5. Revizyon 6'da (11. belge) şu kısımlar düzeltildi:*
- *§3.5'teki "Nevin, Selim'in bir saat sonra geldiğini ilk kez öğrenebilir" yorumu ve "Annesi o bir saati ne yapacak?" sorusu geri çekildi. Kaynak bunu desteklemiyor: Zaman Çizelgesi o geceyi bilenler arasında Nevin'i sayıyor (11. belge §5).*
- *§3'teki Zarf (C11d, `d_c_home`) önerisi geri çekildi; Revizyon 7'de karar verildi (V-20). C'nin "annesine anlatır" halkası kaynakta `d_c_opened` ile zaten var. Önerim yalnızca Liste (11. belge §2). Yol sayıları 11. belge §4'te yeniden ölçüldü.*
- *§4'ün kapalı an tasarımı kodla karşılaştırıldı; gereken sapmalar ve bulmaca karşılıkları 11. belge §6'da.*

Bu belge senin Revizyon 4 notlarına cevap veriyor:
- **K-01 (koşullu onay):** Dört durumun her birinde Kaan'ın mesajının gerekçesi, sahne akışıyla (§1).
- **K-24:** (c) onaylandı; onaylanan deneyim (§2).
- **K-26 (koşullu onay):** Derya'nın B ve C'si; kararlar, ilişkiler ve sonuçlar; yeni sahne yazmadan önce nedensel harita (§3).
- **K-27 (koşullu onay):** Kapalı oyun anının yeni metin olmadan, ses, hareket ve etkileşim tepkisiyle bilinçli bir anlatı anı gibi hissettirilmesi (§4).
- **Temel hedefe göre denetim** (§5).

Kod, oyun verisi, sahne metni, görsel ve ses değişmedi. Yeni metin gereken her yerde yalnızca işlev yazıldı.

**İşaretler:**
- [KAYNAK] Rev 02.2 metni, kod ve onaylı belgeler.
- [ÖLÇÜM] Veri üzerinde sayım.
- [YORUM] Kaynaktan çıkarım.
- [ÖNERİ] Onay bekleyen tasarım.
- [TAHMİN] Ölçülmemiş süre ya da olasılık.

---

## 1. K-01: Kaan'ın mesajı sahne akışıyla

### 1.1 İlke: Kaan'ın bir bayrağı değil, o gece bir hâli var
Mesajın gelip gelmemesini bir koşul değil, Kaan'ın o geceki hâli ve Mert'in ona ne gönderdiği belirler.

**Kaynakta Kaan'ın gecesi [KAYNAK]:**
- **K1:** "Arkasında stüdyonun mor ışıkları var." Kaan gece çalışıyor.
- **P2:** Kaan yazar; Mert "Cevap yazmaz." "Kaan'ın ekranında iki mavi tik."
  - Bu dünyada mesajların okunup okunmadığı görünür.
  - Kaan, Mert'in okuyup cevap vermemesine alışkın.

**Kaan'ın iki hâli [ÖNERİ]:**

| Ç2'de ne oldu? | Kaan o gece | Telefonu |
| --- | --- | --- |
| **"Koyacağım."** | İşine döner: "Üç yıldır koyacaksın." [KAYNAK K1]. Bir şey beklemez. | Masada, kayıt sürerken bakılmıyor |
| **Söz** | Bekler. Çizimlerine dönmez; dosyayı bekler. | Elinde |

**Kaan'ın hâli ile Mert'in K3'teki davranışı birleşince:**

| | Mert Kaan'a bir şey göndermez (K3 ◀) | Mert Kaan'a bir şey gönderir (K3 ▶, telefon elde) |
| --- | --- | --- |
| **Kaan işinde** | Yazacak bir şey yok. **Sessizlik.** ① | Fotoğrafı ancak molada görür, 23:39'da. **Kavşakta titreşim.** ② |
| **Kaan bekliyor** | Vardiya başlamış, dosya gelmemiş. Yarım saati geçince sorar, 23:39'da. **Kavşakta titreşim.** ③ | Mesajı hemen görür, hemen cevap verir, 23:21'de. **Titreşim kapıda.** Yolda sessizlik. ④ |

[YORUM] Dört durumun dördü de aynı insanın aynı mantığıyla açıklanıyor:
- Bekleyen Kaan hemen cevap verir ya da sonunda sorar.
- İşindeki Kaan geç görür ya da hiç görmez.

Dakika (23:39) rastlantıdır ve hiçbir yerde vurgulanmaz.

### 1.2 Dört akış, ekran ekran
"Oyuncu görür" sütunu ekranda olanı gösterir. "Arka plan" sütunu oyuncunun görmediği, yazarın bildiğidir. Yeni satırlar yalnızca işlev olarak yazıldı.

#### ① "Koyacağım." + kask → A
| Ekran | Oyuncu görür | Arka plan |
| --- | --- | --- |
| K1 [KAYNAK] | "— Koyacağım. — Üç yıldır koyacaksın." Kaan kapatır. | Kaan çizime döner. |
| K2 [KAYNAK] | Yazı akar; 23:20. | Kaan çalışıyor. |
| K3 ◀ [KAYNAK] | "Kask, anahtar, kapı." Telefon şarjdan cebe. | Kimseye bir şey gitmez. |
| K4 [KAYNAK] | Islak asfalt, sarı ışık, "Geçerim." Titreşim yok. | — |
| A1 [KAYNAK] | Fren; tampon "dizinden bir karış ötede". | — |
| Sonra | A4: "Geç kalacaksan haber ver." A20: Kaan haftalar sonra yazar. [KAYNAK] | Üç yıllık alışkanlık sürer. |

**Gerekçe oyuncuya nerede görünür?** K1'de konuşmanın kapanışında. Kimse bir şey beklemiyor.

#### ② "Koyacağım." + Nuri'ye yaz → kaza
| Ekran | Oyuncu görür | Arka plan |
| --- | --- | --- |
| K1 [KAYNAK] | "Üç yıldır koyacaksın." Kapatınca: *masada başka biri.* | Kaan çizime döner; telefonu bakılmıyor. |
| K2 [KAYNAK] | "İlk defa bir şey akıyor." | — |
| K3 ▶ / K3a [KAYNAK] | "Geliyorum abi, on beş dakika." "Yavaş gel." | — |
| K3a [ÖNERİ, işlev] | Telefon elindeyken Mert defterdeki satırın fotoğrafını Kaan'a da gönderir. Söz vermemişti; bu yüzden yükü yok. Mesaj **iletilir ama okunmaz**: P2'deki "iki mavi tik"in tersi. | Kaan kayıtta. |
| K4 [KAYNAK + koşullu satır] | "Gaz verir." **"Telefon titrer."** "Soldan bir far." | 23:39: Kaan molada fotoğrafı görür ve cevap yazar. |
| Sonra | C2: "Abi yazdın mı? / Abi? / Tamam, önce iyileş." [KAYNAK] Fotoğrafın devamı gibi okunur: *sahneyi yazdın mı?* | — |

**Gerekçe oyuncuya nerede görünür?** İki ekran önce, K3a'da: okunmamış bir fotoğraf.

#### ③ Söz + kask → kaza
| Ekran | Oyuncu görür | Arka plan |
| --- | --- | --- |
| K1 / Ç2 ▶ [ÖNERİ, işlev] | Mert dosyayı bu gece göndereceğini söyler. Kaan'ın tek satırlık cevabı: bu gece uyanık, bekliyor. | Kaan çizime dönmez. |
| K2 [KAYNAK] | 22:50 fark etmez; 23:20 fark eder. | Kaan saate bakıyor. |
| K3 ◀ [KAYNAK] | "Kask, anahtar, kapı." Telefon cebe; açılmaz. | Dosya gitmedi. |
| K4 | **"Telefon titrer."** | 23:00'te başlayan vardiyanın üstünden yarım saatten fazla geçmiştir. Kaan sorar: "Abi yazdın mı?" |
| Sonra | C2, kelimesi kelimesine: sözün sorusu. [KAYNAK] | — |

**Gerekçe oyuncuya nerede görünür?** Ç2'de Kaan'ın cevabında. Oyuncu Kaan'ın beklediğini bilir ve dosyanın gitmediğini görür.

#### ④ Söz + Nuri'ye yaz → A
| Ekran | Oyuncu görür | Arka plan |
| --- | --- | --- |
| K1 / Ç2 ▶ [ÖNERİ, işlev] | Söz; Kaan bekliyor. | — |
| K3 ▶ / K3a [KAYNAK] | "Geliyorum abi..." "Yavaş gel." | — |
| K3a [ÖNERİ, işlev] | Mert Kaan'a da yazar: dosyayı vardiyada gönderecek. **Kaskı alırken telefon elinde titrer:** Kaan'ın cevabı. | Kaan bekliyordu, hemen gördü. |
| K4 [KAYNAK] | Titreşim yok. | Konuşma kapandı; Kaan çizime döndü. |
| A1 [KAYNAK] | Fren; bir karış. | — |
| Sonra | A20: "*Lobi_son_SON*'da hâlâ o üç satır var." [KAYNAK] Ertelenmiş söz. | — |

**Gerekçe oyuncuya nerede görünür?** K3a'da, kapıdaki titreşimde. Oyuncu titreşimi görmüş ama hiçbir şey olmamıştır.

### 1.3 Neden bayrak kontrolü gibi hissettirmez?
1. **Kurulum oyuncunun gözü önünde.** Kavşaktaki her titreşimin kaynağı daha önce görülmüştür:
   - ③: Ç2'de Kaan'ın bekleyişi;
   - ②: K3a'da okunmamış fotoğraf.
   - İkisi de titreşimden bir ila üç ekran önce.
2. **Titreşim kazanın işareti değildir.**
   - [KAYNAK] P2–P3: Mert'in telefonu iki kez titrer; hiçbir şey olmaz.
   - ④: Titreşim kapıda gelir; hiçbir şey olmaz.
   - Oyuncu "titreşim = kaza" kuralını öğrenemez.
3. **K4 göndereni söylemez.** Yalnızca kaynaktaki "Telefon titrer." Oyuncu kimden geldiğini kendi gördüğünden çıkarır.
4. **Saat karakterden doğar.**
   - Bekleyen Kaan hemen cevap verir ya da sonunda sorar; işindeki Kaan geç görür.
   - Dakika rastlantıdır; hiçbir ekran "tam o anda" demez.
5. **Hiçbir ekran nedeni söylemez.** "Eğer", "keşke" ya da "yüzünden" yok; hatırlanan ekranlarda da yok.
6. **Ağaç etiket koymaz.** Kavşak'ta K4 bir kesişim olarak çizilir; "kaza nedeni" diye bir işaret taşımaz. Oyuncu ilişkiyi yollar biriktikçe kendisi görür.

### 1.4 Kaza hiçbir tekil tercihin cezası değil
| Tek bir tercih | Kıl payı (A) olduğu yol | Kaza olduğu yol |
| --- | --- | --- |
| "Koyacağım." | ① | ② |
| Söz | ④ | ③ |
| Kask | ① | ③ |
| Nuri'ye yaz | ④ | ② |
| Kaan'a bir şey göndermek | ④ (satır) | ② (fotoğraf) |
| Kaan'a hiçbir şey göndermemek | ① | ③ |

- Her tercih hem kazaya hem kıl payına çıkıyor. Hiçbir tercih tek başına sonucu belirlemiyor.
- **Kazanın doğrudan eylemi her hayatta aynı:** "*Geçerim,* der Mert. Gaz verir." [KAYNAK K4]. Bu, oyuncunun seçmediği, Mert'in alışkanlığı.
- **Kaza "kötü son" değil:**
  - Oyunun yapıldığı (B) ve Derya'nın masasının var olduğu (B, C) hayatlar kazadan sonra gelir.
  - Kazasız hayatın teması [KAYNAK A çizgisi]: "Hiçbir şey olmadı. Borç, yalan ve gece aynen sürüyor."
- **Paylaşmak cezalandırılmıyor:** ② ile ④'te Mert Kaan'a bir şey gösterir; biri kazaya, biri kıl payına çıkar.

### 1.5 Kaynak uyumu
Revizyon 4'teki tutarlılık tablosu geçerli: 9. belge §1.4. Bütün `k_texted` varyantları dört durumda da anlamlı. Bu revizyonda eklenenler:

| Kaynak | Uyum |
| --- | --- |
| K1 "stüdyonun mor ışıkları" | Kaan gece çalışıyor: ① ve ②'deki "işinde" hâli |
| P2 "Cevap yazmaz." "iki mavi tik" | Okundu bilgisi bu dünyada var. ②'deki okunmamış fotoğraf bu dili kullanır; yeni bir dil kurulmaz. |
| P3 "Telefon yine titrer." | Titreşim Mert'in hayatında sıradan bir sestir. |
| P9 "Telefon masada, yüzüstü." | Mert'in alışkanlığı; ① ve ③'te telefona bakmadan çıkması bununla uyumlu. |
| C2 üç mesaj | ③'te sözün sorusu; ②'de fotoğrafın devamı |
| A20 "hâlâ o üç satır" | ④'te ertelenmiş söz; ①'de hiç verilmemiş söz |

**Faz 1'de metin önerisi gerekenler** (Revizyon 4'e ek):
- Ç2'nin sağ tarafında Kaan'ın cevabının işlevi kesinleşti: bu gece uyanık ve bekliyor.
- K3a'nın ⟨¬`k_promised`⟩ satırının işlevi kesinleşti: fotoğraf iletilir ama okunmaz.
- K3a'nın ⟨`k_promised`⟩ satırının işlevi kesinleşti: cevap kapıda, Mert kaskı alırken titreşir.

---

## 2. K-24: (c) onaylandı (V-14)
**Karar:** İlk oyun-içi kapıdan girilir. Hayat tamamlandığında oyuncu Mert'in koridoruna döner. Koridorun anlamı oyuncunun deneyimiyle açılır.

**Onaylanan deneyim [ÖNERİ, ayrıntı Faz 3]:**

| An | Oyuncu görür, duyar | Kaynak |
| --- | --- | --- |
| Giriş | B14a/b'den sonra Mert'in odası; geçiş; kamera Yanlış Kapı'nın önünde. Koridor görünmez. | `view_approach` [KAYNAK] |
| Ritüel | Kapının sesi; beklerse ikinci ses; "Arala"; an; "İçeri gir" (basılı tut) | `_approach`, `_peek`, `_enter`, `doors.json` [KAYNAK] |
| Hayat | Yanlış Kapı'nın tamamı; aynı JSON, aynı sonlar | 0.4 [KAYNAK] |
| Dönüş | Işık gözde. Oyuncu Mert'in koridorunda durur. Yanlış Kapı sönük, önünde çiçekler. Öteki çerçeveler karanlık ve sessiz. "Arkanda bir kapı kapandı." | `_start_return`, `lived`, K-22 [KAYNAK] |
| Eşik | Oyuncu eşiğe yürür; geçiş; Mert'in odası: B15 | — |

- **Söylenmeyen:** Bu koridorun açılıştaki koridor olduğu, kimin koridoru olduğu. "Koridor" kelimesi BV metninde geçmez (K-19).
- **"Diğerlerinin ardında hayatlar sürüyor."** satırı bugünkü dönüşte zaten var. [YORUM] Mert'in koridorunda bu satır bir vaat gibi okunur: kapılar henüz karanlık, ama bir gün yapılacak. Metin değişmez.
- **Kaynak uyumu:** B15 "Dördüncü hafta, cumartesi" Mert'in evinde başlar [KAYNAK]. Dönüşün eşiği bu odaya açılır; arada hiçbir metin eklenmez.
- **İkinci oyun anı (B16 sonrası):** Koridor tanıdıktır; yeni olan, 200 TL'nin ilk kez yanan ışığıdır. Merdivende "Tanıma"dan sonra "büyüme" gelir.
- **Kapalı anlar (K-27):** Her zaman yalnızca kapı. Oyuncu koridoru ilk kez yalnızca bir hayatı yaşayıp dönerken görür.

---

## 3. K-26: Derya'nın B ve C'si nasıl farklılaşıyor?

**Senin sorun:** Fark yalnızca borcun ortaya çıkış biçimi mi? Değil. Aşağıdaki harita, aynı kök farkın Derya'nın kararlarını, ilişkilerini ve hayatının sonraki halini nasıl ayırdığını gösteriyor. Yeni sahne yazılmadı.

### 3.1 Kök fark: Derya'nın kendi kararı [ÖNERİ]
İşe girerken Derya iki korkudan birine göre davranır:
- **B · bordro:** Annesini korur. Avansla gecikmiş taksitleri 90 gün dolmadan kapatır.
  - [YORUM] A8'de ikinci haftanın salı günü gecikme 94 gün [KAYNAK]. Kaza haftasında 80'ler. Birinci hafta ödenirse sınır aşılmaz.
- **C · elden:** İşini korur. Adı şubeden geçen maaş listesine girmez. Nakit kiraya gider; gecikme 90 günü aşar.

[YORUM] Bu, Derya'nın özünden çıkan iki davranış: başkasını korumak için kendini görünmez kılmak. Hangisini koruyacağı iki hayatta farklı.

### 3.2 Nedensel harita
```mermaid
flowchart TB
  K((Kaza: boş vardiya)) --> I[Nuri'nin ilanı · görüşme<br/>'Borcum var' · 'Kılıç' · 'Perşembe olur']
  I --> RB[B · bordro ve avans<br/>annesini korur]
  I --> RC[C · elden, kayıtsız<br/>işini korur]

  subgraph BH["B · EKRAN: Derya'nın iş hayatı"]
    RB --> B1[Taksitler kapanır<br/>eve zarf gelmez · annesi bilmez]
    B1 --> B2[Mert masaya gelir · Selim kitabı bırakır<br/>B10–B12]
    B2 --> B3{B13 Mert: 'Durakta.'}
    B3 -- b_told --> B4{B14 'Baba.'}
    B4 -- d_b_named --> B5[Annesinden habersiz baba<br/>pazar günleri Sinop'tan telefon]
    B1 --> B6[Dördüncü hafta: maaş listesi<br/>Banu Hanım]
    B6 --> B7{Liste}
    B7 -- d_b_owned --> B8[İşte doğruyu söyler<br/>ay sonuna kadar tek iş]
    B7 -- yok --> B9[Bir 'Hallettim' daha<br/>yalan bir hafta daha tutar]
    B8 --> B10{B18 kadro}
    B9 --> B10
    B10 -- d_stayed --> B11[Banka biter · çevirmen ve gece resepsiyonisti<br/>annesine: otel · 'Hangi otel?']
    B10 -- hayır --> B12[Banka kalır · masa Mert'e<br/>'D 4. D 5.' çizilmez]
  end

  subgraph CH["C · EV: Derya'nın ev hayatı"]
    RC --> C1[Gülten gece üçte · C7]
    C1 -- d_c_opened --> C2[Bir yabancıya açılır<br/>'Sen de, kızım.']
    RC --> C3[İkinci hafta: ihtarname eve gelir<br/>Nevin açar]
    C2 -.-> C4
    C3 --> C4{Zarf}
    C4 -- d_c_home --> C5[Evde aynı gerçek<br/>kredi, gece işi, dekontlar]
    C4 -- yok --> C6['Hallettim' yine<br/>annesinin gözü önünde]
    C5 --> C7{C15 'Gelen benim.'}
    C6 --> C7
    C7 -- d_c_named --> C8[214 · 'D 27'<br/>annesi nerede olduğunu biliyor ya da bilmiyor]
    C8 --> C9{C16 Nuri'nin itirafı + kadro}
    C7 -- hayır --> C9
    C9 --> C10[d_c_home: itiraf eve gider<br/>yok: bir sır daha]
  end
```

### 3.3 Kararlar: sıra, anlam, kimi değiştirir
| | B · EKRAN | C · EV |
| --- | --- | --- |
| **Derya'nın kararları** | B14 "Baba." · **Liste** · B18 kadro | C7 açılmak · **Zarf** · C15 "Gelen benim." · C16 kadro |
| **Karar sayısı** | 3 | 4 |
| **İlk kararını kim tetikler?** | Mert ("Durakta.") [KAYNAK B13] | Gülten'in sorusu [KAYNAK C7] |
| **Kendi başına verdiği karar** | Liste: işte doğruyu söylemek | Zarf: evde doğruyu söylemek; "Gelen benim": kendi sesiyle |
| **Kararların ekseni** | Kim olarak çalışacak? Banka mı, masa mı, çeviri mi? | Kime karşı dürüst olacak? Annesine, babasına, kendine |
| **Kimin hayatını değiştirir?** | Banu (kural), Nuri (kadro), Mert (masa: F2), Selim (pazar telefonu) | Nevin (gerçek), Gülten ve Mert (C7: ameliyat ilk sabah söylenir), Selim (214), Nuri (itirafın gittiği yer) |

### 3.4 İlişkiler: B'de iş dünyası, C'de aile
| İlişki | A (karşılaştırma) [KAYNAK] | B · EKRAN | C · EV |
| --- | --- | --- | --- |
| **Nevin** | `d_a_told`: Derya borcu çözdükten sonra söyler | Sona kadar kapalı. Yalnızca `d_stayed` ise "Hangi otel?" [KAYNAK B18a] | İkinci haftada açılır: zarf. `d_c_home` ise her şeyi bilir |
| **Selim** | Durakta, tanımadan (A17–A19) | Mert'in itişiyle; annesinden **gizli** | Kendi sesiyle; `d_c_home` ise annesinin **bildiği** bir gecede |
| **Nuri** | "Selim iyi mi?" (Mert'e) | İşveren: "Sen titizsin." [KAYNAK B18] | Tanık: "O gece annene 'Gelmeyecek' diyen bendim." [KAYNAK C16] |
| **Banka ve Banu** | İyilik: yapılandırma [KAYNAK A9a] | Kural: tek iş [ÖNERİ] | Görünmez kalır |
| **Mert** | Bir telefon sesi (tahsilat) | Masada yan yana; "Durakta." | Hiç karşılaşmaz [KAYNAK 3. belge §3.4] |
| **Gülten** | — | — | Gece üçte bir yabancı; "Sen de, kızım."; peçete [KAYNAK C7, C16a] |

[YORUM] B'nin Derya'sı dış dünyada birinin kızı değil, bir çalışan olarak sınanıyor. C'nin Derya'sı iki annenin arasında, bir kız olarak sınanıyor. Mert'in B'si ekran, C'si ev; Derya'nınki de öyle.

### 3.5 Sonraki yaşam: altıncı haftada Derya nerede?
| | B · EKRAN | C · EV |
| --- | --- | --- |
| **İşi** | `d_stayed`: banka biter, kadrolu gece resepsiyonisti ve ilk kitabın çevirmeni. ¬: banka, öğle aralarında çeviri [KAYNAK B18a/b] | `d_stayed`: kadro; camın altında iki kâğıt. ¬: "Mert dönsün." Nuri: "Bir hafta daha düşün." [KAYNAK C16a/b] |
| **Borcu** | Kapanmış. `d_b_owned` ise banka da biliyor. | Sürüyor. `d_c_home` ise artık evde birlikte taşınıyor. |
| **Evi** | Değişmemiş; annesi kızının nerede çalıştığını yeni öğreniyor ya da hiç öğrenmiyor | Değişmiş ya da yalanın üstüne bir kat daha |
| **Babası** | `d_b_named`: pazar telefonları; yüz yüze değil | `d_c_named`: 214'ün ışığı; "Sinop'tan bir misafir" [KAYNAK F4] |
| **Geçmiş bilgisi** | 21 yıl önceki gecenin yalnızca babasının anlattığı yarısı | `d_c_home` ise Nuri'nin itirafı eve gider. [YORUM] Nevin, o gece Selim'in bir saat sonra geldiğini ilk kez öğrenebilir. Bunun sonucu gösterilmez; açık kalır. |
| **Açık kalan soru** | Annesi "Hangi otel?"in cevabını ne yapacak? | Annesi o bir saati ne yapacak? |

- **Geçmiş değişmez; bilinen değişir** (2. belge, ilke 11).
- [YORUM] Story Bible Nevin'in Selim'in 22:00'de geldiğini bilip bilmediğini açıkça söylemiyor. Nuri'nin C16'da bunu Derya'ya bir itiraf olarak söylemesi, kimsenin bilmediğine işaret ediyor. Faz 1'de Bible'a bir satır olarak sorulacak; onaysız varsayılmaz.

### 3.6 Story Bible ve kaynakla uyum
| Kaynak | İçerik | Uyum |
| --- | --- | --- |
| Bible, Derya "Bugün" | Otel Lale'nin maaşları Derya'nın şubesinden yatar. | B'nin listesi buna dayanır. |
| Bible, Derya "Problemi" | Personelin gecikmiş borcu disiplin konusu; annesine "Hallettim". | İki risk de Bible'da var; yalnızca hangi hayatta gerçekleştiği yeni. |
| Bible, "İşe girişi (B, C)" | "Bankaya söylemez; bankada ikinci iş yasaktır." | Korunur: B'de de söylemez, banka listeden öğrenir. |
| 04 Z1 | "Geçici gece resepsiyonisti · bankadan gizli" | B'de bordrolu ama geçici; C'de kayıtsız ve geçici. İkisi de geçici, ikisi de bankadan gizli başlar. |
| Bible, hedef | "B ve C'de dördüncü haftada teslim eder, beşinci haftada kabul alır." | Değişmez. B'de teslim haftası Liste haftasıdır: baskı artar, takvim aynı. |
| Bible, Nevin | Sahneye çıkmaz; sözleri aktarılır. | C'de yeni bir Nevin sözü yok; tepki C16'daki mevcut satırla. |
| Bible, Nuri | "C'de itiraf eder." | Değişmez; yalnızca itirafın nereye gideceğine bir satır. |
| Bible, "Kararları ve başkalarına etkisi" | Derya'nın kararları ve kimi değiştirdikleri | Faz 1'de iki satır eklenir: Liste (B: Banu, kadro kararı yoluyla Mert) ve Zarf (C: Nevin; C16 yoluyla Nuri'nin sırrı). |
| 04 Z6 | d_c_opened → "Derya annesine anlatır" | **Değişir (onayınla):** "Annesine anlatır" halkası Zarf'ın sağ tarafına taşınır. `d_c_opened` Zarf kartının tonunu ve etiketini belirler. Gülten'den Derya'ya giden itiş korunur; artık kendi kararıyla tamamlanır. |
| C16 metni | ⟨`d_c_opened`⟩ "Annesine her şeyi anlatmıştı..." | Satır aynen kalır; koşulu `d_c_home` olur. |
| A18 | ⟨`d_a_told`⟩ annesine doğrusunu söyler | Çakışmaz: 9. belge §3.5. |

### 3.7 Yeni bayraklar ölü değil
| Bayrak | Yazıldığı yer | Okunduğu yerler |
| --- | --- | --- |
| `d_b_owned` | Liste (B, dördüncü hafta) | B18'in kurulum satırı (son tarih ya da bir hafta daha tutan yalan); isteğe bağlı F4 "Ekran" |
| `d_c_home` | Zarf (C, ikinci hafta) | C15 (annesi nerede olduğunu biliyor); C16'nın mevcut satırı; C16'da itirafın gideceği yer; isteğe bağlı F4 "Ev" |

### 3.8 Ağaca etkisi [ÖLÇÜM + hesap]
| Kol | Bugün [ÖLÇÜM `bos_vardiya.json`] | Revizyon 5 sonrası [hesap] |
| --- | --- | --- |
| A | 1.344 | 1.344 |
| B | 384 | 768 |
| C | 1.024 | 2.048 |
| **Toplam** | **2.752** | **4.160** |

- Ölçüm: gövde 8 yol (P3 × P7 × K3); kollar içinde A 168, B 48, C 128 yol. 8 × 344 = 2.752.
- K-01, yol sayısını değiştirmez: Ç2 eklenir, ama her kola giden iki Ç2 × K3 bileşiminden yalnızca biri o kola çıkar.
- [YORUM] Derya'nın iki yeni kararı, B ve C'nin içinde Derya'nın dört farklı hayat sonunu açar. Derya'nın ağacı (Faz 4) bunların üstüne kurulur.

### 3.9 Faz 1'de metin önerisi gerekecek yerler (şimdi yazılmadı)
- B9 ve C3c'ye birer satır: işi nasıl kabul ettiği.
- B14c: Liste kartı ve iki sonucu.
- C11d: Zarf kartı ve iki sonucu. `d_c_opened` ise sağ tarafın etiketi değişir.
- B18'e bir koşullu kurulum satırı.
- C15'e ve C16'ya birer koşullu satır.
- İsteğe bağlı: F4'e iki koşullu satır.
- Bible'ın Derya bölümüne ve 04 Z6'ya güncelleme.

---

## 4. K-27: Kapalı oyun anı neden hata gibi görünmemeli, nasıl görünmez?

### 4.1 Oyuncunun hata sanabileceği şeyler
1. Basınca hiçbir şey olmaması.
2. Açıklama olmaması.
3. Sıkışıp kalmak; çıkışı bulamamak.
4. Hata sesi ya da titreyen ekran.
5. Daha önce öğrendiği kurala aykırı bir davranış.

### 4.2 Karşılığı: yeni metin olmadan dört katman
**Katman 1 · Anlatı kıskacı.** Kapalı an her zaman, kapının açılmadığını **söyleyen** mevcut iki satırın arasına girer.

| Yer | Önceki satır [KAYNAK] | Kapalı an | Sonraki satır [KAYNAK] |
| --- | --- | --- | --- |
| **C10a** (`c_showed`) | "Annesi gözlüğünü takar, ok tuşlarına basar: bir lobi, bir masa, açılmayan bir kapı." | Oyuncu aynı kapıya yaklaşır, aralar. | "— Açılmıyor. — Arkasını yazmadım. — Hiç yazmazdın." |
| **A20** | "*Lobi_son_SON*'da hâlâ o üç satır var. Bir de kaza gecesi başlanmış yarım bir sahne: *masada başka biri.*" | Kartın metni ile kararı arasında: Mert dosyayı açar; oyuncu kapıya yaklaşır, aralar. | Kartın kararı: ◀ "Bu sefer de olmadı." ▶ "Olduğu kadarını gönder" |

- [YORUM] Oyuncu kapıya varmadan önce kapının açılmadığını okumuştur. Açılmaması bir sürpriz değil, beklenen bir doğrulamadır.
- **Revizyon 4'ten düzeltme:** A'daki kapalı an "A20'den önce" değil, **A20'nin metninden sonra, kararından önce** gelir. Böylece ondan önceki satır da sonraki karar da onu karşılar.

**Katman 2 · Öğrenilmiş görsel dil.** Kapalı kapı, oyuncunun oyunun ilk dakikasında gördüğü karanlık kapıların aynısıdır.
- [KAYNAK K-22, onaylandı] Açılış koridorundaki yapılmamış kapılar karanlık, sessiz ve gölgesizdir.
- Oyuncu bu dili açılışta öğrenmiştir: karanlık kapı henüz bir hayat taşımaz.
- Yeni bir kural yok.

**Katman 3 · Fiziksel tepki: kapı cevap verir, ama ardında bir şey yok.** Bugünkü aralama hareketinin kendisi kullanılır [KAYNAK `corridor.gd` `_peek`, `door.gd`]:

| Adım | Ne olur | Kaynak |
| --- | --- | --- |
| Yaklaşma | Ayak sesleri; kamera kapının önüne gelir. Altyazı yok: kapının sesi yoktur. | `_approach`, `sfx("steps")` |
| "Arala" | Kol iner. Dil küçük bir sarsıntıyla kurtulur. Kapı aralanır, yumuşak ve yavaş. | `handle_turn`, `open_angle` (TRANS_BACK, TRANS_SINE) |
| Aralık | Aralıkta ışık yok. Kapının ışık seviyesi sıfır olduğu için aralığa ışık sızmaz; yalnızca karanlık. | `door.gd`: ışık sızması `light_level` ile çarpılır |
| Ses | Kapının açılma sesi ve bugünkü alçak geçiren süzgecin açılması. Ama kapının bir ses döngüsü yok: açılınca duyulan şey **hiçbir şey**dir. Dış sahnenin ortam sesi (lobi, oda) bu sırada kısılır. | `sfx("door_open")`, `open_door_sound`, ortam sesi geçişleri |
| Not satırı | "Kapı bundan fazla açılmıyor." Tek satır; mevcut metin. | `_peek`, girilemez kapı dalı |
| Düğme | Yalnızca "Vazgeç". "İçeri gir" ve basılı tutma çubuğu hiç görünmez. | `_set_buttons("", "Vazgeç")` |

- [YORUM] Hata, tepkisizliktir. Burada kapı her zaman cevap verir: kol, dil ve aralık. Açılmayan şey kapı değil, ardındaki hayattır.
- **Hata sesi, sarsıntı, titreme ve kırmızı uyarı yok.** Bütün sesler kapının kendi sesleridir.
- **Tekrarlanan dokunuş:** Kapı aynı aralıkta kalır; her dokunuş aynı sonucu verir, artan bir uyarı yok. Bugünkü durum makinesinde aralıkta yalnızca "Vazgeç" bekler.

**Katman 4 · Kapanış ve kayıt: oyun bu anı hatırlar.**
- **"Vazgeç":** Bugünkü dönüş [KAYNAK `_turn_away`]: kapı kapanır, kapanma sesi. Altyazı:
  > "Bu ihtimal olduğu yerde kalıyor."
  - Mevcut metin. [YORUM] Yazılmamış kapı için tam anlamıyla doğru: bir ihtimal, olduğu yerde.
- Ardından bugünkü giriş solmasının tersi; dış sahneye dönülür ve kıskacın ikinci satırı gelir.
- **Ağaçta işaret:** Kavşak'ta o yaşanışın dalında "yazılmamış kapı" simgesi (2. belge §8). Oyun bu anı bir olay olarak kaydetmiştir.
- **Hayat başına bir kez.** Aynı yaşanışta tekrarlanmaz. Yeniden yaşamada "hatırlanan ekran" kuralıyla kısalır.

### 4.3 Hata sinyali → karşılığı
| Oyuncunun hata sanabileceği | Neden öyle okunmaz |
| --- | --- |
| Basınca hiçbir şey olmaması | Kol, dil, aralık: kapı her zaman cevap verir. |
| Açıklama olmaması | Önceki satır ve sonraki satır söyler; not satırı "Kapı bundan fazla açılmıyor." |
| Sıkışmak | Tek düğme "Vazgeç", hep görünür. |
| Hata sesi | Yok; yalnızca kapının sesleri ve sessizlik. |
| Tutarsızlık | Açılıştaki karanlık kapılarla aynı görünüş; girilemez kapıyla aynı cümle. |
| "Bir şey kaçırdım" hissi | "Bu ihtimal olduğu yerde kalıyor." ve ağaçtaki işaret: oyun bunu bir son olarak kaydeder. |

### 4.4 Yeni ne gerekir?
- **Metin:** Yok.
- **Görsel:** Yok. Karanlık çerçeve ve aralanan kapı bugünkü çizimde var.
- **Ses:** Yok. Kapı ve ayak sesleri, süzgeç ve ortam sesi geçişleri var.
- **Kod (Faz 3'te):** Bugünkü girilemez kapı dalının, ışığı sıfır ve ses döngüsü olmayan bir kapıyla oyun anı içinde çağrılması; ortam sesinin aralık süresince kısılması; ağaca işaret.

### 4.5 Reddedilen seçenekler
| Seçenek | Neden olmaz |
| --- | --- |
| Kilitli kapı: yalnızca kol iner, kapı hiç aralanmaz | "Ardında bir şey var ama kilitli" demek olur. Doğrusu "ardında henüz bir şey yok". |
| Birkaç saniye sonra kendiliğinden kapanması | Oyuncunun elinden anı alır; bugünkü ritüel hiçbir kapıyı kendiliğinden kapatmaz. |
| Telefon titreşimi (cihaz) | Yeni bir dil; kazanın titreşimiyle karışır. |
| Ekranda kısa bir yazı ("Mert bunu yazmadı.") | Yeni metin; bağı açıkça söyler (K-19). |

### 4.6 Faz 3 oyun testi ölçütü
- Oyunculara kapalı andan sonra "Ne oldu?" diye sorulur.
- Hedef: "hata" ya da "bozuk" diyen oyuncu olmaması; "yazılmamış", "boş", "henüz yok" gibi tarifler.
- Hedef tutmazsa sırasıyla şunlara bakılır: ortam sesinin kısılma süresi, aralığın genişliği, kıskacın satırlarının yeri.
- Yeni metin bu testten sonra da yalnızca senin onayınla düşünülür.

---

## 5. Temel hedefe göre denetim
**Hedef:** Oyuncunun seçimleriyle bambaşka hayatların, karakterlerin ve olayların doğduğu, biten hayatların yeniden keşfedilebildiği gerçek bir yaşam ağacı. Mert'in oyunu, bu yapının içinde zamanla keşfedilen ikinci bir katman.

| Hedefin unsuru | Bu revizyonun katkısı | Dürüst sınır |
| --- | --- | --- |
| **Seçimlerle bambaşka hayatlar** | Kök, tek bir kart değil Mert'in o gecesinin dokusu: söz ve telefon. Dört yol, iki hayat. Derya'nın B'si ve C'si iki ayrı hayat: iş ve ev. | Kol sayısı hâlâ üç. D ve E senin kararınla beklemede (V-8). |
| **Karakterler doğar** | Kaan'ın iki gecesi (bekleyen, işindeki); Banu'nun B'deki yeni yüzü; Nevin'in C'de evine gelen olay | Nevin sahne dışında kalır; bu bir sınır değil, Bible'ın kuralı. |
| **Olaylar doğar** | Okunmamış bir fotoğraf; kapıdaki titreşim; maaş listesi; ihtarname; açılmayan kapılar | Hepsi Bible'da zaten var olan risklerden ve nesnelerden doğuyor; dünyaya yabancı bir şey eklenmiyor. |
| **Biten hayatlar yeniden keşfedilir** | K-03 (onaylı); K4 kesişimi ağaçta iki kararın ilişkisini gösterir; kapalı anlar ağaçta işaret bırakır; yol sayısı 2.752'den 4.160'a | İnce dallar ağaçta ince çizilir; Derya'nın kararları ancak Derya'nın ağacıyla (Faz 4) öne çıkar. |
| **Mert'in oyunu ikinci katman** | K-24 (c): koridor bir hayat yaşandıktan sonra tanınır. K-27: A ve C'de de Mert'in oyununda bir kapı vardır, ama açılmaz. Hiçbir satır bağı söylemez. | İlk açık kapı hâlâ ancak B'de (V-6): oyun ancak Mert onu yaptığında açılır. |

---

## 6. Onay bekleyen kararlar
| # | Karar | Durum | Önerim |
| --- | --- | --- | --- |
| K-01 | Kaan'ın mesajı sahne akışıyla | Koşullu onay → **netleştirildi** | §1: Kaan'ın iki hâli; Ç2'de Kaan'ın cevabı; K3a'nın iki satırı; titreşim kaza işareti değil |
| K-24 | Oyun anı kadrajı | **Onaylandı: (c)** (V-14) | — |
| K-26 | Derya'nın B ve C'si | Koşullu onay → **nedensel harita** | §3: iş ve ev; 04 Z6'daki değişiklik ve Bible'a eklemeler Faz 1'de |
| K-27 | Kapalı oyun anı | Koşullu onay → **netleştirildi** | §4: anlatı kıskacı, öğrenilmiş dil, fiziksel tepki, kapanış ve kayıt. A'daki yer: A20'nin metninden sonra, kararından önce. |
