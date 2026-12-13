/* Basılı Tut — kasaba (town.js)
   Semtleri birbirine bağlayan yerleşim: ışıklı patikalar, geceleri yanan fenerler,
   semtler arası teleferik ve her yavruya köyde küçük bir kulübe.
   API: BT.town = { roads(), lamps(), huts(), stations(), car(), hutOf(id), debug } */
(function () {
'use strict';
const BT = window.BT; if (!BT || !BT.util) return;
const { clamp, lerp, U, hsla, softPick } = BT.util;
const L = BT.learn, W = BT.world, V = BT.view;
const TAU = Math.PI * 2;

// roads are built from the village outwards
const ROADS = [{ id: 'kb', a: 'koy', b: 'bahce' }, { id: 'kp', a: 'koy', b: 'park' }, { id: 'po', a: 'park', b: 'oyun' }];
const LAMP_GAP = 190, MAXH = 6, CAR_V = 115, SAG = 24, HANG = 30, SEQ = [0, 1, 2, 1];

const S = {
  roads: {}, lamps: [], huts: [],
  cable: { prog: 0, love: 0, hue: 200 },
  car: { x: NaN, seq: 1, tgt: 1, dwell: 2, at: 0, call: null, vx: 0, rider: null },
  sparks: [], tick: 0, useT: 0, seedHuts: false, geoT: -9, geo: null
};
for (const d of ROADS) S.roads[d.id] = { id: d.id, prog: 0, love: 0, use: 0, deco: 0, nl: 0, hue: 200 };

// ---------------------------------------------------------------- helpers
const C = () => BT.creature;
const H = x => { let h = NaN; try { h = BT.terrain?.heightAt?.(x); } catch (_) {} return Number.isFinite(h) ? h : 0; };
const waterY = x => { let w = null; try { w = BT.terrain?.waterAt?.(x); } catch (_) {} return Number.isFinite(w) ? w : null; };
const roadY = x => { const g = H(x), w = waterY(x); return w !== null && w < g - 1 ? w - 5 : g + 3; };
const hueNow = () => { let h = NaN; try { h = BT.creatureLook?.hue?.(); } catch (_) {} return Number.isFinite(h) ? h : 200; };
const center = k => { const v = BT.land?.center?.(k); return Number.isFinite(v) ? v : ({ koy: 0, bahce: -900, park: 900, oyun: 1800 }[k] || 0); };
const nightK = () => {
  let l = NaN; try { l = BT.sky?.light?.(); } catch (_) {}
  if (Number.isFinite(l)) return clamp((0.45 - l) / 0.3, 0, 1);
  try { return BT.sky?.isNight?.() ? 1 : 0; } catch (_) { return 0; }
};
const warm = o => { try { return !!L?.warm?.(o); } catch (_) { return false; } };
const expr = (n, d = 0) => { try { const v = L?.expr?.(n, d); return Number.isFinite(v) ? v : d; } catch (_) { return d; } };
const event = (k, g, t) => { try { L?.event?.(k, g, t); } catch (_) {} };
const emit = (n, d) => { try { BT.bus?.emit?.(n, d); } catch (_) {} };
const visible = (a, b, pad = 80) => { try { return V.visible(a, b, pad); } catch (_) { return true; } };
const r2 = v => Math.round((+v || 0) * 100) / 100, r3 = v => Math.round((+v || 0) * 1000) / 1000;
const num = (v, d = 0) => Number.isFinite(+v) ? +v : d;
const express = (e, s) => { try { BT.creatureLook?.express?.(e, s); } catch (_) {} };

function roadEnds(d) { return [center(d.a), center(d.b)]; }
function pavedEnd(d) { const [a, b] = roadEnds(d), r = S.roads[d.id]; return a + (b - a) * r.prog; }
function stationXs() { return [(center('bahce') + center('koy')) / 2, (center('koy') + center('park')) / 2, (center('park') + center('oyun')) / 2]; }
const cableBuilt = () => S.cable.prog >= 1;
function kidsAlive() { let ks = []; try { ks = BT.kin?.list?.() || []; } catch (_) {} return ks.filter(k => k && k.state !== 'ascend' && Number.isFinite(k.x)); }
function color(hue, a, isWarm, l = 66) { return isWarm ? `rgba(255,${l > 70 ? 205 : 179},${l > 70 ? 130 : 71},${a})` : hsla(hue, 90, l, a); }

// ---------------------------------------------------------------- cable geometry (cached, terrain can be sculpted)
function geometry() {
  if (S.geo && W.t - S.geoT < 1.5) return S.geo;
  const xs = stationXs(), tops = xs.map(x => H(x) - 210);
  for (let i = 0; i < 2; i++) {
    let lift = 0;
    for (let j = 1; j < 16; j++) {
      const t = j / 16, x = lerp(xs[i], xs[i + 1], t), y = lerp(tops[i], tops[i + 1], t) + SAG * 4 * t * (1 - t);
      lift = Math.max(lift, y + HANG + 60 - H(x));
    }
    if (lift > 0) { tops[i] -= lift; tops[i + 1] -= lift; }
  }
  S.geo = { xs, tops }; S.geoT = W.t;
  return S.geo;
}
function cableY(x) {
  const { xs, tops } = geometry();
  const i = x < xs[1] ? 0 : 1, t = clamp((x - xs[i]) / ((xs[i + 1] - xs[i]) || 1), 0, 1);
  return lerp(tops[i], tops[i + 1], t) + SAG * 4 * t * (1 - t);
}
const cableEnd = () => { const xs = stationXs(); return lerp(xs[0], xs[2], S.cable.prog); };

// ---------------------------------------------------------------- lamps & huts
function spawnLamps(d) {
  const r = S.roads[d.id], [a, b] = roadEnds(d), dir = Math.sign(b - a) || 1, len = Math.abs(b - a), done = len * r.prog;
  while (true) {
    const off = LAMP_GAP / 2 + r.nl * LAMP_GAP;
    if (off > len - 60 || off > done) break;
    r.nl++;
    const x = a + dir * off;
    if ((BT.land?.busy?.(x - 4, x + 12, 'town') || 0) > 0) continue;
    if (S.huts.some(h => Math.abs(h.x - x) < 26)) continue;
    const lamp = { x, r: d.id, lit: false, love: 0, hue: hueNow(), _g: 0, _f: 1 };
    S.lamps.push(lamp);
    emit('built', { kind: 'fener', id: 'fener:' + S.lamps.length, x, y: H(x) - 44, hue: lamp.hue });
  }
}
function lampHead(l) { return [l.x + 9, H(l.x) - 44]; }
function hutSpot() {
  const c = center('koy'), half = (BT.land?.half?.('koy') || 378) * 0.95;
  const lampXs = [];
  for (const d of ROADS) { if (d.a !== 'koy') continue; const [a, b] = roadEnds(d), dir = Math.sign(b - a) || 1; for (let i = 0; i < 3; i++) lampXs.push(a + dir * (LAMP_GAP / 2 + i * LAMP_GAP)); }
  const ok = x => (BT.land?.busy?.(x - 20, x + 20, 'town') || 0) === 0 && !S.huts.some(h => Math.abs(h.x - x) < 40) &&
    !lampXs.some(lx => lx > x - 26 && lx < x + 20) && waterY(x) === null;
  for (const start of [170, 60]) for (let d = start; d <= half; d += 19) for (const s of [1, -1]) { const x = c + s * d; if (ok(x)) return x; }
  return null;
}
function hutsNeeded() { return Math.min(MAXH, kidsAlive().length) > S.huts.length; }
function assignHuts() {
  const ks = kidsAlive(), ids = new Set(ks.map(k => k.id));
  for (const h of S.huts) if (h.kid && !ids.has(h.kid)) h.kid = 0;
  for (const k of ks) {
    if (S.huts.some(h => h.kid === k.id)) continue;
    const free = S.huts.find(h => !h.kid && h.prog >= 1);
    if (free) free.kid = k.id; else break;
  }
}
function kidById(id) { return id ? kidsAlive().find(k => k.id === id) || null : null; }

// ---------------------------------------------------------------- sparks
function spark(x, y, hue, n = 1, sp = 60) {
  for (let i = 0; i < n && S.sparks.length < 40; i++) {
    const a = Math.random() * TAU, v = sp * (0.4 + Math.random());
    S.sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 20, life: 1, hue });
  }
}

// ---------------------------------------------------------------- the cable car
function updateCar(dt) {
  const car = S.car, xs = stationXs();
  if (!cableBuilt()) return;
  if (!Number.isFinite(car.x)) { car.x = xs[0]; car.at = 0; car.dwell = 2; car.seq = 0; car.tgt = 1; }
  if (car.call !== null && car.call !== car.at) car.tgt = car.call;
  if (car.dwell > 0) {
    car.dwell -= dt; car.vx = 0;
    if (car.call !== null && car.call === car.at) { car.dwell = Math.max(car.dwell, 0.2); return; }
    if (car.dwell > 0) return;
    if (car.call === null) { car.seq = (car.seq + 1) % SEQ.length; car.tgt = SEQ[car.seq]; if (car.tgt === car.at) { car.seq = (car.seq + 1) % SEQ.length; car.tgt = SEQ[car.seq]; } }
    car.at = -1;
  }
  const tx = xs[car.tgt], d = tx - car.x;
  if (Math.abs(d) < 1) {
    car.x = tx; car.at = car.tgt; car.vx = 0;
    car.dwell = car.call === null ? 3 + Math.random() * 2 : 0.6;
    if (car.call === null) { const i = SEQ.indexOf(car.at); if (i >= 0) car.seq = i; }
    if (visible(tx - 30, tx + 30)) emit('hit', { kind: 'tasit', x: tx, y: cableY(tx), hue: S.cable.hue, strength: 0.2 });
    return;
  }
  const v = Math.min(CAR_V, 18 + Math.abs(d) * 1.4) * Math.sign(d), step = clamp(v * dt, -Math.abs(d), Math.abs(d));
  car.x += step; car.vx = step / (dt || 1);
}
const carY = () => cableY(S.car.x) + HANG;

// ---------------------------------------------------------------- jobs (what the builder activity does next)
function nextJob() {
  if (hutsNeeded()) return { k: 'hut' };
  for (const d of ROADS) if (S.roads[d.id].prog < 1) return { k: 'road', d };
  if (!cableBuilt() && ROADS.filter(d => S.roads[d.id].prog >= 1).length >= 2) return { k: 'cable' };
  const open = ROADS.filter(d => S.roads[d.id].deco < 3);
  if (open.length) return { k: 'deco', d: softPick(open, d => 1 + S.roads[d.id].love + S.roads[d.id].use / 300) };
  return null;
}

const actBuild = {
  id: 'kasaba.yap', prior: 0.12, tags: ['yapma'], maxTime: 34,
  score(c) {
    const j = nextJob(); if (!j) return 0;
    const base = j.k === 'deco' ? 0.28 : j.k === 'hut' ? 0.9 : 0.7;
    return base * (0.6 + 0.8 * U(expr('kasaba:yap', 0))) * (nightK() > 0.5 ? 0.6 : 1);
  },
  start(c) {
    const j = nextJob(); if (!j) return null;
    const s = { j, ph: 'go', t: 0 };
    if (j.k === 'hut') {
      const x = hutSpot(); if (x === null) return null;
      s.hut = { x, prog: 0, kid: 0, love: 0, hue: hueNow() }; S.huts.push(s.hut);
    } else if (j.k === 'road') { const r = S.roads[j.d.id]; if (r.prog <= 0) r.hue = hueNow(); }
    else if (j.k === 'cable') { if (S.cable.prog <= 0) S.cable.hue = hueNow(); }
    else if (j.k === 'deco') { const [a, b] = roadEnds(j.d); s.from = Math.abs(c.x - a) < Math.abs(c.x - b) ? a : b; s.to = s.from === a ? b : a; s.prog = 0; }
    return s;
  },
  update(s, dt) {
    const c = C(); s.t += dt; c.mode = 'fly';
    const j = s.j;
    if (j.k === 'road') {
      const d = j.d, r = S.roads[d.id], [a, b] = roadEnds(d), dir = Math.sign(b - a) || 1, len = Math.abs(b - a) || 1;
      const xe = pavedEnd(d);
      if (s.ph === 'go') { if (c.flyTo(xe, roadY(xe) - 26, dt, 1)) s.ph = 'pave'; return false; }
      const tx = xe + dir * 40;
      c.flyTo(tx, roadY(tx) - 22, dt, 0.32);
      const reach = clamp(((c.x - a) * dir) / len, 0, 1);
      if (reach > r.prog) r.prog = Math.min(reach, r.prog + dt * 55 / len, 1);
      spawnLamps(d);
      event('kasaba:yol:' + d.id, { 'kasaba:yol': 1 }, r);
      if (Math.random() < dt * 14) spark(pavedEnd(d), roadY(pavedEnd(d)), r.hue, 1, 40);
      if (r.prog >= 1) { r.prog = 1; spawnLamps(d); emit('built', { kind: 'yol', id: 'yol:' + d.id, x: b, y: roadY(b), hue: r.hue }); express('joy', 0.6); return true; }
      return false;
    }
    if (j.k === 'cable') {
      const xs = stationXs(), xe = cableEnd(), len = Math.abs(xs[2] - xs[0]) || 1;
      if (s.ph === 'go') { if (c.flyTo(xe, cableY(xe) - 10, dt, 1)) s.ph = 'pull'; return false; }
      const tx = xe + 40;
      c.flyTo(tx, cableY(tx) - 8, dt, 0.4);
      const reach = clamp((c.x - xs[0]) / len, 0, 1);
      if (reach > S.cable.prog) S.cable.prog = Math.min(reach, S.cable.prog + dt * 80 / len, 1);
      event('kasaba:ip', { 'kasaba:tasit': 1 }, S.cable);
      if (Math.random() < dt * 10) { const x = cableEnd(); spark(x, cableY(x), S.cable.hue, 1, 30); }
      if (S.cable.prog >= 1) {
        S.cable.prog = 1; S.car.x = xs[2]; S.car.at = 2; S.car.dwell = 2; S.car.seq = 2; S.car.tgt = 1;
        emit('built', { kind: 'tasit', id: 'teleferik', x: xs[1], y: cableY(xs[1]), hue: S.cable.hue });
        spark(xs[2], cableY(xs[2]) + HANG, S.cable.hue, 12, 90); express('joy', 0.8);
        return true;
      }
      return false;
    }
    if (j.k === 'hut') {
      const h = s.hut; if (!S.huts.includes(h)) return true;
      const g = H(h.x);
      if (s.ph === 'go') { if (c.flyTo(h.x, g - 40, dt, 1)) s.ph = 'make'; return false; }
      const a = s.t * 3.2;
      c.flyTo(h.x + Math.cos(a) * 22, g - 22 + Math.sin(a) * 14, dt, 0.5);
      h.prog = Math.min(1, h.prog + dt / 6);
      event('kasaba:kulube:' + S.huts.indexOf(h), { 'kasaba:kulube': 1 }, h);
      if (Math.random() < dt * 8) spark(h.x + (Math.random() - 0.5) * 26, g - 30 * Math.random(), h.hue, 1, 30);
      if (h.prog >= 1) { assignHuts(); emit('built', { kind: 'kulube', id: 'kulube:' + S.huts.length, x: h.x, y: g, hue: h.hue }); express('joy', 0.5); return true; }
      return false;
    }
    if (j.k === 'deco') {
      const r = S.roads[j.d.id];
      if (s.ph === 'go') { if (c.flyTo(s.from, roadY(s.from) - 40, dt, 1)) s.ph = 'run'; return false; }
      const len = Math.abs(s.to - s.from) || 1;
      s.prog = Math.min(1, s.prog + dt * 70 / len);
      const x = lerp(s.from, s.to, s.prog);
      c.flyTo(x, roadY(x) - 34 + Math.sin(s.t * 5) * 10, dt, 0.6);
      event('kasaba:sus:' + j.d.id, { 'kasaba:sus': 1, 'kasaba:yol': 0.3 }, r);
      if (Math.random() < dt * 10) spark(c.x, roadY(c.x) - 6, r.hue + 30, 1, 25);
      if (s.prog >= 1) { r.deco = Math.min(3, r.deco + 1); emit('built', { kind: 'yol', id: 'yol:' + j.d.id, x: s.to, y: roadY(s.to), hue: r.hue, deco: r.deco }); return true; }
      return false;
    }
    return true;
  },
  end(s) {
    // an unfinished hut whose builder left keeps its progress; an empty start is removed
    if (s?.hut && s.hut.prog < 0.05) S.huts = S.huts.filter(h => h !== s.hut);
  }
};

const actLamps = {
  id: 'kasaba.fener', prior: 0.15, tags: ['bakım'], maxTime: 30, keep: true,
  score(c) {
    if (nightK() < 0.25) return 0;
    const n = S.lamps.filter(l => !l.lit && Math.abs(l.x - c.x) < 1000).length;
    return n ? (0.9 + 0.5 * U(expr('kasaba:fener', 0))) * Math.min(1, 0.5 + n * 0.15) : 0;
  },
  start(c) {
    const q = S.lamps.filter(l => !l.lit && Math.abs(l.x - c.x) < 1000).sort((a, b) => Math.abs(a.x - c.x) - Math.abs(b.x - c.x)).slice(0, 7);
    // light them in a walk, not back and forth
    if (q.length > 1) { const first = q[0].x; q.sort((a, b) => (a.x - first) * Math.sign(q[1].x - first || 1) - (b.x - first) * Math.sign(q[1].x - first || 1)); }
    return q.length ? { q, i: 0, pause: 0, t: 0 } : null;
  },
  update(s, dt) {
    const c = C(); c.mode = 'fly'; s.t += dt;
    if (s.pause > 0) { s.pause -= dt; c.flyTo(c.x, c.y - 4, dt, 0.2); return false; }
    const l = s.q[s.i]; if (!l) return true;
    if (l.lit) { s.i++; return s.i >= s.q.length; }
    const [hx, hy] = lampHead(l);
    if (c.flyTo(hx, hy - 16, dt, 1)) {
      l.lit = true; l._f = 1; l.hue = hueNow();
      event('kasaba:fener:' + Math.round(l.x), { 'kasaba:fener': 1 }, l);
      spark(hx, hy, l.hue, 8, 70);
      try { BT.audio?.play?.('bell', l.hue, 0.35, hx); } catch (_) {}
      s.pause = 0.45; s.i++;
      return false;
    }
    return false;
  },
  end() {}
};

function grabKids(s, c) {
  const ks = kidsAlive().filter(k => !k.lock && !k.sleep && Math.hypot(k.x - c.x, k.y - c.y) < 420);
  ks.sort((a, b) => (b.love || 0) - (a.love || 0));
  s.kids = ks.slice(0, 2).map((k, i) => {
    k.lock = s; k.state = 'romp'; k.sleep = false; k.style = 'held'; k.vx = k.vy = 0; k.joy = 1;
    return { k, side: i ? 1 : -1, bx: k.x, by: k.y, t: 0 };
  });
}
function releaseKids(s) {
  for (const e of s.kids || []) {
    const k = e.k;
    if (k && k.lock === s) { k.lock = null; k.style = 'float'; k.state = 'follow'; k.think = 0.8; k.noGravity = true; }
  }
  s.kids = [];
}
const actRide = {
  id: 'kasaba.teleferik', prior: 0.12, tags: ['oyun', 'keşif'], maxTime: 55,
  score(c) {
    if (!cableBuilt() || S.car.rider) return 0;
    const xs = stationXs(), d = Math.min(...xs.map(x => Math.abs(x - c.x)));
    return d < 750 ? 0.5 * (0.6 + 0.8 * U(expr('kasaba:tasit', 0))) : 0;
  },
  start(c) {
    if (!cableBuilt() || S.car.rider) return null;
    const xs = stationXs(); let st = 0;
    for (let i = 1; i < 3; i++) if (Math.abs(xs[i] - c.x) < Math.abs(xs[st] - c.x)) st = i;
    S.car.call = st;
    return { ph: 'wait', st, dest: -1, t: 0, kids: [], side: c.x < xs[st] ? -1 : 1 };
  },
  update(s, dt) {
    const c = C(), car = S.car, xs = stationXs(); s.t += dt;
    if (!cableBuilt()) return true;
    const sx = xs[s.st];
    if (s.ph === 'wait') {
      c.mode = 'fly';
      const wy = cableY(sx) + HANG;
      c.flyTo(sx + s.side * 46, wy + Math.sin(s.t * 2.4) * 6, dt, 1);
      if (car.at === s.st && car.dwell > 0 && Math.abs(c.x - sx) < 70) {
        s.ph = 'ride'; car.rider = s;
        const others = [0, 1, 2].filter(i => i !== s.st);
        s.dest = softPick(others, i => 0.5 + Math.abs(xs[i] - sx) / 900);
        car.call = s.dest; car.dwell = 0.7; grabKids(s, c);
      } else if (s.t > 28) return true;
      return false;
    }
    if (s.ph === 'ride') {
      const cy = carY();
      c.mode = 'scripted'; c.x = car.x; c.y = cy - 1; c.vx = car.vx; c.vy = 0;
      c.heading = car.vx > 1 ? -0.15 : car.vx < -1 ? Math.PI + 0.15 : c.heading;
      for (const e of s.kids) {
        e.t = Math.min(1, e.t + dt * 1.6);
        const k = e.k, tx = car.x + e.side * 13, ty = cy + 6 - Math.abs(Math.sin(W.t * 3 + e.side)) * 2;
        k.x = lerp(e.bx, tx, e.t * e.t * (3 - 2 * e.t)); k.y = lerp(e.by, ty, e.t * e.t * (3 - 2 * e.t)) - Math.sin(e.t * Math.PI) * 30;
        k.vx = car.vx; k.vy = 0; k.lookAt = null;
      }
      event('kasaba:teleferik', { 'kasaba:tasit': 1 }, S.cable);
      if (car.at === s.dest && car.dwell > 0) {
        s.ph = 'off'; s.t = 0; c.mode = 'fly'; car.rider = null; car.call = null;
        for (const e of s.kids) { const k = e.k; k.style = 'float'; k.tx = xs[s.dest] + e.side * (30 + 20 * Math.random()); k.ty = H(k.tx) - 14; k.spd = 140; k.noGravity = true; }
        express('joy', 0.7);
      }
      return false;
    }
    // off: drift down to the ground beside the pylon
    const dx = xs[s.dest];
    c.flyTo(dx + 50, H(dx + 50) - 70, dt, 0.7);
    return s.t > 2.2;
  },
  end(s) {
    if (!s) return;
    if (S.car.rider === s) S.car.rider = null;
    if (S.car.call !== null && (s.ph !== 'ride' || S.car.call === s.dest || S.car.call === s.st)) S.car.call = null;
    releaseKids(s);
  }
};

// ---------------------------------------------------------------- update
function update(dt) {
  S.tick += dt;
  if (S.seedHuts) seedHuts();
  updateCar(dt);
  const nk = nightK();
  // lamps: lit ones glow at night, go out by themselves in the morning; much-loved ones light themselves
  let light = 1; try { light = num(BT.sky?.light?.(), 1); } catch (_) {}
  for (const l of S.lamps) {
    if (l.lit && light > 0.65) l.lit = false;
    if (!l.lit && nk > 0.6 && l.love > 1.5 && Math.random() < dt * 0.15) { l.lit = true; l._f = 1; }
    l._g += ((l.lit ? nk : 0) - l._g) * Math.min(1, dt * 2.5);
    if (l._f > 0) l._f = Math.max(0, l._f - dt * 1.5);
    if (l._warm) l._warm = Math.max(0, l._warm - dt);
  }
  for (const r of Object.values(S.roads)) if (r._warm) r._warm = Math.max(0, r._warm - dt);
  for (const h of S.huts) if (h._warm) h._warm = Math.max(0, h._warm - dt);
  if (S.cable._warm) S.cable._warm = Math.max(0, S.cable._warm - dt);
  // roads that get used grow wider
  S.useT += dt;
  if (S.useT > 0.5) {
    S.useT = 0;
    const c = C();
    for (const d of ROADS) {
      const r = S.roads[d.id]; if (r.prog <= 0) continue;
      const [a] = roadEnds(d), e = pavedEnd(d), lo = Math.min(a, e), hi = Math.max(a, e);
      if (c && c.x > lo && c.x < hi && c.y > roadY(c.x) - 120 && Math.abs(c.vx) > 20) r.use = Math.min(5000, r.use + 0.5);
      for (const k of kidsAlive()) if (k.x > lo && k.x < hi && k.y > roadY(k.x) - 60) r.use = Math.min(5000, r.use + 0.1);
    }
    if (S.tick % 2 < 0.5) assignHuts();
  }
  for (let i = S.sparks.length - 1; i >= 0; i--) {
    const p = S.sparks[i]; p.life -= dt * 1.4;
    if (p.life <= 0) { S.sparks[i] = S.sparks[S.sparks.length - 1]; S.sparks.pop(); continue; }
    p.vy += 60 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 1 - 2 * dt;
  }
}
function seedHuts() {
  S.seedHuts = false;
  const n = Math.min(MAXH, kidsAlive().length);
  while (S.huts.length < n) { const x = hutSpot(); if (x === null) break; S.huts.push({ x, prog: 1, kid: 0, love: 0, hue: hueNow() + 20 * S.huts.length }); }
  assignHuts();
}

// ---------------------------------------------------------------- drawing
function roadWidth(r) { return 1 + Math.min(1.6, r.love * 0.35 + r.use / 600 + r.deco * 0.12); }
function drawRoads(ctx) {
  const lo0 = V.left() - 30, hi0 = V.right() + 30, nk = nightK();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const d of ROADS) {
    const r = S.roads[d.id]; if (r.prog <= 0) continue;
    const [a] = roadEnds(d), e = pavedEnd(d);
    const lo = Math.max(Math.min(a, e), lo0), hi = Math.min(Math.max(a, e), hi0);
    if (hi <= lo) continue;
    const P = new Path2D(), E = new Path2D(), piers = new Path2D(), wl = roadWidth(r), hot = warm(r);
    const step = 14, n = Math.max(1, Math.ceil((hi - lo) / step));
    let anyPier = false;
    for (let i = 0; i <= n; i++) {
      const x = lo + (hi - lo) * i / n, y = roadY(x);
      if (i) { P.lineTo(x, y); E.lineTo(x, y + 3 * wl); } else { P.moveTo(x, y); E.moveTo(x, y + 3 * wl); }
      if (i % 3 === 0 && waterY(x) !== null) { piers.moveTo(x, y); piers.lineTo(x, H(x)); anyPier = true; }
    }
    const a1 = 0.75 + 0.25 * nk, hue = r.hue;
    ctx.strokeStyle = color(hue, (0.09 + 0.06 * nk) * a1 + (hot ? 0.15 : 0), hot); ctx.lineWidth = 7 * wl; ctx.stroke(P);
    ctx.setLineDash([9, 6]); ctx.lineDashOffset = ((lo % 15) + 15) % 15;
    ctx.strokeStyle = color(hue, 0.6 * a1, hot, 74); ctx.lineWidth = 1.4 + 0.5 * wl; ctx.stroke(P);
    ctx.setLineDash([]);
    if (wl > 1.45) { ctx.strokeStyle = color(hue, 0.22 * a1, hot, 70); ctx.lineWidth = 1; ctx.stroke(E); }
    if (anyPier) { ctx.strokeStyle = color(hue, 0.3, hot); ctx.lineWidth = 1.2; ctx.stroke(piers); }
    // decorations: beads of light, then arches
    if (r.deco >= 1) {
      const gap = 38, x0 = Math.ceil(lo / gap) * gap;
      ctx.fillStyle = color(hue + 40, 0.55 + 0.25 * nk, hot, 74);
      for (let x = x0; x <= hi; x += gap) {
        const tw = 0.6 + 0.4 * Math.sin(W.t * 2 + x * 0.05), y = roadY(x) - 4 - 2 * wl;
        ctx.globalAlpha = tw; ctx.fillRect(x - 1, y - 1, 2, 2);
      }
      ctx.globalAlpha = 1;
    }
    if (r.deco >= 2) {
      const gap = 260, x0 = Math.ceil((lo - a) / gap) * gap + a + gap / 2;
      const AP = new Path2D();
      for (let x = x0 - gap; x <= hi; x += gap) {
        if (x < lo || x > hi) continue;
        const y = roadY(x), rad = 18 + 4 * r.deco;
        AP.moveTo(x - rad, y); AP.arc(x, y, rad, Math.PI, TAU);
        if (r.deco >= 3) for (let k = 1; k < 4; k++) { const an = Math.PI + k * Math.PI / 4; AP.moveTo(x + Math.cos(an) * rad + 1.5, y + Math.sin(an) * rad); AP.arc(x + Math.cos(an) * rad, y + Math.sin(an) * rad, 1.5, 0, TAU); }
      }
      ctx.strokeStyle = color(hue + 20, 0.12, hot); ctx.lineWidth = 5; ctx.stroke(AP);
      ctx.strokeStyle = color(hue + 20, 0.55, hot, 72); ctx.lineWidth = 1; ctx.stroke(AP);
    }
    // the paving front
    if (r.prog < 1 && e >= lo0 && e <= hi0) {
      const y = roadY(e), pulse = 0.6 + 0.4 * Math.sin(W.t * 6);
      ctx.fillStyle = color(hue, 0.8 * pulse, hot, 80); ctx.beginPath(); ctx.arc(e, y, 2.5, 0, TAU); ctx.fill();
    }
  }
}
function strokeTwice(ctx, P, hue, alpha, hot, lw = 1) {
  ctx.strokeStyle = color(hue, 0.13 * alpha, hot); ctx.lineWidth = 6 * lw; ctx.stroke(P);
  ctx.strokeStyle = color(hue, 0.8 * alpha, hot, 72); ctx.lineWidth = 1.4 * lw; ctx.stroke(P);
}
function drawHut(ctx, h, nk) {
  const g = H(h.x), x = h.x, hot = warm(h);
  const P = new Path2D();
  P.moveTo(x - 13, g); P.lineTo(x - 13, g - 17); P.lineTo(x, g - 30); P.lineTo(x + 13, g - 17); P.lineTo(x + 13, g);
  P.moveTo(x - 16, g - 15); P.lineTo(x, g - 30); P.lineTo(x + 16, g - 15);
  P.moveTo(x - 7, g); P.lineTo(x - 7, g - 7); P.arc(x - 4, g - 7, 3, Math.PI, 0); P.lineTo(x - 1, g);
  if (h.prog < 1) { ctx.setLineDash([150 * h.prog, 200]); }
  strokeTwice(ctx, P, h.hue, 0.85, hot);
  if (h.prog < 1) { ctx.setLineDash([]); return; }
  const k = kidById(h.kid);
  if (k) {
    // the window shows its kid's colour; brighter at night and when the kid is asleep
    const glow = 0.35 + 0.5 * nk + (k.sleep || k.state === 'sleep' ? 0.2 : 0);
    ctx.fillStyle = color(k.hue ?? h.hue, Math.min(1, glow), hot, 70);
    ctx.fillRect(x + 3, g - 13, 5, 5);
    if (nk > 0.2) { ctx.fillStyle = color(k.hue ?? h.hue, 0.12 * nk, hot); ctx.beginPath(); ctx.arc(x + 5.5, g - 10.5, 11, 0, TAU); ctx.fill(); }
  } else { ctx.strokeStyle = color(h.hue, 0.3, hot); ctx.lineWidth = 1; ctx.strokeRect(x + 3, g - 13, 5, 5); }
}
function drawLamp(ctx, l, nk) {
  const g = H(l.x), hot = warm(l), x = l.x;
  const P = new Path2D();
  const [hx, hy] = lampHead(l), on = l._g;
  P.moveTo(x, g); P.lineTo(x, g - 44); P.quadraticCurveTo(x, g - 50, hx, g - 50); P.lineTo(hx, hy - 4); P.moveTo(x - 3, g); P.lineTo(x + 3, g);
  P.moveTo(hx, hy - 4); P.lineTo(hx + 3.5, hy); P.lineTo(hx, hy + 4); P.lineTo(hx - 3.5, hy); P.closePath();
  strokeTwice(ctx, P, l.hue, 0.55 + 0.3 * on, hot, 0.8);
  if (on > 0.05 || hot) { ctx.fillStyle = color(l.hue + 25, 0.4 + 0.6 * on, hot, 84); ctx.beginPath(); ctx.arc(hx, hy, 2.4, 0, TAU); ctx.fill(); }
}
function drawLampGlow(ctx, l) {
  const on = Math.max(l._g, l._f * 0.8), hot = warm(l); if (on < 0.03 && !hot) return;
  const [hx, hy] = lampHead(l), g = H(l.x), rad = 46 + 10 * Math.min(2, l.love);
  const gr = ctx.createRadialGradient(hx, hy, 2, hx, hy, rad);
  gr.addColorStop(0, color(l.hue + 25, 0.38 * on + (hot ? 0.2 : 0), hot, 72)); gr.addColorStop(1, color(l.hue + 25, 0, hot));
  ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(hx, hy, rad, 0, TAU); ctx.fill();
  // a pool of light on the road
  ctx.fillStyle = color(l.hue + 25, 0.1 * on, hot, 70);
  ctx.beginPath(); ctx.ellipse(hx, g - 2, 30, 5, 0, 0, TAU); ctx.fill();
}
function drawCable(ctx, nk) {
  if (S.cable.prog <= 0) return;
  const { xs, tops } = geometry(), xe = cableEnd(), hue = S.cable.hue, hot = warm(S.cable);
  const lo = Math.max(xs[0], V.left() - 40), hi = Math.min(xe, V.right() + 40);
  if (hi > lo) {
    const P = new Path2D(), n = Math.max(1, Math.ceil((hi - lo) / 22));
    for (let i = 0; i <= n; i++) { const x = lo + (hi - lo) * i / n, y = cableY(x); if (i) P.lineTo(x, y); else P.moveTo(x, y); }
    ctx.strokeStyle = color(hue, 0.08 + 0.05 * nk, hot); ctx.lineWidth = 4; ctx.stroke(P);
    ctx.strokeStyle = color(hue, 0.55, hot, 72); ctx.lineWidth = 1; ctx.stroke(P);
  }
  // pylons
  for (let i = 0; i < 3; i++) {
    const x = xs[i]; if (xe < x - 1 && !(i === 0 && S.cable.prog > 0)) continue;
    if (!visible(x - 20, x + 20)) continue;
    const g = H(x), t = tops[i], P = new Path2D();
    P.moveTo(x - 9, g); P.lineTo(x, t - 4); P.lineTo(x + 9, g);
    const n = Math.max(2, Math.floor((g - t) / 50));
    for (let k = 1; k < n; k++) { const f = k / n, yy = lerp(g, t, f), w = 9 * (1 - f); P.moveTo(x - w, yy); P.lineTo(x + w, yy - 12 * (1 - f) * 0.5); }
    P.moveTo(x - 16, t + HANG + 13); P.lineTo(x + 16, t + HANG + 13);           // landing step
    P.moveTo(x + 4, t - 4); P.arc(x, t - 4, 4, 0, TAU);
    strokeTwice(ctx, P, hue, 0.7, hot, 0.85);
  }
}
function cabinPath(cx, cy) {
  const P = new Path2D(), w = 22, h = 17, r = 6;
  P.moveTo(cx - w + r, cy - h); P.lineTo(cx + w - r, cy - h); P.quadraticCurveTo(cx + w, cy - h, cx + w, cy - h + r);
  P.lineTo(cx + w, cy + h - r); P.quadraticCurveTo(cx + w, cy + h, cx + w - r, cy + h);
  P.lineTo(cx - w + r, cy + h); P.quadraticCurveTo(cx - w, cy + h, cx - w, cy + h - r);
  P.lineTo(cx - w, cy - h + r); P.quadraticCurveTo(cx - w, cy - h, cx - w + r, cy - h);
  return P;
}
function drawCarBack(ctx) {
  if (!cableBuilt() || !Number.isFinite(S.car.x)) return;
  const x = S.car.x; if (!visible(x - 30, x + 30)) return;
  const cy = carY(), top = cableY(x), sway = clamp(-S.car.vx * 0.002, -0.08, 0.08), hot = warm(S.cable);
  ctx.save(); ctx.translate(x, top); ctx.rotate(sway); ctx.translate(-x, -top);
  const P = new Path2D();
  P.moveTo(x, top); P.lineTo(x, cy - 17); P.moveTo(x + 4, top); P.arc(x, top, 4, 0, TAU);
  strokeTwice(ctx, P, S.cable.hue, 0.8, hot, 0.8);
  ctx.fillStyle = 'rgba(7,8,15,0.55)'; ctx.fill(cabinPath(x, cy));
  ctx.restore();
}
function drawCarFront(ctx, nk) {
  if (!cableBuilt() || !Number.isFinite(S.car.x)) return;
  const x = S.car.x; if (!visible(x - 30, x + 30)) return;
  const cy = carY(), top = cableY(x), sway = clamp(-S.car.vx * 0.002, -0.08, 0.08), hot = warm(S.cable);
  ctx.save(); ctx.translate(x, top); ctx.rotate(sway); ctx.translate(-x, -top);
  const P = cabinPath(x, cy);
  P.moveTo(x - 22, cy + 4); P.lineTo(x + 22, cy + 4);         // the rail riders sit behind
  P.moveTo(x - 22, cy - 9); P.lineTo(x + 22, cy - 9);
  strokeTwice(ctx, P, S.cable.hue, 0.85, hot, 0.9);
  if (nk > 0.2 || S.car.rider) { ctx.fillStyle = color(S.cable.hue + 30, 0.08 + 0.1 * nk, hot, 70); ctx.fillRect(x - 21, cy - 8, 42, 11); }
  ctx.restore();
}
function drawSparks(ctx) {
  if (!S.sparks.length) return;
  ctx.lineCap = 'round'; ctx.lineWidth = 1.5;
  for (const p of S.sparks) {
    ctx.strokeStyle = hsla(p.hue, 90, 75, p.life);
    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 0.03, p.y - p.vy * 0.03); ctx.stroke();
  }
}

function draw(ctx, layer) {
  const nk = nightK();
  if (layer === 'back') { ctx.globalCompositeOperation = 'lighter'; drawRoads(ctx); return; }
  if (layer === 'structures') {
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    drawCarBack(ctx);
    ctx.globalCompositeOperation = 'lighter';
    drawCable(ctx, nk);
    for (const h of S.huts) if (visible(h.x - 20, h.x + 20)) drawHut(ctx, h, nk);
    for (const l of S.lamps) if (visible(l.x - 10, l.x + 20)) drawLamp(ctx, l, nk);
    return;
  }
  if (layer === 'front') {
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.globalCompositeOperation = 'lighter';
    for (const l of S.lamps) if (visible(l.x - 50, l.x + 60)) drawLampGlow(ctx, l);
    drawCarFront(ctx, nk);
    drawSparks(ctx);
  }
}

// ---------------------------------------------------------------- save / load
function load(data) {
  if (!data || typeof data !== 'object') return false;
  if (Array.isArray(data.r)) ROADS.forEach((d, i) => {
    const a = data.r[i]; if (!Array.isArray(a)) return;
    const r = S.roads[d.id];
    r.prog = clamp(num(a[0]), 0, 1); r.love = Math.max(0, num(a[1])); r.use = Math.max(0, num(a[2])); r.deco = clamp(num(a[3]) | 0, 0, 3); r.hue = num(a[4], 200); r.nl = Math.max(0, num(a[5]) | 0);
  });
  if (Array.isArray(data.l)) S.lamps = data.l.filter(a => Array.isArray(a) && Number.isFinite(+a[0])).slice(0, 60)
    .map(a => ({ x: +a[0], r: String(a[1] || ''), lit: !!a[2], love: Math.max(0, num(a[3])), hue: num(a[4], 200), _g: 0, _f: 0 }));
  if (Array.isArray(data.c)) { S.cable.prog = clamp(num(data.c[0]), 0, 1); S.cable.love = Math.max(0, num(data.c[1])); S.cable.hue = num(data.c[2], 200); }
  if (Array.isArray(data.h)) S.huts = data.h.filter(a => Array.isArray(a) && Number.isFinite(+a[0])).slice(0, MAXH)
    .map(a => ({ x: +a[0], prog: clamp(num(a[1]), 0, 1), kid: num(a[2]) || 0, love: Math.max(0, num(a[3])), hue: num(a[4], 200) }));
  if (Number.isFinite(+data.car) && cableBuilt()) { S.car.x = +data.car; S.car.at = -1; S.car.dwell = 0; S.car.tgt = 1; S.car.seq = 1; }
  return true;
}
function seed() {
  const h = hueNow();
  const set = (id, p, love, deco, dh) => { const r = S.roads[id]; r.prog = p; r.love = love; r.deco = deco; r.hue = h + dh; r.use = 120; };
  set('kb', 1, 0.6, 1, 0); set('kp', 1, 1.2, 2, 25); set('po', 0.55, 0, 0, 50);
  for (const d of ROADS) spawnLamps(d);
  S.cable.prog = 1; S.cable.hue = h + 60;
  const xs = stationXs(); S.car.x = xs[1]; S.car.at = 1; S.car.dwell = 2; S.car.seq = 1; S.car.tgt = 2;
  S.seedHuts = true;   // kids are born in kin's init, after ours: build their huts on the first update
}

BT.register({
  name: 'town', order: 47, layers: ['back', 'structures', 'front'],
  init(data, opts) {
    S.lamps = []; S.huts = []; S.sparks = []; S.cable = { prog: 0, love: 0, hue: hueNow() };
    for (const d of ROADS) S.roads[d.id] = { id: d.id, prog: 0, love: 0, use: 0, deco: 0, nl: 0, hue: hueNow() };
    S.car = { x: NaN, seq: 1, tgt: 1, dwell: 2, at: 0, call: null, vx: 0, rider: null };
    if (!opts?.fresh && load(data)) { /* restored */ }
    else if (opts?.seeded) seed();
    for (const n of ['kasaba:yol', 'kasaba:fener', 'kasaba:tasit', 'kasaba:kulube', 'kasaba:sus', 'kasaba:yap']) L?.gene?.(n, 0);
    BT.land?.provide?.('town', () => {
      const out = S.huts.map(h => [h.x - 16, h.x + 16]);
      if (S.cable.prog > 0) { const xs = stationXs(), xe = cableEnd(); for (const x of xs) if (x <= xe + 1) out.push([x - 10, x + 10]); }
      return out;
    });
  },
  update,
  draw,
  save() {
    return {
      v: 1,
      r: ROADS.map(d => { const r = S.roads[d.id]; return [r3(r.prog), r2(r.love), Math.round(r.use), r.deco | 0, Math.round(r.hue), r.nl | 0]; }),
      l: S.lamps.slice(0, 60).map(l => [Math.round(l.x), l.r, l.lit ? 1 : 0, r2(l.love), Math.round(l.hue)]),
      c: [r3(S.cable.prog), r2(S.cable.love), Math.round(S.cable.hue)],
      h: S.huts.map(h => [Math.round(h.x), r3(h.prog), h.kid || 0, r2(h.love), Math.round(h.hue)]),
      car: Number.isFinite(S.car.x) ? Math.round(S.car.x) : null
    };
  }
});
BT.addActivity(actBuild);
BT.addActivity(actLamps);
BT.addActivity(actRide);

// ---------------------------------------------------------------- API
BT.town = {
  roads: () => ROADS.map(d => { const r = S.roads[d.id], [a, b] = roadEnds(d); return { id: d.id, from: d.a, to: d.b, x0: a, x1: b, end: pavedEnd(d), prog: r.prog, love: r.love, use: r.use, deco: r.deco, width: roadWidth(r), hue: r.hue }; }),
  lamps: () => S.lamps.map(l => { const [x, y] = lampHead(l); return { x: l.x, y, head: { x, y }, lit: l.lit, glow: l._g, love: l.love, hue: l.hue }; }),
  huts: () => S.huts.map(h => ({ x: h.x, y: H(h.x), prog: h.prog, kid: h.kid || null, love: h.love, hue: h.hue })),
  hutOf(id) { const h = S.huts.find(q => q.kid === id && q.prog >= 1); return h ? { x: h.x, y: H(h.x) } : null; },
  stations: () => cableBuilt() || S.cable.prog > 0 ? stationXs().map(x => ({ x, y: cableY(x) + HANG, ground: H(x) })) : [],
  car: () => cableBuilt() && Number.isFinite(S.car.x) ? { x: S.car.x, y: carY(), vx: S.car.vx, at: S.car.at, busy: !!S.car.rider } : null,
  roadY,
  debug: {
    state: () => S,
    finish() { for (const d of ROADS) { S.roads[d.id].prog = 1; spawnLamps(d); } S.cable.prog = 1; if (!Number.isFinite(S.car.x)) S.car.x = stationXs()[0]; seedHuts(); },
    run(id) { const a = BT.activities.find(q => q.id === id); if (!a) return false; BT.stopActivity?.(); return BT.runActivity(a); }
  }
};
})();
