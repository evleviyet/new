/* Basılı Tut — bahçe (garden.js). Sahibi: Bahçe ajanı.
   Yaşayan, evrilen ışık bitkileri: genom → iskelet planı (bir kez) → büyüme seviyesine göre önbelleklenmiş geometri.
   Salınım her karede yalnızca ucuz bir kesme (shear) dönüşümüyle verilir. Sözleşme: CONTRACT.md */
(function () {
'use strict';
const BT = window.BT; if (!BT || !BT.register) return;
const { clamp, lerp, U, gauss, mulberry32, noise1, softPick } = BT.util;
const TAU = Math.PI * 2, PI = Math.PI;

// ---------------------------------------------------------------- families, genes, stages
const BASE = ['agac', 'sarmasik', 'mantar'];            // ışık ağacı, sarmaşık, parlayan mantar kümesi
const LOCKED = ['kristal', 'balon', 'can'];             // kristal çiçek, yüzen tohum balonu, çan çiçeği
const GENES = ['aci', 'boy', 'oran', 'dal', 'derin', 'kivrim', 'asim', 'sarkik', 'yaprak', 'yaprakB', 'yaprakR',
  'cicekR', 'cicekB', 'cicekS', 'cicekY', 'isik', 'hiz', 'omur', 'meyve'];
const BIAS = {
  agac: { isik: 0.35 }, sarmasik: { sarkik: 0.6, yaprak: 0.75 }, mantar: { isik: 0.85, aci: 0.5 },
  kristal: { isik: 0.7, sarkik: 0.1, yaprak: 0.3 }, balon: { isik: 0.55, boy: 0.6 }, can: { sarkik: 0.7, isik: 0.45 }
};
const DROOP = { agac: 0.09, kristal: 0.02, sarmasik: 0.035, mantar: 0, balon: 0.05, can: 0.06 };
const SIZE = { agac: 1.65, kristal: 1.55, sarmasik: 1.45, mantar: 1.5, balon: 1.5, can: 1.45 };
const FLEX = { agac: 1, kristal: 0.45, sarmasik: 1.3, mantar: 0.3, balon: 1.7, can: 1.2 };
const STAGES = ['tohum', 'filiz', 'genc', 'olgun', 'cicek', 'meyve', 'yasli'];
const TH = [0.04, 0.2, 0.5, 0.7, 0.85, 1.0], END = 1.15, MAXP = 34;
const stageOf = gr => { let s = 0; while (s < TH.length && gr >= TH[s]) s++; return s; };

const W = BT.world;
const G = { plants: [], fams: BASE.slice(), nextId: 0, lastUnlock: 0, lastEk: -99, cool: {}, bounces: 0,
  parts: [], floaters: [], carry: null, rope: null, hide: null, rr: 0 };
const plants = G.plants;

// ---------------------------------------------------------------- helpers
const ground = x => BT.terrain?.heightAt?.(x) ?? 0;
const underwater = x => { const w = BT.terrain?.waterAt?.(x); return w != null && w < ground(x) - 2; };
function wetness(x) {
  if (!BT.terrain?.waterAt) return 0;
  for (let d = 0; d <= 160; d += 40) for (const sx of d ? [x - d, x + d] : [x]) if (underwater(sx)) return 1 - d / 200;
  return 0;
}
const cHue = () => { const h = BT.creatureLook?.hue?.(); return typeof h === 'number' ? h : (360 * U(BT.learn.expr('renk', 0)) + 200) % 360; };
const mixHue = (a, b, k) => (a + ((((b - a) % 360) + 540) % 360 - 180) * k + 360) % 360;
const famW = f => Math.exp(BT.learn.gene('bitki:' + f, 0) / 0.35);
const alive = () => plants.filter(p => !p.die);
const ev = (p, w = 1) => p && BT.learn.event('bitki:' + p.id, { ['bitki:' + p.fam]: w }, p);
const cool = (id, s) => clamp((W.t - (G.cool[id] ?? -99)) / s, 0, 1);

function randGenome(fam) {
  const g = {}, b = BIAS[fam] || {};
  for (const k of GENES) g[k] = k in b ? clamp(lerp(Math.random(), b[k], 0.65), 0, 1) : Math.random();
  return g;
}
// child genome: parent's copy, changed a little (optionally crossed with a loved partner of the same family)
function mutateG(g, other) {
  const c = {};
  for (const k of GENES) c[k] = clamp((other && Math.random() < 0.5 ? other[k] : g[k]) + gauss() * 0.06, 0, 1);
  const n = Math.random() < 0.35 ? 2 : 1;
  for (let i = 0; i < n; i++) { const k = GENES[Math.floor(Math.random() * GENES.length)]; c[k] = clamp(c[k] + gauss() * 0.28, 0, 1); }
  return c;
}

// ---------------------------------------------------------------- skeleton plan (once per plant)
// seg: {par, at, ang (rel; abs if .abs), len, w, d, b (birth 0..1 of size), sp (span), ox (root offset)}
function plan(p) {
  const r = mulberry32(p.s), g = p.g, fam = p.fam, segs = [], leaves = [], tips = [];
  const S = (par, at, ang, len, w, d, b, sp, ex) => {
    const o = { par, at, ang, len, w, d, b, sp, kids: 0, ox: 0 }; if (ex) Object.assign(o, ex);
    if (par >= 0) segs[par].kids++; segs.push(o); return segs.length - 1;
  };
  const L = (seg, at, side, size, b) => { if (leaves.length < 90) leaves.push({ seg, at, side, size, b, fall: r() }); };
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let flw = [], frt = [], caps = [];
  if (fam === 'agac' || fam === 'kristal') {
    const quant = fam === 'kristal', qa = a => quant ? Math.round(a / (PI / 6)) * (PI / 6) : a;
    const D = 3 + Math.round(g.derin * 2), step = 1 / (D + 1.6);
    const L0 = (quant ? 16 : 20) + g.boy * 26, ratio = 0.6 + g.oran * 0.25, spread = 0.22 + g.aci * 0.6;
    const curl = quant ? 0 : (g.kivrim - 0.5) * 0.6, asym = quant ? 0 : (g.asim - 0.5) * 0.5;
    const t0 = S(-1, 0, quant ? 0 : (r() - 0.5) * 0.12, L0, 3.4, 0, 0, step * 1.5);
    const t1 = S(t0, 1, quant ? 0 : curl * 0.4 + (r() - 0.5) * 0.2, L0 * 0.75, 2.8, 0, step * 0.6, step * 1.4);
    const q = [{ par: t1, d: 1, len: L0 * 0.75, w: 2.8, b: step * 1.3 }];
    while (q.length) {
      const n = q.shift();
      let cnt = Math.max(1, Math.round(1.3 + g.dal * 2.3 + (r() - 0.5) * 0.9));
      if (segs.length + cnt > 110) cnt = 0;
      for (let k = 0; k < cnt; k++) {
        const base = cnt === 1 ? (r() - 0.5) * spread : (k / (cnt - 1) - 0.5) * 2 * spread;
        const ang = qa(base + curl * (0.5 + r() * 0.5) + asym + (quant ? 0 : (r() - 0.5) * 0.3));
        const at = (k > 0 && r() < 0.3) ? 0.55 + r() * 0.35 : 1, len = n.len * ratio * (0.8 + r() * 0.4), w = n.w * 0.68;
        const i = S(n.par, at, ang, len, w, n.d, n.b, step * 1.4);
        if (n.d < D) q.push({ par: i, d: n.d + 1, len, w, b: n.b + step });
      }
    }
    segs.forEach((s, i) => {
      if (s.kids === 0 && s.d >= 1) tips.push(i);
      if (s.d >= Math.max(1, D - 2)) { const nl = (r() < 0.65 ? 1 : 0) + (r() < 0.45 ? 1 : 0); for (let k = 0; k < nl; k++) L(i, 0.35 + r() * 0.65, r() < 0.5 ? -1 : 1, (4 + g.yaprakB * 9) * (0.7 + r() * 0.5), s.b + s.sp * 0.5); }
    });
    flw = shuffle(tips.slice()).slice(0, 4 + Math.round(r() * 8));
    frt = flw.slice(0, 1 + Math.round(g.meyve * 5));
  } else if (fam === 'sarmasik') {
    const N = 16 + Math.round(g.boy * 20), sl = 6 + g.oran * 6, side = r() < 0.5 ? -1 : 1, main = [];
    const freq = 0.25 + g.kivrim * 0.5, amp = 0.12 + g.aci * 0.3, ph = r() * TAU;
    let abs = -PI / 2 + side * (0.35 + g.aci * 0.8), prev = -PI / 2, par = -1;
    for (let i = 0; i < N; i++) {
      abs += Math.sin(i * freq + ph) * amp * 0.5 + (-PI / 2 - abs) * 0.05;
      const b = i / N * 0.8;
      par = S(par, 1, abs - prev, sl * (1 - i / N * 0.3), 2.2 - i / N * 1.2, i < 3 ? 0 : 1, b, 0.12);
      prev = abs; main.push(par);
      if (i > 1) L(par, 0.7, i % 2 ? 1 : -1, (5 + g.yaprakB * 8) * (0.8 + r() * 0.4), b + 0.06);
      if (i > 3 && i % (4 + (i % 3)) === 0) {
        let tp = par; const ts = r() < 0.5 ? -1 : 1;
        for (let j = 0; j < 6; j++) tp = S(tp, j ? 1 : 0.6, ts * (j ? 0.6 : 1), 4 - j * 0.35, 0.8, 2, b + 0.04 + j * 0.012, 0.06);
        tips.push(tp);
      }
    }
    tips.push(par);
    flw = tips.slice(0, 12);
    frt = shuffle(main.slice(4)).slice(0, 1 + Math.round(g.meyve * 5));
  } else if (fam === 'mantar') {
    const n = 2 + Math.round(g.dal * 4);
    for (let k = 0; k < n; k++) {
      const c = k - (n - 1) / 2, ox = c * (5 + g.aci * 9) + (r() - 0.5) * 5;
      const h = (12 + g.boy * 38) * (1 - Math.abs(c) / (n + 1)) * (0.6 + r() * 0.6);
      const b = r() * 0.35;
      const s0 = S(-1, 0, c * 0.12 * (0.5 + g.kivrim) + (r() - 0.5) * 0.15, h * 0.7, 2.6, 0, b, 0.45, { ox });
      const s1 = S(s0, 1, (g.kivrim - 0.5) * 0.5, h * 0.35, 2.2, 0, b + 0.2, 0.4);
      caps.push({ seg: s1, r: 4 + h * (0.25 + g.yaprakB * 0.35), b: b + 0.3 });
    }
    frt = shuffle(caps.map((_, j) => j)).slice(0, 1 + Math.round(g.meyve * 3));
  } else if (fam === 'balon') {
    const sl = 12 + g.boy * 16; let par = -1; const st = [];
    for (let i = 0; i < 4; i++) { par = S(par, 1, (r() - 0.5) * 0.25 + (g.kivrim - 0.5) * 0.2, sl * (1 - i * 0.12), 2 - i * 0.3, 0, i * 0.15, 0.22); st.push(par); }
    tips.push(par);
    const nb = 1 + Math.round(g.dal * 3);
    for (let k = 0; k < nb; k++) {
      const side = k % 2 ? 1 : -1; let bp = st[1 + (k % 3)];
      const b = 0.3 + k * 0.08;
      bp = S(bp, 0.7 + r() * 0.3, side * (0.5 + g.aci * 0.6), sl * 0.6, 1.1, 1, b, 0.2);
      bp = S(bp, 1, -side * 0.35, sl * 0.45, 0.9, 1, b + 0.12, 0.2);
      tips.push(bp);
    }
    for (let k = 0; k < 4; k++) L(st[0], 0.04 + k * 0.03, k % 2 ? 1 : -1, (10 + g.yaprakB * 14) * (0.7 + r() * 0.5), 0.05 + k * 0.05);
    flw = tips.slice(); frt = tips.slice(0, 1 + Math.round(g.meyve * 4));
  } else { // can
    const ns = 1 + Math.round(g.dal * 2), s0 = r() < 0.5 ? -1 : 1;
    for (let k = 0; k < ns; k++) {
      const side = k % 2 ? -s0 : s0; let par = -1;
      const ox = (k - (ns - 1) / 2) * 7;
      for (let i = 0; i < 7; i++) {
        const rel = i === 0 ? side * (0.08 + 0.12 * k) : side * (0.1 + g.sarkik * 0.22) * (i > 2 ? 1 : 0.4);
        const b = k * 0.08 + i * 0.075;
        par = S(par, i ? 1 : 0, rel, (10 + g.boy * 12) * (1 - i * 0.05), 2 - i * 0.15, i < 2 ? 0 : 1, b, 0.14, i ? null : { ox });
        if (i >= 1 && i <= 3) L(par, 0.4, i % 2 ? side : -side, (8 + g.yaprakB * 10) * (0.7 + r() * 0.5), b + 0.05);
        if ((i === 4 || i === 5) && r() < 0.65) tips.push(S(par, 0.6, PI / 2 + (r() - 0.5) * 0.3, 6 + r() * 5, 0.8, 2, b + 0.06, 0.12, { abs: true }));
      }
      tips.push(par);
    }
    flw = tips.slice(0, 10); frt = shuffle(tips.slice()).slice(0, 1 + Math.round(g.meyve * 3));
  }
  return { segs, leaves, flw, frt, caps };
}

// ---------------------------------------------------------------- geometry at a growth level (cached)
function leafPath(P, x, y, a, L, sh, fam) {
  const c = Math.cos(a), s = Math.sin(a), tx = x + c * L, ty = y + s * L;
  if (fam === 'kristal') {
    const w = L * 0.28, mx = x + c * L * 0.4, my = y + s * L * 0.4;
    P.moveTo(x, y); P.lineTo(mx - s * w, my + c * w); P.lineTo(tx, ty); P.lineTo(mx + s * w, my - c * w); P.closePath(); return;
  }
  if (sh < 0.12) { P.moveTo(x, y); P.lineTo(tx, ty); return; }
  const w = L * (0.12 + sh * 0.45), m = 0.35 + sh * 0.2, mx = x + c * L * m, my = y + s * L * m;
  P.moveTo(x, y); P.quadraticCurveTo(mx - s * w * 2, my + c * w * 2, tx, ty); P.quadraticCurveTo(mx + s * w * 2, my - c * w * 2, x, y);
}
function flowerPath(P, style, x, y, r, n, sh, rot) {
  if (style === 'poly') {
    const k = 3 + (n % 4);
    for (let i = 0; i <= k; i++) { const a = rot + i * TAU / k; i ? P.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r) : P.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
    for (let i = 0; i < k; i += 2) { const a = rot + i * TAU / k; P.moveTo(x, y); P.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
  } else if (style === 'bell') {
    P.moveTo(x - r * 0.45, y + r * 0.25); P.quadraticCurveTo(x, y - r * 0.45, x + r * 0.45, y + r * 0.25);
    P.lineTo(x + r * 0.8, y + r * 1.3); P.quadraticCurveTo(x, y + r * 1.05, x - r * 0.8, y + r * 1.3); P.closePath();
    P.moveTo(x + r * 0.17, y + r * 1.45); P.arc(x, y + r * 1.45, r * 0.17, 0, TAU);
  } else if (style === 'bud') {
    P.moveTo(x + r * 0.6, y); P.arc(x, y, r * 0.6, 0, TAU);
  } else if (sh < 0.33) {
    for (let i = 0; i < n; i++) { const a = rot + i * TAU / n, c = Math.cos(a), s = Math.sin(a); P.moveTo(x + c * r * 0.3, y + s * r * 0.3); P.lineTo(x + c * r, y + s * r); }
  } else if (sh < 0.7) {
    for (let i = 0; i < n; i++) {
      const a = rot + i * TAU / n, w = PI / n;
      P.moveTo(x, y);
      P.quadraticCurveTo(x + Math.cos(a - w) * r * 1.3, y + Math.sin(a - w) * r * 1.3, x + Math.cos(a) * r, y + Math.sin(a) * r);
      P.quadraticCurveTo(x + Math.cos(a + w) * r * 1.3, y + Math.sin(a + w) * r * 1.3, x, y);
    }
  } else {
    P.moveTo(x + r, y); P.arc(x, y, r, 0, TAU);
    for (let i = 0; i < n; i++) { const a = rot + i * TAU / n; P.moveTo(x + Math.cos(a) * r * 0.35, y + Math.sin(a) * r * 0.35); P.lineTo(x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8); }
  }
}
const STYLE = { kristal: 'poly', can: 'bell', balon: 'bud' };

function build(p) {
  const pl = p._plan || (p._plan = plan(p)), g = p.g, sg = pl.segs, n = sg.length, fam = p.fam;
  const s = clamp(p.grow / 0.7, 0, 1), old = clamp((p.grow - 1) / (END - 1), 0, 1);
  const fade = fam === 'can' ? 0.35 : 0.85;
  const bloom = clamp((p.grow - 0.66) / 0.08, 0, 1) * (1 - fade * clamp((p.grow - 0.86) / 0.08, 0, 1));
  const ripe = clamp((p.grow - 0.84) / 0.12, 0, 1);
  const X0 = new Float32Array(n), Y0 = new Float32Array(n), X1 = new Float32Array(n), Y1 = new Float32Array(n), A = new Float32Array(n), on = new Uint8Array(n);
  const PA = new Path2D(), PB = new Path2D(), PL = new Path2D(), PF = new Path2D(), PR = new Path2D(), PC = new Path2D();
  const dk = (DROOP[fam] || 0.05) * (0.3 + g.sarkik), od = old * 0.12, Z = SIZE[fam] || 1.5, Zs = Math.sqrt(Z);
  let x0 = -6, x1 = 6, y0 = -6;
  const bx = (x, y, m = 0) => { if (x - m < x0) x0 = x - m; if (x + m > x1) x1 = x + m; if (y - m < y0) y0 = y - m; };
  for (let i = 0; i < n; i++) {
    const q = sg[i], f = clamp((s - q.b) / q.sp, 0, 1);
    if (f <= 0 || (q.par >= 0 && !on[q.par])) continue;
    on[i] = 1;
    let sx, sy, a;
    if (q.par < 0) { sx = q.ox * Z * (0.4 + 0.6 * s); sy = 0; a = -PI / 2 + q.ang; }
    else { const r = q.par; sx = X0[r] + (X1[r] - X0[r]) * q.at; sy = Y0[r] + (Y1[r] - Y0[r]) * q.at; a = q.abs ? q.ang : A[r] + q.ang; }
    a += (dk * (1 + q.d * 0.6) * s + od) * Math.cos(a);
    const len = q.len * Z * f * (0.55 + 0.45 * s), ex = sx + Math.cos(a) * len, ey = Math.min(sy + Math.sin(a) * len, -1);
    X0[i] = sx; Y0[i] = sy; X1[i] = ex; Y1[i] = ey; A[i] = a;
    const P = q.w >= 1.8 ? PA : PB; P.moveTo(sx, sy); P.lineTo(ex, ey); bx(ex, ey);
  }
  // leaves
  let lc = 0, lx = 0, ly = 0, lr = 0;
  const lAng = fam === 'sarmasik' ? 1.1 : 0.7 + g.aci * 0.4;
  for (const lf of pl.leaves) {
    const i = lf.seg; if (!on[i] || s < lf.b || lf.fall < old * 1.1) continue;
    const k = clamp((s - lf.b) / 0.12, 0, 1), x = X0[i] + (X1[i] - X0[i]) * lf.at, y = Y0[i] + (Y1[i] - Y0[i]) * lf.at;
    let a = A[i] + lf.side * lAng; a += old * 0.7 * Math.cos(a);
    leafPath(PL, x, y, a, lf.size * k * Zs, g.yaprak, fam);
    lc++; lx += x; ly += y; bx(x, y, lf.size);
  }
  const can = lc ? { x: lx / lc, y: ly / lc, r: 0 } : null;
  if (can) { for (const lf of pl.leaves) { const i = lf.seg; if (on[i]) lr = Math.max(lr, Math.hypot(X1[i] - can.x, Y1[i] - can.y)); } can.r = clamp(lr * 0.6, 16, 46); }
  // flowers, bells
  const gl = [], fr = [], caps = [], bells = [], style = STYLE[fam] || 'petal';
  const FR = Zs * (fam === 'can' ? 4 + g.cicekY * 4 : fam === 'kristal' ? 3 + g.cicekY * 5 : 2.5 + g.cicekY * 5);
  const pc = 3 + Math.round(g.cicekB * 5);
  if (bloom > 0.02) for (let j = 0; j < pl.flw.length; j++) {
    const i = pl.flw[j]; if (!on[i]) continue;
    const x = X1[i], y = Y1[i], r = FR * (fam === 'can' ? 0.4 + 0.6 * bloom : bloom);
    flowerPath(PF, style, x, y, r, pc, g.cicekS, j * 2.4 + A[i]);
    const cy = style === 'bell' ? y + r * 0.8 : y;
    gl.push(x, cy, r, 0); bx(x, cy, r);
    if (style === 'bell') bells.push({ x, y: cy, r: r * 0.9 });
  }
  // fruits
  const RR = Zs * (fam === 'balon' ? 6 + g.cicekY * 7 : 2.2 + g.cicekY * 2.5);
  if (ripe > 0 && fam !== 'mantar') for (let j = 0; j < pl.frt.length; j++) {
    const i = pl.frt[j]; if (!on[i] || (p.eaten >> j) & 1) continue;
    const r = RR * (0.35 + 0.65 * ripe);
    let x = X1[i], y = Y1[i] + r + 1;
    if (fam === 'balon') { y = Y1[i] - r - 6 - r * 0.6; PB.moveTo(X1[i], Y1[i]); PB.quadraticCurveTo(x + 4, y + r + 4, x, y + r); }
    PR.moveTo(x + r, y); PR.arc(x, y, r, 0, TAU);
    fr.push({ i: j, x, y, r }); gl.push(x, y, r, 1); bx(x, y, r);
  }
  // mushroom caps (+ glowing spots, + spore beads as fruit)
  for (let j = 0; j < pl.caps.length; j++) {
    const cp = pl.caps[j], i = cp.seg; if (!on[i]) continue;
    const k = clamp((s - cp.b) / 0.35, 0, 1); if (k <= 0) continue;
    const r = cp.r * Z * k * (1 - old * 0.15), x = X1[i], y = Y1[i], hh = r * (0.35 + g.yaprak * 0.65);
    PC.moveTo(x - r, y); PC.bezierCurveTo(x - r, y - hh * 1.33, x + r, y - hh * 1.33, x + r, y); PC.quadraticCurveTo(x, y + r * 0.28, x - r, y);
    for (let m = -1; m <= 1; m++) { PB.moveTo(x, y + r * 0.1); PB.lineTo(x + m * r * 0.6, y + r * 0.05); }
    caps.push({ x, y: y + r * 0.35, r: r * 0.95, top: y - hh });
    gl.push(x, y - hh * 0.4, r, 2); bx(x, y - hh, r);
    if (bloom > 0.02) for (let m = 0; m < 3; m++) {
      const a = -PI * (0.25 + 0.25 * m), sx = x + Math.cos(a) * r * 0.62, sy = y + Math.sin(a) * hh * 0.75, rr = r * 0.13 * bloom + 0.5;
      PF.moveTo(sx + rr, sy); PF.arc(sx, sy, rr, 0, TAU); gl.push(sx, sy, rr * 1.5, 0);
    }
    if (ripe > 0 && pl.frt.includes(j) && !((p.eaten >> j) & 1)) {
      const rr = (2 + g.cicekY * 2.5) * (0.35 + 0.65 * ripe), fy = y - hh - rr - 1;
      PR.moveTo(x + rr, fy); PR.arc(x, fy, rr, 0, TAU); fr.push({ i: j, x, y: fy, r: rr }); gl.push(x, fy, rr, 1);
    }
  }
  // swing anchor & top
  const H = -y0; let anch = null, best = -1, top = [0, y0];
  for (let i = 0; i < n; i++) {
    if (!on[i]) continue;
    if (Y1[i] <= top[1] + 0.01) top = [X1[i], Y1[i]];
    if (sg[i].d >= 1 && -Y1[i] > 0.4 * H && -Y1[i] < 0.9 * H) { const sc = Math.abs(X1[i]) + 0.3 * -Y1[i]; if (sc > best) { best = sc; anch = [X1[i], Y1[i]]; } }
  }
  return { PA, PB, PL, PF, PR, PC, gl, fr, caps, bells, ext: { x0, x1, y0 }, top, anch, can, bloom, ripe, old, s, lc };
}
function geoOf(p) {
  const key = Math.round(p.grow * 70) * 8192 + (p.eaten & 8191);
  if (!p._geo || p._gk !== key) { p._geo = build(p); p._gk = key; }
  return p._geo;
}
const wpt = (p, x, y) => [p.x + x + (p._sh || 0) * y, p.by + y];   // local → world (with current sway)

// ---------------------------------------------------------------- plants life
function newPlant(fam, x, g, h, o = {}) {
  const p = { id: ++G.nextId, fam, x, g, h: ((h % 360) + 360) % 360, grow: o.grow ?? 0.02, water: o.water ?? 0.7,
    love: o.love || 0, gen: o.gen || 0, s: o.s ?? (Math.random() * 1e9 | 0), eaten: o.eaten || 0, die: o.die || 0,
    ph: Math.random() * TAU, _sh: 0, _push: 0, _warm: 0 };
  p.by = ground(x); p.wet = wetness(x); p.st = stageOf(p.grow);
  plants.push(p); return p;
}
function spaceOk(x, fam, ignore) {
  const need = fam === 'mantar' ? 30 : 46;
  for (const q of plants) if (q !== ignore && !q.die && Math.abs(q.x - x) < (q.fam === 'mantar' ? Math.min(need, 30) : need)) return false;
  if (BT.land && BT.land.busy(x - 20, x + 20, 'garden') > 0) return false;
  return !underwater(x);
}
function findSpot(cx, range, fam) {
  let best = null, bs = -1;
  for (let i = 0; i < 14; i++) {
    const x = cx + (Math.random() * 2 - 1) * range; if (!spaceOk(x, fam)) continue;
    const sc = 1 + wetness(x) * 0.8 - Math.abs(x - cx) / range * 0.5 + Math.random() * 0.3;
    if (sc > bs) { bs = sc; best = x; }
  }
  return best;
}
function pickFam() { return softPick(G.fams, famW) || 'agac'; }
function pickParent(x, R = 800) {
  const c = plants.filter(p => !p.die && p.st >= 3 && Math.abs(p.x - x) < R);
  return softPick(c, p => famW(p.fam) * (1 + Math.min(p.love, 8) * 0.7) * (p.st >= 4 ? 1.3 : 1));
}
function weakest(x, keep) {
  let w = null, ws = Infinity;
  for (const p of plants) {
    if (p.die || p === keep || Math.abs(p.x - x) > 700) continue;
    const sc = p.love * 1.5 + (p.st <= 2 ? 1 : 0) - (p.st >= 6 ? 1 : 0) - (p.grow > 0.9 ? 0.3 : 0) + Math.log(famW(p.fam)) * 0.5 + Math.random() * 0.2;
    if (sc < ws) { ws = sc; w = p; }
  }
  return w;
}
function emitBuilt(p) { BT.bus.emit('built', { kind: 'plant', id: p.id, x: p.x, y: p.by, hue: p.h, fam: p.fam }); }
// a child of a parent (or a wild seed of fam) at x
function sow(x, par, fam, o = {}) {
  fam = par ? par.fam : (fam || pickFam());
  let g;
  const left = LOCKED.filter(f => !G.fams.includes(f));
  if (left.length && W.age - G.lastUnlock > 300 && Math.random() < 0.1) { fam = left[0]; unlock(fam); g = randGenome(fam); }  // sport
  else if (par) {
    const mate = Math.random() < 0.2 ? softPick(plants.filter(q => q !== par && q.fam === par.fam && !q.die && q.st >= 3), q => 1 + q.love) : null;
    g = mutateG(par.g, mate?.g);
  } else g = randGenome(fam);
  const h = par ? mixHue(par.h, cHue(), 0.25) + gauss() * 10 : cHue() + gauss() * 25;
  const p = newPlant(fam, x, g, h, { gen: par ? par.gen + 1 : 0, ...o });
  emitBuilt(p);
  return p;
}
function unlock(fam, x) {
  if (G.fams.includes(fam)) return false;
  G.fams.push(fam); G.lastUnlock = W.age;
  BT.bus.emit('unlock', { id: 'bitki:' + fam });
  if (x != null && alive().length < MAXP) { const sx = findSpot(x, 120, fam); if (sx != null) { const p = sow(sx, null, fam); ev(p, 0.8); } }
  return true;
}

// ---------------------------------------------------------------- particles (drops, sparks, petals, spores, seeds)
const parts = G.parts;
function puff(x, y, n, h, kind, sp = 60, pl) {
  for (let i = 0; i < n && parts.length < 240; i++) {
    const a = Math.random() * TAU, v = sp * (0.3 + Math.random() * 0.7);
    parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (kind === 3 ? 20 : 0), t: 0, life: kind === 1 ? 4 : 0.8 + Math.random() * (kind === 2 ? 2.5 : 1.2), h, k: kind, ph: Math.random() * TAU, pl });
  }
}
function waterAround(x, amt) { for (const q of plants) if (!q.die && Math.abs(q.x - x) < 44) { q.water = Math.min(1, q.water + amt); q.grow += amt * 0.02; } }
function updateParts(dt, wind) {
  for (let i = parts.length - 1; i >= 0; i--) {
    const q = parts[i]; q.t += dt;
    if (q.k === 1 || q.k === 4) {                        // drop / seed: falls, lands
      q.vy += 700 * dt; q.vx *= 1 - dt; q.x += q.vx * dt; q.y += q.vy * dt;
      const gy = ground(q.x);
      if (q.y >= gy - 1) {
        if (q.k === 1) { waterAround(q.x, 0.16); puff(q.x, gy - 2, 3, 200, 0, 40); }
        else if (q.pl && alive().length < MAXP && spaceOk(q.x, q.pl.fam)) { const p = sow(q.x, q.pl, q.pl.fam); puff(q.x, gy - 3, 5, p.h, 0, 30); }
        parts.splice(i, 1); continue;
      }
    } else if (q.k === 2) {                              // petal / leaf: sways down
      q.vy += (30 - q.vy) * dt; q.vx += (wind * 40 - q.vx) * dt; q.x += (q.vx + Math.sin(q.t * 3 + q.ph) * 25) * dt; q.y += q.vy * dt;
      if (q.y > ground(q.x)) q.t = q.life;
    } else { q.vx *= 1 - 2 * dt; q.vy *= 1 - 2 * dt; if (q.k === 3) q.vy -= 12 * dt; q.x += (q.vx + wind * 12) * dt; q.y += q.vy * dt; }
    if (q.t >= q.life) parts.splice(i, 1);
  }
}

// ---------------------------------------------------------------- glow sprites
const sprites = {};
function spr(h) {
  const k = ((Math.round(h / 10) % 36) + 36) % 36;
  if (sprites[k]) return sprites[k];
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, `hsla(${k * 10},100%,80%,1)`); gr.addColorStop(0.25, `hsla(${k * 10},95%,62%,0.45)`); gr.addColorStop(1, `hsla(${k * 10},90%,50%,0)`);
  x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
  return (sprites[k] = c);
}

// ---------------------------------------------------------------- update
let windNow = 0, nightNow = 0.4, glowMul = 1, swayMul = 1;
function update(dt) {
  const t = W.t, c = BT.creature, L = BT.learn;
  windNow = BT.sky?.wind?.() ?? (noise1(t * 0.07, 3) - 0.5) * 0.8;
  const rain = BT.sky?.rain?.() ?? 0, light = BT.sky?.light?.() ?? 0.4;
  nightNow = clamp(1 - light * 1.5, 0, 1);
  glowMul = 0.7 + 0.8 * U(L.expr('bitki:parilti', 0));
  swayMul = 0.5 + U(L.expr('bitki:salinim', 0));
  if (plants.length) { const p = plants[G.rr++ % plants.length]; p.by = ground(p.x); }   // refresh ground lazily
  const n0 = alive().length;
  for (let i = plants.length - 1; i >= 0; i--) {
    const p = plants[i], g = p.g;
    p._warm = (p._warm || 0) * Math.exp(-dt * 3);
    // sway: wind lean + oscillation (shear), a push when the creature brushes through
    p._push *= Math.exp(-dt * 2); p._ring = (p._ring || 0) * Math.exp(-dt * 2);
    if (Math.abs(c.x - p.x) < 26 && c.y > p.by - 140 && c.y < p.by) p._push = clamp(p._push + Math.sign(c.vx || 1) * dt * 0.06, -0.18, 0.18);
    const osc = Math.sin(t * (1.1 + p.ph * 0.1) + p.ph) * (0.25 + Math.abs(windNow)) + Math.sin(t * 2.7 + p.ph * 2) * 0.15 + Math.sin(t * 9 + p.ph) * p._ring;
    p._sh = -(windNow * 0.16 + osc * 0.05) * (FLEX[p.fam] || 1) * swayMul + (p._pull || 0) + p._push;
    if (p.die) {
      p.die += dt / 5;
      if (Math.random() < dt * 3 && p._geo) { const [x, y] = wpt(p, p._geo.top[0] * Math.random(), p._geo.top[1] * Math.random()); puff(x, y, 1, p.h, 2, 10); }
      if (p.die >= 1) { plants.splice(i, 1); BT.bus.emit('removed', { kind: 'plant', id: p.id }); }
      continue;
    }
    // growth: water, wetness, rain, light
    p.water = clamp(p.water - dt / 220 + rain * dt * 0.08, 0, 1);
    const life = lerp(280, 640, g.omur) / lerp(0.75, 1.4, g.hiz);
    p.grow += dt * (END / life) * (0.45 + 0.45 * p.water + 0.35 * p.wet + 0.4 * rain) * (0.85 + 0.3 * light) * (BT.season?.grow?.() ?? 1);
    const st = stageOf(p.grow);
    if (st !== p.st) {
      p.st = st;
      const gm = p._geo, d = { x: p.x, y: p.by + (gm ? gm.top[1] : -20), hue: p.h, id: p.id, fam: p.fam, stage: STAGES[st] };
      const vis = BT.view.visible(p.x - 60, p.x + 60, 0);
      if (st >= 1 && st <= 3) BT.bus.emit('grow', d);
      else if (st === 4) { BT.bus.emit('bloom', d); if (vis) ev(p, 0.6); }
      else if (st === 5) { BT.bus.emit('fruit', d); if (vis) ev(p, 0.4); }
      else if (st === 6 && vis && p._geo) for (let k = 0; k < p._geo.gl.length; k += 4) if (p._geo.gl[k + 3] === 0) { const [x, y] = wpt(p, p._geo.gl[k], p._geo.gl[k + 1]); puff(x, y, 1, p.h + (g.cicekR - 0.5) * 200, 2, 15); }
    }
    if (p.grow >= END) {                                   // old age: fade, maybe drop a seed
      p.die = 0.001;
      if (Math.random() < 0.3 + 0.5 * Math.tanh(p.love / 3) || n0 < 3) {
        const x = findSpot(p.x, 170, p.fam);
        if (x != null && n0 < MAXP) parts.push({ x: p.x, y: p.by + (p._geo ? p._geo.top[1] * 0.6 : -20), vx: (x - p.x) * 1.2, vy: -180, t: 0, life: 6, h: p.h, k: 4, ph: 0, pl: p });
      }
      continue;
    }
    // floating seed balloons detach when ripe
    if (p.fam === 'balon' && p.grow > 0.97 && G.floaters.length < 8 && Math.random() < dt * 0.06) {
      const gm = geoOf(p), f = gm.fr[Math.floor(Math.random() * gm.fr.length)];
      if (f) { const [x, y] = wpt(p, f.x, f.y); p.eaten |= 1 << f.i; G.floaters.push({ x, y, r: f.r, h: p.h, t: 0, life: 14 + Math.random() * 10, ph: Math.random() * TAU, pl: p }); }
    }
    // bells chime in strong wind
    if (p.fam === 'can' && p.st >= 4 && Math.abs(windNow) > 0.5 && Math.random() < dt * 0.12 * Math.abs(windNow) && BT.view.visible(p.x, p.x, 0)) {
      p._ring = 0.4; BT.bus.emit('bell', { x: p.x, y: p.by - 40, hue: p.h, soft: true });
    }
    // night spores from glowing mushrooms
    if (p.fam === 'mantar' && nightNow > 0.4 && p.st >= 3 && Math.random() < dt * 0.6 * g.isik && p._geo?.caps.length) {
      const cp = p._geo.caps[Math.floor(Math.random() * p._geo.caps.length)], [x, y] = wpt(p, cp.x, cp.top);
      puff(x, y, 1, p.h + 40, 3, 12);
    }
  }
  for (let i = G.floaters.length - 1; i >= 0; i--) {
    const f = G.floaters[i]; f.t += dt;
    f.x += (windNow * 35 + Math.sin(f.t * 0.8 + f.ph) * 10) * dt; f.y += (-16 + Math.sin(f.t * 1.3 + f.ph) * 6) * dt;
    if (f.t > f.life) {
      puff(f.x, f.y, 8, f.h, 0, 50);
      if (Math.random() < 0.45) parts.push({ x: f.x, y: f.y, vx: 0, vy: 0, t: 0, life: 9, h: f.h, k: 4, ph: 0, pl: f.pl });
      G.floaters.splice(i, 1);
    }
  }
  updateParts(dt, windNow);
}

// ---------------------------------------------------------------- draw
function drawPlant(ctx, p, t) {
  const gm = geoOf(p), g = p.g, warm = BT.learn.warm(p);
  const a = (p.die ? 1 - p.die : 1) * Math.min(1, 0.4 + p.grow * 15);
  if (a <= 0.01) return;
  const old = gm.old, em = nightNow * clamp((g.isik - 0.3) / 0.7, 0, 1) * glowMul;
  const h = warm ? 33 : p.h, sat = warm ? 100 : Math.round(85 - old * 40), lgt = Math.round(64 - old * 14 + em * 10);
  const fh = warm ? 38 : p.h + (g.cicekR - 0.5) * 200 + (p.fam === 'kristal' ? t * 25 : 0);
  const lh = warm ? 28 : p.h + (g.yaprakR - 0.5) * 120;
  ctx.save(); ctx.translate(p.x, p.by); ctx.transform(1, 0, p._sh, 1, 0, 0); ctx.globalAlpha = a;
  if (p.grow < TH[0]) {                                   // a seed in the ground
    const pu = 0.6 + 0.4 * Math.sin(t * 3 + p.ph);
    ctx.drawImage(spr(h), -8 * pu, -10 - 8 * pu, 16 * pu, 16 * pu);
    ctx.fillStyle = `hsla(${h},${sat}%,75%,0.9)`; ctx.beginPath(); ctx.ellipse(0, -2, 2.6, 1.8, 0.3, 0, TAU); ctx.fill();
    ctx.restore(); return;
  }
  // emission halo (glowing species at night)
  if (em > 0.05 && gm.s > 0.3) {
    const cx = gm.can ? gm.can.x : gm.top[0] * 0.5, cy = gm.can ? gm.can.y : gm.top[1] * 0.5, R = Math.max(30, -gm.ext.y0 * 0.7);
    ctx.globalAlpha = a * 0.22 * em; ctx.drawImage(spr(fh), cx - R, cy - R, 2 * R, 2 * R); ctx.globalAlpha = a;
  }
  // branches: soft & wide, then thin & bright
  ctx.strokeStyle = `hsla(${h},${sat}%,55%,${0.12 + 0.12 * em})`;
  ctx.lineWidth = 7; ctx.stroke(gm.PA); ctx.lineWidth = 4.5; ctx.stroke(gm.PB);
  ctx.strokeStyle = `hsla(${h},${sat}%,${lgt}%,0.85)`;
  ctx.lineWidth = 2; ctx.stroke(gm.PA); ctx.lineWidth = 1.1; ctx.stroke(gm.PB);
  if (gm.lc) {
    ctx.fillStyle = `hsla(${lh},${sat}%,45%,${0.16 + 0.1 * em})`; ctx.fill(gm.PL);
    ctx.strokeStyle = `hsla(${lh},${sat}%,${lgt}%,0.55)`; ctx.lineWidth = 1; ctx.stroke(gm.PL);
  }
  if (gm.caps.length) {
    ctx.fillStyle = `hsla(${fh},${sat}%,50%,${0.18 + 0.3 * em})`; ctx.fill(gm.PC);
    ctx.strokeStyle = `hsla(${fh},${sat}%,60%,0.2)`; ctx.lineWidth = 6; ctx.stroke(gm.PC);
    ctx.strokeStyle = `hsla(${fh},${sat}%,72%,0.9)`; ctx.lineWidth = 1.5; ctx.stroke(gm.PC);
  }
  // glows (flowers, fruits, caps)
  const gl = gm.gl, sF = spr(fh), sR = spr(fh + 30 - (1 - gm.ripe) * 90), gk = (1 + em * 1.4) * glowMul;
  for (let k = 0; k < gl.length; k += 4) {
    const ty = gl[k + 3], R = gl[k + 2] * (ty === 2 ? 2.2 : 3.2) * gk;
    ctx.globalAlpha = a * (ty === 0 ? 0.55 * Math.max(gm.bloom, 0.3) : ty === 1 ? 0.45 : 0.25 * (0.4 + em));
    ctx.drawImage(ty === 1 ? sR : sF, gl[k] - R, gl[k + 1] - R, 2 * R, 2 * R);
  }
  ctx.globalAlpha = a;
  if (gm.bloom > 0.02) {
    ctx.strokeStyle = `hsla(${fh},${sat}%,62%,0.25)`; ctx.lineWidth = 3.5; ctx.stroke(gm.PF);
    ctx.strokeStyle = `hsla(${fh},${sat}%,80%,0.95)`; ctx.lineWidth = 1.1; ctx.stroke(gm.PF);
  }
  if (gm.fr.length) {
    const rh = warm ? 40 : fh + 30 - (1 - gm.ripe) * 90;
    ctx.fillStyle = `hsla(${rh},${sat}%,${55 + 15 * gm.ripe}%,${p.fam === 'balon' ? 0.22 : 0.7})`; ctx.fill(gm.PR);
    ctx.strokeStyle = `hsla(${rh},${sat}%,78%,0.85)`; ctx.lineWidth = 1; ctx.stroke(gm.PR);
  }
  ctx.restore();
}
function hidePath(H, t) {
  const P = new Path2D(), r = mulberry32(H.seed);
  for (let i = 0; i < 26; i++) {
    const a = r() * TAU, d = H.r * (0.1 + r() * 0.7), x = H.x + Math.cos(a) * d, y = H.y + Math.sin(a) * d * 0.8;
    leafPath(P, x, y, a + Math.sin(t * 2 + i) * 0.15 + H.shake * Math.sin(t * 30 + i), H.r * (0.55 + r() * 0.35) * H.a, 0.7, '');
  }
  return P;
}
function draw(ctx, layer) {
  const t = W.t, V = BT.view, top = V.top() - 40, bot = V.bottom() + 40;
  ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (layer === 'plants') {
    for (const p of plants) {
      const e = p._geo ? p._geo.ext : null, x0 = p.x + (e ? e.x0 - 30 : -220), x1 = p.x + (e ? e.x1 + 30 : 220);
      if (!V.visible(x0, x1, 0) || p.by < top || p.by + (e ? e.y0 : -400) > bot) continue;
      drawPlant(ctx, p, t);
    }
    if (G.rope) {                                           // the vine the creature swings on
      const c = BT.creature, [ax, ay] = wpt(G.rope.p, G.rope.x, G.rope.y);
      ctx.strokeStyle = `hsla(${G.rope.p.h},85%,60%,0.2)`; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(c.x, c.y); ctx.stroke();
      ctx.strokeStyle = `hsla(${G.rope.p.h},90%,75%,0.9)`; ctx.lineWidth = 1.3; ctx.stroke();
    }
    return;
  }
  // front: particles, floating seed balloons, carried things, hiding leaves
  for (const q of parts) {
    if (q.x < V.left() - 20 || q.x > V.right() + 20) continue;
    const k = 1 - q.t / q.life, R = q.k === 1 ? 4 : q.k === 4 ? 5 : q.k === 2 ? 3.5 : 6;
    ctx.globalAlpha = q.k === 1 || q.k === 4 ? 0.9 : k * 0.8;
    ctx.drawImage(spr(q.k === 1 ? 195 : q.h), q.x - R, q.y - R, 2 * R, 2 * R);
    if (q.k === 2) { ctx.strokeStyle = `hsla(${q.h},85%,70%,${k * 0.8})`; ctx.lineWidth = 1; ctx.beginPath(); const a = q.t * 2 + q.ph; ctx.moveTo(q.x - Math.cos(a) * 3, q.y - Math.sin(a) * 3); ctx.lineTo(q.x + Math.cos(a) * 3, q.y + Math.sin(a) * 3); ctx.stroke(); }
  }
  ctx.globalAlpha = 1;
  for (const f of G.floaters) {
    if (f.x < V.left() - 30 || f.x > V.right() + 30) continue;
    const r = f.r * (1 + 0.06 * Math.sin(t * 3 + f.ph)), k = Math.min(1, (f.life - f.t) * 2);
    ctx.globalAlpha = 0.35 * k; ctx.drawImage(spr(f.h), f.x - r * 2.5, f.y - r * 2.5, r * 5, r * 5); ctx.globalAlpha = k;
    ctx.strokeStyle = `hsla(${f.h},90%,75%,0.8)`; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(f.x, f.y, r, 0, TAU); ctx.moveTo(f.x, f.y + r); ctx.quadraticCurveTo(f.x + Math.sin(t * 2 + f.ph) * 6, f.y + r + 8, f.x - 2, f.y + r + 16); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  const c = BT.creature;
  if (G.carry) {
    const n = G.carry.k === 'drops' ? G.carry.n : 1;
    for (let i = 0; i < n; i++) {
      const a = t * 3 + i * TAU / n, x = c.x + Math.cos(a) * 22, y = c.y + Math.sin(a) * 22 * 0.6 + 6, R = (G.carry.k === 'drops' ? 5 : 7) * (G.carry.a ?? 1);
      ctx.drawImage(spr(G.carry.k === 'drops' ? 195 : G.carry.h), x - R, y - R, 2 * R, 2 * R);
    }
  }
  const H = G.hide;
  if (H && H.a > 0.01) {
    const P = hidePath(H, t);
    ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = `rgba(7,8,15,${0.9 * H.a})`; ctx.fill(P);
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = `hsla(${H.h},80%,45%,${0.12 * H.a})`; ctx.fill(P);
    ctx.strokeStyle = `hsla(${H.h},85%,66%,${0.7 * H.a})`; ctx.lineWidth = 1.1; ctx.stroke(P);
  }
}

// ---------------------------------------------------------------- physics: bouncy mushroom caps, ringing bells
function collider(b) {
  for (const p of plants) {
    const gm = p._geo; if (!gm || p.die > 0.5 || (!gm.caps.length && !gm.bells.length)) continue;
    if (b.x < p.x + gm.ext.x0 - 30 || b.x > p.x + gm.ext.x1 + 30 || b.y < p.by + gm.ext.y0 - 40 || b.y > p.by + 5) continue;
    for (const cp of gm.caps) {
      const [cx, cy] = wpt(p, cp.x, cp.y); if (b.y > cy - cp.r * 0.2) continue;
      const vy0 = b.vy, hit = BT.physics.circle(b, cx, cy, cp.r, 0.75, 0.04);
      if (!hit) continue;
      if (b === BT.creature && hit.vn < -40) { b.vy = Math.min(b.vy, -480 - Math.random() * 140); b.vx += hit.nx * 90; G.bounces++; }
      p._push = clamp(p._push + hit.nx * 0.05, -0.2, 0.2);
      b.touched?.({ key: 'bitki:' + p.id, genes: { ['bitki:' + p.fam]: 1 }, target: p, kind: 'plant', x: cx, y: cy - cp.r });
      if (W.t - (p._ht || 0) > 0.2 && Math.abs(vy0) > 60) { p._ht = W.t; BT.bus.emit('hit', { kind: 'plant', x: cx, y: cy - cp.r, hue: p.h, strength: clamp(Math.abs(vy0) / 900, 0.1, 1) }); puff(cx, cy - cp.r, 4, p.h + 40, 3, 50); }
    }
    for (const bl of gm.bells) {
      const [cx, cy] = wpt(p, bl.x, bl.y), hit = BT.physics.circle(b, cx, cy, bl.r, 0.35, 0.05);
      if (!hit) continue;
      p._ring = 1;
      b.touched?.({ key: 'bitki:' + p.id, genes: { ['bitki:' + p.fam]: 1 }, target: p, kind: 'plant', x: cx, y: cy });
      if (W.t - (p._ht || 0) > 0.35) { p._ht = W.t; BT.bus.emit('bell', { x: cx, y: cy, hue: p.h + (p.g.cicekR - 0.5) * 200 }); }
    }
  }
}

// ---------------------------------------------------------------- activities
const near = (x, R, f) => plants.filter(p => !p.die && Math.abs(p.x - x) < R && (!f || f(p)));
const loveW = p => famW(p.fam) * (1 + Math.min(p.love, 8) * 0.6);
const flyAbove = (c, x, y, dt, m) => c.flyTo(x, Math.min(y, ground(x) - c.r - 6), dt, m);

// ek: take a seed from a loved plant, plant its (mutated) child — replacing an old/unloved one when full
BT.addActivity({ id: 'bahce.ek', prior: 0.25, tags: ['yapma', 'bakım'], maxTime: 28,
  score(c) { const n = alive().length; return (n < 3 ? 0.95 : n < MAXP * 0.6 ? 0.5 : 0.22) * cool('bahce.ek', 14); },
  start(c) {
    const home = BT.land ? BT.land.center('bahce') : (c.home ?? c.x), par = pickParent(home, 700), fam = par ? par.fam : pickFam();
    const cx = par ? par.x : home;
    let x = alive().length < MAXP ? findSpot(cx, par ? 220 : 260, fam) : null, victim = null;
    if (x == null) { victim = weakest(cx, par); if (!victim) return null; x = victim.x; }
    return { ph: par ? 'al' : 'tasi', par, fam, x, victim, t: 0, hue: par ? par.h : cHue() };
  },
  update(s, dt) {
    const c = BT.creature; s.t += dt;
    if (s.par && !s.child) ev(s.par, 0.6);
    if (s.ph === 'al') {
      if (s.par.die) { s.ph = 'tasi'; return false; }
      const gm = geoOf(s.par), f = gm.gl.length ? [gm.gl[0], gm.gl[1]] : gm.top, [x, y] = wpt(s.par, f[0], f[1]);
      if (flyAbove(c, x, y - 14, dt)) { s.ph = 'topla'; s.t = 0; }
    } else if (s.ph === 'topla') {
      G.carry = { k: 'seed', h: s.hue, a: clamp(s.t / 1.2, 0.2, 1) };
      if (Math.random() < dt * 12) puff(c.x + (Math.random() - 0.5) * 30, c.y + 18, 1, s.hue, 0, 20);
      if (s.t > 1.3) { s.ph = 'tasi'; s.t = 0; }
    } else if (s.ph === 'tasi') {
      G.carry = { k: 'seed', h: s.hue, a: 1 };
      if (flyAbove(c, s.x, ground(s.x) - 60, dt)) { s.ph = 'ek'; s.t = 0; if (s.victim && !s.victim.die) s.victim.die = 0.001; }
    } else if (s.ph === 'ek') {
      c.mode = 'scripted'; const gy = ground(s.x);
      c.x += (s.x - c.x) * Math.min(1, dt * 6); c.y = lerp(gy - 60, gy - c.r - 3, Math.min(1, s.t / 0.6)) + Math.sin(s.t * 30) * (s.t > 0.6 ? 1.5 : 0);
      if (s.t > 1.0) {
        G.carry = null;
        const p = sow(s.x, s.par && !s.par.die ? s.par : null, s.fam, { water: 0.9 });
        s.child = p; ev(p, 0.8); puff(s.x, gy - 4, 10, p.h, 0, 70);
        s.ph = 'izle'; s.t = 0;
      }
    } else {
      c.mode = 'fly'; if (s.child) ev(s.child, 0.5);
      flyAbove(c, s.x + Math.sin(s.t * 3) * 30, ground(s.x) - 70, dt, 0.5);
      if (s.t > 1.4) return true;
    }
    return false;
  },
  end(s) { G.carry = null; G.cool['bahce.ek'] = W.t; }
});

// sula: dive into the lake and bring drops — or call the rain — or sprinkle its own light
function findWater(x) {
  if (!BT.terrain?.waterAt) return null;
  for (let d = 0; d <= 1000; d += 40) for (const sx of d ? [x - d, x + d] : [x]) { const w = BT.terrain.waterAt(sx); if (w != null && w < ground(sx) - 6) return { x: sx, y: w }; }
  return null;
}
BT.addActivity({ id: 'bahce.sula', prior: 0.15, tags: ['bakım', 'hava'], maxTime: 30,
  score(c) {
    const th = near(c.x, 650, p => p.water < 0.45 && p.st < 6); if (!th.length) return 0;
    return (0.35 + 0.4 * (1 - Math.min(...th.map(p => p.water)))) * cool('bahce.sula', 15);
  },
  start(c) {
    const th = near(c.x, 650, p => p.st < 6); if (!th.length) return null;
    const p = th.reduce((a, b) => (b.water - b.love * 0.05 < a.water - a.love * 0.05 ? b : a));
    const w = findWater(p.x), how = w ? 'gol' : BT.sky?.setRain ? 'yagmur' : 'serp';
    return { p, w, how, ph: 'git', t: 0, n: 0, drop: 0 };
  },
  update(s, dt) {
    const c = BT.creature, p = s.p; s.t += dt; ev(p, 0.5);
    if (p.die) return true;
    const gm = geoOf(p), topY = p.by + Math.min(gm.ext.y0, -30);
    if (s.how === 'gol') {
      if (s.ph === 'git') { if (c.flyTo(s.w.x, s.w.y - 40, dt)) { s.ph = 'dal'; s.t = 0; } }
      else if (s.ph === 'dal') {
        c.mode = 'scripted'; const k = Math.sin(clamp(s.t / 1.2, 0, 1) * PI);
        c.y = s.w.y - 40 + k * 65; c.x = s.w.x + Math.sin(s.t * 4) * 6;
        if (!s.splash && s.t > 0.3) { s.splash = 1; puff(s.w.x, s.w.y, 12, 195, 0, 110); BT.bus.emit('hit', { kind: 'water', x: s.w.x, y: s.w.y, hue: 195, strength: 0.5 }); }
        if (s.t > 0.6) G.carry = { k: 'drops', n: 5 };
        if (s.t > 1.2) { c.mode = 'fly'; s.ph = 'tasi'; s.t = 0; }
      } else if (s.ph === 'tasi') { if (flyAbove(c, p.x, topY - 30, dt)) { s.ph = 'dok'; s.t = 0; } }
      else {
        c.flyTo(p.x + Math.sin(s.t * 4) * 18, topY - 30, dt, 0.4);
        s.drop -= dt;
        if (G.carry && s.drop <= 0) { s.drop = 0.18; parts.push({ x: c.x, y: c.y + 8, vx: (Math.random() - 0.5) * 30, vy: 20, t: 0, life: 4, h: 195, k: 1, ph: 0 }); if (--G.carry.n <= 0) G.carry = null; }
        if (!G.carry && s.t > 2) return true;
      }
    } else {
      if (s.ph === 'git') { if (flyAbove(c, p.x, topY - 80, dt)) { s.ph = 'dans'; s.t = 0; } return false; }
      const a = s.t * 4; flyAbove(c, p.x + Math.cos(a) * 40, topY - 80 + Math.sin(a) * 18, dt, 0.8);
      if (Math.random() < dt * 14) puff(c.x, c.y, 1, s.how === 'yagmur' ? 200 : cHue(), 0, 30);
      if (s.how === 'yagmur' && !s.called && s.t > 1) { s.called = 1; BT.sky.setRain(0.75, 12); }
      if (s.how === 'serp' && Math.random() < dt * 8) parts.push({ x: c.x, y: c.y + 8, vx: (p.x - c.x) * 0.8 + (Math.random() - 0.5) * 30, vy: 10, t: 0, life: 4, h: 195, k: 1, ph: 0 });
      if (s.t > 3.2) { if (s.how === 'yagmur') for (const q of near(p.x, 300)) q.water = Math.min(1, q.water + 0.3); return true; }
    }
    return false;
  },
  end(s) { G.carry = null; G.cool['bahce.sula'] = W.t; }
});

// ye: eat a ripe fruit — joy; sometimes its seed falls and sprouts
BT.addActivity({ id: 'bahce.ye', prior: 0.2, tags: ['bakım', 'oyun'], maxTime: 16,
  score(c) { return G.api.fruitsNear(c.x, 650).some(f => f.ripe > 0.9) ? (0.35 + 0.45 * (1 - (c.mood?.joy ?? 0.5))) * cool('bahce.ye', 12) : 0; },
  start(c) {
    const fs = G.api.fruitsNear(c.x, 650).filter(f => f.ripe > 0.9);
    const f = softPick(fs, f => loveW(f.plant) / (1 + Math.abs(f.x - c.x) / 300));
    return f ? { p: f.plant, i: f.i, ph: 'git', t: 0 } : null;
  },
  update(s, dt) {
    const c = BT.creature, p = s.p; s.t += dt; ev(p, 0.6);
    if (p.die || (p.eaten >> s.i) & 1) return s.ph === 'mutlu' ? s.t > 1.2 : true;
    const f = geoOf(p).fr.find(q => q.i === s.i); if (!f) return true;
    const [x, y] = wpt(p, f.x, f.y);
    if (s.ph === 'git') { if (flyAbove(c, x, y - 6, dt)) { s.ph = 'ye'; s.t = 0; } }
    else if (s.ph === 'ye') {
      c.mode = 'scripted'; c.x = x + Math.sin(s.t * 22) * 2.5; c.y = Math.min(y - 8 + Math.cos(s.t * 18) * 1.5, ground(x) - c.r);
      if (Math.random() < dt * 10) puff(x, y, 1, p.h + 60, 0, 35);
      if (s.t > 1.4) {
        p.eaten |= 1 << s.i; c.mode = 'fly';
        if (c.mood) c.mood.joy = clamp((c.mood.joy ?? 0.5) + 0.15, 0, 1);
        BT.creatureLook?.express?.('joy', 0.8);
        puff(x, y, 14, p.h + 40, 0, 90);
        BT.bus.emit('hit', { kind: 'fruit', x, y, hue: p.h, strength: 0.35 });
        if (Math.random() < 0.35) parts.push({ x, y, vx: (Math.random() - 0.5) * 160, vy: -60, t: 0, life: 6, h: p.h, k: 4, ph: 0, pl: p });
        s.ph = 'mutlu'; s.t = 0;
      }
    }
    return false;
  },
  end(s) { G.cool['bahce.ye'] = W.t; }
});
// the "mutlu" tail: little loops after eating (fruit is gone, so it's handled before lookups)
const yeA = BT.activities[BT.activities.length - 1], yeU = yeA.update;
yeA.update = (s, dt) => {
  if (s.ph === 'mutlu') { const c = BT.creature; s.t += dt; c.mode = 'fly'; c.flyTo(c.x + Math.cos(s.t * 6) * 40, c.y + Math.sin(s.t * 6) * 40, dt, 0.6); return s.t > 1.3; }
  return yeU(s, dt);
};

// salin: hang from a branch on a glowing vine and swing — then let go
BT.addActivity({ id: 'bahce.salin', prior: 0.2, tags: ['oyun', 'fizik'], maxTime: 16,
  score(c) { return near(c.x, 550, p => p.fam !== 'mantar' && p.grow > 0.5 && geoOf(p).anch).length ? 0.42 * cool('bahce.salin', 18) : 0; },
  start(c) {
    const p = softPick(near(c.x, 550, p => p.fam !== 'mantar' && p.grow > 0.5 && geoOf(p).anch), loveW); if (!p) return null;
    const an = geoOf(p).anch; return { p, x: an[0], y: an[1], ph: 'git', t: 0, L: clamp(-an[1] * 0.45, 40, 80), th: 0, om: 0 };
  },
  update(s, dt) {
    const c = BT.creature, p = s.p; s.t += dt; ev(p, 0.7);
    if (p.die && s.ph !== 'uc') s.ph = 'birak';
    const [ax, ay] = wpt(p, s.x, s.y);
    if (s.ph === 'git') { if (c.flyTo(ax + 14, ay + s.L, dt)) { s.ph = 'sallan'; s.t = 0; s.th = Math.atan2(c.x - ax, c.y - ay); s.om = 0; G.rope = { p, x: s.x, y: s.y }; } }
    else if (s.ph === 'sallan') {
      c.mode = 'scripted';
      const k = 950 / s.L; s.om += (-k * Math.sin(s.th) - s.om * 0.15) * dt;
      if (Math.abs(s.th) < 0.35 && Math.abs(s.th) < 1.25) s.om += Math.sign(s.om || 1) * (Math.abs(s.th) < 1.1 ? 3.2 : 0) * dt;
      s.th += s.om * dt;
      c.x = ax + Math.sin(s.th) * s.L; c.y = ay + Math.cos(s.th) * s.L;
      c.vx = s.om * s.L * Math.cos(s.th); c.vy = -s.om * s.L * Math.sin(s.th); c.heading = Math.atan2(c.vy, c.vx);
      p._pull = Math.sin(s.th) * 0.08;
      if (s.t > 5 && s.th * s.om > 0 && Math.abs(s.th) > 0.5) s.ph = 'birak';
    } else if (s.ph === 'birak') {
      G.rope = null; p._pull = 0; c.launch(c.vx * 1.15, c.vy - 260); puff(c.x, c.y, 8, p.h, 0, 60);
      BT.bus.emit('hit', { kind: 'plant', x: c.x, y: c.y, hue: p.h, strength: 0.4 });
      s.ph = 'uc'; s.t = 0;
    } else if ((s.t > 0.4 && W.t - (c.grounded ?? -9) < 0.15) || s.t > 2.6) return true;
    return false;
  },
  end(s) { G.rope = null; s.p._pull = 0; G.cool['bahce.salin'] = W.t; }
});

// zipla: drop onto a glowing mushroom cap and bounce like a trampoline
BT.addActivity({ id: 'bahce.zipla', prior: 0.2, tags: ['oyun', 'fizik'], maxTime: 12,
  score(c) { return near(c.x, 550, p => p.fam === 'mantar' && p.grow > 0.45 && geoOf(p).caps.some(q => q.r > 7)).length ? 0.42 * cool('bahce.zipla', 18) : 0; },
  start(c) {
    const p = softPick(near(c.x, 550, p => p.fam === 'mantar' && p.grow > 0.45 && geoOf(p).caps.some(q => q.r > 7)), loveW); if (!p) return null;
    const caps = geoOf(p).caps; let ci = 0; caps.forEach((q, i) => { if (q.r > caps[ci].r) ci = i; });
    return { p, ci, ph: 'git', t: 0, b0: 0 };
  },
  update(s, dt) {
    const c = BT.creature, p = s.p; s.t += dt; ev(p, 0.7);
    const cp = geoOf(p).caps[s.ci]; if (!cp || p.die) return true;
    const [x, y] = wpt(p, cp.x, cp.y);
    if (s.ph === 'git') { if (c.flyTo(x, y - 150, dt)) { c.launch(0, 120); s.ph = 'zipla'; s.t = 0; s.b0 = G.bounces; } }
    else {
      if (c.mode !== 'physics') c.launch(c.vx, c.vy);
      c.vx += ((x - c.x) * 5 - c.vx * 1.6) * dt;
      if (G.bounces - s.b0 >= 5 || s.t > 7) { c.mode = 'fly'; return true; }
    }
    return false;
  },
  end(s) { G.cool['bahce.zipla'] = W.t; }
});

// saklambac: hide among the leaves, peek out, burst out
BT.addActivity({ id: 'bahce.saklambac', prior: 0.15, tags: ['oyun'], maxTime: 14,
  score(c) { return near(c.x, 500, p => p.grow > 0.55 && geoOf(p).lc >= 8 && geoOf(p).can).length ? 0.3 * cool('bahce.saklambac', 25) : 0; },
  start(c) {
    const p = softPick(near(c.x, 500, p => p.grow > 0.55 && geoOf(p).lc >= 8 && geoOf(p).can), loveW); if (!p) return null;
    return { p, ph: 'git', t: 0, side: Math.random() < 0.5 ? -1 : 1 };
  },
  update(s, dt) {
    const c = BT.creature, p = s.p; s.t += dt; ev(p, 0.6);
    const cn = geoOf(p).can; if (!cn || p.die) return true;
    const [x, y] = wpt(p, cn.x, cn.y);
    if (s.ph === 'git') {
      if (flyAbove(c, x, y, dt)) { s.ph = 'saklan'; s.t = 0; G.hide = { x, y, r: cn.r + 20, h: p.h + (p.g.yaprakR - 0.5) * 120, a: 0, seed: p.id * 7 + 1, shake: 0.3 }; }
      return false;
    }
    const H = G.hide; if (!H) return true;
    H.x = x; H.y = y;
    if (s.ph === 'saklan') {
      c.mode = 'scripted'; H.a = Math.min(1, H.a + dt * 3); H.shake *= Math.exp(-dt * 3);
      const peek = s.t > 2.2 && s.t < 3.6 ? Math.sin((s.t - 2.2) / 1.4 * PI) : 0;
      c.x = x + s.side * peek * H.r * 0.95; c.y = y + Math.sin(s.t * 1.5) * 2;
      if (peek > 0.9 && !s.peeked) { s.peeked = 1; BT.creatureLook?.express?.('curious', 0.7); }
      if (s.t > 4.6) { s.ph = 'cik'; s.t = 0; H.shake = 1; }
    } else {
      if (!s.out) { s.out = 1; c.launch((Math.random() - 0.5) * 300, -480); for (let i = 0; i < 10; i++) puff(x, y, 1, H.h, 2, 120); BT.creatureLook?.express?.('joy', 0.9); BT.bus.emit('hit', { kind: 'plant', x, y, hue: p.h, strength: 0.3 }); }
      H.a = Math.max(0, H.a - dt * 2);
      if (s.t > 1.2) return true;
    }
    return false;
  },
  end(s) { G.hide = null; G.cool['bahce.saklambac'] = W.t; }
});

// ---------------------------------------------------------------- public API
G.api = BT.garden = {
  STAGES, families: () => G.fams.slice(),
  list: () => plants,
  stage: p => STAGES[p.st] || 'tohum',
  near: (x, r) => near(x, r),
  // ripe-ish fruits within r of x: [{plant, i, x, y, r, ripe}] (world coordinates)
  fruitsNear(x, r) {
    const out = [];
    for (const p of plants) {
      if (p.die || p.grow < 0.84 || Math.abs(p.x - x) > r + 100) continue;
      const gm = geoOf(p);
      for (const f of gm.fr) { const [fx, fy] = wpt(p, f.x, f.y); if (Math.abs(fx - x) <= r) out.push({ plant: p, i: f.i, x: fx, y: fy, r: f.r, ripe: gm.ripe }); }
    }
    return out;
  },
  // plant a seed of `kind` (family; default: the most liked) at x. Uses a loved plant of that family as parent when there is one.
  plantAt(x, kind) {
    if (kind && !G.fams.includes(kind)) return null;
    if (alive().length >= MAXP || !spaceOk(x, kind || 'agac')) return null;
    const fam = kind || pickFam(), par = softPick(plants.filter(p => !p.die && p.fam === fam && p.st >= 3), loveW);
    return sow(x, par, fam);
  },
  unlock: fam => LOCKED.includes(fam) && unlock(fam, BT.creature.x),
  geo: p => geoOf(p)
};

// ---------------------------------------------------------------- module
BT.register({
  name: 'garden', order: 50, layers: ['plants', 'front'],
  init(data, opts) {
    BT.learn.explore('bitki:parilti', 0, 0.4);
    BT.learn.explore('bitki:salinim', 0, 0.4);
    for (const f of BASE.concat(LOCKED)) BT.learn.gene('bitki:' + f, f === 'agac' ? 0.1 : 0);
    BT.physics?.addCollider?.(collider, 'garden');
    BT.land?.provide?.('garden', () => alive().map(p => [p.x - 16, p.x + 16]));
    BT.bus.on('discover', d => {
      if (!d) return;
      if (d.kind === 'tohum') { const nx = LOCKED.find(f => !G.fams.includes(f)); if (nx) unlock(nx, d.x); else if (alive().length < MAXP) { const x = findSpot(d.x ?? BT.creature.x, 140); if (x != null) ev(sow(x, null, G.fams[Math.floor(Math.random() * G.fams.length)]), 0.8); } }
      else if (d.kind === 'kristal') unlock('kristal', d.x);
    });
    BT.bus.on('sculpt', d => { if (d) for (const p of plants) if (Math.abs(p.x - d.x) < (d.w || 60) + 30) { p.by = ground(p.x); p.wet = wetness(p.x); } });
    if (data && Array.isArray(data.p)) {
      G.fams = BASE.concat((data.fams || []).filter(f => LOCKED.includes(f))); G.nextId = data.n || 0; G.lastUnlock = data.lu || 0;
      for (const q of data.p) {
        if (!q || !q.f || typeof q.x !== 'number') continue;
        const g = {}; GENES.forEach((k, i) => { g[k] = clamp(+(q.g?.[i] ?? Math.random()), 0, 1); });
        const p = newPlant(q.f, q.x, g, q.h, { grow: q.gr, water: q.w, love: q.l, gen: q.gn, s: q.s, eaten: q.e, die: q.d });
        p.id = q.id; G.nextId = Math.max(G.nextId, q.id);
      }
      if (BT.land?.moved) { const d = BT.land.center('bahce') - BT.land.center('koy'); for (const p of plants) { p.x += d; p.by = ground(p.x); p.wet = wetness(p.x); } }
      return;
    }
    const cx = BT.land ? BT.land.center('bahce') : (BT.creature.x || 0), h0 = cHue();
    const place = (fam, dx, gr, dh, love = 0) => {
      let x = cx + dx; for (let k = 0; k < 6 && !spaceOk(x, fam); k++) x += (k % 2 ? -1 : 1) * (k + 1) * 18;
      if (!spaceOk(x, fam)) return null;
      return newPlant(fam, x, randGenome(fam), h0 + dh, { grow: gr, water: 0.8, love });
    };
    if (opts?.fresh) { place('agac', 60, 0.08, 0); return; }
    // seeded: a garden already alive around the creature
    place('agac', -150, 0.8, -30, 0.5); place('mantar', -75, 0.76, 60); place('sarmasik', 25, 0.74, 25);
    place('agac', 125, 0.93, 40, 0.3); place('mantar', 205, 0.62, 90); place('agac', 270, 0.36, -60);
    place('sarmasik', -250, 0.9, -80); place('agac', -330, 0.12, 10); place('mantar', 340, 0.5, 120);
  },
  update,
  draw,
  save() {
    return { fams: G.fams.filter(f => LOCKED.includes(f)), n: G.nextId, lu: Math.round(G.lastUnlock),
      p: plants.filter(p => p.die < 0.5).map(p => ({ id: p.id, f: p.fam, x: Math.round(p.x * 10) / 10, h: Math.round(p.h), gr: +p.grow.toFixed(4), w: +p.water.toFixed(2),
        l: +p.love.toFixed(2), gn: p.gen, s: p.s, e: p.eaten, d: p.die ? +p.die.toFixed(2) : 0, g: GENES.map(k => +p.g[k].toFixed(3)) })) };
  }
});
})();
