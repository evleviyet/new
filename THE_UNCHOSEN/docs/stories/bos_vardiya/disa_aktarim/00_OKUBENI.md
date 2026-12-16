# BOŞ VARDİYA — Hikâyenin tam dışa aktarımı
*Revizyon 02.2 · THE UNCHOSEN 0.5.0*

Bu klasör Boş Vardiya hikâyesini eksiksiz içerir.
- **Hiçbir şey yeniden yazılmadı, özetlenmedi, kısaltılmadı ya da tamamlanmadı.** Hikâye metinleri kaynak belgelerden olduğu gibi kopyalandı.
- Dizinler, tablolar ve akış şemaları, belgeden ve oyun verisinden `tools/bv_export.py` ile mekanik olarak çıkarıldı.

## Dosyalar

| Dosya | İçerik | Kaynak |
| --- | --- | --- |
| [01_HIKAYE_METNI.md](01_HIKAYE_METNI.md) | **Bütün hikâye metni:** 139 ekranın tamamı; sahneler, diyaloglar, seçenekler, koşullu satırlar, sonlar | `06_SCENES.md`, olduğu gibi |
| [02_SECIM_NOKTALARI.md](02_SECIM_NOKTALARI.md) | 26 kart ve kavşaktaki kapı seçimi: özet tablo ve her kartın tam metni | 06'dan çıkarıldı |
| [03_SONUCLAR_VE_KOSULLU_SAHNELER.md](03_SONUCLAR_VE_KOSULLU_SAHNELER.md) | Bayrak dizini, koşullu ekranlar, Choice Matrix, Causal Map | 06'dan çıkarıldı · 05 ve 04 olduğu gibi |
| [04_KARAKTERLER_VE_ILISKILER.md](04_KARAKTERLER_VE_ILISKILER.md) | Story Bible, Timeline, karakter dizini | 01 ve 03 olduğu gibi · dizin 06'dan |
| [05_SONLAR.md](05_SONLAR.md) | Her hayatın kapanışı, Son Perşembe, son ekran, finaldeki koşullu satırlar | 06'dan |
| [06_DALLANMA_VE_ILERLEME_MANTIGI.md](06_DALLANMA_VE_ILERLEME_MANTIGI.md) | Genel akış, kurallar, ekranlar arası geçiş tablosu, bölüm diyagramları | Oyun verisinden çıkarıldı |
| [ekler/](ekler/) | Önceki revizyonların analiz ve rapor belgeleri: Narrative Map (Rev 01), Continuity Audit, Quality Review, Revizyon 02 ve 02.2 raporları | olduğu gibi |

**Okuma sırası:** 01 → 06 → 03 → 04 → 05 → 02.
- **Güncel metin:** Tek gerçek kaynak 01'dir (`06_SCENES.md`).
- **Ekler:** Tarihsel belgelerdir. Bir ekteki bilgi 01 ile çelişirse 01 geçerlidir.

## İşaretler (06'dan)

| İşaret | Anlamı |
| --- | --- |
| `[P3] KART` | Ekran kimliği ve tipi: BÖLÜM, METİN, KART, ARA SAHNE, DALLANMA, SON |
| `⟨p_tea⟩` / `⟨¬p_tea⟩` | Satır yalnızca bu bayrak açıksa / kapalıysa görünür |
| `*(a_taxi)*` (başlıkta) | Ekranın tamamı yalnızca bu koşulda görünür |
| `∧` / `∨` / `¬` | ve / veya / değil |
| `B:d_stayed` | Finalde: B dünyasındaki `d_stayed` |
| `◀ / ▶` | Kartın sol ve sağ seçeneği |
| `→ bayrak` | Seçeneğin yazdığı bayrak |
| `⇢ X` | Sonraki ekran |
| `sfx:` | Ses notu |
| `✚` `✎` `◆` | Revizyon işaretleri: yeni, büyük ölçüde yeniden yazılmış, Rev 02.2'de değişmiş |

## Sayılar

- **Ekranlar:** 139 belge ekranı (BÖLÜM 20, METİN 87, KART 26, ARA SAHNE 4, DALLANMA 1, SON 1).
- **Kartlar:** 26; tek oyunda 21–25 tanesi görülür.
- **Bayraklar:** 26 hikâye bayrağı ve 3 kapı bayrağı (`a_done`, `b_done`, `c_done`). Finalde ayrıca dünya önekli okumalar var: `C:d_c_named`, `B:d_stayed`.
- **Akış:** 3 hayat; 6 farklı kapı sırası; 1 son ekran.

## Bütünlük

- **01_HIKAYE_METNI.md:** `06_SCENES.md` ile bayt bayt aynıdır. Tek fark: en üstteki kaynak notu ve belge bağlantılarına eklenen `../` önekleri.
- **Diğer dosyalardaki alıntılar:** Satırlar 06'daki gibi bırakıldı; Markdown başlık seviyeleri, belgeler iç içe okunabilsin diye bir kademe aşağı alındı.
- **Yeniden üretme:** `python3 tools/bv_export.py`
