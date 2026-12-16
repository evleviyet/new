"""Gece prototipi: v2 kaydı üzerinde oyun akışı (yaşanış başlat, karar, iç hikâye, bitir,
buradan yeniden yaşa, final). Her karardan sonra kayıt yazılır (bugünkü oyun gibi).
Her yazımdan önce tamamlanmış yaşanışların değişmediği denetlenir."""
import copy, random, json
import v2
def _t(ctx, e):
    r = v2.L.resolve(ctx, e)
    return r[0] if r else ''
from v2 import L, FACTS, STORIES, Run, replay, chain, find, new_run, complete, validate, archive_unchanged

INNER_GATE = {  # 0.2 §10.3 (K-16): kapı, o kartın kararından sonra yapılır
    'yanlis_kapi': lambda r: any(n == 'B13' for n, _ in r.log),
    '200_tl': lambda r: any(n == 'B16' for n, _ in r.log),
    'son_mektup': lambda r: 'B17' in r.reached and r.node != 'B17' and bool(r.flags.get('b_used') or r.flags.get('b_heard')),
}


class Game:
    def __init__(self, store, seed=1):
        self.store = store
        self.save, self.source = store.load()
        self.prev = copy.deepcopy(self.save)
        self.rng = random.Random(seed)
        self.live = {}            # oturum sırası -> Run (bellekte)
        self.writes = 0
        self.violations = []

    # ---- kayıt
    def commit(self, crash=None):
        bad = archive_unchanged(self.prev, self.save)
        if bad: self.violations.append(('arşiv değişti', bad))
        self.store.write(self.save, crash=crash, prev=self.prev)
        self.prev = copy.deepcopy(self.save); self.writes += 1

    # ---- yaşanış
    def start(self, sid, parent=None, at=None, ctx=None):
        a = self.save['archive'].get(sid)
        log, fork = [], None
        if parent is not None:
            p = find(self.save, sid, parent)
            log = [list(x) for x in p['log'][:at]]; fork = {'at': at, 'node': p['log'][at][0]}
        run = new_run(self.save, sid, parent=parent, fork=fork, log=log)
        if ctx is not None: run['ctx'] = ctx
        inh = v2.run_context(self.save, run)[0] if sid != 'bos_vardiya' else {}
        q, err = replay(sid, [tuple(x) for x in log], inh, settle=False)
        assert not err, err
        q.log = [list(x) for x in log]
        if sid == 'bos_vardiya' and log: run['kol'] = v2.kol_of(log)
        self.save['sessions'].append({'story': sid, 'run': run['id'], 'mode': 'play', 'node': q.node,
                                      'paused_at': None, 'parent_run': None})
        self.live[len(self.save['sessions']) - 1] = q
        self.commit()
        return run

    def resume(self):
        """Uygulama yeniden açıldı: oturumlar günlükten kurulur."""
        self.live = {}
        for i, s in enumerate(self.save['sessions']):
            if s['mode'] != 'play': continue
            run = find(self.save, s['story'], s['run'])
            q, err = replay(s['story'], [tuple(x) for x in run['log']], v2.run_context(self.save, run)[0], settle=False)
            assert not err, err
            q.log = [list(x) for x in run['log']]
            ch = chain(q)
            assert s['node'] in ch, ('D-8', s['node'], ch)
            while q.node != s['node']: q.enter(q.cur()['next'])
            self.live[i] = q

    def top(self):
        i = len(self.save['sessions']) - 1
        return i, self.save['sessions'][i], self.live[i], find(self.save, self.save['sessions'][i]['story'], self.save['sessions'][i]['run'])

    def step(self, side=None):
        """Bir ekran: metinse ilerle, kartsa karar ver. Her adımda kayıt yazılır."""
        i, s, q, run = self.top()
        t = q.cur().get('type')
        if t == 'ending': return 'ending'
        if t == 'card':
            side = side or self.rng.choice(['left', 'right'])
            q.choose(side); run['log'] = [list(x) for x in q.log]
        else:
            q.enter(q.cur()['next'])
        s['node'] = q.node
        if run['story'] == 'bos_vardiya' and run['kol'] is None: run['kol'] = v2.kol_of(run['log'])
        self.commit()
        return q.cur().get('type')

    def play_to_end(self, choices=None, inner=(), max_steps=5000, crash_at_step=None):
        choices = dict(choices or {})
        for n in range(max_steps):
            i, s, q, run = self.top()
            if q.cur().get('type') == 'ending': return self.finish()
            if run['story'] == 'bos_vardiya' and len(self.save['sessions']) == 1:
                for door in inner:
                    if door not in run['inner'] and INNER_GATE[door](q):
                        self.play_inner(door)
            side = choices.get(q.node) if q.cur().get('type') == 'card' else None
            if crash_at_step is not None and n == crash_at_step:
                raise v2.Crash('adım')
            self.step(side)
        raise RuntimeError('bitmedi')

    def play_inner(self, door, choices=None):
        i, s, q, outer = self.top()
        s['paused_at'] = f'game:{door}'
        ctx = {d: rid for d, rid in outer['inner'].items()}   # K-49: yalnızca bu Mert yaşanışı
        run = self.start(door, ctx=ctx)
        self.save['sessions'][-1]['parent_run'] = f'bos_vardiya#{outer["id"]}'
        inner = self.play_to_end(choices)
        outer['inner'][door] = inner['id']
        s['paused_at'] = None
        self.commit()
        return inner

    def finish(self):
        i, s, q, run = self.top()
        done = complete(self.save, run, q)
        self.save['sessions'].pop(); self.live.pop(i)
        if run['story'] == 'bos_vardiya' or not self.save['sessions']:
            self.save['profile']['pending_epilogue'] = True
        self.commit()
        return done

    # ---- final
    def finale_due(self):
        return v2.finale_ready(self.save) and not self.save['profile']['finale_seen']

    def finale_texts(self, memories=None):
        a = self.save['archive']['bos_vardiya']
        if memories: a = dict(a, memories=dict(a['memories'], **memories))
        flags = v2.finale_flags(dict(self.save, archive=dict(self.save['archive'], bos_vardiya=a)))
        r = Run(STORIES['bos_vardiya'], flags); r.enter(v2.TREE['finale']['start'])
        texts = []
        while True:
            n = r.cur(); t = n.get('type')
            if t == 'interlude': txt = ' / '.join(_t(r.ctx, b) for b in n.get('beats', []))
            elif t == 'ending': txt = ' / '.join(_t(r.ctx, l) for l in n.get('lines', []))
            else: txt = _t(r.ctx, {'text': n.get('text', ''), 'variants': n.get('variants', [])})
            texts.append((r.node, txt))
            if t in ('ending',) or not n.get('next'): break
            if t == 'card': r.choose('left')
            else: r.enter(n['next'])
        return flags, texts
