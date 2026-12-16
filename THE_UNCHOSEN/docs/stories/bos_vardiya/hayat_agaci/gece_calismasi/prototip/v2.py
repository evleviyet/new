"""Gece prototipi: kayıt sürüm 2 + yaşam ağacı + v1 göçü (18. belge şeması).
Yalnızca geçici klasöre yazar. Proje dosyaları salt okunur.
Godot'daki karşılığı Faz 2'de yazılacak; bu dosya kuralları sınamak içindir."""
import json, os, sys, hashlib, copy, itertools, time, shutil
ROOT = '/home/user/new/THE_UNCHOSEN'
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
import story_logic as L  # noqa: E402
FACTS = L.load_world()
LIVES04 = ['200_tl', 'son_mektup', 'yanlis_kapi']
FILES = {s: f'{ROOT}/data/stories/{s}.json' for s in LIVES04}
FILES['bos_vardiya'] = f'{HERE}/data/bos_vardiya.json'          # prototip (Faz 1b yapısı)
FILES['bos_vardiya@v1'] = f'{ROOT}/data/stories/bos_vardiya.json'  # bugünkü (Kavşaklı)
TREE = json.load(open(f'{HERE}/data/bos_vardiya.tree.json', encoding='utf-8'))


class Story:
    def __init__(self, sid):
        raw = open(FILES[sid], 'rb').read()
        d = json.loads(raw)
        self.sid = sid.split('@')[0]; self.d = d; self.N = d['nodes']
        self.content = self.sid + '@' + hashlib.sha1(raw).hexdigest()[:8]
        self.echo_positive = d.get('echo') == 'positive'


STORIES = {s: Story(s) for s in FILES}


class Run:
    """Motorun Python aynası: yalnızca karar günlüğü tutar; ekranlar otomatik zincirdir."""
    def __init__(self, story, inherited=None):
        self.S = story; self.N = story.N
        self.flags = dict(inherited or {})
        self.ctx = L.Ctx(story.sid, self.flags, FACTS)
        self.reached = []; self.node = None; self.log = []; self.screens = 0

    def enter(self, nid):
        for _ in range(64):
            n = self.N[nid]
            for k, v in (n.get('set') or {}).items(): self.flags[k] = v
            if n.get('type') == 'branch':
                nxt = n.get('next', '')
                for c in n.get('cases', []):
                    if self.ctx.matches(c.get('if')): nxt = c['next']; break
                nid = nxt; continue
            self.node = nid; self.reached.append(nid); self.screens += 1; return
        raise RuntimeError('loop')

    def cur(self): return self.N[self.node]

    def is_hub(self):
        n = self.cur(); return n.get('type') == 'hub' and bool(L.hub_options(self.ctx, n))

    def settle(self):
        while True:
            t = self.cur().get('type')
            if t in ('card', 'ending') or self.is_hub(): return t if t != 'hub' else 'hub'
            self.enter(self.cur()['next'])

    def choose(self, side):
        if side.startswith('hub:'):
            o = self.cur()['options'][int(side[4:])]
        else:
            o = L.option(self.ctx, self.cur(), side)
        self.log.append([self.node, side])
        for k, v in (o.get('set') or {}).items(): self.flags[k] = v
        self.enter(o['next'])

    def own(self):
        return {k: v for k, v in self.flags.items() if ':' not in k}


def replay(sid, log, inherited=None, settle=True):
    r = Run(STORIES[sid], inherited); r.enter(r.S.d['start'])
    for nid, side in log:
        r.settle()
        if r.node != nid: return None, f'günlük {nid} bekliyor, motor {r.node}'
        r.choose(side)
    if settle: r.settle()
    return r, None


def chain(r):
    """Son karardan sonra, bir sonraki karara kadar geçilen düğümler (D-8)."""
    q = copy.copy(r); q.flags = dict(r.flags); q.ctx = L.Ctx(q.S.sid, q.flags, FACTS); q.reached = list(r.reached)
    out = [q.node]
    while q.cur().get('type') not in ('card', 'ending') and not q.is_hub():
        q.enter(q.cur()['next']); out.append(q.node)
    return out


# ---------------------------------------------------------------- ağaç
def kol_of(log):
    d = {n: s for n, s in log}
    for kol, k in TREE['kols'].items():
        for via in k['via_any']:
            if all(d.get(n) == s for n, s in via.items()): return kol
    return None


def life_of(log):
    kol = kol_of(log)
    if kol is None: return None
    d = {n: s for n, s in log}
    for life, x in TREE['lives'].items():
        if x['kol'] != kol: continue
        if 'via' not in x: return life
        if all(d.get(n) == s for n, s in x['via'].items()): return life
    return None


def kol_flags(kol, flags):
    pre = tuple(TREE['finale']['compose'][kol])
    return {k: v for k, v in flags.items() if k.startswith(pre)}


def inner_context(save, run):
    """K-49: iç hikâye yalnızca AYNI Mert yaşanışında oynanmış 0.4 hikâyelerini okur."""
    lived = {}
    for door, rid in run.get('inner', {}).items():
        r = find(save, door, rid)
        if r and r['status'] == 'completed': lived[door] = {k: v for k, v in r['cache']['flags'].items() if v}
    return L.inherited(lived)


# ---------------------------------------------------------------- kayıt
def new_save():
    return {'version': 2, 'written': 0,
            'profile': {'doors': {}, 'revealed': ['bos_vardiya'], 'seen': {}, 'finale_seen': False,
                        'pending_epilogue': False, 'last_finale': None, 'finale_pending': False},
            'archive': {}, 'sessions': []}


def find(save, sid, rid):
    for r in save['archive'].get(sid, {}).get('runs', []):
        if r['id'] == rid: return r
    return None


def new_run(save, sid, parent=None, fork=None, origin='play', log=None, now=None):
    a = save['archive'].setdefault(sid, {'next_id': 1, 'runs': [], 'memories': {}, 'pinned': {}})
    run = {'id': a['next_id'], 'story': sid, 'origin': origin, 'parent': parent, 'fork': fork,
           'log': log or [], 'log_complete': True, 'status': 'in_progress', 'end': None, 'kol': None, 'life': None,
           'content': STORIES[sid].content, 'created': now, 'completed': None, 'seq': None, 'inner': {},
           'cache': {'flags': {}, 'reached': []}}
    a['next_id'] += 1; a['runs'].append(run)
    return run


def complete(save, run, r, now=None):
    """Kolun sonu (V-39) ve 3.2 kuralı (aynı günlük ikinci kez kayıt açmaz)."""
    sid = run['story']; a = save['archive'][sid]
    run['cache'] = {'flags': r.own(), 'reached': list(dict.fromkeys(r.reached))}
    if sid == 'bos_vardiya':
        run['kol'] = kol_of(run['log']); run['life'] = life_of(run['log'])
    same = [x for x in a['runs'] if x is not run and x['status'] == 'completed' and x['log'] == run['log']]
    key = run['kol'] or '_'
    if same:
        a['runs'].remove(run)          # yeni kayıt açılmaz; var olan anı olur
        if not a['pinned'].get(key): a['memories'][key] = same[0]['id']
        return same[0]
    run['status'] = 'completed'; run['end'] = r.node if sid != 'bos_vardiya' else last_kol_node(r)
    run['completed'] = now; run['seq'] = 1 + max([x['seq'] or 0 for x in a['runs']] + [0])
    if not a['pinned'].get(key): a['memories'][key] = run['id']
    return run


def last_kol_node(r):
    nodes = [n for n in r.reached if not n.startswith('END_') and not n.startswith('F')]
    return nodes[-1]


def finale_ready(save):
    m = save['archive'].get('bos_vardiya', {}).get('memories', {})
    return all(k in m for k in TREE['finale']['requires'])


def finale_flags(save):
    """0.2 §14.3 / 18. belge §4.6: her anıdan yalnızca kendi kolunun önekleri."""
    a = save['archive']['bos_vardiya']; out = {}
    for kol in TREE['finale']['requires']:
        run = find(save, 'bos_vardiya', a['memories'][kol])
        for k, v in kol_flags(kol, run['cache']['flags']).items():
            assert k not in out, ('çakışma', k); out[k] = v
    return out


# ---------------------------------------------------------------- doğrulama (18. belge §7.1)
REQ_ROOT = {'version': int, 'written': int, 'profile': dict, 'archive': dict, 'sessions': list}
REQ_RUN = {'id': int, 'story': str, 'origin': str, 'log': list, 'log_complete': bool, 'status': str,
           'content': str, 'inner': dict, 'cache': dict}


def validate(save, prev=None, deep=True):
    try:
        return _validate(save, prev, deep)
    except Exception as e:      # doğrulama asla çökmemeli: yapı bozuksa kayıt geçersizdir
        return [f'D-1 yapı bozuk ({type(e).__name__}: {e})']


def _validate(save, prev=None, deep=True):
    E = []
    if not isinstance(save, dict): return ['D-1 kök nesne değil']
    for k, t in REQ_ROOT.items():
        if not isinstance(save.get(k), t): E.append(f'D-1 {k}')
    if E: return E
    if save['version'] != 2: E.append('D-1 sürüm')
    for sid, a in save['archive'].items():
        ids = [r.get('id') for r in a.get('runs', [])]
        if len(ids) != len(set(ids)) or any(not isinstance(i, int) or i >= a.get('next_id', 0) for i in ids): E.append(f'D-2 {sid}')
        for r in a['runs']:
            for k, t in REQ_RUN.items():
                if not isinstance(r.get(k), t): E.append(f'D-1 {sid}#{r.get("id")} {k}')
            if r.get('status') not in ('in_progress', 'completed', 'legacy'): E.append(f'D-1 status {sid}#{r.get("id")}')
        for kol, rid in a.get('memories', {}).items():
            r = find(save, sid, rid)
            if not r or r['status'] not in ('completed', 'legacy') or (sid == 'bos_vardiya' and r['kol'] != kol): E.append(f'D-3 {sid}.{kol}')
        for r in a['runs']:
            if r.get('parent') is not None:
                p = find(save, sid, r['parent']); f = r.get('fork') or {}
                at = f.get('at', -1)
                if not p or at > len(p['log']) or r['log'][:at] != p['log'][:at] or (at < len(r['log']) and r['log'][at][0] != f.get('node')):
                    E.append(f'D-4 {sid}#{r["id"]}')
            if deep and r['log_complete'] and r['status'] == 'completed':
                ok, err = replays_ok(save, r)
                if not ok: E.append(f'D-5 {sid}#{r["id"]} {err}')
            for door, rid in r.get('inner', {}).items():
                if not find(save, door, rid): E.append(f'D-6 {sid}#{r["id"]}.{door}')
        seen = {}
        for r in a['runs']:
            if r['status'] == 'completed':
                k = json.dumps(r['log'])
                if k in seen: E.append(f'D-9 {sid}#{r["id"]}')
                seen[k] = 1
    S = save['sessions']
    if len(S) > 2: E.append('D-7 derinlik')
    if len(S) == 2 and not S[0].get('paused_at'): E.append('D-7 paused_at')
    for s in S:
        if s.get('mode') == 'play':
            r = find(save, s['story'], s['run'])
            if not r: E.append('D-7 oturum yaşanışı yok'); continue
            q, err = replay(s['story'], [tuple(x) for x in r['log']], run_context(save, r)[0], settle=False)
            if err or s['node'] not in chain(q): E.append(f'D-8 {s["story"]}:{s["node"]}')
    if prev and not set(prev['profile']['revealed']) <= set(save['profile']['revealed']): E.append('D-10')
    return E


def run_context(save, r):
    """Bir yaşanışın başladığı bağlam(lar). ctx = {hayat: yaşanış kimliği} (gece önerisi: 18. belgede yok).
    BV kendi bağlamsızdır. ctx bilinmiyorsa (v1'den) öbür 0.4 anılarının her alt kümesi denenir."""
    if r['story'] == 'bos_vardiya': return [inner_context(save, r)] if False else [{}]
    ctx = r.get('ctx')
    if isinstance(ctx, dict):
        lived = {}
        for l, rid in ctx.items():
            x = find(save, l, rid); lived[l] = {k: v for k, v in x['cache']['flags'].items() if v}
        return [L.inherited(lived)]
    others = {}
    for l in LIVES04:
        if l == r['story']: continue
        m = save['archive'].get(l, {}).get('memories', {}).get('_')
        x = find(save, l, m) if m else None
        if x: others[l] = {k: v for k, v in x['cache']['flags'].items() if v}
    out = []
    for k in range(len(others) + 1):
        for sub in itertools.combinations(sorted(others), k):
            out.append(L.inherited({l: others[l] for l in sub}))
    return out


def replays_ok(save, r):
    last = None
    for inh in run_context(save, r):
        q, err = replay(r['story'], [tuple(x) for x in r['log']], inh)
        if err: last = err; continue
        if {k for k, v in q.own().items() if v} == {k for k, v in r['cache']['flags'].items() if v}: return True, None
        last = 'bayrak farkı'
    return False, last


def archive_unchanged(prev, cur):
    """Tamamlanmış ve eski yaşanışlar hiç değişmemeli (0.2 §11.5)."""
    bad = []
    for sid, a in prev['archive'].items():
        for r in a['runs']:
            if r['status'] in ('completed', 'legacy'):
                c = find(cur, sid, r['id'])
                if c is None or json.dumps(c, sort_keys=True) != json.dumps(r, sort_keys=True): bad.append(f'{sid}#{r["id"]}')
    return bad


# ---------------------------------------------------------------- dosya deposu
class Crash(Exception):
    pass


class Store:
    """18. belge §2.1. Yazım: metin önce hazırlanır → save.tmp (fsync) → doğrula →
    save.json'un kopyası save.bak → os.replace(save.tmp, save.json)."""
    def __init__(self, d):
        self.d = d; os.makedirs(d, exist_ok=True)
        self.save = f'{d}/save.json'; self.tmp = f'{d}/save.tmp'; self.bak = f'{d}/save.bak'; self.v1 = f'{d}/save.v1.json'
        self.notes = []
        self.readonly = False

    def write(self, data, crash=None, prev=None):
        if self.readonly: raise PermissionError('daha yeni sürümün kaydı: yazılmaz')
        # her yazımda hafif doğrulama: tamamlanmış yaşanışlar değişmediği için (archive_unchanged)
        # D-5 yeniden oynatması yalnızca yüklemede yapılır
        errs = validate(data, prev, deep=False)
        if errs: raise ValueError(errs)               # geçersiz kayıt yazılmaz
        data = dict(data); data['written'] = int(time.time())
        text = json.dumps(data, ensure_ascii=False, indent=1)
        with open(self.tmp, 'w', encoding='utf-8') as f:
            if crash == 'tmp_partial': f.write(text[:len(text) // 2]); f.flush(); raise Crash(crash)
            f.write(text); f.flush(); os.fsync(f.fileno())
        if crash == 'after_tmp': raise Crash(crash)
        if json.loads(open(self.tmp, encoding='utf-8').read()) != data: raise ValueError('tmp geri okunamadı')
        if os.path.exists(self.save):
            if crash == 'bak_partial':
                open(self.bak, 'w').write(open(self.save).read()[:50]); raise Crash(crash)
            shutil.copyfile(self.save, self.bak)
        if crash == 'after_bak': raise Crash(crash)
        os.replace(self.tmp, self.save)
        if crash == 'after_replace': raise Crash(crash)

    def _read(self, p):
        try:
            d = json.loads(open(p, encoding='utf-8').read())
        except FileNotFoundError:
            return None, 'yok'
        except Exception as e:
            return None, f'okunamadı: {type(e).__name__}'
        return d, None

    def quarantine(self, p, why):
        dst = f'{self.d}/save.broken.{int(time.time() * 1000)}.{os.path.basename(p)}.json'
        shutil.copyfile(p, dst); self.notes.append(f'{os.path.basename(p)} {why} → {os.path.basename(dst)}')

    def load(self):
        """Sıra: save.json → save.bak → save.v1.json'dan yeniden göç → yeni oyun (oyuncuya söylenir)."""
        for p, label in ((self.save, 'save.json'), (self.bak, 'save.bak')):
            d, why = self._read(p)
            if d is None:
                if why != 'yok': self.quarantine(p, why)
                continue
            if isinstance(d, dict) and isinstance(d.get('version'), int) and d['version'] > 2:
                self.readonly = True
                self.notes.append(f'{label}: daha yeni bir sürümün kaydı (v{d["version"]}); oyun bu dosyaya yazmaz')
                return None, label + ' (daha yeni sürüm: salt okunur)'
            if isinstance(d, dict) and d.get('version') == 2:
                errs = validate(d)
                if not errs: return d, label
                self.quarantine(p, 'geçersiz ' + ','.join(errs[:3])); continue
            if isinstance(d, dict) and 'game' in d and d.get('version', 1) == 1:
                return self.migrate_file(d, label)
            self.quarantine(p, 'tanınmayan biçim'); continue
        d, why = self._read(self.v1)
        if d is not None:
            return self.migrate_file(d, 'save.v1.json')
        self.notes.append('kayıt bulunamadı ya da okunamadı: yeni oyun; bozuk dosyalar saklandı')
        return new_save(), 'yeni'

    def migrate_file(self, v1, label, crash=None):
        if not os.path.exists(self.v1):                    # adım 0: bir kez
            open(self.v1, 'w', encoding='utf-8').write(json.dumps(v1, ensure_ascii=False, indent=1))
        if crash == 'after_v1copy': raise Crash(crash)
        v1 = json.loads(open(self.v1, encoding='utf-8').read())   # göç her zaman kopyadan
        try:
            v2 = migrate(v1)
            errs = validate(v2)
            if errs: raise ValueError(errs)
        except Exception as e:
            self.notes.append(f'göç başarısız ({e}); oyun v1 kaydıyla açılır, save.json değişmez')
            return v1, label + ' (v1, göç yok)'
        v2['legacy'] = {'v1_copy': 'user://save.v1.json', 'migrated': 0}
        self.write(v2, crash=crash if crash != 'after_v1copy' else None)
        return v2, label + ' → göç'


# ---------------------------------------------------------------- v1 → v2 göçü (18. belge §6, K-52)
K52 = 'K-52'


def convert_bv_log(old_log):
    """Bugünkü (Kavşaklı) günlüğü Faz 1b yapısına çevirir: hub:i → kök kararlar.
    CAT2 ve CAT3 eski oyuncunun vermediği kararlardır; 'synth' ile işaretlenir."""
    trunk, kol, seg = [], None, []
    for n, s in old_log:
        if s.startswith('hub:'): kol = 'ABC'[int(s[4:])]; continue
        (seg if kol else trunk).append([n, s])
    d = dict((n, s) for n, s in trunk)
    texted = d.get('K3') == 'right'
    new = []
    for n, s in trunk:
        if n == 'K3':
            if kol == 'A' or kol is None: cat2 = 'right' if texted else 'left'
            else: cat2 = 'left' if texted else 'right'
            new.append(['CAT2', cat2])
        new.append([n, s])
    if kol in ('B', 'C'): new.append(['CAT3', 'left' if kol == 'B' else 'right'])
    synth = (['CAT2'] + (['CAT3'] if kol in ('B', 'C') else [])) if kol else []
    full, extra = fill_new_cards(new + seg)
    return full, kol, synth + extra


# Faz 1b'nin kol içine eklediği yeni kartlar: v1 oyuncusu bu kararı hiç vermedi.
# Gece prototipi: bayrak yazmayan taraf (v1 bayraklarıyla aynı durum). Hangi tarafın
# kullanılacağı AÇIK KARAR (K-56 önerisi).
NEW_CARDS = {'B14c': 'left'}


def fill_new_cards(log):
    r = Run(STORIES['bos_vardiya']); r.enter(r.S.d['start']); out = []; extra = []; i = 0
    while i < len(log):
        r.settle()
        n, s = log[i]
        if r.node != n and r.node in NEW_CARDS and r.cur().get('type') == 'card':
            side = NEW_CARDS[r.node]; out.append([r.node, side]); extra.append(r.node); r.choose(side); continue
        if r.node != n: return log, extra       # replay hatasını çağıran bildirir
        out.append([n, s]); r.choose(s); i += 1
    t = r.settle()
    if t == 'card' and r.node in NEW_CARDS:
        # günlük yeni kartın hemen önünde bitiyorsa: karar verilmemiş sayılır (oyuncu orada sürer)
        pass
    return out, extra


def enumerate_paths(sid, inherited=None, limit=500000):
    out = []
    def rec(r):
        t = r.settle()
        if t == 'ending':
            out.append((tuple(map(tuple, r.log)), r.own(), r.node)); return
        for side in ('left', 'right'):
            q = copy.copy(r); q.flags = dict(r.flags); q.ctx = L.Ctx(sid, q.flags, FACTS)
            q.reached = list(r.reached); q.log = [list(x) for x in r.log]
            q.choose(side); rec(q)
            if len(out) > limit: raise RuntimeError('çok yol')
    r = Run(STORIES[sid], inherited); r.enter(r.S.d['start']); rec(r)
    return out


_PATHS = {}
def paths04(s, sub, lf):
    key = (s, sub)
    if key not in _PATHS:
        _PATHS[key] = enumerate_paths(s, L.inherited({l: lf[l] for l in sub}))
    return _PATHS[key]


def migrate(v1):
    g, st = v1.get('game', {}), v1.get('story', {}) or {}
    ds = {k: {'peeks': int(v.get('peeks', 0)), 'turned_away': int(v.get('turned_away', 0)),
              'entered': bool(v.get('entered', False)), 'completed': bool(v.get('completed', False))}
          for k, v in g.get('door_states', {}).items()}
    out = new_save()
    out['profile'].update({'doors': ds, 'finale_seen': bool(g.get('finale_seen', False)),
                           'revealed': sorted(set(ds) | {'bos_vardiya', '200_tl', 'son_mektup', 'yanlis_kapi'})})
    lf = g.get('life_flags', {})
    if not isinstance(lf, dict): raise ValueError('life_flags sözlük değil')
    # 0.4: günlük ancak bütün sıra ihtimallerinde tek anlamlıysa (18. belge §6.1 adım 3)
    for s in LIVES04:
        if s not in lf: continue
        others = [l for l in LIVES04 if l != s and l in lf]
        want = {x: True for x, v in lf[s].items() if v}
        sols = set(); ends = set()
        for k in range(len(others) + 1):
            for sub in itertools.combinations(others, k):
                for log, own, end in paths04(s, sub, {l: {x: v for x, v in lf[l].items() if v} for l in lf}):
                    if {x: True for x, v in own.items() if v} == want: sols.add(log); ends.add(end)
        if not sols: raise ValueError(f'{s}: bayraklara uyan yol yok')
        run = new_run(out, s, origin='v1_log' if len(sols) == 1 else 'v1_flags')
        if len(sols) == 1:
            run['log'] = [list(x) for x in next(iter(sols))]; run['status'] = 'completed'
            run['ctx'] = None   # sıra bilinmiyor
        else:
            logs = [list(map(list, x)) for x in sols]; pre = []
            for i in range(min(map(len, logs))):
                if all(l[i] == logs[0][i] for l in logs): pre.append(logs[0][i])
                else: break
            run.update({'log': pre, 'log_complete': False, 'candidates': len(sols), 'status': 'legacy'})
        run['end'] = next(iter(ends)) if len(ends) == 1 else None
        run['cache'] = {'flags': dict(lf[s]), 'reached': []}
        run['seq'] = 1; out['archive'][s]['memories']['_'] = run['id']
    # Tamamlanmış BV: bayraklardan gövde + kol günlükleri (eski dosyada), sonra K-52 çevirisi
    if 'bos_vardiya' in lf:
        F = {k: v for k, v in lf['bos_vardiya'].items() if v}
        for kol, oldlog in bv_runs_from_flags(F):
            newlog, k2, synth = convert_bv_log(oldlog)
            q, err = replay('bos_vardiya', [tuple(x) for x in newlog])
            if err: raise ValueError('K-52 çevirisi: ' + err)
            run = new_run(out, 'bos_vardiya', origin='v1_log', log=newlog)
            run['synth'] = synth
            complete(out, run, q)
    # Yarım hikâye
    if st:
        sid = st.get('door_id')
        if sid not in STORIES: raise ValueError(f'bilinmeyen hikâye {sid}')
        hist = st.get('history', [])
        logs = [[h['node'], h['choice']] for h in hist if h.get('choice')]
        if sid == 'bos_vardiya':
            migrate_bv_partial(out, logs, st, lf)
        else:
            inh = L.inherited({l: {x: v for x, v in lf[l].items() if v} for l in lf if l != sid and l in LIVES04})
            q, err = replay(sid, [tuple(x) for x in logs], inh, settle=False)
            if err: raise ValueError(err)
            run = new_run(out, sid, origin='v1_log', log=logs)
            run['ctx'] = {l: out['archive'][l]['memories']['_'] for l in lf if l != sid and l in LIVES04}
            run['cache'] = {'flags': q.own(), 'reached': []}
            node = st['node_id'] if st['node_id'] in chain(q) else q.node
            out['sessions'].append({'story': sid, 'run': run['id'], 'mode': 'play', 'node': node,
                                    'paused_at': None, 'parent_run': None})
    return out


def bv_runs_from_flags(F):
    """Bugünkü dosyada: gövde ve her kol, bayraklardan (faz1a ile aynı yöntem)."""
    old = STORIES['bos_vardiya@v1']
    trunkF = {k for k in F if k.startswith(('p_', 'k_'))}
    def runs_to_hub(r, log, acc, want, stop_at_hub_from=None):
        t = r.settle()
        if t in ('hub', 'ending'):
            if {k for k, v in r.own().items() if v} == want: acc.append(list(log))
            return
        for side in ('left', 'right'):
            q = copy.copy(r); q.flags = dict(r.flags); q.ctx = L.Ctx('bos_vardiya', q.flags, FACTS); q.reached = list(r.reached); q.log = []
            q.choose(side)
            if {k for k, v in q.own().items() if v} <= want: runs_to_hub(q, log + [[r.node, side]], acc, want)
    acc = []; r = Run(old); r.enter(old.d['start']); runs_to_hub(r, [], acc, trunkF)
    assert len(acc) == 1, ('gövde', len(acc)); tlog = acc[0]
    out = []
    for i, (kol, pre, done) in enumerate((('A', ('a_', 'd_a_'), 'a_done'), ('B', ('b_', 'd_b_'), 'b_done'), ('C', ('c_', 'd_c_'), 'c_done'))):
        want = trunkF | {k for k in F if k.startswith(pre)} | {done}
        r = Run(old); r.enter(old.d['start'])
        for n, s in tlog: r.settle(); r.choose(s)
        r.settle(); r.choose(f'hub:{i}')
        acc = []; runs_to_hub(r, [], acc, want)
        assert len(acc) == 1, (kol, len(acc))
        out.append((kol, tlog + [['K5~hub', f'hub:{i}']] + acc[0]))
    return out


def migrate_bv_partial(out, logs, st, lf):
    cut = [i for i, (n, c) in enumerate(logs) if c.startswith('hub:')]
    trunk = logs[:cut[0]] if cut else logs
    node = st.get('node_id', '')
    if not cut:
        # gövdenin ortası: yeni dosyada CAT2 henüz verilmemiş bir karar olabilir
        q, err = replay('bos_vardiya', [tuple(x) for x in trunk], settle=False)
        if err:  # günlükte K3 var ama CAT2 yok → CAT2'den sürer (D-8 kurtarma)
            pre = [x for x in trunk if x[0] != 'K3']
            q, err = replay('bos_vardiya', [tuple(x) for x in pre], settle=False); trunk = pre
        run = new_run(out, 'bos_vardiya', origin='v1_log', log=[list(x) for x in trunk])
        n2 = node if node in chain(q) else q.node
        out['sessions'].append({'story': 'bos_vardiya', 'run': run['id'], 'mode': 'play', 'node': n2, 'paused_at': None, 'parent_run': None})
        return
    for j, a in enumerate(cut):
        seg_end = cut[j + 1] if j + 1 < len(cut) else len(logs)
        old_full = trunk + [logs[a]] + logs[a + 1:seg_end]
        newlog, kol, synth = convert_bv_log(old_full)
        q, err = replay('bos_vardiya', [tuple(x) for x in newlog], settle=False)
        if err: raise ValueError('K-52 yarım: ' + err)
        finished = q.N[chain(q)[-1]].get('type') == 'ending'
        if finished: q, err = replay('bos_vardiya', [tuple(x) for x in newlog])
        run = new_run(out, 'bos_vardiya', origin='v1_log', log=newlog); run['synth'] = synth
        if finished:
            complete(out, run, q)
        else:
            run['cache'] = {'flags': q.own(), 'reached': []}
            n2 = node if node in chain(q) else q.node
            out['sessions'].append({'story': 'bos_vardiya', 'run': run['id'], 'mode': 'play', 'node': n2,
                                    'paused_at': None, 'parent_run': None, 'recovered': node not in chain(q)})
    if str(node).startswith('F'):
        out['sessions'] = [{'story': 'bos_vardiya', 'run': None, 'mode': 'finale', 'node': 'F0', 'paused_at': None,
                            'parent_run': None, 'memories': dict(out['archive']['bos_vardiya']['memories']),
                            'v1_node': node}]
