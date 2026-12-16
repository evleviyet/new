"""Gece: yaşam ağacı mimarisinin prototip üzerinde doğrulanması (GECE GÖREVİ §4).
Prototip hikâye: proto/data/bos_vardiya.json (Faz 1b yapısı, geçici kopya). Proje dosyaları salt okunur."""
import os, sys, json, random, collections, copy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import v2
def _t(ctx, e):
    r = v2.L.resolve(ctx, e)
    return r[0] if r else ''
from v2 import L, FACTS, STORIES, Run, replay, TREE, kol_of, life_of, convert_bv_log

HERE = os.path.dirname(os.path.abspath(__file__))
R = []
def check(name, ok, info=''):
    R.append({'kontrol': name, 'ok': bool(ok), 'bilgi': str(info)[:400]})

S = STORIES['bos_vardiya']; N = S.N
OLD = STORIES['bos_vardiya@v1']
KOLPRE = {'A': ('a_', 'd_a_'), 'B': ('b_', 'd_b_'), 'C': ('c_', 'd_c_')}
TRUNKPRE = ('p_', 'k_')

# ---- 1. bütün yollar
paths = v2.enumerate_paths('bos_vardiya')
ends = collections.Counter(e for _, _, e in paths)
check('Bütün yollar sayıldı ve her biri bir kol sonunda biter', set(ends) == {'END_A', 'END_B', 'END_C'}, dict(ends))
hub_nodes = [k for k, n in N.items() if n.get('type') == 'hub']
check('Prototipte Kavşak (hub) düğümü yok', not hub_nodes, hub_nodes)

# her yolun ulaştığı düğümler
def reached_of(log):
    q, err = replay('bos_vardiya', log); assert not err
    return q
per_kol_nodes = collections.defaultdict(set); trunk_nodes = None
bad_mix = []; bad_kol = []; bad_life = []; bad_flags = []; lives = collections.Counter()
for log, own, end in paths:
    q = reached_of(log); kol = end[-1]
    rs = set(q.reached)
    t = {n for n in rs if n[0] in 'PK' or n == 'CAT2'}
    trunk_nodes = t if trunk_nodes is None else trunk_nodes | t
    body = rs - t
    kols_touched = {n[0] for n in body if n[0] in 'ABC' and n not in ('B1', 'CAT3')}
    if kols_touched != {kol}: bad_mix.append((log[:4], kols_touched))
    per_kol_nodes[kol] |= body
    if kol_of(log) != kol: bad_kol.append((log[:5], kol_of(log), kol))
    lf = life_of(log); lives[lf] += 1
    if lf is None or TREE['lives'][lf]['kol'] != kol: bad_life.append((log[:5], lf))
    for k, v in q.own().items():
        if v and not (k.startswith(TRUNKPRE) or k.startswith(KOLPRE[kol]) or k == f'{kol.lower()}_done'):
            bad_flags.append((kol, k))
check('Yaşanış = gövde + kök kararlar + tek kol (hiçbir yol iki kola girmez)', not bad_mix, bad_mix[:3])
check('T-2: kök kararlar (CAT2, K3, CAT3) kolu her yolda doğru belirler', not bad_kol, bad_kol[:3])
check('T-3: her yol tam olarak bir hayata düşer', not bad_life, dict(lives))
check('Kolun bayrakları yalnızca gövde + kendi kolunun önekleri', not bad_flags, bad_flags[:5])
check("B1 ve CAT3 yalnızca B ve C'de; A'da yok", 'B1' not in per_kol_nodes['A'] and 'CAT3' not in per_kol_nodes['A']
      and 'B1' in per_kol_nodes['B'] and 'B1' in per_kol_nodes['C'])
check('Gövde düğümleri (P*, K*, CAT2)', True, f'{len(trunk_nodes)} düğüm')
yol = {k: sum(1 for _, _, e in paths if e == 'END_' + k) for k in 'ABC'}
check('Yol sayıları', True, f'toplam {len(paths)}; A {yol["A"]}, B {yol["B"]}, C {yol["C"]}; hayat {dict(lives)}')

# ---- 2. statik okumalar (T-5, T-6, T-8)
def cond_keys(x, out):
    if isinstance(x, dict):
        for k, v in x.items():
            if k == 'if' and isinstance(v, dict):
                for kk in v:
                    if kk in ('any', 'all', 'not'): cond_keys(v[kk], out)
                    else: out.add(kk)
            else: cond_keys(v, out)
    elif isinstance(x, list):
        for e in x: cond_keys(e, out)
    return out
cross = []
for k, n in N.items():
    if k[0] in 'ABC' and k not in ('B1', 'CAT3') and not k.startswith('END'):
        kol = k[0]
        for key in cond_keys(n, set()):
            for other, pre in KOLPRE.items():
                if other != kol and key.startswith(pre): cross.append((k, key))
check('T-6: kollar birbirinin bayrağını okumaz', not cross, cross[:5])
fread = set()
for k, n in N.items():
    if k.startswith('F'): cond_keys(n, fread)
allowed = tuple(p for v in TREE['finale']['compose'].values() for p in v)
check('T-5: final yalnızca kol önekli bayrakları okur', all(x.startswith(allowed) for x in fread), sorted(fread))
tw = set()
for k, n in N.items():
    if k[0] in 'PK' or k == 'CAT2':
        for kk in (n.get('set') or {}): tw.add(kk)
        for side in ('left', 'right'):
            for kk in ((n.get(side) or {}).get('set') or {}): tw.add(kk)
check('T-8: gövde yalnızca gövde bayraklarını yazar', all(x.startswith(TRUNKPRE) for x in tw), sorted(tw))
check('T-9: B13 ve C13 hayat düzeyinde değil', TREE['forks']['B13']['tier'] == 'point' and TREE['forks']['C13']['tier'] == 'point')

# ---- 3. final: bugünkü tek oyunla karşılaştırma ve anı değişimi
def finale_texts(flags):
    r = Run(S, flags); r.enter(TREE['finale']['start']); out = []
    while True:
        n = r.cur(); t = n.get('type')
        if t == 'interlude': txt = [_t(r.ctx, b) for b in n.get('beats', [])]
        elif t == 'ending': txt = [_t(r.ctx, l) for l in n.get('lines', [])]
        else: txt = _t(r.ctx, {'text': n.get('text', ''), 'variants': n.get('variants', [])}).split('\n')
        out.append((r.node, [x for x in txt if x]))
        if t == 'ending' or not n.get('next'): break
        r.enter(n['next'])
    return out

def old_full_game(rng):
    """Bugünkü dosyada tek oyun: gövde, Kavşak'tan A, B, C, final. Kol günlükleri ve final metni."""
    r = Run(OLD); r.enter(OLD.d['start']); logs = []
    order = [0, 1, 2]; rng.shuffle(order)
    while True:
        t = r.settle()
        if t == 'ending': break
        if t == 'hub':
            opts = L.hub_options(r.ctx, r.cur()); want = order[0]
            order.pop(0)
            r.choose(f'hub:{want}'); continue
        r.choose(rng.choice(['left', 'right']))
    # finale metni (eski motorda, F düğümlerinde)
    fr = Run(OLD, dict(r.flags)); fr.enter('F0'); fold = []
    while True:
        n = fr.cur(); t = n.get('type')
        if t == 'interlude': txt = [_t(fr.ctx, b) for b in n.get('beats', [])]
        elif t == 'ending': txt = [_t(fr.ctx, l) for l in n.get('lines', [])]
        else: txt = _t(fr.ctx, {'text': n.get('text', ''), 'variants': n.get('variants', [])}).split('\n')
        fold.append((fr.node, [x for x in txt if x]))
        if t == 'ending' or not n.get('next'): break
        fr.enter(n['next'])
    return r.log, r.own(), fold

rng = random.Random(42); diffs = 0; only_liste = 0; games = 300; merge_conflicts = 0
for g in range(games):
    log, oldflags, fold = old_full_game(rng)
    # günlüğü kollara böl (göçteki gibi), K-52 çevirisi, prototipte yeniden oyna
    trunk = []; segs = {}; cur = None
    for n, s in log:
        if s.startswith('hub:'): cur = 'ABC'[int(s[4:])]; segs[cur] = []; continue
        (segs[cur] if cur else trunk).append([n, s])
    mem = {}
    for kol, seg in segs.items():
        newlog, k2, synth = convert_bv_log(trunk + [['K5~hub', 'hub:' + str('ABC'.index(kol))]] + seg)
        q, err = replay('bos_vardiya', [tuple(x) for x in newlog]); assert not err, err
        assert q.node == 'END_' + kol, (q.node, kol)
        mem[kol] = q.own()
    comp = {}
    for kol in 'ABC':
        for k, v in v2.kol_flags(kol, mem[kol]).items():
            if k in comp: merge_conflicts += 1
            comp[k] = v
    fnew = finale_texts(comp)
    a = [l for _, ls in fold for l in ls]; b = [l for _, ls in fnew for l in ls]
    if a != b:
        diffs += 1
        extra = [l for l in b if l not in a]; missing = [l for l in a if l not in b]
        if not missing and all('Bankaya adını' in x for x in extra): only_liste += 1
        elif diffs - only_liste <= 2: print('FARK', missing, extra)
check('Final: üç anının bayrakları çakışmasız birleşir', merge_conflicts == 0, merge_conflicts)
check('Final: bugünkü tek oyunun finaliyle aynı (yalnızca onaylı F4 Liste satırı eklenir)', diffs == only_liste,
      f'{games} oyun; fark {diffs}, bunların {only_liste} tanesi yalnızca F4 "Bankaya adını…" satırı')

# anı değişimi: yalnızca o kolun satırları değişir
def pick(kol, rng):
    cands = [log for log, own, e in paths if e == 'END_' + kol]
    log = rng.choice(cands); q, _ = replay('bos_vardiya', log); return q.own()
leak = 0; changed = 0
for i in range(300):
    A1, A2, B, C = pick('A', rng), pick('A', rng), pick('B', rng), pick('C', rng)
    def comp(a):
        out = {}
        for kol, f in (('A', a), ('B', B), ('C', C)): out.update(v2.kol_flags(kol, f))
        return out
    t1, t2 = finale_texts(comp(A1)), finale_texts(comp(A2))
    for (n1, l1), (n2, l2) in zip(t1, t2):
        if l1 != l2:
            changed += 1
            entries = N[n1].get('text', []) if isinstance(N[n1].get('text'), list) else [N[n1]]
            keys = cond_keys({'x': entries, 'v': N[n1].get('variants', [])}, set())
            if keys and not any(k.startswith(KOLPRE['A']) for k in keys): leak += 1
check("Anı değişimi: A anısını değiştirmek yalnızca A'ya bağlı final satırlarını değiştirir", leak == 0,
      f'300 deneme; değişen ekran {changed}, A dışı nedenle değişen {leak}')

# ---- 4. Godot çapraz denetimi: Godot'nun oynadığı 400 prototip oyununu Python yeniden oynatır
gp = f'{HERE}/../probe/out/proto_flat.json'
if os.path.exists(gp):
    runs = json.load(open(gp))['runs']; bad = 0
    for x in runs:
        q, err = replay('bos_vardiya', [tuple(l) for l in x['log']])
        if err or q.node != x['end'] or {k for k, v in q.own().items() if v} != {k for k, v in x['flags'].items() if v}: bad += 1
    check('Godot motoru ile Python aynası prototipte aynı sonucu verir', bad == 0, f'{len(runs) - bad}/{len(runs)}')

json.dump(R, open(f'{HERE}/results/tree.json', 'w'), ensure_ascii=False, indent=1)
for r in R: print(('  ok ' if r['ok'] else 'FAIL ') + r['kontrol'] + ' · ' + r['bilgi'][:200])
print(len(R), 'kontrol,', sum(not r['ok'] for r in R), 'başarısız')
