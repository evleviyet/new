# Test sonuçları — 0.4.0

Bu sayfa 0.4 için koşulan bütün denetimlerin çıktısıdır. Yeniden üretmek için:

```bash
for f in data/stories/*.json; do python3 tools/validate_story.py $f; done
python3 tools/narrative_check.py --games 30000      # CAUSAL_MAP.md'yi de yeniden yazar
godot --headless --path . --script res://tools/test_logic.gd
```

## Ne denetleniyor

| Soru | Nasıl |
| --- | --- |
| Her kararın tanımlanmış bir sonucu var mı? | `narrative_check`: her seçenek ya başka bir yere gider ya da okunan bir bayrak yazar; yazılıp hiç okunmayan bayrak hata sayılır. |
| Önceki seçimler doğru hikâyelerde görünüyor mu? | `test_logic`: borç silinmesi, havlu seçeneği, koşu ve sıçrama, 22 yıl sonraki makbuz için hedefli testler. |
| Yaşanmamış hayatların olayları oyuncunun geçmişine sızıyor mu? | `narrative_check`: her gösterilen koşulda başka bir hayatın bayrağı yalnızca o hayat yaşandıysa doğru olabilir. `test_logic`: hayat yaşanmadan hiçbir dünya gerçeği doğru değil. |
| Ulaşılamayan düğüm ya da metin var mı? | `validate_story`: her düğüm; `narrative_check`: hayatların bütün sıralarıyla 30.000 simülasyonda her koşullu metin, anı, final satırı ve açılan seçenek en az bir kez. |
| Çelişen koşullar var mı? | Okunan ama hiç yazılmayan bayraklar, tanımsız ve kullanılmayan dünya gerçekleri hata sayılır. Başka varyantlar tarafından tamamen gölgelenen varyantlar "hiç gösterilmedi" olarak yakalanır (0.4'te 3 tane bulundu ve temizlendi; biri 0.2'den kalmaydı). |
| Kronoloji çelişkisi var mı? | Elle: `NARRATIVE_MAP.md` §1 ve §3. İki çelişki düzeltildi. |
| Finaller ve Son Tren bozuldu mu? | `test_logic`: her hayatın üç satırlı finali ve kapanışı; üç hayat yaşanınca final koşulu; 0.3 ve 0.2 kayıtlarının açılması. |

## Çıktılar

```text
## validate_story.py
### 200_tl.json
nodes: 49  playthroughs: 944  distinct endings: 31
decisions per run: 6-13   screens per run: 18-31
### son_mektup.json
nodes: 36  playthroughs: 700  distinct endings: 27
decisions per run: 7-12   screens per run: 18-26
### yanlis_kapi.json
nodes: 32  playthroughs: 80  distinct endings: 18
decisions per run: 6-7   screens per run: 18-21

## narrative_check.py
games: 30000  conditional texts/options shown: 142/142  leaks: 0
flags written: 47  world facts: 11  cross-life reads: 28
map: docs/narrative/CAUSAL_MAP.md

## test_logic.gd
200_tl: 26 endings, 964 echo screens, 257 interludes lived
200_tl (after 200 TL): 29 endings, 907 echo screens, 245 interludes lived
son_mektup: 25 endings, 461 echo screens, 150 interludes lived
son_mektup (after 200 TL): 27 endings, 1321 echo screens, 150 interludes lived
yanlis_kapi: 18 endings, 684 echo screens, 74 interludes lived
yanlis_kapi (after 200 TL): 18 endings, 821 echo screens, 73 interludes lived
50049 checks, 0 failures
```
