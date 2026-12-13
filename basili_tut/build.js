/* Basılı Tut — mimar (build.js). Sahibi: Mimar ajanı.
   Yaratığın kendi dünyasına kurduğu büyük yapılar: yuva, köprü, kule/merdiven, gökyüzü adası, sergi, ışık kapısı.
   Her yapı bir dilbilgisiyle (tohum + bina: genleri) üretilir; ışık parçaları tek tek getirilip yerine konur. Sözleşme: CONTRACT.md */
(function () {
'use strict';
const BT = window.BT; if (!BT || !BT.register) return;
const { clamp, lerp, U, gauss, mulberry32, hsla, softPick } = BT.util;
const learn = BT.learn, world = BT.world, TAU = Math.PI * 2, PI = Math.PI;

// ---------------------------------------------------------------- genes, limits
const SHAPE = { boy: 0.1, kemer: 0.25, sik: 0, egim: 0, sus: -0.1 };   // bina:boy, bina:kemer, ...
const SN = Object.keys(SHAPE);
const KINDS = ['yuva', 'kopru', 'kule', 'ada', 'sergi', 'kapi'];
const MAX = { yuva: 1, kopru: 2, kule: 2, ada: 2, sergi: 1, kapi: 1 }, TOTAL = 8, MAXLV = 4;
const PRIOR = { yuva: 0.3, kopru: 0.1, kule: 0.1, ada: 0.05, sergi: 0.05, kapi: 0 };
const BASE = { yuva: 0.95, kopru: 0.4, kule: 0.4, ada: 0.35, sergi: 0.45, kapi: 0.25 };
for (const n of SN) learn.explore('bina:' + n, SHAPE[n], 0.35);
for (const k of KINDS) learn.gene('bina:' + k, 0);

let list = [], nextId = 1, trophies = [], debris = [], lastBuild = -99, itemsT = 0, lovedToys = [];
const planCache = {};
const H = x => { const h = BT.terrain?.heightAt?.(x); return Number.isFinite(h) ? h : 0; };
const wet = x => { try { const w = BT.terrain?.waterAt?.(x); return Number.isFinite(w) && w < H(x) - 1; } catch (_) { return false; } };
const done = s => s._pieces && s.prog >= s._pieces.length;
const expr = n => learn.expr('bina:' + n, SHAPE[n] ?? 0);
const hueNow = () => { const h = BT.creatureLook?.hue?.(); return ((Number.isFinite(h) ? h : 360 * U(learn.expr('renk', 0.15)) + 200) % 360 + 360) % 360; };
const wx = (s, x) => s.x + x, wy = (s, y) => s._ay + s._bob + y;

// ---------------------------------------------------------------- pieces: 0 line, 1 quad, 2 ellipse arc, 3 circle, 4 window (fill), 5 light dot (fill)
function mkB() {
  const b = { P: [], S: [], lvl: 0, dir: -1 };
  const add = (t, a, ym, xm) => { const p = { t, a, lvl: b.lvl, o: b.dir * -ym + xm * 0.001 }; b.P.push(p); return p; };
  b.L = (x0, y0, x1, y1) => add(0, [x0, y0, x1, y1], -(y0 + y1) / 2, (x0 + x1) / 2);
  b.Q = (x0, y0, cx, cy, x1, y1) => add(1, [x0, y0, cx, cy, x1, y1], -(y0 + y1 + cy) / 3, (x0 + x1) / 2);
  b.E = (cx, cy, rx, ry, a0 = PI, a1 = TAU) => add(2, [cx, cy, rx, ry, a0, a1], -(cy - ry * 0.4), cx);
  b.C = (cx, cy, r) => add(3, [cx, cy, r], -cy, cx);
  b.W = (x, y, w, h, arch) => add(4, [x, y, w, h, arch ? 1 : 0], -(y + h / 2), x);
  b.D = (x, y, r) => add(5, [x, y, r], -y, x);
  // order keys are recomputed in fixOrder()
  b.solid = (x0, y0, x1, y1, plat, e = 0.22, fr = 0.02, piece) => {
    const p = piece || b.L(x0, y0, x1, y1);
    b.S.push({ x0, y0, x1, y1, p, e, fr, plat: !!plat });
    return p;
  };
  return b;
}
// order key: bottom pieces first (dir -1) or top first (dir 1)
function fixOrder(b) {
  for (const p of b.P) {
    const [y0, y1] = pieceY(p), xm = pieceX(p);
    p.o = (b.dirOf?.(p) ?? b.dir) === -1 ? -(y0 * 0.35 + y1 * 0.65) + xm * 0.002 : (y0 * 0.65 + y1 * 0.35) + xm * 0.002;
  }
}
function pieceY(p) {
  const a = p.a;
  switch (p.t) {
    case 0: return [Math.min(a[1], a[3]), Math.max(a[1], a[3])];
    case 1: return [Math.min(a[1], a[3], a[5]), Math.max(a[1], a[3], a[5])];
    case 2: return a[5] - a[4] > PI + 0.01 ? [a[1] - a[3], a[1] + a[3]] : [a[1] - a[3], a[1]];
    case 3: case 5: return [a[1] - a[2], a[1] + a[2]];
    case 4: return [a[1], a[1] + a[3]];
  }
  return [0, 0];
}
function pieceX(p) {
  const a = p.a;
  switch (p.t) {
    case 0: return (a[0] + a[2]) / 2;
    case 1: return (a[0] + a[4]) / 2;
    case 4: return a[0] + a[2] / 2;
    default: return a[0];
  }
}
function pieceBox(p) {
  const a = p.a, [y0, y1] = pieceY(p);
  switch (p.t) {
    case 0: return [Math.min(a[0], a[2]), Math.max(a[0], a[2]), y0, y1];
    case 1: return [Math.min(a[0], a[2], a[4]), Math.max(a[0], a[2], a[4]), y0, y1];
    case 2: return [a[0] - a[2], a[0] + a[2], y0, y1];
    case 3: case 5: return [a[0] - a[2], a[0] + a[2], y0, y1];
    case 4: return [a[0], a[0] + a[2], y0, y1];
  }
}
function p0(p) {
  const a = p.a;
  switch (p.t) {
    case 2: return [a[0] + a[2] * Math.cos(a[4]), a[1] + a[3] * Math.sin(a[4])];
    case 3: return [a[0] + a[2], a[1]];
    case 4: return [a[0] + a[2] / 2, a[1] + a[3] / 2];
    default: return [a[0], a[1]];
  }
}
// add one piece (k = 0..1 how much of it exists) to a stroke path P or a fill path W
function addPiece(P, W, p, k) {
  const a = p.a;
  switch (p.t) {
    case 0: P.moveTo(a[0], a[1]); P.lineTo(a[0] + (a[2] - a[0]) * k, a[1] + (a[3] - a[1]) * k); break;
    case 1: {
      P.moveTo(a[0], a[1]);
      if (k >= 1) P.quadraticCurveTo(a[2], a[3], a[4], a[5]);
      else { const bx = lerp(a[0], a[2], k), by = lerp(a[1], a[3], k); P.quadraticCurveTo(bx, by, lerp(bx, lerp(a[2], a[4], k), k), lerp(by, lerp(a[3], a[5], k), k)); }
      break;
    }
    case 2: { const e = a[4] + (a[5] - a[4]) * k; P.moveTo(a[0] + a[2] * Math.cos(a[4]), a[1] + a[3] * Math.sin(a[4])); P.ellipse(a[0], a[1], a[2], a[3], 0, a[4], e); break; }
    case 3: P.moveTo(a[0] + a[2], a[1]); P.arc(a[0], a[1], a[2], 0, TAU * k); break;
    case 4: {
      const w = a[2] * k, h = a[3] * k, x = a[0] + (a[2] - w) / 2, y = a[1] + (a[3] - h) / 2;
      if (a[4] && h > w / 2) { W.moveTo(x, y + h); W.lineTo(x, y + w / 2); W.arc(x + w / 2, y + w / 2, w / 2, PI, TAU); W.lineTo(x + w, y + h); W.closePath(); }
      else W.rect(x, y, w, h);
      break;
    }
    case 5: W.moveTo(a[0] + a[2] * k, a[1]); W.arc(a[0], a[1], a[2] * Math.max(0.01, k), 0, TAU); break;
  }
}

// ---------------------------------------------------------------- grammars (all coordinates relative to the anchor s.x, s._ay)
function gYuva(b, s, g, rng, gh) {
  const R = 40 + 22 * U(g.boy) + rng() * 8, hw = R + 12;
  const stilt = 8 + 70 * Math.max(0, g.boy + 0.1) * (0.6 + 0.4 * rng());
  const fy = Math.min(gh(-hw), gh(0), gh(hw)) - stilt;
  const dome = g.kemer + rng() * 0.6 - 0.3 > -0.25;
  const Hd = R * (dome ? 0.8 + 0.45 * U(g.kemer) : 1.05 + 0.45 * U(g.egim));
  const nL = 2 + (g.sik > 0 ? 1 : 0) + (rng() < 0.3 ? 1 : 0), legs = [];
  for (let i = 0; i < nL; i++) { const lx = lerp(-R * 0.85, R * 0.85, i / (nL - 1)), fx = lx * (1 + 0.35 * g.egim); b.L(lx, fy, fx, gh(fx) + 2); legs.push([lx, fx]); }
  if (stilt > 28 && g.sik > -0.4) for (let i = 0; i + 1 < nL; i++) {
    const [a0, f0] = legs[i], [a1, f1] = legs[i + 1];
    b.L(a0, fy, lerp(a0, f1, 0.8), lerp(fy, gh(f1), 0.8)); b.L(a1, fy, lerp(a1, f0, 0.8), lerp(fy, gh(f0), 0.8));
  }
  b.solid(-hw, fy, hw, fy, true, 0.2, 0.03);
  b.L(-hw + 6, fy + 5, hw - 6, fy + 5);
  if (dome) {
    const shell = b.E(0, fy, R, Hd);
    let px = -R, py = fy;
    for (let i = 1; i <= 6; i++) { const an = PI + PI * i / 6, x = R * Math.cos(an), y = fy + Hd * Math.sin(an); b.solid(px, py, x, y, false, 0.3, 0.02, shell); px = x; py = y; }
    const nr = 1 + Math.round(3 * U(g.sik));
    for (let i = 0; i < nr; i++) b.E(0, fy, R * Math.cos((i + 1) / (nr + 1) * PI / 2), Hd);
    const np = Math.round(2 * U(g.sik) + rng() * 0.6);
    for (let j = 0; j < np; j++) { const h = Hd * (j + 1) / (np + 1.3), w = R * Math.sqrt(1 - (h / Hd) ** 2); b.L(-w, fy - h, w, fy - h); }
    for (const an of [PI + 0.75, TAU - 0.75]) b.D(R * 0.68 * Math.cos(an), fy + Hd * 0.68 * Math.sin(an), 3);
  } else {
    const roofL = b.L(-R, fy, 0, fy - Hd), roofR = b.L(0, fy - Hd, R, fy);
    b.solid(-R, fy, 0, fy - Hd, false, 0.3, 0.02, roofL); b.solid(0, fy - Hd, R, fy, false, 0.3, 0.02, roofR);
    const ext = 14 + 18 * U(g.sus);
    b.L(-R * 0.62, fy - Hd * 0.38, R * 0.22, fy - Hd - ext); b.L(R * 0.62, fy - Hd * 0.38, -R * 0.22, fy - Hd - ext);
    const nr = 1 + Math.round(2 * U(g.sik));
    for (let i = 0; i < nr; i++) { const d = R * 0.24 * (i + 1); if (d > R * 0.7) break; b.L(-R + d * 1.1, fy, 0, fy - Hd + d * 1.6); b.L(0, fy - Hd + d * 1.6, R - d * 1.1, fy); }
    b.W(-R * 0.52, fy - Hd * 0.38, 7, 9, false); b.W(R * 0.52 - 7, fy - Hd * 0.38, 7, 9, false);
  }
  b.E(0, fy, R * 0.3, R * 0.42);
  b.Q(-R * 0.42, fy - 10, 0, fy + 4, R * 0.42, fy - 10);
  const fin = 16 + 12 * U(g.sus);
  if (g.sus > -0.6) { b.L(0, fy - Hd, 0, fy - Hd - fin); b.D(0, fy - Hd - fin - 3, 3.2); }
  if (g.sus > 0.3) { const y = fy - Hd - fin * 0.5; b.Q(0, y, 10, y - 6, 0, y - 12); b.Q(0, y, -10, y - 6, 0, y + 6); }
  s.nestP = { x: 0, y: fy - 4 };
  s.top = { x: 0, y: fy - Hd - 22 };
  s._R = R; s._fy = fy; s._Hd = Hd;
  for (let l = 1; l <= s.level; l++) {
    b.lvl = l; const r = mulberry32(s.seed * 31 + l * 7919);
    if (l === 1) {
      for (const sd of [-1, 1]) { const x = sd * (hw - 3); b.L(x, fy, x, fy + 15); b.D(x, fy + 19, 3.4); }
      b.Q(-R * 0.85, fy + 5, 0, fy + 26, R * 0.85, fy + 5);
      for (const u of [-0.45, 0, 0.45]) b.D(R * 0.85 * u, fy + 5 + 21 * (1 - u * u) * 0.5 + 6, 2.2);
    } else if (l === 2) {
      const sd = r() < 0.5 ? -1 : 1, ax = sd * (hw + 22);
      b.solid(sd * hw, fy, sd * (hw + 44), fy, true);
      b.E(ax, fy, 19, 25); b.D(ax, fy - 12, 2.6);
      b.L(sd * (hw + 40), fy, sd * (hw + 40), gh(sd * (hw + 40)) + 2);
    } else if (l === 3) {
      b.E(0, fy - Hd - 12, R * 0.62, 7, 0, TAU);
      b.E(0, fy, R + 11, Hd + 11);
    } else {
      const y0 = fy - Hd - fin - 6, y1 = y0 - 34;
      b.L(0, y0, 0, y1); b.L(-9, y1 + 3, 9, y1 - 3); b.L(-9, y1 - 3, 9, y1 + 3); b.D(0, y1, 4.2);
      for (let i = 0; i < 4; i++) { const an = PI + PI * (i + 0.5) / 4; b.D(R * 0.42 * Math.cos(an), fy + Hd * 0.42 * Math.sin(an) - 2, 2.2); }
    }
  }
  b.lvl = 0;
}

function gKule(b, s, g, rng, gh) {
  const style = g.sik + rng() * 0.9 - 0.45 > -0.1 ? 'kafes' : 'merdiven';
  s.style = style;
  const nF0 = 2 + Math.round(2 * U(g.boy)), nF = nF0 + s.level;
  const fh = 44 + 26 * U(g.boy) + rng() * 8, w0 = 28 + 18 * U(g.sik) + rng() * 6, taper = 1 - 0.07 * U(g.egim) - 0.02 * rng();
  const y0 = Math.min(gh(-w0), gh(w0), gh(0)) - 4;
  const W = i => w0 * Math.pow(taper, i), Y = i => y0 - i * fh;
  for (const sd of [-1, 1]) { b.L(sd * w0, y0, sd * (w0 + 8), gh(sd * (w0 + 8)) + 2); b.L(sd * w0 * 0.5, y0, sd * w0 * 0.5, gh(sd * w0 * 0.5) + 2); }
  b.L(-w0 - 6, y0, w0 + 6, y0);
  for (let i = 0; i < nF; i++) {
    b.lvl = i < nF0 ? 0 : i - nF0 + 1;
    const wa = W(i), wb = W(i + 1), ya = Y(i), yb = Y(i + 1), last = i === nF - 1;
    if (style === 'kafes') {
      b.L(-wa, ya, -wb, yb); b.L(wa, ya, wb, yb);
      if (!last) b.solid(-wb, yb, wb, yb, false, 0.2, 0.03);
      if (g.kemer + rng() * 0.4 - 0.2 > 0) { b.E(0, ya, (wa + wb) / 2 * 0.86, fh * 0.8); b.W(-5, ya - fh * 0.48, 10, 16, true); }
      else { b.L(-wa, ya, wb, yb); b.L(wa, ya, -wb, yb); b.D(-wa * 0.45, ya - fh * 0.5, 2.6); b.D(wa * 0.45, ya - fh * 0.5, 2.6); }
      if (g.sik > 0.35) b.L(-wa * 0.9, ya - fh * 0.5, wa * 0.9, ya - fh * 0.5);
    } else {
      const d = i % 2 ? -1 : 1;
      b.L(-4, ya, -4, yb); b.L(4, ya, 4, yb);
      b.solid(-d * (wa + 4), ya, d * (wb + 4), yb, false, 0.12, 0.004);
      b.solid(-d * (wa + 12), ya - 2, -d * (wa + 12), ya - 26, false, 0.5, 0.01);       // bumper at the low end
      b.L(-d * (wa + 4), ya - 15, d * (wb + 4), yb - 15);
      if (i % 2 === 0 || g.sik > 0) b.D(0, ya - fh * 0.5, 2.8);
    }
  }
  b.lvl = s.level;
  const wt = W(nF), yt = Y(nF), pw = wt + 16;
  b.solid(-pw, yt, pw, yt, true, 0.2, 0.03);
  if (style === 'merdiven') b.L(-wt, yt, wt, yt + 8);
  for (const sd of [-1, 1]) b.L(sd * pw, yt, sd * pw, yt - 14);
  b.L(-pw, yt - 14, -pw * 0.35, yt - 14); b.L(pw * 0.35, yt - 14, pw, yt - 14);
  const cr = mulberry32(s.seed + 99), cs = g.sus + cr() * 0.6 - 0.3;
  let ctop;
  if (cs > 0.3) {
    const sh = 52 + 40 * U(g.boy);
    b.L(-wt * 0.6, yt - 14, 0, yt - 14 - sh); b.L(wt * 0.6, yt - 14, 0, yt - 14 - sh); b.L(-wt * 0.35, yt - 14 - sh * 0.4, wt * 0.35, yt - 14 - sh * 0.4);
    ctop = yt - 18 - sh;
  } else if (g.kemer > 0.15) {
    const rh = wt * 0.9 + 12; b.E(0, yt - 14, wt * 0.8, rh); b.L(0, yt - 14 - rh, 0, yt - 28 - rh); ctop = yt - 32 - rh;
  } else if (cs > -0.3) {
    b.L(-wt * 0.7, yt - 14, -wt * 0.7, yt - 60); b.L(wt * 0.7, yt - 14, wt * 0.7, yt - 60); b.L(-wt * 0.8, yt - 60, wt * 0.8, yt - 60);
    b.Q(-11, yt - 28, -9, yt - 56, 0, yt - 56); b.Q(11, yt - 28, 9, yt - 56, 0, yt - 56); b.L(-13, yt - 28, 13, yt - 28); b.D(0, yt - 24, 3);
    ctop = yt - 66;
  } else {
    b.C(0, yt - 34, 9); for (let i = 0; i < 6; i++) { const an = i * PI / 3; b.L(Math.cos(an) * 13, yt - 34 + Math.sin(an) * 13, Math.cos(an) * 21, yt - 34 + Math.sin(an) * 21); }
    b.L(0, yt - 14, 0, yt - 25); ctop = yt - 34;
  }
  b.lvl = 0;
  s.top = { x: 0, y: yt - 19 };
  s.beacon = { x: 0, y: ctop };
}

function gKopru(b, s, g, rng, gh) {
  const A = { x: s.xa - s.x, y: H(s.xa) - s._ay - s.lift }, B = { x: s.xb - s.x, y: H(s.xb) - s._ay - s.lift };
  const span = B.x - A.x, N = clamp(Math.round(span / 26), 8, 18);
  const asma = s.style === 'asma', sag = asma ? 7 + 6 * U(g.egim) : -6 - 8 * U(g.kemer);
  const dp = [];
  for (let i = 0; i <= N; i++) { const u = i / N; dp.push([lerp(A.x, B.x, u), lerp(A.y, B.y, u) + sag * Math.sin(PI * u)]); }
  const deckY = x => { const u = clamp((x - A.x) / span, 0, 1), i = Math.min(N - 1, Math.floor(u * N)), f = u * N - i; return lerp(dp[i][1], dp[i + 1][1], f); };
  s._A = A; s._B = B; s._span = span;
  // supports first (bottom-up order handles it)
  if (asma) {
    const th = 80 + 70 * U(g.boy) + rng() * 20;
    const tops = [];
    for (const E of [A, B]) {
      const gy = Math.max(gh(E.x), E.y + 10), top = E.y - th, sd = E === A ? -1 : 1;
      b.L(E.x - 6, gy, E.x - 5, top); b.L(E.x + 6, gy, E.x + 5, top);
      b.L(E.x - 6, top + 6, E.x + 6, top + 6); b.L(E.x - 6, E.y - th * 0.55, E.x + 6, E.y - th * 0.55);
      if (g.kemer > 0) b.E(E.x, E.y - th * 0.55 + 14, 6, 12);
      const fx = E.x + sd * (36 + 20 * U(g.egim)); b.L(E.x, top, fx, gh(fx) + 2);
      b.D(E.x, top - 4, 3);
      tops.push({ x: E.x, y: top });
    }
    const [TA, TB] = tops, midY = deckY((A.x + B.x) / 2), cy = 2 * (midY - 12) - (TA.y + TB.y) / 2;
    const cable = u => (1 - u) * (1 - u) * TA.y + 2 * u * (1 - u) * cy + u * u * TB.y;
    b.Q(TA.x, TA.y, (TA.x + TB.x) / 2, cy, TB.x, TB.y);
    if (g.sik > 0.3) b.Q(TA.x, TA.y + 8, (TA.x + TB.x) / 2, cy + 8, TB.x, TB.y + 8);
    for (let i = 1; i < N; i++) { const u = i / N, x = lerp(TA.x, TB.x, u), p = b.L(x, cable(u), x, dp[i][1]); p.dk = 2; }
    s._cable = { TA, TB, cy };
  } else {
    const nA = clamp(Math.round(span / (130 - 50 * U(g.sik))), 1, 4);
    const px = []; for (let j = 0; j <= nA; j++) px.push(lerp(A.x, B.x, j / nA));
    for (let j = 0; j <= nA; j++) { const x = px[j], gy = gh(x); if (gy > deckY(x) + 6) { b.L(x - 4, deckY(x), x - 6, gy + 2); b.L(x + 4, deckY(x), x + 6, gy + 2); } }
    for (let j = 0; j < nA; j++) {
      const mid = (px[j] + px[j + 1]) / 2, rx = (px[j + 1] - px[j]) / 2;
      const ys = Math.min(gh(px[j]), gh(px[j + 1]), deckY(mid) + rx * 1.6), ry = ys - (deckY(mid) + 7);
      if (ry < 10) continue;
      b.E(mid, ys, rx, ry);
      if (g.sik > -0.2 && rx > 30) b.E(mid, ys, rx * 0.84, ry * 0.84);
      for (let k = 1; k <= 3; k++) { const x = mid + rx * (k / 2 - 1) * 0.9; if (k === 2) continue; const ya = ys - ry * Math.sqrt(Math.max(0, 1 - ((x - mid) / rx) ** 2)); if (ya - deckY(x) > 8) b.L(x, ya, x, deckY(x)); }
      if (g.sus > 0.2) b.D(mid, ys - ry * 0.5, 3);
    }
  }
  // the deck (solid), a second line under it, railings
  for (let i = 0; i < N; i++) {
    const p = b.solid(dp[i][0], dp[i][1], dp[i + 1][0], dp[i + 1][1], i % 3 === 1, asma ? 0.4 : 0.18, 0.004);
    if (asma) p.dk = 1;
    const q = b.L(dp[i][0], dp[i][1] + 6, dp[i + 1][0], dp[i + 1][1] + 6); if (asma) q.dk = 1;
  }
  for (let i = 0; i <= N; i += 2) { const p = b.L(dp[i][0], dp[i][1], dp[i][0], dp[i][1] - 14); if (asma) p.dk = 1; }
  for (let i = 0; i + 2 <= N; i += 2) { const p = b.L(dp[i][0], dp[i][1] - 14, dp[i + 2][0], dp[i + 2][1] - 14); if (asma) p.dk = 1; }
  // ramps down to the ground when the deck was lifted
  if (s.lift > 12) for (const [E, sd] of [[A, -1], [B, 1]]) {
    const ex = E.x + sd * s.lift * 1.3, ey = gh(ex) + 1;
    b.solid(ex, ey, E.x, E.y, false, 0.15, 0.004);
    const n = Math.max(2, Math.round(s.lift / 18));
    for (let k = 1; k < n; k++) { const u = k / n, x = lerp(ex, E.x, u), y = lerp(ey, E.y, u); b.L(x, y, x, Math.max(y, gh(x))); }
  }
  for (let l = 1; l <= s.level; l++) {
    b.lvl = l; const r = mulberry32(s.seed * 31 + l * 7919);
    if (l === 1) { for (let i = 2; i < N; i += 2) b.D(dp[i][0], dp[i][1] - 18, 2.4); }
    else if (l === 2) { const mid = (A.x + B.x) / 2, y = deckY(mid); b.E(mid, y - 14, span * 0.22, 26 + 14 * r()); }
    else if (l === 3) { for (const E of [A, B]) { b.L(E.x, E.y, E.x, E.y - 40); b.C(E.x, E.y - 48, 7); } }
    else { for (let i = 1; i < N; i += 3) b.W(dp[i][0] - 3, dp[i][1] + 10, 6, 6, false); b.D((A.x + B.x) / 2, deckY((A.x + B.x) / 2) - 60, 4.5); }
  }
  b.lvl = 0;
  s._deckY = deckY;
  s.top = { x: 0, y: deckY(0) - 20 };
}

function gAda(b, s, g, rng) {
  b.dir = 1;
  const hw = 55 + 35 * U(g.sik) + rng() * 18, D = 60 + 70 * U(g.boy) + rng() * 30, dome = 3 + 8 * U(g.kemer);
  const N = 6, top = [];
  for (let i = 0; i <= N; i++) top.push([lerp(-hw, hw, i / N), -dome * Math.sin(PI * i / N)]);
  for (let i = 0; i < N; i++) b.solid(top[i][0], top[i][1], top[i + 1][0], top[i + 1][1], true, 0.3, 0.02);
  const topY = x => -dome * Math.sin(PI * clamp((x + hw) / (2 * hw), 0, 1));
  const M = 9, und = [], pw = 1.1 + 0.9 * U(g.egim);
  for (let i = 0; i <= M; i++) { const u = i / M * 2 - 1; und.push([u * hw * (0.96 - 0.08 * (i % 2)), (i === 0 || i === M) ? 7 : D * (1 - Math.pow(Math.abs(u), pw)) * (i % 2 ? 0.8 : 1) * (0.78 + 0.22 * rng()) + 7]); }
  b.L(-hw * 0.97, 7, hw * 0.97, 7);
  b.L(top[0][0], top[0][1], und[0][0], und[0][1]); b.L(top[N][0], top[N][1], und[M][0], und[M][1]);
  for (let i = 0; i < M; i++) b.L(und[i][0], und[i][1], und[i + 1][0], und[i + 1][1]);
  for (let i = 1; i < M; i++) if (rng() < 0.35 + 0.5 * U(g.sik)) { const ti = clamp(Math.round(i / M * N + (rng() - 0.5) * 2), 0, N); b.L(top[ti][0], top[ti][1] + 4, und[i][0], und[i][1]); }
  if (g.sik > -0.3) b.Q(und[1][0], und[1][1] * 0.5 + 4, 0, D * 0.6, und[M - 1][0], und[M - 1][1] * 0.5 + 4);
  s._roots = [];
  const nr = 5 + Math.round(3 * U(g.sus)) + s.level * 2;
  const rr = mulberry32(s.seed + 5);
  for (let i = 0; i < nr; i++) {
    const idx = (i + 0.5) / nr * M, i0 = Math.floor(idx), f = idx - i0, a = und[i0], c = und[Math.min(M, i0 + 1)];
    s._roots.push({ x: lerp(a[0], c[0], f), y: lerp(a[1], c[1], f) - 2, len: (45 + 110 * rr()) * (0.6 + 0.5 * U(g.boy)), ph: rr() * TAU, w: 0.6 + rr() });
  }
  // the hidden playground on top
  const feats = ['halka', 'kemer', 'agac', 'salincak', 'rampa'], picks = [];
  const n = 1 + (rng() < 0.4 + 0.4 * U(g.sus) ? 1 : 0);
  while (picks.length < n) { const f = feats[Math.floor(rng() * feats.length)]; if (!picks.includes(f)) picks.push(f); }
  s._swing = null;
  picks.forEach((f, i) => {
    const x = (n === 1 ? (rng() - 0.5) * 0.4 : (i ? 0.45 : -0.45)) * hw, ty = topY(x);
    if (f === 'halka') { b.L(x, ty, x, ty - 24); b.C(x, ty - 38, 13); b.D(x, ty - 38, 2.5); }
    else if (f === 'kemer') { b.E(x, ty, 15, 26); b.E(x, ty, 9, 18); }
    else if (f === 'agac') { b.L(x, ty, x, ty - 30); b.Q(x, ty - 16, x - 12, ty - 28, x - 16, ty - 40); b.Q(x, ty - 20, x + 12, ty - 32, x + 15, ty - 44); b.D(x - 16, ty - 42, 3); b.D(x + 15, ty - 46, 3); b.D(x, ty - 33, 3); }
    else if (f === 'salincak') { b.L(x - 15, ty, x - 11, ty - 38); b.L(x + 15, ty, x + 11, ty - 38); b.L(x - 13, ty - 38, x + 13, ty - 38); s._swing = { x, y: ty - 38, len: 26 }; }
    else { b.solid(x - 18, ty, x + 18, ty - 16, false, 0.55, 0.01); b.L(x + 18, ty - 16, x + 18, ty); }
  });
  s._peb = []; s._fall = null;
  for (let l = 1; l <= s.level; l++) {
    b.lvl = l; const r = mulberry32(s.seed * 31 + l * 7919);
    if (l === 1) { for (let i = 0; i < 3; i++) s._peb.push({ x: (r() < 0.5 ? -1 : 1) * (hw + 25 + r() * 40), y: -10 + r() * 60, s: 6 + r() * 6, ph: r() * TAU }); b.D(-hw * 0.7, topY(-hw * 0.7) - 6, 2.4); }
    else if (l === 2) { const sd = r() < 0.5 ? -1 : 1; s._fall = { x: sd * hw * 0.98, y: 4 }; b.Q(sd * hw * 0.98, 4, sd * hw * 1.1, 10, sd * hw * 1.05, 24); }
    else if (l === 3) { const x = (r() - 0.5) * hw * 0.3, ty = topY(x); b.L(x - 8, ty, x - 6, ty - 46); b.L(x + 8, ty, x + 6, ty - 46); b.solid(x - 14, ty - 46, x + 14, ty - 46, true); b.D(x, ty - 54, 3.5); }
    else { b.E(0, D * 0.25, hw * 1.45, 14, 0, TAU); }
  }
  b.lvl = 0;
  s._hw = hw; s._D = D;
  s.top = { x: 0, y: -dome - 20 };
}

function gSergi(b, s, g, rng, gh) {
  const bw = 50 + 12 * U(g.sik), Hc = 84 + 44 * U(g.boy), nb = 3 + s.level;
  const order = [0, -1, 1, 2, -2, 3, -3], bays = order.slice(0, nb).sort((a, c) => a - c);
  const lo = bays[0], hi = bays[bays.length - 1];
  const xL = (lo - 0.5) * bw, xR = (hi + 0.5) * bw;
  let py = Infinity; for (let k = -3.5; k <= 3.5; k += 1) py = Math.min(py, gh(k * bw));
  py -= 8;
  const arch = g.kemer + rng() * 0.5 - 0.25 > -0.1, dbl = g.sik > 0.2, upper = Hc > 98;
  s._slots = [];
  // columns & bays: base bays first (lvl 0), each growth adds one bay (lvl = its level)
  const lvlOf = k => Math.max(0, order.indexOf(k) - 2);
  const colDone = {};
  for (const k of bays) {
    b.lvl = lvlOf(k);
    const bc = k * bw;
    for (const cx of [bc - bw / 2, bc + bw / 2]) {
      const key = Math.round(cx); if (colDone[key]) continue; colDone[key] = 1;
      b.L(cx, py, cx, py - Hc); if (dbl) b.L(cx + (cx < bc ? 4 : -4), py, cx + (cx < bc ? 4 : -4), py - Hc);
      b.L(cx, py, cx, gh(cx) + 2);
    }
    if (arch) { b.E(bc, py - Hc * 0.62, bw / 2 - 3, Hc * 0.3); if (g.sus > 0.3) b.D(bc, py - Hc * 0.95 + 4, 2.2); }
    else { b.L(bc - bw / 2, py - Hc * 0.8, bc - bw * 0.22, py - Hc); b.L(bc + bw / 2, py - Hc * 0.8, bc + bw * 0.22, py - Hc); }
    b.L(bc - 9, py - 22, bc + 9, py - 22); b.L(bc - 6, py - 22, bc - 6, py); b.L(bc + 6, py - 22, bc + 6, py);
    s._slots.push({ x: bc, y: py - 24, k, lo: 1 });
    if (upper) { const sy = py - Hc * 0.6; b.L(bc - 10, sy, bc + 10, sy); s._slots.push({ x: bc, y: sy - 2, k, lo: 0 }); }
  }
  // plinth, roof: rebuilt with each growth (current level)
  b.lvl = s.level;
  b.solid(xL - 12, py, xR + 12, py, true, 0.2, 0.03);
  b.L(xL - 12, py, xL - 22, py + 6); b.L(xR + 12, py, xR + 22, py + 6);
  b.L(xL - 22, py + 6, xL - 22, gh(xL - 22) + 2); b.L(xR + 22, py + 6, xR + 22, gh(xR + 22) + 2);
  b.L(xL - 8, py - Hc, xR + 8, py - Hc);
  const ry = py - Hc, roof = g.egim + rng() * 0.4 - 0.2;
  const cr = mulberry32(s.seed + 99);
  if (roof > 0.15) {
    const rh = 26 + 0.12 * (xR - xL) * U(g.egim), mx = (xL + xR) / 2;
    b.solid(xL - 12, ry, mx, ry - rh, true, 0.25, 0.02); b.solid(mx, ry - rh, xR + 12, ry, false, 0.25, 0.02);
    b.L(xL - 12, ry, xR + 12, ry);
    if (s.level >= 2) { b.C(mx, ry - rh * 0.42, Math.min(11, rh * 0.3)); b.D(mx, ry - rh * 0.42, 2.5); }
    b.D(mx, ry - rh - 6, 3.2);
  } else if (arch && g.kemer > 0.25) {
    for (const k of bays) b.E(k * bw, ry, bw / 2, 15 + 6 * cr());
    b.solid(xL, ry - 1, xR, ry - 1, true, 0.25, 0.02, b.L(xL, ry - 1, xR, ry - 1));
  } else {
    b.solid(xL - 10, ry - 8, xR + 10, ry - 8, true, 0.25, 0.02);
    for (let x = xL - 6; x <= xR + 6; x += 16) b.L(x, ry - 8, x, ry - 17);
  }
  if (s.level >= 3) for (const x of [xL - 8, xR + 8]) { b.L(x, ry, x, ry - 30); b.Q(x, ry - 30, x + (x < 0 ? 12 : -12), ry - 25, x, ry - 20); }
  b.lvl = 0;
  s.top = { x: 0, y: ry - 30 };
  s._py = py; s._Hc = Hc; s._xL = xL; s._xR = xR;
}

function gKapi(b, s, g, rng, gh) {
  const Ht = 120 + 80 * U(g.boy) + rng() * 20, sp = 44 + 26 * U(g.sik), spring = -Ht * 0.6;
  const gy = Math.min(gh(-sp - 10), gh(sp + 10)) - 2;
  for (const sd of [-1, 1]) {
    b.L(sd * sp, gy, sd * sp, gy + spring); b.L(sd * (sp + 10), gy, sd * (sp + 10), gy + spring);
    b.L(sd * (sp + 10), gy, sd * (sp + 10), gh(sd * (sp + 10)) + 2); b.L(sd * sp, gy, sd * sp, gh(sd * sp) + 2);
    b.L(sd * (sp - 4), gy, sd * (sp + 14), gy);
    b.L(sd * (sp - 3), gy + spring, sd * (sp + 13), gy + spring);
    if (g.sik > 0) for (let y = gy - 22; y > gy + spring + 10; y -= 26) b.L(sd * sp, y, sd * (sp + 10), y - 10);
  }
  const pointed = g.egim + rng() * 0.5 - 0.25 > 0.15, yS = gy + spring, rise = Ht * 0.4;
  let apex;
  if (pointed) {
    for (const o of [0, 10]) { const w = sp + o, ap = yS - rise - o * 1.2; b.Q(-w, yS, -w * 0.9, ap + rise * 0.35, 0, ap); b.Q(w, yS, w * 0.9, ap + rise * 0.35, 0, ap); }
    apex = yS - rise - 12;
    b.solid(-sp - 10, yS, 0, apex, false, 0.3, 0.02, null); b.solid(0, apex, sp + 10, yS, false, 0.3, 0.02, null);
  } else {
    const outer = b.E(0, yS, sp + 10, rise + 10); b.E(0, yS, sp, rise);
    apex = yS - rise - 10;
    let px = -sp - 10, pyy = yS;
    for (let i = 1; i <= 6; i++) { const an = PI + PI * i / 6, x = (sp + 10) * Math.cos(an), y = yS + (rise + 10) * Math.sin(an); b.solid(px, pyy, x, y, false, 0.3, 0.02, outer); px = x; pyy = y; }
    if (g.sik > -0.3) for (let i = 1; i < 6; i++) { const an = PI + PI * i / 6; b.L(sp * Math.cos(an), yS + rise * Math.sin(an), (sp + 10) * Math.cos(an), yS + (rise + 10) * Math.sin(an)); }
  }
  b.D(0, apex - 6, 4);
  if (g.sus > 0) { b.L(0, apex - 10, 0, apex - 26); b.L(-8, apex - 18, 8, apex - 18); }
  for (let l = 1; l <= s.level; l++) {
    b.lvl = l;
    if (l === 1) b.E(0, yS, sp + 24, rise + 26);
    else if (l === 2) for (const sd of [-1, 1]) { b.E(sd * (sp + 40), gy, 16, 30); b.L(sd * (sp + 24), gy, sd * (sp + 56), gy); }
    else if (l === 3) for (const sd of [-1, 1]) { b.L(sd * (sp + 5), yS, sd * (sp + 5), yS - 40); b.D(sd * (sp + 5), yS - 44, 3.4); }
    else b.E(0, yS, sp + 38, rise + 42);
  }
  b.lvl = 0;
  s._lamp = { x: 0, y: apex + 12, len: Math.min(40, rise * 0.45) };
  s._gate = { y: gy + spring * 0.55, sp, apex, gy };
  s.top = { x: 0, y: apex - 30 };
}
const GEN = { yuva: gYuva, kopru: gKopru, kule: gKule, ada: gAda, sergi: gSergi, kapi: gKapi };

// ---------------------------------------------------------------- (re)generate a structure's geometry from its seed, genes and level
function anchorY(s) {
  if (s.kind === 'kopru') return Math.min(H(s.xa), H(s.xb));
  if (s.kind === 'ada') return Math.min(H(s.x - 80), H(s.x), H(s.x + 80)) - s.alt;
  return H(s.x);
}
function regen(s) {
  s._ay = anchorY(s); s._bob = s._bob || 0;
  const b = mkB(), rng = mulberry32(s.seed), gh = dx => H(s.x + dx) - s._ay;
  GEN[s.kind](b, s, s.g, rng, gh);
  fixOrder(b);
  b.P.sort((p, q) => (p.lvl - q.lvl) || (p.o - q.o));
  b.P.forEach((p, i) => { p.i = i; });
  s._pieces = b.P;
  s._solids = b.S.filter(q => q.p).map(q => ({ ...q, pi: q.p.i }));
  s._plats = b.S.filter(q => q.plat).map(q => ({ x0: Math.min(q.x0, q.x1), x1: Math.max(q.x0, q.x1), y: Math.min(q.y0, q.y1), pi: q.p.i }));
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const p of b.P) { const bb = pieceBox(p); x0 = Math.min(x0, bb[0]); x1 = Math.max(x1, bb[1]); y0 = Math.min(y0, bb[2]); y1 = Math.max(y1, bb[3]); }
  if (s._roots) for (const r of s._roots) y1 = Math.max(y1, r.y + r.len + 10);
  if (s._peb) for (const p of s._peb) { x0 = Math.min(x0, p.x - 12); x1 = Math.max(x1, p.x + 12); }
  s._x0 = x0; s._x1 = x1; s._y0 = y0; s._y1 = y1;
  s.y = s._ay + (y0 + Math.min(y1, 0)) / 2;
  s._n = -1; s._P = null; s._W = null; s._gf = null;
  s.prog = Math.min(s.prog ?? 0, b.P.length);
}
function genesFor(s) {
  if (!s._gf) { const o = { ['bina:' + s.kind]: 1 }; for (const n of SN) o['bina:' + n] = Math.round((s.g[n] ?? 0) * 50) / 100; s._gf = o; }
  return s._gf;
}

// ---------------------------------------------------------------- placement
function toySpans() {
  const out = [];
  let L = null; try { L = BT.toys?.list?.(); } catch (_) {}
  if (Array.isArray(L)) for (const q of L) {
    const x = q?.x; if (!Number.isFinite(x)) continue;
    if (Array.isArray(q._bb)) out.push([x + q._bb[0] * 400 - 30, x + q._bb[1] * 400 + 30]);
    else out.push([x - 90, x + 90]);
  }
  return out;
}
function blocked(a, b, skip) {
  for (const s of list) {
    if (s === skip || s.kind === 'ada' || !s._pieces) continue;
    if (b > s.x + s._x0 - 30 && a < s.x + s._x1 + 30) return true;
  }
  for (const [t0, t1] of toySpans()) if (b > t0 && a < t1) return true;
  if (BT.land && BT.land.busy(a, b, 'build') > 0) return true;
  return false;
}
const HALF = { yuva: 120, kule: 80, sergi: 215, kapi: 95 };
function groundSpot(kind, pref, range = 700) {
  const w = HALF[kind], lim = kind === 'sergi' ? 75 : 95;
  for (let k = 0; k < 72; k++) {
    const x = Math.round(pref + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 32);
    if (Math.abs(x - pref) > range) continue;
    if (blocked(x - w, x + w)) continue;
    let lo = Infinity, hi = -Infinity, ok = true;
    for (let dx = -w * 0.8; dx <= w * 0.8 + 1; dx += w * 0.2) { if (wet(x + dx)) { ok = false; break; } const h = H(x + dx); lo = Math.min(lo, h); hi = Math.max(hi, h); }
    if (!ok || hi - lo > lim) continue;
    return x;
  }
  return null;
}
function bridgeSite(center, g) {
  let best = null, bs = -Infinity;
  for (let xa = center - 700; xa <= center + 700; xa += 40) for (const span of [180, 240, 300, 360]) {
    const xb = xa + span;
    if (wet(xa) || wet(xb)) continue;
    const ha = H(xa), hb = H(xb); if (Math.abs(ha - hb) > 90) continue;
    let deep = 0, water = false;
    for (let k = 1; k <= 5; k++) { const x = lerp(xa, xb, k / 6); deep = Math.max(deep, H(x) - Math.min(ha, hb)); if (wet(x)) water = true; }
    const flat = deep < 30 && !water, lift = flat ? 45 + 55 * U(g.boy) : 4;
    if (blocked(xa - lift * 1.3 - 10, xb + lift * 1.3 + 10)) continue;
    let sc = Math.min(deep, 260) + (water ? 150 : 0) - Math.abs(center - (xa + xb) / 2) * 0.15 - Math.abs(ha - hb) * 0.5 + Math.random() * 25;
    if (flat) sc -= 80 + span * 0.1;
    if (sc > bs) { bs = sc; best = { xa, xb, lift }; }
  }
  return best;
}
function islandSpot(pref) {
  for (let k = 0; k < 30; k++) {
    const x = Math.round(pref + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 40);
    if (list.some(s => s.kind === 'ada' && Math.abs(s.x - x) < 300)) continue;
    return x;
  }
  return null;
}

function snapshotGenes() { const o = {}; for (const n of SN) o[n] = Math.round(clamp(expr(n) + gauss() * 0.28, -1, 1) * 100) / 100; return o; }
function createStruct(kind, c, prefX) {
  const g = snapshotGenes(), seed = (Math.random() * 1e9) | 0;
  const home = Number.isFinite(c.home) ? c.home : c.x, side = Math.random() < 0.5 ? -1 : 1;
  const pref = prefX ?? (kind === 'yuva' ? c.x : home + side * (160 + Math.random() * 300));
  const s = { id: nextId, kind, seed, g, hue: Math.round((hueNow() + (Math.random() - 0.5) * 30 + 360) % 360), love: 0, level: 0, born: world.age, grownAt: world.age, prog: 0 };
  if (kind === 'kopru') {
    const site = bridgeSite(home, g); if (!site) return null;
    Object.assign(s, site, { x: Math.round((site.xa + site.xb) / 2), style: g.kemer + (Math.random() - 0.5) * 0.8 > 0.1 ? 'kemer' : 'asma' });
  } else if (kind === 'ada') {
    const x = islandSpot(pref); if (x == null) return null;
    s.x = x; s.alt = Math.round(430 + 200 * U(g.boy) * (0.6 + 0.4 * Math.random()));
  } else {
    const x = groundSpot(kind, pref) ?? groundSpot(kind, home, 1100); if (x == null) return null;
    s.x = x;
  }
  nextId++;
  regen(s);
  list.push(s);
  return s;
}
function removeStruct(s) {
  const i = list.indexOf(s); if (i < 0) return;
  list.splice(i, 1);
  // it falls apart into light
  const n = Math.min(s.prog, s._pieces.length), step = Math.max(1, Math.ceil(n / 60));
  for (let k = 0; k < n; k += step) {
    const p = s._pieces[k], bb = pieceBox(p);
    let ax = bb[0], ay = bb[2], bx = bb[1], by = bb[3];
    if (p.t === 0) { ax = p.a[0]; ay = p.a[1]; bx = p.a[2]; by = p.a[3]; }
    const len = Math.hypot(bx - ax, by - ay), parts = Math.min(4, Math.max(1, Math.round(len / 50)));
    for (let j = 0; j < parts; j++) {
      const u0 = j / parts, u1 = (j + 1) / parts, mx = lerp(ax, bx, (u0 + u1) / 2), my = lerp(ay, by, (u0 + u1) / 2);
      debris.push({ x: wx(s, mx), y: wy(s, my), dx: (bx - ax) / parts / 2, dy: (by - ay) / parts / 2, a: 0, va: (Math.random() - 0.5) * 5,
        vx: (Math.random() - 0.5) * 140, vy: -Math.random() * 160, life: 1, hue: s.hue });
    }
  }
  if (debris.length > 240) debris.splice(0, debris.length - 240);
  BT.bus.emit('removed', { kind: 'build', id: s.id });
  BT.bus.emit('hit', { kind: 'build', x: s.x, y: s.y, hue: s.hue, strength: 0.6 });
}

// ---------------------------------------------------------------- planning (what building the creature could do now)
const growNeed = s => 0.8 + 0.9 * s.level;
function lovedToyList() {
  let L = null; try { L = BT.toys?.list?.(); } catch (_) {}
  if (!Array.isArray(L)) return [];
  return L.filter(q => q && !q.dying && (q.love || 0) > 0.35).sort((a, b) => (b.love || 0) - (a.love || 0)).slice(0, 6);
}
function planFor(kind, c) {
  const mine = list.filter(s => s.kind === kind);
  const unfinished = mine.find(s => !done(s));
  if (unfinished) return { mode: 'resume', s: unfinished, sc: 0.75 };
  if (kind === 'sergi' && mine[0] && trophies.some(q => !q.shown)) return { mode: 'show', s: mine[0], sc: 0.65 };
  const gs = mine.filter(s => s.level < MAXLV && (s.love >= growNeed(s) || (kind === 'yuva' && world.age - (s.grownAt ?? s.born) > 200 + 150 * s.level)));
  if (gs.length) return { mode: 'grow', s: gs.sort((a, b) => b.love - a.love)[0], sc: 0.45 };
  const nest = list.find(s => s.kind === 'yuva');
  if (kind !== 'yuva' && !nest && world.age < 150) return null;
  if (kind === 'ada' && list.length < 2) return null;
  if (kind === 'sergi' && !trophies.length && !lovedToys.length) return null;
  if (mine.length < MAX[kind] && list.length < TOTAL) return { mode: 'new', sc: BASE[kind] };
  const pool = list.filter(s => s.kind !== 'yuva' && done(s) && s.love < 0.35 + 0.2 * s.level && world.age - s.born > 150 && (mine.length >= MAX[kind] ? s.kind === kind : true));
  if (pool.length) return { mode: 'replace', victim: pool.sort((a, b) => a.love - b.love)[0], sc: 0.22 };
  return null;
}
function score(kind, c) {
  const pc = planCache[kind];
  if (!pc || world.t - pc.t > 0.7) planCache[kind] = { t: world.t, p: planFor(kind, c) };
  const p = planCache[kind].p; if (!p) return 0;
  const cool = (p.mode === 'resume' || (p.mode === 'new' && kind === 'yuva')) ? 1 : clamp((world.t - lastBuild) / 35, 0.2, 1);
  return p.sc * (0.6 + 0.8 * U(learn.gene('bina:' + kind))) * cool;
}

// ---------------------------------------------------------------- building activity
function loadsFrom(s, i0) {
  const P = s._pieces, n = P.length, out = [], chunk = Math.max(2, Math.ceil((n - i0) / 9));
  for (let i = i0; i < n; i += chunk) {
    const i1 = Math.min(n, i + chunk); let cx = 0, cy = 0;
    for (let k = i; k < i1; k++) { const q = p0(P[k]); cx += q[0]; cy += q[1]; }
    out.push({ i0: i, i1, cx: cx / (i1 - i), cy: cy / (i1 - i) });
  }
  return out;
}
function beginBuild(s, c, extra) {
  const i0 = Math.floor(s.prog);
  const n = s._pieces.length;
  return { s, loads: loadsFrom(s, i0), li: 0, phase: 'go', t: 0, pt: 0, pieceT: clamp(7 / Math.max(1, n - i0), 0.06, 0.2), ...extra };
}
function startBuild(kind, c) {
  const p = planFor(kind, c); planCache[kind] = null;
  if (!p) return null;
  if (p.mode === 'resume') return beginBuild(p.s, c);
  if (p.mode === 'show') return { show: true, s: p.s, queue: trophies.filter(q => !q.shown), t: 0, phase: 'go' };
  if (p.mode === 'grow') {
    const s = p.s; s.level++; s.grownAt = world.age; s.prog = s._pieces.length;
    regen(s);
    s.prog = s._pieces.filter(q => q.lvl < s.level).length;
    s._n = -1;
    return beginBuild(s, c, { grow: true });
  }
  let pref;
  if (p.mode === 'replace') { pref = p.victim.x; removeStruct(p.victim); }
  const s = createStruct(kind, c, pref);
  return s ? beginBuild(s, c, { fresh: true }) : null;
}
function stepBuild(ses, dt) {
  const s = ses.s, c = BT.creature;
  if (!list.includes(s)) return true;
  ses.t += dt;
  learn.event('bina:' + s.id, genesFor(s), s);
  s._building = 1;
  if (ses.show) return stepShow(ses, dt, c);
  const ld = ses.loads[ses.li];
  if (!ld) return finishBuild(ses);
  const tx = wx(s, ld.cx), ty = Math.min(wy(s, ld.cy) - 34, H(tx) - c.r * 2);
  c.mode = 'fly';
  if (ses.phase === 'go') {
    ses.pt += dt;
    s._bit = null;
    if (c.flyTo(tx, ty, dt, 1.6) || ses.pt > 2.5) { ses.phase = 'place'; ses.pt = 0; }
  } else {
    const k = Math.min(1, dt * 3);
    c.x += (tx + Math.cos(world.t * 3) * 12 - c.x) * k; c.y += (ty + Math.sin(world.t * 4.2) * 7 - c.y) * k;
    s.prog = Math.min(ld.i1, s.prog + dt / ses.pieceT);
    const pi = Math.floor(s.prog), frac = s.prog - pi, P = s._pieces[pi];
    if (P && frac < 0.5) { const q = p0(P); s._bit = { x: wx(s, q[0]), y: wy(s, q[1]), k: frac * 2 }; } else s._bit = null;
    if (s.prog >= ld.i1) {
      ses.li++; ses.phase = 'go'; ses.pt = 0; s._flash = Math.max(s._flash || 0, 0.5);
      BT.bus.emit('hit', { kind: 'build', x: tx, y: ty + 34, hue: s.hue, strength: 0.2 });
      if (ses.li >= ses.loads.length) return finishBuild(ses);
    }
  }
  return false;
}
function finishBuild(ses) {
  const s = ses.s;
  s.prog = s._pieces.length; s._building = 0; s._bit = null; s._flash = 1; s._n = -1;
  lastBuild = world.t;
  BT.bus.emit('built', { kind: 'build', type: s.kind, id: s.id, x: s.x, y: s.y, hue: s.hue });
  if (s.kind === 'yuva') BT.creature.home = s.x + s.nestP.x;
  try { BT.creatureLook?.express?.('joy', 0.7); } catch (_) {}
  ses.finished = true;
  return true;
}
function stepShow(ses, dt, c) {
  const s = ses.s, q = ses.queue[0];
  if (!q) { lastBuild = world.t; s._building = 0; return true; }
  const items = sergiItems(s), idx = Math.max(0, items.indexOf(q)), slot = s._slots[Math.min(idx, s._slots.length - 1)] || { x: 0, y: s._py - 30 };
  const tx = wx(s, slot.x), ty = wy(s, slot.y) - 46;
  c.mode = 'fly';
  if (ses.phase === 'go') { ses.t2 = (ses.t2 || 0) + dt; if (c.flyTo(tx, ty, dt, 1.4) || ses.t2 > 3) { ses.phase = 'put'; ses.t2 = 0; q.shown = true; q._in = 0; s._items = null; } }
  else {
    ses.t2 += dt; c.x += (tx - c.x) * Math.min(1, dt * 4); c.y += (ty - 6 * Math.sin(ses.t2 * 6) - c.y) * Math.min(1, dt * 4);
    if (ses.t2 > 0.9) { ses.queue.shift(); ses.phase = 'go'; ses.t2 = 0; s._flash = 0.8; BT.bus.emit('hit', { kind: 'build', x: tx, y: ty, hue: q.hue, strength: 0.35 }); }
  }
  return false;
}
function endBuild(ses) { const s = ses?.s; if (s) { s._building = 0; s._bit = null; } }

for (const kind of KINDS) BT.addActivity({
  id: 'bina.' + kind, prior: PRIOR[kind], tags: ['yapma'], maxTime: 32,
  score: c => score(kind, c),
  start: c => startBuild(kind, c),
  update: stepBuild,
  end: endBuild
});

// ---------------------------------------------------------------- touring its own buildings (bina.gez)
function goPh(ses, ph) { ses.ph = ph; ses.t = 0; }
const grounded = c => world.t - (c.grounded ?? -9) < 0.2;
const STOP = {
  kule(ses, s, dt, c) {
    const tx = wx(s, s.top.x), ty = wy(s, s.top.y);
    if (ses.ph === 0) { c.mode = 'fly'; if (c.flyTo(tx, ty - 8, dt, 1.3) || ses.t > 6) goPh(ses, 1); }
    else if (ses.ph === 1) { c.mode = 'scripted'; c.x = tx + Math.sin(world.t * 9) * 2; c.y = ty; c.vx = c.vy = 0; if (ses.t > 0.7) { c.launch(ses.dir * (230 + Math.random() * 140), -400); goPh(ses, 2); } }
    else if (ses.t > 0.8 && grounded(c) && Math.hypot(c.vx, c.vy) < 170 || ses.t > 4.5) return true;
    return false;
  },
  kopru(ses, s, dt, c) {
    const A = s._A, B = s._B;
    if (ses.ph === 0) {
      if (ses.t === 0 || ses.from == null) ses.from = Math.abs(c.x - wx(s, A.x)) < Math.abs(c.x - wx(s, B.x)) ? -1 : 1;
      const E = ses.from < 0 ? A : B, tx = wx(s, E.x - ses.from * 14), ty = wy(s, s._deckY(E.x - ses.from * 14)) - 24;
      c.mode = 'fly'; if (c.flyTo(tx, ty, dt, 1.3) || ses.t > 6) { c.launch(-ses.from * 200, 10); goPh(ses, 1); }
    } else {
      const past = ses.from < 0 ? c.x > wx(s, B.x) + 20 : c.x < wx(s, A.x) - 20;
      if ((past && ses.t > 0.5) || ses.t > 6 || c.y > wy(s, Math.max(A.y, B.y)) + 260) return true;
    }
    return false;
  },
  ada(ses, s, dt, c) {
    const hw = s._hw, D = s._D;
    if (ses.ph === 0) { c.mode = 'fly'; if (c.flyTo(wx(s, 0), wy(s, s.top.y) - 10, dt, 1.25) || ses.t > 8) goPh(ses, 1); }
    else if (ses.ph === 1) { const an = ses.t * 2.2; c.mode = 'fly'; c.flyTo(wx(s, Math.cos(an) * hw * 1.3), wy(s, D * 0.5 + Math.sin(an) * D * 0.7), dt, 1.5); if (ses.t > 2.8) goPh(ses, 2); }
    else if (ses.ph === 2) { c.mode = 'fly'; if (c.flyTo(wx(s, 0), wy(s, s.top.y) - 6, dt, 1.4) || ses.t > 3) { c.launch((Math.random() - 0.5) * 90, 30); goPh(ses, 3); } }
    else if (ses.ph === 3) { if (ses.t > 1.7) { c.launch(ses.dir * (260 + Math.random() * 90), -280); goPh(ses, 4); } }
    else if (ses.t > 1 && grounded(c) && Math.hypot(c.vx, c.vy) < 170 || ses.t > 5) return true;
    return false;
  },
  yuva(ses, s, dt, c) {
    const tx = wx(s, s.nestP.x), ty = wy(s, s.nestP.y) - c.r;
    if (ses.ph === 0) { c.mode = 'fly'; if (c.flyTo(tx, ty, dt, 1.1) || ses.t > 6) { goPh(ses, 1); try { BT.creatureLook?.express?.('sleepy', 0.35); } catch (_) {} } }
    else { c.mode = 'scripted'; c.x = tx; c.y = ty + Math.sin(ses.t * 3) * 1.5; c.vx = c.vy = 0; if (ses.t > 1.5) return true; }
    return false;
  },
  sergi(ses, s, dt, c) {
    const y = wy(s, s._py - (s._Hc || 90) * 0.35);
    if (ses.ph === 0) { c.mode = 'fly'; if (c.flyTo(wx(s, s._xL + 10), y, dt, 1.2) || ses.t > 6) goPh(ses, 1); }
    else { c.mode = 'fly'; if (c.flyTo(wx(s, s._xR - 10), y + Math.sin(ses.t * 2) * 8, dt, 0.3) || ses.t > 7) return true; }
    return false;
  },
  kapi(ses, s, dt, c) {
    const G = s._gate, d = ses.dir, pts = [[-d * G.sp * 2.4, G.y], [d * G.sp * 2.4, G.y], [0, G.apex - 60], [-d * G.sp * 2.4, G.y], [d * G.sp * 2.6, G.y]];
    const p = pts[ses.ph]; if (!p) return true;
    c.mode = 'fly';
    if (c.flyTo(wx(s, p[0]), wy(s, p[1]), dt, 1.35) || ses.t > 5) goPh(ses, ses.ph + 1);
    return false;
  }
};
BT.addActivity({
  id: 'bina.gez', prior: 0.15, tags: ['oyun'], maxTime: 34,
  score(c) {
    let n = 0, love = 0;
    for (const s of list) if (done(s) && Math.abs(s.x - c.x) < 900) { n++; love += s.love; }
    return n ? Math.min(0.75, 0.25 + 0.08 * n + 0.05 * Math.min(4, love)) : 0;
  },
  start(c) {
    const pool = list.filter(s => done(s) && Math.abs(s.x - c.x) < 900);
    if (!pool.length) return null;
    const stops = [], n = Math.min(pool.length, 2 + (Math.random() < 0.5 ? 1 : 0));
    for (let i = 0; i < n; i++) { const s = softPick(pool, q => (1 + q.love) / (1 + Math.abs(q.x - c.x) / 300)); stops.push(s); pool.splice(pool.indexOf(s), 1); }
    return { stops, i: 0, ph: 0, t: 0, dir: Math.random() < 0.5 ? -1 : 1 };
  },
  update(ses, dt) {
    const c = BT.creature, s = ses.stops[ses.i];
    if (!s || !list.includes(s)) { ses.i++; goPh(ses, 0); ses.from = null; return ses.i >= ses.stops.length; }
    learn.event('bina:' + s.id, { ['bina:' + s.kind]: 0.6 }, s);
    s._visit = 1;
    const r = STOP[s.kind](ses, s, dt, c);
    ses.t += dt;
    if (r) { ses.i++; goPh(ses, 0); ses.from = null; ses.dir = Math.random() < 0.5 ? -1 : 1; if (c.mode !== 'physics') c.mode = 'fly'; return ses.i >= ses.stops.length; }
    return false;
  },
  end() { const c = BT.creature; if (c.mode === 'scripted') c.mode = 'fly'; }
});

// ---------------------------------------------------------------- physics: solid decks, platforms, floors
const lastHit = new WeakMap();
BT.physics.addCollider((body, h) => {
  for (const s of list) {
    if (!s._solids || !s.prog) continue;
    const ox = s.x, oy = s._ay + s._bob, bx = body.x - ox, by = body.y - oy, m = (body.r || 10) + 6;
    if (bx < s._x0 - m || bx > s._x1 + m || by < s._y0 - m || by > s._y1 + m) continue;
    for (const q of s._solids) {
      if (q.pi >= s.prog) continue;
      const hit = BT.physics.seg(body, ox + q.x0, oy + q.y0, ox + q.x1, oy + q.y1, q.e, q.fr);
      if (!hit) continue;
      if (s.style === 'asma' && q.p.dk) s._sw = Math.min(14, (s._sw || 0) + Math.max(0, -hit.vn) * 0.012);
      if (hit.vn < -170) {
        const lt = lastHit.get(body);
        if (!lt || world.t - lt > 0.35) {
          lastHit.set(body, world.t);
          s._flash = Math.max(s._flash || 0, clamp(-hit.vn / 700, 0.2, 1));
          body.touched?.({ key: 'bina:' + s.id, genes: { ['bina:' + s.kind]: 1 }, target: s, kind: 'build', x: hit.qx, y: hit.qy });
          BT.bus.emit('hit', { kind: 'build', x: hit.qx, y: hit.qy, hue: s.hue, strength: clamp(-hit.vn / 900, 0, 1) });
        }
      }
    }
  }
}, 'build');

// ---------------------------------------------------------------- the gallery's things: loved toys and discovered trophies
function sergiItems(s) {
  if (s._items && world.t - s._itemsT < 1.5) return s._items;
  const shown = trophies.filter(q => q.shown).slice().reverse(), toys = lovedToys, out = [];
  for (let i = 0; out.length < (s._slots?.length || 0) && (i < shown.length || i < toys.length); i++) {
    if (i < toys.length) out.push(toys[i]);
    if (i < shown.length && out.length < s._slots.length) out.push(shown[i]);
  }
  s._items = out; s._itemsT = world.t;
  return out;
}
const miniCache = new WeakMap();
function miniPath(q) {
  const P = new Path2D(), pt = v => Array.isArray(v) && Number.isFinite(v[0]) && Number.isFinite(v[1]) ? v : null;
  const segs = [], circ = [];
  for (const p of Array.isArray(q.parts) ? q.parts : []) {
    if (!p) continue;
    const a = pt(p.a), b = pt(p.b), c = pt(p.c);
    if (a && b) segs.push([a[0], a[1], b[0], b[1]]);
    else if (c) circ.push([c[0], c[1], Number.isFinite(p.r) ? p.r : Number.isFinite(p.len) ? p.len * 0.4 : 0.04]);
  }
  if (Array.isArray(q.post) && Number.isFinite(q.post[0])) segs.push([q.post[0], 0, q.post[0], q.post[1]]);
  if (!segs.length && !circ.length) {
    const r = mulberry32((q.id | 0) * 977 + 3);
    for (let i = 0; i < 3; i++) segs.push([r() - 0.5, -r(), r() - 0.5, -r()]);
    circ.push([0, -0.5, 0.15]);
  }
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const s of segs) { x0 = Math.min(x0, s[0], s[2]); x1 = Math.max(x1, s[0], s[2]); y0 = Math.min(y0, s[1], s[3]); y1 = Math.max(y1, s[1], s[3]); }
  for (const c of circ) { x0 = Math.min(x0, c[0] - c[2]); x1 = Math.max(x1, c[0] + c[2]); y0 = Math.min(y0, c[1] - c[2]); y1 = Math.max(y1, c[1] + c[2]); }
  const k = 1 / Math.max(1e-6, x1 - x0, y1 - y0), cx = (x0 + x1) / 2;
  const X = x => (x - cx) * k, Y = y => (y - y1) * k;
  for (const s of segs) { P.moveTo(X(s[0]), Y(s[1])); P.lineTo(X(s[2]), Y(s[3])); }
  for (const c of circ) { P.moveTo(X(c[0]) + c[2] * k, Y(c[1])); P.arc(X(c[0]), Y(c[1]), c[2] * k, 0, TAU); }
  return P;
}
const trophyCache = {};
function trophyPath(kind) {
  if (trophyCache[kind]) return trophyCache[kind];
  const P = new Path2D();
  P.moveTo(-0.28, 0); P.lineTo(0.28, 0); P.moveTo(0, 0); P.lineTo(0, -0.22);
  P.moveTo(-0.32, -0.62); P.quadraticCurveTo(-0.3, -0.22, 0, -0.22); P.quadraticCurveTo(0.3, -0.22, 0.32, -0.62); P.lineTo(-0.32, -0.62);
  const y = -0.98;
  switch (kind) {
    case 'kristal': P.moveTo(0, y - 0.24); P.lineTo(0.15, y); P.lineTo(0, y + 0.22); P.lineTo(-0.15, y); P.closePath(); P.moveTo(-0.15, y); P.lineTo(0.15, y); break;
    case 'tohum': P.moveTo(0, y - 0.24); P.quadraticCurveTo(0.22, y + 0.05, 0, y + 0.2); P.quadraticCurveTo(-0.22, y + 0.05, 0, y - 0.24); break;
    case 'pinar': for (let i = 0; i < 3; i++) { const yy = y - 0.14 + i * 0.13; P.moveTo(-0.2, yy); P.quadraticCurveTo(-0.1, yy - 0.08, 0, yy); P.quadraticCurveTo(0.1, yy + 0.08, 0.2, yy); } break;
    case 'magara': P.moveTo(-0.2, y + 0.2); P.lineTo(-0.2, y); P.arc(0, y, 0.2, PI, TAU); P.lineTo(0.2, y + 0.2); break;
    case 'yankı': case 'yanki': for (let i = 1; i <= 3; i++) { P.moveTo(0.07 * i * Math.cos(-2.3), y + 0.1 + 0.07 * i * Math.sin(-2.3)); P.arc(0, y + 0.1, 0.07 * i, -2.3, -0.84); } break;
    default: for (let i = 0; i <= 5; i++) { const an = -PI / 2 + i * 4 * PI / 5; const x = Math.cos(an) * 0.22, yy = y + Math.sin(an) * 0.22; if (i) P.lineTo(x, yy); else P.moveTo(x, yy); }
  }
  return (trophyCache[kind] = P);
}
BT.bus.on('discover', d => {
  const x = Number.isFinite(d?.x) ? d.x : BT.creature.x;
  let hue = BT.terrain?.biomeAt?.(x)?.hue; if (!Number.isFinite(hue)) hue = hueNow();
  trophies.push({ kind: String(d?.kind || 'iz').slice(0, 16), hue: Math.round(hue), t: Math.round(world.age), shown: false });
  if (trophies.length > 16) trophies.shift();
  planCache.sergi = null;
});

// ---------------------------------------------------------------- drawing
function strokeTwice(ctx, P, hue, alpha, warm, glow, lw = 1) {
  ctx.strokeStyle = warm ? `rgba(255,179,71,${0.26 * alpha})` : hsla(hue, 90, 60, (0.11 + 0.26 * glow) * alpha);
  ctx.lineWidth = (9 + 8 * glow) * lw; ctx.stroke(P);
  ctx.strokeStyle = warm ? `rgba(255,205,130,${0.95 * alpha})` : hsla(hue, 90, 66 + 20 * glow, 0.86 * alpha);
  ctx.lineWidth = 2.1 * lw; ctx.stroke(P);
}
function rebuildPath(s, k) {
  const P = new Path2D(), W = new Path2D(), full = k >= s._pieces.length, dyn = full && s.style === 'asma';
  let anyW = false;
  for (let i = 0; i < k; i++) { const p = s._pieces[i]; if (dyn && p.dk) continue; addPiece(P, W, p, 1); if (p.t >= 4) anyW = true; }
  s._P = P; s._W = anyW ? W : null; s._n = k;
}
function drawStruct(ctx, s, night, T) {
  const n = s._pieces.length, k = Math.floor(s.prog), full = k >= n;
  if (s._n !== k) rebuildPath(s, k);
  const warm = learn.warm(s), c = BT.creature;
  const glow = clamp(0.1 * Math.log1p(s.love) + (s._flash || 0) * 0.6 + (s._building ? 0.2 + 0.12 * Math.sin(T * 6) : 0) + (s._visit || 0) * 0.15, 0, 1);
  ctx.save(); ctx.translate(s.x, s._ay + s._bob);
  strokeTwice(ctx, s._P, s.hue, 1, warm, glow);
  if (s._W) {
    ctx.fillStyle = warm ? `rgba(255,190,100,${0.55})` : hsla(s.hue + 25, 100, 74, 0.2 + 0.45 * night + 0.06 * Math.sin(T * 1.7 + s.id));
    ctx.fill(s._W);
  }
  if (!full) {
    const p = s._pieces[k], frac = s.prog - k;
    if (p && frac > 0.5) { const P = new Path2D(), W = new Path2D(); addPiece(P, W, p, (frac - 0.5) * 2); strokeTwice(ctx, P, s.hue, 1, warm, 1); ctx.fillStyle = hsla(s.hue + 25, 100, 80, 0.7); ctx.fill(W); }
  }
  const col = (l, a) => warm ? `rgba(255,${150 + l},${60 + l * 0.6},${a})` : hsla(s.hue, 95, l, a);
  if (full) switch (s.kind) {
    case 'yuva': {
      const sleeping = c.mode === 'sleep' && Math.abs(c.x - (s.x + s.nestP.x)) < 60;
      const a = (0.1 + 0.08 * Math.sin(T * 1.3) + (sleeping ? 0.18 : 0)) * (0.6 + 0.6 * night), r = s._R * 0.75;
      const gr = ctx.createRadialGradient(0, s._fy - 10, 0, 0, s._fy - 10, r);
      gr.addColorStop(0, col(70, a)); gr.addColorStop(1, col(60, 0));
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, s._fy - 10, r, 0, TAU); ctx.fill();
      break;
    }
    case 'kule': {
      const b = s.beacon, pulse = 0.5 + 0.5 * Math.sin(T * 2.4 + s.id);
      ctx.fillStyle = col(78, 0.5 + 0.4 * pulse); ctx.beginPath(); ctx.arc(b.x, b.y, 3.5 + 1.5 * pulse, 0, TAU); ctx.fill();
      ctx.strokeStyle = col(70, 0.25 * (1 - pulse)); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(b.x, b.y, 8 + 22 * pulse, 0, TAU); ctx.stroke();
      break;
    }
    case 'kopru': if (s.style === 'asma') {
      const A = s._A, B = s._B, sw = (s._sw || 0) * Math.sin(T * 7) + 1.5 * Math.sin(T * 1.3 + s.id) + (BT.sky?.wind?.() ?? 0) * 3;
      const off = x => sw * Math.sin(PI * clamp((x - A.x) / (B.x - A.x), 0, 1));
      const P = new Path2D();
      for (const p of s._pieces) {
        if (!p.dk) continue; const a = p.a;
        if (p.dk === 2) { P.moveTo(a[0], a[1]); P.lineTo(a[2], a[3] + off(a[2])); }
        else { P.moveTo(a[0], a[1] + off(a[0])); P.lineTo(a[2], a[3] + off(a[2])); }
      }
      strokeTwice(ctx, P, s.hue, 1, warm, glow);
    } break;
    case 'ada': {
      const P = new Path2D(), W = new Path2D(), wind = BT.sky?.wind?.() ?? 0;
      for (const r of s._roots) {
        const sw = Math.sin(T * 0.9 + r.ph) * 9 * r.w + wind * 14, ex = r.x + sw, ey = r.y + r.len;
        P.moveTo(r.x, r.y); P.quadraticCurveTo(r.x + sw * 0.3 - sw * 0.2, r.y + r.len * 0.55, ex, ey);
        W.moveTo(ex + 2.4, ey); W.arc(ex, ey, 2.4 + Math.sin(T * 2 + r.ph), 0, TAU);
      }
      if (s._swing) { const w = s._swing, an = Math.sin(T * 1.8 + s.id) * 0.5, sx = w.x + Math.sin(an) * w.len, sy = w.y + Math.cos(an) * w.len; P.moveTo(w.x - 6, w.y); P.lineTo(sx - 6, sy); P.moveTo(w.x + 6, w.y); P.lineTo(sx + 6, sy); P.moveTo(sx - 9, sy); P.lineTo(sx + 9, sy); }
      for (const p of s._peb) { const y = p.y + Math.sin(T * 0.8 + p.ph) * 6, z = p.s; P.moveTo(p.x - z, y); P.lineTo(p.x, y - z * 0.6); P.lineTo(p.x + z, y); P.lineTo(p.x, y + z * 1.3); P.closePath(); }
      strokeTwice(ctx, P, s.hue, 0.8, warm, glow * 0.6, 0.8);
      ctx.fillStyle = col(78, 0.7); ctx.fill(W);
      if (s._fall) { ctx.fillStyle = col(80, 0.6); for (let i = 0; i < 6; i++) { const u = ((T * 0.5 + i / 6) % 1); ctx.fillRect(s._fall.x + Math.sin(i * 7) * 4 - 1.2, s._fall.y + 20 + u * 140, 2.4, 2.4 + 6 * u); } }
      break;
    }
    case 'sergi': drawItems(ctx, s, T, warm); break;
    case 'kapi': {
      const L = s._lamp, an = Math.sin(T * 1.4 + s.id) * 0.18 + (BT.sky?.wind?.() ?? 0) * 0.3, ex = L.x + Math.sin(an) * L.len, ey = L.y + Math.cos(an) * L.len;
      const P = new Path2D(); P.moveTo(L.x, L.y - 12); P.lineTo(ex, ey); strokeTwice(ctx, P, s.hue, 0.8, warm, 0.2, 0.7);
      const g = ctx.createRadialGradient(ex, ey + 6, 0, ex, ey + 6, 26); g.addColorStop(0, col(78, 0.45 + 0.25 * night)); g.addColorStop(1, col(60, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ex, ey + 6, 26, 0, TAU); ctx.fill();
      ctx.fillStyle = col(85, 0.9); ctx.beginPath(); ctx.arc(ex, ey + 6, 4, 0, TAU); ctx.fill();
      break;
    }
  }
  ctx.restore();
}
function drawItems(ctx, s, T, warm) {
  const items = sergiItems(s), c = BT.creature;
  items.forEach((q, i) => {
    const slot = s._slots[i]; if (!slot) return;
    const near = clamp(1 - Math.abs(wx(s, slot.x) - c.x) / 120, 0, 1), inK = q._in == null ? 1 : (q._in = Math.min(1, q._in + 0.02));
    const a = (0.55 + 0.3 * near + 0.1 * Math.sin(T * 2 + i)) * inK, size = slot.lo ? 22 : 18;
    const isToy = !('shown' in q);
    const hue = Number.isFinite(q.hue) ? q.hue : s.hue, qw = warm || learn.warm(q);
    ctx.save(); ctx.translate(slot.x, slot.y - (isToy ? 0 : 1)); ctx.scale(size, size);
    let P = isToy ? miniCache.get(q) : trophyPath(q.kind);
    if (isToy && !P) { P = miniPath(q); miniCache.set(q, P); }
    strokeTwice(ctx, P, hue, a, qw, 0.3 + 0.5 * near, 0.55 / size * 1.6);
    ctx.restore();
    ctx.fillStyle = hsla(hue, 100, 75, 0.12 * a + 0.12 * near);
    ctx.beginPath(); ctx.arc(slot.x, slot.y - size * 0.5, size * 0.9, 0, TAU); ctx.fill();
  });
}
function drawFx(ctx, T) {
  const c = BT.creature, cur = c.activity, ses = cur?.session;
  // a carried light-rod orbiting the creature while it fetches the next load
  if (ses && ses.s && ses.loads && ses.phase === 'go') {
    const an = T * 5, x = c.x + Math.cos(an) * 24, y = c.y + Math.sin(an) * 14, P = new Path2D();
    P.moveTo(x - 7 * Math.cos(an * 0.7), y - 7 * Math.sin(an * 0.7)); P.lineTo(x + 7 * Math.cos(an * 0.7), y + 7 * Math.sin(an * 0.7));
    strokeTwice(ctx, P, ses.s.hue, 0.9, learn.warm(ses.s), 0.8);
  }
  for (const s of list) {
    const b = s._bit; if (!b) continue;
    const k = b.k, mx = (c.x + b.x) / 2, my = Math.min(c.y, b.y) - 30;
    const x = (1 - k) * (1 - k) * c.x + 2 * k * (1 - k) * mx + k * k * b.x, y = (1 - k) * (1 - k) * c.y + 2 * k * (1 - k) * my + k * k * b.y;
    const P = new Path2D(); P.moveTo(lerp(c.x, x, 0.7), lerp(c.y, y, 0.7)); P.lineTo(x, y);
    strokeTwice(ctx, P, s.hue, 1, learn.warm(s), 1);
    ctx.fillStyle = hsla(s.hue, 100, 85, 0.95); ctx.beginPath(); ctx.arc(x, y, 3.2, 0, TAU); ctx.fill();
  }
  if (debris.length) {
    const L = BT.view.left() - 50, R = BT.view.right() + 50;
    for (const d of debris) {
      if (d.x < L || d.x > R) continue;
      const ca = Math.cos(d.a), sa = Math.sin(d.a), dx = d.dx * ca - d.dy * sa, dy = d.dx * sa + d.dy * ca;
      ctx.strokeStyle = hsla(d.hue, 90, 70, 0.8 * d.life); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(d.x - dx, d.y - dy); ctx.lineTo(d.x + dx, d.y + dy); ctx.stroke();
    }
  }
}

// ---------------------------------------------------------------- seeded opening
function seedWorld() {
  const c = BT.creature;
  const mk = (kind, pref, extra) => {
    const g = snapshotGenes();
    const s = { id: nextId, kind, seed: (Math.random() * 1e9) | 0, g, hue: Math.round(hueNow() + (Math.random() - 0.5) * 30 + 360) % 360,
      love: 0.6, level: 0, born: world.age - 60, grownAt: world.age - 60, prog: 0, ...extra };
    if (kind === 'kopru') {
      const site = bridgeSite(0, g);
      if (!site || site.lift > 10 || Math.abs((site.xa + site.xb) / 2) > 650) return null;
      Object.assign(s, site, { x: Math.round((site.xa + site.xb) / 2), style: g.kemer > 0.2 ? 'kemer' : 'asma' });
    } else {
      const x = groundSpot(kind, pref, 260) ?? groundSpot(kind, -pref, 260) ?? groundSpot(kind, pref, 900); if (x == null) return null;
      s.x = x;
    }
    nextId++; regen(s); s.prog = s._pieces.length; list.push(s); return s;
  };
  const nest = mk('yuva', -330, { level: 1 });
  if (nest) c.home = nest.x;
  // a bridge if the land offers a lake or a dip nearby, otherwise a tower
  if (!(Math.random() < 0.7 && mk('kopru', 0, {}))) mk('kule', nest && nest.x < 0 ? 330 : -330, {});
}

// ---------------------------------------------------------------- module
const ser = s => {
  const o = { id: s.id, kind: s.kind, x: s.x, seed: s.seed, hue: s.hue, love: Math.round(s.love * 100) / 100, level: s.level, g: s.g,
    born: Math.round(s.born), grownAt: Math.round(s.grownAt ?? s.born), prog: done(s) ? -1 : Math.round(s.prog * 10) / 10 };
  if (s.kind === 'kopru') { o.xa = s.xa; o.xb = s.xb; o.lift = Math.round(s.lift); o.style = s.style; }
  if (s.kind === 'ada') o.alt = s.alt;
  return o;
};
let dirty = null, dirtyT = 0;
BT.register({
  name: 'build', order: 45, layers: ['structures'],
  init(data, opts) {
    list = []; trophies = []; debris = []; nextId = 1;
    BT.land?.provide?.('build', () => list.filter(s => s.kind !== 'ada' && s._pieces).map(s => [s.x + s._x0 - 20, s.x + s._x1 + 20]));
    if (data && Array.isArray(data.list)) {
      for (const o of data.list) {
        if (!o || !GEN[o.kind] || !Number.isFinite(o.x)) continue;
        const s = { ...o, g: { ...SHAPE, ...(o.g || {}) }, love: +o.love || 0, level: clamp(o.level | 0, 0, MAXLV), prog: o.prog === -1 ? Infinity : +o.prog || 0 };
        try { regen(s); } catch (e) { console.error('[build] bad structure', e); continue; }
        if (o.prog === -1) s.prog = s._pieces.length;
        list.push(s);
      }
      trophies = Array.isArray(data.trophies) ? data.trophies.filter(q => q && q.kind).slice(-16) : [];
      nextId = Math.max(data.nextId | 0, ...list.map(s => s.id + 1), 1);
    } else if (!opts?.fresh) seedWorld();
    const nest = list.find(s => s.kind === 'yuva' && done(s));
    if (nest) BT.creature.home = nest.x;
  },
  update(dt) {
    const T = world.t, kf = Math.exp(-dt * 3), kw = Math.max(0, 1 - dt * 3);
    for (const s of list) {
      s._flash = (s._flash || 0) * kf; s._sw = (s._sw || 0) * Math.exp(-dt * 1.2); s._warm = (s._warm || 0) * kw; s._visit = (s._visit || 0) * kw;
      if (s.kind === 'ada') s._bob = Math.sin(T * 0.55 + (s.seed % 100)) * 6;
    }
    for (const q of trophies) if (q._warm) q._warm *= kw;
    if (T - itemsT > 1.5) { itemsT = T; lovedToys = lovedToyList(); }
    if (debris.length) {
      for (const d of debris) {
        d.vy += 900 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.a += d.va * dt; d.life -= dt / 2.4;
        const gy = H(d.x); if (d.y > gy - 2) { d.y = gy - 2; d.vy *= -0.3; d.vx *= 0.7; d.va *= 0.6; }
      }
      debris = debris.filter(d => d.life > 0);
    }
    if (dirty && T > dirtyT) {
      for (const s of list) if (s.kind !== 'ada' && s.x + s._x1 > dirty[0] && s.x + s._x0 < dirty[1]) { const p = s.prog, full = done(s); regen(s); s.prog = full ? s._pieces.length : Math.min(p, s._pieces.length); }
      dirty = null;
    }
  },
  draw(ctx, layer) {
    if (layer !== 'structures') return;
    const v = BT.view, L = v.left(), R = v.right(), top = v.top(), bot = v.bottom(), T = world.t;
    const night = clamp(1 - (BT.sky?.light?.() ?? 0.35), 0, 1);
    ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const s of list) {
      if (!s._pieces || s.x + s._x1 < L - 40 || s.x + s._x0 > R + 40) continue;
      const oy = s._ay + s._bob; if (oy + s._y1 < top - 40 || oy + s._y0 > bot + 40) continue;
      if (s.prog <= 0 && !s._building) continue;
      drawStruct(ctx, s, night, T);
    }
    drawFx(ctx, T);
  },
  save() {
    return { v: 1, nextId, list: list.map(ser), trophies: trophies.map(q => ({ kind: q.kind, hue: q.hue, t: q.t, shown: !!q.shown })) };
  }
});
BT.bus.on('sculpt', d => {
  if (!d || !Number.isFinite(d.x)) return;
  const w = Math.abs(d.w || 60) + 20;
  dirty = dirty ? [Math.min(dirty[0], d.x - w), Math.max(dirty[1], d.x + w)] : [d.x - w, d.x + w];
  dirtyT = world.t + 0.4;
});

// ---------------------------------------------------------------- API
BT.build = {
  list: () => list,
  nest() {
    const s = list.find(q => q.kind === 'yuva' && q._pieces && q.prog >= q._pieces.length * 0.6);
    return s ? { x: s.x + s.nestP.x, y: s._ay + s.nestP.y, id: s.id } : null;
  },
  platforms() {
    const out = [];
    for (const s of list) {
      if (!done(s)) continue;
      const oy = s._ay + s._bob;
      for (const p of s._plats) out.push({ x0: s.x + p.x0, x1: s.x + p.x1, y: oy + p.y, id: s.id });
    }
    return out;
  },
  near(x, r = 300) { return list.filter(s => Math.abs(s.x - x) < r); },
  trophies: () => trophies.slice(),
  KINDS
};
})();
