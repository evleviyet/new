"""Gece: kayıt v2 ve göç senaryoları (GECE GÖREVİ §3). Her senaryo kendi geçici klasöründe.
Çıktı: results/saves.json + ekran özeti. Proje dosyalarına yazmaz."""
import os, sys, json, shutil, copy, glob, time, traceback
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import v2
from v2 import Store, find, validate, archive_unchanged, Crash
from game import Game

HERE = os.path.dirname(os.path.abspath(__file__))
WORK = f'{HERE}/work'; RES = f'{HERE}/results'
SCR = os.environ.get('GECE_SCRATCH', '/tmp/gece_scratch')   # geçici klasör (proje dışı)
V1_DIRS = [f'{SCR}/faz0/saves', f'{SCR}/gece/probe/saves']
shutil.rmtree(WORK, ignore_errors=True); os.makedirs(WORK); os.makedirs(RES, exist_ok=True)
R = []  # (senaryo, kontrol, ok, bilgi)


def check(sc, name, ok, info=''):
    R.append({'senaryo': sc, 'kontrol': name, 'ok': bool(ok), 'bilgi': str(info)[-900:]})


def store(name):
    d = f'{WORK}/{name}'; shutil.rmtree(d, ignore_errors=True); return Store(d)


def files(st):
    return sorted(os.path.basename(x) for x in glob.glob(st.d + '/*'))


def snapshot(st):
    return {f: open(f'{st.d}/{f}', 'rb').read() for f in files(st)}


def B_choices():  # B kolu: CAT2 sol, K3 sağ (söz yok, yazdı) → kaza; CAT3 sol
    return {'CAT2': 'left', 'K3': 'right', 'CAT3': 'left'}


def C_choices():
    return {'CAT2': 'right', 'K3': 'left', 'CAT3': 'right'}


def A_choices(taxi):
    return {'CAT2': 'left', 'K3': 'left', 'A2': 'right' if taxi else 'left'}


def scenario(fn):
    print("başla", fn.__name__, time.strftime("%X"), flush=True)
    try:
        fn()
    except Exception as e:
        check(fn.__name__, 'istisna yok', False, traceback.format_exc()[-900:])
    return fn


# S1 boş kayıt
@scenario
def S01_bos():
    st = store('s01'); g = Game(st)
    check('S01', 'dosya yokken yeni oyun', g.source == 'yeni' and g.save['archive'] == {}, g.source)
    check('S01', 'not: oyuncuya söylenir', any('yeni oyun' in n for n in st.notes), st.notes)
    g.commit(); check('S01', 'ilk yazım doğrulanır ve okunur', Store(st.d).load()[1] == 'save.json')
    # v1 boş kayıt
    st2 = store('s01b'); shutil.copyfile(f'{SCR}/faz0/saves/v1_01_bos.json', st2.save)
    d, src = st2.load()
    check('S01', 'v1 boş kayıt göç eder', src.endswith('göç') and d['archive'] == {} and not d['sessions'], src)
    check('S01', 'save.v1.json yazıldı', os.path.exists(st2.v1))


# S2 yarım kalmış yaşanış: kapat / aç, aynı yerden sürer
@scenario
def S02_yarim():
    st = store('s02'); g = Game(st, seed=2)
    run = g.start('bos_vardiya')
    for _ in range(40): g.step(B_choices().get(g.top()[2].node) if g.top()[2].cur().get('type') == 'card' else None)
    node = g.save['sessions'][0]['node']; log = copy.deepcopy(find(g.save, 'bos_vardiya', run['id'])['log'])
    g2 = Game(Store(st.d)); g2.resume()
    q = g2.top()[2]
    check('S02', 'yeniden açınca aynı düğüm', q.node == node, f'{node} → {q.node}')
    check('S02', 'günlük aynı', find(g2.save, 'bos_vardiya', run['id'])['log'] == log)
    check('S02', 'durum in_progress', find(g2.save, 'bos_vardiya', run['id'])['status'] == 'in_progress')
    # her ekranda kapat-aç (40 ekran): oturum her seferinde kurulur
    ok = 0
    for _ in range(40):
        g2.step(None); g3 = Game(Store(st.d)); g3.resume()
        ok += g3.top()[2].node == g2.top()[2].node
    check('S02', 'her ekrandan sonra kapat-aç: aynı ekran', ok == 40, f'{ok}/40')


# S3 tamamlanmış yaşanış
@scenario
def S03_tamam():
    st = store('s03'); g = Game(st, seed=3)
    g.start('bos_vardiya'); done = g.play_to_end(B_choices())
    check('S03', 'B yaşanışı tamamlandı', done['status'] == 'completed' and done['kol'] == 'B' and done['life'] == 'B', (done['kol'], done['life'], done['end']))
    check('S03', 'oturum kapandı', g.save['sessions'] == [])
    check('S03', 'anı B = bu yaşanış', g.save['archive']['bos_vardiya']['memories'].get('B') == done['id'])
    check('S03', 'son düğüm kolun sonu', done['end'] in ('B18a~2', 'B18b~2'), done['end'])
    check('S03', 'arşiv ihlali yok', not g.violations, g.violations)
    check('S03', 'kayıt doğrulaması', not validate(Store(st.d).load()[0]))


# S4 aynı yaşamın iki yaşanışı (buradan yeniden yaşa)
@scenario
def S04_iki_yasanis():
    st = store('s04'); g = Game(st, seed=4)
    g.start('bos_vardiya'); first = g.play_to_end(B_choices())
    before = json.dumps(find(g.save, 'bos_vardiya', first['id']), sort_keys=True)
    at = next(i for i, (n, s) in enumerate(first['log']) if n == 'B13')
    other = 'left' if first['log'][at][1] == 'right' else 'right'
    g.start('bos_vardiya', parent=first['id'], at=at)
    second = g.play_to_end({**B_choices(), 'B13': other})
    after = json.dumps(find(g.save, 'bos_vardiya', first['id']), sort_keys=True)
    runs = g.save['archive']['bos_vardiya']['runs']
    check('S04', 'iki ayrı yaşanış', len(runs) == 2 and second['id'] != first['id'], [r['id'] for r in runs])
    check('S04', 'ilk yaşanış bayt bayt aynı', before == after)
    check('S04', 'ikincinin öneki ilkinin öneki', second['log'][:at] == first['log'][:at] and second['fork'] == {'at': at, 'node': 'B13'})
    check('S04', 'B13 farklı', second['log'][at][1] != first['log'][at][1])
    check('S04', 'anı varsayılanı en son', g.save['archive']['bos_vardiya']['memories']['B'] == second['id'])
    check('S04', 'D-4 geçer', not validate(g.save))
    # aynı günlükle üçüncü kez: kayıt açılmaz (3.2)
    g.start('bos_vardiya', parent=first['id'], at=at)
    third = g.play_to_end({**B_choices(), 'B13': first['log'][at][1], **{n: s for n, s in first['log']}})
    check('S04', 'aynı günlük yeni kayıt açmaz', third['id'] == first['id'] and len(g.save['archive']['bos_vardiya']['runs']) == 2,
          (third['id'], len(g.save['archive']['bos_vardiya']['runs'])))


# S5 A·TAKSİ ve A·ARABA
@scenario
def S05_A_iki_hayat():
    st = store('s05'); g = Game(st, seed=5)
    g.start('bos_vardiya'); t = g.play_to_end(A_choices(True))
    at = next(i for i, (n, s) in enumerate(t['log']) if n == 'A2')
    g.start('bos_vardiya', parent=t['id'], at=at); a = g.play_to_end(A_choices(False))
    check('S05', 'iki A yaşanışı', (t['life'], a['life']) == ('A_TAKSI', 'A_ARABA'), (t['life'], a['life']))
    check('S05', 'ikisi de A kolunda (tek panel)', t['kol'] == a['kol'] == 'A')
    check('S05', 'tek A anısı', list(g.save['archive']['bos_vardiya']['memories']) == ['A'])
    check('S05', 'anı = en son (ARABA)', g.save['archive']['bos_vardiya']['memories']['A'] == a['id'])
    check('S05', 'TAKSİ arşivde ve değişmedi', find(g.save, 'bos_vardiya', t['id'])['status'] == 'completed' and not g.violations)
    # oyuncu anıyı TAKSİ yapar (sabitler), sonra yeni ARABA: anı değişmez
    g.save['archive']['bos_vardiya']['memories']['A'] = t['id']; g.save['archive']['bos_vardiya']['pinned']['A'] = True; g.commit()
    g.start('bos_vardiya', parent=t['id'], at=at); a2 = g.play_to_end({**A_choices(False), 'A3': 'right'})
    check('S05', 'sabitlenmiş anı yeni yaşanışla değişmez', g.save['archive']['bos_vardiya']['memories']['A'] == t['id'])


# S6 B ve C yaşamları
@scenario
def S06_B_C():
    st = store('s06'); g = Game(st, seed=6)
    g.start('bos_vardiya'); b = g.play_to_end(B_choices())
    g.start('bos_vardiya'); c = g.play_to_end(C_choices())
    check('S06', 'B ve C ayrı yaşanış', (b['kol'], c['kol']) == ('B', 'C'))
    fb = set(b['cache']['flags']); fc = set(c['cache']['flags'])
    check('S06', "B'de c_ / d_c_ / a_ yok", not any(k.startswith(('c_', 'd_c_', 'a_', 'd_a_')) for k in fb), sorted(fb))
    check('S06', "C'de b_ / d_b_ / a_ yok", not any(k.startswith(('b_', 'd_b_', 'a_', 'd_a_')) for k in fc), sorted(fc))
    check('S06', "B ve C'de B1 ortak, CAT3 iki tarafa", 'B1' in b['cache']['reached'] and 'B1' in c['cache']['reached'])
    check('S06', "C'de B0 yok, B'de C0 yok", 'B0' not in c['cache']['reached'] and 'C0' not in b['cache']['reached'])


# S7 iç hikâyeler: birden fazla iç hikâye tamamlanmış Mert yaşanışı
@scenario
def S07_ic_hikayeler():
    st = store('s07'); g = Game(st, seed=7)
    # açılış koridorunda bağımsız oynanmış 200 TL (profil düzeyi)
    g.start('200_tl', ctx={}); solo = g.play_to_end()
    g.start('bos_vardiya')
    out = g.play_to_end({**B_choices(), 'B13': 'right', 'B16': 'right'}, inner=('yanlis_kapi', '200_tl', 'son_mektup'))
    inner = out['inner']
    check('S07', 'iç hikâyeler bu yaşanışa bağlı', set(inner) >= {'yanlis_kapi', '200_tl'}, inner)
    yk = find(g.save, 'yanlis_kapi', inner['yanlis_kapi']); tl = find(g.save, '200_tl', inner['200_tl'])
    check('S07', 'iç 200 TL bağlamı yalnızca bu yaşanıştaki Yanlış Kapı', tl.get('ctx') == {'yanlis_kapi': yk['id']}, tl.get('ctx'))
    check('S07', 'iç 200 TL, koridordaki 200 TL ile ayrı yaşanış', tl['id'] != solo['id'] and find(g.save, '200_tl', solo['id'])['status'] == 'completed')
    check('S07', 'Yanlış Kapı bağlamı boş (ilk iç hikâye)', yk.get('ctx') == {}, yk.get('ctx'))
    check('S07', 'BV bayrakları iç hikâyeye kopyalanmaz', not any(':' in k for k in tl['cache']['flags']), [k for k in tl['cache']['flags'] if ':' in k])
    # ikinci bir B yaşanışı: iç kapı durumu taşınmaz
    g.start('bos_vardiya'); out2 = g.play_to_end({**B_choices(), 'B13': 'left'}, inner=())
    check('S07', 'ikinci yaşanışta iç kapı yok (aktarılmaz)', out2['inner'] == {}, out2['inner'])
    check('S07', 'D-5/D-6 geçer (bağlamla yeniden oynatma)', not validate(g.save), validate(g.save))
    # iç hikâyenin ortasında kapat-aç
    st2 = store('s07b'); h = Game(st2, seed=17); h.start('bos_vardiya')
    try:
        h.play_to_end(B_choices(), inner=('yanlis_kapi',), crash_at_step=None if False else 10**9)
    except Exception:
        pass
    st3 = store('s07c'); k = Game(st3, seed=27); k.start('bos_vardiya')
    for _guard in range(400):
        i, s, q, run = k.top()
        if any(n == 'B13' for n, _ in q.log): break
        k.step(B_choices().get(q.node) if q.cur().get('type') == 'card' else None)
    s0 = k.save['sessions'][0]; s0['paused_at'] = 'game:yanlis_kapi'
    k.start('yanlis_kapi', ctx={}); k.save['sessions'][-1]['parent_run'] = f'bos_vardiya#{run["id"]}'
    for _ in range(6): k.step(None)
    inner_node = k.save['sessions'][1]['node']; outer_node = k.save['sessions'][0]['node']
    k2 = Game(Store(st3.d)); k2.resume()
    check('S07', 'iç hikâyede kapat-aç: iki oturum da geri gelir',
          len(k2.save['sessions']) == 2 and k2.live[1].node == inner_node and k2.live[0].node == outer_node, (inner_node, outer_node))
    check('S07', 'D-7 iç oturumda paused_at dolu', not [e for e in validate(k2.save) if e.startswith('D-7')])


# S8 bozuk JSON
@scenario
def S08_bozuk():
    st = store('s08'); g = Game(st, seed=8); g.start('bos_vardiya'); g.play_to_end(B_choices())
    good = open(st.save).read()
    for name, content in [('kesik', good[:len(good) // 2]), ('çöp', '\x00\x00{garbage'), ('boş', ''), ('dizi', '[1,2]'),
                          ('sürüm 99', json.dumps({**json.loads(good), 'version': 99})),
                          ('geçersiz', json.dumps({**json.loads(good), 'archive': {'bos_vardiya': {'next_id': 1, 'runs': [{'id': 5}], 'memories': {}}}}))]:
        s2 = store(f's08_{len(R)}'); shutil.copyfile(st.bak, s2.bak); open(s2.save, 'w').write(content)
        before = open(s2.save, 'rb').read()
        d, src = s2.load()
        if name == 'sürüm 99':
            check('S08', 'sürüm 99 (daha yeni sürüm): dosyaya yazılmaz, oyuncuya söylenir', d is None and s2.readonly and open(s2.save, 'rb').read() == before, src)
            continue
        check('S08', f'{name}: save.bak ile açılır', src == 'save.bak' and not validate(d), src)
        check('S08', f'{name}: bozuk dosya saklandı', any(f.startswith('save.broken') for f in files(s2)), files(s2))
    # save.json ve save.bak bozuk, save.v1.json var → v1'den yeniden göç
    s3 = store('s08_v1'); shutil.copyfile(f'{SCR}/gece/probe/saves/v1_full.json', s3.v1)
    open(s3.save, 'w').write('{'); open(s3.bak, 'w').write('')
    d, src = s3.load()
    check('S08', 'ikisi bozuk + v1 kopyası: yeniden göç', src.endswith('göç') and not validate(d), src)
    # hepsi bozuk → yeni oyun, dosyalar silinmez
    s4 = store('s08_all'); open(s4.save, 'w').write('x'); open(s4.bak, 'w').write('y')
    d, src = s4.load()
    check('S08', 'hepsi bozuk: yeni oyun, iki dosya da saklı', src == 'yeni' and len([f for f in files(s4) if f.startswith('save.broken')]) == 2, files(s4))


# S9 yarım kalmış kayıt yazımı: her aşamada çökme
@scenario
def S09_yarim_yazim():
    for stage in ('tmp_partial', 'after_tmp', 'bak_partial', 'after_bak', 'after_replace'):
        st = store(f's09_{stage}'); g = Game(st, seed=9); g.start('bos_vardiya')
        for _ in range(30): g.step(None)
        before = json.loads(open(st.save).read())
        q = g.top()[2]
        try:
            g.step(None); g.save['sessions'][0]['node']  # yeni durum bellekte
            g.store.write(g.save, crash=stage)
        except Crash:
            pass
        d, src = Store(st.d).load()
        ok = not validate(d)
        same_or_newer = d['archive']['bos_vardiya']['runs'][0]['log'][:len(before['archive']['bos_vardiya']['runs'][0]['log'])] == before['archive']['bos_vardiya']['runs'][0]['log']
        check('S09', f'{stage}: geçerli kayıt açılır', ok and same_or_newer, src)
    # gerçek süreç öldürme: ayrı betik (kill_test.py)


# S10 epilog / final sırasında kapanma
@scenario
def S10_epilog():
    st = store('s10'); g = Game(st, seed=10)
    for ch in (A_choices(True), B_choices()):
        g.start('bos_vardiya'); g.play_to_end(ch)
    g.start('bos_vardiya'); g.play_to_end(C_choices())   # son kol: final hazır
    check('S10', 'son kol bitince kayıt yazıldı ve final hazır', v2.finale_ready(g.save) and g.save['profile']['pending_epilogue'])
    g2 = Game(Store(st.d))   # epilog/final ekranında uygulama kapandı
    check('S10', 'yeniden açınca final hâlâ sunulur', g2.finale_due())
    g2.save['profile']['pending_epilogue'] = False; g2.commit()      # epilog gösterildi, final seçilmeden kapandı
    g3 = Game(Store(st.d))
    check('S10', 'epilog sonrası, final seçilmeden kapandı: final yine sunulur', g3.finale_due())
    g3.save['profile']['finale_seen'] = True; g3.commit()
    check('S10', 'final görüldükten sonra sunulmaz', not Game(Store(st.d)).finale_due())
    # v1 göçü: v1'de bütün hayatlar bitmiş, finale_seen false → v2'de final sunulur
    s2 = store('s10_v1'); shutil.copyfile(f'{SCR}/gece/probe/saves/v1_all3.json', s2.save)
    d, src = s2.load()
    check('S10', 'v1 "üç hayat bitti, final görülmedi" göçten sonra bilgisi korunur',
          d['profile']['finale_seen'] is False and all(d['profile']['doors'][k]['completed'] for k in ('200_tl', 'son_mektup', 'yanlis_kapi')), src)


# S11 aynı kaydın iki kez göçü
@scenario
def S11_iki_kez_goc():
    for f in sorted(glob.glob(f'{SCR}/faz0/saves/*.json')) + [f'{SCR}/gece/probe/saves/v1_full.json']:
        v1 = json.load(open(f))
        a = v2.migrate(copy.deepcopy(v1)); b = v2.migrate(copy.deepcopy(v1))
        check('S11', f'{os.path.basename(f)}: aynı girdi aynı çıktı', json.dumps(a, sort_keys=True) == json.dumps(b, sort_keys=True))
    st = store('s11'); shutil.copyfile(f'{SCR}/faz0/saves/v1_07_bv_tamam.json', st.save)
    d1, s1 = st.load(); v1copy = open(st.v1, 'rb').read()
    d2, s2 = Store(st.d).load()
    check('S11', 'ikinci açılışta göç yapılmaz', s1.endswith('göç') and s2 == 'save.json', (s1, s2))
    check('S11', 'ikinci açılışta arşiv aynı', json.dumps(d1['archive'], sort_keys=True) == json.dumps(d2['archive'], sort_keys=True))
    # v1 kaydı yeniden yazılırsa (eski sürüm yeniden kuruldu) save.v1.json'ın üstüne yazılmaz
    shutil.copyfile(f'{SCR}/faz0/saves/v1_01_bos.json', st.save)
    d3, s3 = Store(st.d).load()
    check('S11', 'save.v1.json asla üzerine yazılmaz', open(st.v1, 'rb').read() == v1copy)
    check('S11', 'ama göç kopyadan yapıldığı için yeni v1 kaydı yok sayılır: BİLGİ', True,
          f'yüklenen: {s3}; arşiv yaşanış sayısı {sum(len(a["runs"]) for a in d3["archive"].values())}')
    # göç sırasında çökme
    for stage in ('after_v1copy', 'tmp_partial', 'after_tmp', 'after_bak'):
        s4 = store(f's11_{stage}'); shutil.copyfile(f'{SCR}/faz0/saves/v1_05_bv_B_ortasi.json', s4.save)
        orig = open(s4.save, 'rb').read()
        try:
            s4.migrate_file(json.loads(orig), 'save.json', crash=stage)
        except Crash:
            pass
        intact = open(s4.save, 'rb').read() == orig or json.loads(open(s4.save).read()).get('version') == 2
        d, src = Store(s4.d).load()
        check('S11', f'göç {stage} anında çöktü: v1 kaybolmaz, ikinci açılış göçü tamamlar', intact and not validate(d), src)


# S12 eski sürümden yeni sürüme göç (bütün v1 örnekleri)
@scenario
def S12_goc():
    for d_ in V1_DIRS:
        for f in sorted(glob.glob(f'{d_}/*.json')):
            name = os.path.basename(f)
            st = store('s12_' + name); shutil.copyfile(f, st.save)
            raw = open(f, 'rb').read()
            try:
                v1 = json.loads(raw); is_v1 = isinstance(v1, dict) and 'game' in v1
            except Exception:
                is_v1 = False
            d, src = st.load()
            if name == 'c_future.json':
                check('S12', f'{name}: sürüm 99 dosyası salt okunur açılır, üzerine yazılmaz', st.readonly and open(st.save, 'rb').read() == raw, src)
                continue
            if name == 'c_badtypes.json':
                check('S12', f'{name}: türleri bozuk v1: göç reddedilir, save.json ve v1 kopyası değişmez',
                      'göç yok' in src and open(st.save, 'rb').read() == raw and json.loads(open(st.v1).read()) == json.loads(raw), src + ' | ' + '; '.join(st.notes)[:300])
                continue
            errs = validate(d) if isinstance(d, dict) and d.get('version') == 2 else ['v1 olarak kaldı']
            info = f'{src} | ' + ', '.join(f'{s}:{[(r["id"], r["status"], r.get("life") or r.get("origin")) for r in a["runs"]]}' for s, a in d.get('archive', {}).items()) if d.get('version') == 2 else src
            if is_v1:
                check('S12', f'{name}: göç geçerli', not errs, info + ' ' + str(errs[:2]))
                kept = os.path.exists(st.v1) and open(st.v1, 'rb').read() and json.loads(open(st.v1).read()) == v1
                check('S12', f'{name}: v1 kopyası birebir saklı', kept)
                if not errs:
                    pd = d['profile']['doors']; vd = v1['game'].get('door_states', {})
                    check('S12', f'{name}: kapı sayaçları korunur', all(int(vd[k].get('peeks', 0)) == pd[k]['peeks'] and bool(vd[k].get('completed')) == pd[k]['completed'] for k in vd))
                    lf = v1['game'].get('life_flags', {})
                    for s in lf:
                        if s == 'bos_vardiya':
                            u = {}
                            for r in d['archive']['bos_vardiya']['runs']:
                                if r['status'] == 'completed': u.update({k: v for k, v in r['cache']['flags'].items() if v})
                            want = {k for k, v in lf[s].items() if v and k not in ('a_done', 'b_done', 'c_done')}
                            got = {k for k in u if k not in ('a_done', 'b_done', 'c_done', 'k_promised')}
                            check('S12', f'{name}: BV bayrakları (k_promised dışında) korunur', got == want, (sorted(got ^ want)))
                        else:
                            m = find(d, s, d['archive'][s]['memories']['_'])
                            check('S12', f'{name}: {s} bayrakları korunur', {k for k, v in m['cache']['flags'].items() if v} == {k for k, v in lf[s].items() if v})
            else:
                check('S12', f'{name}: okunamayan v1 dosyası saklanır, oyun açılır', any(x.startswith('save.broken') for x in files(st)), src)


json.dump(R, open(f'{RES}/saves.json', 'w'), ensure_ascii=False, indent=1)
fails = [r for r in R if not r['ok']]
for r in R:
    print(('  ok ' if r['ok'] else 'FAIL ') + r['senaryo'] + ' · ' + r['kontrol'] + ('' if r['ok'] else '  ⟶ ' + r['bilgi']))
print(f'\n{len(R)} kontrol, {len(fails)} başarısız')
