/* Basılı Tut — events.js: büyük olaylar (rare world events).
   Düşen yıldız: at night a star streaks down, hits the ground with a flash and a shake, digs a crater and
   stays there as a glowing stone. The creature rushes over, circles it and opens it; holding while it opens
   is approval. The opened star gives something real: a new toy part, seeds, or a constellation.
   Fırtına: a big storm (heavy rain, strong wind, lightning). One bolt hits a structure or a toy, which stays
   scorched and sparking until the next day, when the creature comes to mend it.
   Marks (star stones, scorches) are saved; both kinds of event go into BT.memory. */
(function () {
'use strict';
const BT = window.BT; if (!BT) return;
const { clamp, lerp, hsla, U } = BT.util;
const view = BT.view, world = BT.world, L = BT.learn;
const TAU = Math.PI * 2, DAY = 360, fin = Number.isFinite;
const rnd = (a, b) => a + Math.random() * (b - a);
const H = x => { try { const h = BT.terrain?.heightAt?.(x); return fin(h) ? h : 0; } catch (_) { return 0; } };
const hueNow = () => { const h = BT.creatureLook?.hue?.(); return fin(h) ? ((h % 360) + 360) % 360 : 200; };
const night = () => { try { return BT.sky?.isNight ? !!BT.sky.isNight() : true; } catch (_) { return true; } };
const dayN = () => { const d = BT.sky?.day?.(); return fin(d) ? d : Math.floor(world.age / DAY); };
const busyPlayer = () => { try { return !!(BT.input?.owner || BT.play?.current?.()); } catch (_) { return !!BT.input?.owner; } };
const ex = (n, d = 0) => { try { return L.expr(n, d); } catch (_) { return d; } };
const say = (e, s, t) => { try { BT.creatureLook?.express?.(e, s, t); } catch (_) {} };
const mem = (k, x, h, w) => { try { BT.memory?.add?.(k, x, h, w); } catch (_) {} };
const AMBER = 34;

// saved: stars [{id,x,h,o,b,g,l}], scars [{id,k,ref,x,y,r,h,d,f,a,s}], next times (world.age), storm, log
const S = { stars: [], scars: [], nid: 1, ns: 0, nf: 0, storm: null, log: [] };
// transient
let fall = null, fx = [], bolts = [], flash = 0, shakeT = 0, shakeA = 0, shX = 0, shY = 0;
let pending = null, lastNudge = -99, refT = 0, stormK = 0;
const refs = new Map();

// ---------------------------------------------------------------- star shape
const STAR = new Path2D();
for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.45 : 1; if (i) STAR.lineTo(Math.cos(a) * r, Math.sin(a) * r); else STAR.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
STAR.closePath();
// the two halves of an opened star
const HALF_L = new Path2D(), HALF_R = new Path2D();
(function () {
  const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.45 : 1; p.push([Math.cos(a) * r, Math.sin(a) * r]); }
  HALF_R.moveTo(0, -1); for (let i = 1; i <= 5; i++) HALF_R.lineTo(p[i][0], p[i][1]); HALF_R.lineTo(0, 0.2); HALF_R.closePath();
  HALF_L.moveTo(0, -1); for (let i = 9; i >= 5; i--) HALF_L.lineTo(p[i][0], p[i][1]); HALF_L.lineTo(0, 0.2); HALF_L.closePath();
})();

// ---------------------------------------------------------------- particles
function spark(x, y, h, n, sp, opts = {}) {
  for (let i = 0; i < n && fx.length < 160; i++) {
    const a = opts.up ? -Math.PI / 2 + rnd(-1.1, 1.1) : rnd(0, TAU), v = sp * rnd(0.35, 1);
    fx.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, max: rnd(0.5, 1.2) * (opts.life || 1), h: h + rnd(-20, 20), g: opts.g ?? 260, seed: false });
  }
}
function shake(t, a) { shakeT = Math.max(shakeT, t); shakeA = Math.max(shakeA, a); }
function log(k) { S.log.push([k, dayN()]); if (S.log.length > 10) S.log.shift(); }

// ---------------------------------------------------------------- the falling star
function pickSpot(cx) {
  let best = null, bs = Infinity;
  for (let i = 0; i < 8; i++) {
    const x = cx + (Math.random() < 0.5 ? -1 : 1) * rnd(90, 210);
    let s = 0;
    try { if (BT.terrain?.waterAt?.(x) != null) s += 1000; } catch (_) {}
    try { s += BT.land?.busy?.(x - 34, x + 34) || 0; } catch (_) {}
    for (const st of S.stars) if (Math.abs(st.x - x) < 70) s += 300;
    s += Math.random() * 5;
    if (s < bs) { bs = s; best = x; }
  }
  return best ?? cx + 140;
}
function startFall(x) {
  if (fall) return false;
  const c = BT.creature, tx = pickSpot(fin(x) ? x : c.x), gy = H(tx), dir = Math.random() < 0.5 ? -1 : 1;
  const top = fin(view.top?.()) ? view.top() : gy - 900;
  fall = { x: tx, gy, x0: tx - dir * rnd(380, 520), y0: Math.min(top - 80, gy - 700), t: 0, dur: 1.5, h: (hueNow() + 50) % 360 };
  try { BT.creatureLook?.lookAt?.(fall.x0, fall.y0 + 200, 1.6); } catch (_) {}
  S.ns = world.age + nextGap('olay:yildiz');
  return true;
}
function impact(f) {
  const x = f.x, gy = H(x), h = f.h;
  try { BT.terrain?.sculpt?.(x, 30, 20); } catch (_) {}
  const st = { id: S.nid++, x: Math.round(x), h: Math.round(h), o: 0, b: Math.round(world.age), g: '', l: 0 };
  S.stars.push(st);
  while (S.stars.length > 6) { const i = S.stars.findIndex(s => s.o); S.stars.splice(i >= 0 ? i : 0, 1); }
  flash = 1; shake(0.7, BT.reducedMotion ? 0 : 9);
  spark(x, gy - 4, h, 26, 320, { up: true });
  spark(x, gy - 4, 30, 10, 180, { up: true, life: 1.4 });
  BT.bus.emit('hit', { kind: 'event', x, y: gy, hue: h, strength: 1 });
  BT.bus.emit('olay', { kind: 'yildiz', phase: 'impact', x, y: gy, hue: h, id: st.id });
  mem('s', x, h, 2);
  say('surprise', 1, { x, y: gy - 10 });
  log('y');
  pending = { st, t: 0.9 };
}
const yildizAct = {
  id: 'olay.yildiz', prior: 0.3, tags: ['keşif', 'hava'], maxTime: 32, keep: true,
  score(c) { return nearestStar(c.x, 1400) ? 0.95 : 0; },
  start(c) { const st = nearestStar(c.x, 1600); if (!st) return null; st._op = 0; return { st, ph: 'go', t: 0, ang: 0 }; },
  update(s, dt) {
    const c = BT.creature, st = s.st;
    if (!S.stars.includes(st) || st.o) return true;
    s.t += dt;
    const cx = st.x, cy = (st._y ?? H(st.x)) - 50;
    if (s.ph === 'go') {
      c.mode = 'fly';
      if (c.flyTo(cx, cy - 30, dt, 1.6) || s.t > 12) { s.ph = 'circle'; s.t = 0; s.ang = Math.atan2(c.y - cy, c.x - cx); say('curious', 1, { x: cx, y: cy }); }
    } else if (s.ph === 'circle') {
      c.mode = 'scripted';
      s.ang += dt * 3.4;
      const r = 48 + 6 * Math.sin(s.t * 5), nx = cx + Math.cos(s.ang) * r * 1.2, ny = cy - 8 + Math.sin(s.ang) * r * 0.55;
      const k = Math.min(1, dt * 8);
      c.vx = (nx - c.x) / Math.max(dt, 1e-3); c.vy = (ny - c.y) / Math.max(dt, 1e-3);
      c.x += (nx - c.x) * k; c.y += (ny - c.y) * k; c.heading = s.ang + Math.PI / 2;
      if (s.t > 3.6) { s.ph = 'open'; s.t = 0; }
    } else if (s.ph === 'open') {
      c.mode = 'scripted';
      const nx = cx + Math.sin(s.t * 2.2) * 6, ny = cy - 50 + Math.sin(s.t * 3) * 4, k = Math.min(1, dt * 4);
      c.x += (nx - c.x) * k; c.y += (ny - c.y) * k; c.vx = c.vy = 0; c.heading = Math.PI / 2;
      st._op = Math.min(1, (st._op || 0) + dt / 3.4);
      L.event('olay:yildiz:' + st.id, { 'olay:yildiz': 0.8, 'act:olay.yildiz': 0.3 }, st);
      if (Math.random() < dt * 14) fx.push({ x: cx + rnd(-6, 6), y: cy + 34, vx: rnd(-10, 10), vy: rnd(-90, -50), t: 0, max: 0.8, h: st.h + rnd(-15, 15), g: -20, seed: false });
      if (st._op >= 1) { gift(st); s.ph = 'joy'; s.t = 0; say('joy', 1); }
    } else {
      c.mode = 'fly';
      c.flyTo(cx + Math.cos(s.t * 3) * 60, cy - 120 - s.t * 30, dt, 0.8);
      if (s.t > 1.6) return true;
    }
    return false;
  },
  end(s) { const c = BT.creature; if (c.mode === 'scripted') c.mode = 'fly'; if (s?.st && !s.st.o) s.st._op = 0; }
};
function nearestStar(x, r) { let b = null, bd = r; for (const st of S.stars) { if (st.o) continue; const d = Math.abs(st.x - x); if (d < bd) { bd = d; b = st; } } return b; }
function gift(st) {
  st.o = 1;
  const x = st.x, y = (st._y ?? H(x)) - 14, h = st.h;
  flash = Math.max(flash, 0.45);
  spark(x, y, h, 30, 240, { g: 60, life: 1.3 });
  try { BT.creatureLook?.burst?.(x, y - 10, h, 16); } catch (_) {}
  const T = BT.toys;
  // 1) a part still locked → the star is a crystal from the sky; toys.js unlocks on a 'kristal' discovery
  try {
    if (T?.unlocked && Array.isArray(T.PARTS) && T.unlocked().length < T.PARTS.length) {
      const n0 = T.unlocked().length;
      BT.bus.emit('discover', { kind: 'kristal', x, y, hue: h, from: 'yildiz' });
      if (T.unlocked().length > n0) st.g = 'p';
    }
  } catch (_) {}
  // 2) seeds fly out and grow where they land, or 3) the star goes back up as a constellation
  if (!st.g) {
    if (BT.garden?.plantAt && (!night() || Math.random() < 0.55)) {
      st.g = 't';
      const gs = { st, left: 4, planted: 0 };
      for (let i = 0; i < 4; i++) {
        const dir = i % 2 ? 1 : -1, v = rnd(120, 200);
        fx.push({ x, y, vx: dir * rnd(40, 110), vy: -v, t: 0, max: 6, h: h + rnd(-30, 30), g: 240, seed: gs });
      }
    } else { st.g = 'c'; addCons(h); }
  }
  L.event('olay:yildiz:' + st.id, { 'olay:yildiz': 1 }, st);
  BT.bus.emit('olay', { kind: 'yildiz', phase: 'open', x, y, hue: h, id: st.id, gift: st.g });
  BT.bus.emit('bell', { x, y: y - 40, hue: h });
}
function addCons(h) {
  const u = rnd(0.25, 0.75), v = rnd(0.08, 0.2), s = rnd(0.05, 0.08), pts = [];
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU * 2 / 5; pts.push([u + Math.cos(a) * s, v + Math.sin(a) * s * 0.9]); }
  try { BT.sky?.addCons?.(pts, h, true); } catch (_) {}
}
function seedLanded(p) {
  const g = p.seed; g.left--;
  try { if (BT.garden.plantAt(p.x)) g.planted++; } catch (_) {}
  spark(p.x, H(p.x) - 2, p.h, 5, 60, { up: true, g: 120 });
  if (g.left <= 0 && !g.planted) { g.st.g = 'c'; addCons(g.st.h); }
}

// ---------------------------------------------------------------- the storm
function startStorm(dur) {
  if (S.storm) return false;
  dur = fin(dur) ? dur : rnd(70, 110);
  const wd = Math.random() < 0.5 ? -1 : 1;
  S.storm = { t: 0, dur: Math.round(dur), next: rnd(2.5, 5), hit: 0, at: Math.round(dur * rnd(0.3, 0.55)), wd, re: 0 };
  stormWeather();
  S.nf = world.age + nextGap('olay:firtina');
  log('f');
  say('surprise', 0.7);
  BT.bus.emit('olay', { kind: 'firtina', phase: 'start', dur });
  return true;
}
function stormWeather() {
  const st = S.storm; if (!st) return;
  const left = Math.max(2, st.dur - st.t);
  try { BT.sky?.setRain?.(1, left); BT.sky?.setWind?.(st.wd * 0.95, left); } catch (_) {}
}
function ambientBolt() {
  if (BT.sky?.debug?.lightning) { try { BT.sky.debug.lightning(); return; } catch (_) {} }
  const x = rnd(view.left() + 30, view.right() - 30);
  addBolt(x + rnd(-40, 40), view.top() - 20, x, H(x), 210);
}
function addBolt(x0, y0, x1, y1, h) {
  const pts = [[x0, y0]], n = 13;
  for (let i = 1; i < n; i++) pts.push([lerp(x0, x1, i / n) + rnd(-24, 24), lerp(y0, y1, i / n)]);
  pts.push([x1, y1]);
  const bi = 3 + Math.floor(Math.random() * 5), br = [pts[bi].slice()], sd = Math.random() < 0.5 ? -1 : 1;
  for (let i = 0; i < 4; i++) { const q = br[br.length - 1]; br.push([q[0] + sd * rnd(10, 28), q[1] + rnd(16, 34)]); }
  bolts.push({ pts, br, t: 0, max: 0.55, h });
  flash = 1;
}
function targetPos(sc) {
  if (sc.k === 'g') return { x: sc.x, y: H(sc.x) - 4, r: sc.r || 30 };
  const o = refs.get(sc.k + sc.ref);
  if (!o) return null;
  if (sc.k === 'b') {
    if (!fin(o._ay) || !fin(o._y0)) return { x: o.x, y: o.y, r: 60, cy: o.y };
    const oy = o._ay + (o._bob || 0), x0 = o.x + o._x0, x1 = o.x + o._x1, y0 = oy + o._y0, y1 = oy + Math.min(o._y1, 0);
    return { x: o.x, y: y0 + 6, r: clamp(Math.max(x1 - x0, y1 - y0) * 0.55, 40, 160), cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
  }
  const ty = fin(o.y) ? o.y : H(o.x) - 30;
  return { x: o.x, y: ty - 10, r: 56, cx: o.x, cy: ty };
}
function refreshRefs() {
  refs.clear();
  for (const sc of S.scars) {
    if (sc.k === 'b') { const s = (BT.build?.list?.() || []).find(q => q.id === sc.ref); if (s) refs.set('b' + sc.ref, s); }
    else if (sc.k === 't') { const q = (BT.toys?.list?.() || []).find(q => q.id === sc.ref); if (q) refs.set('t' + sc.ref, q); }
  }
}
function strike() {
  const c = BT.creature, scarred = new Set(S.scars.map(s => s.k + s.ref)), cand = [];
  try {
    for (const s of BT.build?.list?.() || []) {
      if (!s._pieces || s.prog < s._pieces.length * 0.6 || scarred.has('b' + s.id)) continue;
      if (view.visible(s.x + (s._x0 || -40), s.x + (s._x1 || 40), -10)) cand.push(['b', s]);
    }
    for (const q of BT.toys?.list?.() || []) {
      if ((q.build ?? 1) < 1 || scarred.has('t' + q.id)) continue;
      if (view.visible(q.x - 30, q.x + 30, -10)) cand.push(['t', q]);
    }
  } catch (_) {}
  const h = (hueNow() + 180) % 360;
  let sc;
  if (cand.length) {
    const [k, o] = cand[Math.floor(Math.random() * cand.length)];
    sc = { id: S.nid++, k, ref: o.id, x: Math.round(o.x), y: 0, r: 0, h: Math.round(fin(o.hue) ? o.hue : h), d: dayN(), f: 0, a: Math.round(world.age), s: Math.floor(Math.random() * 1e6) };
    refs.set(k + o.id, o);
  } else {
    let x = c.x + (Math.random() < 0.5 ? -1 : 1) * rnd(80, 180);
    try { if (BT.terrain?.waterAt?.(x) != null) x = c.x - (x - c.x); } catch (_) {}
    try { BT.terrain?.sculpt?.(x, 14, 6); } catch (_) {}
    sc = { id: S.nid++, k: 'g', ref: 0, x: Math.round(x), y: 0, r: 30, h, d: dayN(), f: 0, a: Math.round(world.age), s: Math.floor(Math.random() * 1e6) };
  }
  S.scars.push(sc);
  while (S.scars.length > 6) S.scars.shift();
  const p = targetPos(sc) || { x: sc.x, y: H(sc.x) };
  addBolt(p.x + rnd(-70, 70), view.top() - 30, p.x, p.y, 220);
  shake(0.5, BT.reducedMotion ? 0 : 6);
  spark(p.x, p.y, 40, 28, 260, { g: 300 });
  BT.bus.emit('hit', { kind: 'event', x: p.x, y: p.y, hue: 40, strength: 1 });
  BT.bus.emit('lightning', { x: p.x, y: p.y, hue: 220 });
  BT.bus.emit('olay', { kind: 'firtina', phase: 'strike', x: p.x, y: p.y, target: sc.k, id: sc.ref });
  L.event('olay:firtina', { 'olay:firtina': 0.5 }, sc);
  mem('x', p.x, sc.h, 1.5);
  say('surprise', 1, { x: p.x, y: p.y });
  return sc;
}
const dueScar = () => {
  if (S.storm || night()) return null;
  const d = dayN();
  return S.scars.find(sc => sc.k !== 'g' && sc.d < d && sc.f < 1 && refs.has(sc.k + sc.ref)) || null;
};
const onarAct = {
  id: 'olay.onar', prior: 0.15, tags: ['bakım', 'yapma'], maxTime: 34,
  score() { return dueScar() ? 0.9 : 0; },
  start() { const sc = dueScar(); if (!sc) return null; return { sc, ph: 'go', t: 0, side: Math.random() < 0.5 ? -1 : 1 }; },
  update(s, dt) {
    const c = BT.creature, sc = s.sc;
    if (!S.scars.includes(sc)) return true;
    const p = targetPos(sc); if (!p) return true;
    s.t += dt;
    if (s.ph === 'go') {
      c.mode = 'fly';
      if (c.flyTo(p.x + s.side * 34, p.y - 26, dt, 1.2) || s.t > 12) { s.ph = 'fix'; s.t = 0; say('curious', 0.8, p); }
    } else if (s.ph === 'fix') {
      c.mode = 'scripted';
      const nx = p.x + Math.cos(s.t * 1.7) * 38, ny = p.y - 28 + Math.sin(s.t * 3.4) * 9, k = Math.min(1, dt * 5);
      c.x += (nx - c.x) * k; c.y += (ny - c.y) * k; c.vx = c.vy = 0;
      c.heading = Math.atan2(p.y - c.y, p.x - c.x);
      sc.f = Math.min(1, sc.f + dt / 6.5);
      L.event('olay:onar:' + sc.id, { 'olay:onar': 0.7, 'act:olay.onar': 0.2 }, sc);
      // welding: little light threads from the creature to the wound
      if (Math.random() < dt * 22) {
        const tx = p.x + rnd(-14, 14), ty = p.y + rnd(-8, 10), dx = tx - c.x, dy = ty - c.y, d = Math.hypot(dx, dy) || 1;
        fx.push({ x: c.x, y: c.y, vx: dx / d * 260, vy: dy / d * 260, t: 0, max: Math.min(0.6, d / 260), h: hueNow(), g: 0, seed: false });
      }
      if (Math.random() < dt * 6) spark(p.x + rnd(-10, 10), p.y, hueNow() + 30, 2, 90, { g: 200, life: 0.6 });
      if (sc.f >= 1) {
        S.scars.splice(S.scars.indexOf(sc), 1); refs.delete(sc.k + sc.ref);
        spark(p.x, p.y, hueNow(), 18, 160, { up: true, g: 80 });
        try { BT.creatureLook?.burst?.(p.x, p.y, hueNow(), 12); } catch (_) {}
        say('joy', 0.9);
        BT.bus.emit('hit', { kind: 'event', x: p.x, y: p.y, hue: hueNow(), strength: 0.4 });
        BT.bus.emit('olay', { kind: 'onar', phase: 'done', x: p.x, y: p.y, target: sc.k, id: sc.ref });
        mem('e', p.x, hueNow(), 0.8);
        log('o');
        s.ph = 'done'; s.t = 0;
      }
    } else { c.mode = 'fly'; c.flyTo(p.x, p.y - 140, dt, 0.7); if (s.t > 1.2) return true; }
    return false;
  },
  end() { const c = BT.creature; if (c.mode === 'scripted') c.mode = 'fly'; }
};
BT.addActivity(yildizAct);
BT.addActivity(onarAct);

// ---------------------------------------------------------------- schedule
function nextGap(gene) { return DAY * rnd(1.5, 3) * (1.15 - 0.35 * U(ex(gene, 0))); }
function tryRun(act) {
  const c = BT.creature;
  if (busyPlayer()) return false;
  const cur = c.activity;
  if (cur) {
    if (cur.a === act) return true;
    const rest = (cur.a.tags || []).includes('dinlenme');
    if (cur.a.keep && !rest) return false;
    BT.stopActivity();
  }
  if (c.mode === 'sleep') { c.mode = 'fly'; BT.bus.emit('wake'); }
  return BT.runActivity(act);
}

function update(dt) {
  const t = world.age, c = BT.creature;
  // undo last step's shake before the camera moves
  if (shX || shY) { view.cam.x -= shX; view.cam.y -= shY; shX = shY = 0; }
  if (shakeT > 0) {
    shakeT -= dt;
    if (shakeT > 0 && shakeA > 0 && (view.map?.() ?? 0) < 0.3) {
      const a = shakeA * clamp(shakeT / 0.6, 0, 1);
      shX = rnd(-a, a); shY = rnd(-a, a) * 0.7; view.cam.x += shX; view.cam.y += shY;
    } else if (shakeT <= 0) shakeA = 0;
  }
  flash = Math.max(0, flash - dt * 2.6);
  { const st = S.storm, want = st ? clamp(Math.min(st.t / 6, (st.dur - st.t) / 8), 0, 1) : 0; stormK += (want - stormK) * Math.min(1, dt * 0.8); if (stormK < 0.003 && !st) stormK = 0; }

  // the falling star
  if (!fall && !S.storm && t >= S.ns && night() && (BT.sky?.rain?.() ?? 0) < 0.4) startFall();
  if (fall) {
    fall.t += dt;
    if (fall.t >= fall.dur) { const f = fall; fall = null; impact(f); }
  }
  if (pending) {
    pending.t -= dt;
    if (pending.t <= 0) {
      if (!S.stars.includes(pending.st) || pending.st.o || tryRun(yildizAct) || pending.t < -25) pending = null;
      else pending.t = 0.5;
    }
  }
  // the storm
  if (!S.storm && t >= S.nf && !fall) startStorm();
  const st = S.storm;
  if (st) {
    st.t += dt; st.re -= dt;
    if (st.re <= 0) { st.re = 8; stormWeather(); }
    // in the cold the sky gives snow instead of rain: then it is a thundersnow, wind and lightning
    st.next -= dt;
    if (st.next <= 0) { st.next = rnd(3, 8); ambientBolt(); }
    if (!st.hit && st.t >= st.at) { st.hit = 1; strike(); }
    if (st.t >= st.dur) {
      S.storm = null;
      try { BT.sky?.setRain?.(0.15, 25); BT.sky?.setWind?.(st.wd * 0.15, 25); } catch (_) {}
      BT.bus.emit('olay', { kind: 'firtina', phase: 'end' });
    }
  }
  // scars: refresh targets, heal ground scorches, heal on their own if long forgotten
  refT -= dt;
  if (refT <= 0) { refT = 1; refreshRefs(); for (const sc of S.scars) sc._p = null; }
  for (let i = S.scars.length - 1; i >= 0; i--) {
    const sc = S.scars[i], age = t - sc.a;
    if (sc.k === 'g') sc.f = clamp(age / DAY, 0, 1);
    else if (refT === 1 && !refs.has(sc.k + sc.ref) && age > 3) sc.f = 1;      // the thing is gone
    else if (age > DAY * 3) sc.f = Math.min(1, sc.f + dt / 60);
    if (sc.f >= 1 && !(c.activity?.a === onarAct && c.activity.session?.sc === sc)) { S.scars.splice(i, 1); refs.delete(sc.k + sc.ref); }
  }
  // the next day, the creature goes to mend what the storm broke
  if (!c.activity && c.mode !== 'sleep' && world.t - lastNudge > 12 && dueScar()) { lastNudge = world.t; tryRun(onarAct); }

  // particles
  for (let i = fx.length - 1; i >= 0; i--) {
    const p = fx[i]; p.t += dt;
    p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt;
    if (p.seed) { if (p.vy > 0 && p.y >= H(p.x) - 2) { seedLanded(p); fx.splice(i, 1); continue; } }
    if (p.t > p.max) { if (p.seed) seedLanded(p); fx.splice(i, 1); }
  }
  for (let i = bolts.length - 1; i >= 0; i--) { bolts[i].t += dt; if (bolts[i].t > bolts[i].max) bolts.splice(i, 1); }
  for (const s of S.stars) {
    if (s._yt === undefined || world.t - s._yt > 0.5) { s._yt = world.t; s._y = H(s.x); }
    if (s.love) { s.l = Math.min(99, (s.l || 0) + s.love); s.love = 0; }
    s._warm = (s._warm || 0) * Math.max(0, 1 - dt * 3);
  }
  for (const sc of S.scars) {
    sc._warm = (sc._warm || 0) * Math.max(0, 1 - dt * 3);
    // a broken thing still crackles now and then
    const p = sc._p;
    if (p && sc.k !== 'g' && sc.f < 0.9 && Math.random() < dt * 2.2 * (1 - sc.f) && view.visible(p.x - 20, p.x + 20)) spark(p.x + rnd(-8, 8), p.y, 38, 3, 130, { up: true, g: 320, life: 0.5 });
  }
}

// ---------------------------------------------------------------- drawing
function drawStars(ctx) {
  const tt = world.t;
  for (const st of S.stars) {
    if (!view.visible(st.x - 60, st.x + 60)) continue;
    const y = (st._y ?? H(st.x)) - 17, warm = L.warm(st), h = warm ? AMBER : st.h;
    const op = st.o ? 1 : (st._op || 0), live = st.o ? 0.55 : 1, pulse = 0.75 + 0.25 * Math.sin(tt * 2.4 + st.id);
    ctx.globalCompositeOperation = 'lighter';
    // glow
    const gr = 44 + 16 * op;
    const g = ctx.createRadialGradient(st.x, y, 2, st.x, y, gr);
    g.addColorStop(0, hsla(h, 90, 70, 0.42 * live * pulse)); g.addColorStop(1, hsla(h, 90, 60, 0));
    ctx.fillStyle = g; ctx.fillRect(st.x - gr, y - gr, gr * 2, gr * 2);
    // rays while closed
    if (!st.o) {
      ctx.strokeStyle = hsla(h, 90, 80, 0.35 * pulse); ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) { const a = tt * 0.4 + i * Math.PI / 2 + st.id, r0 = 14, r1 = 24 + 6 * Math.sin(tt * 3 + i); ctx.moveTo(st.x + Math.cos(a) * r0, y + Math.sin(a) * r0); ctx.lineTo(st.x + Math.cos(a) * r1, y + Math.sin(a) * r1); }
      ctx.stroke();
    }
    // the stone: whole, or two halves drifting apart
    const sz = 15, gap = op * 9;
    ctx.save(); ctx.translate(st.x, y); ctx.rotate(0.25 + 0.08 * Math.sin(st.id)); ctx.scale(sz, sz);
    const paths = op > 0.02 ? [[HALF_L, -gap / sz], [HALF_R, gap / sz]] : [[STAR, 0]];
    for (const [P, dx] of paths) {
      ctx.save(); ctx.translate(dx, -op * 0.25 * (dx ? 1 : 0)); if (dx) ctx.rotate(dx * 0.4);
      ctx.strokeStyle = hsla(h, 90, 62, 0.22 * live); ctx.lineWidth = 6 / sz; ctx.stroke(P);
      ctx.strokeStyle = hsla(h, 90, 84, 0.9 * (0.5 + 0.5 * live)); ctx.lineWidth = 1.6 / sz; ctx.stroke(P);
      ctx.restore();
    }
    ctx.restore();
    // a beam while it opens
    if (!st.o && op > 0.02) {
      const bh = 160 * op, lg = ctx.createLinearGradient(st.x, y, st.x, y - bh);
      lg.addColorStop(0, hsla(h, 90, 80, 0.5 * op)); lg.addColorStop(1, hsla(h, 90, 70, 0));
      ctx.fillStyle = lg; ctx.fillRect(st.x - 5 - 4 * op, y - bh, 10 + 8 * op, bh);
    }
    ctx.globalCompositeOperation = 'source-over';
  }
}
// the dark of a scorch over the thing it covers, then cracks and embers
function drawScars(ctx, kinds) {
  const tt = world.t;
  for (const sc of S.scars) {
    if (!kinds.includes(sc.k)) continue;
    const p = sc._p || (sc._p = targetPos(sc)); if (!p) continue;
    if (!view.visible(p.x - p.r, p.x + p.r)) continue;
    const k = 1 - sc.f, warm = L.warm(sc);
    if (k <= 0.01) continue;
    const cx = p.cx ?? p.x, cy = p.cy ?? p.y, R = p.r;
    ctx.globalCompositeOperation = 'source-over';
    const g = ctx.createRadialGradient(cx, cy, R * 0.15, cx, cy, R);
    g.addColorStop(0, `rgba(7,8,15,${0.78 * k})`); g.addColorStop(1, 'rgba(7,8,15,0)');
    ctx.fillStyle = g; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    // cracks from the strike point
    ctx.globalCompositeOperation = 'lighter';
    let s = sc.s | 0; const r01 = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
    const flick = 0.6 + 0.4 * Math.sin(tt * 17 + sc.id * 3) * Math.sin(tt * 7.3);
    const h = warm ? AMBER : (sc.f > 0.02 ? lerp(25, hueNow(), sc.f) : 25);
    ctx.beginPath();
    for (let j = 0; j < 3; j++) {
      let x = p.x, y = p.y; ctx.moveTo(x, y);
      const a0 = Math.PI / 2 + (r01() - 0.5) * 2.2;
      for (let i = 0; i < 4; i++) { const a = a0 + (r01() - 0.5) * 1.2, l = (8 + r01() * 12) * k; x += Math.cos(a) * l; y += Math.sin(a) * l; ctx.lineTo(x, y); }
    }
    ctx.strokeStyle = hsla(h, 95, 55, 0.25 * k * flick); ctx.lineWidth = 5; ctx.stroke();
    ctx.strokeStyle = hsla(h, 95, 75, 0.85 * k * flick); ctx.lineWidth = 1.2; ctx.stroke();
    // embers and a thin smoke
    if (sc.k !== 'g') {
      ctx.globalCompositeOperation = 'source-over';
      for (let i = 0; i < 3; i++) {
        const u = ((tt * 0.25 + i / 3 + sc.id * 0.31) % 1), sx = p.x + Math.sin(i * 1.7 + tt * 0.6) * 8 + u * 14, sy = p.y - 8 - u * 60;
        ctx.fillStyle = `rgba(150,155,172,${0.16 * k * Math.sin(u * Math.PI)})`;
        ctx.beginPath(); ctx.arc(sx, sy, 6 + u * 16, 0, TAU); ctx.fill();
      }
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = hsla(h, 100, 70, 0.8 * k);
      for (let i = 0; i < 3; i++) {
        const u = ((tt * 0.7 + i / 3 + sc.id * 0.13) % 1), ex2 = p.x + Math.sin(i * 2.1 + tt * 1.3) * 10 * (1 + u), ey = p.y - u * 34;
        ctx.globalAlpha = (1 - u) * flick; ctx.fillRect(ex2 - 1, ey - 1, 2, 2);
      }
      ctx.globalAlpha = 1;
    }
    ctx.globalCompositeOperation = 'source-over';
  }
}
function drawFx(ctx) {
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round';
  // the falling star's streak
  if (fall) {
    const u = clamp(fall.t / fall.dur, 0, 1), e = Math.pow(u, 1.5);
    const hx = lerp(fall.x0, fall.x, e), hy = lerp(fall.y0, fall.gy, e);
    const dx = fall.x - fall.x0, dy = fall.gy - fall.y0, d = Math.hypot(dx, dy) || 1, tl = 120 + 220 * u;
    const tx = hx - dx / d * tl, ty = hy - dy / d * tl;
    const lg = ctx.createLinearGradient(tx, ty, hx, hy);
    lg.addColorStop(0, hsla(fall.h, 90, 70, 0)); lg.addColorStop(1, hsla(fall.h, 90, 80, 0.9));
    ctx.strokeStyle = lg; ctx.lineWidth = 9; ctx.globalAlpha = 0.35;
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(hx, hy); ctx.stroke();
    ctx.globalAlpha = 1; ctx.lineWidth = 2.2; ctx.stroke();
    const g = ctx.createRadialGradient(hx, hy, 1, hx, hy, 26);
    g.addColorStop(0, 'rgba(255,250,235,0.95)'); g.addColorStop(0.3, hsla(fall.h, 90, 75, 0.5)); g.addColorStop(1, hsla(fall.h, 90, 60, 0));
    ctx.fillStyle = g; ctx.fillRect(hx - 26, hy - 26, 52, 52);
  }
  // bolts
  for (const b of bolts) {
    const a = 1 - b.t / b.max, fl = a * (0.6 + 0.4 * Math.sin(b.t * 60));
    ctx.beginPath(); ctx.moveTo(b.pts[0][0], b.pts[0][1]); for (let i = 1; i < b.pts.length; i++) ctx.lineTo(b.pts[i][0], b.pts[i][1]);
    ctx.moveTo(b.br[0][0], b.br[0][1]); for (let i = 1; i < b.br.length; i++) ctx.lineTo(b.br[i][0], b.br[i][1]);
    ctx.strokeStyle = hsla(b.h, 70, 70, 0.3 * fl); ctx.lineWidth = 10; ctx.stroke();
    ctx.strokeStyle = `rgba(240,245,255,${0.95 * fl})`; ctx.lineWidth = 2; ctx.stroke();
  }
  // particles
  ctx.lineWidth = 2;
  for (const p of fx) {
    const a = p.seed ? 1 : clamp(1 - p.t / p.max, 0, 1);
    ctx.strokeStyle = hsla(p.h, 95, p.seed ? 70 : 72, 0.9 * a);
    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 0.03, p.y - p.vy * 0.03); ctx.stroke();
  }
  ctx.lineCap = 'butt';
  ctx.globalCompositeOperation = 'source-over';
}

// ---------------------------------------------------------------- module
BT.register({
  name: 'events', order: 94, layers: ['structures', 'plants', 'kin', 'fx', 'ui'],
  init(data, opts) {
    L.gene('olay:yildiz', 0); L.gene('olay:firtina', 0); L.gene('olay:onar', 0);
    const age = world.age || 0;
    S.stars = []; S.scars = []; S.nid = 1; S.storm = null; S.log = [];
    fall = null; fx = []; bolts = []; pending = null;
    if (data && typeof data === 'object' && !opts?.fresh) {
      S.nid = Math.max(1, data.nid | 0);
      if (Array.isArray(data.st)) for (const q of data.st.slice(-6)) if (q && fin(q.x)) S.stars.push({ id: q.id | 0, x: +q.x, h: +q.h || 50, o: q.o ? 1 : 0, b: +q.b || 0, g: String(q.g || '').slice(0, 1), l: +q.l || 0 });
      if (Array.isArray(data.sc)) for (const q of data.sc.slice(-6)) if (q && fin(q.x) && 'btg'.includes(q.k)) S.scars.push({ id: q.id | 0, k: q.k, ref: q.ref, x: +q.x, y: 0, r: +q.r || 0, h: +q.h || 30, d: q.d | 0, f: clamp(+q.f || 0, 0, 1), a: +q.a || age, s: q.s | 0 });
      S.ns = fin(data.ns) && data.ns - age < DAY * 4 ? data.ns : age + nextGap('olay:yildiz');
      S.nf = fin(data.nf) && data.nf - age < DAY * 4 ? data.nf : age + nextGap('olay:firtina');
      if (data.fs && fin(data.fs.dur) && fin(data.fs.t) && data.fs.t < data.fs.dur) S.storm = { t: +data.fs.t, dur: +data.fs.dur, next: 3, hit: data.fs.hit ? 1 : 0, at: +data.fs.at || 30, wd: data.fs.wd < 0 ? -1 : 1, re: 0 };
      if (Array.isArray(data.lg)) S.log = data.lg.filter(e => Array.isArray(e)).slice(-10);
      for (const s of S.stars) if (s.id >= S.nid) S.nid = s.id + 1;
      for (const s of S.scars) if (s.id >= S.nid) S.nid = s.id + 1;
    } else {
      // a new world: the first big event comes a little sooner
      S.ns = age + DAY * rnd(0.6, 1.1);
      S.nf = age + DAY * rnd(1.2, 2);
    }
    refT = 0;
  },
  update,
  draw(ctx, layer) {
    if (layer === 'structures') { if (S.stars.length) drawStars(ctx); }
    else if (layer === 'plants') { if (S.scars.length) drawScars(ctx, 'bg'); }
    else if (layer === 'kin') { if (S.scars.length) drawScars(ctx, 't'); }
    else if (layer === 'fx') { if (fall || bolts.length || fx.length) drawFx(ctx); }
    else if (layer === 'ui') {
      if (stormK > 0.01) {
        // a storm sky: the top of the screen goes heavy and dark
        const g = ctx.createLinearGradient(0, 0, 0, view.H * 0.75);
        g.addColorStop(0, `rgba(7,8,15,${0.5 * stormK})`); g.addColorStop(1, 'rgba(7,8,15,0)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, view.W, view.H * 0.75);
      }
      if (stormK > 0.05 && (BT.sky?.rain?.() ?? 0) < 0.3) {
        // the cold gives no rain: a driving sleet so the storm still reads
        const tt = world.t, wd = S.storm?.wd ?? 1, W = view.W, Hh = view.H;
        ctx.strokeStyle = `rgba(215,225,250,${0.3 * stormK})`; ctx.lineWidth = 1.2;
        ctx.beginPath();
        for (let i = 0; i < 46; i++) {
          const x = (((i * 97.3 + tt * wd * 380) % W) + W) % W, y = ((i * 53.7 + tt * (620 + (i % 5) * 60)) % Hh);
          ctx.moveTo(x, y); ctx.lineTo(x - wd * 12, y - 20);
        }
        ctx.stroke();
      }
      if (flash <= 0.01) return;
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = `rgba(235,238,255,${0.42 * flash * flash})`; ctx.fillRect(0, 0, view.W, view.H);
      ctx.globalCompositeOperation = 'source-over';
    }
  },
  save() {
    const r = Math.round;
    const o = {
      nid: S.nid, ns: r(S.ns), nf: r(S.nf),
      st: S.stars.map(s => ({ id: s.id, x: r(s.x), h: r(s.h), o: s.o, b: r(s.b), g: s.g, l: Math.round((s.l || 0) * 10) / 10 })),
      sc: S.scars.map(s => ({ id: s.id, k: s.k, ref: s.ref, x: r(s.x), r: r(s.r), h: r(s.h), d: s.d, f: Math.round(s.f * 100) / 100, a: r(s.a), s: s.s })),
      lg: S.log,
    };
    if (S.storm) o.fs = { t: r(S.storm.t), dur: S.storm.dur, hit: S.storm.hit, at: S.storm.at, wd: S.storm.wd };
    return o;
  }
});

// ---------------------------------------------------------------- API
BT.events = {
  // the world's big events and the marks they left: [{kind, ...}]
  list() {
    const out = [];
    for (const s of S.stars) out.push({ kind: 'yildiz', id: s.id, x: s.x, hue: s.h, opened: !!s.o, gift: s.g || null, born: s.b, love: s.l || 0 });
    for (const s of S.scars) out.push({ kind: 'yanik', id: s.id, target: s.k === 'b' ? 'build' : s.k === 't' ? 'toy' : 'ground', ref: s.ref, x: s.x, day: s.d, healed: s.f, born: s.a });
    if (S.storm) out.push({ kind: 'firtina', t: S.storm.t, dur: S.storm.dur, struck: !!S.storm.hit });
    return out;
  },
  history: () => S.log.slice(),
  storm: () => !!S.storm,
  next: () => ({ yildiz: S.ns - world.age, firtina: S.nf - world.age }),
  debug: {
    trigger(kind) {
      const k = String(kind || '');
      if (k === 'yildiz' || k === 'star') return startFall();
      if (k === 'firtina' || k === 'storm') { const ok = startStorm(); if (ok) S.storm.at = Math.min(S.storm.at, 6); return ok; }
      if (k === 'simsek' || k === 'strike') return !!strike();
      if (k === 'onar' || k === 'repair') { for (const sc of S.scars) sc.d = Math.min(sc.d, dayN() - 1); refreshRefs(); if (!dueScar()) return false; if (BT.creature.activity) BT.stopActivity(); return tryRun(onarAct); }
      if (k === 'ac' || k === 'open') { const st = nearestStar(BT.creature.x, 1e9); return st ? tryRun(yildizAct) : false; }
      return false;
    },
    state: () => ({ S, fall, fx: fx.length, bolts: bolts.length, pending: !!pending, flash }),
  }
};
})();
