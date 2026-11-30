# BOŞ VARDİYA — Kalite Kontrolü ve Öz Eleştiri

> **Not:** Bu belge Revizyon 01'e aittir. Revizyon 02'nin değişiklikleri ve denetimi için [10_REVISION_02_REPORT.md](10_REVISION_02_REPORT.md) dosyasına bakın. Güncel metin [06_SCENES.md](06_SCENES.md) dosyasındadır.

İlk tam taslak yazıldıktan sonra metin bir okur gözüyle yeniden okundu. Bu belge, neyin zayıf bulunduğunu, neyin yeniden yazıldığını ve neyin bilerek bırakıldığını kaydeder. [06_SCENES.md](06_SCENES.md)'deki metin, bu revizyonlardan **sonraki** hâlidir.

## 1. Yeniden yazılan sahneler

### R1 · K1: Tema bir karakterin ağzından söyleniyordu
**İlk taslak**
> — Abi, dün gece aklıma geldi. Kapının arkasında yine aynı lobi olsa. Ama sen yoksun, masada başka biri oturuyor.
> — Kim?
> — Bilmem. Senin yerine gelen biri.

**Sorun:**
- Kaan, hikâyenin bütün fikrini ilk iki dakikada oyuncuya söylüyordu.
- Fikir Mert'in değil Kaan'ındı. Oysa kazaya yol açan gecikme, Mert'in *kendi* ilham anı olmalıydı. Başkasının fikrine dalıp geç kalmak, karakteri pasifleştiriyordu.

**Son hâli**
> — Abi, kapının arkasına bir şey koy artık. Ne olursa. Bir oda, bir koridor, bir kedi.
> — Koyacağım.
> — Üç yıldır koyacaksın.
> Kapatınca Mert ekrandaki kapıya bakar. Aklına bir şey gelir: kapının arkasında yine aynı lobi. Ama masada o yok.
> Defterine yazar: *masada başka biri.*

Kaan yalnızca dürtüyor; fikir Mert'ten çıkıyor. Kelime de değişti: "senin yerine gelen biri" bir yorumdu, "masada başka biri" ise bir görüntü.

### R2 · F5: Son ekran ne hissedileceğini söylüyordu
**İlk taslak**
> Birinde biri frene zamanında basar. Birinde basamaz. Birinde bir kız, başkasının boş bıraktığı sandalyeye oturur.
> Hangisi daha iyi, kimse söylemez.

**Sorun:**
- "Hangisi daha iyi, kimse söylemez" cümlesi, ahlak puanı olmamasını oyuncuya *ilan ediyordu*. Bu da bir tür puan.
- İlk taslaktaki üç cümlelik özet, oyuncunun zaten yaşadığı şeyi ona geri anlatıyordu.

**Son hâli**
> Bir masada bir lamba yanıyor. Bir mutfakta bir çaydanlık. Bir ekranda bir yükleme çubuğu.

Üç nesne, üç hayat. Hangisinin hangisi olduğunu oyuncu bilir; söylemeye gerek yok.

### R3 · P8: Anlatıcı kendi varlığını ele veriyordu
**İlk taslak**
> Mert ikisini de ancak şimdi, yazarken hatırlayacak.

**Sorun:** "Yazarken" kelimesi, metnin bir yazar tarafından sonradan kurulduğunu söylüyordu. Oyunun hiçbir yerinde bu çerçeve yok. Bir kez kullanılınca açıklanması gerekirdi.

**Son hâli**
> Mert ikisini de görür. İkisini de hemen unutur.

### R4 · A9a: Amir bir ahlak cümlesi kuruyordu
**İlk taslak**
> — Yapılandırma dilekçesi yaz. Bir de, bu akşam annene doğrusunu söyle. Ben de babama söylemezdim, biliyorum.

**Sorun:** Yan karakter, Derya'ya ne yapması gerektiğini söylüyordu. Üstelik "babama" kelimesi, Banu Hanım'ı Derya'nın hikâyesine fazla kolay bir ayna yapıyordu.

**Son hâli**
> — Yapılandırma dilekçesi yaz. Bugün.

Annesine söyleyip söylemediğini A15 gösterir. Söylediyse bu Derya'nın kendi kararıdır, bir tavsiyenin sonucu değil.

### R5 · B4: Gülten'in duyulmaması bir olaydı, karar değildi
**İlk taslak:** B'de Gülten konuşur, Mert kulaklıkta olduğu için duymaz. Kart yoktu.

**Sorun:** B, Mert'in en aktif hayatı. Annesini kaçırması yazarın kararı olunca B bir cezaya dönüşüyordu: "Oyun yaptın, annen duyulmadı." Bu tam da kaçınmak istediğimiz ahlak dersi.

**Son hâli:** B4 bir kart oldu (`b_heard`).
- Oyuncu kulaklığı çıkarabilir.
- Çıkarmazsa sonuç bir ceza gibi değil, bir eksiklik gibi görünür: Mert bir hatayı çözmüştür, mutludur; tarihi iki hafta sonra bir mesajdan öğrenir.

### R6 · A14b: Derya'nın A'daki kaderi tümüyle Mert'e bağlıydı
**İlk taslak:** Mert kitabı götürmezse "Bir sonraki perşembe gelmez. Ondan sonraki de." Derya'nın A'daki hikâyesi burada biterdi.

**Sorun:** Derya, kendi bölümü olan bir karakter. A'da tek kapısını bir erkeğin kararına bağlamak onu bir ödül nesnesine çeviriyordu.

**Son hâli:** A16-N kartı eklendi. Mert adım atmazsa, Derya döner kapıdan girebilir (`d_a_asked`). Kitap iki yoldan da ona ulaşabilir. Ama hiç kimse adım atmazsa çekmecede kalır, ve bu da final F1'de görünür.

### R7 · Nuri'nin "gönülsüz teklifi"
**İlk taslak (Bible):** `k_texted` ise Nuri kadro teklifini gönülsüz yapar.

**Sorun:** Sahnede gösterilemiyordu. "Gönülsüz" bir ses tonu; metinle taşınacak somut bir şey yoktu. Bağ zayıftı.

**Son hâli:** `k_texted` artık kaldırımda kimin olduğunu belirliyor: Nuri ya da Derya. Bu, iki sahnede somut olarak görünüyor:
- B9: Mert sesi tanır.
- C6: Derya Gülten'e "Yanındaydım" der.

### R8 · B13a ile C13a aynı sahneydi
**İlk taslak:** İki dünyada da Derya adını söyleyince "açık çay" konuşması geçiyordu.

**Sorun:** Oyuncu üç hayatı da oynayacağı için aynı repliği iki kez duyacaktı. Ayrıca B'deki versiyon P7a ile çelişiyordu.

**Son hâli:**
- B13a dışarıda, durakta, otobüsün sesi altında geçer, kısa ve kurudur: "Görmedim." / "Biliyorum. Ben gördüm." Ardından Mert 214'ün anahtarını verir.
- C13a içeride, lobide geçer; çay hatırası yalnızca burada vardır ve P7a'yı düzeltir.

### R9 · Kart yönü
22 kartın 22'sinde "harekete geçen" seçenek sağdaydı. Bu da kaydırma yönünü bir ahlak işaretine çeviriyordu. 6 kartta sola alındı (bkz. [05_CHOICE_MATRIX.md](05_CHOICE_MATRIX.md)).

### R10 · C3'ün sonucu yalnızca bir cümleydi
**Sorun:** "Gelme" ya da "Gel ama sabah gel" seçimi, yalnızca C8'deki kapı cümlesini değiştiriyordu.

**Son hâli:** C5'e bir satır eklendi. Gülten, Derya'ya oğlunun ne dediğini aktarır: "Oğlum 'gelme' dedi. Geldim." ya da "Sabahı burada bekleyeceğim." Seçim artık başka birinin ağzından, Mert'in hiç duymayacağı bir yerde yankılanıyor. Hâlâ en hafif kart; ama bu kartın işi zaten büyük bir sonuç değil, bir ses tonu.

### R11 · F4: Hangi Derya?
**İlk taslak**
> ⟨B:d_stayed ∨ C:d_stayed⟩ Masada Derya. Koltuk boş. 214 boş.

**Sorun:** B ile C'nin Derya'ları tek bir satırda birleşiyordu. B'de kalıp C'de gitmeyi seçen bir oyuncu, hangisini gördüğünü bilemezdi. Ayrıca `¬d_stayed`'de masada Nuri gösteriliyordu; oysa Derya, Mert dönene kadar çalışıyor.

**Son hâli:** F4, Ekran ve Ev için iki ayrı satıra bölündü. `¬d_stayed`, Derya'nın "son perşembesi" oldu. C'de `d_c_named` ise 214'ün ışığı yanar: Selim bir geceliğine misafir olarak gelmiştir. 214 böylece ilk kez bekleyen birinin değil, kalan birinin odası olur.

## 2. Bilerek bırakılanlar

| Konu | Neden bırakıldı |
| --- | --- |
| A hayatında Mert'in pasifliği | A, "hiçbir şey olmadığında ne olur?" hayatıdır. Mert'in en büyük eylemi bir kitabı yolun karşısına taşımak ya da telefonu ters çevirmektir. Bu küçüklük hayatın kendisi. |
| Fonun sonucunun hiç açıklanmaması | Açıklanırsa B bir başarı ya da başarısızlık hikâyesine döner. |
| Nuri'nin 21 yıl önceki rolünün oyunda söylenmemesi | Söylenirse Nuri bir sırrı açıklayan yan karakter olur. "Vermeyiver" ve "Nedenini biliyorsun" yeterli. |
| Nevin'in sahneye hiç çıkmaması | Derya'nın hikâyesi annesine karşı değil, annesine *söylenemeyenler* hakkında. Nevin'in görünmemesi bu söylenemezliği taşıyor. |
| Üç kez kullanılan "gelecek zaman" anlatıcısı (A3a, B4b, C9b) | Her biri, karakterin hiç öğrenmeyeceği bir şeyi oyuncuya veriyor. Daha fazla olursa anlatıcı bir karaktere dönüşür. |

## 3. Kalan riskler (onay aşamasında konuşulması gerekenler)

1. **Gülten'in Otel Lale'ye düşmesi.** Mekânla gerekçelendirildi: otogarın dibindeki tek otel, gece 02:10. Yine de hikâyenin en büyük tesadüfü. Alternatif olarak Gülten'in oğlunun "işyeri" olarak bildiği adresi araması düşünüldü; ama Gülten oteli bilmiyor, adresi de yok. Mevcut çözüm en az zorlama olanı.
2. **Uzunluk.** Tek oyunda ~88 ekran, ~30 dakika. 0.4'teki en uzun hayatın yaklaşık üç katı. Mobilde tek oturuşta bitmeyebilir. Kayıt sistemi zaten var; ama her hayatın sonunda doğal bir durma noktası olmalı. Her kapı kendi içinde kapanıyor, bu sağlanmış durumda.
3. **Final'in okunurluğu.** F1–F3 çok sayıda koşullu satır içeriyor; oyuncu her satırın neden göründüğünü bilmeyecek. Bu kasıtlı. Kaydırma ve okuma hızı ancak cihazda test edilerek doğrulanabilir.
4. **Selim'in kendini suçlamayan özrü (B10)** bazı okurlara soğuk gelebilir. "Görmedim, ama çarptım. İkisi de doğru." Bu, 15 yıldır ayık bir adamın hesap verme biçimi. Duygusal bir özür, Mert'in "Sarıda geçiyordum" cevabının ağırlığını öldürürdü.
5. **Mert ile Derya'nın karşılaşmasının yalnızca B'de olması.** Bazı oyuncular bir "buluşma" bekleyebilir. Bilinçli olarak romantik ya da dostluk bağı kurulmadı. Bağları, ortak bir yokluk ve ortak bir anahtar.

## 4. Sınırlar ve uyum

| Kullanıcı sınırı | Durum |
| --- | --- |
| Mevcut 0.4 sürümüne dokunma | Hiçbir oyun dosyası değişmedi. Yalnızca `docs/stories/bos_vardiya/` eklendi. |
| Yeni kod yazma | Yazılmadı. Süreklilik kontrolü için scratchpad'de tek kullanımlık bir tarama betiği çalıştırıldı; depoya girmedi. |
| Görsel, müzik ve sanat yönetimini değiştirme | Değişmedi. `sfx:` notları yalnızca mevcut seslere işaret eder. |
| Yeni sistem veya mekanik | Önerilmedi. Uygulama notu (02, §6), hikâyenin mevcut düğüm tipleri ve dünya gerçekleriyle taşınabildiğini gösteriyor. |
| Yalnızca uzatmak için olay ekleme | Her ekranın en az bir bağlantısı var: bir bayrak, bir motif ya da bir bilgi. Kontrol tablosu 07'de. |
