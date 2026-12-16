/* Basılı Tut — gifts.js: presents for you.
   About once a day of the world (and right after it greets you when you come back) the creature
   flies down to the glass and leaves you a small glowing thing on a shelf along the bottom edge:
   a melody it loves, the picture of a walk, a tiny copy of a loved toy, a piece of a dream, or a
   memory stone. Tapping a present opens it (it never teaches): it grows to the middle, plays,
   and goes back to its place. */
(function () {
'use strict';
const BT = window.BT; if (!BT || !BT.register) return;
const { clamp, lerp } = BT.util;
const UU = BT.util.U, world = BT.world, view = BT.view, learn = BT.learn;
const TAU = Math.PI * 2, DAY = 360, MAX = 6, fin = Number.isFinite;

const S = { list: [], next: 0, due: false, wait: 0, last: '', nid: 1 };
let fly = null, open = null, leaving = [], knocks = [], trail = [], trailT = 0, seedPending = false, made = 0;
let btnEl = null, geoT = -9, G = { x0: 18, pitch: 38, y: 600, right: 300 };

const ground = x => { const h = BT.terrain?.heightAt?.(x); return fin(h) ? h : 0; };
const hueNow = () => { const h = BT.creatureLook?.hue?.(); return fin(h) ? Math.round(((h % 360) + 360) % 360) : 190; };
const ex = (n, d) => { try { return learn.expr(n, d); } catch (_) { return d; } };
const hs = (h, s, l, a) => `hsla(${Math.round(((h % 360) + 360) % 360)},${s}%,${l}%,${a < 0 ? 0 : a > 1 ? 1 : +a.toFixed(3)})`;
const nowMs = () => performance.now();
const easeIO = u => u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
const ri = v => Math.round(clamp(v, -50, 50));

// ---------------------------------------------------------------- shelf geometry (screen px)
function shelfGeo() {
  const t = nowMs(); if (t - geoT < 1000) return G; geoT = t;
  const W = view.W || 400, H = view.H || 780;
  btnEl = btnEl || document.getElementById('again');
  let right = W - 110, top = H - 44;
  if (btnEl) { const r = btnEl.getBoundingClientRect(); if (r.width > 0) { right = r.left - 10; top = r.top; } }
  const y = Math.min(H - 56, top - 12), x0 = 18;
  G = { x0, pitch: clamp((right - x0) / MAX, 26, 40), y, right };
  return G;
}
const slotX = i => G.x0 + G.pitch * (i + 0.5);
const itemY = () => G.y - 15;

// ---------------------------------------------------------------- making a present from the real world
function normPts(pts, keepAspect = true) {           // [[x,y],...] → flat ints in -45..45
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const [x, y] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const sx = 90 / Math.max(1e-6, x1 - x0), sy = 70 / Math.max(1e-6, y1 - y0), s = keepAspect ? Math.min(sx, sy) : 0;
  const kx = s || sx, ky = s || sy, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  return pts.map(([x, y]) => [ri((x - cx) * kx), ri((y - cy) * ky)]);
}
function melody() {
  // the most loved motif of the creature's song (notes if audio exposes them), else one grown from its key
  const ms = BT.audio?.motifs?.() || [];
  let best = null; for (const m of ms) if (!best || (m.love || 0) > (best.love || 0)) best = m;
  const raw = best && (Array.isArray(best.notes) ? best.notes : Array.isArray(best.n) ? best.n : null);
  if (raw && raw.length) return raw.slice(0, 9).map(n => [clamp(Math.round(+n[0] || 0), -2, 9), clamp(+n[1] || 1, 0.5, 2), clamp(+n[2] || 0.8, 0.3, 1)]);
  const rnd = BT.util.mulberry32(((best?.id || 1) * 7919 + (world.seed | 0) + made * 131) | 0);
  const n = best?.n > 2 ? Math.min(8, best.n) : 5 + Math.floor(rnd() * 3), leap = 1 + Math.round(3 * UU(ex('ses:aralik', -0.2)));
  let d = Math.floor(rnd() * 5); const out = [];
  for (let i = 0; i < n; i++) { out.push([d, [1, 1, 0.5, 1.5, 1][Math.floor(rnd() * 5)], +(0.6 + rnd() * 0.4).toFixed(2)]); d = clamp(d + Math.round((rnd() * 2 - 1) * leap), -2, 9); }
  out[n - 1][0] = 0; out[n - 1][1] = 2;
  return out;
}
function walkPts() {
  const ps = BT.memory?.paths?.() || [];
  const cand = ps.filter(p => p && Array.isArray(p.pts) && p.pts.length >= 12);
  if (cand.length) {
    const p = cand[Math.max(0, cand.length - 1 - Math.floor(Math.random() * Math.min(3, cand.length)))], a = [];
    for (let i = 0; i + 1 < p.pts.length; i += 2) a.push([p.pts[i], p.pts[i + 1]]);
    return { pts: a, h: fin(p.hue) ? p.hue : null };
  }
  return trail.length >= 10 ? { pts: trail.slice(), h: null } : null;
}
function down(a, n) { if (a.length <= n) return a; const o = []; for (let i = 0; i < n; i++) o.push(a[Math.round(i * (a.length - 1) / (n - 1))]); return o; }
function toyShapes(toy) {
  const sh = [];
  for (const p of toy.parts || []) {
    const c = p.c, A = p.a, B = p.b;
    switch (p.t) {
      case 3: case 7: if (c) sh.push(['c', c[0], c[1], p.r || 0.04]); break;
      case 4: if (c) { sh.push(['l', c[0], c[1], c[0], c[1] + (p.len || 0.1)]); sh.push(['c', c[0], c[1] + (p.len || 0.1), 0.02]); } break;
      case 5: if (c) { const L = p.len || 0.1, th = p.th0 || 0, dx = Math.cos(th) * L, dy = Math.sin(th) * L; sh.push(['l', c[0] - dx, c[1] - dy, c[0] + dx, c[1] + dy]); sh.push(['c', c[0], c[1], 0.015]); } break;
      case 6: if (c) sh.push(['r', c[0] - (p.w || 0.05), c[1], c[0] + (p.w || 0.05), c[1] + (p.h || 0.1)]); break;
      case 8: if (c) sh.push(['c', c[0], c[1], 0.035]); break;
      case 9: if (c) { sh.push(['c', c[0], c[1], p.r || 0.05]); sh.push(['l', c[0], c[1] + (p.r || 0.05), c[0], -0.02]); } break;
      case 12: if (c) { const L = p.len || 0.15; sh.push(['l', c[0], c[1], c[0], c[1] + L]); sh.push(['c', c[0], c[1] + L, p.r || 0.03]); } break;
      default: if (A && B) sh.push(['l', A[0], A[1], B[0], B[1]]);
    }
    if (sh.length >= 12) break;
  }
  if (!sh.length) return null;
  // normalise every shape into -45..45 with one common scale
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  const add = (x, y) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); };
  for (const s of sh) { if (s[0] === 'c') { add(s[1] - s[3], s[2] - s[3]); add(s[1] + s[3], s[2] + s[3]); } else { add(s[1], s[2]); add(s[3], s[4]); } }
  add(x0, 0);
  const k = 80 / Math.max(1e-6, x1 - x0, y1 - y0), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const X = v => ri((v - cx) * k), Y = v => ri((v - cy) * k);
  const out = sh.map(s => s[0] === 'c' ? ['c', X(s[1]), Y(s[2]), Math.max(2, Math.round(s[3] * k))] : [s[0], X(s[1]), Y(s[2]), X(s[3]), Y(s[4])]);
  out.push(['l', X(x0), Y(0), X(x1), Y(0)]);              // the ground it stood on
  return out;
}
function make(kind) {
  const h = hueNow(), g = { k: 'e', h, a: Math.round(world.age), id: S.nid++ };
  const kinds = kind ? [kind] : [];
  if (!kind) {                                          // what can it make right now?
    const opts = [['e', 1]];
    if (walkPts()) opts.push(['y', 1]);
    if ((BT.toys?.list?.() || []).some(q => q.build >= 1 && q.parts?.length)) opts.push(['m', 1.2]);
    if ((BT.dream?.frags?.() || []).length) opts.push(['r', 1]);
    if ((BT.memory?.marks?.() || []).length) opts.push(['t', 0.9]);
    const pick = BT.util.softPick(opts, o => o[1] * (o[0] === S.last ? 0.15 : 1));
    kinds.push(pick ? pick[0] : 'e');
  }
  kinds.push('e');                                       // the melody is always possible
  for (const k of kinds) {
    if (k === 'e') { g.k = 'e'; g.n = melody(); break; }
    if (k === 'y') { const w = walkPts(); if (!w) continue; g.k = 'y'; g.p = normPts(down(w.pts, 26)).flat(); if (fin(w.h)) g.h = Math.round(w.h); break; }
    if (k === 'm') {
      const toys = (BT.toys?.list?.() || []).filter(q => q.build >= 1 && q.parts?.length); if (!toys.length) continue;
      const toy = BT.util.softPick(toys, q => (q.love || 0) + 0.2) || toys[0], s = toyShapes(toy); if (!s) continue;
      g.k = 'm'; g.s = s; if (fin(toy.hue)) g.h = Math.round(toy.hue); break;
    }
    if (k === 'r') {
      const fr = BT.dream?.frags?.() || [], cx = BT.creature?.x || 0;
      const f = fr.length ? fr.slice().sort((a, b) => (b.w || 0) - (a.w || 0))[0] : { x: cx };
      const hs0 = []; for (let i = 0; i < 12; i++) hs0.push(ground(f.x + (i - 5.5) * 45));
      const m = hs0.reduce((a, b) => a + b, 0) / 12, span = Math.max(30, Math.max(...hs0) - Math.min(...hs0));
      g.k = 'r'; g.h = 268 + Math.round(Math.random() * 24); g.p = hs0.map(v => ri((v - m) / span * 26));
      g.o = (BT.toys?.list?.() || []).some(q => Math.abs(q.x - f.x) < 180) ? 1 : 0; break;
    }
    if (k === 't') {
      const ms = BT.memory?.marks?.() || []; if (!ms.length) continue;
      const m = ms.slice().sort((a, b) => ((b.love || 0) * 3 + (b.n || 0)) - ((a.love || 0) * 3 + (a.n || 0)))[0];
      g.k = 't'; g.h = fin(m.hue) ? Math.round(m.hue) : h; g.c = clamp(Math.round(m.n || 1), 1, 9); g.q = String(m.kinds || '').slice(0, 6); g.sd = (m.id | 0) % 997; break;
    }
  }
  S.last = g.k; made++;
  return g;
}
function shelve(g, instant) {
  shelfGeo();
  while (S.list.length >= MAX) { const old = S.list.shift(); leaving.push({ g: old, x: old._x ?? slotX(0), t: 0 }); }
  g._x = instant ? slotX(S.list.length) : slotX(Math.min(S.list.length, MAX - 1)) + 10; g._in = instant ? 1 : 0;
  S.list.push(g);
  while (JSON.stringify(S.list.map(bare)).length > 2900 && S.list.length > 1) S.list.shift();
}
const bare = g => { const o = {}; for (const k in g) if (k[0] !== '_') o[k] = g[k]; return o; };
function okGift(g) { return g && typeof g === 'object' && 'eymrt'.includes(g.k) && g.k.length === 1 && fin(g.h); }

// ---------------------------------------------------------------- the activity: down to the glass, a present
const act = {
  id: 'hediye.ver', prior: 0.15, tags: ['sosyal', 'yapma'], maxTime: 16,
  score(c) { return S.due && canGive(c) && !fly ? 0.9 : 0; },
  start(c) {
    if (!S.due || fly) return null;
    c.mode = 'fly';
    return { ph: 'gel', t: 0, gift: null };
  },
  update(s, dt) {
    const c = BT.creature; s.t += dt;
    const tx = c.x + (s.ph === 'gel' ? 0 : Math.sin(s.t * 1.7) * 4), ty = ground(c.x) - 40 + (s.ph === 'gel' ? 0 : Math.sin(s.t * 2.3) * 3);
    if (s.ph === 'gel') {
      c.mode = 'fly';
      const there = c.flyTo(tx, ty, dt, 0.8);
      if (there || s.t > 7) { s.ph = 'ver'; s.t = 0; launch(); s.gift = 1; }
      return false;
    }
    c.mode = 'fly'; c.flyTo(tx, ty, dt, 0.4);
    return s.t > 2.6;
  },
  end(s) { if (!s.gift && S.due) { launch(); } }
};
BT.addActivity?.(act);

function canGive(c) {
  return !BT.away && !BT.input?.owner && c && c.mode !== 'sleep' && !BT.dream?.active?.();
}
function launch() {
  const c = BT.creature, g = make();
  S.due = false; S.wait = 0; S.next = world.age + DAY * (0.85 + Math.random() * 0.3);
  const [sx, sy] = view.toScreen(c.x, c.y);
  fly = { g, sx: fin(sx) ? sx : view.W / 2, sy: fin(sy) ? sy : view.H * 0.7, t: 0 };
  knocks.push({ x: fly.sx, y: fly.sy + 14, t: 0, h: g.h }, { x: fly.sx, y: fly.sy + 14, t: -0.18, h: g.h });
  try { BT.creatureLook?.express?.('joy', 0.8); } catch (_) {}
  try { BT.audio?.play?.('bell', g.h, 0.45, c.x); } catch (_) {}
}

// ---------------------------------------------------------------- opening a present
function playMelody(g) {
  const n = g.n || [], beat = 0.62 - 0.36 * UU(ex('ses:tempo', 0));
  let t = 0.12; const times = [];
  for (const note of n) {
    times.push(t);
    const tt = t, len = (note[1] || 1) * beat;
    setTimeout(() => { try { BT.audio?.play?.('note', g.h, 0.9, undefined, { deg: note[0], len, vel: note[2] ?? 0.8, bell: false }); } catch (_) {} }, tt * 1000);
    t += len;
  }
  return { times, end: t };
}
function openGift(g) {
  if (open && open.g === g) { closeSoon(); return; }
  let dur = 4200, mel = null;
  if (g.k === 'e') { mel = playMelody(g); dur = Math.max(4200, mel.end * 1000 + 1600); }
  else try { BT.audio?.play?.(g.k === 'r' ? 'note' : 'bell', g.h, 0.6, undefined, { deg: g.k === 'r' ? 4 : 2, len: 1.4, vel: 0.7, bell: true }); } catch (_) {}
  open = { g, t0: nowMs(), dur, mel };
  try {
    BT.creatureLook?.express?.('joy', 0.6);
    const [wx, wy] = view.toWorld(view.W / 2, view.H * 0.45); BT.creatureLook?.lookAt?.(wx, wy, 3);
  } catch (_) {}
}
function closeSoon() { if (!open) return; const el = nowMs() - open.t0; if (el < open.dur - 500) open.t0 -= (open.dur - 500 - el); }
function openK(o) {                                   // 0 on the shelf → 1 in the middle
  const el = nowMs() - o.t0;
  if (el < 450) return easeIO(el / 450);
  if (el > o.dur - 500) return easeIO(clamp((o.dur - el) / 500, 0, 1));
  return 1;
}
function openBox(o) {
  const k = openK(o), i = S.list.indexOf(o.g), x0 = o.g._x ?? slotX(Math.max(0, i)), y0 = itemY();
  return { k, x: lerp(x0, view.W / 2, k), y: lerp(y0, view.H * 0.45, k), s: lerp(11, Math.min(view.W, view.H) * 0.3, k) };
}

// a tap on a present opens it and teaches nothing. Registered now, before core's listener, in the capture phase.
window.addEventListener('pointerdown', e => {
  try {
    if (BT.away || BT.input?.owner || !S.list.length && !open) return;
    if (btnEl && e.target === btnEl) return;
    const x = e.clientX, y = e.clientY; if (!fin(x) || !fin(y)) return;
    let hit = null;
    if (open) { const b = openBox(open); if (b.k > 0.3 && Math.hypot(x - b.x, y - b.y) < b.s * 1.25) hit = open.g; }
    if (!hit) {
      shelfGeo();
      const yc = itemY();
      if (y > yc - 24 && y < G.y + 18) for (const g of S.list) if (Math.abs(x - (g._x ?? 0)) < G.pitch * 0.5 && (g._in ?? 1) > 0.5) { hit = g; break; }
    }
    if (!hit) return;
    e.stopImmediatePropagation(); e.preventDefault();
    BT.bus.emit('gesture');                            // lets the sound start on this touch
    openGift(hit);
  } catch (err) { console.error('[gifts.tap]', err); }
}, { capture: true, passive: false });

// ---------------------------------------------------------------- drawing one present at (x, y), half-size s
function strokeTwice(ctx, h, s, a, l = 70) {
  ctx.lineWidth = Math.max(2, s * 0.16); ctx.strokeStyle = hs(h, 85, l - 15, 0.22 * a); ctx.stroke();
  ctx.lineWidth = Math.max(0.9, s * 0.05); ctx.strokeStyle = hs(h, 95, l + 12, 0.9 * a); ctx.stroke();
}
function drawGift(ctx, g, x, y, s, a, live, t) {
  const h = g.h, q = s / 50;                           // gift coordinates are -50..50
  ctx.fillStyle = hs(h, 80, 55, 0.07 * a); ctx.beginPath(); ctx.arc(x, y, s * 1.15, 0, TAU); ctx.fill();
  if (g.k === 'e') {
    const n = g.n || [], N = n.length; if (!N) return;
    let tot = 0; for (const m of n) tot += m[1] || 1;
    const lit = live && live.mel ? (nowMs() - live.t0) / 1000 : -1;
    ctx.beginPath(); let u = 0; const P = [];
    for (let i = 0; i < N; i++) { const px = x + (-42 + 84 * (u + (n[i][1] || 1) / 2) / tot) * q, py = y + (22 - n[i][0] * 5.5) * q; P.push([px, py]); u += n[i][1] || 1; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    strokeTwice(ctx, h, s * 0.6, a * 0.7);
    for (let i = 0; i < N; i++) {
      const on = lit >= 0 && lit >= live.mel.times[i] && lit < live.mel.times[i] + 0.5;
      ctx.fillStyle = on ? hs(h + 30, 100, 85, a) : hs(h, 90, 72, 0.85 * a);
      ctx.beginPath(); ctx.arc(P[i][0], P[i][1], Math.max(1.6, (on ? 7.5 : 4.5) * q), 0, TAU); ctx.fill();
    }
  } else if (g.k === 'y') {
    const p = g.p || []; if (p.length < 4) return;
    ctx.beginPath(); for (let i = 0; i + 1 < p.length; i += 2) { const px = x + p[i] * q, py = y + p[i + 1] * q; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    strokeTwice(ctx, h, s * 0.7, a);
    if (live) {                                         // a small light walks the path again
      const m = p.length / 2, f = ((t * 0.35) % 1) * (m - 1), i = Math.floor(f), w = f - i, j = Math.min(m - 1, i + 1);
      const px = x + lerp(p[2 * i], p[2 * j], w) * q, py = y + lerp(p[2 * i + 1], p[2 * j + 1], w) * q;
      ctx.fillStyle = hs(h + 20, 100, 85, a); ctx.beginPath(); ctx.arc(px, py, Math.max(2, 4 * q), 0, TAU); ctx.fill();
    }
  } else if (g.k === 'm') {
    const sw = live ? Math.sin(t * 1.3) * 0.06 : 0, cs = Math.cos(sw), sn = Math.sin(sw);
    const X = (px, py) => x + (px * cs - py * sn) * q, Y = (px, py) => y + (px * sn + py * cs) * q;
    ctx.beginPath();
    for (const sh of g.s || []) {
      if (sh[0] === 'c') { ctx.moveTo(X(sh[1], sh[2]) + sh[3] * q, Y(sh[1], sh[2])); ctx.arc(X(sh[1], sh[2]), Y(sh[1], sh[2]), Math.max(0.8, sh[3] * q), 0, TAU); }
      else if (sh[0] === 'r') { ctx.moveTo(X(sh[1], sh[2]), Y(sh[1], sh[2])); ctx.lineTo(X(sh[3], sh[2]), Y(sh[3], sh[2])); ctx.lineTo(X(sh[3], sh[4]), Y(sh[3], sh[4])); ctx.lineTo(X(sh[1], sh[4]), Y(sh[1], sh[4])); ctx.closePath(); }
      else { ctx.moveTo(X(sh[1], sh[2]), Y(sh[1], sh[2])); ctx.lineTo(X(sh[3], sh[4]), Y(sh[3], sh[4])); }
    }
    strokeTwice(ctx, h, s * 0.6, a);
  } else if (g.k === 'r') {
    const R = 40 * q, spin = live ? t * 0.25 : 0;
    ctx.fillStyle = hs(h, 70, 40, 0.16 * a); ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); strokeTwice(ctx, h, s * 0.5, a * 0.8, 72);
    const p = g.p || [], n = p.length;
    if (n > 1) {                                        // the remembered place, seen through the orb
      ctx.beginPath();
      for (let i = 0; i < 24; i++) {
        const u = i / 23, px = -36 + 72 * u, f = ((u + spin) % 1) * (n - 1), k = Math.floor(f), w = f - k;
        const vy = 8 + lerp(p[k], p[Math.min(n - 1, k + 1)], w) * 0.55, lim = Math.sqrt(Math.max(0, 38 * 38 - px * px)) - 2;
        const py = clamp(vy, -lim, lim); i ? ctx.lineTo(x + px * q, y + py * q) : ctx.moveTo(x + px * q, y + py * q);
      }
      strokeTwice(ctx, h + 15, s * 0.45, a);
    }
    for (let i = 0; i < 3; i++) { const an = i * 2.1 + spin * 3; ctx.fillStyle = hs(h + 30, 100, 88, 0.8 * a); ctx.fillRect(x + Math.cos(an) * 22 * q - 0.8, y - 20 * q + Math.sin(an) * 6 * q - 0.8, Math.max(1.2, 2.4 * q), Math.max(1.2, 2.4 * q)); }
    if (g.o) { ctx.fillStyle = hs(h + 40, 100, 80, 0.9 * a); ctx.beginPath(); ctx.arc(x + Math.sin(spin * TAU) * 12 * q, y + 2 * q, Math.max(1.5, 3.5 * q), 0, TAU); ctx.fill(); }
  } else if (g.k === 't') {
    const sd = g.sd || 1;
    ctx.beginPath();
    for (let i = 0; i < 9; i++) { const an = i / 9 * TAU, r = (30 + 7 * Math.sin(sd * 1.7 + i * 2.3)) * q, px = x + Math.cos(an) * r * 1.15, py = y + 4 * q + Math.sin(an) * r * 0.85; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.closePath(); ctx.fillStyle = hs(g.h, 60, 45, 0.18 * a); ctx.fill(); strokeTwice(ctx, g.h, s * 0.55, a);
    const c = g.c || 1, pulse = live ? (t * 0.6) % 1 : 0;
    for (let i = 0; i < c; i++) {                       // one glint per time it was there
      const an = i / c * TAU + 0.4, rr = c === 1 ? 0 : 14 * q;
      ctx.fillStyle = hs(g.h + 25, 100, 82, 0.9 * a); ctx.beginPath(); ctx.arc(x + Math.cos(an) * rr, y + 4 * q + Math.sin(an) * rr * 0.7, Math.max(1.2, 3 * q), 0, TAU); ctx.fill();
    }
    if (live) { ctx.beginPath(); ctx.arc(x, y + 4 * q, (36 + 30 * pulse) * q, 0, TAU); ctx.lineWidth = Math.max(1, 2 * q); ctx.strokeStyle = hs(g.h, 90, 75, 0.5 * (1 - pulse) * a); ctx.stroke(); }
  }
}

// ---------------------------------------------------------------- module
BT.register({
  name: 'gifts', order: 88, layers: ['ui'],
  init(data, opts) {
    S.list = []; S.due = false; S.wait = 0; S.last = ''; fly = null; open = null; leaving = []; knocks = []; trail = [];
    if (data && Array.isArray(data.list)) S.list = data.list.filter(okGift).slice(-MAX);
    S.nid = Math.max(1, ...S.list.map(g => (g.id | 0) + 1));
    S.next = data && fin(data.next) ? data.next : world.age + (opts?.fresh ? 150 : 240);
    S.due = !!(data && data.due);
    for (const g of S.list) g._in = 1;
    seedPending = !!(opts?.seeded && !S.list.length);
  },
  update(dt) {
    const c = BT.creature; if (!c) return;
    // the creature's own recent flight, a fallback picture for a walk
    trailT -= dt;
    if (trailT <= 0 && c.mode !== 'sleep' && fin(c.x) && fin(c.y)) { trailT = 0.45; trail.push([Math.round(c.x), Math.round(c.y)]); if (trail.length > 60) trail.shift(); }
    if (seedPending && world.t > 1.5) { seedPending = false; shelve(make('t'), true); shelve(make('e'), true); }
    if (!S.due && world.age >= S.next) S.due = true;
    if (S.due && !fly) {
      S.wait += dt;
      const cur = c.activity;
      if (cur?.a === act) { /* on its way */ }
      else if (canGive(c)) {
        if (!cur && S.wait > 1) BT.runActivity?.(act);
        else if (cur && !cur.a.keep && !cur.a.id.startsWith('oyun') && cur.t > 3 && S.wait > 25) { BT.stopActivity?.(); BT.runActivity?.(act); }
        if (S.wait > 120 && c.activity?.a !== act) launch();      // no way to fly down: it gives it from where it is
      }
    }
    if (fly) {
      fly.t += dt / 1.2;
      if (fly.t >= 1) {
        shelve(fly.g, false);
        const g = fly.g; fly = null;
        knocks.push({ x: g._x, y: itemY(), t: 0, h: g.h });
        try { BT.audio?.play?.('note', g.h, 0.6, undefined, { deg: 4, len: 0.6, vel: 0.6, bell: true }); } catch (_) {}
      }
    }
    for (const k of knocks) k.t += dt;
    if (knocks.length) knocks = knocks.filter(k => k.t < 0.9);
    for (const l of leaving) l.t += dt;
    if (leaving.length) leaving = leaving.filter(l => l.t < 1.6);
    shelfGeo();
    const k = Math.min(1, dt * 5);
    S.list.forEach((g, i) => { g._x = lerp(g._x ?? slotX(i), slotX(i), k); g._in = Math.min(1, (g._in ?? 1) + dt * 1.5); });
    if (open && nowMs() - open.t0 > open.dur) open = null;
  },
  draw(ctx, layer) {
    if (layer !== 'ui') return;
    const warp = BT.away && BT.away.phase === 'warp';
    if (warp || (!S.list.length && !fly && !leaving.length && !knocks.length)) return;
    shelfGeo();
    const t = world.t, yc = itemY(), fade = 1 - 0.5 * (view.map?.() || 0);
    // the shelf: a dim strip of glass with a faint line of light along its edge
    const n = Math.max(S.list.length, fly ? S.list.length + 1 : 0), hue = S.list.length ? S.list[S.list.length - 1].h : hueNow();
    if (n) {
      const xa = G.x0 - 4, xb = Math.min(G.right, slotX(Math.min(MAX, n) - 1) + G.pitch * 0.5 + 4);
      ctx.fillStyle = `rgba(7,8,15,${(0.42 * fade).toFixed(3)})`; ctx.fillRect(xa, yc - 17, xb - xa, G.y - yc + 19);
      ctx.globalCompositeOperation = 'lighter';
      ctx.beginPath(); ctx.moveTo(xa, G.y); ctx.lineTo(xb, G.y);
      ctx.lineWidth = 3; ctx.strokeStyle = hs(hue, 60, 60, 0.07 * fade); ctx.stroke();
      ctx.lineWidth = 1; ctx.strokeStyle = hs(hue, 70, 75, 0.22 * fade); ctx.stroke();
    }
    ctx.globalCompositeOperation = 'lighter';
    for (const g of S.list) {
      if (open && open.g === g) continue;
      const br = 0.9 + 0.1 * Math.sin(t * 1.3 + (g.id || 0) * 1.9);
      drawGift(ctx, g, g._x, yc - (1 - (g._in ?? 1)) * 6, 11, br * (g._in ?? 1) * fade, null, t);
    }
    for (const l of leaving) {                          // the oldest one fades up and away
      const u = l.t / 1.6; drawGift(ctx, l.g, l.x, yc - u * 26, 11 * (1 - 0.4 * u), (1 - u) * 0.8 * fade, null, t);
    }
    if (fly) {                                          // on its way from the creature to the shelf
      const u = easeIO(clamp(fly.t, 0, 1)), tx = slotX(Math.min(S.list.length, MAX - 1)), ty = yc;
      const x = lerp(fly.sx, tx, u), y = lerp(fly.sy, ty, u) - Math.sin(u * Math.PI) * 40;
      drawGift(ctx, fly.g, x, y, 11 + 5 * Math.sin(u * Math.PI), 1, null, t);
    }
    for (const k of knocks) {                           // a touch on the glass
      if (k.t < 0) continue; const u = k.t / 0.9;
      ctx.beginPath(); ctx.arc(k.x, k.y, 6 + 22 * u, 0, TAU); ctx.lineWidth = 1.5; ctx.strokeStyle = hs(k.h, 80, 75, 0.5 * (1 - u)); ctx.stroke();
    }
    if (open) {
      const b = openBox(open);
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = `rgba(7,8,15,${(0.55 * b.k).toFixed(3)})`; ctx.fillRect(0, 0, view.W, view.H);
      ctx.globalCompositeOperation = 'lighter';
      drawGift(ctx, open.g, b.x, b.y, b.s, 1, open, (nowMs() - open.t0) / 1000);
    }
    ctx.globalCompositeOperation = 'source-over';
  },
  save() { return { list: S.list.map(bare), next: Math.round(S.next), due: S.due ? 1 : 0 }; }
});

// after "while you were away" it greets you with a present
BT.bus.on('awayEnd', () => { S.due = true; S.wait = 30; });

BT.gifts = {
  list: () => S.list.map(bare),
  open: i => { const g = S.list[i ?? S.list.length - 1]; if (g) openGift(g); return !!g; },
  debug: {
    // give(kind): kind is 'e' ezgi, 'y' yol, 'm' minyatür, 'r' rüya, 't' taş (or the Turkish name); fly = true to watch it delivered
    give(kind, flyIt) {
      const K = { ezgi: 'e', yol: 'y', minyatur: 'm', 'minyatür': 'm', ruya: 'r', 'rüya': 'r', tas: 't', 'taş': 't' }, k = K[kind] || kind;
      const g = make('eymrt'.includes(k) && k ? k : undefined);
      if (flyIt) { const c = BT.creature, [sx, sy] = view.toScreen(c.x, c.y); fly = { g, sx, sy, t: 0 }; } else shelve(g, true);
      return bare(g);
    },
    due() { S.due = true; S.wait = 30; },
    state: () => ({ next: S.next, due: S.due, age: world.age, fly: !!fly, open: open ? open.g.k : null })
  }
};
})();
