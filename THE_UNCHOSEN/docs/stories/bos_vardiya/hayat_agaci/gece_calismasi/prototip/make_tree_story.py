"""Gece prototipi: onaylı Faz 1b yapısını bos_vardiya.json'un GEÇİCİ bir kopyasına uygular.
Proje dosyası yalnızca okunur. Çıktı: proto/data/bos_vardiya.json ve bos_vardiya.tree.json.
Bu bir prototiptir; Faz 1b uygulaması değildir (06_SCENES.md ve bv_build.py kullanılmaz)."""
import json, os, copy, sys
ROOT = '/home/user/new/THE_UNCHOSEN'
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'data')
os.makedirs(OUT, exist_ok=True)
src = json.load(open(f'{ROOT}/data/stories/bos_vardiya.json', encoding='utf-8'))
d = copy.deepcopy(src); N = d['nodes']
P = {'k_promised': True}; NP = {'k_promised': False}
T = {'k_texted': True}; NT = {'k_texted': False}
KAZA_ANY = {'any': [{'all': [P, {'not': T}]}, {'all': [{'not': P}, T]}]}   # 21. belgedeki biçim
FORM = os.environ.get('FORM', 'flat')
# Motorun matches() yalnızca düz VE anlar: kaza = iki düz koşuldan biri
KAZA_FLAT = [{'k_promised': True, 'k_texted': False}, {'k_promised': False, 'k_texted': True}]

# CAT2 (K1'in kartı) + K1b (Ö-1)
k1 = N.pop('K1')
for n in N.values():
    if n.get('next') == 'K1': n['next'] = 'CAT2'
N['CAT2'] = {**{k: v for k, v in k1.items() if k not in ('next', 'type')}, 'type': 'card',
           'left': {'label': 'Koyacağım.', 'next': 'K1b'},
           'right': {'label': 'Bu gece bir şey gönderiyorum.', 'next': 'K1b', 'set': {'k_promised': True}},
           'doc': 'CAT2'}
old = N.pop('K1~2')
N['K1b'] = {**{k: v for k, v in old.items() if k != 'text'}, 'doc': 'K1b', 'text': [
    {'text': '— Koyacağım.', 'if': NP}, {'text': '— Üç yıldır koyacaksın.', 'if': NP},
    {'text': '— Bu gece bir şey gönderiyorum.', 'if': P}, {'text': 'Kaan bir an susar.', 'if': P},
    {'text': '— Uyumuyorum o zaman. Bekliyorum abi.', 'if': P},
    old['text'][2], old['text'][3]]}
# K3 sol etiket (Ö-3′)
N['K3']['left']['label'] = 'Telefon, kask, anahtar, kapı'
# K3a (Ö-2)
N['K3a']['text'] = ['MERT: Geliyorum abi, on beş dakika. Kusura bakma.', 'NURİ: Yavaş gel.',
    {'text': 'Mert Kaan\'a da yazar: *Vardiyada gönderiyorum.*', 'if': P},
    {'text': 'Defterdeki sayfanın fotoğrafını çeker, Kaan\'a da gönderir. Altına bir şey yazmaz.', 'if': NP},
    {'text': 'İki tik. Gri.', 'if': NP},
    'Mert kaskı alır.',
    {'text': 'Telefon elinde titrer. KAAN: Tamam abi. Bekliyorum.', 'if': P}]
# K4 (Ö-3′: metin 19. belge §4.1) + dallanma; K5 ve Kavşak akıştan çıkar (K-52)
b = N['K4']['beats']
kb = [{'text': 'Telefon titrer.', 'if': KAZA_ANY}] if FORM == 'any' else [{'text': 'Telefon titrer.', 'if': c} for c in KAZA_FLAT]
N['K4']['beats'] = b[:3] + kb + b[3:]
N['K4']['next'] = 'K4~dal'
cases = [{'if': KAZA_ANY, 'next': 'B1'}] if FORM == 'any' else [{'if': c, 'next': 'B1'} for c in KAZA_FLAT]
N['K4~dal'] = {'type': 'branch', 'doc': 'K4', 'cases': cases, 'next': 'A0'}
N.pop('K5'); N.pop('K5~hub')
# B1 ortak → CAT3 (Ö-4) → B0 / C0; B0 → B2
N['B1']['next'] = 'CAT3'
N['CAT3'] = {'perspective': 'mert', 'art': 'bv_hospital', 'speaker': 'Hastane, ilk gece', 'type': 'card', 'doc': 'CAT3',
    'text': ['Kapının altından koridorun ışığı sızıyor. Bir sedye geçiyor; tekerleklerinden biri gıcırdıyor.',
             'Bacağı ağır, kımıldamıyor. Çantası sandalyede.',
             'Uyku gelmiyor. Aklında defterdeki satır: *masada başka biri.*'],
    'left': {'label': 'Kapının arkasını düşün', 'next': 'B0'}, 'right': {'label': 'Odayı dinle', 'next': 'C0'}}
N['B0']['next'] = 'B2'
# B9 (Ö-5‴ b)
t = N['B9~2']['text']
N['B9~2']['text'] = t[:5] + ['— Bir aylık avans verebilir misiniz?', '— Veririm. Bordroya yazıyorum.',
    'Taksitler doksan gün dolmadan kapanacak; eve ihtarname gelmeyecek, annesi öğrenmeyecek.'] + t[5:]
# Liste B14c/d/e (Ö-6) — B14a~2 ve B14b~3'ten sonra, B15'ten önce
for k in ('B14a~2', 'B14b~3'):
    assert N[k]['next'] == 'B15'; N[k]['next'] = 'B14c'
N['B14c'] = {'perspective': 'derya', 'art': 'bv_lobby_empty', 'speaker': 'Dördüncü hafta', 'type': 'card', 'doc': 'B14c',
    'text': ['Çeviri bu hafta yayınevine gidiyor. Derya gündüz şubede, gece masada.',
             'Otel Lale\'nin maaş listesi şubeye gelir. Bir satırda: *KILIÇ, DERYA. Gece resepsiyonisti.*',
             'Banu Hanım listeyi onun masasına bırakır.', '— Bu sen misin? Yanlışlıksa düzelttir.'],
    'left': {'label': '"Hallettim."', 'next': 'B14d'},
    'right': {'label': '"Benim. Geceleri orada çalışıyorum."', 'next': 'B14e', 'set': {'d_b_owned': True}}}
N['B14d'] = {'perspective': 'derya', 'art': 'bv_lobby_empty', 'type': 'text', 'doc': 'B14d', 'next': 'B15',
    'text': ['— Hallettim.', 'Banu Hanım listeyi alır, gider.', 'Annesine de böyle diyor. Kelime ağzına kolay geliyor.',
             'Cuma gecesi çeviriyi gönderir. Otuz sayfa.', 'Yalan bir hafta tutacak.']}
N['B14e'] = {'perspective': 'derya', 'art': 'bv_lobby_empty', 'type': 'text', 'doc': 'B14e', 'next': 'B15',
    'text': ['— Benim. Geceleri orada çalışıyorum.', 'Banu Hanım listeye bakar, sonra Derya\'ya.',
             '— Kural belli. Ay sonuna kadar tek iş.', '— Biliyorum.', 'Cuma gecesi çeviriyi gönderir. Otuz sayfa.',
             'Bankada saklayacak bir şeyi kalmadı.']}
# B18 (Ö-7) — kurulum satırı, "ikinci kez uyardı"dan sonra
t = N['B18~2']['text']; i = next(j for j, x in enumerate(t) if isinstance(x, str) and 'ikinci kez' in x)
N['B18~2']['text'] = t[:i + 1] + [{'text': 'Banu Hanım\'ın verdiği süre ay sonunda doluyor.', 'if': {'d_b_owned': True}},
    {'text': 'Banu Hanım listeyi yeniden masasına bıraktı. Bu kez bir şey sormadı.', 'if': {'d_b_owned': False}}] + t[i + 1:]
# F4 (Ö-7) — "Ekran" satırından sonra
t = N['F4']['text']; i = next(j for j, x in enumerate(t) if isinstance(x, dict) and str(x.get('text', '')).startswith('Ekran'))
N['F4']['text'] = t[:i + 1] + [{'text': 'Bankaya adını kendisi söyledi.', 'if': {'d_b_owned': True}},
    {'text': 'Bankaya adını bir liste söyledi.', 'if': {'d_b_owned': False}}] + t[i + 1:]
# Kolların sonu: Kavşak'a dönen düğümler yaşanışın sonuna gider
ends = {}
for k, n in list(N.items()):
    if n.get('next') == 'K5~hub':
        kol = k[0]; n['next'] = f'END_{kol}'; ends.setdefault(kol, []).append(k)
for kol in ends:
    N[f'END_{kol}'] = {'type': 'ending', 'doc': f'END_{kol}', 'lines': [], 'closing': ''}
# kapsam denetimi: kimse silinen düğümlere gitmesin
def targets(n):
    t = n.get('type'); out = []
    if t == 'card':
        for s in ('left', 'right'):
            out.append(n[s].get('next')); out += [v.get('next') for v in n[s].get('variants', []) if v.get('next')]
    elif t == 'branch': out += [c['next'] for c in n['cases']] + [n.get('next')]
    elif t == 'hub': out += [o['next'] for o in n['options']] + [n.get('next')]
    elif t != 'ending': out.append(n.get('next'))
    return [x for x in out if x]
bad = [(k, x) for k, n in N.items() for x in targets(n) if x not in N]
assert not bad, bad
json.dump(d, open(f'{OUT}/bos_vardiya' + ('' if FORM == 'flat' else '_anyform') + '.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
tree = {
  'id': 'bos_vardiya',
  'forks': {'CAT2': {'tier': 'root'}, 'K3': {'tier': 'root'}, 'CAT3': {'tier': 'root'},
            'A2': {'tier': 'life'}, 'B13': {'tier': 'point'}, 'C13': {'tier': 'point'}},
  'default_tier': 'twig',
  'kols': {'A': {'title': 'FREN', 'via_any': [{'CAT2': 'left', 'K3': 'left'}, {'CAT2': 'right', 'K3': 'right'}]},
           'B': {'title': 'EKRAN', 'via_any': [{'CAT2': 'left', 'K3': 'right', 'CAT3': 'left'}, {'CAT2': 'right', 'K3': 'left', 'CAT3': 'left'}]},
           'C': {'title': 'EV', 'via_any': [{'CAT2': 'left', 'K3': 'right', 'CAT3': 'right'}, {'CAT2': 'right', 'K3': 'left', 'CAT3': 'right'}]}},
  'lives': {'A_TAKSI': {'kol': 'A', 'via': {'A2': 'right'}}, 'A_ARABA': {'kol': 'A', 'via': {'A2': 'left'}},
            'B': {'kol': 'B'}, 'C': {'kol': 'C'}},
  'ends': {f'END_{k}': k for k in ends},
  'finale': {'start': 'F0', 'requires': ['A', 'B', 'C'],
             'compose': {'A': ['a_', 'd_a_'], 'B': ['b_', 'd_b_'], 'C': ['c_', 'd_c_']}},
}
json.dump(tree, open(f'{OUT}/bos_vardiya.tree.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('nodes', len(src['nodes']), '->', len(N), '| kol sonları', ends)
