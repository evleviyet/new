/* Basılı Tut — ruins.js: "Kayıp geçmiş"
   The world is older than the creature. 2–4 ruins of an ancient light-civilization lie buried far
   outside the districts. They glow faintly under the ground when the creature passes, show as hints
   on the zoomed-out map, and are excavated over several visits (the ground really opens: terrain.sculpt).
   A fully excavated ruin is a working machine: kutu (music box), kapi (gate), heykel (statue), fener (lamp tower).
   Holding during a reveal or while a machine runs = approval; loved ruins are visited more often.
   API: BT.ruins = { list(), span(), debug: { reveal(i), dig(i) } } */
(function () {
'use strict';
const BT = window.BT = window.BT || {};
const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const U = g => (g + 1) / 2;
const hsla = (h, s, l, a) => `hsla(${((h % 360) + 360) % 360 | 0},${s}%,${l}%,${a})`;
const W = () => BT.world || { t: 0, seed: 1 };
const C = () => BT.creature;
const gy = x => { try { const h = BT.terrain?.heightAt?.(x); return Number.isFinite(h) ? h : 0; } catch (_) { return 0; } };
const gene = (n, d = 0) => { try { return BT.learn?.gene?.(n, d) ?? d; } catch (_) { return d; } };
function mulberry(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// ---------------------------------------------------------------- shapes (local coords: u right, v down, v=0 is the old ground)
const KINDS = ['kutu', 'kapi', 'heykel', 'fener'];
const KHUE = { kutu: 150, kapi: 268, heykel: 195, fener: 55 };   // no orange: orange means 'approved'
const D = 118, HW = 122, NP = 4;           // pit depth, pit half width, parts per ruin
const arc = (cu, cv, r, a0, a1, n) => { const p = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; p.push(cu + Math.cos(a) * r, cv + Math.sin(a) * r); } return p; };
const SHAPES = {
  kutu: [
    { l: [[-62, 116, 62, 116, 62, 72, -62, 72, -62, 116], [-62, 94, -40, 94], [40, 94, 62, 94]], m: [0, 94] },
    { l: [arc(-14, 92, 15, 0, TAU, 14), [-36, 92, 8, 92]], m: [-14, 92] },
    { l: [[16, 74, 56, 74], [20, 74, 20, 96], [27, 74, 27, 94], [34, 74, 34, 92], [41, 74, 41, 90], [48, 74, 48, 88], [55, 74, 55, 86]], m: [36, 82] },
    { l: [[-64, 72, -52, 46, 52, 46, 64, 72], [62, 100, 82, 100, 82, 84, 90, 84]], m: [0, 56] }
  ],
  kapi: [
    { l: [[-74, 118, 74, 118], [-62, 118, -62, 88, -46, 88, -46, 118], [46, 118, 46, 88, 62, 88, 62, 118]], m: [0, 108] },
    { l: [[-58, 88, -58, 56], [-50, 88, -50, 56], [50, 88, 50, 56], [58, 88, 58, 56]], m: [0, 72] },
    { l: [arc(0, 56, 58, Math.PI, TAU, 16), arc(0, 56, 50, Math.PI, TAU, 14)], m: [0, 4] },
    { l: [arc(0, 80, 24, 0, TAU, 16), [-7, 0, 0, -10, 7, 0, 0, 8, -7, 0]], m: [0, 80] }
  ],
  heykel: [
    { l: [[-48, 118, 48, 118, 38, 100, -38, 100, -48, 118]], m: [0, 110] },
    { l: [[-30, 100, -30, 88, 30, 88, 30, 100], [-22, 88, -22, 82, 22, 82, 22, 88]], m: [0, 88] },
    { l: [arc(0, 54, 26, Math.PI * 0.75, Math.PI * 2.25, 12)], m: [0, 54], statue: 0.45 },
    { l: [arc(0, 54, 36, Math.PI * 1.1, Math.PI * 1.9, 10), [-34, 82, -40, 70], [34, 82, 40, 70]], m: [0, 54], statue: 1 }
  ],
  fener: [
    { l: [[-44, 118, 44, 118, 32, 86, -32, 86, -44, 118], [-20, 118, -20, 100, 20, 100, 20, 118]], m: [0, 104] },
    { l: [[-32, 86, -18, 40], [32, 86, 18, 40], [-28, 74, 28, 74], [-23, 58, 23, 58], [-28, 74, 23, 58], [28, 74, -23, 58]], m: [0, 62] },
    { l: [[-18, 40, 18, 40, 18, 14, -18, 14, -18, 40], [-6, 40, -6, 14], [6, 40, 6, 14]], m: [0, 27] },
    { l: [[-25, 14, 0, -10, 25, 14], arc(0, 27, 7, 0, TAU, 10)], m: [0, 27] }
  ]
};
const PATHS = {};
function buildPaths() {
  if (typeof Path2D !== 'function') return;
  for (const k of KINDS) PATHS[k] = SHAPES[k].map(part => { const p = new Path2D(); for (const l of part.l) { p.moveTo(l[0], l[1]); for (let i = 2; i < l.length; i += 2) p.lineTo(l[i], l[i + 1]); } return p; });
}
function strokePart(ctx, site, i) {
  const p = PATHS[site.kind] && PATHS[site.kind][i];
  if (p) { ctx.stroke(p); return; }
  ctx.beginPath(); for (const l of SHAPES[site.kind][i].l) { ctx.moveTo(l[0], l[1]); for (let j = 2; j < l.length; j += 2) ctx.lineTo(l[j], l[j + 1]); } ctx.stroke();
}

// ---------------------------------------------------------------- state
let sites = [], parts = [], cool = 0, forced = null, lastNear = 0;
const revealed = s => Math.min(NP, Math.floor(s.prog * NP + 1e-6));
const done = s => s.prog >= 1 - 1e-6;
const depthAt = (s, u) => { const a = Math.abs(u) / HW; return a >= 1 ? 0 : D * s.prog * (1 - a * a * a * a); };

function districtSpan() {
  const land = BT.land; let a = -1300, b = 2300;
  if (land && land.center) {
    a = Infinity; b = -Infinity;
    for (const k in (land.slots || { koy: 0 })) { const c = land.center(k), h = land.half ? land.half(k) : 400; if (Number.isFinite(c)) { a = Math.min(a, c - h); b = Math.max(b, c + h); } }
    if (!Number.isFinite(a)) { a = -1300; b = 2300; }
  }
  return [a, b];
}
function makeSite(i, x, kind, rng) {
  const s = {
    i, id: 'kalinti:' + i, kind, x, y0: gy(x), prog: 0, found: false, love: 0, visits: 0,
    hue: KHUE[kind] + (rng() * 24 - 12), near: 0, flash: -1, flashT: 0, active: 0, wake: 0, lit: 0, sleep: 1, ang: 0, last: -99,
    genes: {}, mel: []
  };
  return s;
}
function decorate(s) {
  // things fixed by the seed and site index: statue genes, melody
  const r = mulberry((W().seed | 0) * 31 + s.i * 977 + 13);
  const names = BT.creatureLook?.GENES || ['hiz', 'donus', 'titresimF', 'titresimA', 'nabiz', 'renk', 'renkKayma', 'iz', 'kol', 'kolBoy', 'donme', 'kivrim', 'kuyruk', 'kivilcim', 'yildiz', 'goz', 'ses', 'yanip'];
  s.genes = {}; for (const n of names) s.genes[n] = +(r() * 2 - 1).toFixed(2);
  s.genes.renk = Math.cos((s.hue / 360) * TAU) * 0.9;
  let d = Math.floor(r() * 5), t = 0; s.mel = [];
  const n = 9 + Math.floor(r() * 5), durs = [0.28, 0.28, 0.42, 0.56, 0.84];
  for (let k = 0; k < n; k++) {
    const len = durs[Math.floor(r() * durs.length)];
    s.mel.push([t, d, len]); t += len;
    d = clamp(d + Math.round((r() * 2 - 1) * 2.4), -2, 9);
    if (k === n - 2) d = 0;
  }
  s.melLen = t + 1;
}
function place() {
  const seed = (W().seed | 0) ^ 0x51a7e;
  const rng = mulberry(seed);
  const n = 2 + Math.floor(rng() * 3);
  const kinds = KINDS.slice(); for (let i = kinds.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [kinds[i], kinds[j]] = [kinds[j], kinds[i]]; }
  const [a, b] = districtSpan(), cnt = [0, 0];
  let side = rng() < 0.5 ? 0 : 1;
  const out = [];
  for (let i = 0; i < n; i++) {
    const k = cnt[side]++, off = 650 + k * 720 + rng() * 360;
    let x = side ? b + off : a - off;
    for (let t = 0; t < 10 && BT.terrain?.lakeAt?.(x); t++) x += side ? 160 : -160;
    out.push(makeSite(i, Math.round(x), kinds[i], rng));
    side = 1 - side;
  }
  return out;
}

// ---------------------------------------------------------------- particles (dirt + motes)
function spawn(x, y, vx, vy, hue, life, g, size) {
  if (parts.length > 70) parts.shift();
  parts.push({ x, y, vx, vy, hue, life, l0: life, g, s: size });
}
function dirt(x, y, n, hue) { for (let i = 0; i < n; i++) spawn(x, y, (Math.random() - 0.5) * 220, -120 - Math.random() * 200, hue, 0.6 + Math.random() * 0.5, 1, 2 + Math.random() * 2); }
function motes(x, y, n, hue) { for (let i = 0; i < n; i++) spawn(x + (Math.random() - 0.5) * 50, y + (Math.random() - 0.5) * 30, (Math.random() - 0.5) * 40, -30 - Math.random() * 60, hue, 1 + Math.random(), -0.05, 1.6 + Math.random() * 1.6); }

// ---------------------------------------------------------------- the ground opens
function digAt(s, sx, maxStep) {
  const want = s.y0 + depthAt(s, sx - s.x), h = gy(sx);
  if (h < want - 1) {
    const dy = Math.min(maxStep, want - h);
    try { BT.terrain?.sculpt?.(sx, 24, dy); } catch (_) {}
    return dy;
  }
  return 0;
}
function openPit(s) {   // dig the whole pit to the current progress (seeded worlds, debug)
  for (let pass = 0; pass < 14; pass++) {
    let any = 0;
    for (let u = -HW + 16; u <= HW - 16; u += 14) any += digAt(s, s.x + u, 18);
    if (any < 1) break;
  }
}

// ---------------------------------------------------------------- moments
function find(s) {
  if (s.found) return;
  s.found = true;
  BT.bus?.emit?.('discover', { kind: 'kalıntı', x: s.x, y: s.y0 });
  s.flash = -2; s.flashT = 1.6;
  motes(s.x, s.y0 + 60, 8, s.hue);
}
function revealMoment(s, k) {
  s.flash = k; s.flashT = 2.4;
  const m = SHAPES[s.kind][k].m;
  motes(s.x + m[0], s.y0 + m[1], 10, s.hue);
  BT.creatureLook?.burst?.(s.x + m[0], s.y0 + m[1], s.hue, 9);
  BT.creatureLook?.express?.('surprise', 0.9, { x: s.x + m[0], y: s.y0 + m[1] });
  BT.audio?.play?.('bell', s.hue, 0.8, s.x);
  approve(s, 0.6);
  if (k === NP - 1) awaken(s);
}
function awaken(s) {
  s.wake = 1; s.sleep = 0.4;
  BT.bus?.emit?.('unlock', { id: 'kalinti:' + s.kind });
  try { BT.memory?.add?.('k', s.x, s.hue, 2.5); } catch (_) {}
  BT.audio?.play?.('unlock', s.hue, 1, s.x);
}
function approve(s, digW) {
  const g = { ['kalinti:' + s.kind]: 1 };
  if (digW) g['kalinti:kaz'] = digW;
  try { BT.learn?.event?.(s.id, g, s); } catch (_) {}
}

// ---------------------------------------------------------------- activities
function pickSite(list, nearX) {
  if (!list.length) return null;
  const sp = BT.util?.softPick;
  const w = s => (s.found ? 2 : 1) * (1 + Math.min(3, s.love)) / (1 + Math.abs(s.x - nearX) / 2500);
  if (sp) return sp(list, w);
  return list.slice().sort((p, q) => w(q) - w(p))[0];
}
const busyFinger = () => !!(BT.input && BT.input.owner);

const digAct = {
  id: 'kalinti.kaz', prior: 0.1, tags: ['keşif', 'arazi'], maxTime: 55,
  score(c) {
    if (W().t < cool || busyFinger() || !c || c.mode === 'sleep') return 0;
    const open = sites.filter(s => !done(s)); if (!open.length) return 0;
    let s = 0.32 + 0.3 * U(gene('kalinti:kaz', 0));
    if (open.some(q => q.found && q.prog > 0)) s += 0.15;
    if (forced && !done(forced)) s += 5;
    return s;
  },
  start(c) {
    let site = forced && !done(forced) ? forced : pickSite(sites.filter(s => !done(s)), c.x);
    forced = null; if (!site) return null;
    c.mode = 'scripted';
    return { site, phase: 'go', t: 0, k: 0, sx: site.x, goal: Math.min(1, (revealed(site) + 1) / NP), strikes: 0 };
  },
  update(s, dt) {
    const c = C(), site = s.site; s.t += dt;
    if (c.mode !== 'scripted') c.mode = 'scripted';
    if (s.phase === 'go') {
      const arrived = c.flyTo(site.x, Math.min(gy(site.x), site.y0) - 70, dt, 1.4);
      if (arrived || Math.abs(c.x - site.x) < 40) { find(site); s.phase = 'dig'; s.t = 0; site.visits++; BT.creatureLook?.express?.('curious', 0.8, { x: site.x, y: site.y0 + 60 }); }
      return s.t > 30;
    }
    if (s.phase === 'dig') {
      s.k += dt / 0.34;
      const h = gy(s.sx), lift = 34 * Math.abs(Math.sin(Math.PI * Math.min(1, s.k)));
      const tx = s.sx, ty = h - c.r * 0.8 - lift;
      c.x += (tx - c.x) * Math.min(1, dt * 9); c.y += (ty - c.y) * Math.min(1, dt * 9);
      c.vx = (tx - c.x) * 4; c.vy = (ty - c.y) * 4; c.heading = Math.PI / 2 + Math.sin(s.t * 7) * 0.4;
      if (s.k >= 1) {
        s.k = 0; s.strikes++;
        const dy = digAt(site, s.sx, 7);
        dirt(s.sx, gy(s.sx), dy > 0 ? 5 : 2, BT.terrain?.biomeAt?.(s.sx)?.hue ?? site.hue);
        site.prog = Math.min(s.goal, site.prog + 1 / (NP * 20));
        const r = Math.random(); s.sx = site.x + (r * r * (Math.random() < 0.5 ? -1 : 1)) * HW * 0.82;
        if (site.prog >= s.goal - 1e-6) { site.prog = s.goal; s.phase = 'reveal'; s.t = 0; revealMoment(site, revealed(site) - 1); }
      }
      return s.t > 40;
    }
    if (s.phase === 'reveal') {
      approve(site, 0.6);
      const m = SHAPES[site.kind][revealed(site) - 1].m;
      c.flyTo(site.x + m[0] + Math.cos(s.t * 1.6) * 60, site.y0 + m[1] - 40 + Math.sin(s.t * 1.6) * 20, dt, 0.6);
      if (s.t > 3.2) { cool = W().t + 18 + Math.random() * 20; return true; }
    }
    return false;
  },
  end(s) { const c = C(); if (c && c.mode === 'scripted') c.mode = 'fly'; if (cool < W().t) cool = W().t + 8; }
};

// one activity per machine kind
const USE = {
  kutu: { tags: ['müzik'], base: () => 0.32 },
  kapi: { tags: ['oyun', 'keşif'], base: () => 0.28 },
  heykel: { tags: ['sosyal'], base: () => 0.24 },
  fener: { tags: ['hava', 'bakım'], base: () => (BT.sky?.isNight?.() ? 0.6 : 0.08) }
};
function useAct(kind) {
  return {
    id: 'kalinti.' + kind, prior: 0.05, tags: USE[kind].tags, maxTime: 30,
    score(c) {
      if (busyFinger() || !c || c.mode === 'sleep') return 0;
      const site = sites.find(s => s.kind === kind && done(s));
      if (!site) return 0;
      if (forced === site) return 6;
      if (W().t - site.last < 40) return 0;
      return USE[kind].base() * (1 + 0.6 * Math.min(3, site.love)) * (0.6 + 0.8 * U(gene('kalinti:' + kind, 0)));
    },
    start(c) {
      const site = forced && forced.kind === kind && done(forced) ? forced : sites.find(s => s.kind === kind && done(s));
      forced = null; if (!site) return null;
      site.last = W().t; c.mode = 'scripted';
      return { site, phase: 'go', t: 0, n: 0 };
    },
    update(s, dt) { const c = C(); s.t += dt; return RUN[kind](s, s.site, c, dt); },
    end(s) { const c = C(); s.site.active = 0; if (c && c.mode === 'scripted') c.mode = 'fly'; }
  };
}
function goTo(s, c, x, y, dt) {
  if (s.phase !== 'go') return true;
  if (c.mode !== 'scripted') c.mode = 'scripted';
  if (c.flyTo(x, y, dt, 1.4) || s.t > 28) { s.phase = 'run'; s.t = 0; find(s.site); return true; }
  return false;
}
const RUN = {
  // music box: a melody nobody taught
  kutu(s, site, c, dt) {
    if (!goTo(s, c, site.x + 92, site.y0 + 50, dt)) return false;
    site.active = 1; approve(site);
    c.x += (site.x + 92 - c.x) * Math.min(1, dt * 3);
    c.y = site.y0 + 50 - 6 * Math.abs(Math.sin(s.t * 4)); c.heading = Math.PI;
    while (s.n < site.mel.length && site.mel[s.n][0] <= s.t - 0.6) {
      const nt = site.mel[s.n++];
      BT.audio?.play?.('note', site.hue, 0.9, site.x, { deg: nt[1], len: nt[2], vel: 0.85, bell: true });
      spawn(site.x + 30 + Math.random() * 20, site.y0 + 70, (Math.random() - 0.5) * 20, -70 - nt[1] * 6, site.hue + nt[1] * 12, 1.6, -0.02, 3.2);
    }
    if (s.t > site.melLen + 0.8) { BT.creatureLook?.express?.('joy', 0.8); return true; }
    return false;
  },
  // gate: throws the creature to another place
  kapi(s, site, c, dt) {
    const cy = site.y0 + 80;
    if (s.phase === 'go') { goTo(s, c, site.x, cy, dt); return false; }
    if (s.phase === 'run') {
      site.active = 1; approve(site);
      const r = 24 * Math.max(0, 1 - s.t / 1.6), a = s.t * 9;
      c.x = site.x + Math.cos(a) * r; c.y = cy + Math.sin(a) * r * 0.6; c.heading = a + Math.PI / 2;
      if (s.t > 1.6) {
        const others = sites.filter(q => q !== site);
        const dest = others.length ? others[Math.floor(Math.random() * others.length)] : null;
        const dx = dest ? dest.x + (Math.random() - 0.5) * 80 : (BT.land?.center?.('koy') ?? c.home ?? 0);
        motes(c.x, c.y, 12, site.hue); BT.creatureLook?.burst?.(c.x, c.y, site.hue, 12);
        BT.audio?.play?.('bell', site.hue, 1, site.x);
        c.x = dx; c.y = gy(dx) - 260;
        c.launch((Math.random() - 0.5) * 260, -420);
        motes(c.x, c.y, 12, site.hue); BT.creatureLook?.burst?.(c.x, c.y, site.hue, 12);
        BT.audio?.play?.('discover', site.hue, 0.9, c.x);
        BT.creatureLook?.express?.('surprise', 1);
        s.phase = 'thrown'; s.t = 0; site.active = 0;
      }
      return false;
    }
    approve(site);
    if (s.t > 0.6 && (W().t - (c.grounded ?? -9) < 0.1 || s.t > 3.5)) { BT.creatureLook?.express?.('joy', 0.9); return true; }
    return false;
  },
  // statue of an ancient creature: it wakes while the creature circles it
  heykel(s, site, c, dt) {
    if (!goTo(s, c, site.x + 70, site.y0 + 30, dt)) return false;
    site.active = 1; approve(site);
    const a = s.t * 1.3;
    c.flyTo(site.x + Math.cos(a) * 70, site.y0 + 50 + Math.sin(a) * 34, dt, 0.7);
    site.sleep = Math.max(0, site.sleep - dt * 0.5);
    if (s.t > 2 && s.n === 0) { s.n = 1; BT.audio?.play?.('wake', site.hue, 0.8, site.x); BT.creatureLook?.express?.('curious', 1, { x: site.x, y: site.y0 + 54 }); }
    if (s.t > 7.5) { BT.creatureLook?.express?.('joy', 0.9); BT.creatureLook?.burst?.(site.x, site.y0 + 54, site.hue, 10); return true; }
    return false;
  },
  // lamp tower: the creature lights it; it burns through the night
  fener(s, site, c, dt) {
    if (!goTo(s, c, site.x, site.y0 - 30, dt)) return false;
    site.active = 1; approve(site);
    c.flyTo(site.x + Math.sin(s.t * 2) * 30, site.y0 - 30 + Math.cos(s.t * 2) * 10, dt, 0.5);
    if (s.n === 0 && s.t > 1) { s.n = 1; site.lit = 1; BT.audio?.play?.('unlock', site.hue, 0.8, site.x); motes(site.x, site.y0 + 27, 14, site.hue); BT.creatureLook?.express?.('joy', 0.8); }
    return s.t > 5;
  }
};

// ---------------------------------------------------------------- drawing
function drawSite(ctx, s, t) {
  const n = revealed(s), warm = BT.learn?.warm?.(s), H = warm ? 34 : s.hue;
  const glow = s.near * (0.6 + 0.4 * Math.sin(t * 2.2 + s.i));
  const hidden = (s.found ? 0.05 : 0) + 0.22 * glow;
  ctx.save(); ctx.translate(s.x, s.y0);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 0; i < NP; i++) {
    const shown = i < n;
    let a = shown ? 0.5 + 0.25 * s.wake + 0.3 * s.active : hidden;
    if (s.flash === i && s.flashT > 0) a += 0.6 * Math.min(1, s.flashT);
    if (a < 0.015) continue;
    ctx.strokeStyle = hsla(H, 80, shown ? 55 : 45, a * 0.28); ctx.lineWidth = shown ? 7 : 5; strokePart(ctx, s, i);
    ctx.strokeStyle = hsla(H, 90, shown ? 78 : 62, a); ctx.lineWidth = shown ? 1.6 : 1; strokePart(ctx, s, i);
    const st = SHAPES[s.kind][i].statue;
    if (st && shown) drawStatue(ctx, s, t, st);
  }
  if (n >= NP || s.active) drawMachine(ctx, s, t, H, n);
  ctx.restore();
}
function drawStatue(ctx, s, t, k) {
  if (!BT.creatureLook?.drawMini) return;
  if (k < 1 && revealed(s) > 3) return;            // the full statue is drawn by its last part
  ctx.save(); ctx.globalAlpha = clamp((k < 1 ? 0.25 : 0.45) + 0.55 * (1 - s.sleep) * k, 0, 1);
  try { BT.creatureLook.drawMini(ctx, 0, 54, 20, s.genes, { sleep: s.sleep, joy: s.active * 0.8, heading: -Math.PI / 2 + Math.sin(t * 0.5) * 0.3 * (1 - s.sleep), phase: s.i * 1.7 }); } catch (_) {}
  ctx.restore();
}
function drawMachine(ctx, s, t, H, n) {
  const on = s.active, op = ctx.globalCompositeOperation;
  ctx.globalCompositeOperation = 'lighter';
  if (s.kind === 'kutu') {
    s.ang += (on ? 2.4 : 0.05) * (W().dt || 0.016);
    ctx.fillStyle = hsla(H, 90, 75, 0.4 + 0.5 * on);
    for (let i = 0; i < 7; i++) { const a = s.ang + i * TAU / 7; ctx.fillRect(-14 + Math.cos(a) * 15 - 1.5, 92 + Math.sin(a) * 15 - 1.5, 3, 3); }
  } else if (s.kind === 'kapi') {
    const sp = 0.4 + 3 * on, r = 24;
    ctx.strokeStyle = hsla(H + 30, 90, 72, 0.25 + 0.5 * on + 0.1 * Math.sin(t * 3)); ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) { const a = t * sp + i * TAU / 3; ctx.beginPath(); ctx.arc(0, 80, r - 6 - i * 4, a, a + 1.4); ctx.stroke(); }
    if (on) { ctx.fillStyle = hsla(H + 30, 90, 70, 0.12 * on); ctx.beginPath(); ctx.arc(0, 80, r, 0, TAU); ctx.fill(); }
  } else if (s.kind === 'fener') {
    const night = BT.sky?.isNight?.() ? 1 : 0, L0 = Math.max(s.lit, 0.55 * night, 0.15 * s.wake);
    if (L0 > 0.03) {
      const g = ctx.createRadialGradient(0, 27, 0, 0, 27, 70);
      g.addColorStop(0, hsla(H, 95, 70, 0.55 * L0)); g.addColorStop(1, hsla(H, 95, 60, 0));
      ctx.fillStyle = g; ctx.fillRect(-70, -43, 140, 140);
      const b = -Math.PI / 2 + Math.sin(t * 0.7) * 1.1, len = 520 * L0, sp = 0.13;
      ctx.fillStyle = hsla(H, 95, 70, 0.08 * L0);
      ctx.beginPath(); ctx.moveTo(0, 27);
      ctx.lineTo(Math.cos(b - sp) * len, 27 + Math.sin(b - sp) * len); ctx.lineTo(Math.cos(b + sp) * len, 27 + Math.sin(b + sp) * len);
      ctx.closePath(); ctx.fill();
    }
  }
  ctx.globalCompositeOperation = op;
}
function drawMap(ctx, m) {
  const v = BT.view, t = W().t, a = clamp((m - 0.4) / 0.4, 0, 1);
  if (a <= 0) return;
  ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (const s of sites) {
    let [sx, sy] = v.toScreen(s.x, s.y0 + 30);
    if (!Number.isFinite(sx) || !Number.isFinite(sy)) continue;
    const warm = BT.learn?.warm?.(s), H = warm ? 34 : s.hue, p = 0.5 + 0.5 * Math.sin(t * 1.8 + s.i * 2);
    sy = clamp(sy, 20, v.H - 20);
    if (sx < 8 || sx > v.W - 8) {             // off the map: a chevron at the edge points to it
      const dir = sx < 8 ? -1 : 1, ex = dir < 0 ? 12 : v.W - 12;
      ctx.strokeStyle = hsla(H, 90, 72, a * (0.5 + 0.4 * p)); ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(ex - dir * 8, sy - 10); ctx.lineTo(ex, sy); ctx.lineTo(ex - dir * 8, sy + 10); ctx.stroke();
      ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(ex - dir * 16, sy - 7); ctx.lineTo(ex - dir * 10, sy); ctx.lineTo(ex - dir * 16, sy + 7); ctx.stroke();
      continue;
    }
    const d = done(s), r = 8 + 2 * p;
    // a thin column of old light rises from the buried ruin
    ctx.strokeStyle = hsla(H, 90, 70, a * (0.18 + 0.12 * p)); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(sx, sy - r - 2); ctx.lineTo(sx, sy - r - 34 - 8 * p); ctx.stroke();
    ctx.strokeStyle = hsla(H, 90, 72, a * (s.found ? 0.75 : 0.45 + 0.3 * p)); ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(sx, sy - r); ctx.lineTo(sx + r * 0.75, sy); ctx.lineTo(sx, sy + r); ctx.lineTo(sx - r * 0.75, sy); ctx.closePath(); ctx.stroke();
    // progress: a dot per revealed part under the glyph
    ctx.fillStyle = hsla(H, 90, 75, a * 0.8);
    for (let i = 0; i < revealed(s); i++) ctx.fillRect(sx - 7 + i * 4.5, sy + r + 4, 2, 2);
    if (d) { ctx.strokeStyle = hsla(H, 95, 80, a * (0.4 + 0.4 * p)); ctx.beginPath(); for (let i = 0; i < 4; i++) { const q = i * Math.PI / 2 + t * 0.3; ctx.moveTo(sx + Math.cos(q) * (r + 3), sy + Math.sin(q) * (r + 3)); ctx.lineTo(sx + Math.cos(q) * (r + 9), sy + Math.sin(q) * (r + 9)); } ctx.stroke(); }
    else if (!s.found) { ctx.strokeStyle = hsla(H, 80, 65, a * 0.25 * p); ctx.beginPath(); ctx.arc(sx, sy, r + 6 + 6 * p, 0, TAU); ctx.stroke(); }
  }
  ctx.globalCompositeOperation = 'source-over';
}

// ---------------------------------------------------------------- save
function enc() {
  return { v: 1, s: sites.map(s => [s.x, Math.round(s.y0), KINDS.indexOf(s.kind), Math.round(s.prog * 1000), s.found ? 1 : 0, Math.round(Math.min(99, s.love) * 100) / 100, s.visits, Math.round(s.hue)]) };
}
function dec(d) {
  if (!d || !Array.isArray(d.s) || !d.s.length) return null;
  const out = [];
  d.s.slice(0, 4).forEach((r, i) => {
    if (!Array.isArray(r) || !Number.isFinite(+r[0])) return;
    const kind = KINDS[r[2]] || KINDS[i % 4];
    const s = makeSite(i, +r[0], kind, Math.random);
    s.y0 = Number.isFinite(+r[1]) ? +r[1] : gy(s.x); s.prog = clamp((+r[3] || 0) / 1000, 0, 1); s.found = !!r[4];
    s.love = +r[5] || 0; s.visits = +r[6] || 0; if (Number.isFinite(+r[7])) s.hue = +r[7];
    if (done(s)) { s.wake = 1; s.sleep = 1; }
    out.push(s);
  });
  return out.length ? out : null;
}

BT.register({
  name: 'ruins', order: 86, layers: ['structures', 'fx', 'ui'],
  init(data, opts) {
    buildPaths();
    parts = []; cool = 0; forced = null;
    sites = (!opts?.fresh && dec(data)) || place();
    for (const s of sites) decorate(s);
    if (!data && opts?.seeded && sites.length) {     // a lived-in opening: one ruin is half dug
      const s = sites[0]; s.found = true; s.prog = 0.5; s.visits = 2; openPit(s);
    }
    BT.land?.provide?.('ruins', () => sites.map(s => [s.x - HW, s.x + HW]));
    if (!BT.activities?.some?.(a => a.id === digAct.id)) {
      BT.addActivity?.(digAct);
      for (const k of KINDS) BT.addActivity?.(useAct(k));
    }
  },
  update(dt) {
    const c = C(); if (!c) return;
    const t = W().t;
    for (const s of sites) {
      const dx = Math.abs(c.x - s.x), close = clamp(1 - dx / 340, 0, 1) * (c.y > s.y0 - 520 ? 1 : 0.3);
      s.near += (close - s.near) * Math.min(1, dt * 2);
      if (!s.found && dx < 190 && c.y > s.y0 - 420) find(s);
      if (s.flashT > 0) s.flashT -= dt;
      if (s.lit > 0) s.lit = Math.max(0, s.lit - dt / 120);
      if (!s.active && s.sleep < 1) s.sleep = Math.min(1, s.sleep + dt * 0.08);
      if (s._warm) s._warm = Math.max(0, s._warm - dt);
    }
    // a found ruin, when the creature hovers over it, hums faintly once in a while
    if (t - lastNear > 6) { const s = sites.find(q => q.found && q.near > 0.8 && !q.active); if (s) { lastNear = t; motes(s.x, s.y0 + 60, 3, s.hue); } }
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.life -= dt;
      if (p.life <= 0) { parts[i] = parts[parts.length - 1]; parts.pop(); continue; }
      p.vy += 900 * p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.g > 0) { const g = gy(p.x); if (p.y > g) { p.y = g; p.vy *= -0.25; p.vx *= 0.5; } }
    }
  },
  draw(ctx, layer) {
    const v = BT.view, t = W().t;
    if (layer === 'structures') {
      if (v.map() > 0.85) return;
      ctx.globalCompositeOperation = 'lighter';
      for (const s of sites) {
        if (!v.visible(s.x - HW, s.x + HW, 60)) continue;
        if (!s.found && s.near < 0.02 && s.prog <= 0) continue;
        drawSite(ctx, s, t);
      }
      ctx.globalCompositeOperation = 'source-over';
    } else if (layer === 'fx') {
      if (!parts.length) return;
      ctx.globalCompositeOperation = 'lighter';
      for (const p of parts) {
        if (!v.visible(p.x, p.x, 20)) continue;
        ctx.fillStyle = hsla(p.hue, 85, p.g > 0 ? 55 : 75, clamp(p.life / p.l0, 0, 1) * (p.g > 0 ? 0.6 : 0.85));
        ctx.fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s);
      }
      ctx.globalCompositeOperation = 'source-over';
    } else if (layer === 'ui') {
      const m = v.map(); if (m > 0.4) drawMap(ctx, m);
    }
  },
  save() { return enc(); }
});

BT.ruins = {
  list: () => sites.map(s => ({ i: s.i, kind: s.kind, x: s.x, y: s.y0, progress: +s.prog.toFixed(3), parts: revealed(s), found: s.found, done: done(s), love: +s.love.toFixed(2), visits: s.visits, lit: +s.lit.toFixed(2), active: s.active })),
  // [min x, max x] of all sites: the map could include this span
  span: () => sites.length ? [Math.min(...sites.map(s => s.x)) - HW - 150, Math.max(...sites.map(s => s.x)) + HW + 150] : null,
  debug: {
    // one excavation step on site i: the next part comes out of the ground
    dig(i) {
      const s = sites[i]; if (!s || done(s)) return false;
      find(s); s.prog = Math.min(1, (revealed(s) + 1) / NP); s.visits++; openPit(s); revealMoment(s, revealed(s) - 1);
      return BT.ruins.list()[i];
    },
    // finish site i and make the creature run its machine
    reveal(i) {
      const s = sites[i]; if (!s) return false;
      find(s);
      if (!done(s)) { s.prog = 1; openPit(s); revealMoment(s, NP - 1); }
      forced = s;
      const a = BT.activities?.find?.(q => q.id === 'kalinti.' + s.kind);
      if (a && BT.runActivity) { BT.stopActivity?.(); BT.runActivity(a); }
      return BT.ruins.list()[i];
    },
    sites: () => sites
  }
};
})();
