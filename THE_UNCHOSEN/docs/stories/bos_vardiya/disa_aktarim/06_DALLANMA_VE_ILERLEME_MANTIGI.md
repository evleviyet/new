# BOŞ VARDİYA — Dallanma ve ilerleme mantığı
*Revizyon 02.2 · Oyun verisinden (`data/stories/bos_vardiya.json`) otomatik çıkarıldı.*

## 1. Genel akış

```mermaid
flowchart TD
  P[PROLOG · P0–P9<br/>bir önceki perşembe] --> K[KIRILMA · K0–K4<br/>kaza gecesi]
  K --> H{K5 · Kavşak<br/>üç kapı}
  H -->|FREN| A[A · FREN<br/>kaza olmadı]
  H -->|EKRAN| B[B · EKRAN<br/>kaza oldu, oyunu yaptı]
  H -->|EV| C[C · EV<br/>kaza oldu, oyunu yapmadı]
  A -->|A kapısı kapanır| H
  B -->|B kapısı kapanır| H
  C -->|C kapısı kapanır| H
  H -->|üç kapı da yaşandı| F[FİNAL · Son Perşembe<br/>F0–F5]
  F --> S((F6 · SON))
```

## 2. Kurallar

1. **Ortak gövde:** Prolog ve Kırılma her oyunda bir kez oynanır.
2. **Kavşak (K5):**
   - Üç kapı istenen sırayla açılır; her biri yalnızca bir kez.
   - Yaşanmış kapının düğmesi ve açıklama satırı görünmez.
   - Bir hayat bitince oyun kavşağa döner ve K5'in kısa hâlini gösterir: son satır ve kalan kapılar.
   - Üç kapı da yaşanınca kavşakta düğme kalmaz ve oyun Son Perşembe'ye geçer.
3. **Dünyalar ayrıdır:**
   - A, B ve C aynı kökten ayrılan üç dünyadır.
   - Bir hayatın bayrakları diğer hayatlardaki metni değiştirmez. Yalnızca Prolog ve Kırılma bayrakları (`p_…`, `k_…`) her yerde okunabilir.
   - Final üç dünyanın bayraklarını birlikte okur.
   - Bu, oyun verisinde doğrulandı: `tools/bv_check.py` T4, dünyalar arası sızıntı 0.
4. **Koşullar:**
   - Bir ekran ya da satır, koşulu doğruysa görünür. `¬` değil, `∧` ve, `∨` veya demektir.
   - Koşulu tutmayan ekranlar atlanır; oyun bir sonraki uygun ekrana geçer.
5. **Bayraklar:** Varsayılan olarak kapalıdır. Bir seçenek bayrağı açar, bir daha kapanmaz.
6. **Kart seçenekleri:**
   - Bir kartın seçeneği önceki bir karara göre farklı yazılabilir. Örnekler: A11 sol seçeneği `d_a_told`'a, C11 sağ seçeneği `c_showed`'a göre değişir.
   - Seçeneğin sonucu aynı kalır.
7. **Tek son:**
   - Son ekran F6 sabittir.
   - Farklılık F1–F4'teki koşullu satırlardan gelir. Ayrıntı için `05_SONLAR.md`.
8. **Ahlak puanı yok:** Hiçbir seçimin doğru ya da yanlış etiketi yok, sayı tutulmaz.

## 3. Ekranlar arası geçiş tablosu

Her ekrandan nereye gidilebildiğini gösterir. Uzun ekranların sayfalara bölünmesi gösterilmez; tablo belge ekranları düzeyindedir.
- **sonra:** Koşulsuz geçiş.
- **koşul / aksi hâlde:** Bayraklara göre dallanma.
- **◀ / ▶:** Kart seçenekleri.

| Ekran | Tip | Ekranın koşulu | Gidiş | Nasıl | Yazılan bayrak |
| --- | --- | --- | --- | --- | --- |
| P0 | BÖLÜM | — | P1 | sonra | — |
| P1 | METİN | — | P2 | sonra | — |
| P2 | METİN | — | P3 | sonra | — |
| P3 | KART | — | P3b | ◀ Sonra ararım | — |
|  |  |  | P3a | ▶ Aç | `p_answered` |
| P3a | METİN | p_answered | P4 | sonra | — |
| P3b | METİN | ¬p_answered | P4 | sonra | — |
| P4 | ARA SAHNE | — | P5 | sonra | — |
| P5 | METİN | — | P6 | sonra | — |
| P6 | METİN | — | P7 | sonra | — |
| P7 | KART | — | P7a | ◀ Bir çay götür | `p_tea` |
|  |  |  | P8 | ▶ "On bir buçuk." | — |
| P7a | METİN | p_tea | P8 | sonra | — |
| P8 | METİN | — | P8b | sonra | — |
| P8b | METİN | — | P9 | sonra | — |
| P9 | METİN | — | K0 | sonra | — |
| K0 | BÖLÜM | — | K1 | sonra | — |
| K1 | METİN | — | K2 | sonra | — |
| K2 | METİN | — | K3 | sonra | — |
| K3 | KART | — | K4 | ◀ Kask, anahtar, kapı | — |
|  |  |  | K3a | ▶ Nuri Bey'e yaz | `k_texted` |
| K3a | METİN | k_texted | K4 | sonra | — |
| K4 | ARA SAHNE | — | K5 | sonra | — |
| K5 | DALLANMA | — | A0 | kapı FREN (⟨¬a_done⟩) | — |
|  |  |  | B0 | kapı EKRAN (⟨¬b_done⟩) | — |
|  |  |  | C0 | kapı EV (⟨¬c_done⟩) | — |
|  |  |  | F0 | açılmamış kapı kalmadıysa | — |
| A0 | BÖLÜM | — | A1 | sonra | — |
| A1 | METİN | — | A2 | sonra | — |
| A2 | KART | — | A3b | ◀ "Bir şey olmadı amca. İyi geceler." | — |
|  |  |  | A3a | ▶ "Gözleriniz görmüyor, değil mi? Taksi çağırayım." (varsayılan hâli) | `a_taxi` |
|  |  |  | A3a | ▶ "Arabayı bırakın. Taksi çağırayım." (⟨¬p_tea⟩) | `a_taxi` |
| A3a | METİN | a_taxi | A4 | sonra | — |
| A3b | METİN | ¬a_taxi | A4 | sonra | — |
| A4 | METİN | — | A5 | sonra | — |
| A5 | BÖLÜM | — | A6 | sonra | — |
| A6 | METİN | — | A7 | sonra | — |
| A7 | BÖLÜM | — | A8 | sonra | — |
| A8 | METİN | — | A9 | sonra | — |
| A9 | KART | — | A9b | ◀ "Ulaşılamadı" yaz | — |
|  |  |  | A9a | ▶ Banu Hanım'a git | `d_a_told` |
| A9a | METİN | d_a_told | A10 | sonra | — |
| A9b | METİN | ¬d_a_told | A10 | sonra | — |
| A10 | METİN | — | A11 | sonra | — |
| A11 | KART | — | A11a | ◀ "Size bir şey söyleyeyim: yapılandırma diye bir şey var." (varsayılan hâli) | `d_a_helped` |
|  |  |  | A11a | ◀ "Yapılandırma hakkınız var. Ben de bugün dilekçe verdim." (⟨d_a_told⟩) | `d_a_helped` |
|  |  |  | A11b | ▶ Senaryoyu oku | — |
| A11a | METİN | d_a_helped | A12 | sonra | — |
| A11b | METİN | ¬d_a_helped | A12 | sonra | — |
| A12 | BÖLÜM | — | A13 | sonra | — |
| A13 | KART | — | A13a | ◀ Nuri Bey'den izin iste | `a_went` |
|  |  |  | A13b | ▶ Ara, para gönder | — |
| A13a | METİN | a_went | A14 | sonra | — |
| A13b | METİN | ¬a_went | A15 | sonra | — |
| A14 | KART | a_went | A14b | ◀ "İstanbul'daydım anne." | — |
|  |  |  | A14a | ▶ "Üç saat ötedeydim. Bir otelin masasında. Telefon yüzüstüydü." | `a_truth` |
| A14a | METİN | a_truth | A15 | sonra | — |
| A14b | METİN | ¬a_truth | A15 | sonra | — |
| A15 | METİN | — | A18 | koşul: a_taxi | — |
|  |  |  | A16 | koşul: ¬a_taxi | — |
| A16 | METİN | ¬a_taxi | A17 | sonra | — |
| A17 | KART | ¬a_taxi | A17b | ◀ Kitap çekmecede kalsın | — |
|  |  |  | A17a | ▶ Kitabı karşıya götür | `a_book` |
| A17a | METİN | a_book | A18 | sonra | — |
| A17b | METİN | ¬a_book | A18 | sonra | — |
| A18 | BÖLÜM | — | A19-T | koşul: a_taxi | — |
|  |  |  | A19-B | koşul: a_book | — |
|  |  |  | A19-N | aksi hâlde | — |
| A19-T | KART | a_taxi | A19-Tb | ◀ "Evet, 74." | — |
|  |  |  | A19-Ta | ▶ "Baba. Benim, Derya." | `d_a_named` |
| A19-N | KART | ¬a_taxi ∧ ¬a_book | A19-Nb | ◀ Eve dön | — |
|  |  |  | A19-Na | ▶ İçeri gir, sor | `d_a_asked` |
| A19-B | KART | a_book ∨ d_a_asked | A19-Ba | ◀ Ara | `d_a_called` |
|  |  |  | A19-Bb | ▶ Kaydet, arama | — |
| A19-Ta | METİN | d_a_named | A20 | sonra | — |
| A19-Tb | METİN | ¬d_a_named | A20 | sonra | — |
| A19-Na | METİN | d_a_asked | A19-B | sonra | — |
| A19-Nb | METİN | ¬d_a_asked | A20 | sonra | — |
| A19-Ba | METİN | d_a_called | A20 | sonra | — |
| A19-Bb | METİN | ¬d_a_called | A20 | sonra | — |
| A20 | KART | — | A20b | ◀ "Bu sefer de olmadı." | — |
|  |  |  | A20a | ▶ Olduğu kadarını gönder | `a_sent` |
| A20a | METİN | a_sent | K5 | sonra | `a_done` |
| A20b | METİN | ¬a_sent | K5 | sonra | `a_done` |
| B0 | BÖLÜM | — | B1 | sonra | — |
| B1 | ARA SAHNE | — | B2 | sonra | — |
| B2 | METİN | — | B3 | sonra | — |
| B3 | METİN | — | B3b | sonra | — |
| B3b | METİN | — | B4 | sonra | — |
| B4 | BÖLÜM | — | B5 | sonra | — |
| B5 | METİN | — | B6 | sonra | — |
| B6 | KART | — | B6b | ◀ "Hı hı anne." | — |
|  |  |  | B6a | ▶ Kulaklığı çıkar | `b_heard` |
| B6a | METİN | b_heard | B7 | sonra | — |
| B6b | METİN | ¬b_heard | B7 | sonra | — |
| B7 | BÖLÜM | — | B8 | sonra | — |
| B8 | BÖLÜM | — | B9 | sonra | — |
| B9 | METİN | — | B9b | sonra | — |
| B9b | METİN | — | B10 | sonra | — |
| B10 | BÖLÜM | — | B11 | sonra | — |
| B11 | METİN | — | B12 | sonra | — |
| B12 | METİN | — | B13 | sonra | — |
| B13 | KART | — | B13b | ◀ Fotoğrafı çek, sus | — |
|  |  |  | B14 | ▶ "Durakta. Daha gitmedi." | `b_told` |
| B13b | METİN | ¬b_told | B14b | sonra | — |
| B14 | KART | b_told | B14b | ◀ Yanında dur, hiçbir şey deme | — |
|  |  |  | B14a | ▶ "Baba." | `d_b_named` |
| B14a | METİN | d_b_named | B15 | sonra | — |
| B14b | METİN | ¬d_b_named | B15 | sonra | — |
| B15 | BÖLÜM | — | B16 | sonra | — |
| B16 | KART | — | B16a | ◀ "Tamam." | `b_shared` |
|  |  |  | B16b | ▶ "Benim borcum." | — |
| B16a | METİN | b_shared | B17 | sonra | — |
| B16b | METİN | ¬b_shared | B17 | sonra | — |
| B17 | KART | — | B17a | ◀ Kitabı çıkar. Onların. | `b_left_out` |
|  |  |  | B17b | ▶ Kalsın, isimleri değiştir | `b_used` |
| B17a | METİN | b_left_out | B18 | sonra | — |
| B17b | METİN | b_used | B18 | sonra | — |
| B18 | KART | — | B18b | ◀ "Bankada kalıyorum." | — |
|  |  |  | B18a | ▶ "Kabul." | `d_b_stayed` |
| B18a | METİN | d_stayed | K5 | sonra | `b_done` |
| B18b | METİN | ¬d_stayed | K5 | sonra | `b_done` |
| C0 | BÖLÜM | — | C1 | sonra | — |
| C1 | ARA SAHNE | — | C2 | sonra | — |
| C2 | METİN | — | C2b | sonra | — |
| C2b | BÖLÜM | — | C3 | sonra | — |
| C3 | KART | — | C3b | ◀ "Evin önünde." | — |
|  |  |  | C3a | ▶ "Otogarın orada." | `c_half` |
| C3a | METİN | c_half | C3c | sonra | — |
| C3b | METİN | ¬c_half | C3c | sonra | — |
| C3c | BÖLÜM | — | C4 | sonra | — |
| C4 | BÖLÜM | — | C5 | sonra | — |
| C5 | METİN | — | C6 | sonra | — |
| C6 | METİN | — | C7 | sonra | — |
| C7 | KART | — | C7b | ◀ "Para lazım." | — |
|  |  |  | C7a | ▶ Anlat | `d_c_opened` |
| C7a | METİN | d_c_opened | C7c | sonra | — |
| C7b | METİN | ¬d_c_opened | C7c | sonra | — |
| C7c | METİN | — | C8 | sonra | — |
| C8 | BÖLÜM | — | C9 | sonra | — |
| C9 | METİN | — | C10 | sonra | — |
| C10 | KART | — | C10a | ◀ Çantayı aç, göster | `c_showed` |
|  |  |  | C10b | ▶ "İş şeyleri, anne." | — |
| C10a | METİN | c_showed | C10c | sonra | — |
| C10b | METİN | ¬c_showed | C10c | sonra | — |
| C10c | METİN | — | C11 | sonra | — |
| C11 | KART | — | C11a | ◀ "Anne, şirket yok." | `c_confessed` |
|  |  |  | C11b | ▶ "Bekliyorlar." (varsayılan hâli) | — |
|  |  |  | C11b | ▶ "Bir süre, anne." (⟨c_showed⟩) | — |
| C11a | METİN | c_confessed | C11a2 | sonra | — |
| C11a2 | METİN | c_confessed | C12 | sonra | — |
| C11b | METİN | ¬c_confessed | C12 | sonra | — |
| C12 | METİN | — | C13 | sonra | — |
| C13 | KART | — | C13a | ◀ Gişeye git, bir bilet al | `c_went` |
|  |  |  | C13b | ▶ "Ameliyattan sonra gelirim." | — |
| C13a | METİN | c_went | C14 | sonra | — |
| C13b | METİN | ¬c_went | C14 | sonra | — |
| C14 | BÖLÜM | — | C15 | sonra | — |
| C15 | KART | — | C15b | ◀ "Veririm." | — |
|  |  |  | C15a | ▶ "Baba. Gelen benim." | `d_c_named` |
| C15a | METİN | d_c_named | C15a2 | sonra | — |
| C15a2 | METİN | d_c_named | C16 | sonra | — |
| C15b | METİN | ¬d_c_named | C16 | sonra | — |
| C16 | KART | — | C16b | ◀ "Bankada kalıyorum." | — |
|  |  |  | C16a | ▶ "Kabul." | `d_c_stayed` |
| C16a | METİN | d_stayed | K5 | sonra | `c_done` |
| C16b | METİN | ¬d_stayed | K5 | sonra | `c_done` |
| F0 | BÖLÜM | — | F1 | sonra | — |
| F1 | METİN | — | F2 | sonra | — |
| F2 | METİN | — | F3 | sonra | — |
| F3 | METİN | — | F4 | sonra | — |
| F4 | METİN | — | F5 | sonra | — |
| F5 | METİN | — | F6 | sonra | — |
| F6 | SON | — | — | oyun biter | — |

## 4. Bölüm bölüm akış diyagramları

Kart seçenekleri ve koşullu dallanmalar etiketli; koşulsuz geçişler etiketsiz.

### PROLOG

```mermaid
flowchart TD
  P0["P0 · BÖLÜM"]
  P1["P1 · METİN"]
  P2["P2 · METİN"]
  P3["P3 · KART"]
  P3a["P3a · METİN"]
  P3b["P3b · METİN"]
  P4["P4 · ARA SAHNE"]
  P5["P5 · METİN"]
  P6["P6 · METİN"]
  P7["P7 · KART"]
  P7a["P7a · METİN"]
  P8["P8 · METİN"]
  P8b["P8b · METİN"]
  P9["P9 · METİN"]
  P0 --> P1
  P1 --> P2
  P2 --> P3
  P3 -->|"◀ Sonra ararım"| P3b
  P3 -->|"▶ Aç"| P3a
  P3a --> P4
  P3b --> P4
  P4 --> P5
  P5 --> P6
  P6 --> P7
  P7 -->|"◀ Bir çay götür"| P7a
  P7 -->|"▶ 'On bir buçuk.'"| P8
  P7a --> P8
  P8 --> P8b
  P8b --> P9
  P9 --> K0
```

### KIRILMA

```mermaid
flowchart TD
  K0["K0 · BÖLÜM"]
  K1["K1 · METİN"]
  K2["K2 · METİN"]
  K3["K3 · KART"]
  K3a["K3a · METİN"]
  K4["K4 · ARA SAHNE"]
  K5["K5 · DALLANMA"]
  K0 --> K1
  K1 --> K2
  K2 --> K3
  K3 -->|"◀ Kask, anahtar, kapı"| K4
  K3 -->|"▶ Nuri Bey'e yaz"| K3a
  K3a --> K4
  K4 --> K5
  K5 -->|"kapı FREN (⟨¬a_done⟩)"| A0
  K5 -->|"kapı EKRAN (⟨¬b_done⟩)"| B0
  K5 -->|"kapı EV (⟨¬c_done⟩)"| C0
  K5 -->|"açılmamış kapı kalmadıysa"| F0
```

### A · FREN

```mermaid
flowchart TD
  A0["A0 · BÖLÜM"]
  A1["A1 · METİN"]
  A2["A2 · KART"]
  A3a["A3a · METİN"]
  A3b["A3b · METİN"]
  A4["A4 · METİN"]
  A5["A5 · BÖLÜM"]
  A6["A6 · METİN"]
  A7["A7 · BÖLÜM"]
  A8["A8 · METİN"]
  A9["A9 · KART"]
  A9a["A9a · METİN"]
  A9b["A9b · METİN"]
  A10["A10 · METİN"]
  A11["A11 · KART"]
  A11a["A11a · METİN"]
  A11b["A11b · METİN"]
  A12["A12 · BÖLÜM"]
  A13["A13 · KART"]
  A13a["A13a · METİN"]
  A13b["A13b · METİN"]
  A14["A14 · KART"]
  A14a["A14a · METİN"]
  A14b["A14b · METİN"]
  A15["A15 · METİN"]
  A16["A16 · METİN"]
  A17["A17 · KART"]
  A17a["A17a · METİN"]
  A17b["A17b · METİN"]
  A18["A18 · BÖLÜM"]
  A19_T["A19-T · KART"]
  A19_N["A19-N · KART"]
  A19_B["A19-B · KART"]
  A19_Ta["A19-Ta · METİN"]
  A19_Tb["A19-Tb · METİN"]
  A19_Na["A19-Na · METİN"]
  A19_Nb["A19-Nb · METİN"]
  A19_Ba["A19-Ba · METİN"]
  A19_Bb["A19-Bb · METİN"]
  A20["A20 · KART"]
  A20a["A20a · METİN"]
  A20b["A20b · METİN"]
  A0 --> A1
  A1 --> A2
  A2 -->|"◀ 'Bir şey olmadı amca. İyi geceler.'"| A3b
  A2 -->|"▶ 'Gözleriniz görmüyor, değil mi? Taksi çağırayım.' (varsayılan hâli)"| A3a
  A2 -->|"▶ 'Arabayı bırakın. Taksi çağırayım.' (⟨¬p_tea⟩)"| A3a
  A3a --> A4
  A3b --> A4
  A4 --> A5
  A5 --> A6
  A6 --> A7
  A7 --> A8
  A8 --> A9
  A9 -->|"◀ 'Ulaşılamadı' yaz"| A9b
  A9 -->|"▶ Banu Hanım'a git"| A9a
  A9a --> A10
  A9b --> A10
  A10 --> A11
  A11 -->|"◀ 'Size bir şey söyleyeyim: yapılandırma diye bir şey var.' (varsayılan hâli)"| A11a
  A11 -->|"◀ 'Yapılandırma hakkınız var. Ben de bugün dilekçe verdim.' (⟨d_a_told⟩)"| A11a
  A11 -->|"▶ Senaryoyu oku"| A11b
  A11a --> A12
  A11b --> A12
  A12 --> A13
  A13 -->|"◀ Nuri Bey'den izin iste"| A13a
  A13 -->|"▶ Ara, para gönder"| A13b
  A13a --> A14
  A13b --> A15
  A14 -->|"◀ 'İstanbul'daydım anne.'"| A14b
  A14 -->|"▶ 'Üç saat ötedeydim. Bir otelin masasında. Telefon yüzüstüydü.'"| A14a
  A14a --> A15
  A14b --> A15
  A15 -->|"koşul: a_taxi"| A18
  A15 -->|"koşul: ¬a_taxi"| A16
  A16 --> A17
  A17 -->|"◀ Kitap çekmecede kalsın"| A17b
  A17 -->|"▶ Kitabı karşıya götür"| A17a
  A17a --> A18
  A17b --> A18
  A18 -->|"koşul: a_taxi"| A19_T
  A18 -->|"koşul: a_book"| A19_B
  A18 -->|"aksi hâlde"| A19_N
  A19_T -->|"◀ 'Evet, 74.'"| A19_Tb
  A19_T -->|"▶ 'Baba. Benim, Derya.'"| A19_Ta
  A19_N -->|"◀ Eve dön"| A19_Nb
  A19_N -->|"▶ İçeri gir, sor"| A19_Na
  A19_B -->|"◀ Ara"| A19_Ba
  A19_B -->|"▶ Kaydet, arama"| A19_Bb
  A19_Ta --> A20
  A19_Tb --> A20
  A19_Na --> A19_B
  A19_Nb --> A20
  A19_Ba --> A20
  A19_Bb --> A20
  A20 -->|"◀ 'Bu sefer de olmadı.'"| A20b
  A20 -->|"▶ Olduğu kadarını gönder"| A20a
  A20a --> K5
  A20b --> K5
```

### B · EKRAN

```mermaid
flowchart TD
  B0["B0 · BÖLÜM"]
  B1["B1 · ARA SAHNE"]
  B2["B2 · METİN"]
  B3["B3 · METİN"]
  B3b["B3b · METİN"]
  B4["B4 · BÖLÜM"]
  B5["B5 · METİN"]
  B6["B6 · KART"]
  B6a["B6a · METİN"]
  B6b["B6b · METİN"]
  B7["B7 · BÖLÜM"]
  B8["B8 · BÖLÜM"]
  B9["B9 · METİN"]
  B9b["B9b · METİN"]
  B10["B10 · BÖLÜM"]
  B11["B11 · METİN"]
  B12["B12 · METİN"]
  B13["B13 · KART"]
  B13b["B13b · METİN"]
  B14["B14 · KART"]
  B14a["B14a · METİN"]
  B14b["B14b · METİN"]
  B15["B15 · BÖLÜM"]
  B16["B16 · KART"]
  B16a["B16a · METİN"]
  B16b["B16b · METİN"]
  B17["B17 · KART"]
  B17a["B17a · METİN"]
  B17b["B17b · METİN"]
  B18["B18 · KART"]
  B18a["B18a · METİN"]
  B18b["B18b · METİN"]
  B0 --> B1
  B1 --> B2
  B2 --> B3
  B3 --> B3b
  B3b --> B4
  B4 --> B5
  B5 --> B6
  B6 -->|"◀ 'Hı hı anne.'"| B6b
  B6 -->|"▶ Kulaklığı çıkar"| B6a
  B6a --> B7
  B6b --> B7
  B7 --> B8
  B8 --> B9
  B9 --> B9b
  B9b --> B10
  B10 --> B11
  B11 --> B12
  B12 --> B13
  B13 -->|"◀ Fotoğrafı çek, sus"| B13b
  B13 -->|"▶ 'Durakta. Daha gitmedi.'"| B14
  B13b --> B14b
  B14 -->|"◀ Yanında dur, hiçbir şey deme"| B14b
  B14 -->|"▶ 'Baba.'"| B14a
  B14a --> B15
  B14b --> B15
  B15 --> B16
  B16 -->|"◀ 'Tamam.'"| B16a
  B16 -->|"▶ 'Benim borcum.'"| B16b
  B16a --> B17
  B16b --> B17
  B17 -->|"◀ Kitabı çıkar. Onların."| B17a
  B17 -->|"▶ Kalsın, isimleri değiştir"| B17b
  B17a --> B18
  B17b --> B18
  B18 -->|"◀ 'Bankada kalıyorum.'"| B18b
  B18 -->|"▶ 'Kabul.'"| B18a
  B18a --> K5
  B18b --> K5
```

### C · EV

```mermaid
flowchart TD
  C0["C0 · BÖLÜM"]
  C1["C1 · ARA SAHNE"]
  C2["C2 · METİN"]
  C2b["C2b · BÖLÜM"]
  C3["C3 · KART"]
  C3a["C3a · METİN"]
  C3b["C3b · METİN"]
  C3c["C3c · BÖLÜM"]
  C4["C4 · BÖLÜM"]
  C5["C5 · METİN"]
  C6["C6 · METİN"]
  C7["C7 · KART"]
  C7a["C7a · METİN"]
  C7b["C7b · METİN"]
  C7c["C7c · METİN"]
  C8["C8 · BÖLÜM"]
  C9["C9 · METİN"]
  C10["C10 · KART"]
  C10a["C10a · METİN"]
  C10b["C10b · METİN"]
  C10c["C10c · METİN"]
  C11["C11 · KART"]
  C11a["C11a · METİN"]
  C11a2["C11a2 · METİN"]
  C11b["C11b · METİN"]
  C12["C12 · METİN"]
  C13["C13 · KART"]
  C13a["C13a · METİN"]
  C13b["C13b · METİN"]
  C14["C14 · BÖLÜM"]
  C15["C15 · KART"]
  C15a["C15a · METİN"]
  C15a2["C15a2 · METİN"]
  C15b["C15b · METİN"]
  C16["C16 · KART"]
  C16a["C16a · METİN"]
  C16b["C16b · METİN"]
  C0 --> C1
  C1 --> C2
  C2 --> C2b
  C2b --> C3
  C3 -->|"◀ 'Evin önünde.'"| C3b
  C3 -->|"▶ 'Otogarın orada.'"| C3a
  C3a --> C3c
  C3b --> C3c
  C3c --> C4
  C4 --> C5
  C5 --> C6
  C6 --> C7
  C7 -->|"◀ 'Para lazım.'"| C7b
  C7 -->|"▶ Anlat"| C7a
  C7a --> C7c
  C7b --> C7c
  C7c --> C8
  C8 --> C9
  C9 --> C10
  C10 -->|"◀ Çantayı aç, göster"| C10a
  C10 -->|"▶ 'İş şeyleri, anne.'"| C10b
  C10a --> C10c
  C10b --> C10c
  C10c --> C11
  C11 -->|"◀ 'Anne, şirket yok.'"| C11a
  C11 -->|"▶ 'Bekliyorlar.' (varsayılan hâli)"| C11b
  C11 -->|"▶ 'Bir süre, anne.' (⟨c_showed⟩)"| C11b
  C11a --> C11a2
  C11a2 --> C12
  C11b --> C12
  C12 --> C13
  C13 -->|"◀ Gişeye git, bir bilet al"| C13a
  C13 -->|"▶ 'Ameliyattan sonra gelirim.'"| C13b
  C13a --> C14
  C13b --> C14
  C14 --> C15
  C15 -->|"◀ 'Veririm.'"| C15b
  C15 -->|"▶ 'Baba. Gelen benim.'"| C15a
  C15a --> C15a2
  C15a2 --> C16
  C15b --> C16
  C16 -->|"◀ 'Bankada kalıyorum.'"| C16b
  C16 -->|"▶ 'Kabul.'"| C16a
  C16a --> K5
  C16b --> K5
```

### FİNAL

```mermaid
flowchart TD
  F0["F0 · BÖLÜM"]
  F1["F1 · METİN"]
  F2["F2 · METİN"]
  F3["F3 · METİN"]
  F4["F4 · METİN"]
  F5["F5 · METİN"]
  F6["F6 · SON"]
  F0 --> F1
  F1 --> F2
  F2 --> F3
  F3 --> F4
  F4 --> F5
  F5 --> F6
```

## 5. Uygulama notları

- **Kaynak:**
  - Oyun verisi `06_SCENES.md`'den `tools/bv_build.py` ile üretilir.
  - `tools/bv_check.py` her oyunda ekrandaki metni belgeyle karşılaştırır: 1.800 oyunda fark yok.
- **Sayfalar:** Uzun ekranlar paragraf ve cümle sınırlarından sayfalara bölünür. Metin değişmez, sıra değişmez.
- **Bilinen açık konu, C13b:**
  - Belgedeki sıra yüzünden C13b'nin bir satırı hiçbir oyunda görünmüyor.
  - Hikâye sahibinin kararıyla metin ve sıra olduğu gibi bırakıldı.
- **Ölçek (gerçek oyun):** Bir oyun 155–174 sayfa sürer ve 24–28 karar içerir (kapı seçimleri dahil).

Ekran tipleri (06'daki sayım):

- METİN: 87
- KART: 26
- BÖLÜM: 20
- ARA SAHNE: 4
- DALLANMA: 1
- SON: 1
