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
| `c_closed2` | Bir saat daha kal | `stayed_late` | 200 TL: `b3` (text)<br>200 TL: `b4` (text)<br>Zindan: `Z_yagmur` (pool) |
| `c_gift2` | Hemen eve koş | `went_home_early` | 200 TL: `b3` (text) |
| `c_gift2` | Kal, biraz daha sat | `stayed_late` | 200 TL: `b3` (text)<br>200 TL: `b4` (text)<br>Zindan: `Z_yagmur` (pool) |
| `c_market2` | Çikolatayı da al | `chocolate` | 200 TL: `b3` (text)<br>200 TL: `b_peek` (text)<br>200 TL: `c_return` (text)<br>200 TL: `end` (ending)<br>Son Mektup: `k_choc` (text)<br>Son Mektup: `m2` (text)<br>Zindan: `E` (ending)<br>Zindan: `G1` (line)<br>Zindan: `Z_isik` (pool)<br>scene art: `peek_scene.gd` (drawing) |
| `c_car_gone` | Bekle, belki döner | `waited_for_man` | 200 TL: `b3` (text)<br>200 TL: `b4` (text) |
| `c_car_gone` | Arkasından koş | `c_ran` | 200 TL: `b2` (text)<br>200 TL: `b3` (text)<br>200 TL: `b4` (text)<br>200 TL: `end` (ending)<br>Zindan: `Z_kopru` (choice)<br>world: `@boy_ran_after_the_car` (fact) |
| `c_car_gone` | Poşetle eve dön | `brought_bag` | 200 TL: `b3` (text)<br>200 TL: `b4` (text)<br>200 TL: `b5` (text)<br>200 TL: `c_uphill` (beat)<br>scene art: `peek_scene.gd` (drawing) |
| `c_waiting` | Poşeti markete geri ver | `returned_goods` | 200 TL: `b3` (text)<br>200 TL: `b4` (text)<br>200 TL: `c_uphill` (beat)<br>200 TL: `end` (ending)<br>Zindan: `Z_tuccar` (choice)<br>Zindan: `Z_tuccar` (line)<br>scene art: `peek_scene.gd` (drawing)<br>world: `@boy_brought_the_note` (fact)<br>world: `@debt_paid_late` (fact)<br>world: `@debt_paid_next_day` (fact) |
| `c_waiting` | Eve dön | `brought_bag` | 200 TL: `b3` (text)<br>200 TL: `b4` (text)<br>200 TL: `b5` (text)<br>200 TL: `c_uphill` (beat)<br>scene art: `peek_scene.gd` (drawing) |
| `b1` | Korna çal | `father_honked` | 200 TL: `b2` (text)<br>200 TL: `b_night` (text)<br>200 TL: `end` (ending)<br>Yanlış Kapı: `y1` (text)<br>world: `@honk_sent_him_away` (fact) |
| `b4` | Sesini yükselt | `father_harsh` | 200 TL: `b5` (text)<br>200 TL: `b_peek` (text)<br>200 TL: `end` (ending)<br>Son Mektup: `m1` (text)<br>Son Mektup: `m3_evening` (text)<br>Son Mektup: `m_night` (beat)<br>Son Mektup: `o_read` (text)<br>Yanlış Kapı: `y_ch` (text)<br>scene art: `peek_scene.gd` (drawing)<br>world: `@father_harsh_that_night` (fact)<br>world: `@father_silent_that_night` (fact) |
| `b4` | Bir havlu getir | `father_tender` | 200 TL: `b5` (text)<br>200 TL: `end` (ending)<br>Son Mektup: `o_read` (text)<br>world: `@father_silent_that_night` (fact)<br>world: `@father_tender_that_night` (fact) |
| `b_night` | Kapıyı arala | `father_peeked` | 200 TL: `end` (ending)<br>Son Mektup: `m3_evening` (text)<br>Zindan: `E` (ending) |
| `c_queue` | Önden geç | `c_ahead` | 200 TL: `c_car_gone` (choice)<br>200 TL: `c_car_gone` (text)<br>200 TL: `c_market3` (text)<br>world: `@boy_saw_the_car_go` (fact)<br>world: `@she_let_him_ahead` (fact) |
| `c_after_run` | Poşeti markete geri ver | `returned_goods` | 200 TL: `b3` (text)<br>200 TL: `b4` (text)<br>200 TL: `c_uphill` (beat)<br>200 TL: `end` (ending)<br>Zindan: `Z_tuccar` (choice)<br>Zindan: `Z_tuccar` (line)<br>scene art: `peek_scene.gd` (drawing)<br>world: `@boy_brought_the_note` (fact)<br>world: `@debt_paid_late` (fact)<br>world: `@debt_paid_next_day` (fact) |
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

## Zindan

| Karar (düğüm) | Seçenek | Yazdığı | Okunduğu yerler |
| --- | --- | --- | --- |
| `Z_zirh` | Zırhı giy. | `zirh` | Zindan: `B1L` (line)<br>Zindan: `B1R` (line)<br>Zindan: `B1` (choice)<br>Zindan: `B1` (line)<br>Zindan: `E` (ending)<br>Zindan: `K` (line)<br>Zindan: `M0` (choice)<br>scene art: `peek_scene.gd` (drawing) |
| `Z_zirh` | Hafif kal. | `hafif` | Zindan: `E` (ending)<br>Zindan: `K` (line)<br>scene art: `peek_scene.gd` (drawing) |
| `Z_zirh` | Hafif kal. | `karsi_geldi` | Zindan: `B0x` (branch)<br>Zindan: `E` (ending)<br>scene art: `peek_scene.gd` (drawing) |
| `Z_yagmur` | Ellerini koltuk altında ısıt. Bekle. | `gozlem` | Zindan: `B0` (line)<br>Zindan: `B0y` (branch) |
| `Z_yagmur` | Üşüyen ellerle devam et. | `yara` | Zindan: `B3` (line)<br>Zindan: `BP` (branch)<br>Zindan: `K` (line)<br>Zindan: `S` (branch) |
| `Z_buyruk` | Kılıcınla harfleri kazı. | `karsi_geldi` | Zindan: `B0x` (branch)<br>Zindan: `E` (ending)<br>scene art: `peek_scene.gd` (drawing) |
| `Z_buyruk` | Kılıcınla harfleri kazı. | `gozlem` | Zindan: `B0` (line)<br>Zindan: `B0y` (branch) |
| `Z_kapi` | Bekle. | `bekledi` | Zindan: `B3` (choice)<br>Zindan: `E` (ending) |
| `K1_oda` | Gir. | `k1_ic` | Zindan: `E` (ending)<br>Zindan: `K` (line) |
| `K1_ic` | Aç. | `yuzuk` | Zindan: `B0r` (branch)<br>Zindan: `E` (ending)<br>Zindan: `K2_sandik` (choice)<br>Zindan: `K` (line)<br>Zindan: `Z_tuccar` (choice)<br>Zindan: `Z_tuccar` (line)<br>scene art: `peek_scene.gd` (drawing) |
| `K1_ic` | Aç. | `bildi_sandik` | Zindan: `K1_oda` (line)<br>Zindan: `K1` (line) |
| `Z_tuccar` | Kılıcını ver, baltayı al. | `balta` | Zindan: `B2` (choice)<br>Zindan: `B2` (line)<br>Zindan: `E` (ending)<br>Zindan: `M0` (choice)<br>scene art: `peek_scene.gd` (drawing) |
| `Z_tuccar` | Kılıcını ver, baltayı al. | `bildi_tuccar` | Zindan: `Z_tuccar` (line) |
| `Z_tuccar` | Yüzüğü ver, haritayı al. | `yuzuk` | Zindan: `B0r` (branch)<br>Zindan: `E` (ending)<br>Zindan: `K2_sandik` (choice)<br>Zindan: `K` (line)<br>Zindan: `Z_tuccar` (choice)<br>Zindan: `Z_tuccar` (line)<br>scene art: `peek_scene.gd` (drawing) |
| `Z_tuccar` | Yüzüğü ver, haritayı al. | `yuzuk_verdi` | Zindan: `E` (ending)<br>Zindan: `K` (line) |
| `Z_tuccar` | Yüzüğü ver, haritayı al. | `harita` | Zindan: `B2` (choice)<br>Zindan: `K2_sandik` (line)<br>scene art: `peek_scene.gd` (drawing) |
| `Z_tuccar` | Yüzüğü ver, haritayı al. | `bildi_tuzak` | Zindan: `K2_sandik` (line) |
| `Z_tuccar` | Yüzüğü ver, haritayı al. | `bildi_tuccar` | Zindan: `Z_tuccar` (line) |
| `Z_tuccar` | Kılıcını koru. | `kilic` | Zindan: `E` (ending) |
| `Z_tuccar` | Kılıcını koru. | `karsi_geldi` | Zindan: `B0x` (branch)<br>Zindan: `E` (ending)<br>scene art: `peek_scene.gd` (drawing) |
| `Z_tuccar` | Kılıcını koru. | `bildi_tuccar` | Zindan: `Z_tuccar` (line) |
| `Z_tuccar` | Yüzüğü verme. | `kilic` | Zindan: `E` (ending) |
| `Z_tuccar` | Yüzüğü verme. | `bildi_tuccar` | Zindan: `Z_tuccar` (line) |
| `Z_tuccar` | — Benim değil. Kapının dibinde buldum. | `kilic` | Zindan: `E` (ending) |
| `Z_tuccar` | — Benim değil. Kapının dibinde buldum. | `sag_el` | Zindan: `B2` (choice)<br>Zindan: `E` (ending) |
| `Z_tuccar` | — Benim değil. Kapının dibinde buldum. | `karsi_geldi` | Zindan: `B0x` (branch)<br>Zindan: `E` (ending)<br>scene art: `peek_scene.gd` (drawing) |
| `Z_tuccar` | — Benim değil. Kapının dibinde buldum. | `bildi_tuccar` | Zindan: `Z_tuccar` (line) |
| `Z_kopru` | Zincirleri bağla, yavaşça geç. | `zincir` | scene art: `peek_scene.gd` (drawing) |
| `Z_kopru` | Zincirleri bağla, yavaşça geç. | `karsi_geldi` | Zindan: `B0x` (branch)<br>Zindan: `E` (ending)<br>scene art: `peek_scene.gd` (drawing) |
| `Z_kopru` | Atla. | `atladi` | scene art: `peek_scene.gd` (drawing) |
| `Z_kopru` | Atla. | `bildi_su` | Zindan: `Z_kopru` (choice) |
| `Z_kopru` | Atla. | `gozlem` | Zindan: `B0` (line)<br>Zindan: `B0y` (branch) |
| `Z_kopru` | Atla. | `yara` | Zindan: `B3` (line)<br>Zindan: `BP` (branch)<br>Zindan: `K` (line)<br>Zindan: `S` (branch) |
| `Z_kopru` | Atla. Su arkadan gelecek. | `atladi` | scene art: `peek_scene.gd` (drawing) |
| `Z_kopru` | Atla. Su arkadan gelecek. | `gozlem` | Zindan: `B0` (line)<br>Zindan: `B0y` (branch) |
| `Z_kopru` | Atla. Dalgayı bekle. | `atladi` | scene art: `peek_scene.gd` (drawing) |
| `Z_kopru` | Atla. Dalgayı bekle. | `gozlem` | Zindan: `B0` (line)<br>Zindan: `B0y` (branch) |
| `M0` | Savaş. | `yara` | Zindan: `B3` (line)<br>Zindan: `BP` (branch)<br>Zindan: `K` (line)<br>Zindan: `S` (branch) |
| `M0` | Gizli geçitten in. | `gecit` | scene art: `peek_scene.gd` (drawing) |
| `M0` | Gizli geçitten in. | `karsi_geldi` | Zindan: `B0x` (branch)<br>Zindan: `E` (ending)<br>scene art: `peek_scene.gd` (drawing) |
| `M0_a` | — | `zayif_nokta` | Zindan: `B3` (choice)<br>Zindan: `M0` (line)<br>scene art: `peek_scene.gd` (drawing) |
| `M0_z` | — | `zayif_nokta` | Zindan: `B3` (choice)<br>Zindan: `M0` (line)<br>scene art: `peek_scene.gd` (drawing) |
| `M0_b` | — | `zayif_nokta` | Zindan: `B3` (choice)<br>Zindan: `M0` (line)<br>scene art: `peek_scene.gd` (drawing) |
| `Z_pelerin` | — | `pelerin` | Zindan: `BP` (branch)<br>Zindan: `E` (ending)<br>scene art: `peek_scene.gd` (drawing) |
| `Z_isik` | Avucuna al, yanında kalsın. | `isik` | Zindan: `B3` (choice)<br>Zindan: `B3` (line)<br>Zindan: `E` (ending)<br>scene art: `peek_scene.gd` (drawing) |
| `Z_isik` | Geri gönder. Aşağısı ona göre değil. | `isik_gitti` | Zindan: `E` (ending)<br>scene art: `peek_scene.gd` (drawing) |
| `K2_sandik` | Parlak olanı aç. | `isirildi` | Zindan: `E` (ending)<br>Zindan: `K` (line) |
| `K2_sandik` | Parlak olanı aç. | `bildi_tuzak` | Zindan: `K2_sandik` (line) |
| `K2_sandik` | Parlak olanı aç. | `yara` | Zindan: `B3` (line)<br>Zindan: `BP` (branch)<br>Zindan: `K` (line)<br>Zindan: `S` (branch) |
| `K2_sandik` | Parlak olanı aç. | `isirildi` | Zindan: `E` (ending)<br>Zindan: `K` (line) |
| `K2_sandik` | Parlak olanı aç. | `bildi_tuzak` | Zindan: `K2_sandik` (line) |
| `K2_sandik` | Parlak olanı aç. | `yuzuk` | Zindan: `B0r` (branch)<br>Zindan: `E` (ending)<br>Zindan: `K2_sandik` (choice)<br>Zindan: `K` (line)<br>Zindan: `Z_tuccar` (choice)<br>Zindan: `Z_tuccar` (line)<br>scene art: `peek_scene.gd` (drawing) |
| `K2_sandik` | Parlak olanı aç. | `yuzuk_yuttu` | Zindan: `E` (ending)<br>Zindan: `K` (line) |
| `K2_tuzak_y` | — | `yara` | Zindan: `B3` (line)<br>Zindan: `BP` (branch)<br>Zindan: `K` (line)<br>Zindan: `S` (branch) |
| `K2_eski` | Altını al. | `altin` | Zindan: `B0a` (branch)<br>Zindan: `E` (ending)<br>scene art: `peek_scene.gd` (drawing) |
| `K2_eski` | Kalkanı al. | `kalkan` | Zindan: `BK` (branch)<br>Zindan: `E` (ending)<br>scene art: `peek_scene.gd` (drawing) |
| `K2_eski` | Kalkanı al. | `karsi_geldi` | Zindan: `B0x` (branch)<br>Zindan: `E` (ending)<br>scene art: `peek_scene.gd` (drawing) |
| `Z_gozetleme` | Bak. | `gordu` | Zindan: `B1` (choice)<br>Zindan: `K` (line)<br>Zindan: `Z_gozetleme` (choice) |
| `Z_gozetleme` | Bak. | `gozlem` | Zindan: `B0` (line)<br>Zindan: `B0y` (branch) |
| `Z_gozetleme` | Yine bak. Bu kez kalkanına. | `kalkan_bildi` | Zindan: `B2E` (line)<br>Zindan: `B2` (choice) |
| `Z_sunak` | Sunağa dokun. | `sunak` | Zindan: `B2` (choice)<br>Zindan: `B2` (line)<br>Zindan: `B3` (choice) |
| `Z_sunak` | Sunağa dokun. | `yara` | Zindan: `B3` (line)<br>Zindan: `BP` (branch)<br>Zindan: `K` (line)<br>Zindan: `S` (branch) |
| `Z_sunak` | Dokunma. | `karsi_geldi` | Zindan: `B0x` (branch)<br>Zindan: `E` (ending)<br>scene art: `peek_scene.gd` (drawing) |
| `B0D` | — | `iz_diz` | Zindan: `K` (line) |
| `B0D` | — | `yara` | Zindan: `B3` (line)<br>Zindan: `BP` (branch)<br>Zindan: `K` (line)<br>Zindan: `S` (branch) |
| `B0A` | — | `iz_altin` | Zindan: `K` (line) |
| `B0A` | — | `yara` | Zindan: `B3` (line)<br>Zindan: `BP` (branch)<br>Zindan: `K` (line)<br>Zindan: `S` (branch) |
| `B0H` | — | `iz_duydu` | Zindan: `K` (line) |
| `B0H` | — | `yara` | Zindan: `B3` (line)<br>Zindan: `BP` (branch)<br>Zindan: `K` (line)<br>Zindan: `S` (branch) |
| `B0R` | — | `iz_yuzuk` | Zindan: `K` (line) |
| `B0R` | — | `ust` | Zindan: `S` (branch) |
| `B1L` | — | `yara` | Zindan: `B3` (line)<br>Zindan: `BP` (branch)<br>Zindan: `K` (line)<br>Zindan: `S` (branch) |
| `B1R` | — | `ust` | Zindan: `S` (branch) |
| `B1R` | — | `yara` | Zindan: `B3` (line)<br>Zindan: `BP` (branch)<br>Zindan: `K` (line)<br>Zindan: `S` (branch) |
| `B1G` | — | `iz_sol` | Zindan: `K` (line) |
| `B1G` | — | `ust` | Zindan: `S` (branch) |
| `B2L` | — | `yara` | Zindan: `B3` (line)<br>Zindan: `BP` (branch)<br>Zindan: `K` (line)<br>Zindan: `S` (branch) |
| `B2S` | — | `iz_bos_ates` | Zindan: `K` (line) |
| `B2S` | — | `yara` | Zindan: `B3` (line)<br>Zindan: `BP` (branch)<br>Zindan: `K` (line)<br>Zindan: `S` (branch) |
| `B2B` | — | `iz_balta` | Zindan: `K` (line) |
| `B2B` | — | `ust` | Zindan: `S` (branch) |
| `B2B` | — | `yara` | Zindan: `B3` (line)<br>Zindan: `BP` (branch)<br>Zindan: `K` (line)<br>Zindan: `S` (branch) |
| `B2E` | — | `iz_sag` | Zindan: `K` (line) |
| `B2E` | — | `ust` | Zindan: `S` (branch) |
| `B2M` | — | `iz_harita` | Zindan: `K` (line) |
| `B2M` | — | `ust` | Zindan: `S` (branch) |
| `B_pel` | — | `iz_pelerin` | Zindan: `K` (line) |
| `B_pel` | — | `yara` | Zindan: `B3` (line)<br>Zindan: `BP` (branch)<br>Zindan: `K` (line)<br>Zindan: `S` (branch) |
| `B3` | Işığın önüne geç. | `korudu` | Zindan: `E` (ending) |
| `B3L` | — | `ust` | Zindan: `S` (branch) |
| `B3L` | — | `yara` | Zindan: `B3` (line)<br>Zindan: `BP` (branch)<br>Zindan: `K` (line)<br>Zindan: `S` (branch) |
| `B3K` | — | `yara` | Zindan: `B3` (line)<br>Zindan: `BP` (branch)<br>Zindan: `K` (line)<br>Zindan: `S` (branch) |
| `B3Z` | — | `iz_cat` | Zindan: `K` (line) |
| `B3Z` | — | `ust` | Zindan: `S` (branch) |
| `B3A` | — | `iz_ates` | Zindan: `K` (line) |
| `B3A` | — | `ust` | Zindan: `S` (branch) |
| `B3I` | — | `iz_isik` | Zindan: `K` (line) |
| `B3I` | — | `ust` | Zindan: `S` (branch) |
| `B3H` | — | `ust` | Zindan: `S` (branch) |
| `B3H` | — | `yara` | Zindan: `B3` (line)<br>Zindan: `BP` (branch)<br>Zindan: `K` (line)<br>Zindan: `S` (branch) |
| `B3W` | — | `ust` | Zindan: `S` (branch) |
| `B3T` | — | `ust` | Zindan: `S` (branch) |
| `B3T` | — | `yara` | Zindan: `B3` (line)<br>Zindan: `BP` (branch)<br>Zindan: `K` (line)<br>Zindan: `S` (branch) |
| `B_kal` | — | `iz_kalkan` | Zindan: `K` (line) |
| `B_kal` | — | `yara` | Zindan: `B3` (line)<br>Zindan: `BP` (branch)<br>Zindan: `K` (line)<br>Zindan: `S` (branch) |
| `R_zafer` | — | `zafer` | Son Mektup: `o_end` (line) |
| `R_kil` | — | `kil_payi` | Son Mektup: `o_end` (line) |
| `R_yen` | — | `yenildi` | Son Mektup: `o_end` (line)<br>Zindan: `E` (ending)<br>Zindan: `KX` (branch)<br>Zindan: `K` (line) |
| `RT` | Yeniden dene. | `zirh` | Zindan: `B1L` (line)<br>Zindan: `B1R` (line)<br>Zindan: `B1` (choice)<br>Zindan: `B1` (line)<br>Zindan: `E` (ending)<br>Zindan: `K` (line)<br>Zindan: `M0` (choice)<br>scene art: `peek_scene.gd` (drawing) |
| `RT` | Yeniden dene. | `hafif` | Zindan: `E` (ending)<br>Zindan: `K` (line)<br>scene art: `peek_scene.gd` (drawing) |
| `RT` | Yeniden dene. | `karsi_geldi` | Zindan: `B0x` (branch)<br>Zindan: `E` (ending)<br>scene art: `peek_scene.gd` (drawing) |
| `RT` | Yeniden dene. | `zincir` | scene art: `peek_scene.gd` (drawing) |
| `RT` | Yeniden dene. | `atladi` | scene art: `peek_scene.gd` (drawing) |
| `RT` | Yeniden dene. | `balta` | Zindan: `B2` (choice)<br>Zindan: `B2` (line)<br>Zindan: `E` (ending)<br>Zindan: `M0` (choice)<br>scene art: `peek_scene.gd` (drawing) |
| `RT` | Yeniden dene. | `kilic` | Zindan: `E` (ending) |
| `RT` | Yeniden dene. | `gecit` | scene art: `peek_scene.gd` (drawing) |
| `RT` | Yeniden dene. | `pelerin` | Zindan: `BP` (branch)<br>Zindan: `E` (ending)<br>scene art: `peek_scene.gd` (drawing) |
| `RT` | Yeniden dene. | `isik` | Zindan: `B3` (choice)<br>Zindan: `B3` (line)<br>Zindan: `E` (ending)<br>scene art: `peek_scene.gd` (drawing) |
| `RT` | Yeniden dene. | `isik_gitti` | Zindan: `E` (ending)<br>scene art: `peek_scene.gd` (drawing) |
| `RT` | Yeniden dene. | `sunak` | Zindan: `B2` (choice)<br>Zindan: `B2` (line)<br>Zindan: `B3` (choice) |
| `RT` | Yeniden dene. | `yuzuk` | Zindan: `B0r` (branch)<br>Zindan: `E` (ending)<br>Zindan: `K2_sandik` (choice)<br>Zindan: `K` (line)<br>Zindan: `Z_tuccar` (choice)<br>Zindan: `Z_tuccar` (line)<br>scene art: `peek_scene.gd` (drawing) |
| `RT` | Yeniden dene. | `yuzuk_verdi` | Zindan: `E` (ending)<br>Zindan: `K` (line) |
| `RT` | Yeniden dene. | `yuzuk_yuttu` | Zindan: `E` (ending)<br>Zindan: `K` (line) |
| `RT` | Yeniden dene. | `harita` | Zindan: `B2` (choice)<br>Zindan: `K2_sandik` (line)<br>scene art: `peek_scene.gd` (drawing) |
| `RT` | Yeniden dene. | `kalkan` | Zindan: `BK` (branch)<br>Zindan: `E` (ending)<br>scene art: `peek_scene.gd` (drawing) |
| `RT` | Yeniden dene. | `altin` | Zindan: `B0a` (branch)<br>Zindan: `E` (ending)<br>scene art: `peek_scene.gd` (drawing) |
| `RT` | Yeniden dene. | `isirildi` | Zindan: `E` (ending)<br>Zindan: `K` (line) |
| `RT` | Yeniden dene. | `korudu` | Zindan: `E` (ending) |
| `RT` | Yeniden dene. | `bekledi` | Zindan: `B3` (choice)<br>Zindan: `E` (ending) |
| `RT` | Yeniden dene. | `k1_oda` | Zindan: `K1` (line)<br>scene art: `peek_scene.gd` (drawing) |
| `RT` | Yeniden dene. | `k1_ic` | Zindan: `E` (ending)<br>Zindan: `K` (line) |
| `RT` | Yeniden dene. | `k1_tuccar` | Zindan: `E` (ending)<br>Zindan: `K1` (line)<br>Zindan: `K` (line)<br>scene art: `peek_scene.gd` (drawing) |
| `RT` | Yeniden dene. | `k2_sandik` | Zindan: `K2` (line)<br>Zindan: `K` (line)<br>scene art: `peek_scene.gd` (drawing) |
| `RT` | Yeniden dene. | `k2_delik` | Zindan: `K2` (line)<br>scene art: `peek_scene.gd` (drawing) |
| `RT` | Yeniden dene. | `yenildi` | Son Mektup: `o_end` (line)<br>Zindan: `E` (ending)<br>Zindan: `KX` (branch)<br>Zindan: `K` (line) |
| `RT` | Yeniden dene. | `_seen_Z_pelerin` | — |
| `RT` | Yeniden dene. | `_seen_Z_isik` | — |
| `RT` | Yeniden dene. | `iz_yuzuk` | Zindan: `K` (line) |
| `RT` | Yeniden dene. | `iz_cat` | Zindan: `K` (line) |
| `RT` | Yeniden dene. | `iz_sag` | Zindan: `K` (line) |
| `RT` | Yeniden dene. | `iz_sol` | Zindan: `K` (line) |
| `RT` | Yeniden dene. | `iz_harita` | Zindan: `K` (line) |
| `RT` | Yeniden dene. | `iz_kalkan` | Zindan: `K` (line) |
| `RT` | Yeniden dene. | `iz_isik` | Zindan: `K` (line) |
| `RT` | Yeniden dene. | `iz_balta` | Zindan: `K` (line) |
| `RT` | Yeniden dene. | `iz_pelerin` | Zindan: `K` (line) |
| `RT` | Yeniden dene. | `iz_ates` | Zindan: `K` (line) |
| `RT` | Yeniden dene. | `iz_altin` | Zindan: `K` (line) |
| `RT` | Yeniden dene. | `iz_diz` | Zindan: `K` (line) |
| `RT` | Yeniden dene. | `iz_duydu` | Zindan: `K` (line) |
| `RT` | Yeniden dene. | `iz_bos_ates` | Zindan: `K` (line) |
| `RT` | Yeniden dene. | `yara` | Zindan: `B3` (line)<br>Zindan: `BP` (branch)<br>Zindan: `K` (line)<br>Zindan: `S` (branch) |
| `RT` | Yeniden dene. | `ust` | Zindan: `S` (branch) |
| `RT` | Yeniden dene. | `gozlem` | Zindan: `B0` (line)<br>Zindan: `B0y` (branch) |
| `RT` | Yeniden dene. | `_took_H1` | — |
| `RT` | Yeniden dene. | `_took_H2` | — |
| `RT` | Yeniden dene. | `deneme` | Son Mektup: `o_end` (line)<br>Zindan: `B0` (line)<br>Zindan: `E` (ending)<br>Zindan: `K1_oda` (line)<br>Zindan: `K1` (line)<br>Zindan: `K2_sandik` (line)<br>Zindan: `KX` (branch)<br>Zindan: `M0` (line)<br>Zindan: `MY` (branch)<br>Zindan: `RR` (line)<br>Zindan: `RT` (line)<br>Zindan: `Z0` (line)<br>Zindan: `Z1` (line)<br>Zindan: `Z_buyruk` (line)<br>Zindan: `Z_dinlen` (line)<br>Zindan: `Z_harita` (line)<br>Zindan: `Z_isimler` (line)<br>Zindan: `Z_kapi` (line)<br>Zindan: `Z_pelerin` (line)<br>Zindan: `Z_tuccar` (line)<br>Zindan: `Z_yagmur` (line)<br>Zindan: `Z_yazi` (line)<br>Zindan: `Z_zirh` (line) |
| `R_son` | — | `sarj_bitti` | Son Mektup: `o_end` (line)<br>Zindan: `E` (ending) |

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
| `@father_harsh_that_night` | `200_tl:father_harsh` | Zindan: `B0`<br>Zindan: `B0x`<br>Zindan: `B3`<br>Zindan: `E`<br>Zindan: `G0`<br>Zindan: `K2_eski`<br>Zindan: `M0`<br>Zindan: `R_zafer`<br>Zindan: `Z0`<br>Zindan: `Z1`<br>Zindan: `Z_buyruk`<br>Zindan: `Z_kopru`<br>Zindan: `Z_sunak`<br>Zindan: `Z_tuccar`<br>Zindan: `Z_zirh` |
| `@father_tender_that_night` | `200_tl:father_tender` | Zindan: `B0`<br>Zindan: `B3`<br>Zindan: `G0`<br>Zindan: `R_zafer`<br>Zindan: `Z0`<br>Zindan: `Z1`<br>Zindan: `Z_pelerin` |
| `@father_silent_that_night` | `200_tl:father_harsh`, `200_tl:father_tender`, `200_tl:lived` | Zindan: `B0`<br>Zindan: `B3`<br>Zindan: `E`<br>Zindan: `G0`<br>Zindan: `RT`<br>Zindan: `R_zafer`<br>Zindan: `Z0`<br>Zindan: `Z1`<br>Zindan: `Z_kapi` |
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
- **Son Mektup** `o_end` ← `zindan:deneme`, `zindan:kil_payi`, `zindan:lived`, `zindan:sarj_bitti`, `zindan:yenildi`, `zindan:zafer`
- **Son Mektup** `o_read` ← `200_tl:father_harsh`, `200_tl:father_tender`, `@debt_forgiven`
- **Yanlış Kapı** `s_ch` ← `@she_let_him_ahead`
- **Yanlış Kapı** `y1` ← `200_tl:father_honked`
- **Yanlış Kapı** `y_ch` ← `200_tl:father_harsh`
- **Zindan** `B0` ← `@father_harsh_that_night`, `@father_silent_that_night`, `@father_tender_that_night`
- **Zindan** `B0x` ← `@father_harsh_that_night`
- **Zindan** `B3` ← `@father_harsh_that_night`, `@father_silent_that_night`, `@father_tender_that_night`
- **Zindan** `E` ← `200_tl:chocolate`, `200_tl:father_peeked`, `@father_harsh_that_night`, `@father_silent_that_night`
- **Zindan** `G0` ← `@father_harsh_that_night`, `@father_silent_that_night`, `@father_tender_that_night`
- **Zindan** `G1` ← `200_tl:chocolate`
- **Zindan** `K2_eski` ← `@father_harsh_that_night`
- **Zindan** `M0` ← `@father_harsh_that_night`
- **Zindan** `RT` ← `@father_silent_that_night`
- **Zindan** `R_zafer` ← `@father_harsh_that_night`, `@father_silent_that_night`, `@father_tender_that_night`
- **Zindan** `Z0` ← `@father_harsh_that_night`, `@father_silent_that_night`, `@father_tender_that_night`
- **Zindan** `Z1` ← `@father_harsh_that_night`, `@father_silent_that_night`, `@father_tender_that_night`
- **Zindan** `Z_buyruk` ← `@father_harsh_that_night`
- **Zindan** `Z_isik` ← `200_tl:chocolate`
- **Zindan** `Z_kapi` ← `@father_silent_that_night`
- **Zindan** `Z_kopru` ← `200_tl:c_ran`, `@father_harsh_that_night`
- **Zindan** `Z_pelerin` ← `@father_tender_that_night`
- **Zindan** `Z_sunak` ← `@father_harsh_that_night`
- **Zindan** `Z_tuccar` ← `200_tl:returned_goods`, `@father_harsh_that_night`
- **Zindan** `Z_yagmur` ← `200_tl:stayed_late`
- **Zindan** `Z_zirh` ← `@father_harsh_that_night`

## Doğrulama

- Simüle edilen oyun: 30000 (hayatların bütün sıraları, rastgele kararlar)
- Gösterilen koşullu metin / seçenek: 197 / 197
- Sızıntı (yaşanmamış hayattan gelen olay): 0
- Sorun: 0
