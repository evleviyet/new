/* Basılı Tut — arazi (terrain.js). Sahibi: Arazi ajanı.
   Sonsuz tohumlu arazi, bölgeler, göller, kazılan havuzlar, biçimlendirme, keşif nesneleri.
   y aşağı doğru artar: sculpt(x, w, dy) içinde dy > 0 kazar, dy < 0 yükseltir. */
(function () {
'use strict';
const BT = window.BT; if (!BT || !BT.util) return;
const { clamp, lerp, U } = BT.util;
const TAU = Math.PI * 2;
const sstep = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
const hsla = (h, s, l, a) => `hsla(${(((h % 360) + 360) % 360) | 0},${s}%,${l}%,${a})`;
const W = () => BT.world, L = () => BT.learn;
const gx = (n, d) => BT.learn?.expr?.(n, d) ?? d;

// ------------------------------------------------------------ noise (own integer hash: stable with big seeds)
let SEED = 1;
function hi(i, s) {
  let h = Math.imul((i | 0) ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul((s | 0) + 0x632be5ab, 0xc2b2ae35);
  h ^= h >>> 13; h = Math.imul(h, 0x27d4eb2f); h ^= h >>> 15; h = Math.imul(h, 0x165667b1); h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
function vn(x, s) { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f), a = hi(i, s); return a + (hi(i + 1, s) - a) * u; }
function fb(x, oct, s) { let sum = 0, amp = 0.5, fr = 1, n = 0; for (let i = 0; i < oct; i++) { sum += amp * vn(x * fr + i * 17.3, s + i * 101); n += amp; amp *= 0.5; fr *= 2.03; } return sum / n; }

// ------------------------------------------------------------ biomes
// e: restitution, mu: ground friction per second
const BIOMES = [
  { name: 'cayir',   hue: 148, e: 0.2,  mu: 1.1 },
  { name: 'kristal', hue: 272, e: 0.34, mu: 0.12 },
  { name: 'gol',     hue: 196, e: 0.15, mu: 1.6 },
  { name: 'mantar',  hue: 318, e: 0.52, mu: 0.7 },
  { name: 'kayalik', hue: 222, e: 0.26, mu: 1.4 },
];
const LAKE_P = [0.3, 0.2, 0.9, 0.25, 0.14];
const KINDS = [['tohum', 'yankı', 'tohum'], ['kristal', 'kristal', 'yankı'], ['pinar', 'pinar', 'tohum'], ['tohum', 'magara', 'kristal'], ['magara', 'yankı', 'kristal']];
const KIND_HUE = { kristal: 285, tohum: 110, pinar: 200, magara: 245, 'yankı': 172 };
const Z = 2000, ZB = 240;           // biome zones and blend band
const zbCache = new Map(), zbiCache = new Map();
function zb(k) { // left boundary of zone k
  if (k === 0) return -1100;
  let v = zbCache.get(k); if (v === undefined) { v = k * Z + (hi(k, SEED + 7) - 0.5) * Z * 0.4; zbCache.set(k, v); } return v;
}
function zoneOf(x) { let k = Math.floor(x / Z); while (x < zb(k)) k--; while (x >= zb(k + 1)) k++; return k; }
function rawZB(k) { return k === 0 ? 0 : Math.floor(hi(k, SEED + 11) * 5); }
function zoneBiome(k) {
  let v = zbiCache.get(k); if (v !== undefined) return v;
  v = rawZB(k);
  if (k !== 0 && v === rawZB(k - 1)) v = (v + 1 + Math.floor(hi(k, SEED + 12) * 4)) % 5;
  zbiCache.set(k, v); return v;
}
const MIX = { a: 0, b: 0, t: 1 };
function biomeMix(x) {   // b: this zone, a: neighbour, t: weight of b
  const k = zoneOf(x), bk = zoneBiome(k), dl = x - zb(k), dr = zb(k + 1) - x;
  MIX.b = bk;
  if (dl < ZB) { MIX.a = zoneBiome(k - 1); MIX.t = sstep(-ZB, ZB, dl); }
  else if (dr < ZB) { MIX.a = zoneBiome(k + 1); MIX.t = sstep(-ZB, ZB, dr); }
  else { MIX.a = bk; MIX.t = 1; }
  return MIX;
}
function hueMix(h1, h2, t) { let d = ((h2 - h1 + 540) % 360) - 180; return h1 + d * t; }
function hueAt(x) { const m = biomeMix(x); return m.t >= 1 ? BIOMES[m.b].hue : hueMix(BIOMES[m.a].hue, BIOMES[m.b].hue, m.t); }
function domBiome(x) { const m = biomeMix(x); return m.t >= 0.5 ? m.b : m.a; }

// elevation (up = positive) of biome i
function elevB(i, x) {
  const S = SEED;
  switch (i) {
    case 0: return 120 * (fb(x / 650, 4, S + 1) - 0.45) + 18 * (fb(x / 160, 2, S + 2) - 0.5);
    case 1: { const e = 160 * (fb(x / 950, 3, S + 3) - 0.42), s = e / 42, f = Math.floor(s), r = s - f;
      return (f + sstep(0.55, 1, r)) * 42 + 4 * (vn(x / 30, S + 4) - 0.5); }
    case 2: return 70 * (fb(x / 800, 3, S + 5) - 0.62) + 10 * (fb(x / 140, 2, S + 2) - 0.5);
    case 3: return 135 * (fb(x / 420, 4, S + 6) - 0.45) + 14 * (vn(x / 55, S + 7) - 0.5);
    default: { const n = fb(x / 720, 5, S + 8); return 380 * ((1 - Math.abs(2 * n - 1)) - 0.58) + 30 * (fb(x / 90, 2, S + 9) - 0.5); }
  }
}
function baseY(x) {
  const m = biomeMix(x), a = m.a, b = m.b, t = m.t;
  let e = elevB(b, x); if (t < 1) e = lerp(elevB(a, x), e, t);
  e += 170 * (fb(x / 5200, 2, SEED + 10) - 0.5);
  const ax = Math.abs(x);
  if (ax < 1100) { // a gentle hill by the birthplace
    const k = sstep(150, 1100, ax), hill = 46 * Math.exp(-((x + 170) * (x + 170)) / (2 * 230 * 230)) + 8;
    e = lerp(hill + 0.25 * e, e, k);
  }
  return -e;
}

// ------------------------------------------------------------ lakes (procedural, in valleys)
const LC = 900, lakeCache = new Map();
function lakeOfCell(c) {
  if (lakeCache.has(c)) return lakeCache.get(c);
  let lk = null;
  if (c === 0) lk = mkLake(360, 95);
  else if (c !== -1) {
    const bi = biomeMix(c * LC + 450).b, r = hi(c, SEED + 22);
    if (hi(c, SEED + 21) < LAKE_P[bi]) {
      let best = c * LC + 450, by = -1e9;
      for (let x = c * LC + 300; x <= c * LC + 600; x += 25) { const y = baseY(x); if (y > by) { by = y; best = x; } }
      lk = mkLake(best, bi === 2 ? 110 + 90 * r : 60 + 80 * r);
    }
  }
  lakeCache.set(c, lk); return lk;
}
function mkLake(cx, hw) {
  const L0 = (baseY(cx - hw) + baseY(cx + hw)) / 2, depth = 26 + hw * 0.3;
  return { cx, hw, L0, depth, level: L0 + 5 };
}
function lakeAdjust(x, y) {
  const c0 = Math.floor(x / LC);
  for (let c = c0 - 1; c <= c0 + 1; c++) {
    const lk = lakeOfCell(c); if (!lk) continue;
    const d = Math.abs(x - lk.cx) / lk.hw; if (d >= 1.5) continue;
    if (d < 1) y = lk.L0 + lk.depth * Math.pow(1 - d * d, 0.7) + 3 * (vn(x / 22, SEED + 40) - 0.5) * (1 - d);
    else y = lerp(lk.L0, y, sstep(1, 1.5, d));
  }
  return y;
}
function lakeAt(x) {
  const c0 = Math.floor(x / LC);
  for (let c = c0 - 1; c <= c0 + 1; c++) { const lk = lakeOfCell(c); if (lk && Math.abs(x - lk.cx) < lk.hw) return lk; }
  return null;
}

// ------------------------------------------------------------ height cache + sculpting
const DX = 8, CH = 64, MAXMOD = 320;
const chunks = new Map(), mods = new Map();
let lastCi = 1e9, lastArr = null;
function getChunk(ci) {
  let a = chunks.get(ci);
  if (!a) {
    a = new Float32Array(CH + 1);
    for (let j = 0; j <= CH; j++) { const s = ci * CH + j, x = s * DX; a[j] = lakeAdjust(x, baseY(x)) + (mods.get(s) || 0); }
    if (chunks.size > 360) { let n = 0; for (const k of chunks.keys()) { if (n++ > 120) break; chunks.delete(k); } }
    chunks.set(ci, a);
  }
  lastCi = ci; lastArr = a; return a;
}
function heightAt(x) {
  if (!(x > -1e8 && x < 1e8)) return 0;
  const fi = x / DX, s = Math.floor(fi), f = fi - s, ci = Math.floor(s / CH);
  const a = ci === lastCi ? lastArr : getChunk(ci), j = s - ci * CH;
  return a[j] + (a[j + 1] - a[j]) * f;
}
const sampleY = s => { const ci = Math.floor(s / CH), a = ci === lastCi ? lastArr : getChunk(ci); return a[s - ci * CH]; };
function normalAt(x) { const d = heightAt(x + 6) - heightAt(x - 6), l = Math.hypot(12, d); return { x: d / l, y: -12 / l }; }
function applySculpt(x, w, dy) {
  w = clamp(w, 8, 420); dy = clamp(dy, -220, 220);
  const s0 = Math.ceil((x - w) / DX), s1 = Math.floor((x + w) / DX);
  for (let s = s0; s <= s1; s++) {
    const d = (s * DX - x) / w, k = 0.5 * (1 + Math.cos(Math.PI * d)), old = mods.get(s) || 0;
    const nv = clamp(old + dy * k, -MAXMOD, MAXMOD), inc = nv - old; if (!inc) continue;
    if (Math.abs(nv) < 0.05) mods.delete(s); else mods.set(s, nv);
    const ci = Math.floor(s / CH); let a = chunks.get(ci); if (a) a[s - ci * CH] += inc;
    if (s - ci * CH === 0) { a = chunks.get(ci - 1); if (a) a[CH] += inc; }
  }
  for (const p of pools) if (p.x1 > x - w - 60 && p.x0 < x + w + 60) p.dirty = true;
}
function sculpt(x, w, dy) {
  if (!isFinite(x) || !isFinite(w) || !isFinite(dy)) return;
  applySculpt(x, w, dy);
  BT.bus.emit('sculpt', { x, w, dy });
}

// ------------------------------------------------------------ pools (dug basins that fill with water)
let pools = [];
function basin(x, span) {
  let mx = x, my = -1e9;
  for (let xx = x - span; xx <= x + span; xx += 4) { const y = heightAt(xx); if (y > my) { my = y; mx = xx; } }
  const climb = dir => { let ly = my; for (let xx = mx + dir * 4, n = 0; n < 80; xx += dir * 4, n++) { const y = heightAt(xx); if (y < ly) ly = y; else if (y > ly + 2) break; } return ly; };
  const level = Math.max(climb(-1), climb(1)) + 2;
  if (my - level < 8) return null;
  let x0 = mx, x1 = mx;
  while (x0 > mx - 340 && heightAt(x0) > level) x0 -= 3;
  while (x1 < mx + 340 && heightAt(x1) > level) x1 += 3;
  return { x: mx, x0, x1, level, bottom: my };
}
function addPool(x, fill = 0) {
  if (lakeAt(x)) return null;
  const b = basin(x, 40); if (!b) return null;
  pools = pools.filter(p => !(p.x1 > b.x0 && p.x0 < b.x1));
  const p = Object.assign(b, { fill, dirty: false });
  pools.push(p); if (pools.length > 14) pools.shift();
  return p;
}
function refreshPools() {
  for (let i = pools.length - 1; i >= 0; i--) {
    const p = pools[i]; if (!p.dirty) continue;
    const b = basin(p.x, 30); if (!b) { pools.splice(i, 1); continue; }
    Object.assign(p, b); p.dirty = false;
  }
}
const poolSurf = p => lerp(p.bottom, p.level, sstep(0, 1, p.fill));
// water surface y at x regardless of ground (or null)
function surfAt(x) {
  let s = null; const lk = lakeAt(x); if (lk) s = lk.level;
  for (const p of pools) if (x > p.x0 && x < p.x1 && p.fill > 0.02) { const ps = poolSurf(p); s = s === null ? ps : Math.min(s, ps); }
  return s;
}
function waterAt(x) { const s = surfAt(x); return s !== null && heightAt(x) > s + 0.5 ? s : null; }
function isWater(x, y) { const s = waterAt(x); return s !== null && y > s && y < heightAt(x) + 2; }

// ------------------------------------------------------------ discoveries
const DC = 700, itemCache = new Map();
let found = new Set(), kindsFound = new Set();
function itemOfCell(c) {
  if (itemCache.has(c)) return itemCache.get(c);
  let it = null;
  if (c === -1) it = { id: -1, kind: 'tohum', x: -610 };
  else if (c !== 0 && hi(c, SEED + 31) < 0.62) {
    let x = c * DC + 120 + hi(c, SEED + 32) * 460;
    const list = KINDS[biomeMix(x).b], kind = list[Math.floor(hi(c, SEED + 33) * list.length)];
    const lk = lakeAt(x) || lakeAt(x - 60) || lakeAt(x + 60);
    if (lk) x = lk.cx + (lk.hw * 1.45 + 30) * (x < lk.cx ? -1 : 1);
    it = { id: c, kind, x };
  }
  if (it) { it.hue = KIND_HUE[it.kind]; it.found = found.has(it.id); it.t0 = it.found ? -99 : 0; it.near = 0; it.love = 0; }
  itemCache.set(c, it); return it;
}
let exMin = -300, exMax = 300;
function nearbyItems(x, r) {
  const out = [], c0 = Math.floor((x - r) / DC), c1 = Math.floor((x + r) / DC);
  for (let c = c0; c <= c1; c++) { const it = itemOfCell(c); if (it) out.push(it); }
  return out;
}
function nearestUnexplored(x) {
  x = +x || 0;
  const c0 = Math.floor(x / DC); let best = null, bd = 1e9;
  for (let d = 0; d <= 10; d++) {
    if (d * DC > bd + DC) break;
    for (const c of d ? [c0 - d, c0 + d] : [c0]) { const it = itemOfCell(c); if (it && !it.found) { const dd = Math.abs(it.x - x); if (dd < bd) { bd = dd; best = it.x; } } }
  }
  if (best !== null) return best;
  const lft = exMin - 700, rgt = exMax + 700;
  return x - lft < rgt - x ? lft : rgt;
}
function discover(it) {
  if (it.found) return;
  it.found = true; it.t0 = W().t; found.add(it.id);
  const y = heightAt(it.x), c = BT.creature;
  BT.bus.emit('discover', { kind: it.kind, x: it.x, y });
  if (!kindsFound.has(it.kind)) { kindsFound.add(it.kind); BT.bus.emit('unlock', { id: 'kesif:' + it.kind }); }
  BT.learn?.event?.('kesif:' + it.id, { 'arazi:kesif': 0.5, ['arazi:k_' + it.kind]: 0.4 }, it);
  if (c?.mood) { c.mood.joy = clamp((c.mood.joy || 0) + 0.35, 0, 1); c.mood.curiosity = clamp((c.mood.curiosity || 0) - 0.2, 0, 1); }
  try { BT.creatureLook?.express?.('surprise', 1); } catch (_) {}
  burst(it.x, y - 18, 34, it.hue, 220, 0.4);
  ripples.push({ x: it.x, y: y - 10, t0: W().t, ring: true, hue: it.hue });
  try {
    if (it.kind === 'pinar') { applySculpt(it.x + 52, 40, 30); BT.bus.emit('sculpt', { x: it.x + 52, w: 40, dy: 30 }); addPool(it.x + 52, 0); }
    else if (it.kind === 'tohum') BT.garden?.plantAt?.(it.x + 14, 'kesif');
    else if (it.kind === 'yankı') BT.audio?.play?.('bell', it.hue, 0.8);
    BT.bus.emit('hit', { kind: 'discover', x: it.x, y, hue: it.hue, strength: 0.7 });
  } catch (e) { console.error('[terrain.discover]', e); }
}

// ------------------------------------------------------------ particles, ripples, marks
const parts = [];
function burst(x, y, n, hue, spd, grav = 1, up = 0.7) {
  for (let i = 0; i < n && parts.length < 220; i++) {
    const a = -Math.PI / 2 + (Math.random() - 0.5) * TAU * (1 - up * 0.6), v = spd * (0.3 + Math.random() * 0.8);
    parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0.6 + Math.random() * 0.7, hue: hue + (Math.random() - 0.5) * 40, g: grav, s: 1.5 + Math.random() * 2 });
  }
}
let ripples = [];
let marks = [], markId = 0;
function addMark(kind, x, w) { const m = { id: ++markId, kind, x, w, t0: W().t, hue: cHue(), love: 0 }; marks.push(m); if (marks.length > 10) marks.shift(); return m; }
function cHue() {
  try { const h = BT.creatureLook?.hue?.(); if (typeof h === 'number' && isFinite(h)) return h; } catch (_) {}
  return (200 + 360 * U(gx('renk', 0.15))) % 360;
}

// ------------------------------------------------------------ physics: ground + water
const bodyState = new WeakMap();
function bstate(b) { let s = bodyState.get(b); if (!s) { s = { inW: false, land: -9, splash: -9 }; bodyState.set(b, s); } return s; }
function collide(b, h) {
  const r = b.r || 10, x = b.x;
  const g = heightAt(x), gl = heightAt(x - r), gr = heightAt(x + r);
  if (b.y + r + 4 < Math.min(g, gl, gr)) return;
  const bi = domBiome(x), B = BIOMES[bi];
  const e = clamp(B.e + 0.22 * U(gx('arazi:sekme', -0.2)) - 0.08, 0.02, 0.8);
  const fr = 1 - Math.exp(-B.mu * h * (b.isMain && b.activity ? 0.5 : 1));
  let best = null;
  const s0 = Math.floor((x - r - 2) / DX), s1 = Math.floor((x + r + 2) / DX);
  for (let s = s0; s <= s1; s++) {
    const hit = BT.physics.seg(b, s * DX, sampleY(s), (s + 1) * DX, sampleY(s + 1), e, fr, null, 0.5);
    if (hit && (!best || hit.vn < best.vn)) best = hit;
  }
  const g2 = heightAt(b.x);
  if (b.y > g2 - r * 0.4) { b.y = g2 - r; if (b.vy > 0) b.vy = -b.vy * e; b.grounded = W().t; }
  if (best && best.vn < -380) {
    const st = bstate(b), t = W().t;
    if (t - st.land > 0.4) {
      st.land = t;
      const str = clamp(-best.vn / 1100, 0, 1), name = B.name;
      b.touched?.({ key: 'arazi:' + name, genes: { ['arazi:' + name]: 0.4, 'arazi:sekme': 0.3 }, target: null, kind: 'ground', x: best.qx, y: best.qy });
      BT.bus.emit('hit', { kind: 'ground', x: best.qx, y: best.qy, hue: hueAt(best.qx), strength: str });
      burst(best.qx, best.qy - 2, 4 + Math.round(10 * str), hueAt(best.qx), 120 + 200 * str, 1, 0.9);
    }
  }
}
function buoy(b, h) {
  const s = waterAt(b.x), st = bstate(b);
  if (s === null) { st.inW = false; return; }
  const r = b.r || 10, depth = b.y + r - s;
  if (depth <= 0) { st.inW = false; return; }
  const sub = clamp(depth / (2 * r), 0, 1), t = W().t;
  if (!st.inW && b.vy > 150 && t - st.splash > 0.5) {
    st.splash = t;
    const str = clamp(b.vy / 900, 0, 1);
    ripples.push({ x: b.x, y: s, t0: t, a: 2 + 7 * str });
    burst(b.x, s - 2, 6 + Math.round(16 * str), 195, 140 + 260 * str, 1, 0.95);
    BT.bus.emit('hit', { kind: 'water', x: b.x, y: s, hue: 195, strength: str });
    if (b.vy > 260) b.touched?.({ key: 'arazi:su', genes: { 'arazi:su': 0.5 }, target: null, kind: 'water', x: b.x, y: s });
  }
  st.inW = true;
  const g = BT.physics.gravity || 1500;
  b.vy -= g * 2.1 * sub * h;
  const k = Math.exp(-(2.4 * sub) * h), kv = Math.exp(-(3.2 * sub) * h);
  b.vx *= k; b.vy *= kv;
}

// ------------------------------------------------------------ module state & save
let clock = 0, gSm = null, lastDisc = 0;
function encodeMods() {
  const keys = [...mods.keys()].sort((a, b) => a - b), runs = [];
  let run = null, prev = -1e9;
  for (const s of keys) {
    const v = Math.round(mods.get(s)); if (!v) continue;
    if (s !== prev + 1 || !run) { run = [s]; runs.push(run); }
    run.push(v); prev = s;
  }
  // keep the save small: drop runs far from home
  let total = runs.reduce((a, r) => a + r.length, 0);
  if (total > 7000) {
    const home = (BT.creature?.home ?? BT.creature?.x ?? 0) / DX;
    runs.sort((a, b) => Math.abs(a[0] - home) - Math.abs(b[0] - home));
    while (total > 7000 && runs.length) total -= runs.pop().length;
  }
  return runs;
}
function decodeMods(runs) {
  if (!Array.isArray(runs)) return;
  for (const r of runs) { if (!Array.isArray(r)) continue; for (let i = 1; i < r.length; i++) if (isFinite(r[i])) mods.set(r[0] + i - 1, clamp(r[i], -MAXMOD, MAXMOD)); }
}
function resetCaches() { chunks.clear(); lakeCache.clear(); itemCache.clear(); zbCache.clear(); zbiCache.clear(); lastCi = 1e9; lastArr = null; }

// ------------------------------------------------------------ drawing
const dc = { xs: new Float32Array(400), ys: new Float32Array(400), n: 0, s0: 0, st: 1, dx: DX };   // st: sample stride (zoomed out)
function visSamples() {
  const v = BT.view, x0 = v.left() - 48, x1 = v.right() + 48;
  const st = Math.max(1, Math.ceil((x1 - x0) / DX / 396)), s0 = Math.floor(x0 / DX / st) * st, s1 = Math.ceil(x1 / DX);
  let n = 0; for (let s = s0; s <= s1 && n < 400; s += st, n++) { dc.xs[n] = s * DX; dc.ys[n] = sampleY(s); }
  dc.n = n; dc.s0 = s0; dc.st = st; dc.dx = DX * st;
}
function groundPath(ctx, i0, i1) { ctx.moveTo(dc.xs[i0], dc.ys[i0]); for (let i = i0 + 1; i <= i1; i++) ctx.lineTo(dc.xs[i], dc.ys[i]); }

function drawFar(ctx) {
  const v = BT.view, f = 0.5; v.parallax(ctx, f);
  const z = v.zoom, halfW = v.W / 2 / z + 60, cx = v.cam.x * f;
  const base = f * (gSm ?? v.cam.y) + f * (v.H / 2 - 90) / z;
  const hue = hueAt(v.cam.x);
  ctx.beginPath();
  const x0 = Math.floor((cx - halfW) / 24) * 24, bot = v.cam.y * f + v.H / z;
  ctx.moveTo(x0, bot);
  for (let x = x0; x <= cx + halfW + 24; x += 24) ctx.lineTo(x, base - 60 - 230 * fb(x / 700, 4, SEED + 50) - 40 * vn(x / 160, SEED + 51));
  ctx.lineTo(cx + halfW + 48, bot); ctx.closePath();
  ctx.fillStyle = hsla(hue, 30, 6.5, 1); ctx.fill();
  ctx.globalCompositeOperation = 'lighter';
  ctx.strokeStyle = hsla(hue, 60, 55, 0.07); ctx.lineWidth = 6; ctx.stroke();
  ctx.strokeStyle = hsla(hue, 60, 65, 0.16); ctx.lineWidth = 1.2; ctx.stroke();
  ctx.globalCompositeOperation = 'source-over';
  v.worldTransform(ctx);
}

function drawBack(ctx) {
  const v = BT.view, t = clock, c = BT.creature;
  drawFar(ctx);
  visSamples(); if (dc.n < 2) return;
  const N = dc.n - 1, bot = v.bottom() + 40;
  let minY = 1e9; for (let i = 0; i <= N; i++) if (dc.ys[i] < minY) minY = dc.ys[i];
  const hc = hueAt(v.cam.x);
  // ground body
  ctx.beginPath(); ctx.moveTo(dc.xs[0], bot); for (let i = 0; i <= N; i++) ctx.lineTo(dc.xs[i], dc.ys[i]); ctx.lineTo(dc.xs[N], bot); ctx.closePath();
  const gr = ctx.createLinearGradient(0, minY, 0, minY + 520);
  gr.addColorStop(0, hsla(hc, 42, 11, 1)); gr.addColorStop(0.3, hsla(hc, 36, 6.5, 1)); gr.addColorStop(1, '#07080f');
  ctx.fillStyle = gr; ctx.fill();
  // light of the creature on the ground
  if (c) {
    const gy = heightAt(c.x), near = clamp(1 - (gy - c.y) / 420, 0, 1);
    if (near > 0.02) {
      const rg = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, 260);
      rg.addColorStop(0, hsla(cHue(), 80, 55, 0.16 * near)); rg.addColorStop(1, hsla(cHue(), 80, 55, 0));
      ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rg; ctx.fill(); ctx.globalCompositeOperation = 'source-over';
    }
  }
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.globalCompositeOperation = 'lighter';
  // inner bands & strata
  ctx.beginPath(); groundPath(ctx, 0, N);
  ctx.save(); ctx.translate(0, 12); ctx.strokeStyle = hsla(hc, 70, 50, 0.05); ctx.lineWidth = 22; ctx.stroke();
  ctx.translate(0, 24); ctx.strokeStyle = hsla(hc, 70, 60, 0.07); ctx.lineWidth = 1; ctx.stroke();
  ctx.translate(0, 38); ctx.strokeStyle = hsla(hc, 70, 60, 0.04); ctx.stroke(); ctx.restore();
  // buried lights + rocks (cross-section)
  drawBuried(ctx, t);
  // contour, grouped by hue
  const G = 6;
  for (let i0 = 0; i0 < N; i0 += G) {
    const i1 = Math.min(N, i0 + G), h = hueAt(dc.xs[(i0 + i1) >> 1]);
    ctx.beginPath(); groundPath(ctx, i0, i1);
    ctx.strokeStyle = hsla(h, 85, 58, 0.13); ctx.lineWidth = 11; ctx.stroke();
    ctx.strokeStyle = hsla(h, 90, 70, 0.8); ctx.lineWidth = 1.8; ctx.stroke();
  }
  // creature-lit contour
  if (c) {
    const near = clamp(1 - (heightAt(c.x) - c.y) / 300, 0, 1);
    if (near > 0.03) {
      const rg = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, 190);
      rg.addColorStop(0, hsla(cHue(), 90, 75, 0.7 * near)); rg.addColorStop(1, hsla(cHue(), 90, 75, 0));
      const a = clamp(Math.floor((c.x - 200 - dc.xs[0]) / dc.dx), 0, N), b = clamp(Math.ceil((c.x + 200 - dc.xs[0]) / dc.dx), 0, N);
      if (b > a) { ctx.beginPath(); groundPath(ctx, a, b); ctx.strokeStyle = rg; ctx.lineWidth = 3; ctx.stroke(); }
    }
  }
  // sculpt marks: fresh ones glow in the maker's hue, rewarded ones in warm orange
  for (const m of marks) {
    const age = W().t - m.t0, warm = BT.learn?.warm?.(m);
    const a = warm ? 1 : clamp(1 - age / 5, 0, 1); if (a <= 0.01 || !v.visible(m.x - m.w, m.x + m.w)) continue;
    const i0 = clamp(Math.floor((m.x - m.w - dc.xs[0]) / dc.dx), 0, N), i1 = clamp(Math.ceil((m.x + m.w - dc.xs[0]) / dc.dx), 0, N);
    if (i1 <= i0) continue;
    ctx.beginPath(); groundPath(ctx, i0, i1);
    ctx.strokeStyle = warm ? `rgba(255,179,71,${0.3 * a})` : hsla(m.hue, 90, 60, 0.25 * a); ctx.lineWidth = 16; ctx.stroke();
    ctx.strokeStyle = warm ? `rgba(255,205,130,${0.95 * a})` : hsla(m.hue, 90, 75, 0.85 * a); ctx.lineWidth = 2.6; ctx.stroke();
  }
  drawDeco(ctx, t);
  drawItems(ctx, t);
  ctx.globalCompositeOperation = 'source-over';
}

function decoDensity(b) { return 0.55 + 0.75 * U(gx('arazi:' + BIOMES[b].name, 0)); }
function pickBiome(x, s) { const m = biomeMix(x); return m.t >= 1 ? m.b : (hi(s, SEED + 60) < m.t ? m.b : m.a); }

function drawBuried(ctx, t) {
  const N = dc.n - 1;
  const rocks = new Path2D(); let anyRock = false;
  for (let i = 0; i <= N; i++) {
    const s = dc.s0 + i * dc.st, x = dc.xs[i], y = dc.ys[i], h1 = hi(s, SEED + 70);
    if (h1 < 0.09) {
      const d = 26 + hi(s, SEED + 71) * 130, hue = hueAt(x), tw = 0.5 + 0.5 * Math.sin(t * (0.6 + h1 * 9) + s);
      ctx.fillStyle = hsla(hue + 30 * hi(s, SEED + 72), 90, 70, 0.12 + 0.25 * tw);
      ctx.fillRect(x - 1.2, y + d - 1.2, 2.4, 2.4);
    }
    const b = pickBiome(x, s);
    if (b === 4 && h1 > 0.78) {   // half-buried stones
      const r = 6 + hi(s, SEED + 73) * 16, cy = y + r * 0.35, k = 6;
      for (let j = 0; j <= k; j++) {
        const a = j / k * TAU, rr = r * (0.72 + 0.4 * hi(s * 7 + j % k, SEED + 74));
        j ? rocks.lineTo(x + Math.cos(a) * rr * 1.2, cy + Math.sin(a) * rr) : rocks.moveTo(x + Math.cos(a) * rr * 1.2, cy + Math.sin(a) * rr);
      }
      anyRock = true;
    }
  }
  if (anyRock) {
    ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = hsla(222, 25, 9, 1); ctx.fill(rocks);
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = hsla(222, 60, 55, 0.16); ctx.lineWidth = 6; ctx.stroke(rocks);
    ctx.strokeStyle = hsla(215, 70, 72, 0.6); ctx.lineWidth = 1.2; ctx.stroke(rocks);
  }
}

function drawDeco(ctx, t) {
  const N = dc.n - 1, wind = (BT.sky?.wind?.() ?? 0) * 0.7;
  const grass = new Path2D(), crys = new Path2D(), caps = new Path2D(), stems = new Path2D(), reeds = new Path2D();
  let nG = 0, nC = 0, nM = 0, nR = 0;
  const dens = [decoDensity(0), decoDensity(1), decoDensity(2), decoDensity(3), decoDensity(4)];
  for (let i = 0; i < N; i++) {
    const s = dc.s0 + i * dc.st, x0 = dc.xs[i], b = pickBiome(x0, s), r1 = hi(s, SEED + 80), r2 = hi(s, SEED + 81), d = dens[b];
    if (b === 0) {
      if (r1 < 0.85 * d) {
        const k = 2 + (r2 * 3 | 0);
        for (let j = 0; j < k; j++) {
          const x = x0 + (hi(s * 5 + j, SEED + 82) - 0.5) * DX * 1.6, y = heightAt(x);
          if (waterAt(x) !== null) continue;
          const len = 5 + 12 * hi(s * 5 + j, SEED + 83) * (0.6 + 0.5 * d), sw = wind * 0.8 + Math.sin(t * 1.7 + x * 0.05) * 0.22 + (j - k / 2) * 0.18;
          grass.moveTo(x, y); grass.quadraticCurveTo(x + sw * len * 0.3, y - len * 0.6, x + sw * len, y - len); nG++;
        }
      }
      if (r2 > 0.965) { // fireflies
        const x = x0 + Math.sin(t * 0.7 + s) * 14, y = dc.ys[i] - 22 - 18 * (0.5 + 0.5 * Math.sin(t * 0.9 + s * 1.3)), a = 0.4 + 0.5 * Math.sin(t * 3 + s);
        ctx.fillStyle = hsla(80, 95, 75, clamp(a, 0, 1)); ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
      }
    } else if (b === 1) {
      if (r1 < 0.2 * d) {
        const y = dc.ys[i], hgt = (14 + 38 * r2) * (0.7 + 0.5 * d), ww = 4 + 5 * hi(s, SEED + 84), tl = (hi(s, SEED + 85) - 0.5) * 0.7;
        for (let q = 0; q < (r2 > 0.6 ? 2 : 1); q++) {
          const hh = hgt * (q ? 0.6 : 1), tt = tl + (q ? 0.5 : 0), xx = x0 + (q ? ww * 1.6 : 0);
          crys.moveTo(xx - ww, y + 5); crys.lineTo(xx - ww * 0.85 + tt * hh * 0.6, y - hh * 0.62); crys.lineTo(xx + tt * hh, y - hh);
          crys.lineTo(xx + ww * 0.85 + tt * hh * 0.6, y - hh * 0.62); crys.lineTo(xx + ww, y + 5);
          crys.moveTo(xx, y + 5); crys.lineTo(xx + tt * hh, y - hh); nC++;
        }
      }
    } else if (b === 2) {
      if (r1 < 0.32 * d) {
        const x = x0 + r2 * DX, y = heightAt(x), w = waterAt(x + 10) !== null || waterAt(x - 10) !== null;
        if (w || r1 < 0.12) {
          const len = 14 + 26 * r2, sw = wind + Math.sin(t * 1.1 + x * 0.03) * 0.12;
          reeds.moveTo(x, y); reeds.quadraticCurveTo(x + sw * len * 0.3, y - len * 0.6, x + sw * len * 0.7, y - len);
          reeds.moveTo(x + sw * len * 0.7 + 2, y - len - 2); reeds.ellipse(x + sw * len * 0.7, y - len - 2, 1.8, 4.5, sw, 0, TAU); nR++;
        }
      }
    } else if (b === 3) {
      if (r1 < 0.14 * d) {
        const x = x0, y = dc.ys[i], hgt = (8 + 20 * r2) * (0.7 + 0.5 * d), cr = 5 + 9 * hi(s, SEED + 86), lean = (hi(s, SEED + 87) - 0.5) * 8;
        stems.moveTo(x, y); stems.quadraticCurveTo(x + lean, y - hgt * 0.5, x + lean * 0.6, y - hgt);
        caps.moveTo(x + lean * 0.6 - cr, y - hgt); caps.quadraticCurveTo(x + lean * 0.6, y - hgt - cr * 1.5, x + lean * 0.6 + cr, y - hgt); caps.closePath(); nM++;
        if (r2 > 0.55) { const sp = (t * 10 + r2 * 200) % 90; ctx.fillStyle = hsla(318, 95, 75, 0.6 * (1 - sp / 90)); ctx.fillRect(x + Math.sin(t + s) * 8 - 1, y - hgt - 6 - sp, 2, 2); }
      }
    } else if (b === 4) {
      if (r1 < 0.07 * d) { // tiny bright rock lichens
        const y = dc.ys[i]; ctx.fillStyle = hsla(200, 90, 75, 0.4 + 0.3 * Math.sin(t * 2 + s)); ctx.fillRect(x0 - 1, y - 3, 2, 2);
      }
    }
  }
  const pulse = 0.5 + 0.5 * Math.sin(t * 1.3);
  // under snow the grass goes pale and quiet (season.js)
  const sn = BT.season?.snow?.() ?? 0;
  if (nG) { ctx.strokeStyle = hsla(150 + 50 * sn, 80 - 60 * sn, 55 + 25 * sn, 0.14 * (1 - 0.5 * sn)); ctx.lineWidth = 4; ctx.stroke(grass); ctx.strokeStyle = hsla(140 + 60 * sn, 85 - 65 * sn, 68 + 22 * sn, 0.6 - 0.25 * sn); ctx.lineWidth = 1.1; ctx.stroke(grass); }
  if (nR) { ctx.strokeStyle = hsla(190, 70, 60, 0.5); ctx.lineWidth = 1.1; ctx.stroke(reeds); }
  if (nC) {
    ctx.fillStyle = hsla(270, 90, 60, 0.06 + 0.05 * pulse); ctx.fill(crys);
    ctx.strokeStyle = hsla(275, 90, 62, 0.16 + 0.1 * pulse); ctx.lineWidth = 7; ctx.stroke(crys);
    ctx.strokeStyle = hsla(250, 90, 80, 0.85); ctx.lineWidth = 1.3; ctx.stroke(crys);
  }
  if (nM) {
    ctx.strokeStyle = hsla(300, 50, 60, 0.45); ctx.lineWidth = 1.4; ctx.stroke(stems);
    ctx.fillStyle = hsla(318, 90, 60, 0.12 + 0.1 * pulse); ctx.fill(caps);
    ctx.strokeStyle = hsla(318, 90, 60, 0.22); ctx.lineWidth = 7; ctx.stroke(caps);
    ctx.strokeStyle = hsla(325, 95, 78, 0.9); ctx.lineWidth = 1.4; ctx.stroke(caps);
  }
}

function strokeGlow(ctx, P, hue, a, warm, wide = 9, thin = 2) {
  ctx.strokeStyle = warm ? `rgba(255,179,71,${0.3 * a})` : hsla(hue, 90, 60, 0.2 * a); ctx.lineWidth = wide; ctx.stroke(P);
  ctx.strokeStyle = warm ? `rgba(255,205,130,${0.95 * a})` : hsla(hue, 90, 76, 0.9 * a); ctx.lineWidth = thin; ctx.stroke(P);
}
function drawItems(ctx, t) {
  const v = BT.view, c = BT.creature;
  for (const it of nearbyItems((v.left() + v.right()) / 2, (v.right() - v.left()) / 2 + 120)) {
    const x = it.x, y = heightAt(x), dist = c ? Math.hypot(c.x - x, c.y - (y - 20)) : 1e9;
    const target = it.found ? 1 : clamp(1 - (dist - 90) / 430, 0, 1) * 0.55;
    it.near += (target - it.near) * 0.08;
    if (it._warm) it._warm = Math.max(0, it._warm - 0.02);
    const o = it.near, hue = it.hue, warm = BT.learn?.warm?.(it), pulse = 0.5 + 0.5 * Math.sin(t * 2 + it.id);
    const pop = it.found ? clamp((W().t - it.t0) / 1.2, 0, 1) : 0, flash = it.found ? Math.max(0, 1 - (W().t - it.t0) / 2) : 0;
    // the hidden glimmer
    const gl = ctx.createRadialGradient(x, y - 14, 0, x, y - 14, 34 + 60 * o + 120 * flash);
    gl.addColorStop(0, hsla(hue, 90, 65, 0.16 + 0.16 * pulse + 0.4 * flash)); gl.addColorStop(1, hsla(hue, 90, 60, 0));
    ctx.fillStyle = gl; ctx.fillRect(x - 200, y - 220, 400, 400);
    if (o < 0.05) { ctx.fillStyle = hsla(hue, 90, 80, 0.5 + 0.4 * pulse); ctx.fillRect(x - 1.5, y - 8 - 3 * pulse, 3, 3); continue; }
    const k = 0.35 + 0.65 * o, P = new Path2D();
    switch (it.kind) {
      case 'kristal': {
        for (const [dx, hh, tl] of [[0, 46, 0.05], [-10, 30, -0.35], [11, 26, 0.4]]) {
          const H = hh * k * (it.found ? 1 + 0.15 * Math.sin(t * 1.5 + dx) : 1), w = 5 * k, X = x + dx * k;
          P.moveTo(X - w, y + 4); P.lineTo(X - w * 0.9 + tl * H * 0.6, y - H * 0.6); P.lineTo(X + tl * H, y - H); P.lineTo(X + w * 0.9 + tl * H * 0.6, y - H * 0.6); P.lineTo(X + w, y + 4);
        }
        ctx.fillStyle = hsla(hue, 90, 60, 0.12 * o); ctx.fill(P); break;
      }
      case 'tohum': {
        const open = it.found ? pop : 0, r = 9 * k;
        P.moveTo(x - r * (1 + open * 0.5), y - 4); P.quadraticCurveTo(x - r * 0.4, y - 4 - r * 2.6 * k, x - open * r * 0.5, y - 4 - r * 2.2);
        P.moveTo(x + r * (1 + open * 0.5), y - 4); P.quadraticCurveTo(x + r * 0.4, y - 4 - r * 2.6 * k, x + open * r * 0.5, y - 4 - r * 2.2);
        ctx.fillStyle = hsla(hue, 90, 70, (0.3 + 0.4 * pulse) * o); ctx.beginPath(); ctx.arc(x, y - 4 - r * 1.1, 3 + 2 * o, 0, TAU); ctx.fill();
        if (open > 0) { P.moveTo(x, y - 4 - r); P.quadraticCurveTo(x + 6, y - 20 - 30 * open, x + 2, y - 26 - 40 * open); P.moveTo(x + 2, y - 26 - 40 * open); P.quadraticCurveTo(x + 14, y - 34 - 40 * open, x + 18, y - 26 - 40 * open); }
        break;
      }
      case 'pinar': {
        const H = 34 * k;
        P.moveTo(x - 6, y); P.quadraticCurveTo(x, y - H, x + 6, y);
        for (let j = 0; j < 7; j++) {
          const ph = ((t * 0.9 + j / 7) % 1), dir = j % 2 ? 1 : -1, px = x + dir * ph * 26 * k, py = y - H * 1.2 * Math.sin(ph * Math.PI) * (it.found ? 1.4 : 0.6);
          ctx.fillStyle = hsla(hue, 90, 78, 0.8 * o * (1 - ph * 0.6)); ctx.fillRect(px - 1.5, py - 1.5, 3, 3);
        }
        break;
      }
      case 'magara': {
        const w = 26 * k, H = 34 * k;
        ctx.globalCompositeOperation = 'source-over'; ctx.beginPath(); ctx.moveTo(x - w, y + 4); ctx.quadraticCurveTo(x - w, y - H, x, y - H); ctx.quadraticCurveTo(x + w, y - H, x + w, y + 4); ctx.closePath();
        ctx.fillStyle = '#05060b'; ctx.fill(); ctx.globalCompositeOperation = 'lighter';
        P.moveTo(x - w, y + 4); P.quadraticCurveTo(x - w, y - H, x, y - H); P.quadraticCurveTo(x + w, y - H, x + w, y + 4);
        const blink = Math.sin(t * 0.8 + it.id) > -0.9 ? 1 : 0;
        ctx.fillStyle = hsla(hue + 40, 90, 80, 0.8 * o * blink);
        ctx.fillRect(x - 6 * k, y - H * 0.45, 2.5, 2.5); ctx.fillRect(x + 4 * k, y - H * 0.45, 2.5, 2.5);
        if (it.found) for (let j = 0; j < 5; j++) { ctx.fillStyle = hsla(hue + j * 20, 90, 75, 0.5 + 0.4 * Math.sin(t * 2 + j)); ctx.fillRect(x + (hi(j, it.id) - 0.5) * w * 1.4, y - 4 - hi(j + 9, it.id) * H * 0.7, 2, 2); }
        break;
      }
      default: { // yankı: echo stone with rings
        const H = 40 * k, w = 9 * k;
        P.moveTo(x - w, y + 4); P.lineTo(x - w * 0.8, y - H * 0.8); P.quadraticCurveTo(x, y - H * 1.15, x + w * 0.8, y - H * 0.8); P.lineTo(x + w, y + 4);
        P.moveTo(x - w * 0.3, y - H * 0.55); P.lineTo(x + w * 0.3, y - H * 0.4);
        const period = it.found ? 2.2 : 4;
        for (let j = 0; j < 2; j++) {
          const ph = ((t / period + j * 0.5) % 1), rr = 10 + ph * (40 + 60 * o);
          ctx.strokeStyle = hsla(hue, 90, 70, 0.5 * (1 - ph) * o); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y - H * 0.6, rr, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
        }
      }
    }
    strokeGlow(ctx, P, hue, 0.4 + 0.6 * o, warm, 8, 1.6 + 0.6 * o);
  }
}

function drawFront(ctx) {
  const t = clock, v = BT.view, N = dc.n - 1;
  if (N < 1) return;
  // water spans
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  let i = 0;
  const wind = Math.abs(BT.sky?.wind?.() ?? 0), rain = BT.sky?.rain?.() ?? 0;
  while (i <= N) {
    const sa = surfAt(dc.xs[i]);
    if (sa === null || dc.ys[i] <= sa) { i++; continue; }
    let j = i; while (j < N) { const sb = surfAt(dc.xs[j + 1]); if (sb === null || dc.ys[j + 1] <= sb || Math.abs(sb - sa) > 1) break; j++; }
    // shore crossings
    let xa = dc.xs[i], xb = dc.xs[j];
    if (i > 0) { const y0 = dc.ys[i - 1], y1 = dc.ys[i]; if (y1 !== y0) xa = dc.xs[i - 1] + dc.dx * clamp((sa - y0) / (y1 - y0), 0, 1); }
    if (j < N) { const y0 = dc.ys[j], y1 = dc.ys[j + 1]; if (y1 !== y0) xb = dc.xs[j] + dc.dx * clamp((sa - y0) / (y1 - y0), 0, 1); }
    drawWater(ctx, xa, xb, sa, i, j, t, wind, rain);
    i = j + 1;
  }
  ctx.globalCompositeOperation = 'lighter';
  // dig/raise light
  const act = BT.creature?.activity, ss = act?.session;
  if (ss && ss._terr && ss.phase === 'work') {
    const c = BT.creature, gy = heightAt(ss.x), hue = cHue(), a = 0.5 + 0.3 * Math.sin(t * 14);
    const rg = ctx.createRadialGradient(ss.x, gy, 0, ss.x, gy, ss.w * 1.5);
    rg.addColorStop(0, hsla(hue, 90, 65, 0.35 * a)); rg.addColorStop(1, hsla(hue, 90, 60, 0));
    ctx.fillStyle = rg; ctx.fillRect(ss.x - ss.w * 1.5, gy - ss.w * 1.5, ss.w * 3, ss.w * 3);
    ctx.strokeStyle = hsla(hue, 90, 75, 0.25 * a); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(ss.x + Math.sin(t * 9) * ss.w * 0.4, gy); ctx.stroke();
  }
  // particles
  for (const p of parts) { ctx.fillStyle = hsla(p.hue, 90, 68, clamp(p.life, 0, 1)); ctx.fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s); }
  // discovery rings
  for (const r of ripples) if (r.ring) {
    const age = W().t - r.t0; if (age > 2) continue;
    ctx.strokeStyle = hsla(r.hue, 90, 72, 0.7 * (1 - age / 2)); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(r.x, r.y, 10 + age * 140, 0, TAU); ctx.stroke();
  }
  ctx.globalCompositeOperation = 'source-over';
}
function waveY(x, base, t, amp) {
  let y = base + amp * (1.4 * Math.sin(x * 0.045 + t * 1.8) + 0.8 * Math.sin(x * 0.11 - t * 2.6));
  for (const r of ripples) {
    if (r.ring) continue;
    const age = W().t - r.t0, d = Math.abs(x - r.x); if (d > age * 90 + 4 || age > 3) continue;
    y += r.a * Math.exp(-age * 1.3) * Math.exp(-d / 110) * Math.sin(d * 0.13 - age * 9);
  }
  return y;
}
function drawWater(ctx, xa, xb, s, i, j, t, wind, rain) {
  const amp = 1 + wind * 1.5 + rain, hue = 196 + 0.2 * (((hueAt((xa + xb) / 2) - 196 + 540) % 360) - 180);
  const P = new Path2D(), top = new Path2D();
  let maxY = s;
  for (let k = i; k <= j; k++) if (dc.ys[k] > maxY) maxY = dc.ys[k];
  P.moveTo(xa, s); top.moveTo(xa, s);
  for (let x = xa + 4; x < xb; x += 4) { const y = waveY(x, s, t, amp * clamp(Math.min(x - xa, xb - x) / 20, 0, 1)); P.lineTo(x, y); top.lineTo(x, y); }
  P.lineTo(xb, s); top.lineTo(xb, s);
  for (let k = j; k >= i; k--) P.lineTo(dc.xs[k], dc.ys[k]);
  P.closePath();
  const gr = ctx.createLinearGradient(0, s, 0, maxY + 4);
  gr.addColorStop(0, hsla(hue, 85, 50, 0.34)); gr.addColorStop(1, hsla(hue + 15, 80, 22, 0.22));
  ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = gr; ctx.fill(P);
  ctx.globalCompositeOperation = 'lighter';
  ctx.strokeStyle = hsla(hue, 90, 60, 0.18); ctx.lineWidth = 8; ctx.stroke(top);
  ctx.strokeStyle = hsla(hue - 10, 95, 80, 0.9); ctx.lineWidth = 1.6; ctx.stroke(top);
  // glints and the creature's reflection
  const span = xb - xa;
  for (let g = 0; g < Math.min(6, span / 30); g++) {
    const gx0 = xa + ((g * 53.7 + t * (12 + g * 3)) % Math.max(1, span)), a = 0.5 + 0.5 * Math.sin(t * 3 + g * 2);
    ctx.fillStyle = hsla(hue, 90, 88, 0.6 * a); ctx.fillRect(gx0 - 3, s + 3 + (g % 3) * 4, 6, 1.2);
  }
  const c = BT.creature;
  if (c && c.x > xa && c.x < xb && c.y < s) {
    const nr = clamp(1 - (s - c.y) / 320, 0, 1);
    if (nr > 0.02) {
      const rg = ctx.createLinearGradient(0, s, 0, s + 70);
      rg.addColorStop(0, hsla(cHue(), 90, 70, 0.4 * nr)); rg.addColorStop(1, hsla(cHue(), 90, 70, 0));
      ctx.fillStyle = rg; for (let q = 0; q < 5; q++) { const w = 14 - q * 2; ctx.fillRect(c.x - w + Math.sin(t * 4 + q) * 3, s + 2 + q * 12, w * 2, 2); }
    }
  }
}

// ------------------------------------------------------------ activities
function groundSpot(c, range) {
  for (let k = 0; k < 8; k++) {
    const x = c.x + (Math.random() - 0.5) * 2 * range;
    if (waterAt(x) === null && waterAt(x - 50) === null && waterAt(x + 50) === null && surfAt(x) === null) return x;
  }
  return null;
}
const ACTS = [
  { // dig a pit; it may fill into a pool
    id: 'arazi.kaz', prior: 0.15, tags: ['arazi', 'yapma'], maxTime: 16,
    score(c) { if (c.mode === 'sleep') return 0; const p = pools.filter(q => Math.abs(q.x - c.x) < 400).length; return 0.45 / (1 + p * 0.7); },
    start(c) {
      const x = groundSpot(c, 170); if (x === null) return null;
      const de = gx('arazi:derin', 0), ge = gx('arazi:genis', 0);
      const s = { _terr: true, phase: 'go', x, w: 30 + 46 * U(ge), depth: 22 + 50 * U(de), dug: 0, t: 0, acc: 0, de, ge };
      s.mark = addMark('kaz', x, s.w); return s;
    },
    update(s, dt) {
      const c = BT.creature; s.t += dt;
      if (s.phase === 'go') {
        c.mode = 'fly';
        if (c.flyTo(s.x, heightAt(s.x) - c.r - 10, dt, 1.1) || s.t > 7) { s.phase = 'work'; s.t = 0; }
        return false;
      }
      if (s.phase === 'work') {
        c.mode = 'scripted';
        const ox = Math.sin(s.t * 7) * s.w * 0.35;
        c.x = lerp(c.x, s.x + ox, Math.min(1, dt * 8)); c.y = lerp(c.y, heightAt(c.x) - c.r * 0.7 + Math.abs(Math.sin(s.t * 14)) * -6, Math.min(1, dt * 10));
        c.heading = Math.PI / 2 + Math.sin(s.t * 7) * 0.6; c.vx = 0; c.vy = 0;
        s.acc += dt;
        while (s.acc > 0.1) {
          s.acc -= 0.1; const step = s.depth / 32;
          applySculpt(s.x + (Math.random() - 0.5) * s.w * 0.3, s.w, step); s.dug += step;
          burst(c.x, heightAt(c.x) - 2, 3, hueAt(s.x), 170 + 60 * U(s.de), 1, 0.85);
        }
        if (Math.random() < dt * 3) BT.bus.emit('hit', { kind: 'dig', x: s.x, y: heightAt(s.x), hue: hueAt(s.x), strength: 0.2 });
        BT.learn?.event?.('arazi:kaz:' + s.mark.id, { 'arazi:derin': 0.6 * s.de, 'arazi:genis': 0.6 * s.ge }, s.mark);
        s.mark.t0 = W().t;
        if (s.dug >= s.depth) {
          BT.bus.emit('sculpt', { x: s.x, w: s.w, dy: s.depth });
          const p = addPool(s.x, 0);
          if (p) BT.learn?.event?.('arazi:havuz:' + s.mark.id, { 'arazi:su': 0.6 }, s.mark);
          s.phase = 'out'; s.t = 0; c.mood && (c.mood.joy = clamp((c.mood.joy || 0) + 0.1, 0, 1));
        }
        return false;
      }
      c.mode = 'fly'; c.flyTo(s.x + 40, heightAt(s.x) - 120, dt, 0.8);
      return s.t > 1.2;
    },
    end() { const c = BT.creature; if (c.mode === 'scripted') c.mode = 'fly'; }
  },
  { // raise a hill / jump ramp, then ride it
    id: 'arazi.tepe', prior: 0.15, tags: ['arazi', 'yapma', 'oyun'], maxTime: 22,
    score(c) { return c.mode === 'sleep' ? 0 : 0.42; },
    start(c) {
      const x = groundSpot(c, 200); if (x === null) return null;
      const he = gx('arazi:yuksek', 0), re = gx('arazi:rampa', 0), sp = gx('arazi:hiz', 0);
      const H = 36 + 90 * U(he), w = 60 + 40 * U(he), dir = Math.random() < 0.5 ? -1 : 1;
      const s = { _terr: true, phase: 'go', x, w, H, ramp: re > -0.2, dir, built: 0, t: 0, acc: 0, he, re, sp };
      s.mark = addMark('tepe', x - (s.ramp ? dir * w * 0.8 : 0), s.ramp ? w * 2 : w); return s;
    },
    update(s, dt) {
      const c = BT.creature; s.t += dt;
      if (s.phase === 'go') {
        c.mode = 'fly';
        if (c.flyTo(s.x, heightAt(s.x) - c.r - 4, dt, 1.1) || s.t > 7) { s.phase = 'work'; s.t = 0; }
        return false;
      }
      if (s.phase === 'work') {
        c.mode = 'scripted';
        c.x = lerp(c.x, s.x - (s.ramp ? s.dir * s.w * (1.5 - s.built / s.H) : 0), Math.min(1, dt * 3));
        c.y = lerp(c.y, heightAt(c.x) - c.r - 2, Math.min(1, dt * 10)); c.heading = -Math.PI / 2; c.vx = c.vy = 0;
        s.acc += dt;
        while (s.acc > 0.1) {
          s.acc -= 0.1; const step = s.H / 26;
          applySculpt(s.x, s.w, -step);
          if (s.ramp) { applySculpt(s.x - s.dir * s.w * 0.75, s.w * 1.3, -step * 0.55); applySculpt(s.x - s.dir * s.w * 1.6, s.w * 1.3, -step * 0.25); }
          s.built += step;
          burst(c.x + (Math.random() - 0.5) * 30, heightAt(c.x), 2, cHue(), 120, -0.15, 1);
        }
        BT.learn?.event?.('arazi:tepe:' + s.mark.id, { 'arazi:yuksek': 0.6 * s.he, 'arazi:rampa': 0.4 * s.re }, s.mark);
        s.mark.t0 = W().t;
        if (s.built >= s.H) {
          BT.bus.emit('sculpt', { x: s.x, w: s.ramp ? s.w * 2.5 : s.w, dy: -s.H });
          s.phase = 'climb'; s.t = 0; s.sx = s.x - s.dir * s.w * (s.ramp ? 2.6 : 1.6);
        }
        return false;
      }
      if (s.phase === 'climb') {
        c.mode = 'fly';
        if (c.flyTo(s.sx, heightAt(s.sx) - c.r - 20, dt, 1.2) || s.t > 5) {
          const need = Math.sqrt(2 * 1500 * (s.H + 20)), v = clamp(need * 1.15 + 300 * U(s.sp), 300, 1250);
          c.launch(s.dir * v, -40); s.phase = 'ride'; s.t = 0;
        }
        return false;
      }
      // ride: physics carries the creature
      BT.learn?.event?.('arazi:rampa:' + s.mark.id, { 'arazi:hiz': 0.6 * s.sp, 'arazi:rampa': 0.3 * s.re }, s.mark);
      if (Math.random() < dt * 20 && W().t - (c.grounded ?? -9) < 0.05) burst(c.x, c.y + c.r, 1, hueAt(c.x), 90, 1, 0.9);
      return s.t > 5 || (s.t > 1.2 && Math.hypot(c.vx, c.vy) < 60);
    },
    end() { const c = BT.creature; if (c.mode === 'scripted' || c.mode === 'physics') c.mode = 'fly'; }
  },
  { // dive into nearby water
    id: 'arazi.dalis', prior: 0.05, tags: ['arazi', 'oyun'], maxTime: 14,
    score(c) { if (c.mode === 'sleep') return 0; return findWater(c.x, 700) !== null ? 0.4 : 0; },
    start(c) { const x = findWater(c.x, 700); if (x === null) return null; return { phase: 'go', x, t: 0 }; },
    update(s, dt) {
      const c = BT.creature; s.t += dt;
      if (s.phase === 'go') {
        const sf = surfAt(s.x) ?? heightAt(s.x); c.mode = 'fly';
        if (c.flyTo(s.x, sf - 230, dt, 1.1) || s.t > 8) { c.launch((Math.random() - 0.5) * 120, 150); s.phase = 'swim'; s.t = 0; }
        return false;
      }
      if (isWater(c.x, c.y + c.r * 0.5)) { s.wet = (s.wet || 0) + dt; c.vx += Math.sin(W().t * 3) * 60 * dt; }
      return (s.wet || 0) > 4 || s.t > 8;
    },
    end() { const c = BT.creature; if (c.mode === 'physics') c.mode = 'fly'; }
  },
  { // fly to the horizon to find something unknown
    id: 'kesif.git', prior: 0.15, tags: ['keşif'], maxTime: 45,
    score(c) { if (c.mode === 'sleep') return 0; return (0.25 + 0.35 * U(gx('arazi:kesif', 0))) * (0.6 + (c.mood?.curiosity ?? 0.5)); },
    start(c) {
      let tx = nearestUnexplored(c.x);
      if (Math.abs(tx - c.x) < 120) tx = c.x + (Math.random() < 0.5 ? -1 : 1) * 900;
      const s = { phase: 'fly', tx, t: 0, n0: found.size, bob: Math.random() * 6 };
      return s;
    },
    update(s, dt) {
      const c = BT.creature; s.t += dt; c.mode = 'fly';
      if (s.phase === 'fly') {
        const dir = Math.sign(s.tx - c.x) || 1, ax = Math.abs(s.tx - c.x) > 160 ? c.x + dir * 160 : s.tx;
        const alt = Math.min(heightAt(ax), heightAt(ax + dir * 80), heightAt(c.x)) - 110 - 40 * Math.sin(s.t * 1.3 + s.bob);
        c.flyTo(ax, alt, dt, 1.35);
        if (Math.abs(s.tx - c.x) < 30 || found.size > s.n0) { s.phase = 'look'; s.t = 0; s.lx = c.x; }
        return false;
      }
      const g = heightAt(s.lx);
      c.flyTo(s.lx + Math.cos(s.t * 2) * 50, g - 90 + Math.sin(s.t * 3) * 25, dt, 0.6);
      if (found.size > s.n0 && c.mood) c.mood.joy = clamp((c.mood.joy || 0) + dt * 0.1, 0, 1);
      return s.t > 2.5;
    }
  }
];
function findWater(x, range) {
  for (let d = 0; d <= range; d += 24) { for (const xx of d ? [x - d, x + d] : [x]) if (waterAt(xx) !== null && waterAt(xx - 20) !== null && waterAt(xx + 20) !== null) return xx; }
  return null;
}

// ------------------------------------------------------------ public API
const terrain = BT.terrain = {
  heightAt, normalAt, waterAt, isWater, sculpt, nearestUnexplored,
  biomeAt(x) { const b = BIOMES[domBiome(x)]; return { hue: hueAt(x), name: b.name }; },
  get discoveries() { const c = BT.creature, x = c ? c.x : 0; return nearbyItems(x, 1600).filter(it => !it.found).map(it => ({ kind: it.kind, x: it.x, y: heightAt(it.x), id: it.id })); },
  found() { return [...found]; },
  pools() { return pools.map(p => ({ x: p.x, x0: p.x0, x1: p.x1, y: poolSurf(p), fill: p.fill })); },
  lakeAt(x) { const lk = lakeAt(x); return lk ? { x: lk.cx, w: lk.hw, y: lk.level } : null; },
  surfaceAt: surfAt,
  biomes: BIOMES.map(b => b.name),
};

BT.register({
  name: 'terrain', order: 10, layers: ['back', 'front'],
  init(data, opts) {
    mods.clear(); pools = []; found = new Set(); kindsFound = new Set(); marks = []; ripples = []; parts.length = 0;
    SEED = ((data && data.seed) || BT.world.seed || 1) % 1000003;
    if (data && data.seed && BT.world.seed !== data.seed) BT.world.seed = data.seed; // core does not save the seed itself
    resetCaches();
    if (data && !opts?.fresh) {
      decodeMods(data.mods);
      resetCaches();
      for (const id of data.found || []) found.add(id);
      for (const k of data.kinds || []) kindsFound.add(k);
      if (Array.isArray(data.ex)) { exMin = +data.ex[0] || -300; exMax = +data.ex[1] || 300; }
      for (const p of data.pools || []) { const q = addPool(p[0], clamp(+p[1] || 0, 0, 1)); }
    } else if (opts?.seeded) {
      // a lived-in opening: a small dug pond and a ramp near the birthplace
      applySculpt(-430, 46, 30); applySculpt(-430, 30, 12);
      addPool(-430, 1);
      applySculpt(-205, 70, -48); applySculpt(-150, 90, -22);
      exMin = -700; exMax = 700;
    } else { exMin = -300; exMax = 300; }
    for (const n of ['arazi:derin', 'arazi:genis', 'arazi:yuksek', 'arazi:rampa', 'arazi:hiz']) BT.learn?.explore?.(n, 0, 0.5);
    BT.learn?.explore?.('arazi:sekme', -0.2, 0.4);
    for (const b of BIOMES) BT.learn?.explore?.('arazi:' + b.name, 0, 0.25);
    BT.physics.addCollider(collide, 'terrain');
    BT.physics.addForce(buoy, 'water');
    for (const a of ACTS) BT.addActivity(a);
  },
  update(dt) {
    clock += dt;
    const c = BT.creature, t = W().t;
    if (c) { if (c.x < exMin) exMin = c.x; if (c.x > exMax) exMax = c.x; }
    gSm = gSm === null ? heightAt(BT.view.cam.x) : gSm + (heightAt(BT.view.cam.x) - gSm) * Math.min(1, dt * 1.5);
    refreshPools();
    const rain = BT.sky?.rain?.() ?? 0;
    for (const p of pools) if (p.fill < 1) p.fill = Math.min(1, p.fill + dt * (0.1 + 0.5 * rain));
    if (c && t - lastDisc > 0.15) {
      lastDisc = t;
      for (const it of nearbyItems(c.x, 300)) if (!it.found) { const y = heightAt(it.x); if (Math.abs(c.x - it.x) < 75 && c.y > y - 240 && c.y < y + 30) discover(it); }
    }
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.life -= dt * 1.2;
      if (p.life <= 0) { parts[i] = parts[parts.length - 1]; parts.pop(); continue; }
      p.vy += 900 * p.g * dt; p.vx *= 1 - 1.5 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      const g = heightAt(p.x); if (p.y > g && p.g > 0) { p.y = g; p.vy *= -0.3; p.vx *= 0.6; }
    }
    if (ripples.length) ripples = ripples.filter(r => t - r.t0 < 3).slice(-10);
    for (const m of marks) if (m._warm) m._warm = Math.max(0, m._warm - dt);
  },
  draw(ctx, layer) {
    if (layer === 'back') drawBack(ctx);
    else if (layer === 'front') drawFront(ctx);
  },
  save() {
    return {
      seed: BT.world.seed, mods: encodeMods(), found: [...found].slice(-400), kinds: [...kindsFound],
      ex: [Math.round(exMin), Math.round(exMax)], pools: pools.map(p => [Math.round(p.x), +p.fill.toFixed(2)])
    };
  }
});
})();
