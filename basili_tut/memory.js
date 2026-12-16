/* Basılı Tut — memory.js: the world's memory.
   Marks (small buried light stones) where things happened, ghosts of what was taken down,
   faint trails of walks taken together, and a "remembering" activity: the creature goes back to a
   loved stone, touches it, and a small light picture of what happened there unfolds in the sky. */
(function () {
'use strict';
const BT = window.BT; if (!BT) return;
const { clamp, lerp } = BT.util, learn = BT.learn, world = BT.world;
const TAU = Math.PI * 2;
const MAX_MARKS = 28, MAX_GHOSTS = 8, MAX_PATHS = 3, PATH_PTS = 36, GHOST_LIFE = 240, KS_LEN = 5;

let marks = [], ghosts = [], paths = [], hist = '', nextId = 1;
let walk = null, walkT = 0, refT = 0, vision = null, lastVisit = -999;
const refs = new Map();   // 'build:id' / 'toy:id' -> live object, so a ghost can be drawn after removal

const ground = x => { const h = BT.terrain?.heightAt?.(x); return Number.isFinite(h) ? h : 0; };
const C = () => BT.creature;
const hueNow = () => { const h = BT.creatureLook?.hue?.(); return Number.isFinite(h) ? h : 190; };
const fin = v => Number.isFinite(v);
const night = () => !!BT.sky?.isNight?.();

// ---------------------------------------------------------------- marks
// kind codes: k discover, y birth, e building, o toy, x taken down, s kin star, g game, w walk, r reward, u unlock
function remember(kind, x, hue, w = 1, R = 90) {
  if (!fin(x)) return null;
  hue = fin(hue) ? hue : hueNow();
  hist = (hist + kind).slice(-32);
  let m = null, bd = R;
  for (const q of marks) { const d = Math.abs(q.x - x); if (d < bd) { bd = d; m = q; } }
  if (m) {
    const k = w / (m.n + w);
    m.x = lerp(m.x, x, k * 0.5); m.h = lerpHue(m.h, hue, k); m.n += w; m.l = world.age;
    if (m.ks.slice(-1) !== kind || kind !== 'r') m.ks = (m.ks + kind).slice(-KS_LEN);
    m._flash = 1;
    return m;
  }
  m = { id: nextId++, x, h: hue, n: w, a: world.age, l: world.age, love: 0, ks: kind, _flash: 1, _lit: 0, _warm: 0, _seen: -999 };
  marks.push(m);
  while (marks.length > MAX_MARKS) mergeClosest();
  return m;
}
function lerpHue(a, b, k) { let d = ((b - a + 540) % 360) - 180; return (a + d * k + 360) % 360; }
// the old fade together: the two closest stones become one, a little dimmer
function mergeClosest() {
  marks.sort((a, b) => a.x - b.x);
  let bi = 0, bd = Infinity;
  for (let i = 0; i < marks.length - 1; i++) {
    const d = (marks[i + 1].x - marks[i].x) * (1 + 0.3 * Math.min(marks[i].n, marks[i + 1].n) / 4);
    if (d < bd) { bd = d; bi = i; }
  }
  const a = marks[bi], b = marks[bi + 1], w = a.n + b.n || 1;
  const older = a.a <= b.a ? a : b, newer = older === a ? b : a;
  a.x = (a.x * a.n + b.x * b.n) / w; a.h = lerpHue(a.h, b.h, b.n / w); a.n = w * 0.85;
  a.ks = (older.ks + newer.ks).slice(-KS_LEN); a.a = Math.min(a.a, b.a); a.l = Math.max(a.l, b.l); a.love = (a.love + b.love) * 0.9;
  a.id = Math.min(a.id, b.id);
  marks.splice(bi + 1, 1);
}
function nearest(x, r = 140) {
  let m = null, bd = r;
  for (const q of marks) { const d = Math.abs(q.x - x); if (d < bd) { bd = d; m = q; } }
  return m;
}

// ---------------------------------------------------------------- ghosts
function circlePts(cx, cy, r, n = 8, a0 = 0, a1 = TAU, rx, ry) {
  const out = []; rx = rx ?? r; ry = ry ?? r;
  for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; out.push(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry); }
  return out;
}
function buildLines(s) {
  const P = s._pieces; if (!Array.isArray(P) || !P.length) return null;
  const n = Math.min(P.length, Math.ceil(s.prog ?? P.length)), step = Math.max(1, Math.ceil(n / 36));
  const ox = s.x, oy = (s._ay ?? s.y ?? 0) + (s._bob || 0), L = [];
  for (let i = 0; i < n; i += step) {
    const p = P[i], a = p && p.a; if (!a) continue;
    let pts = null;
    switch (p.t) {
      case 0: pts = [a[0], a[1], a[2], a[3]]; break;
      case 1: pts = [a[0], a[1], 0.25 * a[0] + 0.5 * a[2] + 0.25 * a[4], 0.25 * a[1] + 0.5 * a[3] + 0.25 * a[5], a[4], a[5]]; break;
      case 2: pts = circlePts(a[0], a[1], 0, 6, a[4] || 0, fin(a[5]) ? a[5] : TAU, a[2], a[3]); break;
      case 3: case 5: pts = circlePts(a[0], a[1], Math.min(a[2], 60), 8); break;
      case 4: pts = [a[0], a[1], a[0] + a[2], a[1], a[0] + a[2], a[1] + a[3], a[0], a[1] + a[3], a[0], a[1]]; break;
    }
    if (!pts) continue;
    for (let j = 0; j < pts.length; j += 2) { pts[j] = Math.round(pts[j] + ox); pts[j + 1] = Math.round(pts[j + 1] + oy); }
    if (pts.every(fin)) L.push(pts);
  }
  return L.length ? L : null;
}
function toyLines(q) {
  if (!Array.isArray(q.post) || !Array.isArray(q.parts)) return null;
  const U = 400, base = fin(q._base) ? q._base : ground(q.x), X = r => q.x + r * U, Y = r => base + r * U, L = [];
  const px = X(q.post[0]); L.push([px, base, px, Y(q.post[1])]);
  for (const p of q.parts.slice(0, 14)) {
    let pts = null;
    if (Array.isArray(p.a) && Array.isArray(p.b)) pts = [X(p.a[0]), Y(p.a[1]), X(p.b[0]), Y(p.b[1])];
    else if (Array.isArray(p.c)) {
      const cx = X(p.c[0]), cy = Y(p.c[1]), r = p.r || p.R;
      if (r) pts = circlePts(cx, cy, Math.min(r * U, 50), 8);
      else if (p.len) pts = [cx, cy, cx, cy + p.len * U];
      else if (p.w) pts = [X(p.c[0] - p.w), cy, X(p.c[0] + p.w), cy, X(p.c[0] + p.w), Y(p.c[1] + (p.h || 0)), X(p.c[0] - p.w), Y(p.c[1] + (p.h || 0)), X(p.c[0] - p.w), cy];
    }
    if (pts && pts.every(fin)) L.push(pts.map(Math.round));
  }
  return L;
}
function addGhost(obj, kind) {
  let L = null; try { L = kind === 'build' ? buildLines(obj) : toyLines(obj); } catch (_) { L = null; }
  if (!L || !L.length) return;
  let x0 = Infinity, x1 = -Infinity;
  for (const pts of L) for (let j = 0; j < pts.length; j += 2) { x0 = Math.min(x0, pts[j]); x1 = Math.max(x1, pts[j]); }
  ghosts.push({ L, x0, x1, h: fin(obj.hue) ? obj.hue : hueNow(), t0: world.t });
  if (ghosts.length > MAX_GHOSTS) ghosts.shift();
}
function refreshRefs() {
  refs.clear();
  try { for (const s of BT.build?.list?.() || []) refs.set('build:' + s.id, s); } catch (_) {}
  try { for (const q of BT.toys?.list?.() || []) refs.set('toy:' + q.id, q); } catch (_) {}
}

// ---------------------------------------------------------------- walks
function sampleWalk(dt) {
  walkT -= dt; if (walkT > 0) return;
  walkT = 0.3;
  let cur = null; try { cur = BT.play?.current?.(); } catch (_) {}
  const c = C(), on = cur && cur.goal === 'gezi' && cur.far !== undefined && c && fin(c.x) && fin(c.y);
  if (on) {
    if (!walk) walk = { h: hueNow(), pts: [] };
    const p = walk.pts, n = p.length;
    if (!n || Math.hypot(c.x - p[n - 2], c.y - p[n - 1]) > 30) { p.push(c.x, c.y); if (p.length > 600) thin(p); }
  } else if (walk) {
    if (walk.pts.length >= 12) commitWalk(walk);
    walk = null;
  }
}
function thin(p) { const q = []; for (let i = 0; i < p.length; i += 4) q.push(p[i], p[i + 1]); p.length = 0; p.push(...q); }
function commitWalk(w) {
  const src = w.pts, n = src.length / 2, k = Math.min(PATH_PTS, n), pts = [];
  for (let i = 0; i < k; i++) {
    const j = Math.round(i * (n - 1) / Math.max(1, k - 1)), x = src[j * 2], y = src[j * 2 + 1];
    pts.push(Math.round(x), Math.round(Math.min(-4, y - ground(x))));   // y kept relative to the ground
  }
  addPath({ h: w.h, pts });
}
function addPath(p) {
  let x0 = Infinity, x1 = -Infinity;
  for (let j = 0; j < p.pts.length; j += 2) { x0 = Math.min(x0, p.pts[j]); x1 = Math.max(x1, p.pts[j]); }
  p.x0 = x0; p.x1 = x1; paths.push(p);
  while (paths.length > MAX_PATHS) paths.shift();
}

// ---------------------------------------------------------------- bus
function on(name, fn) { BT.bus.on(name, d => { try { fn(d || {}); } catch (e) { console.error('[memory ' + name + ']', e); } }); }
on('discover', d => remember('k', d.x, BT.terrain?.biomeAt?.(d.x)?.hue, 1.5));
on('birth', d => remember('y', d.x, d.hue, 2.5));
on('kinStar', d => remember('s', d.x, d.hue, 2));
on('unlock', () => { const c = C(); if (c) remember('u', c.x, hueNow(), 0.7); });
on('built', d => {
  if (d.kind === 'build') { remember('e', d.x, d.hue, 1.5); const s = BT.build?.list?.()?.find?.(q => q.id === d.id); if (s) refs.set('build:' + d.id, s); }
  else if (d.kind === 'toy') { remember('o', d.x, d.hue, 1); const q = BT.toys?.list?.()?.find?.(t => t.id === d.id); if (q) refs.set('toy:' + d.id, q); }
});
on('removed', d => {
  if (d.kind !== 'build' && d.kind !== 'toy') return;
  const key = d.kind + ':' + d.id, obj = refs.get(key);
  if (!obj) return;
  refs.delete(key);
  addGhost(obj, d.kind);
  remember('x', obj.x, obj.hue, 0.6);
});
on('reward', d => {
  if (String(d.key || '').startsWith('mem:')) return;
  const c = C(); if (c) remember('r', c.x, hueNow(), 0.5, 130);
});
on('game', d => {
  if (d.phase !== 'end') return;
  const c = C(); if (!c) return;
  if (d.result === 'gezi') remember('w', c.x, hueNow(), 1 + Math.min(2, (d.far || 0) / 800));
  else if (d.result !== 'gitti') remember('g', c.x, hueNow(), d.result === 'win' ? 1.5 : 0.8);
});

// ---------------------------------------------------------------- the remembering activity
function pick(c) {
  let best = null, bw = 0;
  for (const m of marks) {
    if (world.t - m._seen < 90 || m.n < 1.2) continue;
    const w = (0.4 + Math.log(1 + m.n) + Math.min(3, m.love) * 0.6) * Math.exp(-Math.abs(m.x - c.x) / 1400) * (0.5 + Math.random());
    if (w > bw) { bw = w; best = m; }
  }
  return best;
}
const anma = {
  id: 'ani.donus', prior: 0, tags: ['dinlenme', 'keşif'], maxTime: 26,
  score(c) {
    if (c.mode === 'sleep' || !marks.length || world.t - lastVisit < 45 || BT.input?.owner) return 0;
    let ok = 0; for (const m of marks) if (m.n >= 1.2 && world.t - m._seen >= 90) { ok = Math.max(ok, m.n); }
    return ok ? 0.16 + 0.12 * Math.min(1, ok / 6) : 0;
  },
  start(c) {
    const m = pick(c); if (!m) return null;
    lastVisit = world.t; m._seen = world.t; c.mode = 'fly';
    return { m, phase: 'go', t: 0 };
  },
  update(s, dt) {
    const c = C(), m = s.m; if (!marks.includes(m)) return true;
    const gy = ground(m.x); s.t += dt;
    if (s.phase === 'go') {
      if (c.flyTo(m.x, gy - 70, dt, 0.8) || s.t > 14) { s.phase = 'touch'; s.t = 0; BT.creatureLook?.express?.('curious', 0.7); }
    } else if (s.phase === 'touch') {
      c.flyTo(m.x, gy - c.r - 3, dt, 0.25);
      if (s.t > 0.9) {
        s.phase = 'look'; s.t = 0; m._flash = 1; m._ring = 1; m.l = world.age;
        vision = { m, t: 0, out: 0 };
        BT.audio?.play?.('bell', m.h, 0.35, m.x, { soft: true });
      }
    } else {
      // hover over the stone while the picture unfolds above
      const tx = m.x + Math.sin(s.t * 0.9) * 18, ty = gy - 64 + Math.sin(s.t * 1.7) * 6;
      c.flyTo(tx, ty, dt, 0.12);
      c.heading += (-Math.PI / 2 - c.heading) * Math.min(1, dt * 0.8);
      m._lit = 1;
      learn.event('mem:' + m.id, { 'act:ani.donus': 0.3 }, m);
      if (learn.warm(m) && Math.random() < dt * 2) BT.creatureLook?.express?.('joy', 0.6);
      if (s.t > 4 + 1.1 * Math.min(KS_LEN, m.ks.length)) return true;
    }
    return false;
  },
  end(s) { if (vision && vision.m === s?.m) vision.out = 1; }
};
BT.addActivity(anma);

// ---------------------------------------------------------------- drawing
const hsl = (h, s, l, a) => `hsla(${((h % 360) + 360) % 360},${s}%,${l}%,${a})`;
const AMBER = 34;
function nearK(x, y, R) { const c = C(); if (!c) return 0; const d = Math.hypot(c.x - x, (c.y - y) * 0.6); return clamp(1 - d / R, 0, 1); }

function drawPaths(ctx) {
  const v = BT.view;
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const p of paths) {
    if (!v.visible(p.x0, p.x1, 40)) continue;
    const P = p.pts, n = P.length / 2, ys = new Array(n);
    for (let i = 0; i < n; i++) ys[i] = ground(P[i * 2]) + P[i * 2 + 1];
    ctx.strokeStyle = hsl(p.h, 70, 65, 0.045); ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < n; i++) i ? ctx.lineTo(P[i * 2], ys[i]) : ctx.moveTo(P[i * 2], ys[i]);
    ctx.stroke();
    ctx.fillStyle = hsl(p.h, 80, 70, 0.1); ctx.beginPath();
    const close = [];
    for (let i = 0; i < n; i++) {
      const x = P[i * 2], y = ys[i], k = nearK(x, y, 240);
      if (k > 0.02) close.push(i, k); else { ctx.moveTo(x + 1.3, y); ctx.arc(x, y, 1.3, 0, TAU); }
    }
    ctx.fill();
    for (let j = 0; j < close.length; j += 2) {
      const i = close[j], k = close[j + 1], x = P[i * 2], y = ys[i];
      ctx.fillStyle = hsl(p.h, 85, 72, 0.1 + 0.55 * k); ctx.beginPath(); ctx.arc(x, y, 1.3 + 1.4 * k, 0, TAU); ctx.fill();
    }
  }
}
function drawMarks(ctx) {
  const v = BT.view, t = world.t, mp = v.map?.() || 0, z = v.zoom || 1;
  // zoomed out to the map: every stone becomes a small bright dot, so you can see where memories are
  if (mp > 0.5) {
    const k = clamp((mp - 0.5) * 2.5, 0, 1), px = 1 / z;
    for (const m of marks) {
      if (!v.visible(m.x, m.x, 12 * px)) continue;
      const warm = learn.warm(m), h = warm ? AMBER : m.h, gy = ground(m.x) - 5 * px;
      const b = clamp(0.55 + 0.3 * Math.log(1 + m.n) / Math.log(14) + Math.min(0.3, m.love * 0.08), 0, 1);
      const pulse = 0.8 + 0.2 * Math.sin(t * 1.6 + m.id * 1.7);
      ctx.fillStyle = hsl(h, 90, 70, 0.22 * k * b); ctx.beginPath(); ctx.arc(m.x, gy, 5.5 * px, 0, TAU); ctx.fill();
      ctx.fillStyle = hsl(h, 80, 90, 0.95 * k * b * pulse); ctx.beginPath(); ctx.arc(m.x, gy, 1.8 * px, 0, TAU); ctx.fill();
    }
    if (mp > 0.8) return;
  }
  for (const m of marks) {
    if (!v.visible(m.x, m.x, 30)) continue;
    const gy = ground(m.x), k = nearK(m.x, gy, 260), warm = learn.warm(m);
    const fresh = 0.55 + 0.45 * Math.exp(-(world.age - m.l) / 1500);
    const bright = clamp(Math.log(1 + m.n) / Math.log(14), 0.1, 1) * fresh + Math.min(0.4, m.love * 0.1);
    const lit = Math.max(m._lit || 0, m._flash || 0);
    const a = clamp(0.16 + 0.16 * bright + 0.48 * k + 0.6 * lit, 0, 1);
    const r = 3.4 + 3.6 * clamp(bright, 0, 1.2), h = warm ? AMBER : m.h, L = warm ? 62 : 68;
    const pulse = 0.85 + 0.15 * Math.sin(t * 1.3 + m.id * 1.7);
    // a soft constant glow, so a stone still reads from far away (dimmer than toys and buildings)
    const gl = 0.05 + 0.05 * clamp(bright, 0, 1) + 0.04 * lit;
    ctx.fillStyle = hsl(h, 85, L, gl * pulse); ctx.beginPath(); ctx.arc(m.x, gy - r * 0.3, r * 3.2, 0, TAU); ctx.fill();
    ctx.fillStyle = hsl(h, 90, L + 8, gl * 1.6 * pulse); ctx.beginPath(); ctx.arc(m.x, gy - r * 0.3, r * 1.5, 0, TAU); ctx.fill();
    // half buried stone: wide soft arc, then thin bright one
    ctx.lineCap = 'round';
    ctx.strokeStyle = hsl(h, 80, L, a * 0.28); ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(m.x, gy + 1, r * 1.5, r, 0, Math.PI, TAU); ctx.stroke();
    ctx.strokeStyle = hsl(h, 90, L + 10, a * pulse); ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.ellipse(m.x, gy + 1, r * 1.5, r, 0, Math.PI, TAU); ctx.stroke();
    ctx.fillStyle = hsl(h, 95, 80, a * 0.9 * pulse); ctx.beginPath(); ctx.arc(m.x, gy - r * 0.45, 0.9 + 0.5 * bright, 0, TAU); ctx.fill();
    // nearness or touch: a thin thread of light rises from it
    const rise = Math.max(k * 0.6, lit);
    if (rise > 0.05) {
      const H = 12 + 40 * rise;
      ctx.strokeStyle = hsl(h, 90, 75, 0.35 * rise); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(m.x, gy - r); ctx.lineTo(m.x, gy - r - H); ctx.stroke();
    }
    if (m._ring > 0) {
      const R = 6 + (1 - m._ring) * 60;
      ctx.strokeStyle = hsl(h, 90, 75, 0.5 * m._ring); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(m.x, gy, R * 1.4, R * 0.35, 0, 0, TAU); ctx.stroke();
    }
  }
}
function drawGhosts(ctx) {
  const v = BT.view;
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.setLineDash([3, 6]);
  for (const g of ghosts) {
    if (!v.visible(g.x0, g.x1, 20)) continue;
    const life = clamp(1 - (world.t - g.t0) / GHOST_LIFE, 0, 1); if (life <= 0) continue;
    const k = nearK((g.x0 + g.x1) / 2, ground((g.x0 + g.x1) / 2) - 60, 320);
    const a = (0.08 + 0.22 * k) * Math.min(1, life * 3) * (0.85 + 0.15 * Math.sin(world.t * 0.7 + g.t0));
    ctx.strokeStyle = hsl(g.h, 40, 70, a); ctx.lineWidth = 1;
    ctx.beginPath();
    for (const pts of g.L) { ctx.moveTo(pts[0], pts[1]); for (let j = 2; j < pts.length; j += 2) ctx.lineTo(pts[j], pts[j + 1]); }
    ctx.stroke();
  }
  ctx.setLineDash([]);
}
// tiny light pictures of what happened, one per kind code
function glyph(ctx, kind, x, y, s) {
  ctx.beginPath();
  switch (kind) {
    case 'k': ctx.moveTo(x, y - s); ctx.lineTo(x + s * 0.6, y); ctx.lineTo(x, y + s); ctx.lineTo(x - s * 0.6, y); ctx.closePath(); ctx.moveTo(x - s * 0.6, y); ctx.lineTo(x + s * 0.6, y); break;
    case 'y': ctx.arc(x - s * 0.25, y, s * 0.6, 0, TAU); ctx.moveTo(x + s * 0.85 + s * 0.3, y + s * 0.3); ctx.arc(x + s * 0.85, y + s * 0.3, s * 0.3, 0, TAU); break;
    case 'e': ctx.moveTo(x - s * 0.6, y + s * 0.8); ctx.lineTo(x - s * 0.6, y); ctx.lineTo(x, y - s * 0.7); ctx.lineTo(x + s * 0.6, y); ctx.lineTo(x + s * 0.6, y + s * 0.8); ctx.closePath(); break;
    case 'o': ctx.moveTo(x, y + s); ctx.lineTo(x, y); ctx.moveTo(x + s * 0.5, y - s * 0.4); ctx.arc(x, y - s * 0.4, s * 0.5, 0, TAU); break;
    case 'x': ctx.moveTo(x - s * 0.6, y + s * 0.8); ctx.lineTo(x - s * 0.6, y - s * 0.1); ctx.moveTo(x - s * 0.3, y - s * 0.5); ctx.lineTo(x + s * 0.2, y - s * 0.8); ctx.moveTo(x + s * 0.6, y + s * 0.8); ctx.lineTo(x + s * 0.5, y + s * 0.1); break;
    case 's': for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s); } break;
    case 'g': ctx.moveTo(x + s * 0.35, y); ctx.arc(x, y, s * 0.35, 0, TAU); for (let i = 0; i < 6; i++) { const a = i * TAU / 6; ctx.moveTo(x + Math.cos(a) * s * 0.6, y + Math.sin(a) * s * 0.6); ctx.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s); } break;
    case 'w': ctx.moveTo(x - s, y); for (let i = 1; i <= 8; i++) ctx.lineTo(x - s + i * s / 4, y + Math.sin(i * 1.4) * s * 0.4); break;
    case 'r': ctx.moveTo(x, y + s * 0.7); ctx.lineTo(x - s * 0.7, y - s * 0.05); ctx.arc(x - s * 0.35, y - s * 0.25, s * 0.38, Math.PI * 0.85, TAU); ctx.arc(x + s * 0.35, y - s * 0.25, s * 0.38, Math.PI, Math.PI * 2.15); ctx.closePath(); break;
    default: ctx.moveTo(x + s * 0.4, y); ctx.arc(x, y, s * 0.4, 0, TAU);
  }
  ctx.stroke();
}
// the picture of a place's past: its moments light up one after another across the sky, linked like a constellation
function drawVision(ctx) {
  const V = vision; if (!V) return;
  const m = V.m, ks = m.ks, n = ks.length, gy = ground(m.x);
  const fade = V.out ? clamp(1 - V.out, 0, 1) : clamp(V.t / 0.8, 0, 1);
  const A = fade * (night() ? 0.9 : 0.4), warm = learn.warm(m), h = warm ? AMBER : m.h;
  const vy = Math.max(BT.view.top() + 120, gy - 520), sp = 46, x0 = m.x - (n - 1) * sp / 2;
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // the thread from the stone up to the picture
  ctx.setLineDash([2, 7]); ctx.strokeStyle = hsl(h, 80, 70, 0.18 * A); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(m.x, gy - 8); ctx.lineTo(m.x, vy + 26); ctx.stroke(); ctx.setLineDash([]);
  let px = null, py = null;
  for (let i = 0; i < n; i++) {
    const on = clamp((V.t - 0.6 - i * 1.0) / 0.7, 0, 1); if (on <= 0) break;
    const x = x0 + i * sp, y = vy + Math.sin(i * 1.3 + world.t * 0.4) * 8, a = A * on;
    if (px !== null) { ctx.strokeStyle = hsl(h, 70, 70, 0.22 * a); ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(px + 15, py); ctx.lineTo(x - 15, y); ctx.stroke(); }
    ctx.strokeStyle = hsl(h, 80, 65, 0.22 * a); ctx.lineWidth = 4; glyph(ctx, ks[i], x, y, 11 * (0.7 + 0.3 * on));
    ctx.strokeStyle = hsl(h, 95, 82, 0.85 * a); ctx.lineWidth = 1.1; glyph(ctx, ks[i], x, y, 11 * (0.7 + 0.3 * on));
    px = x; py = y;
  }
}

// ---------------------------------------------------------------- seeded sample world
function seedSample() {
  const L = BT.land, h = hueNow(), cx = k => (L?.center?.(k) ?? (C()?.x || 0));
  const sample = [['koy', -120, 'ee', 4], ['koy', 160, 'ry', 3], ['park', -60, 'oro', 3], ['bahce', 90, 'k', 1.5], ['oyun', 0, 'gw', 2]];
  for (const [d, off, ks, n] of sample) {
    const m = remember(ks[0], cx(d) + off, h + (Math.random() - 0.5) * 50, n);
    if (m) { m.ks = ks; m.a = m.l = world.age - 600 * Math.random(); }
  }
  hist = 'keeroryogw';
  const a = cx('koy') + 160, b = cx('park') - 60, pts = [];
  for (let i = 0; i < 24; i++) { const u = i / 23, x = lerp(a, b, u) + Math.sin(u * 9) * 40; pts.push(Math.round(x), Math.round(-70 - 120 * Math.sin(u * Math.PI) - 30 * Math.sin(u * 17))); }
  addPath({ h, pts });
}

// ---------------------------------------------------------------- save / load
function ser() {
  const r = Math.round, r1 = v => Math.round(v * 10) / 10;
  const o = { v: 1, id: nextId, h: hist,
    m: marks.map(m => [r(m.x), r1(m.n), r(m.h), r(m.a), r(m.l), r1(m.love), m.ks, m.id]),
    p: paths.map(p => { const out = [r(p.h)]; let lx = 0; for (let j = 0; j < p.pts.length; j += 2) { out.push(p.pts[j] - lx, p.pts[j + 1]); lx = p.pts[j]; } return out; }) };
  // keep it small: drop the oldest trail, then the faintest stones
  while (JSON.stringify(o).length > 3000) {
    if (o.p.length) o.p.shift();
    else if (o.m.length) { let wi = 0; o.m.forEach((q, i) => { if (q[1] < o.m[wi][1]) wi = i; }); o.m.splice(wi, 1); }
    else break;
  }
  return o;
}
function load(d) {
  if (!d || d.v !== 1) return;
  nextId = fin(d.id) ? d.id : 1; hist = typeof d.h === 'string' ? d.h.slice(-32) : '';
  for (const q of Array.isArray(d.m) ? d.m : []) {
    if (!Array.isArray(q) || !fin(q[0])) continue;
    marks.push({ x: q[0], n: fin(q[1]) ? q[1] : 1, h: fin(q[2]) ? q[2] : 190, a: fin(q[3]) ? q[3] : 0, l: fin(q[4]) ? q[4] : 0,
      love: fin(q[5]) ? q[5] : 0, ks: typeof q[6] === 'string' && q[6] ? q[6].slice(-KS_LEN) : 'r', id: fin(q[7]) ? q[7] : nextId++, _flash: 0, _lit: 0, _warm: 0, _seen: -999 });
  }
  marks = marks.slice(-MAX_MARKS);
  for (const q of Array.isArray(d.p) ? d.p : []) {
    if (!Array.isArray(q) || q.length < 5) continue;
    const pts = []; let x = 0;
    for (let j = 1; j + 1 < q.length; j += 2) { x += q[j]; pts.push(x, q[j + 1]); }
    if (pts.every(fin)) addPath({ h: fin(q[0]) ? q[0] : 190, pts });
  }
  for (const m of marks) nextId = Math.max(nextId, m.id + 1);
}

BT.register({
  name: 'memory', order: 96, layers: ['back', 'structures', 'plants', 'fx'],
  init(data, opts) {
    marks = []; ghosts = []; paths = []; hist = ''; nextId = 1; walk = null; vision = null;
    if (opts?.fresh) return;
    if (data) load(data);
    else if (opts?.seeded) seedSample();
    refreshRefs();
  },
  update(dt) {
    sampleWalk(dt);
    refT -= dt; if (refT <= 0) { refT = 2; refreshRefs(); }
    const kd = Math.exp(-dt * 2.5);
    for (const m of marks) {
      if (m._flash > 0) m._flash = Math.max(0, m._flash - dt * 0.8);
      if (m._lit > 0) m._lit = Math.max(0, m._lit - dt * 0.7);
      if (m._ring > 0) m._ring = Math.max(0, m._ring - dt * 0.6);
      if (m._warm > 0) m._warm *= kd;
    }
    if (ghosts.length && world.t - ghosts[0].t0 > GHOST_LIFE) ghosts.shift();
    if (vision) {
      vision.t += dt;
      if (vision.out) { vision.out += dt * 0.6; if (vision.out >= 1) vision = null; }
      else if (!marks.includes(vision.m)) vision.out = 0.01;
    }
  },
  draw(ctx, layer) {
    ctx.globalCompositeOperation = 'lighter';
    if (layer === 'back') drawPaths(ctx);
    else if (layer === 'plants') drawMarks(ctx);
    else if (layer === 'structures') drawGhosts(ctx);
    else if (layer === 'fx') drawVision(ctx);
  },
  save: ser
});

BT.memory = {
  // copies of the stones: {id, x, n, hue, kinds, love, born, last}
  marks: () => marks.map(m => ({ id: m.id, x: m.x, n: m.n, hue: m.h, kinds: m.ks, love: m.love, born: m.a, last: m.l })),
  // what happened near x (the closest stone within r), or null
  recall(x, r = 140) { const m = nearest(x, r); return m ? { id: m.id, x: m.x, n: m.n, hue: m.h, kinds: m.ks, love: m.love, born: m.a, last: m.l } : null; },
  // how strongly x is remembered (0..1)
  weight(x, r = 200) { let w = 0; for (const m of marks) { const d = Math.abs(m.x - x); if (d < r) w += m.n * (1 - d / r); } return clamp(Math.log(1 + w) / Math.log(15), 0, 1); },
  paths: () => paths.map(p => ({ hue: p.h, pts: p.pts.slice() })),
  ghosts: () => ghosts.map(g => ({ x0: g.x0, x1: g.x1, hue: g.h, age: world.t - g.t0 })),
  history: () => hist,                  // the world's moments in order, as kind codes
  add: (kind, x, hue, w) => !!remember(String(kind || 'r')[0], x, hue, w ?? 1),
  visit() { const c = C(); if (!c || !marks.length) return false; lastVisit = -999; for (const m of marks) m._seen = -999; BT.stopActivity(); return BT.runActivity(anma); },
  vision: () => vision && { id: vision.m.id, t: vision.t }
};
})();
