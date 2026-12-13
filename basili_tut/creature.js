/* Basılı Tut — yaratık bedeni (creature.js)
   Sahibi: Yaratık ajanı. Görünüş genleri, beden çizimi, duygu ifadesi, uyku, yüzme/zıplama/yuvarlanma,
   esneme-basılma (squash & stretch). Dışarıya: BT.creatureLook. Sözleşme: CONTRACT.md */
(function () {
'use strict';
const BT = window.BT;
if (!BT || !BT.register) { console.error('creature.js: core.js missing'); return; }
const { clamp, lerp, U, hsla } = BT.util;
const TAU = Math.PI * 2;
const learn = BT.learn;

// ---------------------------------------------------------------- genes (same as ref_v4)
const ASLEEP = -0.6;
const DEF = {
  hiz: 0.1, donus: 0.45, titresimF: -0.2, titresimA: 0.3, nabiz: 0.25, renk: 0.15, renkKayma: 0.2, iz: 0.35,
  kol: -0.1, kolBoy: 0.2, donme: 0.4, kivrim: -0.3,
  kuyruk: 0.05, kivilcim: -0.25, yildiz: ASLEEP, goz: ASLEEP, ses: ASLEEP, yanip: ASLEEP
};
const LOOK = ['hiz', 'donus', 'titresimF', 'titresimA', 'nabiz', 'renk', 'renkKayma', 'iz', 'kol', 'kolBoy', 'donme', 'kivrim'];
const ABIL = ['kuyruk', 'kivilcim', 'yildiz', 'goz', 'ses', 'yanip'];
const WEIGHT = { hiz: 0.8, donus: 0.8, titresimF: 0.9, titresimA: 0.9 };

const mainGet = n => learn.expr(n, DEF[n]);
// phenotype: get(name) -> gene value (-1..1)
function pheno(get, o) {
  o = o || {};
  const on = (n, th) => clamp((U(get(n)) - th) / (1 - th), 0, 1);
  o.pulse = 0.4 * U(get('nabiz'));
  o.hue = 360 * U(get('renk')) + 200; o.hueDrift = 160 * U(get('renkKayma'));
  o.trail = Math.round(12 + 150 * U(get('iz')));
  o.limbs = 1 + 8 * U(get('kol')); o.limbLen = 0.5 + 2.4 * U(get('kolBoy'));
  o.spin = get('donme') * 3.2; o.curl = get('kivrim') * 1.8;
  o.wobF = 0.4 + 6.5 * U(get('titresimF')); o.wobA = 1.3 * U(get('titresimA'));
  o.tail = Math.round(12 * on('kuyruk', 0.3)); o.sparks = 40 * on('kivilcim', 0.3);
  o.star = on('yildiz', 0.3); o.points = 3 + Math.round(o.star * 5);
  o.eyes = 1 + Math.round(2 * on('goz', 0.35));
  o.song = on('ses', 0.35); o.flash = on('yanip', 0.35);
  return o;
}
const P = pheno(mainGet, {});
const normHue = h => ((h % 360) + 360) % 360;
const curHue = () => normHue(P.hue + P.hueDrift * Math.sin(BT.world.t * 0.7));

// ---------------------------------------------------------------- visual state of the main creature
const V = {
  dx: 0, dy: 0, ang: -0.6, arm: 0, roll: 0, tilt: 0,
  sq: 0, sqv: 0, st: 0, stA: 0,
  J: 0, Sur: 0, C: 0, Z: 0,                     // displayed joy, surprise, curiosity, sleepiness
  eyeO: 1, blinkIn: 2.5, blinkT: 0, lookX: 0, lookY: 0,
  hopT: -1, gnd: 0, dyS: 0, hopDur: 0.45, hopH: 0, hopsLeft: 0, rollT: 0, moveCool: 3,
  swim: 0, waveAcc: 0, wasWater: false, burstAcc: 0, sparkAcc: 0, bubbleAcc: 0, emberAcc: 0, warmT: 0,
  yawn: -1, singAcc: 0, prevVy: 0, prevGround: -9, histAcc: 0, size: 16
};
const emo = { joy: 0, surprise: 0, curious: 0, sleepy: 0 };
let lookTgt = null, lookQuery = 0, sleepCool = 0, wired = false;

// position history ring (trail and tail beads) — redrawn every frame, nothing stays on the canvas
const HN = 240, hx = new Float32Array(HN), hy = new Float32Array(HN);
let hHead = 0, hCount = 0;
function histPush(x, y) { hHead = (hHead + 1) % HN; hx[hHead] = x; hy[hHead] = y; if (hCount < HN) hCount++; }
const hIdx = i => (hHead - i + HN * 2) % HN;   // i steps back

// ---------------------------------------------------------------- particles (world coords)
const parts = [], MAXP = 360;
function emit(k, x, y, vx, vy, life, hue, size) {
  if (parts.length >= MAXP) return null;
  const p = { k, x, y, vx, vy, life, max: life, hue, size, l: 70, g: 0, drag: 1.8, sy: 0, ph: Math.random() * TAU };
  parts.push(p); return p;
}
function burst(x, y, hue, n = 8, speed = 90) {
  const a0 = Math.random() * TAU;
  for (let i = 0; i < n; i++) {
    const a = a0 + i * TAU / n, v = speed * (0.6 + Math.random() * 0.6);
    const p = emit('dot', x, y, Math.cos(a) * v, Math.sin(a) * v, 0.7 + Math.random() * 0.4, hue + Math.random() * 40 - 20, 2.6);
    if (p) { p.l = 78; p.drag = 3.2; }
  }
  const r = emit('ring', x, y, 0, 0, 0.55, hue, 3); if (r) r.grow = speed * 0.35;
}
function embers(x, y, n) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * TAU, v = 20 + Math.random() * 70;
    const p = emit('ember', x + Math.cos(a) * 6, y + Math.sin(a) * 6, Math.cos(a) * v, Math.sin(a) * v - 25, 1.1 + Math.random() * 0.9, 28 + Math.random() * 12, 1.6 + Math.random() * 1.8);
    if (p) { p.g = -40; p.drag = 1.6; }
  }
}
function updateParts(dt) {
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.life -= dt;
    if (p.life <= 0 || (p.k === 'bub' && p.sy && p.y < p.sy)) { parts[i] = parts[parts.length - 1]; parts.pop(); continue; }
    const d = Math.max(0, 1 - p.drag * dt);
    p.vx *= d; p.vy = p.vy * d + p.g * dt;
    p.x += p.vx * dt; p.y += p.vy * dt;
    if (p.k === 'bubble') p.x += Math.sin(BT.world.t * 2.2 + p.ph) * 6 * dt;
  }
}
function drawParts(ctx) {
  const L = BT.view.left() - 60, R = BT.view.right() + 60, t = BT.world.t;
  ctx.globalCompositeOperation = 'lighter';
  for (const p of parts) {
    if (p.x < L || p.x > R) continue;
    const k = p.life / p.max;
    switch (p.k) {
      case 'dot': {
        const s = p.size * (0.5 + 0.5 * k);
        ctx.fillStyle = hsla(p.hue, 90, p.l, 0.25 * k); ctx.fillRect(p.x - s * 1.6, p.y - s * 1.6, s * 3.2, s * 3.2);
        ctx.fillStyle = hsla(p.hue, 90, p.l, 0.9 * k); ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
        break;
      }
      case 'ember': {   // warm, flickering: "the player understood me"
        const f = 0.65 + 0.35 * Math.sin(t * 23 + p.ph), s = p.size * (0.6 + 0.4 * k), a = Math.min(1, k * 1.6) * f;
        ctx.fillStyle = hsla(p.hue, 100, 60, 0.22 * a); ctx.beginPath(); ctx.arc(p.x, p.y, s * 2.6, 0, TAU); ctx.fill();
        ctx.fillStyle = hsla(p.hue + 8, 100, 74, 0.95 * a); ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
        break;
      }
      case 'ring': {
        const r = p.size + p.grow * (1 - k);
        ctx.strokeStyle = hsla(p.hue, 90, 72, 0.38 * k); ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, TAU); ctx.stroke();
        break;
      }
      case 'wave': {    // swimming: flat rings on the water surface
        const r = p.size + p.grow * (1 - k);
        ctx.strokeStyle = hsla(p.hue, 80, 70, 0.45 * k * k); ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.ellipse(p.x, p.y, r, r * 0.22, 0, 0, TAU); ctx.stroke();
        break;
      }
      case 'bubble':    // sleep: small rising light bubbles (no letters)
      case 'bub': {
        const s = p.size * (p.k === 'bubble' ? (1.2 - 0.7 * k) * 1.6 : 1), a = p.k === 'bubble' ? Math.min(1, (1 - k) * 4) * k : k;
        ctx.strokeStyle = hsla(p.hue, 80, 78, 0.6 * a); ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.arc(p.x, p.y, s, 0, TAU); ctx.stroke();
        ctx.fillStyle = hsla(p.hue, 80, 85, 0.5 * a); ctx.fillRect(p.x - s * 0.45, p.y - s * 0.45, s * 0.35, s * 0.35);
        break;
      }
    }
  }
}

// ---------------------------------------------------------------- the body, drawn in its own visual language
// S: {ang, arm, reach, tilt, J, Sur, Z, eyeO, lookX, lookY, sq, st, stA, swim, yawn, mouth}
const armPts = new Float32Array(16);
function drawBody(ctx, x, y, size, p, hue, S) {
  const t = BT.world.t;
  const col = (l, a) => hsla(hue, 90, l, a);
  ctx.save();
  ctx.translate(x, y);
  if (S.sq) ctx.scale(1 + 0.6 * S.sq, 1 - S.sq);
  if (S.st > 0.01) { ctx.rotate(S.stA); ctx.scale(1 + S.st, 1 / (1 + S.st)); ctx.rotate(-S.stA); }
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';

  // halo: grows with joy, flashes with surprise, dims in sleep
  const flash = p.flash * Math.pow(Math.max(0, Math.sin(t * 7)), 10);
  const hr = size * (3 + 3 * flash + 2.4 * S.J + 2.6 * S.Sur) * (1 - 0.4 * S.Z);
  const ha = clamp(0.3 + 0.5 * flash + 0.14 * S.J + 0.4 * S.Sur - 0.12 * S.Z, 0.05, 0.95);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, hr);
  g.addColorStop(0, col(60 + 25 * flash + 15 * S.Sur, ha)); g.addColorStop(0.45, col(55, ha * 0.3)); g.addColorStop(1, col(50, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, hr, 0, TAU); ctx.fill();

  // arms: thick faint pass, then thin bright pass
  const whole = Math.floor(p.limbs), part = p.limbs - whole, total = whole + (part > 0.02 ? 1 : 0);
  const curl = p.curl * 0.35 + S.Z * 0.45, wob = p.wobA * 0.25 * (1 - 0.8 * S.Z);
  for (let k = 0; k < total; k++) {
    const grow = k < whole ? 1 : part, len = size * p.limbLen * grow * S.reach;
    let ang = S.ang + S.arm + k * TAU / Math.max(1, total);
    if (S.swim > 0.01) ang += Math.sin(t * 5 + k * 1.3) * 0.7 * S.swim;
    let lx = 0, ly = 0;
    ctx.beginPath(); ctx.moveTo(0, 0);
    for (let s = 1; s <= 7; s++) {
      ang += curl + Math.sin(t * p.wobF * 3 + s + k) * wob;
      lx += Math.cos(ang) * len / 7; ly += Math.sin(ang) * len / 7; ctx.lineTo(lx, ly);
    }
    ctx.strokeStyle = col(55, 0.16 * grow); ctx.lineWidth = Math.max(3, size * 0.42 * grow); ctx.stroke();
    ctx.strokeStyle = col(66, 0.62 * grow); ctx.lineWidth = Math.max(1.2, size * 0.17 * grow); ctx.stroke();
    ctx.beginPath(); ctx.arc(lx, ly, size * (0.16 + 0.06 * S.J) * grow + 1, 0, TAU); ctx.fillStyle = col(78, 0.85 * grow); ctx.fill();
  }

  // body: circle that grows star points with the "yildiz" gene
  ctx.beginPath();
  if (p.star < 0.02) ctx.arc(0, 0, size, 0, TAU);
  else {
    const n = p.points, rot = S.ang + S.arm * 0.5, inner = size * (1 - 0.5 * p.star);
    for (let i = 0; i < n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? inner : size * (1 + 0.25 * p.star); ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
    ctx.closePath();
  }
  ctx.fillStyle = col(62, 0.82); ctx.fill();
  ctx.beginPath(); ctx.arc(-size * 0.2, -size * 0.3, size * 0.32, 0, TAU); ctx.fillStyle = col(88, 0.22); ctx.fill();

  // face: front-facing, glances toward what it looks at
  ctx.globalCompositeOperation = 'source-over';
  if (S.tilt) ctx.rotate(S.tilt);
  const fx = S.lookX * size * 0.22, fy = S.lookY * size * 0.16 - size * 0.14;
  const ne = p.eyes, er = size * (0.25 - 0.04 * (ne - 1)) * (1 + 0.25 * S.Sur), sp = size * (ne === 2 ? 0.52 : 0.56);
  const dark = 'rgba(7,8,15,.88)';
  for (let j = 0; j < ne; j++) {
    let ex = fx, ey = fy;
    if (ne === 2) ex += (j - 0.5) * sp;
    else if (ne === 3) { if (j < 2) { ex += (j - 0.5) * sp * 1.15; ey += size * 0.08; } else ey -= sp * 0.55; }
    const o = S.eyeO;
    if (o < 0.18) {   // closed: a soft line
      ctx.strokeStyle = dark; ctx.lineWidth = Math.max(1, size * 0.085);
      ctx.beginPath(); ctx.arc(ex, ey - er * 0.5, er * 1.05, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
    } else {
      ctx.fillStyle = dark; ctx.beginPath(); ctx.ellipse(ex, ey, er, er * Math.min(1.3, o), 0, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.85)';   // glint follows the gaze
      const gr = er * (0.3 + 0.08 * S.Sur);
      ctx.fillRect(ex + (S.lookX * 0.35 - 0.3) * er - gr / 2, ey + (S.lookY * 0.3 - 0.32) * er * Math.min(1, o) - gr / 2, gr, gr);
    }
  }
  // mouth: smile when happy, "o" when surprised or yawning
  const oo = Math.max(S.Sur * 0.8, S.yawn || 0), my = fy + size * (ne === 3 ? 0.62 : 0.56);
  if (oo > 0.2) {
    ctx.fillStyle = dark; ctx.beginPath(); ctx.ellipse(fx, my, size * (0.07 + 0.07 * oo), size * (0.05 + 0.11 * oo), 0, 0, TAU); ctx.fill();
  } else if (S.J > 0.3 && S.Z < 0.5) {
    ctx.strokeStyle = dark; ctx.lineWidth = Math.max(1, size * 0.08);
    const w = size * (0.1 + 0.1 * S.J);
    ctx.beginPath(); ctx.arc(fx, my - w * 0.7, w, 0.18 * Math.PI, 0.82 * Math.PI); ctx.stroke();
  }
  ctx.restore();
}

function drawTrail(ctx, size, hue, x, y) {
  let n = Math.min(hCount - 1, P.trail);
  // a fast straight flight would stretch the trail into a long bar: keep it to a length in the world
  const maxLen = 70 + P.trail * 1.2;
  for (let i = 1, len = 0, px = x, py = y; i <= n; i++) { const j = hIdx(i); len += Math.hypot(hx[j] - px, hy[j] - py); px = hx[j]; py = hy[j]; if (len > maxLen) { n = i; break; } }
  if (n > 2) {
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (let c = 0; c < n; c += 6) {
      const b = Math.min(n, c + 7), k = 1 - c / n;
      ctx.beginPath();
      if (c === 0) ctx.moveTo(x, y); else ctx.moveTo(hx[hIdx(c)], hy[hIdx(c)]);
      for (let i = c + 1; i <= b; i++) { const j = hIdx(i); ctx.lineTo(hx[j], hy[j]); }
      ctx.strokeStyle = hsla(hue - c * 0.6, 90, 58, 0.1 * k); ctx.lineWidth = Math.max(2, size * 1.6 * k); ctx.stroke();
      ctx.strokeStyle = hsla(hue - c * 0.6, 90, 66, 0.34 * k); ctx.lineWidth = Math.max(1, size * 0.6 * k); ctx.stroke();
    }
  }
  for (let i = 1; i <= P.tail; i++) {     // tail beads
    const back = i * 4; if (back >= hCount) break;
    const j = hIdx(back), r = Math.max(1, size * (0.75 - i * 0.05));
    ctx.beginPath(); ctx.arc(hx[j], hy[j], r, 0, TAU);
    ctx.fillStyle = hsla(hue + i * 9, 90, 62, 0.5 - i * 0.03); ctx.fill();
    ctx.fillStyle = hsla(hue + i * 9, 90, 82, 0.5 - i * 0.03); ctx.fillRect(hx[j] - r * 0.25, hy[j] - r * 0.25, r * 0.5, r * 0.5);
  }
}

// ---------------------------------------------------------------- emotions API
const ALIAS = { nese: 'joy', neşe: 'joy', happy: 'joy', saskinlik: 'surprise', şaşkınlık: 'surprise', merak: 'curious', curiosity: 'curious', uyku: 'sleepy', sleep: 'sleepy', tired: 'sleepy' };
function express(emotion, strength = 1, target) {
  const e = ALIAS[emotion] || emotion; if (!(e in emo)) return;
  const s = clamp(+strength || 0, 0, 1), c = BT.creature;
  emo[e] = Math.max(emo[e], s);
  const m = c.mood;
  if (e === 'joy') {
    if (m) m.joy = clamp(m.joy + 0.05 * s, 0, 1);
    if (s > 0.45 && c.mode !== 'sleep') burst(c.x + V.dx, c.y + V.dy, curHue() + 40, 7 + Math.round(5 * s), 70 + 60 * s);
  } else if (e === 'surprise') {
    if (c.mode !== 'sleep') { V.sqv -= 3 * s; V.eyeO = Math.max(V.eyeO, 1.2); const r = emit('ring', c.x + V.dx, c.y + V.dy, 0, 0, 0.5, curHue(), 8); if (r) r.grow = 60 * s; }
  } else if (e === 'curious') {
    if (m) m.curiosity = clamp(m.curiosity + 0.04 * s, 0, 1);
  }
  if (target && typeof target.x === 'number') lookAt(target.x, target.y, 2.5);
}
function lookAt(x, y, dur = 2) {
  if (typeof x !== 'number' || !isFinite(x)) return;
  if (typeof y !== 'number' || !isFinite(y)) y = (BT.terrain?.heightAt?.(x) ?? 0) - 10;
  lookTgt = { x, y, until: BT.world.t + dur };
}

// ---------------------------------------------------------------- mini creature (offspring etc.)
const miniP = {}, miniS = { ang: 0, arm: 0, reach: 1, tilt: 0, J: 0, Sur: 0, Z: 0, eyeO: 1, lookX: 0, lookY: 0, sq: 0, st: 0, stA: 0, swim: 0, yawn: 0 };
// genes: {genName: value} (missing ones come from the main creature). state (optional): {heading, joy, sleep, surprise, look:[dx,dy], phase}
function drawMini(ctx, x, y, size, genes, state) {
  const t = BT.world.t, st = state || {};
  const get = n => (genes && typeof genes[n] === 'number') ? genes[n] : mainGet(n);
  pheno(get, miniP);
  const ph = st.phase ?? (x * 0.013);
  const hue = normHue(miniP.hue + miniP.hueDrift * Math.sin(t * 0.7 + ph));
  const sleep = clamp(st.sleep || 0, 0, 1);
  const sz = size * (1 + miniP.pulse * Math.sin(t * (2.6 - 1.6 * sleep) + ph));
  miniS.ang = st.heading ?? 0; miniS.arm = t * miniP.spin * (1 - 0.8 * sleep) + ph;
  miniS.J = clamp(st.joy || 0, 0, 1); miniS.Sur = clamp(st.surprise || 0, 0, 1); miniS.Z = sleep;
  miniS.reach = 1 - 0.4 * sleep;
  const blink = ((t + ph * 3) % 3.7) < 0.12;
  miniS.eyeO = sleep > 0.6 || blink ? 0 : 1 - 0.5 * sleep + 0.3 * miniS.Sur;
  miniS.lookX = st.look ? clamp(st.look[0], -1, 1) : Math.sin(t * 0.6 + ph) * 0.4;
  miniS.lookY = st.look ? clamp(st.look[1], -1, 1) : 0;
  miniS.tilt = st.tilt || 0;
  const prev = ctx.globalCompositeOperation;
  drawBody(ctx, x, y, sz, miniP, hue, miniS);
  ctx.globalCompositeOperation = prev;
}

BT.creatureLook = {
  hue: curHue,
  drawMini, express, lookAt,
  burst: (x, y, hue, n) => burst(x, y, hue ?? curHue(), n),
  pheno: genes => pheno(n => (genes && typeof genes[n] === 'number') ? genes[n] : mainGet(n), {}),
  genes: () => { const o = {}; for (const n of LOOK.concat(ABIL)) o[n] = learn.gene(n, DEF[n]); return o; },
  emotion: () => ({ joy: V.J, surprise: V.Sur, curious: V.C, sleepy: V.Z }),
  GENES: LOOK.concat(ABIL),
  _v: V   // debug: visual state
};

// ---------------------------------------------------------------- sleep
function sleepSpot(c) {
  const T = BT.terrain, r = c.r;
  const n = BT.build?.nest?.();
  if (n && typeof n.x === 'number' && isFinite(n.x)) {
    const y = (typeof n.y === 'number' && isFinite(n.y)) ? n.y - r * 0.8 : (T?.heightAt?.(n.x) ?? 0) - r * 1.05;
    return { x: n.x, y };
  }
  const dry = x => { const w = T?.waterAt?.(x); const gy = T?.heightAt?.(x) ?? 0; return w == null || !isFinite(w) || w >= gy - 1; };
  let x = c.x;
  for (let i = 0; i < 16; i++) { const cand = c.x + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 50; if (dry(cand)) { x = cand; break; } }
  return { x, y: (T?.heightAt?.(x) ?? 0) - r * 1.05 };
}
function startYawn() { V.yawn = 0; V.sqv -= 1.5; }
const sleepAct = {
  id: 'uyku', prior: 0.1, tags: ['dinlenme'], maxTime: 100,
  score(c) {
    if (BT.world.t < sleepCool || c.mode === 'physics') return 0;
    const tired = c.mood?.tired || 0, night = !!BT.sky?.isNight?.();
    let s = 0;
    if (tired > 0.55) s = 0.5 + tired * 1.5;
    if (night) s += 0.25 + tired;
    return s;
  },
  start(c) { const sp = sleepSpot(c); return { phase: 'go', tx: sp.x, ty: sp.y, k: 0, slept: 0 }; },
  update(s, dt) {
    const c = BT.creature;
    if (s.phase === 'go') {
      c.mode = 'fly'; s.k += dt;
      const sp = s.k > 6 ? 1 : 0.6;
      if (c.flyTo(s.tx, s.ty, dt, sp) || s.k > 25) {
        s.phase = 'sleep'; c.mode = 'sleep'; c.vx = 0; c.vy = 0; s.k = 0;
        V.sqv += 2;
        BT.bus.emit('sleep');
      }
      return false;
    }
    if (s.phase === 'sleep') {
      c.mode = 'sleep'; s.slept += dt;
      const night = !!BT.sky?.isNight?.(), tired = c.mood?.tired || 0;
      if (s.slept > 8 && tired < 0.05 && (!night || s.slept > 35)) {
        s.phase = 'yawn'; s.k = 0; c.mode = 'scripted';
        BT.bus.emit('wake'); startYawn();
      }
      return false;
    }
    c.mode = 'scripted'; s.k += dt;
    return s.k > 1.9;
  },
  end(s) {
    const c = BT.creature;
    if (s.phase === 'sleep' || c.mode === 'sleep') { c.mode = 'fly'; if (s.phase === 'sleep') { BT.bus.emit('wake'); startYawn(); } }
    sleepCool = BT.world.t + 25;
  }
};

// ---------------------------------------------------------------- events
function wire() {
  if (wired) return; wired = true;
  const on = BT.bus.on, has = d => d && typeof d.x === 'number';
  on('reward', () => {
    const c = BT.creature;
    V.warmT = 1.4; embers(c.x + V.dx, c.y + V.dy, 16);
    express('joy', 0.55);
  });
  on('discover', d => { express('surprise', 0.9); express('curious', 0.9); if (has(d)) lookAt(d.x, d.y, 3.5); });
  on('unlock', () => { express('surprise', 1); express('joy', 0.8); });
  on('birth', d => { express('joy', 0.9); express('surprise', 0.5); if (has(d)) lookAt(d.x, d.y, 3); });
  on('built', d => { express('joy', 0.35); if (has(d)) lookAt(d.x, d.y, 2); });
  on('bloom', d => { express('joy', 0.3); if (has(d)) lookAt(d.x, d.y, 1.6); });
  on('fruit', d => { express('curious', 0.4); if (has(d)) lookAt(d.x, d.y, 1.6); });
  on('bell', d => { if (has(d)) lookAt(d.x, d.y, 1); });
  on('held', () => { if (BT.creature.mode !== 'sleep') express('surprise', 0.25); });
  on('day', d => { if (d && d.night) express('sleepy', 0.35); });
}

// ---------------------------------------------------------------- module
BT.register({
  name: 'creature', order: 30, layers: ['creature', 'fx'],
  init(data, opts) {
    const old = opts?.old || {}, migrated = !!(old.parca || old.dunya || old.ilk);   // an older creature keeps its own look
    for (const n of LOOK) learn.explore(n, DEF[n], WEIGHT[n] ?? 1);
    for (const n of ABIL) learn.explore(n, DEF[n], 0.7);
    if (opts?.fresh) {
      learn.set('renk', Math.random() * 2 - 1);    // a brand new colour too
    } else if (opts?.seeded && !migrated) {
      // the opening creature: lively, with two eyes and a short tail already awake
      learn.set('goz', 0.25); learn.set('kuyruk', 0.25); learn.set('kivilcim', 0);
      for (const n of ['goz', 'kuyruk', 'kivilcim']) learn.ex[n] = learn.g[n];
    }
    const c = BT.creature;
    if (data && data.mood && c.mood) {
      for (const k of ['joy', 'curiosity', 'tired']) if (typeof data.mood[k] === 'number') c.mood[k] = clamp(data.mood[k], 0, 1);
    }
    pheno(mainGet, P);
    wire();
    V.ang = c.heading;
    if (opts?.seeded) { emo.joy = 0.7; emo.curious = 0.4; }
  },

  update(dt) {
    const c = BT.creature, t = BT.world.t, T = BT.terrain, m = c.mood || (c.mood = { joy: 0.5, curiosity: 0.6, tired: 0 });
    pheno(mainGet, P);
    const sleeping = c.mode === 'sleep';

    // --- mood: soft drift (mind.js owns drives; this is only a fallback)
    if (!BT.mind) {
      if (!sleeping) m.tired = clamp(m.tired + dt / (c.mode === 'physics' ? 150 : 300), 0, 1);
      m.joy += (0.5 - m.joy) * Math.min(1, dt * 0.01);
    }
    if (sleeping) m.tired = Math.max(0, m.tired - dt * 0.05);

    // --- emotions decay, displayed values follow
    emo.joy = Math.max(0, emo.joy - dt * 0.3); emo.surprise = Math.max(0, emo.surprise - dt * 1.0);
    emo.curious = Math.max(0, emo.curious - dt * 0.25); emo.sleepy = Math.max(0, emo.sleepy - dt * 0.15);
    const zT = sleeping ? 1 : clamp(emo.sleepy + Math.max(0, m.tired - 0.55) * 1.6, 0, 0.85);
    const jT = clamp(emo.joy + Math.max(0, m.joy - 0.6) * 1.5 + learn.heldGlow * 0.25, 0, 1) * (1 - zT);
    const cT = clamp(emo.curious + Math.max(0, m.curiosity - 0.6), 0, 1) * (1 - zT);
    const kk = Math.min(1, dt * 4);
    V.J += (jT - V.J) * kk; V.Z += (zT - V.Z) * Math.min(1, dt * 2); V.C += (cT - V.C) * kk;
    V.Sur += (emo.surprise - V.Sur) * Math.min(1, dt * 10);

    // --- where it looks
    let lx = 0, ly = 0;
    const px = c.x + V.dx, py = c.y + V.dy;
    if (lookTgt && lookTgt.until > t) { const ddx = lookTgt.x - px, ddy = lookTgt.y - py, d = Math.hypot(ddx, ddy) || 1; lx = ddx / d; ly = ddy / d; }
    else {
      lookTgt = null;
      if (V.C > 0.35 && t > lookQuery) {
        lookQuery = t + 1;
        const u = T?.nearestUnexplored?.(c.x);
        if (u && typeof u.x === 'number' && Math.abs(u.x - c.x) < 700) lookAt(u.x, u.y, 1.1);
      }
      const ses = c.activity?.session, tg = ses?.target;
      if (tg && typeof tg.x === 'number' && typeof tg.y === 'number') { const ddx = tg.x - px, ddy = tg.y - py, d = Math.hypot(ddx, ddy) || 1; lx = ddx / d * 0.8; ly = ddy / d * 0.8; }
      else { const sp = Math.hypot(c.vx, c.vy); if (sp > 5 && !sleeping) { const f = Math.min(1, sp / 120) * 0.7; lx = c.vx / sp * f; ly = c.vy / sp * f; } }
    }
    const lk = Math.min(1, dt * 6);
    V.lookX += (lx - V.lookX) * lk; V.lookY += (ly - V.lookY) * lk;

    // --- blinking and eye opening
    V.blinkIn -= dt;
    if (V.blinkIn <= 0) { V.blinkT = 0.13; V.blinkIn = 2 + Math.random() * 3.5; }
    if (V.blinkT > 0) V.blinkT -= dt;
    let eo = 1 - 0.62 * V.Z + 0.45 * V.Sur;
    if (sleeping) eo = 0;
    if (V.blinkT > 0) eo = 0.05;
    if (V.yawn >= 0) eo = Math.min(eo, Math.abs(V.yawn / 1.8 - 0.55) < 0.35 ? 0.05 : 0.8);
    V.eyeO += (eo - V.eyeO) * Math.min(1, dt * 16);
    if (V.yawn >= 0) { V.yawn += dt; if (V.yawn > 1.8) V.yawn = -1; }

    // --- squash spring
    V.sqv += (-130 * V.sq - 9 * V.sqv) * dt; V.sq = clamp(V.sq + V.sqv * dt, -0.45, 0.5);

    // --- water
    const inWater = !!T?.isWater?.(c.x, c.y);
    const surf = inWater ? T?.waterAt?.(c.x) : null;
    V.swim += ((inWater ? 1 : 0) - V.swim) * Math.min(1, dt * 3);
    const hue = curHue();
    if (inWater !== V.wasWater) {
      V.wasWater = inWater;
      const sy = (typeof surf === 'number' && isFinite(surf)) ? surf : c.y;
      for (let i = 0; i < 2; i++) { const w = emit('wave', c.x, sy, 0, 0, 1.2 + i * 0.3, 195, 6); if (w) w.grow = 50 + i * 25; }
      for (let i = 0; i < 8; i++) { const p = emit('dot', c.x, sy, (Math.random() - 0.5) * 120, -60 - Math.random() * 120, 0.8, 195, 2.2); if (p) { p.g = 400; p.drag = 0.5; p.l = 80; } }
    }
    if (inWater) {
      V.waveAcc += dt;
      if (V.waveAcc > 0.5) {
        V.waveAcc = 0;
        if (typeof surf === 'number' && isFinite(surf) && c.y - surf < 70) { const w = emit('wave', c.x, surf, 0, 0, 1.4, hue, 5); if (w) w.grow = 36; }
        else { const b = emit('bub', c.x + (Math.random() - 0.5) * 10, c.y - V.size, (Math.random() - 0.5) * 10, -50, 3, hue, 1.5 + Math.random() * 2); if (b) { b.drag = 0; b.sy = (typeof surf === 'number' && isFinite(surf)) ? surf : -1e9; } }
      }
    }

    // --- physics mode: orientation, stretch with speed, squash on landing, rolling on the ground
    const ground = T?.heightAt?.(c.x) ?? 0;
    const sp = Math.hypot(c.vx, c.vy);
    let wantAng = V.ang, stT = 0;
    if (c.mode === 'physics') {
      if (sp > 60) wantAng = Math.atan2(c.vy, c.vx);
      const onGround = t - (c.grounded ?? -9) < 0.08;
      stT = onGround ? 0 : clamp(sp / 1700, 0, 0.42);
      if (c.grounded !== V.prevGround && t - c.grounded < 0.05) {
        const imp = Math.max(0, V.prevVy);
        if (imp > 140) { V.sqv += Math.min(5, imp * 0.006); }
        if (imp > 420) for (let i = 0; i < 8; i++) { const s = i < 4 ? -1 : 1, p = emit('dot', c.x + s * 6, c.y + c.r * 0.8, s * (40 + Math.random() * 90), -20 - Math.random() * 40, 0.6, hue, 1.8); if (p) p.drag = 4; }
      }
      if (onGround) V.roll += c.vx / Math.max(8, c.r) * dt;
      V.prevGround = c.grounded; V.prevVy = c.vy;
    } else {
      V.prevGround = c.grounded; V.prevVy = 0;
      if (!sleeping) wantAng = c.heading;
    }
    let da = wantAng - V.ang; da = Math.atan2(Math.sin(da), Math.cos(da));
    V.ang += da * Math.min(1, dt * 8);
    V.st += (stT - V.st) * Math.min(1, dt * 12);
    if (sp > 60 && c.mode === 'physics') V.stA = Math.atan2(c.vy, c.vx);

    // --- near the ground in flight: sometimes hop, sometimes roll
    let tdx = 0, tdy = 0;
    const nearGround = c.mode === 'fly' && !inWater && c.y > ground - c.r * 5;
    V.moveCool -= dt;
    if (nearGround && V.hopT < 0 && V.rollT <= 0 && V.moveCool <= 0 && Math.random() < dt * 0.35) {
      V.moveCool = 3 + Math.random() * 4;
      if (Math.abs(c.vx) > 25 && Math.random() < 0.45) V.rollT = 1.2 + Math.random() * 1.2;
      else { V.hopT = 0; V.hopsLeft = 1 + Math.floor(Math.random() * 3); V.hopH = 22 + Math.random() * 18; V.hopDur = 0.42; V.sqv -= 2.5; }
    }
    if (!nearGround) { V.rollT = 0; if (V.hopT >= 0 && c.mode !== 'fly') V.hopT = -1; }
    let arc = 0, gT = 0;
    if (V.hopT >= 0) {
      V.hopT += dt;
      const k = V.hopT / V.hopDur;
      if (k >= 1) {
        V.sqv += 3; V.hopsLeft--;
        if (V.hopsLeft > 0) { V.hopT = 0; V.hopH *= 0.6; V.hopDur *= 0.8; V.sqv -= 1.5; } else V.hopT = -1;
      } else arc = -Math.sin(Math.PI * k) * V.hopH;
      gT = Math.max(0, ground - c.r - c.y);              // hop from the ground itself
    }
    if (V.rollT > 0) {
      V.rollT -= dt;
      V.roll += c.vx / Math.max(8, c.r) * dt;
      gT = Math.max(0, ground - c.r - c.y);              // touch down while rolling
    } else if (c.mode !== 'physics') {
      const tgt = Math.round(V.roll / TAU) * TAU;
      V.roll += (tgt - V.roll) * Math.min(1, dt * 4);
    }
    V.gnd += (gT - V.gnd) * Math.min(1, dt * 9);
    // gentle hover bob, slower breathing in sleep, paddling bob in water, lean toward what interests it
    if (sleeping) tdy += Math.sin(t * 1.1) * 1.2;
    else if (c.mode === 'fly' && V.hopT < 0 && V.rollT <= 0) tdy += Math.sin(t * 2.1) * 2.2 * (1 - V.swim);
    tdy += Math.sin(t * 3.2) * 2.5 * V.swim;
    tdx += V.lookX * V.C * c.r * 0.45; tdy += V.lookY * V.C * c.r * 0.3;
    tdy -= V.Sur * 5;
    const ok = Math.min(1, dt * 10);
    V.dx += (tdx - V.dx) * ok; V.dyS += (tdy - V.dyS) * ok;
    V.dy = V.dyS + V.gnd + arc;
    V.tilt = V.roll + clamp(c.vx / 500, -0.22, 0.22) * (1 - V.Z) + V.lookX * V.C * 0.18 + (sleeping ? 0.25 : 0);

    // --- arms turn (faster with joy, still in sleep, sweep while swimming)
    const spinDir = P.spin >= 0 ? 1 : -1;
    V.arm += (P.spin * (1 - 0.9 * V.Z) * (1 - 0.6 * V.swim) + spinDir * V.J * 3.5) * dt;

    // --- size with pulse (slow breathing when asleep)
    const pulse = sleeping ? 0.07 * Math.sin(t * 1.1) : P.pulse * (1 - 0.5 * V.Z) * Math.sin(t * 2.6);
    V.size = c.r * 1.12 * (1 + pulse) * (1 + 0.12 * V.Sur);

    // --- history for the trail
    const dpx = c.x + V.dx, dpy = c.y + V.dy;
    if (hCount && Math.hypot(dpx - hx[hHead], dpy - hy[hHead]) > 300) hCount = 0;
    V.histAcc += dt;
    if (V.histAcc >= 1 / 60 || !hCount) { V.histAcc = Math.min(V.histAcc - 1 / 60, 0.05); if (V.histAcc < 0) V.histAcc = 0; histPush(dpx, dpy); }

    // --- particles: sparks gene, joy bursts, warm embers, sleep bubbles
    if (!sleeping) {
      V.sparkAcc += P.sparks * dt;
      while (V.sparkAcc >= 1) {
        V.sparkAcc--;
        const a = Math.random() * TAU, v = 30 + Math.random() * 90;
        const p = emit('dot', dpx, dpy, Math.cos(a) * v, Math.sin(a) * v, 0.9, hue + Math.random() * 60, 2.4);
        if (p) p.drag = 1.8;
      }
    } else V.sparkAcc = 0;
    if (V.J > 0.35) {
      V.burstAcc += dt * (0.3 + V.J * 1.4);
      if (V.burstAcc >= 1) {
        V.burstAcc = 0;
        const a = Math.random() * TAU, r = V.size * (1.5 + Math.random() * P.limbLen);
        burst(dpx + Math.cos(a) * r, dpy + Math.sin(a) * r, hue + 30 + Math.random() * 60, 6, 55 + 40 * V.J);
      }
    }
    V.warmT -= dt;
    if (V.warmT > 0 && learn.held) {
      V.emberAcc += dt * 22;
      while (V.emberAcc >= 1) { V.emberAcc--; embers(dpx, dpy, 1); }
    }
    if (sleeping) {
      V.bubbleAcc += dt;
      if (V.bubbleAcc > 0.85) {
        V.bubbleAcc = 0;
        const b = emit('bubble', dpx + V.size * 0.5, dpy - V.size * 0.9, 6 + Math.random() * 6, -16 - Math.random() * 8, 3.2, hue + 20, 1.6 + Math.random() * 1.4);
        if (b) b.drag = 0.1;
      }
    }

    // --- song: a soft pulse ring and a note when the "ses" ability is awake
    if (P.song > 0.02 && !sleeping) {
      V.singAcc += dt;
      if (V.singAcc > 0.9 / (0.6 + U(mainGet('titresimF')))) {
        V.singAcc = 0;
        const r = emit('ring', dpx, dpy, 0, 0, 0.8, hue + 40, V.size * 1.4); if (r) r.grow = 30 * P.song;
        BT.audio?.play?.('sing', hue, P.song);
      }
    }

    updateParts(dt);
  },

  draw(ctx, layer) {
    const c = BT.creature;
    if (layer === 'fx') { drawParts(ctx); return; }
    const x = c.x + V.dx, y = c.y + V.dy, hue = curHue(), size = V.size;
    ctx.globalCompositeOperation = 'lighter';
    drawTrail(ctx, size, hue, x, y);
    drawBody(ctx, x, y, size, P, hue, {
      ang: V.ang + V.roll, arm: V.arm, reach: (1 - 0.45 * V.Z) * (1 + 0.12 * V.J) * (V.yawn >= 0 ? 1 + 0.6 * Math.sin(Math.PI * V.yawn / 1.8) : 1),
      tilt: V.tilt, J: V.J, Sur: V.Sur, Z: V.Z, eyeO: V.eyeO, lookX: V.lookX, lookY: V.lookY,
      sq: V.sq - (V.yawn >= 0 ? 0.22 * Math.sin(Math.PI * V.yawn / 1.8) : 0), st: V.st, stA: V.stA, swim: V.swim,
      yawn: V.yawn >= 0 ? Math.sin(Math.PI * clamp(V.yawn / 1.6, 0, 1)) : 0
    });
  },

  save() {
    const m = BT.creature.mood || {}, r = v => Math.round((v || 0) * 1000) / 1000;
    return { mood: { joy: r(m.joy), curiosity: r(m.curiosity), tired: r(m.tired) } };
  }
});

BT.addActivity(sleepAct);
})();
