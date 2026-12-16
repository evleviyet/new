/* Basılı Tut — mevsimler (season.js)
   Bir yıl 12 gün (gün 6 dk), her mevsim 3 gün: ilkbahar → yaz → sonbahar → kış.
   Kendi katmanlarında: kar örtüsü, kar taneleri, buz, dökülen yapraklar, yaprak yığınları,
   polenler, ateşböcekleri, kardan figürler. Etkinlikler: buzda kayma, kardan figür, yaprağa dalma,
   ateşböceği dansı. Diğer modüller BT.season'ı okuyabilir. */
(function () {
'use strict';
const BT = window.BT; if (!BT || !BT.util) return;
const { clamp, lerp, U } = BT.util;
const learn = BT.learn, world = BT.world, view = BT.view;
const TAU = Math.PI * 2, AMBER = 36, DAY = 360, YEAR = 12;
const NAMES = ['ilkbahar', 'yaz', 'sonbahar', 'kis'];
const SHUE = [125, 55, 12, 205];               // the hue each season leans to
const LEAFH = [356, 8, 48, 332, 18];           // leaf colours (kept off the amber of approval)
const sstep = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
const mod = (a, n) => ((a % n) + n) % n;
const mixH = (a, b, k) => a + ((((b - a) % 360) + 540) % 360 - 180) * k;
const hsh = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const hsla = (h, s, l, a) => `hsla(${mod(h, 360).toFixed(0)},${s}%,${l}%,${clamp(a, 0, 1).toFixed(3)})`;
const ground = x => { try { const y = BT.terrain?.heightAt?.(x); return Number.isFinite(y) ? y : 0; } catch (_) { return 0; } };
const water = x => { try { const s = BT.terrain?.waterAt?.(x); return Number.isFinite(s) ? s : null; } catch (_) { return null; } };
const cHue = () => { try { const h = BT.creatureLook?.hue?.(); return Number.isFinite(h) ? h : 200; } catch (_) { return 200; } };
const skyLight = () => { try { const l = BT.sky?.light?.(); return Number.isFinite(l) ? l : 0.6; } catch (_) { return 0.6; } };
const skyRain = () => { try { return +BT.sky?.rain?.() || 0; } catch (_) { return 0; } };
const skyWind = () => { try { return +BT.sky?.wind?.() || 0; } catch (_) { return 0; } };
const warm = o => !!learn?.warm?.(o);
const ev = (key, genes, target) => { try { learn?.event?.(key, genes, target); } catch (_) {} };
const emit = (n, d) => { try { BT.bus?.emit?.(n, d); } catch (_) {} };
const express = (e, s) => { try { BT.creatureLook?.express?.(e, s); } catch (_) {} };

// ---------------------------------------------------------------- state
const S = { d: 0, figs: [], piles: [], nid: 1, last: null, ice: { love: 0 }, swarm: { love: 0 }, pol: { love: 0 }, sparks: [], trails: [], bursts: [], flock: null, hitT: -9 };
const Q = { ph: 0, idx: 0, name: 'ilkbahar', w: [1, 0, 0, 0], temp: 0, snow: 0, ice: 0, fall: 0, leaves: 0, litter: 0, pollen: 0, flies: 0, grow: 1, hue: SHUE[0], night: 0 };

function compute() {
  const ph = mod(S.d / YEAR, 1); Q.ph = ph;
  const i = Math.min(3, Math.floor(ph * 4)), f = ph * 4 - i, B = 0.12;
  Q.idx = i; Q.name = NAMES[i]; Q.w = [0, 0, 0, 0];
  if (f < B) { const k = 0.5 + 0.5 * f / B; Q.w[i] = k; Q.w[(i + 3) % 4] = 1 - k; }
  else if (f > 1 - B) { const k = 0.5 + 0.5 * (1 - f) / B; Q.w[i] = k; Q.w[(i + 1) % 4] += 1 - k; }
  else Q.w[i] = 1;
  let cx = 0, cy = 0; for (let k = 0; k < 4; k++) { cx += Math.cos(SHUE[k] / 57.3) * Q.w[k]; cy += Math.sin(SHUE[k] / 57.3) * Q.w[k]; }
  Q.hue = mod(Math.atan2(cy, cx) * 57.3, 360);
  Q.temp = Math.cos(TAU * (ph - 0.375));
  Q.snow = ph >= 0.75 ? sstep(0.765, 0.81, ph) : (ph < 0.05 ? 1 - sstep(0, 0.05, ph) : 0);
  Q.ice = ph >= 0.75 ? sstep(0.79, 0.83, ph) : (ph < 0.03 ? 1 - sstep(0, 0.03, ph) : 0);
  Q.fall = ph > 0.7 ? sstep(0.74, 0.77, ph) * (1 - sstep(0.95, 0.995, ph)) : 0;
  Q.leaves = sstep(0.515, 0.56, ph) * (1 - sstep(0.71, 0.765, ph));
  Q.litter = sstep(0.53, 0.6, ph) * (1 - sstep(0.79, 0.83, ph));
  Q.pollen = sstep(0.015, 0.05, ph) * (1 - sstep(0.21, 0.255, ph));
  Q.flies = sstep(0.265, 0.3, ph) * (1 - sstep(0.46, 0.505, ph));
  Q.grow = clamp(0.2 + 0.85 * (Q.w[0] + Q.w[1]) + 0.3 * Q.w[2], 0, 1);
  Q.night = clamp((0.6 - skyLight()) / 0.35, 0, 1);
}

// ---------------------------------------------------------------- particles
const mk = n => Array.from({ length: n }, () => ({ on: false, x: 0, y: 0, vx: 0, vy: 0, a: 0, b: 0, c: 0, t: 0 }));
const P = { snow: mk(110), leaf: mk(22), pollen: mk(40), fly: mk(22) };
const rnd = (a, b) => a + Math.random() * (b - a);
function viewBox() { const l = view.left(), r = view.right(); return [l, r, view.top(), view.bottom()]; }

function spawnSnow(p, l, r, t, b, anywhere) { p.on = true; p.x = rnd(l - 30, r + 30); p.y = anywhere ? rnd(t, b) : t - rnd(5, 60); p.vy = rnd(35, 75); p.a = rnd(0, TAU); p.b = rnd(0.9, 2.2); p.c = Math.random(); }
function spawnLeaf(p, l, r, t, b, anywhere) { p.on = true; p.x = rnd(l - 40, r + 40); p.y = anywhere ? rnd(t, b - 100) : t - rnd(5, 60); p.vy = rnd(28, 55); p.vx = 0; p.a = rnd(0, TAU); p.b = rnd(1.2, 3.2) * (Math.random() < 0.5 ? -1 : 1); p.c = Math.floor(Math.random() * LEAFH.length); p.t = rnd(0, 10); }
function spawnPollen(p, l, r) { p.on = true; p.x = rnd(l, r); const g = ground(p.x); p.y = g - rnd(4, 220); p.vy = -rnd(6, 18); p.a = rnd(0, TAU); p.t = 0; p.b = rnd(5, 10); p.c = Math.random(); }
function spawnFly(p, l, r) { p.on = true; p.x = rnd(l, r); const g = ground(p.x); p.y = g - rnd(18, 150); p.a = rnd(0, TAU); p.b = rnd(0.5, 1.3); p.c = Math.random(); p.vx = rnd(-10, 10); p.vy = 0; p.t = 0; }

function stepPool(arr, want, dt, spawn, step) {
  const [l, r, t, b] = viewBox(), n = Math.round(arr.length * clamp(want, 0, 1));
  for (let i = 0; i < arr.length; i++) {
    const p = arr[i];
    if (!p.on) { if (i < n) spawn(p, l, r, t, b, true); continue; }
    if (step(p, dt, l, r, t, b)) { if (i < n) spawn(p, l, r, t, b, false); else p.on = false; }
    else if (p.x < l - 60) p.x += r - l + 100; else if (p.x > r + 60) p.x -= r - l + 100;
  }
}
const W = { t: 0 };
function stepSnow(p, dt, l, r, t, b) {
  p.a += dt * p.b; p.y += p.vy * dt * (0.6 + 0.4 * p.b); p.x += (skyWind() * 70 + Math.sin(p.a) * 14) * dt;
  return p.y > Math.min(b + 20, ground(p.x)) || p.y < t - 200;
}
function stepLeaf(p, dt, l, r, t, b) {
  p.t += dt; p.a += p.b * dt;
  p.x += (skyWind() * 60 + Math.sin(p.t * 1.7) * 28) * dt; p.y += (p.vy + Math.cos(p.t * 1.7) * 18) * dt;
  return p.y > Math.min(b + 20, ground(p.x) - 2) || p.y < t - 200;
}
function stepPollen(p, dt) {
  p.t += dt; p.a += dt * 1.3; p.x += (Math.sin(p.a) * 9 + skyWind() * 30) * dt; p.y += p.vy * dt;
  return p.t > p.b;
}
function stepFly(p, dt) {
  p.t += dt; p.a += dt * p.b;
  const g = ground(p.x), c = BT.creature, fl = S.flock;
  let tx = p.x + Math.cos(p.a) * 40, ty = g - 50 - 40 * Math.sin(p.a * 0.7 + p.c * 6);
  if (fl && c) { const k = p.c * TAU + world.t * (0.8 + p.c); tx = c.x + Math.cos(k) * (30 + 50 * p.c); ty = c.y + Math.sin(k * 1.3) * (22 + 30 * p.c); }
  p.vx += ((tx - p.x) * (fl ? 2.2 : 0.4) - p.vx * 0.9) * dt; p.vy += ((ty - p.y) * (fl ? 2.2 : 0.4) - p.vy * 0.9) * dt;
  p.x += p.vx * dt; p.y += p.vy * dt;
  if (p.y > g - 6) { p.y = g - 6; p.vy = -Math.abs(p.vy); }
  return p.t > 40 && !fl;
}

// ---------------------------------------------------------------- ice: lakes and dug ponds freeze
function frozenAt(x) { if (Q.ice < 0.9) return null; return water(x); }
function findRink(x, range) {
  let best = null;
  for (let k = 0; k <= Math.ceil(range / 110); k++) for (const xx of k ? [x - k * 110, x + k * 110] : [x]) {
    if (best) break;
    if (water(xx) === null) continue;
    let x0 = xx, x1 = xx; while (x0 > xx - 600 && water(x0 - 8) !== null) x0 -= 8; while (x1 < xx + 600 && water(x1 + 8) !== null) x1 += 8;
    if (x1 - x0 >= 70) best = { x0: x0 + 10, x1: x1 - 10, y: water((x0 + x1) / 2) ?? water(xx) };
  }
  return best;
}
function iceCollide(b, h) {
  if (Q.ice < 0.9 || !b) return;
  const s = water(b.x); if (s === null) return;
  const r = b.r || 10;
  if (b.y <= s + r * 0.25) {
    if (b.y + r <= s) return;
    b.y = s - r;
    if (b.vy > 0) {
      const vn = b.vy; b.vy = -vn * 0.12;
      if (vn > 220 && world.t - S.hitT > 0.25) {
        S.hitT = world.t;
        emit('hit', { kind: 'ice', x: b.x, y: s, hue: 195, strength: clamp(vn / 900, 0, 1) });
        b.touched?.({ key: 'mevsim:buz', genes: { 'mevsim:kay': 0.4 }, target: S.ice, kind: 'ice', x: b.x, y: s });
      }
    }
    b.vx *= 1 - 0.03 * h; b.grounded = world.t;   // almost no friction
  } else if (b.y - r < s) { b.y = s + r; if (b.vy < 0) b.vy = 0; }
}

// ---------------------------------------------------------------- snow figures & leaf piles
const pileH = p => 10 + 26 * p.a, pileW = p => 30 + 40 * p.a;
function freeSpot(x0, spread, minGap) {
  for (let k = 0; k < 10; k++) {
    const x = Math.round(x0 + rnd(-spread, spread));
    if (water(x) !== null || water(x - 30) !== null || water(x + 30) !== null) continue;
    if (Math.abs(ground(x + 20) - ground(x - 20)) > 30) continue;
    if (S.figs.some(f => Math.abs(f.x - x) < minGap) || S.piles.some(p => Math.abs(p.x - x) < minGap)) continue;
    return x;
  }
  return null;
}
function ensurePiles(full) {
  if (Q.litter < 0.15 || S.piles.length >= 2) return;
  const c = BT.creature; if (!c) return;
  let near = []; try { near = (BT.garden?.list?.() || []).filter(p => p && Number.isFinite(p.x) && Math.abs(p.x - c.x) < 500); } catch (_) {}
  const base = near.length ? near[Math.floor(Math.random() * near.length)].x : (c.home ?? c.x);
  const x = freeSpot(base, 160, 90);
  if (x !== null) S.piles.push({ id: S.nid++, x, a: full ? 0.85 : 0.1, love: 0, _sh: 0 });
}
function figBalls(f) {
  const out = [], m = f.melt ?? 1; let y = ground(f.x);
  for (let i = 0; i < f.n; i++) {
    const g = i < f.b ? 1 : i === f.b ? f.g : 0; if (g <= 0) break;
    const r = f.r0 * Math.pow(0.72, i) * (0.35 + 0.65 * g) * (0.4 + 0.6 * m);
    const cy = i === 0 ? y - r * (0.7 + 0.3 * m) : y - r * 0.8;
    out.push({ x: f.x + Math.sin(i * 2.1 + f.id) * 2 * (1 - m), y: cy, r }); y = cy - r;
  }
  return out;
}

// ---------------------------------------------------------------- activities
const gU = (n, d = 0) => U(learn?.expr?.(n, d) ?? d);
const liking = n => 0.6 + 0.8 * gU(n, 0);
const toFly = c => { c.mode = 'fly'; };

const SKATE = {
  id: 'mevsim.kay', prior: 0.2, tags: ['oyun', 'hava', 'arazi'], maxTime: 26,
  score(c) {
    if (Q.ice < 0.95) return 0;
    if (!S._rink || world.t - S._rinkT > 4 || Math.abs(S._rinkX - c.x) > 150) { S._rink = findRink(c.x, 900); S._rinkT = world.t; S._rinkX = c.x; }
    return S._rink ? 0.7 * liking('mevsim:kay') : 0;
  },
  start(c) {
    const rk = findRink(c.x, 950); if (!rk || !Number.isFinite(rk.y)) return null;
    return { rk, st: 'go', t: 0, v: 0, dir: c.x < (rk.x0 + rk.x1) / 2 ? 1 : -1, jh: 0, jv: 0, spin: 0, trail: 0, n: 0 };
  },
  update(s, dt) {
    const c = BT.creature, rk = s.rk; s.t += dt;
    if (Q.ice < 0.9) return true;
    if (s.st === 'go') {
      c.mode = 'fly';
      const tx = clamp(c.x, rk.x0, rk.x1);
      if (c.flyTo(tx, rk.y - c.r - 6, dt, 1.2) || s.t > 9) { s.st = 'skate'; c.y = rk.y - c.r; s.v = s.dir * 40; }
      return false;
    }
    c.mode = 'scripted';
    const sp = 140 + 200 * gU('mevsim:kay', 0), edge = 30 + Math.abs(s.v) * 0.25;
    s.v += (s.dir * sp - s.v) * Math.min(1, dt * 1.3);
    c.x = clamp(c.x + s.v * dt, rk.x0, rk.x1);
    if ((s.dir > 0 && c.x > rk.x1 - edge) || (s.dir < 0 && c.x < rk.x0 + edge)) {
      s.dir *= -1; s.n++;
      if (Math.random() < 0.35 + 0.4 * gU('mevsim:kay', 0)) s.spin = 1;
      ev('mevsim:kay:don', { 'mevsim:kay': 0.6 }, S.ice);
    }
    if (s.jh === 0 && s.jv === 0 && Math.abs(s.v) > sp * 0.8 && Math.random() < dt * 0.35) { s.jv = -(260 + 120 * gU('mevsim:kay', 0)); ev('mevsim:kay:zipla', { 'mevsim:kay': 0.6 }, S.ice); }
    if (s.jv !== 0 || s.jh < 0) {
      s.jv += 900 * dt; s.jh += s.jv * dt;
      if (s.jh >= 0) { s.jh = 0; s.jv = 0; emit('hit', { kind: 'ice', x: c.x, y: rk.y, hue: 195, strength: 0.4 }); express('joy', 0.6); }
    }
    if (s.spin > 0) { s.spin = Math.max(0, s.spin - dt * 0.9); }
    c.y = rk.y - c.r + s.jh;
    c.heading = (s.v > 0 ? 0 : Math.PI) + (s.spin > 0 ? (1 - s.spin) * TAU * 2 : 0);
    c.vx = s.v; c.vy = s.jv;
    s.trail -= dt;
    if (s.trail <= 0 && s.jh > -2) { s.trail = 0.05; S.trails.push({ x: c.x, y: rk.y, t: world.t }); if (S.trails.length > 90) S.trails.shift(); }
    return s.t > 13 + 8 * gU('mevsim:kay', 0) && s.jh === 0;
  },
  end: toFly
};

const SNOWMAN = {
  id: 'mevsim.kardan', prior: 0.15, tags: ['yapma', 'oyun'], maxTime: 34,
  score(c) {
    if (Q.snow < 0.75) return 0;
    const n = S.figs.filter(f => Math.abs(f.x - c.x) < 700).length;
    return (n >= 4 ? 0.12 : 0.5) * liking('mevsim:kardan');
  },
  start(c) {
    const x = freeSpot(c.x, 220, 70); if (x === null) return null;
    if (S.figs.length >= 6) { let w = 0; for (let i = 1; i < S.figs.length; i++) if ((S.figs[i].love || 0) < (S.figs[w].love || 0)) w = i; const old = S.figs.splice(w, 1)[0]; emit('removed', { kind: 'kardan', id: old.id }); }
    const k = gU('mevsim:kardan', 0);
    const f = { id: S.nid++, x, n: 2 + Math.round(2 * k), r0: 13 + 9 * k, b: 0, g: 0, face: 0, hue: Math.round(cHue()), love: 0, melt: 1, _warm: 0 };
    S.figs.push(f);
    return { f, st: 'go', t: 0, ang: 0 };
  },
  update(s, dt) {
    const c = BT.creature, f = s.f; s.t += dt;
    if (!S.figs.includes(f) || Q.snow < 0.4) return true;
    if (s.st === 'go') {
      c.mode = 'fly';
      if (c.flyTo(f.x, ground(f.x) - 50, dt, 1.1) || s.t > 9) { s.st = 'roll'; s.t = 0; }
      return false;
    }
    c.mode = 'scripted';
    const balls = figBalls(f), top = balls[balls.length - 1];
    if (s.st === 'roll') {
      f.g = Math.min(1, f.g + dt * (0.45 + 0.2 * Math.random()));
      const cur = balls[f.b] || top || { x: f.x, y: ground(f.x) - 10, r: 6 };
      s.ang += dt * 5;
      const R = cur.r + c.r + 6;
      c.x = lerp(c.x, cur.x + Math.cos(s.ang) * R, Math.min(1, dt * 10)); c.y = lerp(c.y, Math.min(ground(c.x) - c.r, cur.y + Math.sin(s.ang) * R * 0.7), Math.min(1, dt * 10));
      c.vx = -Math.sin(s.ang) * 120; c.vy = Math.cos(s.ang) * 80;
      if (f.g >= 1) {
        f.b++; f.g = 0;
        ev('mevsim:kardan:' + f.id, { 'mevsim:kardan': 0.6 }, f);
        emit('hit', { kind: 'kar', x: cur.x, y: cur.y, hue: 200, strength: 0.25 });
        if (f.b >= f.n) { s.st = 'face'; s.t = 0; }
      }
      return false;
    }
    if (s.st === 'face') {
      c.x = lerp(c.x, top.x + 26, Math.min(1, dt * 4)); c.y = lerp(c.y, top.y - 4, Math.min(1, dt * 4)); c.vx = -20; c.vy = 0;
      f.face = Math.min(1, s.t / 1.2);
      if (s.t > 1.4) { s.st = 'look'; s.t = 0; ev('mevsim:kardan:' + f.id, { 'mevsim:kardan': 0.8 }, f); emit('built', { kind: 'kardan', id: f.id, x: f.x, y: top.y, hue: f.hue }); express('joy', 0.9); }
      return false;
    }
    c.x = lerp(c.x, f.x + 50, Math.min(1, dt * 2)); c.y = lerp(c.y, top.y - 40, Math.min(1, dt * 2)); c.vx = -10; c.vy = 0;
    return s.t > 2.2;
  },
  end(s) { toFly(BT.creature); if (s?.f && s.f.b === 0) S.figs = S.figs.filter(f => f !== s.f); else if (s?.f) { s.f.b = Math.max(s.f.b, 1); s.f.g = 0; } }
};

const LEAFDIVE = {
  id: 'mevsim.yaprak', prior: 0.2, tags: ['oyun'], maxTime: 24,
  score(c) {
    if (Q.litter < 0.3) return 0;
    return S.piles.some(p => p.a > 0.3 && Math.abs(p.x - c.x) < 900) ? 0.7 * liking('mevsim:yaprak') : 0;
  },
  start(c) {
    let best = null; for (const p of S.piles) if (p.a > 0.3 && (!best || Math.abs(p.x - c.x) < Math.abs(best.x - c.x))) best = p;
    if (!best) return null;
    return { p: best, st: 'up', t: 0, n: 0, max: 2 + Math.round(2 * gU('mevsim:yaprak', 0)), vy: 0, ox: rnd(-12, 12) };
  },
  update(s, dt) {
    const c = BT.creature, p = s.p, g = ground(p.x); s.t += dt;
    if (!S.piles.includes(p)) return true;
    if (s.st === 'up') {
      c.mode = 'fly';
      const hy = g - 130 - 90 * gU('mevsim:yaprak', 0);
      if (c.flyTo(p.x + s.ox, hy, dt, 1.2) || s.t > 8) { s.st = 'dive'; s.vy = 60; s.t = 0; express('curious', 0.6); }
      return false;
    }
    c.mode = 'scripted';
    if (s.st === 'dive') {
      s.vy += 1500 * dt; c.y += s.vy * dt; c.x = lerp(c.x, p.x, Math.min(1, dt * 3)); c.vx = 0; c.vy = s.vy; c.heading = Math.PI / 2;
      if (c.y >= g - pileH(p) * 0.6) {
        c.y = g - pileH(p) * 0.6; s.st = 'bury'; s.t = 0; s.n++;
        const str = clamp(s.vy / 900, 0.2, 1);
        burstLeaves(p, str); p._sh = 1;
        ev('mevsim:yaprak:' + p.id, { 'mevsim:yaprak': 0.7 }, p);
        emit('hit', { kind: 'yaprak', x: p.x, y: g, hue: 20, strength: str * 0.6 });
        express('joy', 0.9);
      }
      return false;
    }
    // bury: wiggle inside the pile, then out again
    c.x = p.x + Math.sin(s.t * 14) * 5; c.y = g - pileH(p) * 0.5 + Math.abs(Math.sin(s.t * 9)) * 3; c.vx = Math.cos(s.t * 14) * 60; c.vy = 0;
    if (s.t > 1) {
      if (s.n >= s.max) { c.launch?.(rnd(-60, 60), -320); return true; }
      s.st = 'up'; s.t = 0; s.ox = rnd(-15, 15);
    }
    return false;
  },
  end(s) { const c = BT.creature; if (c.mode === 'scripted') toFly(c); }
};

const FIREFLY = {
  id: 'mevsim.isik', prior: 0.1, tags: ['dinlenme', 'hava'], maxTime: 20,
  score() { return !BT.fauna && Q.flies > 0.5 && Q.night > 0.5 ? 0.45 * liking('mevsim:isik') : 0; },   // fauna.js owns fireflies when present
  start(c) { return { t: 0, x0: c.x, y0: ground(c.x) - 120, beat: 0 }; },
  update(s, dt) {
    const c = BT.creature; s.t += dt; S.flock = c;
    const k = s.t * 0.7, tx = s.x0 + Math.sin(k) * 90, ty = s.y0 + Math.sin(k * 2) * 35;
    c.mode = 'fly'; c.flyTo(tx, ty, dt, 0.45);
    s.beat += dt;
    if (s.beat > 2.6) { s.beat = 0; S.swarm._flash = 1; ev('mevsim:isik', { 'mevsim:isik': 0.6 }, S.swarm); }
    return s.t > 12 + 6 * gU('mevsim:isik', 0) || Q.flies < 0.3;
  },
  end() { S.flock = null; }
};

const POLLEN = {
  id: 'mevsim.polen', prior: 0.15, tags: ['oyun', 'keşif'], maxTime: 18,
  score() { return Q.pollen > 0.5 && skyLight() > 0.35 ? 0.45 * liking('mevsim:polen') : 0; },
  start() { return { t: 0, tgt: null, n: 0 }; },
  update(s, dt) {
    const c = BT.creature; s.t += dt; c.mode = 'fly';
    if (!s.tgt || !s.tgt.on || s.tgt.t > s.tgt.b - 0.3) {
      s.tgt = null; let bd = 1e9;
      for (const p of P.pollen) if (p.on && p.t < p.b - 1.5) { const d = Math.hypot(p.x - c.x, p.y - c.y); if (d < bd) { bd = d; s.tgt = p; } }
      if (!s.tgt) { c.wander?.(dt); return s.t > 6; }
    }
    const p = s.tgt;
    if (c.flyTo(p.x, p.y, dt, 0.8 + 0.6 * gU('mevsim:polen', 0)) || Math.hypot(p.x - c.x, p.y - c.y) < 16) {
      p.t = p.b; s.tgt = null; s.n++;
      if (S.sparks.length < 12) S.sparks.push({ x: p.x, y: p.y, t: 0 });
      ev('mevsim:polen', { 'mevsim:polen': 0.5 }, S.pol); express('joy', 0.4);
      emit('hit', { kind: 'polen', x: p.x, y: p.y, hue: 62, strength: 0.15 });
    }
    return s.n >= 5 + Math.round(5 * gU('mevsim:polen', 0)) || Q.pollen < 0.3;
  },
  end() {}
};

function burstLeaves(p, str) {
  const n = Math.round(8 + 14 * str * p.a);
  for (let i = 0; i < n; i++) {
    if (S.bursts.length > 40) S.bursts.shift();
    const a = -Math.PI / 2 + rnd(-1.1, 1.1), v = rnd(120, 340) * str;
    S.bursts.push({ x: p.x + rnd(-pileW(p) * 0.5, pileW(p) * 0.5), y: ground(p.x) - pileH(p) * 0.6, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: rnd(0, TAU), vr: rnd(-8, 8), c: i % LEAFH.length, t: 0, warm: p });
  }
  p.a = Math.max(0.35, p.a * 0.92);
}

// ---------------------------------------------------------------- update
let lastName = null, booted = false;
function update(dt) {
  S.d += dt / DAY;
  compute();
  if (!booted) { booted = true; lastName = Q.name; emit('season', { name: Q.name, boot: true }); }
  else if (Q.name !== lastName) { lastName = Q.name; emit('season', { name: Q.name }); }
  W.t += dt;
  const decay = Math.exp(-dt * 3);
  // weather particles
  const fall = Q.fall * (0.6 + 0.4 * Math.max(skyRain(), BT.sky?.cloudCover?.() ?? 0.5));   // the sky holds its rain back in the cold
  stepPool(P.snow, fall, dt, spawnSnow, stepSnow);
  stepPool(P.leaf, Q.leaves * (0.6 + 0.4 * Math.abs(skyWind())), dt, spawnLeaf, stepLeaf);
  stepPool(P.pollen, Q.pollen * (0.55 + 0.45 * clamp(skyLight() * 1.4, 0, 1)), dt, spawnPollen, stepPollen);
  stepPool(P.fly, Q.flies * Q.night, dt, spawnFly, stepFly);
  // piles
  ensurePiles(false);
  for (let i = S.piles.length - 1; i >= 0; i--) {
    const p = S.piles[i];
    if (Q.litter > 0.2 && Q.leaves > 0.1) p.a = Math.min(1, p.a + dt * 0.012 * Q.leaves);
    else if (Q.litter < 0.2) p.a -= dt * 0.01;
    p._sh *= decay; p._warm = (p._warm || 0) * decay;
    if (p.a <= 0) S.piles.splice(i, 1);
  }
  // figures melt when the snow goes
  for (let i = S.figs.length - 1; i >= 0; i--) {
    const f = S.figs[i]; f._warm = (f._warm || 0) * decay;
    if (Q.snow < 0.5) f.melt -= dt * 0.025; else f.melt = Math.min(1, f.melt + dt * 0.05);
    if (f.melt <= 0) { S.figs.splice(i, 1); emit('removed', { kind: 'kardan', id: f.id }); }
  }
  S.ice._warm = (S.ice._warm || 0) * decay; S.pol._warm = (S.pol._warm || 0) * decay;
  for (let i = S.sparks.length - 1; i >= 0; i--) { S.sparks[i].t += dt; if (S.sparks[i].t > 0.5) S.sparks.splice(i, 1); } S.swarm._warm = (S.swarm._warm || 0) * decay;
  S.swarm._flash = (S.swarm._flash || 0) * Math.exp(-dt * 2.5);
  // leaf bursts
  for (let i = S.bursts.length - 1; i >= 0; i--) {
    const b = S.bursts[i]; b.t += dt;
    b.vy += 420 * dt; b.vx *= Math.exp(-dt * 1.8); b.vy *= Math.exp(-dt * (b.vy > 0 ? 3.2 : 1.2));
    b.x += (b.vx + Math.sin(b.t * 6 + b.r) * 20) * dt; b.y += b.vy * dt; b.r += b.vr * dt;
    if (b.t > 3 || b.y > ground(b.x) - 1) S.bursts.splice(i, 1);
  }
  while (S.trails.length && world.t - S.trails[0].t > 6) S.trails.shift();
  if (Q.ice < 0.5 && S.trails.length) S.trails.length = 0;
}

// ---------------------------------------------------------------- draw
function drawLeafShape(ctx, x, y, ang, s) {
  const ca = Math.cos(ang) * s, sa = Math.sin(ang) * s;
  const ax = x - ca, ay = y - sa, bx = x + ca, by = y + sa, nx = -sa * 0.55, ny = ca * 0.55;
  ctx.moveTo(ax, ay); ctx.quadraticCurveTo(x + nx, y + ny, bx, by); ctx.quadraticCurveTo(x - nx, y - ny, ax, ay);
}
function drawGround(ctx) {
  const l = view.left() - 20, r = view.right() + 20, t = world.t;
  // snow cover: a thin light that follows the ground, patchy while it comes and goes
  if (Q.snow > 0.01) {
    const STEP = 10, i0 = Math.floor(l / STEP), i1 = Math.ceil(r / STEP);
    ctx.beginPath();
    let open = false;
    for (let i = i0; i <= i1; i++) {
      const x = i * STEP, on = hsh(i * 0.37 + 3) * 0.92 < Q.snow && water(x) === null;
      if (!on) { open = false; continue; }
      const y = ground(x) - 1.2;
      if (!open) { ctx.moveTo(x, y); open = true; } else ctx.lineTo(x, y);
    }
    const h = mixH(205, cHue(), 0.15);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = hsla(h, 40, 85, 0.18 * Q.snow); ctx.lineWidth = 12; ctx.stroke();
    ctx.strokeStyle = hsla(h, 25, 90, 0.55 * Q.snow); ctx.lineWidth = 4.5; ctx.stroke();
    ctx.strokeStyle = hsla(h, 30, 97, 0.9 * Q.snow); ctx.lineWidth = 1.6; ctx.stroke();
    // glints
    ctx.fillStyle = hsla(h, 50, 96, 0.9 * Q.snow);
    ctx.beginPath();
    for (let i = Math.floor(l / 23); i <= Math.ceil(r / 23); i++) {
      const tw = Math.sin(t * (1 + hsh(i) * 2) + i * 3.1); if (tw < 0.85 || hsh(i * 0.37 + 3) * 0.92 >= Q.snow) continue;
      const x = i * 23 + hsh(i + 9) * 18; ctx.rect(x - 0.8, ground(x) - 2.2, 1.6, 1.6);
    }
    ctx.fill();
  }
  // fallen leaves on the ground
  if (Q.litter > 0.02) {
    const STEP = 13;
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      for (let i = Math.floor(l / STEP); i <= Math.ceil(r / STEP); i++) {
        if (i % 3 !== k || hsh(i * 0.71) > Q.litter * 0.7 - (Q.snow > 0.3 ? 0.4 * Q.snow : 0)) continue;
        const x = i * STEP + hsh(i + 2) * 8; if (water(x) !== null) continue;
        drawLeafShape(ctx, x, ground(x) - 1.5, hsh(i + 5) * 0.8 - 0.4, 2.4);
      }
      ctx.strokeStyle = hsla(LEAFH[k], 70, 58, 0.55 * Q.litter); ctx.lineWidth = 1; ctx.stroke();
    }
  }
}
// frozen stretches on screen; shared by the sheet ('back', under bridges and roads) and the rim ('front')
let iceRunsKey = '', iceRuns = [];
function iceSpans() {
  const z = view.zoom || 1, key = world.t + ':' + view.cam.x + ':' + view.cam.y + ':' + z + ':' + view.W;
  if (key === iceRunsKey) return iceRuns;
  iceRunsKey = key; iceRuns = [];
  const STEP = Math.max(8, Math.round(2.5 / z)), l = view.left() - 10, r = view.right() + 10;
  let cur = null;
  for (let x = Math.floor(l / STEP) * STEP; x <= r; x += STEP) {
    const s = water(x);
    if (s === null) { cur = null; continue; }
    if (!cur || Math.abs(s - cur.y) > 2) { cur = { x0: x, x1: x, y: s }; iceRuns.push(cur); } else cur.x1 = x;
  }
  iceRuns.step = STEP;
  return iceRuns;
}
// the frozen parts of a run: it freezes in from the shores
function iceParts(rn, a) {
  if (a > 0.97) return [[rn.x0 - 4, rn.x1 + 4]];
  const L = (rn.x1 - rn.x0) / 2 * a;
  return [[rn.x0 - 4, rn.x0 + L], [rn.x1 - L, rn.x1 + 4]];
}
// a pale cracked sheet with a slow shine, drawn behind structures so bridges stay on top
function drawIceSheet(ctx) {
  if (Q.ice < 0.01) return;
  const runs = iceSpans(); if (!runs.length) return;
  const wm = warm(S.ice), h = wm ? AMBER : mixH(195, cHue(), 0.12), a = Q.ice, t = world.t, D = 20, ST = Math.max(6, runs.step);
  const sheet = new Path2D();
  for (const rn of runs) for (const [xa, xb] of iceParts(rn, a)) {
    if (xb - xa < 2) continue;
    sheet.moveTo(xa, rn.y);
    sheet.lineTo(xb, rn.y);
    for (let x = xb; x >= xa; x -= ST) sheet.lineTo(x, Math.max(rn.y, Math.min(rn.y + D, ground(x))));
    sheet.lineTo(xa, rn.y);
    sheet.closePath();
  }
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = hsla(h, 30, wm ? 58 : 78, 0.5 * a); ctx.fill(sheet);
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = hsla(h, 45, 82, 0.16 * a); ctx.fill(sheet);
  ctx.save(); ctx.clip(sheet);
  ctx.lineCap = 'round';
  // surface frost glow
  ctx.beginPath();
  for (const rn of runs) { ctx.moveTo(rn.x0 - 4, rn.y + 2); ctx.lineTo(rn.x1 + 4, rn.y + 2); }
  ctx.strokeStyle = hsla(h, 60, 85, 0.22 * a); ctx.lineWidth = 5; ctx.stroke();
  // cracks: zigzags down into the ice, with a small branch
  ctx.beginPath();
  for (const rn of runs) {
    for (let i = Math.ceil(rn.x0 / 27); i * 27 < rn.x1; i++) {
      const x = i * 27 + hsh(i) * 12, k = hsh(i + 7), k2 = hsh(i + 13), y = rn.y + 1;
      const x1 = x + (k - 0.5) * 12, y1 = y + 4 + 4 * k, x2 = x1 + (k2 - 0.5) * 16 + 2, y2 = y1 + 5 + 4 * k2;
      ctx.moveTo(x, y); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2);
      if (k2 > 0.4) { ctx.moveTo(x1, y1); ctx.lineTo(x1 + (k2 - 0.5) * -14 - 4, y1 + 3 + 3 * k); }
    }
  }
  ctx.strokeStyle = hsla(h, 40, 94, 0.65 * a); ctx.lineWidth = 0.9; ctx.stroke();
  // shine: a slanted glint sliding slowly across each sheet
  ctx.beginPath();
  for (const rn of runs) {
    const span = rn.x1 - rn.x0 + 60; if (span < 70) continue;
    const gx = rn.x0 - 30 + ((t * 18 + hsh(Math.round(rn.x0 / 50)) * span) % span);
    ctx.moveTo(gx, rn.y + 1); ctx.lineTo(gx - 9, rn.y + D);
    ctx.moveTo(gx + 7, rn.y + 1); ctx.lineTo(gx + 2, rn.y + D * 0.6);
  }
  ctx.strokeStyle = hsla(h, 50, 96, (0.28 + 0.12 * Math.sin(t * 1.7)) * a); ctx.lineWidth = 2.2; ctx.stroke();
  ctx.restore();
}
function drawIce(ctx) {
  if (Q.ice < 0.01) return;
  const runs = iceSpans(); if (!runs.length) return;
  const wm = warm(S.ice), h = wm ? AMBER : mixH(195, cHue(), 0.12), a = Q.ice;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (const rn of runs) for (const [xa, xb] of iceParts(rn, a)) { ctx.moveTo(xa, rn.y); ctx.lineTo(xb, rn.y); }
  // a thin pale rim over the water's own line (the wide glow lives in the sheet, under the bridges)
  ctx.strokeStyle = hsla(h, 45, wm ? 70 : 92, 0.9 * a); ctx.lineWidth = 1.5; ctx.stroke();
  // skate marks
  if (S.trails.length > 1) {
    ctx.beginPath();
    for (let i = 1; i < S.trails.length; i++) {
      const p = S.trails[i - 1], q = S.trails[i]; if (q.t - p.t > 0.15) continue;
      ctx.moveTo(p.x, p.y + 2 + Math.sin(p.x * 0.06) * 1.2); ctx.lineTo(q.x, q.y + 2 + Math.sin(q.x * 0.06) * 1.2);
    }
    ctx.strokeStyle = hsla(wm ? AMBER : cHue(), 80, 75, 0.55 * a); ctx.lineWidth = 1; ctx.stroke();
  }
}
function drawPiles(ctx) {
  for (const p of S.piles) {
    const w = pileW(p), hgt = pileH(p); if (!view.visible(p.x - w, p.x + w, 20) || p.a < 0.02) continue;
    const g = ground(p.x), wm = warm(p), sh = p._sh || 0, n = Math.round(10 + 30 * p.a);
    ctx.beginPath(); ctx.moveTo(p.x - w * 0.55, g);
    ctx.quadraticCurveTo(p.x, g - hgt * 1.9, p.x + w * 0.55, g);
    ctx.strokeStyle = wm ? hsla(AMBER, 90, 62, 0.35) : hsla(10, 60, 50, 0.12 * p.a); ctx.lineWidth = wm ? 6 : 8; ctx.stroke();
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      for (let i = k; i < n; i += 3) {
        const u = hsh(p.id * 31 + i) * 2 - 1, v = hsh(p.id * 17 + i * 3);
        const x = p.x + u * w * 0.5 + Math.sin(world.t * 20 + i) * 3 * sh, y = g - (1 - u * u) * hgt * v - 1 - sh * 6 * v;
        drawLeafShape(ctx, x, y, hsh(i * 7 + p.id) * TAU + sh * Math.sin(world.t * 15 + i), 4);
      }
      ctx.strokeStyle = wm ? hsla(AMBER, 95, 65, 0.9) : hsla(LEAFH[k], 75, 60, 0.75); ctx.lineWidth = 1.1; ctx.stroke();
    }
  }
}
function drawFigs(ctx) {
  for (const f of S.figs) {
    if (!view.visible(f.x - 50, f.x + 50, 20)) continue;
    const balls = figBalls(f); if (!balls.length) continue;
    const wm = warm(f), h = wm ? AMBER : mixH(205, f.hue, 0.3), m = f.melt ?? 1;
    ctx.beginPath(); for (const b of balls) { ctx.moveTo(b.x + b.r, b.y); ctx.arc(b.x, b.y, b.r, 0, TAU); }
    ctx.fillStyle = hsla(h, 40, 70, 0.06 * m); ctx.fill();
    ctx.strokeStyle = hsla(h, 60, 70, 0.16 * m); ctx.lineWidth = 6; ctx.stroke();
    ctx.strokeStyle = hsla(h, 45, wm ? 68 : 92, 0.85 * m); ctx.lineWidth = 1.3; ctx.stroke();
    const top = balls[balls.length - 1];
    if (f.b >= f.n && f.n >= 3 && balls[1]) {          // twig arms
      const mb = balls[1]; ctx.beginPath();
      ctx.moveTo(mb.x - mb.r * 0.9, mb.y); ctx.lineTo(mb.x - mb.r * 1.9, mb.y - mb.r * 0.7); ctx.lineTo(mb.x - mb.r * 2.2, mb.y - mb.r * 1.1);
      ctx.moveTo(mb.x + mb.r * 0.9, mb.y); ctx.lineTo(mb.x + mb.r * 1.8, mb.y - mb.r * 0.9);
      ctx.strokeStyle = hsla(f.hue, 60, 60, 0.7 * m); ctx.lineWidth = 1; ctx.stroke();
    }
    if (f.face > 0) {
      const e = top.r * 0.35, a = f.face * m;
      ctx.fillStyle = hsla(f.hue, 90, 72, a);
      ctx.beginPath(); ctx.arc(top.x - e, top.y - top.r * 0.12, 1.8, 0, TAU); ctx.arc(top.x + e, top.y - top.r * 0.12, 1.8, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(top.x, top.y + top.r * 0.15, top.r * 0.35, 0.3, Math.PI - 0.3);
      ctx.strokeStyle = hsla(f.hue, 80, 70, 0.6 * a); ctx.lineWidth = 1; ctx.stroke();
    }
  }
}
function drawFx(ctx) {
  const t = world.t;
  // snowflakes: dots, and small crystals for the near ones
  let any = false; for (const p of P.snow) if (p.on) { any = true; break; }
  if (any) {
    const h = mixH(210, cHue(), 0.1);
    ctx.beginPath();
    for (const p of P.snow) if (p.on && p.b <= 1.25) ctx.rect(p.x - p.b * 0.8, p.y - p.b * 0.8, p.b * 1.6, p.b * 1.6);
    ctx.fillStyle = hsla(h, 40, 94, 0.85); ctx.fill();
    ctx.beginPath();
    for (const p of P.snow) {
      if (!p.on || p.b <= 1.25) continue;
      const s = 2.2 + p.b * 1.3;
      for (let k = 0; k < 3; k++) { const a = p.a * 0.5 + k * Math.PI / 3, cx = Math.cos(a) * s, sy = Math.sin(a) * s; ctx.moveTo(p.x - cx, p.y - sy); ctx.lineTo(p.x + cx, p.y + sy); }
    }
    ctx.strokeStyle = hsla(h, 50, 90, 0.75); ctx.lineWidth = 0.9; ctx.stroke();
  }
  // falling leaves and bursts
  for (let k = 0; k < LEAFH.length; k++) {
    let open = false;
    for (const p of P.leaf) if (p.on && p.c === k) { if (!open) { ctx.beginPath(); open = true; } drawLeafShape(ctx, p.x, p.y, p.a, 4.6 + Math.sin(p.t * 3) * 1.1); }
    for (const b of S.bursts) if (b.c === k && !warm(b.warm)) { if (!open) { ctx.beginPath(); open = true; } drawLeafShape(ctx, b.x, b.y, b.r, 4.2); }
    if (open) { ctx.strokeStyle = hsla(LEAFH[k], 80, 62, 0.85); ctx.lineWidth = 1.1; ctx.stroke(); }
  }
  if (S.bursts.some(b => warm(b.warm))) {
    ctx.beginPath(); for (const b of S.bursts) if (warm(b.warm)) drawLeafShape(ctx, b.x, b.y, b.r, 4.2);
    ctx.strokeStyle = hsla(AMBER, 95, 65, 0.95); ctx.lineWidth = 1.2; ctx.stroke();
  }
  // pollen: drifting specks of light
  let pn = 0;
  ctx.beginPath();
  for (const p of P.pollen) {
    if (!p.on) continue; pn++;
    const life = Math.min(1, p.t / 1.2, (p.b - p.t) / 1.5), r = 0.9 + 0.7 * p.c;
    if (life > 0.05) { ctx.moveTo(p.x + r * 2.5, p.y); ctx.arc(p.x, p.y, r * 2.5 * life, 0, TAU); }
  }
  if (pn) {
    const pw = warm(S.pol), ph = pw ? AMBER : mixH(62, cHue(), 0.15);
    ctx.fillStyle = hsla(ph, 85, 70, 0.2); ctx.fill();
    ctx.beginPath();
    for (const p of P.pollen) if (p.on) { const life = Math.min(1, p.t / 1.2, (p.b - p.t) / 1.5); if (life > 0.05) ctx.rect(p.x - 0.8, p.y - 0.8, 1.6, 1.6); }
    ctx.fillStyle = hsla(ph, 90, 85, 0.95); ctx.fill();
  }
  if (S.sparks.length) {
    ctx.beginPath();
    for (const k of S.sparks) { const r = 3 + k.t * 30; ctx.moveTo(k.x + r, k.y); ctx.arc(k.x, k.y, r, 0, TAU); }
    ctx.strokeStyle = hsla(warm(S.pol) ? AMBER : 62, 90, 75, 0.5); ctx.lineWidth = 1; ctx.stroke();
  }
  // fireflies: blink alone, blink together when it dances with them
  const fwm = warm(S.swarm), fl = S.swarm._flash || 0;
  for (const p of BT.fauna ? [] : P.fly) {
    if (!p.on) continue;
    const bl = Math.max(fl, Math.pow(Math.max(0, Math.sin(t * (1.4 + p.c) + p.c * 40)), 6)) * Math.min(1, p.t / 2);
    if (bl < 0.03) continue;
    const h = fwm ? AMBER : 78;
    ctx.fillStyle = hsla(h, 90, 60, 0.3 * bl); ctx.beginPath(); ctx.arc(p.x, p.y, 8, 0, TAU); ctx.fill();
    ctx.fillStyle = hsla(h, 95, 85, bl); ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
  }
}

// ---------------------------------------------------------------- public API
const api = BT.season = {
  YEAR, DAY,
  name: () => Q.name,
  index: () => Q.idx,
  phase: () => Q.ph,                         // 0..1 through the year (0 = start of spring)
  day: () => S.d,
  weights: () => Q.w.slice(),                // [ilkbahar, yaz, sonbahar, kis], blended near the turns
  hue: () => Q.hue,
  tint(h, k = 0.15) { return mod(mixH(Number.isFinite(h) ? h : 0, Q.hue, k), 360); },
  temp: () => Q.temp,                        // -1 mid-winter … 1 mid-summer
  snow: () => Q.snow,                        // 0..1 ground covered with snow
  snowfall: () => Q.fall,
  ice: () => Q.ice,                          // 0..1 lakes frozen (≥0.9: solid, walkable)
  frozenAt,                                  // ice surface y at x, or null
  leaves: () => Q.leaves,                    // 0..1 leaves falling
  litter: () => Q.litter,                    // 0..1 leaves on the ground
  pollen: () => Q.pollen,
  fireflies: () => Q.flies,
  grow: () => Q.grow,                        // 0.2 winter … 1 spring/summer: a growth-rate hint for plants
  figures: () => S.figs.map(f => ({ id: f.id, x: f.x, n: f.n, love: f.love || 0 })),
  piles: () => S.piles.map(p => ({ id: p.id, x: p.x, a: p.a, love: p.love || 0 })),
  _set(name, frac = 0.5) {
    const i = typeof name === 'number' ? name : NAMES.indexOf(name === 'kış' ? 'kis' : name);
    if (i < 0 || i > 3) return false;
    S.d = Math.floor(S.d / YEAR) * YEAR + YEAR * (i + clamp(frac, 0, 0.999)) / 4;
    compute(); if (i === 2) { S.piles.length = 0; ensurePiles(true); ensurePiles(true); }
    return Q.name;
  },
  _phase(p) { S.d = Math.floor(S.d / YEAR) * YEAR + YEAR * mod(p, 1); compute(); return Q.name; },
  _state: () => ({ ...Q, d: S.d, figs: S.figs.length, piles: S.piles.length, trails: S.trails.length })
};

BT.register({
  name: 'season', order: 62, layers: ['back', 'plants', 'front', 'fx'],
  init(data, opts) {
    S.figs = []; S.piles = []; S.trails = []; S.bursts = []; S.nid = 1;
    if (data && !opts?.fresh) {
      S.d = Number.isFinite(+data.d) ? +data.d : 0; S.nid = data.nid | 0 || 1;
      for (const f of (data.figs || []).slice(0, 6)) if (Number.isFinite(f.x)) S.figs.push({ id: f.id | 0 || S.nid++, x: f.x, n: clamp(f.n | 0, 2, 4), r0: clamp(+f.r0 || 16, 8, 30), b: clamp(f.b | 0, 1, 4), g: 0, face: f.face ? 1 : 0, hue: +f.hue || 200, love: +f.love || 0, melt: clamp(+f.m || 1, 0, 1) });
      for (const p of (data.piles || []).slice(0, 4)) if (Number.isFinite(p.x)) S.piles.push({ id: p.id | 0 || S.nid++, x: p.x, a: clamp(+p.a || 0, 0, 1), love: +p.love || 0, _sh: 0 });
    } else S.d = opts?.seeded ? 0.5 : 0;          // a world begins in early spring
    compute();
    BT.physics?.addCollider?.(iceCollide, 'ice');
    for (const a of [SKATE, SNOWMAN, LEAFDIVE, FIREFLY, POLLEN]) BT.addActivity(a);
    BT.land?.provide?.('season', () => S.figs.map(f => [f.x - 20, f.x + 20]).concat(S.piles.map(p => [p.x - pileW(p) * 0.5, p.x + pileW(p) * 0.5])));
  },
  update,
  draw(ctx, layer) {
    ctx.globalCompositeOperation = 'lighter';
    if (layer === 'back') drawIceSheet(ctx);
    else if (layer === 'plants') { drawPiles(ctx); drawFigs(ctx); }
    else if (layer === 'front') { drawGround(ctx); drawIce(ctx); }
    else if (layer === 'fx') drawFx(ctx);
  },
  save() {
    return {
      d: +S.d.toFixed(4), nid: S.nid,
      figs: S.figs.filter(f => f.b > 0).map(f => ({ id: f.id, x: Math.round(f.x), n: f.n, r0: +f.r0.toFixed(1), b: f.b, face: f.face > 0.5 ? 1 : 0, hue: f.hue, love: +(f.love || 0).toFixed(2), m: +f.melt.toFixed(2) })),
      piles: S.piles.map(p => ({ id: p.id, x: Math.round(p.x), a: +p.a.toFixed(2), love: +(p.love || 0).toFixed(2) }))
    };
  }
});
})();
