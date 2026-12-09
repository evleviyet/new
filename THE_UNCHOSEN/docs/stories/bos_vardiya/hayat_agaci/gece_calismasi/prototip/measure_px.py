"""Gece: oyuncu deneyimi ölçümleri (GECE GÖREVİ §5), bugünkü dosya ve prototip üzerinde.
Ekran = bir dokunuş (metin, bölüm, kart, ara sahnenin her vuruşu). Kelime = görünen metin + kart etiketleri.
Süre yalnızca TAHMİN: kelime / okuma hızı + ekran başına dokunuş payı."""
import os, sys, json, random, statistics as st, hashlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import v2
from v2 import L, STORIES, Run, TREE

HERE = os.path.dirname(os.path.abspath(__file__))
def _t(ctx, e):
    r = L.resolve(ctx, e); return r[0] if r else ''

def screen_words(r, n):
    t = n.get('type')
    if t == 'interlude':
        beats = [x for x in (_t(r.ctx, b) for b in n.get('beats', [])) if x]
        return [(len(b.split()), b) for b in beats]
    if t == 'ending':
        return [(sum(len(_t(r.ctx, l).split()) for l in n.get('lines', [])), 'END')]
    txt = _t(r.ctx, {'text': n.get('text', ''), 'variants': n.get('variants', [])})
    if t == 'chapter': txt = (n.get('title', '') + ' ' + txt)
    w = len(txt.split())
    if t == 'card':
        w += len(str(L.option(r.ctx, n, 'left').get('label', '')).split()) + len(str(L.option(r.ctx, n, 'right').get('label', '')).split())
    return [(w, txt)]

def play(sid, chooser, inherited=None, start=None, stop=None, hub_order=None):
    S = STORIES[sid]; r = Run(S, inherited); r.enter(start or S.d['start'])
    seq = []   # (node, words, key)
    while True:
        n = r.cur()
        for w, txt in screen_words(r, n):
            seq.append((r.node, w, hashlib.sha1((r.node + txt).encode()).hexdigest()[:8]))
        if stop and stop(r): break
        t = n.get('type')
        if t == 'ending': break
        if t == 'hub':
            opts = L.hub_options(r.ctx, n)
            if opts: r.choose(f'hub:{hub_order.pop(0)}'); continue
            r.enter(n['next']); continue
        if t == 'card': r.choose(chooser(r))
        else: r.enter(n['next'])
    return r, seq

def minutes(seq, wpm, tap):
    return (sum(w for _, w, _ in seq) / wpm + len(seq) * tap / 60)

def est(seq):
    return f'{minutes(seq, 220, 1.5):.1f}–{minutes(seq, 150, 3.0):.1f} dk'

OUT = {}
rng = random.Random(3)
def rnd(r): return rng.choice(['left', 'right'])

# 1. Gövde ve yaşanış uzunluğu (prototip) — bütün yollar örneklemi
def kol_choices(kol):
    base = {'A': {'CAT2': 'left', 'K3': 'left'}, 'B': {'CAT2': 'left', 'K3': 'right', 'CAT3': 'left'},
            'C': {'CAT2': 'right', 'K3': 'left', 'CAT3': 'right'}}[kol]
    return lambda r: base.get(r.node) or rng.choice(['left', 'right'])

rows = {}
for kol in 'ABC':
    trunk, total, words, to_first_door = [], [], [], []
    for i in range(400):
        r, seq = play('bos_vardiya', kol_choices(kol))
        tr = [x for x in seq if x[0][0] in 'PK' or x[0] == 'CAT2']
        trunk.append(len(tr)); total.append(len(seq)); words.append(sum(w for _, w, _ in seq))
        # ilk oyun-içi kapı anı: B'de B13'ün kararından sonra (B14), A'da A20 (kapalı an), C'de C10a (c_showed ise)
        mark = {'A': 'A20', 'B': 'B14', 'C': 'C10a'}[kol]
        idx = next((j for j, x in enumerate(seq) if x[0] == mark), None)
        if kol == 'B': idx = next((j + 1 for j, x in enumerate(seq) if x[0] == 'B13'), None)   # B13'ün kararından sonra
        if idx is not None: to_first_door.append((idx, sum(w for _, w, _ in seq[:idx]), seq[:idx]))
    pick = sorted(to_first_door)[len(to_first_door) // 2] if to_first_door else None
    rows[kol] = {'gövde ekran': (min(trunk), max(trunk)), 'yaşanış ekran': (min(total), max(total)),
                 'yaşanış kelime': (min(words), max(words)),
                 'ilk kapı anına ekran (ortanca)': pick[0] if pick else None,
                 'ilk kapı anına kelime (ortanca)': pick[1] if pick else None,
                 'ilk kapı anına süre [TAHMİN]': est(pick[2]) if pick else None,
                 'ilk kapı anına ulaşan oyun': f'{len(to_first_door)}/400'}
OUT['prototip_kol'] = rows

# 2. Bugünkü dosya: tek oyun (gövde + üç kol + final)
tot = []
for i in range(200):
    order = [0, 1, 2]; rng.shuffle(order)
    r, seq = play('bos_vardiya@v1', rnd, hub_order=order)
    tot.append((len(seq), sum(w for _, w, _ in seq), seq))
tot.sort(key=lambda x: x[0])
OUT['bugun_tek_oyun'] = {'ekran': (tot[0][0], tot[-1][0]), 'kelime': (min(x[1] for x in tot), max(x[1] for x in tot)),
                         'süre ortanca [TAHMİN]': est(tot[len(tot) // 2][2])}
# bugünkü dosyada ilk B kapı anına (Kavşak'ta önce EKRAN seçilirse)
r, seq = play('bos_vardiya@v1', rnd, hub_order=[1, 0, 2], stop=lambda r: r.node == 'B14')
OUT['bugun_ilk_kapi_B_once'] = {'ekran': len(seq), 'kelime': sum(w for _, w, _ in seq), 'süre [TAHMİN]': est(seq)}

# 3. Gövdenin tekrarı: üç kolu ayrı yaşanış olarak oynayan oyuncu
seen = set(); rep = {}
for n_, kol in enumerate('BAC'):
    r, seq = play('bos_vardiya', kol_choices(kol))
    old = [x for x in seq if x[2] in seen]
    rep[f'{n_ + 1}. yaşanış ({kol})'] = {'ekran': len(seq), 'daha önce görülmüş ekran': len(old),
                                         'oran': f'{100 * len(old) / len(seq):.0f}%',
                                         'görülmüş kısmın süresi [TAHMİN]': est(old)}
    seen |= {x[2] for x in seq}
OUT['baştan_yaşa_tekrar'] = rep

# 4. Buradan yeniden yaşa: ilk ekranından başlayınca atlanan ekran
def fork_skip(fork_node, kol):
    r, seq = play('bos_vardiya', kol_choices(kol))
    idx = next(j for j, x in enumerate(seq) if x[0] == fork_node)
    # 18. belge §5: oyuncu log[:at] sonrası zincirin İLK düğümünde başlar
    log = r.log; at = next(i for i, (n, s) in enumerate(log) if n == fork_node)
    q, _ = v2.replay('bos_vardiya', [tuple(x) for x in log[:at]], settle=False)
    first = q.node; j0 = next(j for j, x in enumerate(seq) if x[0] == first)
    return {'başlangıç ekranı': first, 'atlanan ekran': j0, 'karara kadar yeniden okunan ekran': idx - j0}
OUT['buradan_yeniden'] = {f'{n} ({k})': fork_skip(n, k) for n, k in (('CAT2', 'A'), ('K3', 'A'), ('CAT3', 'B'), ('A2', 'A'), ('B13', 'B'))}

json.dump(OUT, open(f'{HERE}/results/px.json', 'w'), ensure_ascii=False, indent=1)
print(json.dumps(OUT, ensure_ascii=False, indent=1))
