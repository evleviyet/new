# Hayat Ağacı · Aşama 1: Analiz ve Tasarım (Revizyon 4)

*Durum: **Onay bekliyor.** Bu klasörde yalnızca analiz ve tasarım belgeleri var. Kod, oyun verisi, sahne metni, görsel ve ses değiştirilmedi.*

| # | Belge | İçerik |
| --- | --- | --- |
| 1 | [MEVCUT_HIKAYE_ANALIZI.md](MEVCUT_HIKAYE_ANALIZI.md) | Ana olay örgüsü, bütün karar noktaları, ölçülen ayrışma, doğal hayat kararları, final, motorun hayat kavramı |
| 2 | [HAYAT_AGACI_MIMARISI.md](HAYAT_AGACI_MIMARISI.md) | İlkeler, düğüm türleri, ağacın biçimi, kollar, dönüş kuralları, finalin yeri, keşif, koridorla ilişki |
| 3 | [KARAR_VE_DALLANMA_HARITASI.md](KARAR_VE_DALLANMA_HARITASI.md) | Her çatalın nedeni ve sonucu, Ç2'nin olay zinciri, Ç3'ün ölçümü, dallar, akış değişiklikleri, beklemedekiler |
| 4 | [KARAKTERLERIN_ALTERNATIF_HAYATLARI.md](KARAKTERLERIN_ALTERNATIF_HAYATLARI.md) | Karakter başına çekirdek, kollar ve bağımsız hayat |
| 5 | [OYUN_ICINDE_OYUN.md](OYUN_ICINDE_OYUN.md) | Lobi ile 200 TL, Son Mektup ve Yanlış Kapı: Mert'le başlangıç, açılma koşulları, oyun anı, anlaşılma merdiveni |
| 6 | [TEKNIK_SISTEM_ONERISI.md](TEKNIK_SISTEM_ONERISI.md) | Veri modeli, karar günlüğü, kayıt v2, açılış koridorunun kapı durumları, ağaç ekranı, doğrulama |
| 7 | [RISKLER_VE_TASARIM_KARARLARI.md](RISKLER_VE_TASARIM_KARARLARI.md) | Senin kararların (V-1 … V-13), onay bekleyen kararlar, riskler, üretim planı |
| 8 | [ILK_KAPIYA_KADAR_DENEYIM.md](ILK_KAPIYA_KADAR_DENEYIM.md) | Oyunun açılışından ilk oyun-içi kapının açılmasına kadar adım adım deneyim; oyuncunun ne zaman neyi keşfettiği; koridor atmosferinin korunması |
| 9 | [REVIZYON_4_INCELEMELER.md](REVIZYON_4_INCELEMELER.md) | **Yeni.** Kazanın iki kararlı zinciri (dört durum); K-24 için tek kapı, koridor ve melez karşılaştırması; Derya'nın B ve C'sinin kendi olaylarıyla ayrışması; ilk kapı süresi ve kapalı oyun anı |

**İşaretler:**
- **[KAYNAK]** mevcut metin ve onaylı belgeler;
- **[ÖLÇÜM]** oyun verisi üzerinde ölçüm;
- **[YORUM]** kaynaktan çıkarım;
- **[ÖNERİ]** onay bekleyen tasarım;
- **[TAHMİN]** ölçülmemiş süre ya da olasılık.

## Revizyon 4: senin kararların ve cevaplarım
- **V-10 · K-21, K-22, K-23 ve K-25 onaylandı.**
- **V-11 · K-01 şartlı olumlu.** Kontrol: Söz verilen ve verilmeyen iki durumda da kazanın ve kazasız hayatın akışı (9. belge §1).
  - Kaza artık iki kararın birlikte belirlediği tek bir halkadan doğar: Kaan'ın 23:39 mesajı. Mert'le arasında o gece cevapsız bir şey kaldıysa gelir.
  - Ç2 · Söz ve K3 (telefonu alıp Nuri'ye yazmak; kaynakta var) birlikte: kaza = `k_promised ≠ k_texted`.
  - Söz verip sessiz çıkmak → kaza. Söz vermeden Kaan'a defterin fotoğrafını göndermek → kaza. Söz verip Kaan'a da yazmak → kıl payı. Hiçbir şey beklenmiyorsa → kıl payı.
  - Mevcut bütün `k_texted` varyantları dört durumda da anlamlı. K3a'ya iki koşullu işlev satırı; K4'te yine yalnızca kaynaktaki "Telefon titrer."
- **K-24 · Karar senin.** Üç seçeneği atmosfer ve keşif açısından karşılaştırdım (9. belge §2). Önerim (c): kapıdan gir, koridora dön.
- **V-12 · Derya'nın B ve C'si kendi olaylarıyla ayrışır** (K-26, 9. belge §3).
  - B'de bordroyla çalışır; dördüncü hafta adı Otel Lale'nin maaş listesinde görünür. Yeni kart: "Liste".
  - C'de elden çalışır; ikinci hafta ihtarname eve gelir, Nevin açar. Yeni kart: "Zarf".
  - A'da borç ekranda, B'de ikinci iş listede, C'de yalan evde görünür olur.
- **V-13 · İlk kapı süresi** (K-27, 9. belge §4).
  - Oyuncu B'ye yöneltilmez.
  - A ve C'de kapalı oyun anı: Mert'in yarım oyunundaki kapı, ritüelle yaklaşılır, açılmaz. Bugünkü "Kapı bundan fazla açılmıyor." durumu kullanılır.
  - Mert'in oyununda bir kapıyla karşılaşma ilk hayatta ~1/4'ten ~7/8'e çıkar, ~11–14. dakikada.

**Değişenler (Revizyon 4):**
- Yeni belge: 9.
- Bölüm bölüm güncellendi: belge 2 (başlık, ilke 1, düğüm türleri, harita, §3.1–3.2, §5.1–5.2, §6, §8, farklar), 3 (§3, §3.1, §3.3, yeni §3.5, §4, §5, §7–9), 5 (başlık, bedeli, §4.6, §5, §6), 6 (§3.1–3.2, §4, §8–9), 7 (V-10 … V-13, §1.1, R4, R8, R14, R16, R17, yeni R19–R20, plan, §4, §5) ve 8 (başlık, §0–1, Adım 5–7, 13, sonrası, §3, §4, §6).
- Not eklendi: belge 1 (§3) ve 4 (başlık, Derya, Kaan, sahne dışındakiler, özet).

## Revizyon 3: senin kararların
- **V-5 · K-03 onaylandı.** Tamamlanan hayatlar yeniden oynanır. Her yaşanışın karar geçmişi ve sonucu saklanır.
- **V-6 · Önce Mert.** Oyun tek ışıklı bir koridorla açılır: yalnızca Boş Vardiya kapısı yanar. 200 TL, Son Mektup ve Yanlış Kapı, Mert oyununu geliştirdikçe açılır. Koridorun çizimi, sesi ve ritüeli değişmez.
- **V-7 · Kaza bir olay zincirinden doğar.**
  - Yeni Ç2 · Söz: Mert, Kaan'a o gece söz verir ya da her zamanki gibi "Koyacağım." der.
  - Söz verildiyse Kaan 23:39'da "Abi yazdın mı?" yazar; mesaj kaynakta zaten var (C2). Telefon sarı ışıkta titrer.
  - Yağmur, geç kalış, Selim'in gözleri ve Derya'nın adımı her hayatta aynıdır.
  - Ç3, B'yi C'den ayırır; ayrışma ölçüldü.
- **V-8 · D ve E beklemede.**
- **V-9 · Lobi kapıları gerçek içerik:** 0.4'ün tam hayatları.

**Değişenler:**
- Yeni belge: 8.
- Baştan yazıldı: belge 2 ve 7.
- Bölüm bölüm güncellendi: belge 3 (§3, §3.4, §5, §7–9), 5 (§3, §4, §5, §6, §8) ve 6 (§1–5.1, §8–9).
- Not eklendi: belge 1 (§3) ve 4 (başlık, Mert, Kaan).

## Revizyon 2
- V-1 … V-4: yeniden oynanabilir hayatlar; Mert'in oyunu = THE UNCHOSEN; bağın aşamalı anlaşılması; tek ilke.
