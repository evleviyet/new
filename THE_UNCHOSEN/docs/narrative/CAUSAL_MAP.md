# Causal Map — THE UNCHOSEN

_Bu dosya `tools/narrative_check.py` tarafından üretilir; elle düzenlemeyin._

Her karar → hangi bayrağı yazar → nerede okunur. `200_tl:x` biçimi başka bir hayattan okunan bayraktır (yalnızca o hayat yaşandıysa vardır). `@` ile başlayanlar `data/world.json` içindeki dünya gerçekleridir. Anlatı zincirlerinin anlamı için bkz. [NARRATIVE_MAP.md](NARRATIVE_MAP.md).

## 200 TL

| Karar (düğüm) | Seçenek | Yazdığı | Okunduğu yerler |
| --- | --- | --- | --- |
| `a3_closed` | Başını çevir | `man_turned` | 200 TL: `b1` (text)<br>200 TL: `c_route` (branch)<br>200 TL: `end` (ending)<br>Son Mektup: `o1` (text) |
| `a3_open` | Parayı ver. “Üstü kalsın.” | `gift` | 200 TL: `b1` (text)<br>200 TL: `b3` (text)<br>200 TL: `b4` (text)<br>200 TL: `b5` (text)<br>200 TL: `b_peek` (text)<br>200 TL: `c_route` (branch)<br>200 TL: `c_uphill` (beat)<br>Son Mektup: `o1` (text)<br>scene art: `peek_scene.gd` (drawing)<br>world: `@boy_brought_the_note` (fact)<br>world: `@debt_paid_late` (fact)<br>world: `@debt_paid_next_day` (fact) |
| `a3_open` | “Bana marketten su ve ekmek alır mısın?” | `errand` | 200 TL: `b1` (text)<br>200 TL: `b2` (text)<br>200 TL: `c_route` (branch)<br>scene art: `peek_scene.gd` (drawing)<br>world: `@honk_sent_him_away` (fact) |
| `a_errand` | “Üstü senin.” | `change_his` | 200 TL: `c_market2` (text)<br>200 TL: `c_walk_market` (beat) |
| `a_wait` | Sağa çek, bekle | `pulled_over` | 200 TL: `b2` (text) |
| `a_wait` | Işık yanınca git | `man_left` | 200 TL: `b_night` (text)<br>200 TL: `end` (ending)<br>world: `@boy_saw_the_car_go` (fact)<br>world: `@honk_sent_him_away` (fact) |
| `a_wait2` | Biraz daha bekle | `waited_long` | 200 TL: `b3` (text)<br>200 TL: `b4` (text)<br>200 TL: `c_market_route` (branch)<br>200 TL: `end` (ending)<br>scene art: `peek_scene.gd` (drawing) |
| `a_wait2` | Git. Çocuk anlar. | `man_left` | 200 TL: `b_night` (text)<br>200 TL: `end` (ending)<br>world: `@boy_saw_the_car_go` (fact)<br>world: `@honk_sent_him_away` (fact) |
| `a_return_kid` | — | `change_his` | 200 TL: `c_market2` (text)<br>200 TL: `c_walk_market` (beat) |
| `c_closed2` | Bir saat daha kal | `stayed_late` | 200 TL: `b3` (text)<br>200 TL: `b4` (text) |
| `c_gift2` | Hemen eve koş | `went_home_early` | 200 TL: `b3` (text) |
| `c_gift2` | Kal, biraz daha sat | `stayed_late` | 200 TL: `b3` (text)<br>200 TL: `b4` (text) |
| `c_market2` | Çikolatayı da al | `chocolate` | 200 TL: `b3` (text)<br>200 TL: `b_peek` (text)<br>200 TL: `c_return` (text)<br>200 TL: `end` (ending)<br>Son Mektup: `k_choc` (text)<br>Son Mektup: `m2` (text)<br>scene art: `peek_scene.gd` (drawing) |
| `c_car_gone` | Bekle, belki döner | `waited_for_man` | 200 TL: `b3` (text)<br>200 TL: `b4` (text) |
| `c_car_gone` | Arkasından koş | `c_ran` | 200 TL: `b2` (text)<br>200 TL: `b3` (text)<br>200 TL: `b4` (text)<br>200 TL: `end` (ending)<br>world: `@boy_ran_after_the_car` (fact) |
| `c_car_gone` | Poşetle eve dön | `brought_bag` | 200 TL: `b3` (text)<br>200 TL: `b4` (text)<br>200 TL: `b5` (text)<br>200 TL: `c_uphill` (beat)<br>scene art: `peek_scene.gd` (drawing) |
| `c_waiting` | Poşeti markete geri ver | `returned_goods` | 200 TL: `b3` (text)<br>200 TL: `b4` (text)<br>200 TL: `c_uphill` (beat)<br>200 TL: `end` (ending)<br>scene art: `peek_scene.gd` (drawing)<br>world: `@boy_brought_the_note` (fact)<br>world: `@debt_paid_late` (fact)<br>world: `@debt_paid_next_day` (fact) |
| `c_waiting` | Eve dön | `brought_bag` | 200 TL: `b3` (text)<br>200 TL: `b4` (text)<br>200 TL: `b5` (text)<br>200 TL: `c_uphill` (beat)<br>scene art: `peek_scene.gd` (drawing) |
| `b1` | Korna çal | `father_honked` | 200 TL: `b2` (text)<br>200 TL: `b_night` (text)<br>200 TL: `end` (ending)<br>Yanlış Kapı: `y1` (text)<br>world: `@honk_sent_him_away` (fact) |
| `b4` | Sesini yükselt | `father_harsh` | 200 TL: `b5` (text)<br>200 TL: `b_peek` (text)<br>200 TL: `end` (ending)<br>Son Mektup: `m1` (text)<br>Son Mektup: `m3_evening` (text)<br>Son Mektup: `m_night` (beat)<br>Son Mektup: `o_read` (text)<br>Yanlış Kapı: `y_ch` (text)<br>scene art: `peek_scene.gd` (drawing) |
| `b4` | Bir havlu getir | `father_tender` | 200 TL: `b5` (text)<br>200 TL: `end` (ending)<br>Son Mektup: `o_read` (text) |
| `b_night` | Kapıyı arala | `father_peeked` | 200 TL: `end` (ending)<br>Son Mektup: `m3_evening` (text) |
| `c_queue` | Önden geç | `c_ahead` | 200 TL: `c_car_gone` (choice)<br>200 TL: `c_car_gone` (text)<br>200 TL: `c_market3` (text)<br>world: `@boy_saw_the_car_go` (fact)<br>world: `@she_let_him_ahead` (fact) |
| `c_after_run` | Poşeti markete geri ver | `returned_goods` | 200 TL: `b3` (text)<br>200 TL: `b4` (text)<br>200 TL: `c_uphill` (beat)<br>200 TL: `end` (ending)<br>scene art: `peek_scene.gd` (drawing)<br>world: `@boy_brought_the_note` (fact)<br>world: `@debt_paid_late` (fact)<br>world: `@debt_paid_next_day` (fact) |
| `c_after_run` | Eve dön | `brought_bag` | 200 TL: `b3` (text)<br>200 TL: `b4` (text)<br>200 TL: `b5` (text)<br>200 TL: `c_uphill` (beat)<br>scene art: `peek_scene.gd` (drawing) |

## Son Mektup

| Karar (düğüm) | Seçenek | Yazdığı | Okunduğu yerler |
| --- | --- | --- | --- |
| `m3_small` | Böyle kalsın | `m_unsaid` | Son Mektup: `end` (ending)<br>Son Mektup: `k_self_read` (text)<br>Son Mektup: `m6` (text)<br>Son Mektup: `m_night` (beat) |
| `m3_evening` | Özür dile | `m_apology` | Son Mektup: `end` (ending)<br>Son Mektup: `m_night` (beat)<br>Son Mektup: `o_read` (text) |
| `m3_evening` | Açıkla: borç, eczane, yorgunluk | `m_explain` | Son Mektup: `m_night` (beat)<br>Son Mektup: `o_read` (text) |
| `m4` | Ara | `m_called` | Son Mektup: `o2` (branch) |
| `m5b` | Bir şey söyle | `m_voicemail` | Son Mektup: `o_callback` (text)<br>Son Mektup: `o_phone` (text) |
| `m6` | Postaya ver | `m_sent` | Son Mektup: `end` (ending)<br>Son Mektup: `o_home` (branch) |
| `m6` | Çekmeceye koy | `m_drawer` | Son Mektup: `end` (ending)<br>Son Mektup: `k_route` (branch) |
| `o1` | Camı indir | `o_window` | Son Mektup: `o_end` (text) |
| `o1` | Başını çevir | `o_turned` | Son Mektup: `o_end` (text) |
| `o_phone` | Geri ara | `o_called_back` | Son Mektup: `end` (ending) |
| `o_phone` | Sonra ararım | `o_later` | Son Mektup: `end` (ending) |
| `o_letter` | Aç | `o_read` | Son Mektup: `end` (ending) |
| `o_letter` | Masaya bırak | `o_unopened` | Son Mektup: `end` (ending)<br>Son Mektup: `k_route` (branch) |
| `k_drawer` | Önce sen oku | `k_read_first` | Son Mektup: `end` (ending)<br>Son Mektup: `k_door` (text) |
| `k_unopened` | Abine sor | `k_asked` | Son Mektup: `k_door` (text) |
| `k_door` | Kapıyı çal | `k_knocked` | Son Mektup: `end` (ending) |
| `k_door` | Zarfı kapının altından it | `k_slid` | Son Mektup: `end` (ending) |

## Yanlış Kapı

| Karar (düğüm) | Seçenek | Yazdığı | Okunduğu yerler |
| --- | --- | --- | --- |
| `y2` | “Olmaz. Zile basıyorum.” | `y_refused` | scene art: `peek_scene.gd` (drawing) |
| `y2` | Kapıyı birlikte gir | `y_let_in` | 200 TL: `b_night` (text)<br>200 TL: `c_uphill` (beat)<br>Son Mektup: `m_night` (beat)<br>Yanlış Kapı: `end` (ending)<br>Yanlış Kapı: `n1` (branch)<br>Yanlış Kapı: `n_last` (text)<br>Yanlış Kapı: `s2` (branch)<br>Yanlış Kapı: `s4` (text)<br>Yanlış Kapı: `s_morning` (text)<br>Yanlış Kapı: `s_open` (text)<br>Yanlış Kapı: `s_peep` (text)<br>Yanlış Kapı: `y_hand` (text)<br>Yanlış Kapı: `y_leave` (text)<br>Yanlış Kapı: `y_meet` (branch)<br>scene art: `peek_scene.gd` (drawing)<br>world: `@courier_saw_her_fear` (fact)<br>world: `@she_had_to_leave` (fact) |
| `y3_refused` | “Kargo. Bir de aşağıda biri sizi soruyor.” | `y_warned` | Yanlış Kapı: `end` (ending)<br>Yanlış Kapı: `s1` (text)<br>Yanlış Kapı: `s3_safe` (text)<br>Yanlış Kapı: `s_knows` (text)<br>Yanlış Kapı: `s_morning` (text)<br>world: `@courier_stood_by_her` (fact)<br>world: `@debt_forgiven` (fact)<br>world: `@debt_paid_late` (fact)<br>world: `@debt_paid_next_day` (fact) |
| `y4` | Paketi kapıya bırak, git | `y_left_quick` | Yanlış Kapı: `s1` (text)<br>Yanlış Kapı: `s_knows` (text)<br>Yanlış Kapı: `s_open` (text)<br>Yanlış Kapı: `s_peep` (text)<br>Yanlış Kapı: `y_leave` (text) |
| `y4` | Zile bas, paketi elden ver | `y_handed` | Yanlış Kapı: `s_peep` (text)<br>Yanlış Kapı: `y_leave` (text)<br>scene art: `peek_scene.gd` (drawing)<br>world: `@courier_saw_her_fear` (fact) |
| `s3_found` | Karşı komşuyu ara | `s_called_neighbor` | Yanlış Kapı: `n_hall` (text) |
| `s3_found` | Polisi ara | `s_called_police` | Yanlış Kapı: `n_last` (text)<br>Yanlış Kapı: `n_spoke` (text) |
| `s3_safe` | Perdeyi çek | `s_curtain` | Yanlış Kapı: `end` (ending) |
| `s3_safe` | Polisi ara | `s_called_police` | Yanlış Kapı: `n_last` (text)<br>Yanlış Kapı: `n_spoke` (text) |
| `n_hall` | Kapını aç: “Kimi aradınız?” | `n_spoke` | Yanlış Kapı: `end` (ending)<br>scene art: `peek_scene.gd` (drawing) |
| `n_window` | Aşağı in | `n_spoke` | Yanlış Kapı: `end` (ending)<br>scene art: `peek_scene.gd` (drawing) |
| `n_last` | Kapıyı aç | `n_opened` | Yanlış Kapı: `end` (ending) |
| `y_debt` | “Merdivendeki adam sizinle mi?” | `y_stayed` | Yanlış Kapı: `end` (ending)<br>Yanlış Kapı: `n1` (branch)<br>Yanlış Kapı: `n_window` (text)<br>Yanlış Kapı: `s3_found` (text)<br>Yanlış Kapı: `s_morning` (text)<br>Yanlış Kapı: `s_open` (text)<br>Yanlış Kapı: `s_peep` (text)<br>Yanlış Kapı: `y_leave` (text)<br>world: `@courier_stood_by_her` (fact)<br>world: `@debt_forgiven` (fact)<br>world: `@debt_paid_late` (fact)<br>world: `@debt_paid_next_day` (fact) |

## Dünya gerçekleri

| Gerçek | Dayandığı bayraklar | Kullanıldığı yerler |
| --- | --- | --- |
| `@honk_sent_him_away` | `200_tl:errand`, `200_tl:father_honked`, `200_tl:man_left` | Son Mektup: `m_night` |
| `@boy_saw_the_car_go` | `200_tl:c_ahead`, `200_tl:man_left` | 200 TL: `b4` |
| `@boy_ran_after_the_car` | `200_tl:c_ran` | Son Mektup: `m_night` |
| `@boy_brought_the_note` | `200_tl:gift`, `200_tl:returned_goods` | (başka bir gerçeğin içinde) |
| `@she_let_him_ahead` | `200_tl:c_ahead` | Yanlış Kapı: `s_ch` |
| `@she_had_to_leave` | `yanlis_kapi:y_let_in` | Son Mektup: `k_receipt` |
| `@courier_stood_by_her` | `yanlis_kapi:y_stayed`, `yanlis_kapi:y_warned` | (başka bir gerçeğin içinde) |
| `@courier_saw_her_fear` | `yanlis_kapi:y_handed`, `yanlis_kapi:y_let_in` | 200 TL: `b4` |
| `@debt_forgiven` | `yanlis_kapi:y_stayed`, `yanlis_kapi:y_warned` | Son Mektup: `k_receipt`<br>Son Mektup: `m_night`<br>Son Mektup: `o_read` |
| `@debt_paid_next_day` | `200_tl:gift`, `200_tl:returned_goods`, `yanlis_kapi:y_stayed`, `yanlis_kapi:y_warned` | Son Mektup: `k_receipt` |
| `@debt_paid_late` | `200_tl:gift`, `200_tl:lived`, `200_tl:returned_goods`, `yanlis_kapi:y_stayed`, `yanlis_kapi:y_warned` | Son Mektup: `k_receipt` |

## Hayatlar arası okumalar

Bir hayatın, başka bir hayatın kararına doğrudan ya da bir gerçek üzerinden baktığı yerler:

- **200 TL** `b4` ← `@boy_saw_the_car_go`, `@courier_saw_her_fear`
- **200 TL** `b_night` ← `yanlis_kapi:y_let_in`
- **200 TL** `c_uphill` ← `yanlis_kapi:y_let_in`
- **Son Mektup** `k_choc` ← `200_tl:chocolate`
- **Son Mektup** `k_receipt` ← `@debt_forgiven`, `@debt_paid_late`, `@debt_paid_next_day`, `@she_had_to_leave`
- **Son Mektup** `m1` ← `200_tl:father_harsh`
- **Son Mektup** `m2` ← `200_tl:chocolate`
- **Son Mektup** `m3_evening` ← `200_tl:father_harsh`, `200_tl:father_peeked`
- **Son Mektup** `m_night` ← `200_tl:father_harsh`, `@boy_ran_after_the_car`, `@debt_forgiven`, `@honk_sent_him_away`, `yanlis_kapi:y_let_in`
- **Son Mektup** `o1` ← `200_tl:gift`, `200_tl:man_turned`
- **Son Mektup** `o_read` ← `200_tl:father_harsh`, `200_tl:father_tender`, `@debt_forgiven`
- **Yanlış Kapı** `s_ch` ← `@she_let_him_ahead`
- **Yanlış Kapı** `y1` ← `200_tl:father_honked`
- **Yanlış Kapı** `y_ch` ← `200_tl:father_harsh`

## Doğrulama

- Simüle edilen oyun: 30000 (hayatların bütün sıraları, rastgele kararlar)
- Gösterilen koşullu metin / seçenek: 142 / 142
- Sızıntı (yaşanmamış hayattan gelen olay): 0
- Sorun: 0
