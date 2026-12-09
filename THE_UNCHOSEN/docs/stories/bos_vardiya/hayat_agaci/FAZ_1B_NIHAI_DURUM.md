# 21 · Faz 1b: Nihai Onay Durumu ve Açık Sorun

*Revizyon 19 · K-55 (c) onaylandı (V-54): B14c'deki geçiş açıklanmadan kalır. "Derya gündüz şubede" çelişkisi kaydedildi; düzeltme önerisi §3 (onay bekliyor, uygulanmadı).*

*Revizyon 17 · Faz 1b metinlerinin hepsi onaylandı (V-50, V-51, V-53). **Hiçbiri kaynağa uygulanmadı.** Uygulama ayrı onay ister (V-46, V-48).*

`06_SCENES.md`, JSON, kod, oyun verisi, Story Bible, görsel ve ses değişmedi.

---

## 1. Onay durumu

| # | Metin | Ekranlar | Onaylanan sürüm | Metnin yeri | Karar | Uygulama |
| --- | --- | --- | --- | --- | --- | --- |
| **Ö-1** | Ç2 · Söz | CAT2 (K1'in kartı), K1b | İlk öneri | 19. belge §2.1 | Onaylandı (V-50) | Uygulanmadı |
| **Ö-2** | K3a'nın koşullu satırları | K3a | İlk öneri | 19. belge §3.1 | Onaylandı (V-50) | Uygulanmadı |
| **Ö-3** | Telefonun konumu ve K4 | K3 (sol etiket), K4 | **Ö-3′**: K3 ◀ "Telefon, kask, anahtar, kapı"; K4 değişmez | 20. belge §1.2; K4: 19. belge §4.1 | Onaylandı (V-51) | Uygulanmadı |
| **Ö-4** | Ç3 · Altı hafta | CAT3 | (a) "Kapının arkasını düşün / Odayı dinle" | 19. belge §5.1 | Onaylandı (V-50) | Uygulanmadı |
| **Ö-5** | Avans ve bordro | B9 | **Ö-5‴ (b)**: yalnızca avans ve bordro satırları | 20. belge §5.4 (b) | Onaylandı (V-53) | Uygulanmadı |
| **Ö-6** | Liste | B14c, B14d, B14e | İlk öneri | 19. belge §8.1 | Onaylandı (V-50). K-55: **(c) Y-C onaylandı (V-54)**, geçiş açıklanmadan kalır (§2). İlk satır için düzeltme önerisi Ö-6a (§3), onay bekliyor | Uygulanmadı |
| **Ö-7** | Liste'nin izleri | B18 (kurulum satırı), F4 ("Ekran" satırı) | İlk öneri | 19. belge §9.1, §10.1 | Onaylandı (V-50) | Uygulanmadı |

**Onaylanmayan ve geri çekilen sürümler:**

| Sürüm | Neden | Kayıt |
| --- | --- | --- |
| Ö-3 (19. belge §4) | Kendi başına onaylanmadı; K4 metni Ö-3′ içinde aynen onaylandı. K3'teki telefon boşluğu açıktı. | V-51 |
| Ö-5 (19. belge §7) | Bordro ile şube arasındaki bağ belirsizdi; "Bunu biliyor." ileride bir şey olacağını ima ediyordu. | V-50 |
| Ö-5′ (20. belge §2) | Ekibin şubenin müşterilerini araması, Derya'nın maaş listesini nasıl gördüğünü açıklamıyordu. | V-51 |
| Ö-5″ (20. belge §4) | Kaynakta olmayan bir banka işleyişine dayanıyordu; A10 listeye erişimi göstermez. | V-52 |
| Ö-5‴ (a) (20. belge §5.4) | (b) seçildi. | V-53 |

**Onaylı B9 (Ö-5‴ b)**, bilgi için:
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
> Taksitler doksan gün dolmadan kapanacak; eve ihtarname gelmeyecek, annesi öğrenmeyecek.
> Bankaya söylemeyecek. İkinci iş yasak.

**Uygulama için ayrıca onay bekleyenler:**
- Yukarıdaki yedi metnin `06_SCENES.md`'ye ve JSON'a uygulanması (önce yedek; `bv_build.py`; denetimler: 19. belge §12).
- Aynı değişiklikte Kavşak'ın akıştan çıkarılması (K-52, V-48).

**Faz 1b dışında, sonra önerilecekler:**
- Story Bible güncellemeleri: Derya bölümüne bordro ve Liste; karar tablosuna Liste; Bible §7 (K-04).
- K-51 bildirimi (V-47): oyuncuya karar geçmişinin eksik olduğunu söyleyen UI metni; Faz 2.

---

## 2. Açık tasarım sorunu K-55: B14c'deki geçiş

### 2.1 Sorun

Onaylı B14c'de iki adım var:
1. "Otel Lale'nin maaş listesi şubeye gelir."
2. "Banu Hanım listeyi onun masasına bırakır."

| Adım | Kaynakta dayanağı | Durum |
| --- | --- | --- |
| 1. Liste şubeye gelir | Bible: Otel Lale'nin maaşları Yıldız Bank otogar şubesinden yatar. | Destekleniyor |
| 2. Liste Banu'ya, oradan Derya'ya geçer | Yok. Derya tahsilat hattında; ekibi şubenin müşterilerini arar (A7). Ekibin şubede oturduğu yazmıyor. Banu Derya'nın amiri (A9a). Tahsilat ekibinin bir kurumun maaş listesine erişimi kaynakta yok. | **Açıklanmıyor** |

[ÖLÇÜM: 20. belge §5.2'deki tarama] Kaynakta bu geçişi açıklayan bir olay ya da bilgi yok.

**Korunması gerekenler** (senin önceliklerin):
- Derya'nın bordrolu çalışmaya başlaması (B9, onaylı);
- Banu'nun listeyi ona göstermesi;
- Derya'nın adının listede görünmesi;
- annesinin gerçeği öğrenmemesi.

**Sınır:** Kaynakta olmayan bir banka işleyişi ya da erişim yetkisi kurulmaz. Onaylı metinler (Ö-1 … Ö-7) şimdilik değişmez.

### 2.2 Çözüm yönleri [ÖNERİ, metin yazılmadı]

Önce yönü seçmeni öneriyorum. Metni yön onaylandıktan sonra öneri olarak yazarım.

| Yön | Ne ekler? | Dört öncelik | Onaylı metinlere etkisi | Değerlendirme |
| --- | --- | --- | --- | --- |
| **Y-A · Nuri'nin iyi niyetli notu** | **Yeni küçük bir eylem.** Nuri maaş listesini şubeye gönderirken kenarına el yazısıyla bir not düşer: yeni resepsiyonist onların bankasında çalışıyor, maaşı kendi hesabına yatsın. Nuri bankadaki ikinci iş yasağını bilmez. Şubede listeyi işleyen kişi, adı geçen bir banka çalışanını onun amirine iletir. | Dördü de korunur | B14c'ye bir satır eklenir (notun görünmesi). Ö-6'nın geri kalanı ve Ö-7 değişmez. | **Önerim.** Kaynaktaki iki örüntüye dayanır: Nuri'nin el yazısı (B8 ilan) ve Nuri'nin "iyi niyetle söylenen, söylenmemesi gereken bir gerçek" söylemesi (Bible sembol tablosu; B4'te Gülten'e telefon). Listenin amire geçmesi bir erişim yetkisine değil, Bible'daki kurala (bankada ikinci iş yasak) dayanır. **Ama yeni bir olaydır;** kabul edip etmemek senin kararın. |
| **Y-B · Banu'nun kendi gözlemi** | Yeni olay ya da işleyiş yok. Banu ikinci işi listeden değil, gördüğünden çıkarır. B18'deki kaynak satırı "Bankada amiri **ikinci kez** uyardı: *Ekranın başında uyuyorsun.*" ilk uyarının B14c haftasında olduğunu düşündürür. | **Liste ve "adın listede görünmesi" düşer** | B14c'nin tetikleyicisi değişir. Ö-7'deki iki satır da değişir: B18 "Banu Hanım listeyi yeniden masasına bıraktı." ve F4 "Bankaya adını bir liste söyledi." | Kaynağa en sadık olan yön, ama önceliklerinden ikisini düşürüyor ve onaylı üç metni açıyor. |
| **Y-C · Açık bırakmak** | Hiçbir şey | Dördü de korunur | Yok | Geçiş açıklanmaz, ama hiçbir kaynakla çelişmez. Dikkatli bir oyuncu "Banu listeyi nereden buldu?" diye sorabilir. Bu, Faz 3 oyun testinde gözlenebilir. |

**Elenenler** (kaynakta olmayan bir işleyiş ya da yetki kurduğu için):

| Yön | Neden değil |
| --- | --- |
| Tahsilat ekibinin maaş listelerine bakması | Banka işleyişi uydurur (Ö-5″, V-52). |
| Ekibin şubede oturduğu ve şubenin evrakını gördüğü | Yer bilgisi uydurur; görmenin kendisi yine bir erişim kuralına dayanır. |
| Bankanın personel hesaplarını izlemesi | Yetki uydurur. |
| Derya'nın kendi kredi dosyasının sisteme düşmesi | Kaynakta yalnızca gecikme 90 günü geçince düşer (A8). B'de avans bunu önler (onaylı B9). |

### 2.3 Onayına sunulan

| # | Karar | Seçenekler (önerim ilk sırada) |
| --- | --- | --- |
| **K-55** | B14c'deki "liste şubeye gelir → Banu listeyi Derya'nın masasına bırakır" geçişi | (a) Y-A yönünde metin önerisi hazırlansın. (b) Y-B yönünde (Ö-6 ve Ö-7'yi yeniden açar). (c) Y-C: açık kalsın; Faz 3 oyun testinde gözlensin. |

- K-55 açık kaldıkça B14c onaylı hâliyle durur.
- K-55'in sonucu B14c'yi değiştirirse, o değişiklik ayrı bir öneri ve ayrı bir onay olur.
- Uygulama sırasına etkisi: K-55 (a) ya da (b) seçilirse, Faz 1b uygulamasından önce B14c'nin yeni metni onaylanmalı; ya da Faz 1b B14c'nin bugünkü hâliyle uygulanır ve düzeltme sonra gelir. Bunu uygulama onayında sorarım.

**K-55 kararı (V-54):** **(c) Y-C.** B14c'deki maaş listesinin Banu'ya nasıl ulaştığı açıklanmadan kalır. Yeni banka işleyişi ya da olay uydurulmaz. Faz 3 oyuncu testinde "Banu listeyi nereden buldu?" sorusu gözlenir (R47). Faz 1b, B14c'nin onaylı hâliyle uygulanır; §3'teki öneri onaylanırsa onunla.

---

## 3. Kaynakla çelişen ifade ve düzeltme önerisi Ö-6a

### 3.1 Çelişki [KAYNAK]

Onaylı B14c'nin ilk ekranı (19. belge §8.1):
> Çeviri bu hafta yayınevine gidiyor. **Derya gündüz şubede**, gece masada.

Kaynak Derya'yı şubede değil, bankanın tahsilat hattında gösteriyor:

| Kaynak | Satır | Söylediği |
| --- | --- | --- |
| Story Bible, Derya Kılıç | 137 | "Gündüz Yıldız Bank tahsilat hattında borçlulara borçlarını hatırlatır (09–18). Ekibi Otogar şubesinin portföyünü arar." |
| `06_SCENES.md` A7 | 278 | "Gündüz Yıldız Bank'ın tahsilat hattında çalışıyor. Ekibi Otogar şubesinin müşterilerini arıyor." |
| `06_SCENES.md` A11a | 323 | Derya müşteriye: "Şubeye gidin, kart borcunu taksitli krediye çevirsinler." Şube, Derya'nın bulunmadığı bir yer. |
| `06_SCENES.md` B9b | 637 | "Gündüz **bankada**, gece burada." |
| Onaylı B9 (Ö-5‴ b) | 20. belge §5.4 | "— Gündüz ne iş yapıyorsun? — **Bankada.** Tahsilat." |

"Şube" kaynakta iki yerde geçiyor: ekibin aradığı müşterilerin şubesi ve maaşların yattığı yer. Derya'nın çalıştığı yer olarak hiç geçmiyor.

### 3.2 Öneri [ÖNERİ]

| | Metin |
| --- | --- |
| Onaylı (Ö-6) | Çeviri bu hafta yayınevine gidiyor. Derya gündüz **şubede**, gece masada. |
| Önerilen (Ö-6a) | Çeviri bu hafta yayınevine gidiyor. Derya gündüz **bankada**, gece masada. |

- **Değişen:** Tek kelime. B14c'nin öbür satırları, B14d, B14e, B18 ve F4 değişmez.
- **Dayanak:** B9b'nin ve onaylı B9'un kendi kelimesi. B14c, B9b'deki "Gündüz bankada, gece burada." cümlesini dört hafta sonra yankılar.
- **İkinci satırla ilişki:** "Otel Lale'nin maaş listesi şubeye gelir." aynen kalır. Kaynakta maaşlar Otogar şubesinden yatar (Bible 137). Derya şubede değil bankada olunca bu satır, listenin Derya'nın bulunduğu yere değil, bankanın başka bir yerine geldiğini söyler.
- **K-55 ile ilişki:** Ö-6a K-55'i çözmez ve çözmeye çalışmaz. Listenin şubeden Banu'ya nasıl geçtiği yine açıklanmaz (Y-C). Yalnızca kaynakla çelişen ifadeyi kaldırır. "Şubede" ifadesi bu boşluğu örtüyormuş gibi okunabiliyordu; "bankada" boşluğu olduğu gibi bırakır. Faz 3 testinde gözlenecek olan budur.
- **Karakter ve sır:** Annesi bilmez; Liste önceden ele verilmez; yeni karakter, olay ya da banka işleyişi yok. Nevin görünmez.
- **Kelime sayısı:** Aynı.
- **Oyun verisine etkisi:** Yok; metin değişikliği. Koşullar, bayraklar ve akış aynı.

**Durum:** Onay bekliyor. `06_SCENES.md`'ye ve JSON'a **uygulanmadı.** Onaylanırsa Faz 1b uygulamasında B14c ile birlikte yazılır.

