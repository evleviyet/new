/* Basılı Tut — oyuncaklar (toys.js). Sahibi: Oyuncak ajanı.
   Parçalardan oyuncak icadı, sevilenlerden yavru, oyuncak fiziği, oynama. Sözleşme: CONTRACT.md */
(function () {
'use strict';
const BT = window.BT; if (!BT || !BT.register) return;
const { clamp, lerp, gauss, softPick } = BT.util;
const UU = BT.util.U, learn = BT.learn, world = BT.world, P = BT.physics;

// ---------------------------------------------------------------- constants
const U = 400;                       // one "toy unit" in world units (ref_v4's u)
const MAXP = 7, CAP = 12, REGION = 520, REGION_CAP = 4;
// the 8 old parts, then the ones a discovery unlocks (in this order)
const PARTS = ['tahta', 'yay', 'duvar', 'tekerlek', 'ip', 'terazi', 'ufle', 'can', 'miknatis', 'balon', 'isin', 'bant', 'sarkac'];
const BASE_N = 8;
const PRIOR = [0.3, 0.25, 0.05, 0.15, 0.1, 0.15, 0, 0.15, 0.2, 0.2, 0.2, 0.2, 0.2];
PARTS.forEach((n, i) => learn.gene('p_' + n, PRIOR[i]));
learn.explore('toy:cesaret', 0.1, 0.5);
learn.explore('toy:boyut', 0, 0.3);

const S = { toys: [], nextId: 1, unlocked: 0, novel: [], lastUnlock: -99, fx: [] };
let pendingPlay = null;

const ground = x => { const h = BT.terrain?.heightAt?.(x); return Number.isFinite(h) ? h : 0; };
const expr = (n, d) => learn.expr(n, d);
const ces = () => UU(expr('toy:cesaret', 0.1));
const grav = () => P.gravity || 1500;
const byId = id => S.toys.find(q => q.id === id);
const live = () => S.toys.filter(q => !q.dying);
const ready = q => q && !q.dying && q.build >= 1;
const hueNow = () => { const h = BT.creatureLook?.hue?.(); return Math.round(((Number.isFinite(h) ? h : 360 * UU(expr('renk', 0.15)) + 200) % 360 + 360) % 360); };
const clone = o => JSON.parse(JSON.stringify(o, (k, v) => k && k[0] === '_' ? undefined : v));
const hsl = (h, s, l, a) => `hsla(${((h % 360) + 360) % 360},${s}%,${l}%,${a})`;

// ---------------------------------------------------------------- design geometry (relative units)
function lowest(p) {
  switch (p.t) {
    case 3: case 7: return p.c[1] + p.r;
    case 4: return p.c[1] + p.len;
    case 5: return p.c[1] + p.len * 0.7;
    case 6: return p.c[1] + p.h;
    case 8: return p.c[1] + 0.05;
    case 9: return p.c[1] + p.r;
    case 10: return Math.max(p.a[1], p.b[1]) + 0.05;
    case 12: return p.c[1] + p.len + p.r;
    default: return Math.max(p.a[1], p.b[1]);
  }
}
function shift(p, dx, dy) { for (const k of ['a', 'b', 'c']) if (p[k]) p[k] = [p[k][0] + dx, p[k][1] + dy]; return p; }
function sanitize(p) {
  const low = lowest(p); if (low > -0.025) shift(p, 0, -0.025 - low);
  for (const k of ['a', 'b', 'c']) if (p[k]) p[k] = [clamp(p[k][0], -0.5, 0.5), clamp(p[k][1], -0.95, -0.02)];
  if (p.t === 6 && p.c[1] + p.h > -0.01) p.h = Math.max(0.08, -0.01 - p.c[1]);
  if (p.t === 9) { p.r = clamp(p.r, 0.035, 0.09); p.c[1] = Math.min(p.c[1], -0.2); p.a = [p.c[0], -0.02]; }
  if (p.t === 8) p.R = clamp(p.R, 0.12, 0.42);
  if (p.t === 12) { p.len = clamp(p.len, 0.1, 0.32); p.r = clamp(p.r, 0.025, 0.06); p.amp = clamp(p.amp, 0.3, 1.1); }
  if (p.t === 10) p.ang = clamp(p.ang, -Math.PI + 0.25, -0.25);
  if (p.t === 11) p.s = clamp(p.s, -260, 260);
  return p;
}
// points that bound a part (for spacing and for where the builder hovers)
function pts(p) {
  switch (p.t) {
    case 8: return [[p.c[0] - 0.06, p.c[1]], [p.c[0] + 0.06, p.c[1]]];
    case 9: return [[p.c[0] - p.r, p.c[1] + p.r], [p.c[0] + p.r, p.c[1] - p.r]];
    case 12: return [[p.c[0] - p.len * 0.85, p.c[1]], [p.c[0] + p.len * 0.85, p.c[1] + p.len]];
  }
  if (p.a) return [p.a, p.b];
  const r = p.r || p.len || p.w || 0.05;
  return [[p.c[0] - r, p.c[1]], [p.c[0] + r, p.c[1]]];
}
function bboxOf(d) {
  let x0 = Math.min(0, d.post[0]), x1 = Math.max(0, d.post[0]), reach = 40;
  for (const p of d.parts) {
    for (const [x] of pts(p)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); }
    if (p.t === 8) reach = Math.max(reach, p.R * U * 0.8 + 20);
  }
  return [x0, x1, reach];
}
// the toy stands on the highest ground under it, so no part sinks into a hill
function baseOf(toy) {
  const bb = toy._bb; if (!bb) return ground(toy.x);
  let b = Infinity; for (let i = 0; i <= 4; i++) b = Math.min(b, ground(toy.x + lerp(bb[0], bb[1], i / 4) * U));
  return b;
}
function refresh(toy) { toy._bb = bboxOf(toy); toy._base = baseOf(toy); toy.y = toy._base + toy.post[1] * U * 0.5; }

// ---------------------------------------------------------------- inventing
// Make one part of type t starting at cursor `cur`, heading `d`; returns where the next part should begin.
function makePart(t, cur, d, k) {
  const R = Math.random;
  let part, nc = cur, nd = d;
  switch (t) {
    case 0: { const L = (0.16 + R() * 0.18) * k, ang = 0.12 + R() * 0.7; const b = [cur[0] + d * L * Math.cos(ang), cur[1] + L * Math.sin(ang)]; part = { t, a: cur.slice(), b }; nc = b; break; }
    case 1: { const y = cur[1] + (0.12 + R() * 0.16) * k, x = cur[0] + d * (0.05 + R() * 0.08) * k, w = (0.06 + R() * 0.05) * k; part = { t, a: [x - w, y], b: [x + w, y] }; nc = [x + d * w, y - (0.18 + R() * 0.2) * k]; if (R() < 0.3) nd = -d; break; }
    case 2: { const x = cur[0] + d * (0.12 + R() * 0.12) * k, h = (0.14 + R() * 0.14) * k; part = { t, a: [x, cur[1] - h * 0.6], b: [x, cur[1] + h * 0.4] }; nc = [x - d * 0.06 * k, cur[1] + h * 0.4]; nd = -d; break; }
    case 3: { const r = (0.05 + R() * 0.05) * k, c = [cur[0] + d * r * 0.8, cur[1] + r * 1.3]; part = { t, c, r, w: d * (2 + R() * 5) * (R() < 0.25 ? -1 : 1) }; nc = [c[0] + d * r * 1.5, c[1]]; break; }
    case 4: { const len = (0.16 + R() * 0.14) * k, c = [cur[0] + d * 0.1 * k, cur[1] - 0.1 * k]; part = { t, c, len }; nc = [c[0] + d * len * 0.9, c[1] + len * 0.5]; break; }
    case 5: { const L = (0.1 + R() * 0.08) * k, c = [cur[0] + d * (L + 0.02 * k), cur[1] + 0.1 * k]; part = { t, c, len: L, th0: d * (0.15 + R() * 0.2) }; nc = [c[0] + d * L, c[1] + 0.05 * k]; break; }
    case 6: { const w = (0.05 + R() * 0.04) * k, h = (0.22 + R() * 0.15) * k, c = [cur[0] + d * 0.08 * k, cur[1] + 0.06 * k]; part = { t, c, w, h }; nc = [c[0] + d * 0.12 * k, c[1] - 0.12 * k]; break; }
    case 7: { const r = 0.032 * k, c = [cur[0] + d * 0.1 * k, cur[1] + 0.03 * k]; part = { t, c, r }; nc = [c[0] + d * 0.06 * k, c[1] + 0.07 * k]; break; }
    // magnet: pulls the body in, then flips and flings it out
    case 8: { const c = [cur[0] + d * 0.12 * k, cur[1] + 0.08 * k]; part = { t, c, R: (0.22 + R() * 0.12) * k, ph: +(R() * 6.28).toFixed(2) }; nc = [c[0] + d * 0.16 * k, c[1] + 0.1 * k]; break; }
    // balloon: floats on a string; touching it carries the body up until it pops
    case 9: { const r = (0.05 + R() * 0.025) * k, c = [cur[0] + d * (0.06 + R() * 0.08) * k, cur[1] - (0.02 + R() * 0.12) * k]; part = { t, c, r, a: [c[0], -0.02], ph: +(R() * 6.28).toFixed(2) }; nc = [c[0] + d * 0.16 * k, c[1] + 0.14 * k]; break; }
    // teleporter pair: in at a (low), out at b (high) thrown along ang
    case 10: { const a = [cur[0] + d * 0.1 * k, cur[1] + 0.15 * k], b = [cur[0] - d * (0.1 + R() * 0.18) * k, cur[1] - (0.12 + R() * 0.2) * k];
      part = { t, a, b, ang: Math.atan2(-(0.7 + R() * 0.5), d * (0.35 + R() * 0.6)) }; nc = [b[0] + d * 0.22 * k, b[1] + 0.08 * k]; break; }
    // conveyor belt: a sloped band that carries what rests on it
    case 11: { const L = (0.16 + R() * 0.14) * k, ang = 0.04 + R() * 0.25, a = [cur[0] + d * 0.03 * k, cur[1] + 0.06 * k], b = [a[0] + d * L * Math.cos(ang), a[1] + L * Math.sin(ang)];
      part = { t, a, b, s: Math.round(d * (110 + R() * 120) * (R() < 0.2 ? -1 : 1)) }; nc = [b[0] + d * 0.05 * k, b[1] + 0.05 * k]; break; }
    // pendulum ball: swings by itself and knocks the body
    case 12: { const len = (0.14 + R() * 0.12) * k, c = [cur[0] + d * 0.12 * k, cur[1] - 0.02 * k]; part = { t, c, len, r: (0.032 + R() * 0.016) * k, amp: 0.5 + R() * 0.5, ph: +(R() * 6.28).toFixed(2) }; nc = [c[0] + d * len * 0.9, c[1] + len + 0.08 * k]; break; }
  }
  sanitize(part);
  nc = [clamp(nc[0], -0.46, 0.46), clamp(nc[1], -0.85, -0.06)];
  if (Math.abs(nc[0]) > 0.38) nd = -Math.sign(nc[0]);
  return { part, cur: nc, dir: nd };
}
const unlockedN = () => BASE_N + S.unlocked;
const pickPart = () => softPick([...Array(unlockedN()).keys()], i => Math.exp(expr('p_' + PARTS[i], PRIOR[i]) / 0.3));
const sizeK = () => 0.8 + 0.4 * UU(expr('toy:boyut', 0));
const novelT = () => S.novel.length ? PARTS.indexOf(S.novel[0]) : -1;

function invent() {
  const k = sizeK(), dir = Math.random() < 0.5 ? -1 : 1;
  let cur = [-dir * 0.15, -(0.38 + Math.random() * 0.42) * k], d = dir;
  const post = cur.slice(), parts = [];
  const n = 2 + Math.floor(Math.random() * 3), nv = novelT(), at = nv >= 0 ? Math.floor(Math.random() * n) : -1;
  for (let i = 0; i < n; i++) { const r = makePart(i === at ? nv : pickPart(), cur, d, k); parts.push(r.part); cur = r.cur; d = r.dir; }
  return { post, parts, end: cur, dir: d, gen: 0, hue: null };
}
const bare = p => { const c = clone(p); for (const k in c) if (k[0] === '_' || k === 'love') delete c[k]; return c; };
// A child: the parent's design, changed a little. Loved parts are protected.
function mutate(parent, other) {
  const child = { post: parent.post.slice(), parts: parent.parts.map(p => Object.assign(bare(p), { _pl: p.love || 0 })),
    end: parent.end.slice(), dir: parent.dir, gen: (parent.gen || 0) + 1, hue: Math.round((parent.hue + (Math.random() - 0.5) * 50 + 360) % 360) };
  const k = sizeK(), r = Math.random();
  const weakest = () => { let best = 0, bl = Infinity; child.parts.forEach((p, i) => { const l = p._pl + Math.random() * 0.5; if (l < bl) { bl = l; best = i; } }); return best; };
  if (other && r < 0.15 && child.parts.length + other.parts.length <= MAXP) {
    // two loved designs joined: the other one continues where this one ends
    const dx = child.end[0] - other.post[0], dy = child.end[1] - other.post[1];
    other.parts.forEach(p => child.parts.push(sanitize(shift(bare(p), dx, dy))));
    child.end = [clamp(other.end[0] + dx, -0.46, 0.46), clamp(other.end[1] + dy, -0.85, -0.06)];
    child.hue = Math.round((child.hue + ((other.hue - parent.hue + 540) % 360 - 180) * 0.4 + 360) % 360);
  } else if (r < 0.6 || child.parts.length >= MAXP && r < 0.85) {
    const p = child.parts[weakest()], s = 0.045 * k;
    for (const kk of ['a', 'b', 'c']) if (p[kk] && !(p.t === 9 && kk === 'a')) p[kk] = [p[kk][0] + gauss() * s, p[kk][1] + gauss() * s];
    for (const kk of ['r', 'len', 'h']) if (p[kk]) p[kk] = clamp(p[kk] * (1 + gauss() * 0.18), 0.025, 0.35);
    if (p.t === 3) p.w = clamp(p.w * (0.7 + Math.random() * 0.7) * (Math.random() < 0.1 ? -1 : 1), -9, 9);
    if (p.t === 6) p.w = clamp(p.w * (1 + gauss() * 0.15), 0.03, 0.12);
    if (p.t === 5) p.th0 = clamp(p.th0 + gauss() * 0.15, -0.5, 0.5);
    if (p.t === 8) p.R *= 1 + gauss() * 0.15;
    if (p.t === 10) p.ang += gauss() * 0.25;
    if (p.t === 11) p.s = Math.round(p.s * (0.8 + Math.random() * 0.4) * (Math.random() < 0.1 ? -1 : 1));
    if (p.t === 12) p.amp += gauss() * 0.15;
    sanitize(p);
  } else if (r < 0.85) {
    const nv = novelT(), m = makePart(nv >= 0 && Math.random() < 0.6 ? nv : pickPart(), child.end, child.dir, k);
    child.parts.push(m.part); child.end = m.cur; child.dir = m.dir;
  } else if (child.parts.length > 1) child.parts.splice(weakest(), 1);
  child.parts.forEach(p => delete p._pl);
  return child;
}

// A dreamed toy: two toys from one dream joined end to end (or one toy, changed).
function joinDesign(a, b) {
  if (!b || b === a || a.parts.length + 1 > MAXP) return mutate(a, null);
  const child = { post: a.post.slice(), parts: a.parts.map(bare), end: a.end.slice(), dir: a.dir, gen: Math.max(a.gen || 0, b.gen || 0) + 1, hue: a.hue };
  const dx = child.end[0] - b.post[0], dy = child.end[1] - b.post[1];
  b.parts.slice(0, MAXP - child.parts.length).forEach(p => child.parts.push(sanitize(shift(bare(p), dx, dy))));
  child.end = [clamp(b.end[0] + dx, -0.46, 0.46), clamp(b.end[1] + dy, -0.85, -0.06)];
  return child;
}

// ---------------------------------------------------------------- placing in the world
const span = (x, bb) => [x + bb[0] * U - 30, x + bb[1] * U + 30];
function gapTo(x, bb, skip) {
  const [a0, a1] = span(x, bb); let g = 400;
  for (const q of live()) { if (q === skip || !q._bb) continue; const [b0, b1] = span(q.x, q._bb); g = Math.min(g, Math.max(b0 - a1, a0 - b1)); }
  return g;
}
function spotScore(x, bb, home) {
  const h0 = ground(x + bb[0] * U), h1 = ground(x), h2 = ground(x + bb[1] * U);
  const slope = Math.max(h0, h1, h2) - Math.min(h0, h1, h2);
  const wet = BT.terrain?.waterAt?.(x) != null ? 1 : 0;
  const [s0, s1] = span(x, bb), other = BT.land?.busy?.(s0, s1, 'toys') || 0;
  return Math.min(gapTo(x, bb), 200) - slope * 1.2 - wet * 900 - Math.abs(x - home) * 0.3 - other * 3;
}
function planToy(c) {
  const loved = live().filter(q => q.build >= 1 && q.love > 0.3);
  const fromScratch = !loved.length || (S.novel.length && Math.random() < 0.7) || Math.random() < 0.1 + 0.45 * UU(expr('toy:icat', 0));
  let design;
  if (fromScratch) design = invent();
  else {
    const parent = softPick(loved, q => q.love + 0.2);
    const others = loved.filter(q => q !== parent);
    design = mutate(parent, others.length ? softPick(others, q => q.love + 0.2) : null);
  }
  if (design.hue == null) design.hue = hueNow();
  const home = BT.land ? BT.land.center('park') : (Number.isFinite(c.home) ? c.home : c.x), bb = bboxOf(design), R = BT.land ? BT.land.half('park') : 600;
  let bx = home, best = -Infinity;
  for (let i = 0; i < 22; i++) {
    const x = home + (Math.random() * 2 - 1) * R, s = spotScore(x, bb, home);
    if (s > best) { best = s; bx = x; }
  }
  return { design, x: Math.round(bx), fromScratch };
}
function removeToy(q) {
  if (!q || q.dying) return;
  q.dying = 1; BT.bus.emit('removed', { kind: 'toy', id: q.id });
}
// make room (region and total caps; replace the least loved), then put the toy down
function placeToy(plan) {
  const lv = () => live().filter(q => q.build >= 1);
  const region = lv().filter(q => Math.abs(q.x - plan.x) < REGION);
  let x = plan.x;
  if (region.length >= REGION_CAP || gapTo(x, bboxOf(plan.design)) < -60) {
    const victim = (region.length ? region : lv()).slice().sort((a, b) => a.love - b.love)[0];
    if (victim) { x = victim.x; removeToy(victim); }
  }
  if (live().length >= CAP) removeToy(lv().slice().sort((a, b) => a.love - b.love)[0]);
  const toy = { id: S.nextId++, x, love: 0, build: 0, ...plan.design };
  refresh(toy);
  S.toys.push(toy);
  S.novel = S.novel.filter(n => !toy.parts.some(p => PARTS[p.t] === n));
  return toy;
}

// ---------------------------------------------------------------- world geometry per frame
function polarity(p) { return Math.sin(world.t * 2.1 + (p.ph || 0)) > -0.4 ? 1 : -1; }
function geo(toy, p) {
  const bx = toy.x, by = toy._base, X = rx => bx + rx * U, Y = ry => by + ry * U;
  switch (p.t) {
    case 0: case 1: case 2: case 11: return { a: [X(p.a[0]), Y(p.a[1])], b: [X(p.b[0]), Y(p.b[1])] };
    case 3: case 7: return { c: [X(p.c[0]), Y(p.c[1])], r: p.r * U };
    case 4: { const C = [X(p.c[0]), Y(p.c[1])], L = p.len * U, ph = p._phi || 0; return { c: C, len: L, end: [C[0] + L * Math.sin(ph), C[1] + L * Math.cos(ph)] }; }
    case 5: { const C = [X(p.c[0]), Y(p.c[1])], L = p.len * U, th = p._th ?? p.th0, dx = Math.cos(th) * L, dy = Math.sin(th) * L; return { c: C, len: L, a: [C[0] - dx, C[1] - dy], b: [C[0] + dx, C[1] + dy], th }; }
    case 6: return { x0: X(p.c[0] - p.w), x1: X(p.c[0] + p.w), y0: Y(p.c[1]), y1: Y(p.c[1] + p.h) };
    case 8: return { c: [X(p.c[0]), Y(p.c[1])], R: p.R * U, pol: polarity(p) };
    case 9: {
      const a = [X(p.a[0]), ground(X(p.a[0]))], rr = p.r * U * (p._pop > 0 ? 1 - p._pop : 1);
      let c;
      if (p._rider) { const b = p._rider; c = [b.x + Math.sin(world.t * 2) * 4, b.y - (b.r || 10) - p.r * U - 22]; }
      else { const tt = world.t + (p.ph || 0); c = [X(p.c[0]) + Math.sin(tt * 0.9) * 5, Y(p.c[1]) + Math.sin(tt * 1.3) * 6]; }
      return { a, c, r: rr };
    }
    case 10: return { a: [X(p.a[0]), Y(p.a[1])], b: [X(p.b[0]), Y(p.b[1])], r: 0.05 * U };
    case 12: {
      const C = [X(p.c[0]), Y(p.c[1])], L = p.len * U, w = Math.sqrt(grav() / L), tt = world.t * w + (p.ph || 0);
      const phi = p.amp * Math.sin(tt), dphi = p.amp * w * Math.cos(tt);
      return { c: C, len: L, b: [C[0] + L * Math.sin(phi), C[1] + L * Math.cos(phi)], v: [L * dphi * Math.cos(phi), -L * dphi * Math.sin(phi)], r: p.r * U };
    }
  }
}

// ---------------------------------------------------------------- physics: one collider for every body
// target that credits both the part and its toy
function pair(toy, p) {
  if (p._pair && p._pair.toy === toy) return p._pair;
  return (p._pair = {
    toy, id: toy.id,
    get love() { return p.love || 0; },
    set love(v) { const d = v - (p.love || 0); p.love = v; toy.love = (toy.love || 0) + d; },
    get _warm() { return p._warm || 0; },
    set _warm(v) { p._warm = v; toy._warm = v; }
  });
}
function contact(body, toy, i, p) {
  body._toyT = world.t; p._touch = world.t;
  const key = 'toy:' + toy.id + ':' + i;
  let tt = body._tt; if (!tt || tt._n > 60) tt = body._tt = { _n: 0 };
  if (world.t - (tt[key] ?? -9) > 0.12) {
    if (!(key in tt)) tt._n++;
    tt[key] = world.t;
    if (body.touched) body.touched({ key, genes: { ['p_' + PARTS[p.t]]: 1 }, target: pair(toy, p), kind: 'toy', x: body.x, y: body.y, part: PARTS[p.t], id: toy.id });
  }
}
function hitEv(toy, p, x, y, strength, bell) {
  if (world.t - (p._hitT ?? -9) < 0.1) return;
  p._hitT = world.t;
  if (bell) BT.bus.emit('bell', { x, y, hue: toy.hue });
  else BT.bus.emit('hit', { kind: 'toy', x, y, hue: toy.hue, strength: clamp(strength, 0, 1), part: PARTS[p.t] });
}
function burst(x, y, hue, n, sp) {
  for (let i = 0; i < n && S.fx.length < 140; i++) {
    const a = Math.random() * Math.PI * 2, v = (0.3 + Math.random()) * (sp || 90);
    S.fx.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, hue: hue + Math.random() * 50 });
  }
}
function releaseRope(body) {
  const r = body && body._rope; if (!r) return;
  if (r.p._rider === body) r.p._rider = null;
  body._rope = null; body._ropeCool = world.t + 1;
}
function releaseRide(body, pop) {
  const r = body && body._ride; if (!r) return;
  if (r.p._rider === body) r.p._rider = null;
  if (pop) { const toy = byId(r.toy); r.p._pop = 1; if (toy) { burst(body.x, body.y - (body.r || 10) - r.p.r * U - 22, toy.hue, 14, 140); hitEv(toy, r.p, body.x, body.y, 0.7); } }
  body._ride = null; body._rideCool = world.t + 1.5;
}
function ropeStep(body, h) {
  const r = body._rope, toy = byId(r.toy);
  if (!toy || toy.dying) { releaseRope(body); return; }
  const g = geo(toy, r.p);
  r.om += -(grav() / g.len) * Math.sin(r.phi) * h;
  if (Math.abs(r.phi) < r.amp) r.om += Math.sign(r.om || 1) * 1.6 * h;
  r.phi += r.om * h; r.time += h; r.p._phi = r.phi; r.p._pom = r.om;
  body.x = g.c[0] + g.len * Math.sin(r.phi); body.y = g.c[1] + g.len * Math.cos(r.phi);
  body.vx = g.len * r.om * Math.cos(r.phi); body.vy = -g.len * r.om * Math.sin(r.phi);
  contact(body, toy, r.pi, r.p);
  if (r.time > r.len && r.phi * r.om > 0 && Math.abs(r.phi) > 0.5 * r.amp) { body.vy -= 120; releaseRope(body); hitEv(toy, r.p, body.x, body.y, 0.5); }
}
function rideStep(body, h) {
  const r = body._ride, toy = byId(r.toy);
  if (!toy || toy.dying) { releaseRide(body, false); return; }
  r.time += h;
  const wind = BT.sky?.wind?.() ?? 0, k = Math.min(1, h * 4);
  body.vy -= grav() * h;                                   // the balloon carries its weight
  body.vy += (-(200 + 60 * ces()) - body.vy) * k;
  body.vx += ((Number.isFinite(wind) ? wind : 0) * 80 + Math.sin(world.t * 1.7 + r.pi) * 40 - body.vx) * k * 0.6;
  contact(body, toy, r.pi, r.p);
  if (r.time > r.lim || body.y < toy._base - 0.98 * U) releaseRide(body, true);
}
function collideBody(body, h) {
  if (!body) return;
  if (body._ride) { rideStep(body, h); return; }
  if (body._rope) { ropeStep(body, h); return; }
  const br = body.r || 10, C = ces();
  for (const toy of S.toys) {
    if (toy.dying || toy.build <= 0 || !toy._bb) continue;
    const bb = toy._bb;
    if (body.x + br < toy.x + bb[0] * U - bb[2] || body.x - br > toy.x + bb[1] * U + bb[2]) continue;
    const shown = Math.floor(toy.build * toy.parts.length + 1e-6);
    for (let i = 0; i < shown; i++) {
      const p = toy.parts[i], g = geo(toy, p);
      let hit = null, touch = false;
      switch (p.t) {
        case 0: hit = P.seg(body, g.a[0], g.a[1], g.b[0], g.b[1], 0.2, 0.01); break;
        case 1: hit = P.seg(body, g.a[0], g.a[1], g.b[0], g.b[1], 0.45, 0.05);
          if (hit && hit.vn < -30) { const B = 300 + 320 * C; body.vx += hit.nx * B; body.vy += hit.ny * B; p._flex = 1; p._glow = 0.6; hitEv(toy, p, hit.qx, hit.qy, 0.8); }
          break;
        case 2: hit = P.seg(body, g.a[0], g.a[1], g.b[0], g.b[1], 0.65, 0.02); if (hit && hit.vn < -80) { p._glow = 0.5; hitEv(toy, p, hit.qx, hit.qy, 0.5); } break;
        case 3: { const w = p.w; hit = P.circle(body, g.c[0], g.c[1], g.r, 0.3, 0.45, (nx, ny) => [w * g.r * -ny, w * g.r * nx]); if (hit && hit.vn < -120) hitEv(toy, p, hit.qx, hit.qy, 0.4); break; }
        case 4: if (!p._rider && world.t > (body._ropeCool || 0) && Math.hypot(body.x - g.end[0], body.y - g.end[1]) < br * 1.8) {
            const phi = Math.atan2(body.x - g.c[0], body.y - g.c[1]);
            const om = clamp((body.vx * Math.cos(phi) - body.vy * Math.sin(phi)) / g.len, -4, 4) || 1.5;
            body._rope = { toy: toy.id, p, pi: i, phi, om, amp: 0.7 + 0.6 * C, len: 2.2 + Math.random() * 2, time: 0 };
            p._rider = body; touch = true; hitEv(toy, p, body.x, body.y, 0.6);
          } break;
        case 5: { hit = P.seg(body, g.a[0], g.a[1], g.b[0], g.b[1], 0.15, 0.03, (qx, qy) => [-(p._om || 0) * (qy - g.c[1]), (p._om || 0) * (qx - g.c[0])]);
          if (hit) { const lever = ((hit.qx - g.c[0]) * Math.cos(g.th) + (hit.qy - g.c[1]) * Math.sin(g.th)) / g.len;
            p._om = (p._om || 0) + lever * (10 * h + Math.max(0, -hit.vn) * 0.006); if (hit.vn < -150) hitEv(toy, p, hit.qx, hit.qy, 0.4); }
          break; }
        case 6: if (body.x > g.x0 && body.x < g.x1 && body.y > g.y0 - br && body.y < g.y1) { body.vy -= grav() * (1.8 + 0.6 * C) * h; body.vx *= 1 - 2 * h; touch = true; p._glow = 0.4; } break;
        case 7: hit = P.circle(body, g.c[0], g.c[1], g.r, 0.8, 0.02); if (hit && hit.vn < -40) { p._glow = 1; hitEv(toy, p, g.c[0], g.c[1], 1, true); } break;
        case 8: {
          const dx = g.c[0] - body.x, dy = g.c[1] - body.y, d = Math.hypot(dx, dy);
          if (d < g.R && d > 1) {
            const f = g.pol > 0 ? 2300 * (1 - d / g.R) + 700 : -3200 * (1 - d / g.R) - 300;
            body.vx += dx / d * f * h; body.vy += dy / d * f * h; touch = true;
            p._glow = Math.max(p._glow || 0, 0.35); p._near = 1;
          }
          hit = P.circle(body, g.c[0], g.c[1], 14, 0.3, 0.15);
          if (hit && hit.vn < -80) hitEv(toy, p, hit.qx, hit.qy, 0.5);
          break;
        }
        case 9: if (!p._rider && !(p._pop > 0.05) && world.t > (body._rideCool || 0) && Math.hypot(body.x - g.c[0], body.y - g.c[1]) < g.r + br) {
            body._ride = { toy: toy.id, p, pi: i, time: 0, lim: 1.4 + Math.random() * 1.2 + C };
            p._rider = body; touch = true; p._glow = 0.8; hitEv(toy, p, g.c[0], g.c[1], 0.4);
          } break;
        case 10: if (world.t > (body._tpCool || 0) && Math.hypot(body.x - g.a[0], body.y - g.a[1]) < g.r + br * 0.5) {
            const sp = Math.max(360 + 220 * C, Math.hypot(body.vx, body.vy) * 0.9), ca = Math.cos(p.ang), sa = Math.sin(p.ang);
            burst(body.x, body.y, toy.hue, 8, 120);
            body.x = g.b[0] + ca * (g.r + br * 0.5); body.y = g.b[1] + sa * (g.r + br * 0.5);
            body.vx = ca * sp; body.vy = sa * sp; body._tpCool = world.t + 0.35;
            burst(body.x, body.y, toy.hue + 40, 10, 160);
            p._flash = 1; touch = true; hitEv(toy, p, g.b[0], g.b[1], 0.7);
          } break;
        case 11: { const dx = g.b[0] - g.a[0], dy = g.b[1] - g.a[1], L = Math.hypot(dx, dy) || 1, s = p.s;
          hit = P.seg(body, g.a[0], g.a[1], g.b[0], g.b[1], 0.1, 0.5, () => [dx / L * s, dy / L * s], 5);
          if (hit && hit.vn < -100) hitEv(toy, p, hit.qx, hit.qy, 0.4);
          break; }
        case 12: hit = P.circle(body, g.b[0], g.b[1], g.r, 0.55, 0.1, () => g.v);
          if (hit && hit.vn < -60) { p._glow = 0.8; hitEv(toy, p, hit.qx, hit.qy, 0.7); }
          break;
      }
      if (hit || touch) contact(body, toy, i, p);
      if (body._rope || body._ride) return;
    }
  }
}
P.addCollider(collideBody, 'toys');

// ---------------------------------------------------------------- new parts come from discoveries
BT.bus.on('discover', d => {
  const t = unlockedN();
  if (t >= PARTS.length) return;
  if (d?.kind !== 'kristal' && world.t - S.lastUnlock < 40) return;
  S.unlocked++; S.lastUnlock = world.t;
  const name = PARTS[t];
  if (!S.novel.includes(name)) S.novel.push(name);
  learn.bump('p_' + name, 0.15);
  const c = BT.creature, x = Number.isFinite(d?.x) ? d.x : c.x, y = Number.isFinite(d?.y) ? d.y : c.y;
  burst(x, y, hueNow(), 24, 180);
  BT.bus.emit('unlock', { id: 'parca:' + name, kind: 'toy-part', part: name });
});

// ---------------------------------------------------------------- activities
const perch = toy => [toy.x + toy.post[0] * U, toy._base + toy.post[1] * U - 0.08 * U];
function appeal(q) { const m = q.parts.reduce((s, p) => s + expr('p_' + PARTS[p.t], PRIOR[p.t]), 0) / q.parts.length; return Math.exp(m / 0.3) * (1 + Math.min(q.love, 8) * 0.3); }
const near = (x, r) => S.toys.filter(q => ready(q) && Math.abs(q.x - x) < r);
const pool = c => { const a = near(c.x, 900); return a.length ? a : BT.land ? near(BT.land.center('park'), 700) : a; };

const icat = {
  id: 'toy.icat', prior: 0.2, tags: ['yapma'], maxTime: 26,
  score(c) {
    if (S.toys.some(q => q.build < 1 && !q.dying)) return 0;
    const home = BT.land ? BT.land.center('park') : (Number.isFinite(c.home) ? c.home : c.x), n = live().filter(q => Math.abs(q.x - home) < 700).length;
    return (n < 2 ? 1 : n < 4 ? 0.5 : 0.22) + (S.novel.length ? 0.9 : 0);
  },
  start(c) { const plan = planToy(c); return plan ? { phase: 'go', plan, t: 0 } : null; },
  update(s, dt) {
    const c = BT.creature; s.t += dt;
    if (s.phase === 'go') {
      c.mode = 'fly';
      if (c.flyTo(s.plan.x, ground(s.plan.x) - 0.45 * U, dt)) {
        s.toy = placeToy(s.plan); s.phase = 'build';
        s.genes = { 'toy:icat': s.plan.fromScratch ? 0.6 : -0.6 };
        for (const p of s.toy.parts) s.genes['p_' + PARTS[p.t]] = 0.15;
      } else if (s.t > 10) return true;
      return false;
    }
    const toy = s.toy;
    if (!byId(toy.id) || toy.dying) return true;
    c.mode = 'scripted';
    learn.event('toy:yap:' + toy.id, s.genes, toy);
    const n = toy.parts.length, i = Math.min(n - 1, Math.floor(toy.build * n)), p = toy.parts[i], ps = pts(p);
    const grow = clamp(toy.build * n - i, 0, 1), tip = [lerp(ps[0][0], ps[1][0], grow), lerp(ps[0][1], ps[1][1], grow)];
    const tx = toy.x + tip[0] * U, ty = toy._base + tip[1] * U - 26, k = Math.min(1, dt * 4);
    const nx = lerp(c.x, tx, k), ny = lerp(c.y, ty, k);
    c.vx = (nx - c.x) / Math.max(dt, 1e-3); c.vy = (ny - c.y) / Math.max(dt, 1e-3);
    if (Math.hypot(c.vx, c.vy) > 20) c.heading = Math.atan2(c.vy, c.vx);
    c.x = nx; c.y = ny;
    if (Math.random() < dt * 30) burst(tx, ty + 26, toy.hue, 1, 60);
    return toy.build >= 1;
  }
};
const oyna = {
  id: 'toy.oyna', prior: 0.25, tags: ['oyun'], maxTime: 24,
  score(c) { return pool(c).length ? 0.9 : 0; },
  start(c) {
    const toy = ready(pendingPlay) ? pendingPlay : softPick(pool(c), appeal);
    pendingPlay = null;
    return toy ? { toy, phase: 'go', t: 0, playT: 0, still: 0, hops: 0 } : null;
  },
  update(s, dt) {
    const c = BT.creature, toy = s.toy; s.t += dt;
    if (!byId(toy.id) || toy.dying) return true;
    if (s.phase === 'go') {
      c.mode = 'fly';
      const [px, py] = perch(toy);
      if (c.flyTo(px, py, dt)) { s.phase = 'play'; c.mode = 'physics'; c.vx = (toy.dir || 1) * 50; c.vy = 0; c._toyT = world.t; }
      else if (s.t > 10) return true;
      return false;
    }
    if (c.mode !== 'physics') return true;
    s.playT += dt;
    const sp = Math.hypot(c.vx, c.vy), busy = c._rope || c._ride;
    if (!busy && sp > 20) c.heading = Math.atan2(c.vy, c.vx);
    s.still = !busy && sp < 45 ? s.still + dt : 0;
    if (s.still > 0.6) {
      if (s.hops < 1 + Math.round(2 * UU(expr('act:toy.oyna', 0.25))) && world.t - (c._toyT ?? -9) < 1.2) {
        const C = ces(); c.vx = (Math.random() < 0.5 ? -1 : 1) * (80 + 140 * C); c.vy = -(380 + 380 * C); s.hops++; s.still = 0;
      } else return true;
    } else if ((world.t - (c._toyT ?? -9) > 2.5 && s.playT > 1.5) || s.playT > 14) return true;
    return Math.abs(c.x - toy.x) > 900;
  },
  end() { const c = BT.creature; releaseRope(c); releaseRide(c, false); }
};
BT.addActivity(icat);
BT.addActivity(oyna);

// ---------------------------------------------------------------- saving / loading
const r4 = v => Math.round(v * 1e4) / 1e4;
function ser(q) {
  const parts = q.parts.map(p => {
    const o = {};
    for (const k in p) { if (k[0] === '_') continue; const v = p[k]; o[k] = Array.isArray(v) ? v.map(r4) : typeof v === 'number' ? r4(v) : v; }
    return o;
  });
  const o = { id: q.id, x: Math.round(q.x), hue: Math.round(q.hue), love: r4(q.love || 0), gen: q.gen || 0, dir: q.dir || 1, post: q.post.map(r4), end: q.end.map(r4), parts };
  if (q.dream) o.dream = 1;
  return o;
}
const okPt = v => Array.isArray(v) && v.length === 2 && v.every(Number.isFinite);
function okPart(p) {
  if (!p || !Number.isInteger(p.t) || p.t < 0 || p.t >= PARTS.length) return false;
  const n = k => Number.isFinite(p[k]);
  switch (p.t) {
    case 0: case 1: case 2: return okPt(p.a) && okPt(p.b);
    case 3: return okPt(p.c) && n('r') && n('w');
    case 4: return okPt(p.c) && n('len');
    case 5: return okPt(p.c) && n('len') && n('th0');
    case 6: return okPt(p.c) && n('w') && n('h');
    case 7: return okPt(p.c) && n('r');
    case 8: return okPt(p.c) && n('R');
    case 9: return okPt(p.c) && n('r');
    case 10: return okPt(p.a) && okPt(p.b) && n('ang');
    case 11: return okPt(p.a) && okPt(p.b) && n('s');
    case 12: return okPt(p.c) && n('len') && n('r') && n('amp');
  }
  return false;
}
function loadToy(q, x) {
  if (!q || !Array.isArray(q.parts) || !okPt(q.post)) return null;
  const parts = q.parts.filter(okPart).map(p => { const b = sanitize(bare(p)); if (Number.isFinite(p.love) && p.love > 0) b.love = p.love; return b; });
  if (!parts.length) return null;
  const toy = { id: Number.isFinite(q.id) ? q.id : S.nextId, x: Number.isFinite(x) ? x : 0, hue: Number.isFinite(q.hue) ? q.hue : 200, love: Number.isFinite(q.love) ? q.love : 0,
    gen: q.gen || 0, dir: q.dir === -1 ? -1 : 1, build: 1, post: q.post.slice(), end: okPt(q.end) ? q.end.slice() : q.post.slice(), parts };
  if (q.dream) toy.dream = 1;
  refresh(toy);
  return toy;
}
function seedToys() {
  return [
    { id: 1, x: -110, hue: 195, love: 1.5, gen: 0, dir: 1, post: [-0.2, -0.52], end: [0.27, -0.06],
      parts: [{ t: 0, a: [-0.2, -0.52], b: [0.02, -0.3] }, { t: 0, a: [0.02, -0.3], b: [0.16, -0.25] }, { t: 1, a: [0.2, -0.07], b: [0.34, -0.07] }] },
    { id: 2, x: 175, hue: 320, love: 1, gen: 0, dir: -1, post: [0.12, -0.6], end: [-0.25, -0.15],
      parts: [{ t: 3, c: [0.05, -0.47], r: 0.07, w: -5 }, { t: 4, c: [-0.12, -0.55], len: 0.24 }, { t: 7, c: [-0.26, -0.18], r: 0.032 }] }
  ].map(q => loadToy(q, q.x));
}
// ref_v4 toys (fx = fraction of the screen width) are spread around x≈0, kept in their order, never overlapping
function migrate(old) {
  const arr = (old?.toys || []).filter(q => q && !q.dying && Array.isArray(q.parts)).sort((a, b) => (b.love || 0) - (a.love || 0)).slice(0, CAP);
  arr.sort((a, b) => (a.fx || 0) - (b.fx || 0));
  const out = []; let right = -Infinity;
  for (const q of arr) {
    const t = loadToy(q, ((q.fx ?? 0.5) - 0.5) * 900); if (!t) continue;
    const want = t.x + t._bb[0] * U - 30; if (want < right) t.x += right - want;
    right = t.x + t._bb[1] * U + 30; refresh(t); out.push(t);
  }
  if (out.length) { const mid = (out[0].x + out[out.length - 1].x) / 2; for (const t of out) { t.x = Math.round(t.x - mid); refresh(t); } }
  out.forEach((t, i) => { t.id = i + 1; });
  return out;
}

// ---------------------------------------------------------------- drawing
function stroke(ctx, P2, hue, alpha, warm, glow) {
  ctx.strokeStyle = warm ? `rgba(255,179,71,${0.28 * alpha})` : hsl(hue, 90, 60, (0.16 + 0.35 * glow) * alpha);
  ctx.lineWidth = 8 + 10 * glow; ctx.stroke(P2);
  ctx.strokeStyle = warm ? `rgba(255,205,130,${0.95 * alpha})` : hsl(hue, 90, 68 + 20 * glow, 0.9 * alpha);
  ctx.lineWidth = 2.4; ctx.stroke(P2);
}
function partPath(toy, p, g, grow) {
  const P2 = new Path2D(), T = world.t, TAU = Math.PI * 2;
  const L = (x1, y1, x2, y2) => { P2.moveTo(x1, y1); P2.lineTo(x2, y2); };
  const seg = (a, b) => L(a[0], a[1], lerp(a[0], b[0], grow), lerp(a[1], b[1], grow));
  const ring = (x, y, r, a0 = 0, a1 = TAU) => { P2.moveTo(x + Math.cos(a0) * r, y + Math.sin(a0) * r); P2.arc(x, y, r, a0, a0 + (a1 - a0) * grow); };
  const full = grow >= 1;
  switch (p.t) {
    case 0: seg(g.a, g.b); break;
    case 1: { seg(g.a, g.b); if (!full) break; const f = (p._flex || 0) * 6;
      for (const e of [0.25, 0.75]) { const x = lerp(g.a[0], g.b[0], e), y = lerp(g.a[1], g.b[1], e) + f; P2.moveTo(x, y); for (let j = 1; j <= 4; j++) P2.lineTo(x + (j % 2 ? 4 : -4), y + j * 4); }
      break; }
    case 2: seg(g.a, g.b); if (full) for (let y = Math.min(g.a[1], g.b[1]) + 6; y < Math.max(g.a[1], g.b[1]); y += 9) L(g.a[0], y, g.a[0] + 5, y - 5); break;
    case 3: ring(g.c[0], g.c[1], g.r); if (full) for (let i = 0; i < 4; i++) { const an = (p._rot || 0) + i * Math.PI / 2; L(g.c[0], g.c[1], g.c[0] + Math.cos(an) * g.r, g.c[1] + Math.sin(an) * g.r); } break;
    case 4: { L(g.c[0] - 6, g.c[1], g.c[0] + 6, g.c[1]); const rd = p._rider, e = rd ? [rd.x, rd.y] : g.end;
      seg(g.c, e); if (!rd && full) { P2.moveTo(e[0] + 4, e[1]); P2.arc(e[0], e[1], 4, 0, TAU); } break; }
    case 5: seg(g.a, g.b); L(g.c[0] - 7, g.c[1] + 12, g.c[0], g.c[1]); L(g.c[0], g.c[1], g.c[0] + 7, g.c[1] + 12); break;
    case 6: { P2.rect(g.x0, g.y1 - (g.y1 - g.y0) * grow, g.x1 - g.x0, (g.y1 - g.y0) * grow);
      if (full) for (let i = 0; i < 3; i++) { const yy = g.y1 - ((T * 60 + i * (g.y1 - g.y0) / 3) % (g.y1 - g.y0)), xx = lerp(g.x0, g.x1, (i + 0.5) / 3); L(xx, yy, xx, yy - 6); }
      break; }
    case 7: { const r = g.r, x = g.c[0], y = g.c[1]; P2.moveTo(x - r, y + r * 0.6); P2.quadraticCurveTo(x - r, y - r * 1.1, x, y - r * 1.1); P2.quadraticCurveTo(x + r, y - r * 1.1, x + r, y + r * 0.6); P2.closePath();
      P2.moveTo(x + 2.5, y + r * 0.85); P2.arc(x, y + r * 0.85, 2.5, 0, TAU); break; }
    case 8: { // horseshoe magnet, opening toward the body it pulls
      const x = g.c[0], y = g.c[1], m = 13, rd = BT.creature, ang = Math.abs(rd.x - x) < g.R * 1.5 && Math.abs(rd.y - y) < g.R * 1.5 ? Math.atan2(rd.y - y, rd.x - x) : Math.PI / 2;
      p._ang = lerp(p._ang ?? ang, ang, 0.08); const a = p._ang, ca = Math.cos(a), sa = Math.sin(a), nx = -sa, ny = ca;
      P2.moveTo(x + nx * m, y + ny * m); P2.arc(x, y, m, a + Math.PI / 2, a + Math.PI / 2 + Math.PI * grow);
      if (full) { for (const s of [1, -1]) { const bx = x + nx * m * s, by = y + ny * m * s; L(bx, by, bx + ca * 12, by + sa * 12); L(bx + ca * 9 - nx * 3 * s, by + sa * 9 - ny * 3 * s, bx + ca * 9 + nx * 3 * s, by + sa * 9 + ny * 3 * s); } }
      break; }
    case 9: { // balloon on a string
      const x = g.c[0], y = g.c[1], r = g.r, rd = p._rider;
      if (r > 1) { P2.moveTo(x, y + r * 1.15); P2.ellipse(x, y, r * 0.86, r * 1.15, 0, Math.PI / 2, Math.PI / 2 + TAU * grow); L(x - 3, y + r * 1.15 + 4, x + 3, y + r * 1.15 + 4); }
      const sx = rd ? rd.x : g.a[0], sy = rd ? rd.y - (rd.r || 10) : g.a[1];
      if (full && (r > 1 || !rd)) { P2.moveTo(x, y + r * 1.15 + 4); const my = (y + sy) / 2; P2.bezierCurveTo(x + 8 * Math.sin(T * 2), my, sx - 8 * Math.sin(T * 2 + 1), my, sx, sy); }
      break; }
    case 10: { // teleporter pair: in (a), out (b) with its throw direction
      const r = g.r, sp = T * 3;
      P2.moveTo(g.a[0] + r, g.a[1]); P2.ellipse(g.a[0], g.a[1], r, r * 0.7, 0, 0, TAU * grow);
      if (full) { P2.moveTo(g.b[0] + r * 0.8, g.b[1]); P2.ellipse(g.b[0], g.b[1], r * 0.8, r * 0.8, 0, 0, TAU);
        for (let i = 0; i < 3; i++) { const an = sp + i * TAU / 3; P2.moveTo(g.a[0] + Math.cos(an) * r * 0.45, g.a[1] + Math.sin(an) * r * 0.32); P2.ellipse(g.a[0], g.a[1], r * 0.45, r * 0.32, 0, an, an + 1); }
        // exit mouth: ripples flowing out along its throw direction
        const fl = (T * 1.5) % 1;
        for (const k of [0.35 + fl * 0.5, 0.85 + fl * 0.5]) { const rr = r * (0.8 + k), a0 = p.ang - 0.55, a1 = p.ang + 0.55; P2.moveTo(g.b[0] + Math.cos(a0) * rr, g.b[1] + Math.sin(a0) * rr); P2.arc(g.b[0], g.b[1], rr, a0, a1); } }
      break; }
    case 11: { // conveyor belt: band, two rollers, moving dashes
      const dx = g.b[0] - g.a[0], dy = g.b[1] - g.a[1], Ln = Math.hypot(dx, dy) || 1, tx = dx / Ln, ty = dy / Ln, nx = ty, ny = -tx, w = 6;
      const e = [lerp(g.a[0], g.b[0], grow), lerp(g.a[1], g.b[1], grow)];
      L(g.a[0] + nx * w, g.a[1] + ny * w, e[0] + nx * w, e[1] + ny * w); L(g.a[0] - nx * w, g.a[1] - ny * w, e[0] - nx * w, e[1] - ny * w);
      if (full) { const rot = T * p.s / w;
        for (const q of [g.a, g.b]) { P2.moveTo(q[0] + w, q[1]); P2.arc(q[0], q[1], w, 0, TAU); L(q[0], q[1], q[0] + Math.cos(rot) * w, q[1] + Math.sin(rot) * w); }
        const step = 16, off = ((T * p.s) % step + step) % step;
        for (let d = off; d < Ln; d += step) { const x = g.a[0] + tx * d + nx * w, y = g.a[1] + ty * d + ny * w; L(x, y, x + tx * 4 * Math.sign(p.s || 1), y + ty * 4 * Math.sign(p.s || 1)); } }
      break; }
    case 12: { // pendulum ball
      L(g.c[0] - 8, g.c[1], g.c[0] + 8, g.c[1]);
      const bx = lerp(g.c[0], g.b[0], grow), by = lerp(g.c[1], g.b[1], grow); L(g.c[0], g.c[1], bx, by);
      if (full) { P2.moveTo(g.b[0] + g.r, g.b[1]); P2.arc(g.b[0], g.b[1], g.r, 0, TAU); P2.moveTo(g.b[0] + g.r * 0.45, g.b[1]); P2.arc(g.b[0], g.b[1], g.r * 0.45, 0, TAU); }
      break; }
  }
  return P2;
}
// soft extras drawn once, not in two passes: magnet field rings, teleporter link, balloon fill
function partAura(ctx, toy, p, g, a) {
  if (p.t === 8) {
    const pol = g.pol, k = (world.t * 0.7 + (p.ph || 0)) % 1;
    for (let i = 0; i < 2; i++) {
      const f = (k + i * 0.5) % 1, rr = g.R * (pol > 0 ? 1 - f : f) + 4;
      ctx.strokeStyle = hsl(toy.hue + (pol > 0 ? 0 : 40), 90, 65, a * (0.06 + 0.18 * (p._near || 0)) * Math.sin(f * Math.PI));
      ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(g.c[0], g.c[1], rr, 0, Math.PI * 2); ctx.stroke();
    }
  } else if (p.t === 10) {
    const mx = (g.a[0] + g.b[0]) / 2 + (g.b[1] - g.a[1]) * 0.25, my = (g.a[1] + g.b[1]) / 2 - Math.abs(g.b[0] - g.a[0]) * 0.25;
    ctx.setLineDash([2, 9]); ctx.lineDashOffset = -world.t * 30;
    ctx.strokeStyle = hsl(toy.hue + 30, 90, 70, a * (0.18 + 0.6 * (p._flash || 0))); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(g.a[0], g.a[1]); ctx.quadraticCurveTo(mx, my, g.b[0], g.b[1]); ctx.stroke(); ctx.setLineDash([]);
    const gr = ctx.createRadialGradient(g.a[0], g.a[1], 0, g.a[0], g.a[1], g.r * 1.6);
    gr.addColorStop(0, hsl(toy.hue, 90, 65, a * (0.2 + 0.5 * (p._flash || 0)))); gr.addColorStop(1, hsl(toy.hue, 90, 50, 0));
    ctx.fillStyle = gr; ctx.fillRect(g.a[0] - g.r * 1.6, g.a[1] - g.r * 1.6, g.r * 3.2, g.r * 3.2);
  } else if (p.t === 9 && g.r > 1) {
    ctx.fillStyle = hsl(toy.hue, 90, 60, a * 0.1); ctx.beginPath(); ctx.ellipse(g.c[0], g.c[1], g.r * 0.86, g.r * 1.15, 0, 0, Math.PI * 2); ctx.fill();
  }
}
function drawToy(ctx, toy) {
  const n = toy.parts.length, shown = toy.build * n, a = toy.dying ? Math.max(0, toy.dying) : 1, base = toy._base;
  const px = toy.x + toy.post[0] * U;
  const foot = Math.max(base, ground(px));
  const post = new Path2D(); post.moveTo(px, foot); post.lineTo(px, base + toy.post[1] * U); post.moveTo(px - 8, foot); post.lineTo(px + 8, foot);
  stroke(ctx, post, toy.hue, a * 0.55 * Math.min(1, toy.build * 3 + 0.05), learn.warm(toy), 0);
  // marks for each generation of its family
  const gn = Math.min(toy.gen || 0, 8);
  if (gn) { ctx.fillStyle = hsl(toy.hue, 90, 70, 0.7 * a); for (let i = 0; i < gn; i++) { ctx.beginPath(); ctx.arc(px + (i - (gn - 1) / 2) * 7, foot + 9, 1.8, 0, Math.PI * 2); ctx.fill(); } }
  for (let i = 0; i < n; i++) {
    if (i >= shown) break;
    const p = toy.parts[i], grow = Math.min(1, shown - i), g = geo(toy, p);
    partAura(ctx, toy, p, g, a * grow);
    stroke(ctx, partPath(toy, p, g, grow), toy.hue, a * Math.min(1, 0.3 + grow), learn.warm(p), Math.max(p._glow || 0, p._flash || 0));
  }
}

// ---------------------------------------------------------------- module
BT.register({
  name: 'toys', order: 40, layers: ['toys'],
  init(data, opts) {
    S.toys = []; S.nextId = 1; S.unlocked = 0; S.novel = []; S.fx = [];
    if (data && Array.isArray(data.toys)) {
      for (const q of data.toys) { const t = loadToy(q, q.x); if (t) S.toys.push(t); }
      S.unlocked = clamp(data.unlocked | 0, 0, PARTS.length - BASE_N);
      S.novel = Array.isArray(data.novel) ? data.novel.filter(n => PARTS.includes(n)) : [];
    } else if (!opts?.fresh) {
      const m = migrate(opts?.old?.parca);
      S.toys = m.length ? m : seedToys().filter(Boolean);
    }
    S.nextId = Math.max(data?.nextId | 0, ...S.toys.map(q => q.id + 1), 1);
    // toys live in the park district; a new or older world moves its toys there once
    if (BT.land && (!data || BT.land.moved)) for (const q of S.toys) { q.x += BT.land.center('park') - BT.land.center('koy'); refresh(q); }
    BT.land?.provide?.('toys', () => live().filter(q => q._bb).map(q => span(q.x, q._bb)));
  },
  update(dt) {
    const T = world.t;
    let gone = false;
    for (const toy of S.toys) {
      toy._base = baseOf(toy); toy.y = toy._base + toy.post[1] * U * 0.5;
      if (toy.build < 1) {
        toy.build = Math.min(1, toy.build + dt / (0.45 * toy.parts.length + 0.4));
        if (toy.build >= 1) { refresh(toy); BT.bus.emit('built', { kind: 'toy', id: toy.id, x: toy.x, y: toy._base, hue: toy.hue }); burst(toy.x, toy._base + toy.post[1] * U, toy.hue, 12, 100); }
      }
      if (toy.dying) { toy.dying -= dt / 0.9; if (toy.dying <= 0) gone = true; }
      const kd = Math.max(0, 1 - dt * 3);
      toy._warm = (toy._warm || 0) * kd;
      for (const q of toy.parts) {
        q._flex = (q._flex || 0) * Math.max(0, 1 - dt * 6);
        q._glow = (q._glow || 0) * kd; q._warm = (q._warm || 0) * kd; q._flash = (q._flash || 0) * Math.max(0, 1 - dt * 2.5);
        if (q._near) q._near = Math.max(0, q._near - dt * 2);
        if (q._rider && q._rider._rope?.p !== q && q._rider._ride?.p !== q) q._rider = null;
        if (q.t === 3) q._rot = (q._rot || 0) + q.w * dt;
        else if (q.t === 5) { const th = q._th ?? q.th0; q._om = (q._om || 0) + (-(th - q.th0) * 6 - (q._om || 0) * 1.2) * dt; let nt = th + q._om * dt; if (Math.abs(nt) > 0.75) { nt = Math.sign(nt) * 0.75; q._om = 0; } q._th = nt; }
        else if (q.t === 4 && !q._rider) { const L = q.len * U; q._pom = ((q._pom || 0) - (grav() / L) * Math.sin(q._phi || 0) * dt) * (1 - 0.8 * dt); q._phi = (q._phi || 0) + q._pom * dt; }
        else if (q.t === 9 && q._pop > 0) q._pop = Math.max(0, q._pop - dt / 2.5);
      }
    }
    if (gone) S.toys = S.toys.filter(q => !(q.dying != null && q.dying <= 0));
    if (S.fx.length) {
      for (const s of S.fx) { s.x += s.vx * dt; s.y += s.vy * dt; s.vx *= 0.96; s.vy = s.vy * 0.96 + 30 * dt; s.life -= dt * 1.1; }
      S.fx = S.fx.filter(s => s.life > 0);
    }
  },
  draw(ctx) {
    const v = BT.view;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.globalCompositeOperation = 'lighter';
    for (const toy of S.toys) {
      if (!toy._bb || !v.visible(toy.x + toy._bb[0] * U, toy.x + toy._bb[1] * U, toy._bb[2] + 20)) continue;
      drawToy(ctx, toy);
    }
    const l = v.left() - 20, r = v.right() + 20;
    for (const s of S.fx) { if (s.x < l || s.x > r) continue; ctx.fillStyle = hsl(s.hue, 90, 70, s.life); ctx.fillRect(s.x - 1.5, s.y - 1.5, 3, 3); }
  },
  save() { return { v: 1, nextId: S.nextId, unlocked: S.unlocked, novel: S.novel.slice(), toys: S.toys.filter(q => !q.dying).map(ser) }; }
});

// opening mid-play: on a new world it is already tumbling down its first toy
BT.bus.on('boot', d => {
  if (!d?.seeded || BT.creature.activity) return;
  const first = S.toys.find(ready); if (!first) return;
  const [px, py] = perch(first); BT.creature.x = px; BT.creature.y = py;
  pendingPlay = first; BT.runActivity(oyna);
});

BT.toys = {
  PARTS,
  list: () => S.toys.filter(q => !q.dying),
  nearest(x, onlyReady = true) { let best = null, bd = Infinity; for (const q of S.toys) { if (q.dying || (onlyReady && q.build < 1)) continue; const d = Math.abs(q.x - x); if (d < bd) { bd = d; best = q; } } return best; },
  collideBody,
  unlocked: () => PARTS.slice(0, unlockedN()),
  perch,
  play(toy) { if (!ready(toy)) return false; pendingPlay = toy; if (BT.creature.activity) BT.stopActivity(); return BT.runActivity(oyna); },
  // make a toy seen in a dream real: a, b are live toys (b may be null); returns the new toy
  dream(a, b, hue) {
    if (!a || !a.parts) return null;
    const plan = planToy(BT.creature); plan.design = joinDesign(a, b && b.parts ? b : null); plan.fromScratch = false;
    plan.design.hue = Number.isFinite(hue) ? hue : a.hue;
    const toy = placeToy(plan); toy.dream = 1; return toy;
  },
  ready
};
})();
