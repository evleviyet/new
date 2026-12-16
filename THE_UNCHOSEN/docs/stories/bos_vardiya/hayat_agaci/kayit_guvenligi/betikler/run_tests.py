"""K-58 kayıt güvenliği testleri: düzeltme öncesi kopya (base) ve düzeltilmiş proje (fix).
Her koşu ayrı bir XDG klasöründe; gerçek kullanıcı kaydına dokunulmaz.
Kullanım: python3 -I -B run_tests.py base|fix [bölüm ...]   bölümler: formats crash kill finale timing"""
import os, sys, json, hashlib, shutil, subprocess, time, random, signal, glob

K = os.path.dirname(os.path.abspath(__file__))
GD = os.path.join(os.path.dirname(K), 'godot', 'Godot_v4.7-stable_linux.x86_64')
PROJ = {'base': os.path.join(K, 'base'), 'fix': '/home/user/new/THE_UNCHOSEN'}
SAVES = os.path.join(os.path.dirname(K), 'gece', 'probe', 'saves')
which = sys.argv[1]; parts = sys.argv[2:] or ['formats', 'crash', 'kill', 'finale', 'timing']
X = os.path.join(K, 'x_' + which)
U = os.path.join(X, 'data', 'godot', 'app_userdata', 'THE UNCHOSEN')
OUTD = os.path.join(K, 'out', which); os.makedirs(OUTD, exist_ok=True)
RES = []

def sha(b): return hashlib.sha256(b).hexdigest()[:16]
def files():
    out = {}
    if os.path.isdir(U):
        for f in sorted(os.listdir(U)):
            p = os.path.join(U, f)
            if os.path.isfile(p) and not f.startswith(('settings', 'logs')):
                out[f] = sha(open(p, 'rb').read())
    return out
def seed(fs):
    shutil.rmtree(X, ignore_errors=True); os.makedirs(U)
    for name, data in fs.items():
        open(os.path.join(U, name), 'wb').write(data)
def env(**kw):
    e = dict(os.environ, XDG_DATA_HOME=os.path.join(X, 'data'), XDG_CONFIG_HOME=os.path.join(X, 'cfg'),
             XDG_CACHE_HOME=os.path.join(X, 'cache'))
    e.update({k: str(v) for k, v in kw.items()}); return e
def godot(mode, name, fixed=False, **kw):
    out = os.path.join(OUTD, name + '.json')
    if os.path.exists(out): os.remove(out)
    cmd = [GD, '--headless'] + (['--fixed-fps', '60'] if fixed else []) + ['--path', PROJ[which], '--script', os.path.join(K, 'save_probe.gd')]
    p = subprocess.run(cmd, env=env(MODE=mode, OUT=out, **kw), capture_output=True, text=True, timeout=600)
    log = p.stdout + p.stderr
    open(os.path.join(OUTD, name + '.log'), 'w').write(log)
    errs = [l for l in log.splitlines() if ('SCRIPT ERROR' in l or l.startswith('ERROR')) and 'resources still in use' not in l]
    r = json.load(open(out)) if os.path.exists(out) else {'_no_output': True}
    r['_errors'] = errs[:5]
    r['_warnings'] = [l for l in log.splitlines() if 'SaveManager' in l][:6]
    return r
def check(section, name, ok, info=''):
    RES.append({'bölüm': section, 'kontrol': name, 'ok': bool(ok), 'bilgi': info if isinstance(info, (dict, list)) else str(info)[:500]})
    print(('  ok ' if ok else 'FAIL ') + f'[{section}] {name} · {str(info)[:160]}', flush=True)

def B(name): return open(os.path.join(SAVES, name), 'rb').read()
def J(d): return json.dumps(d, indent='\t').encode()
def progress(d):
    """Oyuncunun ilerlemesi: kapılar, yaşanmış hayatlar, final, süren hayat."""
    if isinstance(d, (bytes, str)): d = json.loads(d)
    g = d.get('game', {}); s = d.get('story', {}) or {}
    ds = {k: {kk: (bool(v.get(kk, False)) if kk in ('entered', 'completed') else int(v.get(kk, 0)))
              for kk in ('peeks', 'turned_away', 'entered', 'completed')} for k, v in g.get('door_states', {}).items()}
    return {'door_states': ds, 'life_flags': g.get('life_flags', {}), 'finale_seen': bool(g.get('finale_seen', False)),
            'story': {k: s.get(k) for k in ('door_id', 'node_id', 'history')} if s else {}}
def loaded_progress(r):
    st = r['loaded']
    return progress({'game': {'door_states': st['door_states'], 'life_flags': st['life_flags'], 'finale_seen': st['finale_seen']},
                     'story': st['story']})
def same(a, b):
    # süren hayatın bayrakları yüklemede '<hayat>:lived' alır; ilerleme olarak karşılaştırılmaz
    return json.dumps(a, sort_keys=True) == json.dumps(b, sort_keys=True)

LEG02 = {"version": 1, "game": {"door_states": {"200_tl": {"peeks": 1, "turned_away": 0, "entered": True, "completed": False},
         "son_mektup": {"peeks": 2, "turned_away": 1}}, "life_flags": {}, "finale_seen": False},
         "story": {"door_id": "200_tl", "story_path": "res://data/stories/200_tl.json", "node_id": "c_walk",
                   "flags": {"errand": True, "brought_bag": True}, "history": []}}
LEG03 = {"version": 1, "game": {"door_states": {"yanlis_kapi": {"peeks": 1, "turned_away": 0, "entered": True, "completed": True}},
         "life_flags": {"yanlis_kapi": {"y_let_in": True, "y_handed": True}}, "finale_seen": False},
         "story": {"door_id": "200_tl", "story_path": "res://data/stories/200_tl.json", "node_id": "b4",
                   "flags": {"errand": True, "brought_bag": True, "yanlis_kapi:y_let_in": True, "yanlis_kapi:y_handed": True}, "history": []}}
CONTAINER = open(os.path.join(K, 'backup', 'container_save.json'), 'rb').read()
GOOD = {'v1_full': B('v1_full.json'), 'v1_all3': B('v1_all3.json'), 'v1_bvlate': B('v1_bvlate.json'),
        'kapsayici_kayit': CONTAINER, 'eski_0.2': J(LEG02), 'eski_0.3': J(LEG03)}
BAD = {n: B(f'c_{n}.json') for n in ('empty', 'trunc', 'garbage', 'array', 'badtypes', 'future', 'badnode')}

# ---------------------------------------------------------------------------
def formats():
    S = 'formats'
    # 0. kayıt yok
    seed({}); r = godot('report', 'f_none', SAVE_AFTER=1)
    check(S, 'Kayıt yok: yeni oyun, Devam yok', not r['loaded']['has_save'] and not r['loaded']['door_states'], r['loaded']['has_save'])
    # 1. geçerli ve eski kayıtlar: yükle → kaydet → yeniden aç → aynı ilerleme; eski dosya korunur
    for name, data in GOOD.items():
        seed({'save.json': data})
        r1 = godot('report', f'f_{name}_1', SAVE_AFTER=1); f1 = files()
        r2 = godot('report', f'f_{name}_2')
        want = progress(data)
        ok1 = same(loaded_progress(r1), want); ok2 = same(loaded_progress(r2), want)
        kept = sha(data) in f1.values()
        check(S, f'Geçerli kayıt ({name}): yükle, kaydet, yeniden aç → ilerleme aynı', ok1 and ok2 and not r1['_errors'],
              {'ilk': ok1, 'yeniden': ok2, 'hata': r1['_errors']})
        check(S, f'Geçerli kayıt ({name}): ilk kayıttan sonra eski dosyanın kopyası duruyor (save.bak)', kept, f1)
    # 2. bozuk kayıtlar, yedek yok
    for name, data in BAD.items():
        seed({'save.json': data})
        r1 = godot('report', f'b_{name}_1', SAVE_AFTER=1); f1 = files()
        r2 = godot('report', f'b_{name}_2'); f2 = files()
        kept = sha(data) in f2.values()
        devam_bos = r1['loaded']['has_save'] and not r1['loaded']['door_states'] and not r1['loaded']['story_active']
        check(S, f'Bozuk kayıt ({name}), yedek yok: dosya silinmeden saklanır', kept,
              {'dosyalar': f2, 'uyarı': r1['_warnings'][:2]})
        check(S, f'Bozuk kayıt ({name}), yedek yok: "Devam" boş bir oyun açmaz', not devam_bos,
              {'has_save': r1['loaded']['has_save'], 'notice': r1['loaded'].get('notice')})
        check(S, f'Bozuk kayıt ({name}): SCRIPT ERROR yok', not r1['_errors'], r1['_errors'])
        if name == 'badnode':
            want = progress(data); got = loaded_progress(r1)
            check(S, 'Bozuk kayıt (badnode): kapılar ve yaşanmış hayatlar korunur; düğümü olmayan hayat sürdürülemez',
                  same(got['door_states'], want['door_states']) and same(got['life_flags'], want['life_flags']),
                  {'story_active': r1['loaded']['story_active']})
    # 3. bozuk save.json + geçerli save.bak → yedekten
    for name in ('trunc', 'garbage', 'empty', 'badtypes'):
        seed({'save.json': BAD[name], 'save.bak': GOOD['v1_bvlate']})
        r1 = godot('report', f'r_{name}_1', SAVE_AFTER=1); f1 = files()
        r2 = godot('report', f'r_{name}_2')
        want = progress(GOOD['v1_bvlate'])
        check(S, f'Yedekten kurtarma (save.json {name}, save.bak geçerli): ilerleme yedekteki', same(loaded_progress(r1), want)
              and same(loaded_progress(r2), want), {'loaded_from': r1['loaded'].get('loaded_from'), 'notice': r1['loaded'].get('notice')})
        check(S, f'Yedekten kurtarma ({name}): bozuk dosya ve yedek silinmez', sha(BAD[name]) in f1.values()
              and sha(GOOD['v1_bvlate']) in f1.values(), f1)
    # 4. save.json yok, yalnızca save.bak / save.tmp
    seed({'save.bak': GOOD['v1_full']}); r = godot('report', 'r_onlybak', SAVE_AFTER=1)
    check(S, 'Yalnızca save.bak: ilerleme geri gelir', same(loaded_progress(r), progress(GOOD['v1_full'])), r['loaded'].get('loaded_from'))
    seed({'save.tmp': GOOD['v1_full']}); r = godot('report', 'r_onlytmp', SAVE_AFTER=1)
    check(S, 'Yalnızca tam yazılmış save.tmp: ilerleme geri gelir', same(loaded_progress(r), progress(GOOD['v1_full'])), r['loaded'].get('loaded_from'))

def crash():
    """Yazımın her aşamasında kapanmanın bıraktığı dosya durumu (yeni yazım sırasına göre)."""
    S = 'crash'
    old, new = GOOD['v1_full'], GOOD['v1_bvlate']
    half = new[:len(new) // 2]
    cases = [
        ('tmp yazılırken (save.tmp yarım)', {'save.json': old, 'save.tmp': half, 'save.bak': old}, old),
        ('tmp yazıldı, kopyadan önce', {'save.json': old, 'save.tmp': new}, 'old_or_new'),
        ('save.bak kopyalanırken (yarım)', {'save.json': old, 'save.tmp': new, 'save.bak': old[:200]}, 'old_or_new'),
        ('kopyadan sonra, rename öncesi', {'save.json': old, 'save.tmp': new, 'save.bak': old}, 'old_or_new'),
        ('rename sonrası', {'save.json': new, 'save.bak': old}, new),
        ('rename = sil + taşı (Windows olasılığı), arada', {'save.tmp': new, 'save.bak': old}, new),
        ('eski motorun bıraktığı boş save.json', {'save.json': b''}, None),
    ]
    for i, (label, fs, want) in enumerate(cases):
        seed(fs); r = godot('report', f'c_{i}', SAVE_AFTER=1); f = files()
        got = loaded_progress(r)
        if want is None:
            ok = not (r['loaded']['has_save'] and not r['loaded']['door_states']); info = r['loaded'].get('notice')
        elif want == 'old_or_new':
            ok = same(got, progress(old)) or same(got, progress(new)); info = r['loaded'].get('loaded_from')
        else:
            ok = same(got, progress(want)); info = r['loaded'].get('loaded_from')
        lost = [n for n, d in fs.items() if d and sha(d) not in f.values() and n != 'save.tmp' and len(d) > 300
                and not (n == 'save.bak' and want is new)]   # yeni ilerleme yüklendiyse save.bak olağan dönüşümle bir sonraki kuşağa geçer
        check(S, f'Kapanma: {label} → ilerleme kaybolmaz', ok and not r['_errors'], {'yüklenen': info, 'hata': r['_errors']})
        check(S, f'Kapanma: {label} → eski dosyalar silinmez', not lost, {'kayıp': lost, 'dosyalar': f})

def kill(n=int(os.environ.get('KILLS', '40'))):
    """Gerçek kill -9: sürekli kayıt yazılırken rastgele anda öldür, sonra aç."""
    S = 'kill'
    rng = random.Random(7); stats = {'yuklenen': {}, 'bos_veya_kayip': 0, 'hata': 0}
    want = progress(GOOD['v1_bvlate'])
    for i in range(n):
        seed({'save.json': GOOD['v1_bvlate']})
        ready = os.path.join(X, 'ready')
        out = os.path.join(OUTD, 'k_hammer.json')
        cmd = [GD, '--headless', '--path', PROJ[which], '--script', os.path.join(K, 'save_probe.gd')]
        p = subprocess.Popen(cmd, env=env(MODE='hammer', OUT=out, READY=ready), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        t0 = time.time()
        while not os.path.exists(ready) and time.time() - t0 < 60: time.sleep(0.01)
        time.sleep(rng.uniform(0.05, 0.6))
        os.kill(p.pid, signal.SIGKILL); p.wait()
        before = files()
        r = godot('report', 'k_load')
        st = r['loaded']; got = loaded_progress(r)
        # sayaç (200_tl peeks) dışında her şey ilk kayıttaki gibi olmalı
        g2 = json.loads(json.dumps(got)); w2 = json.loads(json.dumps(want))
        g2['door_states'].get('200_tl', {}).pop('peeks', None); w2['door_states'].get('200_tl', {}).pop('peeks', None)
        ok = st['has_save'] and same(g2, w2)
        src = st.get('loaded_from') or ('save.json' if ok else '-')
        stats['yuklenen'][src] = stats['yuklenen'].get(src, 0) + 1
        if not ok: stats['bos_veya_kayip'] += 1
        if r['_errors']: stats['hata'] += 1
        if not ok and stats['bos_veya_kayip'] <= 3: print('   kayıp örneği:', before, st.get('notice'))
    check(S, f'kill -9 ({n} deneme): ilerleme hiçbir denemede kaybolmaz', stats['bos_veya_kayip'] == 0 and stats['hata'] == 0, stats)

def finale():
    S = 'finale'
    all3 = json.loads(GOOD['v1_all3']); seen = json.loads(GOOD['v1_all3']); seen['game']['finale_seen'] = True
    two = json.loads(GOOD['v1_all3']); two['game']['door_states']['yanlis_kapi']['completed'] = False
    def run(name, data=None, keep=False, **kw):
        if data is not None: seed({'save.json': J(data)})
        return godot('corridor', name, fixed=True, **kw)
    r = run('fin_restart', all3, SESSION=0)
    check(S, 'Son hayattan sonra, final ekranından önce kapandı → açılış + Devam: final gelir', r['reached_finale'], r['states_seen'])
    r = run('fin_return', all3, SESSION=1, PENDING=0)
    check(S, 'Son hayatın sonunda kapandı, Devam ile hayata dönüp koridora çıktı: final gelir', r['reached_finale'], r['states_seen'])
    r = run('fin_normal', all3, SESSION=1, PENDING=1)
    check(S, 'Kesintisiz akış (hayattan dönüş, bekleyen epilog): final gelir', r['reached_finale'], r['states_seen'])
    r1 = run('fin_quit_in', all3, SESSION=0, THEN='quit_in_finale')
    r2 = run('fin_quit_in_2', SESSION=0)
    check(S, 'Final ekranında, seçimden önce kapandı → yeniden açılış: final yeniden gelir', r1['reached_finale'] and r2['reached_finale'],
          {'ilk': r1['states_seen'], 'ikinci': r2['states_seen'], 'finale_seen': r2['finale_seen_before']})
    r1 = run('fin_choose', all3, SESSION=0, THEN='choose')
    r2 = run('fin_choose_2', SESSION=0)
    check(S, 'Final seçildi, jenerikte kapandı → yeniden açılış: final tekrar gelmez, kayıt "görüldü"', r1['reached_finale']
          and not r2['reached_finale'] and r2['finale_seen_before'], {'ikinci': r2['states_seen'], 'seen': r2['finale_seen_before']})
    r = run('fin_seen', seen, SESSION=0)
    check(S, 'Final daha önce görülmüş: gelmez', not r['reached_finale'], r['states_seen'])
    r = run('fin_two', two, SESSION=0)
    check(S, 'İki hayat yaşanmış: final gelmez', not r['reached_finale'], r['states_seen'])
    r = run('fin_bv', json.loads(GOOD['v1_bvlate']), SESSION=0)
    check(S, 'Boş Vardiya ortasında kayıt: Devam hayata döner, final yok', not r['reached_finale'] and r.get('story_active_before'), r['states_seen'])

def timing():
    seed({'save.json': GOOD['v1_bvlate']}); r = godot('timing', 't_timing')
    check('timing', 'Kayıt süresi (300 kayıt, BV ortası)', True, {k: r.get(k) for k in ('median_us', 'p95_us', 'bytes')})

for part in parts: globals()[part]()
prev = []
pth = os.path.join(K, f'results_{which}.json')
if os.path.exists(pth) and set(parts) != {'formats', 'crash', 'kill', 'finale', 'timing'}:
    prev = [x for x in json.load(open(pth)) if x['bölüm'] not in parts]
json.dump(prev + RES, open(pth, 'w'), ensure_ascii=False, indent=1)
print(f'{which}: {len(RES)} kontrol, {sum(not x["ok"] for x in RES)} başarısız')
