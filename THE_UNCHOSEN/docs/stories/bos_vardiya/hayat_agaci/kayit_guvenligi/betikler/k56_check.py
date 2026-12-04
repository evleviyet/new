"""K-56 (B) doğrulaması, prototip üzerinde (geçici klasör; proje dosyalarına dokunmaz).
Kural: B anısının günlüğünde B14c 'synth' ise F4'teki iki Liste satırı da gösterilmez.
Uygulama biçimi [ÖNERİ]: final bileşiminde türetilen 'b_list_seen' bayrağı; F4'ün iki Liste satırı bunu da ister."""
import os, sys, json, random
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'gece', 'proto'))
import v2
from v2 import L, STORIES, Run, replay, TREE, convert_bv_log
S = STORIES['bos_vardiya']; OLD = STORIES['bos_vardiya@v1']
for e in S.N['F4']['text']:
    if isinstance(e, dict) and str(e.get('text', '')).startswith('Bankaya adını'):
        e['if'] = dict(e['if'], b_list_seen=True)
def _t(ctx, e):
    r = L.resolve(ctx, e); return r[0] if r else ''
def texts(story, flags, start):
    r = Run(story, flags); r.enter(start); out = []
    while True:
        n = r.cur(); t = n.get('type')
        if t == 'interlude': txt = [_t(r.ctx, b) for b in n.get('beats', [])]
        elif t == 'ending': txt = [_t(r.ctx, l) for l in n.get('lines', [])]
        else: txt = _t(r.ctx, {'text': n.get('text', ''), 'variants': n.get('variants', [])}).split('\n')
        out += [x for x in txt if x]
        if t == 'ending' or not n.get('next'): break
        r.enter(n['next'])
    return out
def compose(mem, synth_b):
    out = {}
    for kol in 'ABC': out.update(v2.kol_flags(kol, mem[kol]))
    out['b_list_seen'] = 'B14c' not in synth_b
    return out
rng = random.Random(42); same = 0; games = 300; liste_in_migrated = 0
for g in range(games):
    r = Run(OLD); r.enter(OLD.d['start']); order = [0, 1, 2]; rng.shuffle(order)
    while True:
        t = r.settle()
        if t == 'ending': break
        if t == 'hub': r.choose(f'hub:{order.pop(0)}'); continue
        r.choose(rng.choice(['left', 'right']))
    old_final = texts(OLD, dict(r.flags), 'F0')
    trunk = []; segs = {}; cur = None
    for n, s in r.log:
        if s.startswith('hub:'): cur = 'ABC'[int(s[4:])]; segs[cur] = []; continue
        (segs[cur] if cur else trunk).append([n, s])
    mem = {}; synth_b = []
    for kol, seg in segs.items():
        newlog, k2, synth = convert_bv_log(trunk + [['K5~hub', 'hub:' + str('ABC'.index(kol))]] + seg)
        q, err = replay('bos_vardiya', [tuple(x) for x in newlog]); assert not err and q.node == 'END_' + kol
        mem[kol] = q.own()
        if kol == 'B': synth_b = synth
    assert 'B14c' in synth_b, synth_b
    new_final = texts(S, compose(mem, synth_b), TREE['finale']['start'])
    if new_final == old_final: same += 1
    if any('Bankaya adını' in x for x in new_final): liste_in_migrated += 1
# yeni oynanan B yaşanışları: bütün B yolları, Liste satırı korunur
paths = [p for p in v2.enumerate_paths('bos_vardiya') if p[2] == 'END_B']
ok_new = 0; kendisi = 0
A = [p for p in v2.enumerate_paths('bos_vardiya') if p[2] == 'END_A'][0]; C = [p for p in v2.enumerate_paths('bos_vardiya') if p[2] == 'END_C'][0]
qa, _ = replay('bos_vardiya', A[0]); qc, _ = replay('bos_vardiya', C[0])
for log, own, end in paths:
    qb, _ = replay('bos_vardiya', log)
    fin = texts(S, compose({'A': qa.own(), 'B': qb.own(), 'C': qc.own()}, []), TREE['finale']['start'])
    want = 'Bankaya adını kendisi söyledi.' if qb.own().get('d_b_owned') else 'Bankaya adını bir liste söyledi.'
    if want in fin and sum('Bankaya adını' in x for x in fin) == 1: ok_new += 1
    kendisi += bool(qb.own().get('d_b_owned'))
res = {'göçle_gelen_oyun': games, 'final_bugünküyle_aynı': same, 'göçte_liste_satırı_görünen': liste_in_migrated,
       'yeni_B_yolu': len(paths), 'yeni_B_doğru_liste_satırı': ok_new, 'bunların_kendisi_söyledi': kendisi}
print(json.dumps(res, ensure_ascii=False, indent=1))
json.dump(res, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'k56.json'), 'w'), ensure_ascii=False, indent=1)
