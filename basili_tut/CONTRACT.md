# Basılı Tut — Evren: ekip sözleşmesi

Bu belge on ajanlık ekibin ortak kuralıdır. Her ajan yalnızca **kendi dosyasını** yazar. `core.js`, `index.html`, `main.js` ve bu belge baş geliştiricinindir; onlara dokunma. Çekirdekte bir şeye ihtiyacın olursa, raporunda "ÇEKİRDEK İSTEĞİ:" başlığıyla yaz.

## Vizyon

Işıktan bir yaratık var. Ona **her şeyini kontrol edebildiği bir dünya** veriyoruz:
- araziyi biçimlendirir;
- havayı ve günü değiştirir;
- parçalardan oyuncaklar icat eder;
- yapılar kurar;
- bitki yetiştirir;
- yavru doğurur;
- bilinmeyen yerlere keşfe çıkar;
- müzik yapar.

Bunların hepsini **kendi eğlencesi için** yapar.

Oyuncunun tek bir kuralı var ve bu asla değişmez: **"Beğendiğin anda ekrana basılı tut."**
- Ekranda başka düğme, yazı ya da menü yok. Tek istisna köşedeki "Baştan" düğmesi.
- Yaratık neyi sevdiğini yalnızca bu basılı tutuşlardan öğrenir.
- Basılı tutulmasa da yaşar, oynar, keşfeder; kendi merakı ve sıkılması da onu yönlendirir.

Hedef: biri bunu açtığında, yaşayan bir şeyin kendi dünyasında eğlendiğini görsün; birkaç dakika basılı tuttuğunda da o dünyanın kendi zevkine göre değiştiğini fark etsin.

Önceki sürüm referans olarak `ref_v4.html` dosyasında duruyor: yaratık çizimi, parçalardan oyuncaklar, fizik ve öğrenme.

## Dosyalar ve sahipleri

| Dosya | Sahibi | Ne yapar |
|---|---|---|
| `core.js` | baş geliştirici | döngü, kamera, giriş, öğrenme, fizik çekirdeği, kayıt, etkinlik çalıştırıcı |
| `terrain.js` | Arazi ajanı | sonsuz arazi, tepeler, su, mağaralar, biçimlendirme, keşif nesneleri |
| `sky.js` | Gökyüzü ajanı | gün/gece, yıldızlar, ay, uzak katmanlar, hava (yağmur, rüzgâr), yaratığın havayı değiştirmesi |
| `creature.js` | Yaratık ajanı | yaratığın bedeni, görünüş genleri, duygu ifadesi, uyku, yürüme/yüzme hareketleri |
| `toys.js` | Oyuncak ajanı | parçalardan oyuncak icadı, yavrulama, oyuncak fiziği, oynama etkinliği |
| `build.js` | Mimar ajanı | büyük yapılar: yuva, köprü, kule, merdiven, gökyüzü adaları, sevilen şeylerin sergilendiği yer |
| `garden.js` | Bahçe ajanı | tohum, büyüyen bitkiler (genli), çiçek, meyve, su ve ışığa tepki |
| `kin.js` | Soy ajanı | yaratığın yavruları: kalıtım, küçük beyin, birlikte oyun, taklit |
| `audio.js` | Ses ajanı | üretken müzik, olay sesleri, gece/gündüz ses dokusu |
| `mind.js` | Zihin ajanı | dürtüler (merak, sıkılma, yorgunluk, neşe), etkinlik seçimi, yer hafızası |
| (dosya yok) | Test ajanı | ikinci dalgada bütünü oynar, ölçer, hataları düzeltir |

Yükleme sırası `index.html` içindedir: core → terrain → sky → creature → toys → build → garden → kin → audio → mind → main.

## Genel kurallar

- **Kütüphane yok, ağ yok.** Saf JavaScript ve Canvas 2D kullan; her şeyi çiz ve üret.
- Dosyanı `(function(){ ... })();` içine al. Dışarıya yalnızca `BT.<senin nesnen>` aç, örneğin `BT.terrain` veya `BT.sky`.
- **Başka modüllere her zaman `?.` ile eriş ve yedeğin olsun.** Örnek: `BT.sky?.wind?.() ?? 0`. Diğer modül hiç yüklenmemiş ya da çökmüş olabilir; senin modülün yine çalışmalı.
- **Dünyada yazı yok.** Her şey ışık, çizgi, renk ve hareketle anlatılır.
- **Performans:**
  - Hedef, 400×780 telefon ekranında 60 kare/saniye.
  - Modülünün update + draw süresi bir karede ortalama 2 ms'yi geçmesin.
  - Ekran dışındakini çizme: `BT.view.visible(x0, x1)` kullan.
  - Kayıt boyutun 60 KB'ı geçmesin.
- **Görsel dil:**
  - Karanlık gece zemini (`#07080f`) üstünde parlayan çizgiler.
  - Çizgiler önce kalın ve soluk, sonra ince ve parlak olarak iki kez çizilir. Örnek: `ref_v4.html`, `drawToy`.
  - Işık için `globalCompositeOperation = 'lighter'` kullan.
  - Renkler `hsl` ile verilir. Her şey, yapıldığı andaki yaratık renginden doğar.
  - Basılı tutulurken ödüllendirilen şey turuncu yanar: `BT.learn.warm(obj)` true ise turuncu çiz.
- `prefers-reduced-motion`: çekirdek zamanı yavaşlatır; ayrıca bir şey yapman gerekmez.
- Türkçe isimler serbesttir. Kod yorumları kısa ve İngilizce ya da Türkçe olabilir.

## Koordinatlar ve kamera

- **Dünya birimi:** yaklaşık 1 birim = yakınlaştırma 1'de 1 piksel.
- **Yükseklik:** y aşağı doğru artar. Taban yer `y = 0` civarıdır; tepeler negatif y'dedir. Gerçek yer yüksekliği için `BT.terrain.heightAt(x)` kullan.
- **Yatay:** x sonsuzdur, iki yöne de uzar. Yaratık `x = 0` civarında doğar.
- **Ekran:** dikeyde yaklaşık 950 dünya birimi görünür. Telefonda yatay görünen alan yaklaşık 480 birimdir. Kamera yaratığı izler ve yeri ekranın altında tutar.
- **Yardımcılar:** `BT.view.left()`, `right()`, `top()`, `bottom()`, `toScreen(x, y)`, `toWorld(sx, sy)`, `zoom`, `visible(x0, x1, pad)`.

## Modül nasıl kaydolur

```js
BT.register({
  name: 'garden',             // kayıttaki anahtarın da adı
  order: 50,                  // update sırası (küçük önce)
  layers: ['plants', 'front'],// hangi katmanlarda çizer
  init(data, opts) {          // data: bu modülün önceki kaydı ya da null
    // opts.fresh  : "Baştan"a basıldı → boş dünya
    // opts.seeded : ilk açılış → canlı, örnek bir dünya göster (oyun ortasından açılsın)
    // opts.old    : eski sürüm kayıtları {parca, dunya, ilk} (taşımak istersen)
  },
  update(dt) {},              // dt saniye; çekirdek hataları yakalar, 30 hatada modülü kapatır
  draw(ctx, layer) {},        // dünya katmanlarında ctx zaten kamera dönüşümünde
  save() { return {...}; },   // JSON
});
```

**Katmanlar** (çizim sırası): `sky`, `far`, `back`, `structures`, `plants`, `toys`, `kin`, `creature`, `front`, `fx`, `ui`.
- `sky` ve `ui` ekran koordinatındadır.
- Diğerleri dünya koordinatındadır.
- Uzak katmanlar için `BT.view.parallax(ctx, f)` kullanılır (f = 0…1).

## Çekirdek API'si (core.js)

### Yardımcılar
`BT.util`: `clamp`, `lerp`, `ease`, `U` (−1…1 aralığını 0…1'e çevirir), `gauss`, `mulberry32(seed)`, `noise1(x, seed)`, `fbm1(x, oct, seed)`, `hsla(h, s, l, a)`, `softPick(items, weightFn)`.

### Olay yolu
`BT.bus.on(name, fn)`, `BT.bus.emit(name, data)`.

### Dünya ve zaman
- `BT.world.t`: oturum zamanı.
- `BT.world.age`: yaratığın toplam yaşı (kayıtlı).
- `BT.world.seed`: dünyanın tohumu.
- `BT.world.fresh` / `BT.world.seeded`: boş başlangıç mı, örnek dünya mı.

### Öğrenme (`BT.learn`)
Bütün tercihler **gen** adlı sayılardır: −1…1 aralığında, adla saklanır, otomatik oluşturulur.
- `gene(name, default)`: kayıtlı değer.
- `expr(name, default)`: deneme dalgalanması eklenmiş, yumuşatılmış değer. **Görünen her şey için bunu kullan.**
- `on(name, th, default)`: eşik üstündeyse 0…1, uykudaysa 0.
- `explore(name, default, weight)`: Bu geni yaratığın kendi kendine denemelerine kat. Her 1–2 saniyede 3 gen biraz değişir. Oyuncu o anda basılı tutarsa değişiklik kalır.
- `event(key, genes, target)`: **Ödül fırsatı.** Bir şey oldu ve oyuncu bunu beğenebilir. Oyuncu bu anda ya da 2 saniye içinde basılı tutarsa:
  - `genes` içindeki her gen (`{ad: ağırlık}`) artar;
  - `target.love` artar ve `target._warm = 1` olur.

  Basılmazsa genler hafifçe düşer. Aynı `key` ile 0,6 saniye içinde tekrar çağırmak olayı uzatır. Örnek: `BT.learn.event('toy:12', {'p_yay': 1}, toy)`.
- `warm(obj)`: bu nesne şu an ödüllendiriliyorsa true. Turuncu çiz.
- `held`, `heldGlow`: oyuncu basıyor mu; parlaklık 0…1.

**Gen adları:**
- Görünüş genleri, önceki sürümle aynı: `hiz donus titresimF titresimA nabiz renk renkKayma iz kol kolBoy donme kivrim kuyruk kivilcim yildiz goz ses yanip`. Bunların sahibi creature.js'tir.
- Her etkinliğin bir sevgi geni var: `act:<id>`. Bunu çekirdek yönetir.
- Diğer modüller kendi önekini kullanır: `toy:`, `p_`, `bina:`, `bitki:`, `soy:`, `arazi:`, `hava:`, `ses:`, `zihin:`.

### Fizik (`BT.physics`)
- `step(body, dt)`: top gibi bir gövdeyi alt adımlarla ilerletir; yer çekimini ve tüm kuvvetleri, çarpıştırıcıları uygular. `body = {x, y, vx, vy, r, noGravity?, touched?(info)}`.
- `addCollider(fn(body, h), name)`: Çarpışma kaynağı ekler. Arazi, oyuncaklar ve yapılar kendi çarpıştırıcılarını kaydeder.
- `addForce(fn(body, h), name)`: Kuvvet ekler (rüzgâr, üfleç, su kaldırması).
- `seg(body, ax, ay, bx, by, e, fr, surf)` ve `circle(body, cx, cy, r, e, fr, surf)`: hazır çözücüler, çarpışmada `hit` döndürür.
- **Çarpışma bilgisi:** Çarpışma olursa çarpıştırıcın şunu çağırmalı: `body.touched?.({key, genes, target, kind, x, y})`.
  - Ana yaratıkta bu çağrı otomatik bir ödül fırsatı açar.
  - Yavrularda `touched` olmayabilir ya da başka şey yapabilir.

### Yaratık gövdesi (`BT.creature`)
Alanlar: `x, y, vx, vy, r(16), heading, mode, mood{joy, curiosity, tired}, activity, home`.

`mode` değerleri:
- `'fly'`: çekirdek uçurur ya da etkinlik `flyTo` ile sürer;
- `'physics'`: çekirdek her kare `physics.step` uygular;
- `'scripted'`: etkinlik konumu kendisi ayarlar;
- `'sleep'`: kıpırdamaz.

Yardımcılar:
- `flyTo(x, y, dt, hızÇarpanı)`: hedefe varınca true döner.
- `wander(dt)`: çevrede dolaşır.
- `launch(vx, vy)`: physics moduna fırlatır.
- `speed()`.

`home`: yaratığın etrafında dolaştığı x. Yuva kuran modül bunu ayarlayabilir.

### Etkinlikler: yaratığın yapabildiği şeyler
Her modül yaratığa yapabileceği şeyleri **etkinlik** olarak sunar:

```js
BT.addActivity({
  id: 'toy.play', prior: 0.2,            // act:toy.play geninin başlangıç değeri
  tags: ['oyun', 'fizik'],               // zihin bunları dürtülerle eşleştirir
  score(c) { return 0.8; },              // şu an ne kadar mümkün/çekici (0 = mümkün değil)
  start(c) { return {...} },             // oturum nesnesi ya da null (başlayamadı)
  update(s, dt) { return done; },        // true dönünce biter
  end(s) {},
  maxTime: 20
});
```

- Etkinlik sürerken çekirdek `act:<id>` için ödül fırsatını kendisi açar.
- Etkinlik yaratığı kendisi sürer: `c.mode`, `c.flyTo`, `c.launch`.
- Etkinliği çalıştırmak için `BT.runActivity(a)` ve `BT.stopActivity()` var.
- `BT.mind` tanımlıysa seçimi o yapar. Tanımlı değilse çekirdeğin basit seçicisi çalışır: puan × sevgi.

**Etiket sözlüğü** (zihin bunları kullanır): `oyun`, `yapma`, `keşif`, `bakım`, `dinlenme`, `sosyal`, `müzik`, `hava`, `arazi`.

### Olay adları (bus)

| Olay | Kim gönderir | Veri |
|---|---|---|
| `boot` | çekirdek | `{fresh, seeded}` |
| `resize` | çekirdek | `view` |
| `held` / `released` / `gesture` | çekirdek | — (`gesture`: ses açılabilir) |
| `reward` | çekirdek | `{key}` (bir olay ilk kez ödüllendirildi) |
| `touch` | çekirdek (ana yaratık bir şeye değdi) | çarpışma bilgisi |
| `activity` | çekirdek | `{id, phase: 'start' \| 'end'}` |
| `built` | yapan modül | `{kind, id, x, y, hue}` (oyuncak, yapı, bitki, vb. ortaya çıktı) |
| `removed` | ilgili modül | `{kind, id}` |
| `hit` | oyuncak/yapı | `{kind, x, y, hue, strength}` (zıplama, çarpma; ses için) |
| `bell` | oyuncak | `{x, y, hue}` |
| `discover` | arazi | `{kind, x, y}` (`kind`: `kristal`, `tohum`, `pinar`, `magara`, `yankı`, …) |
| `unlock` | herhangi biri | `{id}` (yeni bir yetenek/parça/tür açıldı) |
| `grow` / `bloom` / `fruit` | bahçe | `{x, y, hue, id}` |
| `birth` | soy | `{x, y, id, hue}` |
| `sleep` / `wake` | yaratık | — |
| `weather` | gökyüzü | `{rain, wind}` |
| `sculpt` | arazi | `{x, w, dy}` |
| `day` | gökyüzü | `{phase, night: bool}` (gece/gündüz geçişinde) |

## Modüllerin birbirine sunduğu API'ler

Bunları sağlamak sahibinin görevidir. Kullanan her zaman `?.` ile kullanır.

### terrain.js → `BT.terrain`
- `heightAt(x)` (zorunlu; çekirdek kamera ve yedek için kullanır)
- `normalAt(x)`
- `waterAt(x)` (o noktadaki su yüzeyi y'si ya da null)
- `isWater(x, y)`
- `sculpt(x, w, dy)` (yaratık araziyi kazar/yükseltir)
- `biomeAt(x)` (`{hue, name}`)
- `discoveries` (yakındaki keşfedilmemiş şeyler listesi)
- `nearestUnexplored(x)`

Arazi kendi çarpıştırıcısını `BT.physics.addCollider` ile ekler. Su varsa kaldırma kuvveti ekler.

### sky.js → `BT.sky`
- `phase()` (0…1 günün saati)
- `isNight()`
- `light()` (0…1)
- `wind()` (−1…1)
- `rain()` (0…1)
- `setRain(v, süre)`, `setWind(v, süre)` (yaratık havayı değiştirebilir)
- `hueTint()`

### creature.js → `BT.creatureLook`
- `hue()` (yaratığın şu anki rengi)
- `drawMini(ctx, x, y, size, genes)` (yavruları çizmek için aynı dil)
- `express(emotion, strength)` (`emotion`: `joy`, `surprise`, `sleepy`, `curious`)

### toys.js → `BT.toys`
- `list()`
- `nearest(x)`
- `collideBody(body, h)` (yavrular da oynayabilsin diye; zaten çarpıştırıcı olarak kayıtlı)

### build.js → `BT.build`
- `list()`
- `nest()` (yuvanın konumu ya da null)
- `platforms()` (üstüne bir şey kurulabilecek yüzeyler `[{x0, x1, y, id}]`)

### garden.js → `BT.garden`
- `list()`
- `fruitsNear(x, r)`
- `plantAt(x, kind)`

### kin.js → `BT.kin`
- `list()` (yavrular)

### mind.js → `BT.mind`
- `update(dt)` (etkinlik seçer)
- `drives()` (`{merak, sikilma, yorgunluk, nese}`)
- `memory` (gezdiği yerler, sevdiği yerler)

### audio.js → `BT.audio`
- `play(kind, hue, strength)`

## Kayıt

- Çekirdek her 5 saniyede ve her bırakışta `save()` sonuçlarını toplar ve localStorage'a yazar (`basili_tut_evren`).
- `init(data)` ile geri gelir. Kayıtta yalnızca JSON olur, `_` ile başlayan alanları kaydetme.
- "Baştan" düğmesi kaydı siler ve `opts.fresh = true` ile başlatır.

## Test

Playwright hazır kurulu: `require('playwright')`, `chromium.launch()`. Örnek:

```js
const p = await (await chromium.launch()).newPage({ viewport: { width: 400, height: 780 } });
p.on('pageerror', e => console.log('ERR', e.message));
await p.goto('file:///home/user/new/basili_tut/index.html');
await p.evaluate(() => { BT.debug.timeScale = 8; });   // zamanı hızlandır
await p.waitForTimeout(5000);
await p.screenshot({ path: '/tmp/claude-0/.../senin.png' });
console.log(await p.evaluate(() => BT.debug.errors()));
```

- Henüz yazılmamış modül dosyaları 404 verir; bu normal, çekirdek onlarsız çalışır.
- Ekran görüntülerini scratchpad'e kaydet, repo klasörüne değil.
- `BT.learn.held = true` ile basılı tutmayı taklit edebilirsin. Daha iyisi `p.mouse.down()` / `up()`.
- Bitirmeden önce **mutlaka** şunları doğrula:
  1. Sayfa hatasız açılıyor.
  2. Modülün telefon ekranında görünür ve çalışır.
  3. `BT.debug.errors()` boş.
  4. Modülünün kare süresi makul.

## Ek: semtler, parmak ve oyunlar (play.js)

- **`BT.land`**: dünya semtlere ayrılır. `center(tür)` (köy, bahçe, park, oyun), `half(tür)`, `which(x)`. Merkezler kayıtla saklanan bir başlangıç noktasına bağlıdır, `home` kaysa da yerinde kalır. Modüller `provide(ad, () => [[x0, x1], ...])` ile kapladıkları yeri bildirir; `busy(a, b, hariç)` başka modüllerin kapladığı payı verir. Oyuncaklar parkta, bahçe bahçede, yapılar köyde, oyunlar oyun alanında.
- **`BT.input`**: parmak. `sx, sy` (ekran), `down`, `owner`. `BT.takeInput('play')` parmağı bir modüle verir: basılar o sırada öğretmez, `pdown` / `pup` olayı yayılır. `BT.releaseInput('play')` geri verir.
- **`BT.camTarget = {x, y}`**: kamerayı yaratık yerine bir noktaya çevirir (null = yaratığı izle).
- **`BT.focus = {x, y, r, a}`**: ışık perdesinin merkezi. Yaratığın uzağındaki her şey biraz kararır; odak bunu bir noktaya taşır.
- **`play.js`**: yaratık oyun icat eder (nesne × hedef × rol × sürpriz), camı tıklatarak davet eder, bölüm kurar, sonuca göre zorluğu ayarlar. Sevilen oyunlar (kabul, sonuna kadar oynama, tekrar isteme) yavru verir. Etkinlik `oyun.davet` (`keep: true`: zihin onu gece kesmez). Hata ayıklama: `BT.play.invite({goal, tool, role, twist})`, `BT.play.current()`.
- **Gezinti** (`play.js`, hedef `gezi`): yaratık bazen oyun yerine elini (turuncu bir ilmek) uzatır. Kabul edilince parmak onu bir ışık ipiyle tutar: yaratık `physics` kipinde, parmağa yaylı bir kuvvetle çekilir, balon gibi hafiftir ve dünyadaki her şeye (oyuncak, su, yapı) çarpabilir. Yolda kendi istekleri vardır (yakındaki oyuncağa, keşfe doğru çeker), zıplar, ses çıkarır. Parmak 9 sn kalkarsa gezinti biter. Sevgisi `S.walk.love`: sevildikçe daha sık el uzatır.

## Ek 2: yaşayan dünya (beş modül)

| Dosya | API | Etkinlikler |
|---|---|---|
| `season.js` | `BT.season`: `name()`, `temp()`, `snow()`, `ice()`, `grow()`, `tint()`; olay `season` | `mevsim.kay`, `mevsim.kardan`, `mevsim.yaprak`, `mevsim.polen` (`mevsim.isik` yalnızca fauna yoksa) |
| `fauna.js` | `BT.fauna`: `near()`, `friends()`, `list()`, `count()`; olay `friend` | `fauna.suru`, `fauna.kovala`, `fauna.esl`, `fauna.isik` |
| `town.js` | `BT.town`: `roads()`, `lamps()`, `huts()`, `hutOf(id)`, `car()`, `roadY(x)` | `kasaba.yap`, `kasaba.fener`, `kasaba.teleferik` |
| `culture.js` | `BT.culture`: `traditions()`, `festival()`, `rituals()`; olaylar `festival`, `tradition`, `ritual` | `kultur.oyun`, `kultur.ogret`, `kultur.senlik`, `kultur.selam`, `kultur.kutla` |
| `memory.js` | `BT.memory`: `marks()`, `recall(x)`, `paths()`, `ghosts()`, `history()` | `ani.donus` |

Bağlantılar: soğukta (`temp() < -0.4`) gökyüzü yağmur yağdırmaz, kar yağar; bitkiler `season.grow()` hızında büyür; çimen karda solar; mevsim dönüşü bir çan sesiyle duyulur; ateşböcekleri fauna.js'te.

## Ek 3: harita, rüyalar, sen yokken

- **Harita (core.js)**: iki parmakla sıkıştırma ya da fare tekerleği kamerayı bütün dünyayı gösterene kadar uzaklaştırır (`view.uz`, `view.uzT`, `view.uzMin`, `view.map()` 0..1). Uzakta tek parmak haritayı kaydırır (`view.pan`), dokunmak yaratığa döner. Sıkıştırma hiçbir şey öğretmez: basılı tutma parmak değdikten 110 ms sonra başlar; ikinci parmak gelirse iptal olur. Oyun ya da gezinti parmağı aldığında kamera yakına döner.
- **terrain.js**: uzaktayken arazi örnekleri adımlı alınır (`dc.st`, `dc.dx`).
- **dream.js** (`BT.dream`): gündüz basılı tutulan anların yerleri (`reward` olayı artık `x, y` taşır) parça olarak saklanır. Gece uyurken, gecede en fazla bir kez, bu yerler gerçek dünyanın canlı resimleri olarak baloncuklarda görünür: döner, ters döner, ikisi birbirine karışır. Rüya parmağı alır (`input.owner = 'dream'`); karışma sırasında basılı tutmak rüyayı sevmektir. Sabah: rüyadaki yerlerin yakınında oyuncak varsa ikisi birleştirilip yeni bir oyuncak yapılır (`BT.toys.dream(a, b, hue)`, oyuncakta `dream: 1`, mor parıltı); yoksa rüya bir takımyıldızı olur (`BT.sky.addCons(shape, hue, closed)`).
- **away.js** (`BT.away`, `BT.awayInfo()`): kayıt son görülme zamanını tutar. 2 dakikadan uzun yokluktan sonra (sayfa yeniden açılınca ya da arka plandaki sekmeye dönülünce) dünya haritadan izlenen hızlandırılmış bir zaman atlamasıyla yokluğun onda birini (en az 30, en çok 600 oyun saniyesi) yaşar; dokunmak atlar. Bu sırada ses, davetler ve rüyalar durur. Sonunda kamera yaratığa iner, yaratık selam verir.
- **creature.js**: iz, dünyada en fazla `70 + iz × 1.2` birim uzar (hızlı düz uçuşta çubuk gibi uzamıyordu).

## Ek 4: olaylar, kalıntılar, yabancı, hediyeler, kulübeler

| Modül | API | Ne yapar |
|---|---|---|
| `events.js` | `BT.events = { list(), history(), storm(), next(), debug.trigger('star'\|'storm'\|'strike'\|'repair'\|'open') }`, bus `olay` | 1,5–3 günde bir gece düşen yıldız (krater, kalıcı yıldız taşı; açılınca kilitli bir oyuncak parçası ya da tohum ya da takımyıldızı; parça kilidi `discover` kind `kristal` ile açılır) ve fırtına (şimşek bir yapıyı ya da oyuncağı kavurur, ertesi gün `olay.onar` onarır). |
| `ruins.js` | `BT.ruins = { list(), span(), debug.dig(i), debug.reveal(i) }` | Semtlerin dışında tohumdan 2–4 gömülü kalıntı; `kalinti.kaz` ile birkaç ziyarette kazılır; çıkınca müzik kutusu, kapı, heykel ya da fener kulesi olarak çalışır. Harita (`worldSpan`) kalıntıları da kapsar. |
| `stranger.js` | `BT.stranger = { current(), known(), gifts(), next(), debug.arrive() }`, bus `stranger` | 2–4 günde bir gündüz yabancı bir yaratık gelir; `yabanci.bulus`: taklit, sonra kovalamaca / oyuncak / düet / dans; tohum, kalıcı nesne ya da ezgi bırakır (`BT.audio.addMotif(notes, love)`). Sevilen yabancı (en çok 3) daha sık döner. |
| `gifts.js` | `BT.gifts = { list(), open(i), debug.give(kind) }` | Günde bir ve `awayEnd` sonrası `hediye.ver`: sol alttaki rafa (en çok 6) ezgi, yol çizimi, minyatür oyuncak, rüya parçası ya da taş. Rafa dokunmak kendi capture dinleyicisiyle yakalanır, hediyeyi açar, öğretmez. |
| `kin.js` | `BT.kin.borrow(k, owner, maxS?)`, `release(k, owner)`, `free({sleepers})`, `atHome(k)`, `owner(k)` | Kulübesi olan yavrular gece kulübede uyur, şafakta çıkar; yavrular biraz daha büyük ve hafif parlak. `culture.js` kulübedeki yavruları yalnızca şenlik için uyandırır. |
| `audio.js` | `motifs()` artık `notes` da verir; `addMotif(notes, love)` | Hediye ezgileri ve yabancı ezgileri yaratığın gerçek şarkısına bağlanır. |
| `memory.js`, `season.js`, `dream.js` | `BT.dream.quality()` | Anı taşları sürekli hafif parlar, haritada nokta olur; göl buzu belirgin ve köprülerin altında; rüya yavaş telefonda kendini sadeleştirir. |
