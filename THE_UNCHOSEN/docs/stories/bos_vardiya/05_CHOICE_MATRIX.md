# BOŞ VARDİYA — Choice Matrix

Tek oyunda yaklaşık 19 kart görülür. Toplam 22 kart vardır; bazıları yalnızca belirli bir yolda açılır. Hiçbir seçimin "iyi" ya da "kötü" etiketi yoktur. Her satırda, her iki seçeneğin de bir şeye mal olduğu görülebilir.

**Sütunlar**
- **Doğrudan:** Hemen sonraki ekranda olan.
- **Gecikmeli:** Aynı dünyada, sonraki sahnelerde olan.
- **Hayatlar arası:** Başka bir karakterin hayatında ya da başka bir dünyada görünen.
- **Hiç öğrenilmeyen:** Karakterlerin bilmediği, yalnızca oyuncunun görebildiği.

## Prolog ve Kırılma (üç dünyanın ortak kökü)

| # | Kart | Bayrak yazmayan | Bayrak yazan | Doğrudan | Gecikmeli | Hayatlar arası | Hiç öğrenilmeyen |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | P3 Annem | Sonra ararım | Aç (`p_answered`) | Tahlili duyar ya da cevapsız aramaları görür. | A10 / B4a / C10'daki ilk tepki. | Gülten'in üç dünyadaki yalnızlığı; Mert'in ne kadar hazırlıksız yakalandığı. | Açmak hiçbir şeyi önlemez. |
| 2 | P7 Saat | "On bir buçuk." | Çay götür (`p_tea`) | Selim'in görmediği ve bir kızı olduğu belli olur. | A2 seçenek metni; B2'deki fark ediş. | B10: Selim Mert'i "çayı getiren çocuk" olarak tanır. | Selim, Mert'in neden çay getirdiğini hiç sormaz. |
| 3 | K3 Geç kaldın | Kask, anahtar, kapı | Nuri'ye yaz (`k_texted`) | "Yavaş gel." | A4'te Nuri'nin cümlesi. | B/C: Kaldırımda Nuri mi Derya mı olduğu → B9'da ses tanıma, C6'da "Yanındaydım." | `¬k_texted`: Mert, C'de kaldırımdaki kadının kim olduğunu hiç öğrenmez. |

## A · FREN

| # | Kart | Bayrak yazmayan | Bayrak yazan | Doğrudan | Gecikmeli | Hayatlar arası | Hiç öğrenilmeyen |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 4 | A2 Anahtar | "İyi geceler." | Taksi (`a_taxi`) | Selim taksiyle gider ya da arabayla. | A5/A6: otobüs ya da direk; A12: durakta ya da veda. | **Derya'nın bütün A yolu** bu karta bağlıdır: babasının yanında durmak ya da bir kitap almak. | Taksi, Selim'in direğe çarpmasını önler. Kimse bilmez. |
| 5 | A9 Kendi dosyası | "Ulaşılamadı" | Banu Hanım (`d_a_told`) | Dosya amire geçer ya da atlanır. | A15: annesiyle konuşma ya da açılmamış ihtarname. | Nevin'in (aktarılan) tepkisi. | — |
| 6 | A11 Pazartesi | Ara, para gönder | İzin iste (`a_went`) | Ameliyatta yanında ya da telefonda. | A11b: telefon artık yüzü yukarı. F1: "Dikişler alındı." | Nuri iki gece masaya oturur. | Gülten'in gülümseyip gülümsemediği. |
| 7 | A14 Durak | Çekmecede kalsın | Karşıya götür (`a_book`) | Kitap Derya'ya geçer ya da geçmez. | A16-B ya da A16-N. | Derya'nın kitabı kimin elinden aldığı. | Mert, kitabın içindeki numarayla neler olduğunu hiç öğrenmez. |
| 8 | A16-N Döner kapı | Eve dön | İçeri gir (`d_a_asked`) | 21 yıl sonra ilk kez lobide. | A16-B. | Mert'in pasifliğini Derya'nın adımı telafi eder. | — |
| 9 | A16-T Otobüs | "Evet, 74." | "Baba. Benim." (`d_a_named`) | Selim tanır ya da otobüse biner. | F1: aralarındaki boşluk. | Selim'in hayatı (Sinop'a gitmez). | Mert pencereden izler, kim olduklarını hiç öğrenmez. |
| 10 | A16-B Numara | Kaydet | Ara (`d_a_called`) | Hatice, sonra "Derya?" | F1. | Selim, Sinop'ta. | Mert bilmez. |
| 11 | A17 Fon | "Bu sefer de olmadı." | Gönder (`a_sent`) | 4,2 MB / Bora. | F1: e-posta ya da kapalı laptop. | Kaan'ın yolu. | Fonun sonucu. |

## B · EKRAN

| # | Kart | Bayrak yazmayan | Bayrak yazan | Doğrudan | Gecikmeli | Hayatlar arası | Hiç öğrenilmeyen |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 12 | B4 Kulaklık | "Hı hı anne." | Kulaklığı çıkar (`b_heard`) | Ameliyatı duyar ya da bir hatayı çözer. | B4b: Nermin teyzenin mesajı. F2: telefon ya da "Sen yorulma." | Gülten iki dünyada aynı cümleyi kurar; burada tek fark bir kulaklık. | `¬b_heard`: Mert hangi gün olduğunu hiç tam bilmez. |
| 13 | B12 Yaka kartı | Fotoğrafı çek, sus | "Durakta. Daha gitmedi." (`b_told`) | Derya masayı bırakır ya da kitaba bakar. | B13 kartı açılır ya da kapanır. | **Derya'nın babasına adını söyleme imkânı bu karta bağlıdır.** | `¬b_told`: Derya, Mert'in her şeyi anladığını hiç bilmez. |
| 14 | B13 Durak | Yanında dur | "Baba." (`d_b_named`) | Tanınma ya da "Hayırlı nöbetler kızım." | B15: Sinop'tan pazar aramaları. F4. | Mert 214'ün anahtarını verir. | — |
| 15 | B14 Lobi | Kitabı çıkar (`b_left_out`) | Kalsın, isim değişsin (`b_used`) | Kapı boş kalır ya da Deniz/Sadık/tilki. | F2. | Derya'nın hikâyesi, haberi olmadan, bir oyuna girer. | Derya oyunu hiç oynamaz. |
| 16 | B15 Kadro | "Bankada kalıyorum." | "Kabul." (`d_stayed`) | İstifa ve faiz ya da 214'e son bakış. | F2: Nuri'nin Mert'e telefonu. | **Mert'in işi.** | — |

## C · EV

| # | Kart | Bayrak yazmayan | Bayrak yazan | Doğrudan | Gecikmeli | Hayatlar arası | Hiç öğrenilmeyen |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 17 | C3 Telefon | "Gelme." | "Gel. Ama sabah gel." (`c_called_her`) | Annesi yine de gece otobüsüne biner. | C8'deki ilk cümle. | Gülten her iki durumda Otel Lale'ye düşer. Seçim yalnızca Mert'in istediğini söyleyip söylemediğini değiştirir. | Gelmesini isteyip istemediği hiçbir şeyi değiştirmez. Mert bunu bilmez. |
| 18 | C7 Gece üç | "Para lazım." | Anlat (`d_c_opened`) | İki kadının gecesi. | C13: Gülten'in cümlesi kartta belirir. C14: Derya annesine anlatmıştır. | **Gülten'in sözü Derya'nın babasıyla anını etkiler; Derya'nın kararı da Gülten'in oğlunun işini etkiler.** | Mert bu konuşmayı hiç öğrenmez. |
| 19 | C9 Örgü | "Bekliyorlar." | "Anne, şirket yok." (`c_confessed`) | "Biliyorum." ya da "Hı." | F3. | — | `¬c_confessed`: Mert, annesinin bildiğini hiç öğrenmez. |
| 20 | C11 Otogar | "Sonra gelirim." | Bilet al (`c_went`) | Otobüste ya da peronda. | C11b: Mert otelin önünden geçer, içeri girmez. F3. | `¬c_went ∧ d_c_named`: Mert, Selim ile Derya'yı camdan görür. | Mert gördüğünün ne olduğunu bilmez. |
| 21 | C13 Döner kapı | "Veririm." | "Gelen benim." (`d_c_named`) | Kapı yarıda durur ya da tam döner. | C14, F4. | C11b'deki görüntü. | `¬d_c_named`: Selim kitabı kızına verdiğini hiç bilmez. |
| 22 | C14 Kadro | "Bankada kalıyorum." | "Kabul." (`d_stayed`) | Camın altında iki kâğıt ya da açık bırakılmış çekmece. | F3, F4. | **Mert'in işi.** | — |

## Denge kontrolü

| Ölçüt | Sonuç |
| --- | --- |
| Hiçbir sonuç olmayan kart | Yok. En zayıfı C3; sonucu bilinçli olarak yalnızca bir cümlede görünür (bkz. [08_QUALITY_REVIEW.md](08_QUALITY_REVIEW.md)). |
| Bayrak yazan ("harekete geçen") seçeneğin hep aynı tarafta olması | **İlk taslakta sorundu:** 22 kartın 22'sinde bayrak yazan seçenek sağdaydı. Oyuncu bunu iki dakikada fark eder ve kaydırma yönü bir ahlak işaretine dönüşür. Revizyonda P7, A11, A16-B, B14 ve C9, C11'de bu seçenek sola alındı: 22 kartın 6'sı. Taraflar [06_SCENES.md](06_SCENES.md)'de ◀/▶ olarak işaretli. |
| Bir karakterin kararının başka bir karakterin hayatını değiştirmesi | 8 kartta (2, 3, 4, 7, 13, 16, 18, 22). |
| Sonucu hiç öğrenilmeyen karar | 11 kartta en az bir karakter için. |
| Ahlak puanı ya da açıklama | Yok. |
