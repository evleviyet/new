/* Basılı Tut — soy (kin.js)
   Sahibi: Soy ajanı. Yaratığın yavruları: ışık tohumu → yumurta → yavru; kalıtım (görünüş + davranış genleri),
   küçük beyin (takip, keşif, oyuncak/top fiziği, kovalamaca, taklit, yuvada uyku), büyüme, yıldıza dönüşme,
   ana yaratıkla toplumsal etkinlikler. Dışarıya: BT.kin. Sözleşme: CONTRACT.md */
(function () {
'use strict';
const BT = window.BT;
if (!BT || !BT.register) { console.error('kin.js: core.js missing'); return; }
const { clamp, lerp, ease, U, gauss, hsla, softPick } = BT.util;
const TAU = Math.PI * 2;
const learn = BT.learn, W = BT.world;

// ---------------------------------------------------------------- constants
const LOOK = ['hiz', 'donus', 'titresimF', 'titresimA', 'nabiz', 'renk', 'renkKayma', 'iz', 'kol', 'kolBoy', 'donme', 'kivrim',
  'kuyruk', 'kivilcim', 'yildiz', 'goz', 'ses', 'yanip'];
const BEH = ['cesaret', 'merak', 'sadakat', 'oyun', 'hiz', 'uyku'];
const GROW_T = 420;          // seconds of its own life until fully grown
const LIFE_T = 1500;         // base life before it rises to become a star
const ASC_T = 9;             // seconds of the rising
const MIN_AGE = 150;         // the creature's age before its first child
const BIRTH_CD = 200;        // seconds between births (scaled by soy:dogur)
const HATCH_T = 4.5;
const WARM_RENK = 0.0667;    // renk gene that draws as orange (hue ≈ 32)

const kin = { kids: [], eggs: [], tree: [], stars: [], fx: [], nextId: 1, lastBirth: -1e9, ball: null, ghost: null,
  seededPending: false, topAct: null, topActT: -9, lastSing: -9, lastHit: -9, nightT: 0, dayT: 0 };

// ---------------------------------------------------------------- helpers
const C = () => BT.creature;
const ground = x => { const h = BT.terrain?.heightAt?.(x); return Number.isFinite(h) ? h : 0; };
const cap = () => ((BT.view?.W || 400) >= 700 ? 6 : 4);
const night = () => { try { return !!BT.sky?.isNight?.(); } catch (_) { return false; } };
const camHalf = () => (BT.view.W / 2) / (BT.view.zoom || 1);
const nearCam = (x, pad) => Math.abs(x - BT.view.cam.x) < camHalf() + pad;
const r3 = v => Math.round(v * 1000) / 1000;
const on = (g, th) => clamp((U(g) - th) / (1 - th), 0, 1);
const sgn = v => (v < 0 ? -1 : 1);
const angDiff = (a, b) => { const d = a - b; return Math.atan2(Math.sin(d), Math.cos(d)); };
const alive = k => k && kin.kids.includes(k) && k.state !== 'ascend';
const grounded = k => W.t - (k.grounded ?? -9) < 0.12 || k.y >= ground(k.x) - k.r - 1.5;
const kidSpeed = k => (70 + 110 * U(k.beh.hiz)) * (0.75 + 0.35 * k.grow);
const awake = k => k.state !== 'ascend' && !k.lock && !k.sleep && !k._inHut;
const avail = () => kin.kids.filter(awake);
// its own hut in the town (BT.town.hutOf), door spot {x, y} or null
function hutOf(k) {
  let h = null; try { h = BT.town?.hutOf?.(k.id); } catch (_) { h = null; }
  if (!h || !Number.isFinite(h.x)) return null;
  return { x: h.x - 4, y: Number.isFinite(h.y) ? h.y : ground(h.x) };
}
// kids go to bed when the parent sleeps or rests, or late at night once they are tired;
// a kid with a hut goes home soon after night falls (staggered a little per kid)
const parentResting = () => { const c = BT.creature; return c.mode === 'sleep' || !!c.activity?.a?.tags?.includes('dinlenme'); };
const goHome = k => kin.nightT > 1.5 + (k.id % 5) * 1.5 && !!hutOf(k);
const bedtime = k => (parentResting() && W.t - (k._wokeT ?? -1e9) > 60) || k.energy < 0.12 || (night() && (k.energy < 0.55 || goHome(k)));
function enterHut(k, hut, instant) {
  k._inHut = true; k._door = hut.x; k._in = instant ? 1 : Math.min(k._in || 0, 0.99); k.sleep = true; k.napT = 0;
  k.vx = k.vy = 0; k.trail.length = 0; k.style = 'hut'; k.lookAt = null;
  if (!instant && BT.view.visible(hut.x - 20, hut.x + 20)) fx(hut.x, hut.y - 6, 0, 0, 0.9, k.hue, 8, true);
}
function exitHut(k, quiet) {
  if (!k._inHut) return;
  k._inHut = false; k.sleep = false; k._wokeT = W.t; k.x = k._door ?? k.x; k.y = ground(k.x) - k.r; k.vx = k.vy = 0;
  if (quiet) { k._in = 0; return; }
  setState(k, 'stretch', 99); k.surprise = 0.3; k._hopped = false;
  if (BT.view.visible(k.x - 20, k.x + 20)) burst(k.x, k.y, k.hue, 5, 35);
}

function nestPos() {
  let n = null; try { n = BT.build?.nest?.(); } catch (_) { n = null; }
  if (!n) return null;
  const x = n.x ?? n[0], y = n.y ?? n[1];
  if (!Number.isFinite(x)) return null;
  return { x, y: Number.isFinite(y) ? y : null };
}
function toyPos(t) {
  if (!t) return null;
  let x = t.x ?? t.cx ?? t.ax ?? t.pos?.x ?? t.anchor?.x;
  if (!Number.isFinite(x) && Number.isFinite(t.x0) && Number.isFinite(t.x1)) x = (t.x0 + t.x1) / 2;
  if (!Number.isFinite(x)) return null;
  const g = ground(x);
  let y = t.top ?? t.y0 ?? t.cy ?? t.y ?? t.pos?.y;
  if (!Number.isFinite(y) || y > g - 8) y = g - 55;
  return { x, y, toy: t };
}
function nearestToy(x, maxD) {
  let t = null; try { t = BT.toys?.nearest?.(x); } catch (_) { t = null; }
  const p = toyPos(t);
  return p && Math.abs(p.x - x) < maxD ? p : null;
}
function nearestOf(list, x, maxD) {
  let best = null, bd = maxD;
  if (!Array.isArray(list)) return null;
  for (const o of list) { const ox = o && (o.x ?? ((o.x0 + o.x1) / 2)); if (!Number.isFinite(ox)) continue; const d = Math.abs(ox - x); if (d < bd) { bd = d; best = o; } }
  return best;
}
function parentOf(k) {
  if (k.parent) { const p = kin.kids.find(q => q.id === k.parent && q.state !== 'ascend'); if (p) return p; }
  return C();
}

// ---------------------------------------------------------------- particles & rings (world coords, cheap)
function fx(x, y, vx, vy, life, h, s, ring) {
  if (kin.fx.length > 220) return;
  kin.fx.push({ x, y, vx, vy, life, max: life, h, s, ring: !!ring });
}
function burst(x, y, h, n, sp) {
  for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = sp * (0.4 + Math.random() * 0.7); fx(x, y, Math.cos(a) * v, Math.sin(a) * v, 0.6 + Math.random() * 0.5, h + Math.random() * 40 - 20, 1.6 + Math.random() * 1.4); }
  fx(x, y, 0, 0, 0.6, h, sp * 0.4, true);
}

// ---------------------------------------------------------------- genes
function mainGenes() {
  const g = {}; for (const n of LOOK) g[n] = r3(clamp(learn.expr(n) + gauss() * 0.12, -1, 1)); return g;
}
function mutate(src, s) { const g = {}; for (const n in src) g[n] = r3(clamp(src[n] + gauss() * s, -1, 1)); return g; }
function mainBeh() {
  const e = n => learn.expr(n, 0);
  return {
    cesaret: r3(clamp(gauss() * 0.35 + 0.4 * e('soy:firlat'), -1, 1)),
    merak: r3(clamp(gauss() * 0.35 + 0.4 * e('soy:ogret'), -1, 1)),
    sadakat: r3(clamp(gauss() * 0.35 + 0.4 * e('soy:ninni'), -1, 1)),
    oyun: r3(clamp(gauss() * 0.35 + 0.4 * e('soy:kovala'), -1, 1)),
    hiz: r3(clamp(gauss() * 0.35 + 0.3 * e('hiz'), -1, 1)),
    uyku: r3(clamp(gauss() * 0.35, -1, 1))
  };
}
function prep(k) {
  const g = k.genes, get = n => (typeof g[n] === 'number' ? g[n] : 0);
  const star = on(get('yildiz'), 0.3);
  k._p = {
    hue: 360 * U(get('renk')) + 200, drift: 160 * U(get('renkKayma')), pulse: 0.4 * U(get('nabiz')),
    limbs: Math.min(6, 1 + 8 * U(get('kol'))), limbLen: 0.5 + 2.2 * U(get('kolBoy')), spin: get('donme') * 3.2, curl: get('kivrim') * 1.8,
    wobF: 0.4 + 6.5 * U(get('titresimF')), wobA: 1.3 * U(get('titresimA')), star, points: 3 + Math.round(star * 5),
    eyes: 1 + Math.round(2 * on(get('goz'), 0.35)), flash: on(get('yanip'), 0.35), trail: 4 + Math.round(10 * U(get('iz')))
  };
  k.hue = ((k._p.hue % 360) + 360) % 360;
  k._gw = Object.assign({}, g, { renk: WARM_RENK, renkKayma: -1 });
  k._st = { heading: 0, joy: 0, sleep: 0, surprise: 0, look: [0, 0], phase: k.id * 1.7, tilt: 0 };
}
function makeKid(o) {
  const k = {
    id: o.id ?? kin.nextId++, gen: o.gen || 1, parent: o.parent || 0, genes: o.genes, beh: o.beh,
    pref: o.pref || {}, age: o.age || 0, love: o.love || 0, skill: o.skill || 0, energy: o.energy ?? 1,
    life: o.life || (LIFE_T + Math.random() * 600), x: o.x, y: o.y, vx: 0, vy: 0, r: 5, grow: 0, isKin: true,
    state: 'follow', st: 0, think: 0.4 + Math.random(), joy: 0.7, surprise: 0, look: 0, side: sgn(Math.random() - 0.5) * (22 + Math.random() * 40),
    hopT: 0, lock: null, tx: o.x, ty: o.y, style: 'hop', spd: 60, sub: null, partner: null, sleep: false, napT: 0,
    asc: 0, hopV: 0, trail: [], trailAcc: 0, grounded: -9, noGravity: false, _warm: 0, _toyHit: -9, lookAt: null
  };
  k.touched = info => kidTouched(k, info);
  prep(k);
  if (k.id >= kin.nextId) kin.nextId = k.id + 1;
  k.grow = clamp(k.age / GROW_T, 0, 1); k.r = 5 + 6 * ease(k.grow);
  return k;
}
function treeAdd(k) {
  kin.tree.push({ id: k.id, p: k.parent, g: k.gen, h: Math.round(k.hue), b: Math.round(W.age), d: null });
  if (kin.tree.length > 80) kin.tree.splice(0, kin.tree.length - 80);
}

// ---------------------------------------------------------------- seeds, eggs, hatching
function canBirth() {
  if (kin.kids.length + kin.eggs.length >= cap()) return false;
  if (W.age < MIN_AGE) return false;
  const cd = BIRTH_CD * (1.3 - 0.6 * U(learn.expr('soy:dogur', 0)));
  return W.age - kin.lastBirth > cd;
}
function layEgg(x, y, genes, beh, parent, gen) {
  const g = { renk: genes.renk ?? 0, renkKayma: genes.renkKayma ?? 0 };
  const hue = (((360 * U(g.renk) + 200) % 360) + 360) % 360;
  const e = { x, y, vx: (Math.random() - 0.5) * 30, vy: 60, r: 4, phase: 'seed', t: 0, hatch: HATCH_T, genes, beh, parent, gen, hue, love: 0, kid: null, grounded: -9 };
  kin.eggs.push(e); kin.lastBirth = W.age;
  burst(x, y, hue, 8, 60);
  return e;
}
function hatch(e) {
  const k = makeKid({ x: e.x, y: e.y - 6, genes: e.genes, beh: e.beh, parent: e.parent, gen: e.gen, love: e.love * 0.5 });
  k.vy = -260; k.joy = 1; k.surprise = 1; k.state = 'romp'; k.think = 6; k.hopT = 0.6;
  kin.kids.push(k); treeAdd(k); e.kid = k;
  burst(e.x, e.y, e.hue, 16, 120); fx(e.x, e.y, 0, 0, 1.1, e.hue, 60, true);
  BT.bus.emit('birth', { x: e.x, y: e.y, id: k.id, hue: k.hue });
  if (!kin.ball) spawnBall(e.x + 30);
  return k;
}
function updateEggs(dt) {
  for (let i = kin.eggs.length - 1; i >= 0; i--) {
    const e = kin.eggs[i];
    e.t += dt;
    if (e.phase === 'seed') {
      if (nearCam(e.x, 600)) BT.physics.step(e, dt); else { e.y = ground(e.x) - e.r; e.grounded = W.t; }
      if (Math.random() < dt * 30) fx(e.x, e.y, (Math.random() - 0.5) * 10, -10, 0.5, e.hue, 1.5);
      if ((grounded(e) && e.t > 0.3) || e.t > 4) { e.phase = 'egg'; e.t = 0; e.vx *= 0.2; fx(e.x, e.y, 0, 0, 0.7, e.hue, 30, true); }
    } else {
      if (nearCam(e.x, 600)) { e.vx *= Math.exp(-dt * 4); BT.physics.step(e, dt); } else e.y = ground(e.x) - e.r;
      if (e.t > e.hatch * 0.6 && Math.random() < dt * 6) fx(e.x + (Math.random() - 0.5) * 8, e.y - 4, 0, -20, 0.5, e.hue + 30, 1.2);
      if (e.t >= e.hatch) { kin.eggs.splice(i, 1); hatch(e); }
    }
  }
}

// ---------------------------------------------------------------- the light ball the kids play with
function spawnBall(x) {
  kin.ball = { x, y: ground(x) - 40, vx: 0, vy: 0, r: 5, isBall: true, hue: (C().x * 0.1 + 200) % 360, last: -9, grounded: -9 };
}
function updateBall(dt) {
  const B = kin.ball; if (!B) return;
  if (!kin.kids.length) { kin.ball = null; return; }
  const c = C();
  // the creature kicks it when it flies through
  const dx = B.x - c.x, dy = B.y - c.y, lim = B.r + (c.r || 16);
  if (dx * dx + dy * dy < lim * lim) {
    const d = Math.hypot(dx, dy) || 1, nx = dx / d, ny = dy / d;
    B.x = c.x + nx * lim; B.y = c.y + ny * lim;
    const rv = (c.vx - B.vx) * nx + (c.vy - B.vy) * ny;
    if (rv > 0) { B.vx += nx * rv * 0.9; B.vy += ny * rv * 0.9 - 80; B.last = W.t; hitFx(B.x, B.y, B.hue, 0.3); }
  }
  if (nearCam(B.x, 400) || W.t - B.last < 3) {
    BT.physics.step(B, dt);
    const g = ground(B.x);
    if (B.y > g + 40) { B.y = g - B.r; B.vy = 0; }
  } else B.y = ground(B.x) - B.r;
  // lost far away: bring it back near a kid
  const k0 = kin.kids[0];
  if (k0 && Math.abs(B.x - k0.x) > 1400) { B.x = k0.x + 30; B.y = ground(B.x) - 60; B.vx = B.vy = 0; }
  if (!Number.isFinite(B.x + B.y + B.vx + B.vy)) spawnBall(c.x);
}
function hitFx(x, y, h, s) {
  if (W.t - kin.lastHit < 0.12) return;
  kin.lastHit = W.t;
  if (BT.view.visible(x - 20, x + 20)) BT.bus.emit('hit', { kind: 'kin', x, y, hue: h, strength: s });
  burst(x, y, h, 4, 50);
}

// ---------------------------------------------------------------- collisions: kids are soft round bodies for everybody
BT.physics.addCollider((b, h) => {
  const ks = kin.kids;
  for (let i = 0; i < ks.length; i++) {
    const k = ks[i];
    if (k === b || k.state === 'ascend' || k.style === 'held' || k._inHut) continue;
    const lim = (b.r || 10) + k.r, dx = b.x - k.x, dy = b.y - k.y;
    if (dx > lim || dx < -lim || dy > lim || dy < -lim) continue;
    if (b.isBall) {
      if (BT.physics.circle(b, k.x, k.y, k.r, 0.75, 0.02, () => [k.vx, k.vy - 60])) { b.last = W.t; kidTouched(k, { kind: 'top' }); }
    } else if (b.isKin) {
      if (BT.physics.circle(b, k.x, k.y, k.r, 0.3, 0.05, () => [k.vx * 0.5, k.vy * 0.5])) b.touched?.({ kind: 'kin', other: k, x: k.x, y: k.y });
    } else {
      const hit = BT.physics.circle(b, k.x, k.y, k.r, 0.55, 0.03, () => [k.vx, k.vy]);
      if (hit) {
        k.joy = Math.min(1, k.joy + 0.1); k.surprise = 1;
        b.touched?.({ key: 'soy:' + k.id, genes: { 'soy:oyun': 0.5 }, target: k, kind: 'kin', x: hit.qx, y: hit.qy });
      }
    }
  }
  // a kid running into the ball kicks it (the ball is light)
  const B = kin.ball;
  if (B && b.isKin) {
    const dx = B.x - b.x, dy = B.y - b.y, lim = B.r + b.r, d2 = dx * dx + dy * dy;
    if (d2 < lim * lim && d2 > 1e-6) {
      const d = Math.sqrt(d2), nx = dx / d, ny = dy / d;
      B.x = b.x + nx * lim; B.y = b.y + ny * lim;
      const rv = (b.vx - B.vx) * nx + (b.vy - B.vy) * ny;
      if (rv > 0) { B.vx += nx * rv * 1.5; B.vy += ny * rv * 1.5 - 70; b.vx -= nx * rv * 0.25; b.vy -= ny * rv * 0.25; }
      B.last = W.t; b.touched?.({ kind: 'top', x: B.x, y: B.y });
    }
  }
}, 'kin');

// a kid's own learning from what it touches (never the main creature's reward)
function kidTouched(k, info) {
  if (!info) return;
  const kind = String(info.kind || '');
  if (kind === 'kin') { k.joy = Math.min(1, k.joy + 0.02); return; }
  if (kind === 'top') {
    if (W.t - (k._ballT || -9) > 0.3) {
      k._ballT = W.t; k.joy = Math.min(1, k.joy + 0.12); k.pref.ball = clamp((k.pref.ball || 0) + 0.02, -1, 2);
      hitFx(kin.ball ? kin.ball.x : k.x, kin.ball ? kin.ball.y : k.y, k.hue, 0.25);
      if (BT.view.visible(k.x - 20, k.x + 20)) learn.event('soy:top:' + k.id, { 'soy:oyun': 0.6 }, k);
    }
    return;
  }
  if (/terrain|arazi|ground|zemin|su|water/.test(kind)) return;
  if (W.t - k._toyHit > 0.25) {
    k.joy = Math.min(1, k.joy + 0.15); k.surprise = 0.6; k.pref.toy = clamp((k.pref.toy || 0) + 0.03, -1, 2);
    hitFx(info.x ?? k.x, info.y ?? k.y, k.hue, 0.35);
    if (BT.view.visible(k.x - 20, k.x + 20)) learn.event('soy:oyuncak:' + k.id, { 'soy:oyun': 0.6 }, k);
  }
  k._toyHit = W.t;
}

// ---------------------------------------------------------------- the little brain
function topAct() {
  if (W.t - kin.topActT < 1.5) return kin.topAct;
  kin.topActT = W.t;
  let best = null, bv = -9;
  for (const a of BT.activities) { if (a.id.startsWith('soy.')) continue; const v = learn.gene('act:' + a.id); if (v > bv) { bv = v; best = a; } }
  kin.topAct = best ? { a: best, v: bv } : null;
  return kin.topAct;
}
function imitateMode(a, k) {
  const tags = (a && a.tags) || [];
  if (tags.includes('müzik')) return 'sing';
  if (tags.includes('hava')) return 'sky';
  if (tags.includes('arazi')) return 'dig';
  if (tags.includes('bakım')) return 'tend';
  if (tags.includes('yapma')) return 'build';
  if (tags.includes('dinlenme')) return 'nap';
  if (tags.includes('keşif')) return 'explore';
  if (tags.includes('oyun') || tags.includes('fizik')) return nearestToy(k.x, 500) ? 'toy' : 'ball';
  return 'mirror';
}
function setState(k, s, think) {
  k.state = s; k.st = 0; k.think = think ?? (4 + Math.random() * 5); k.sub = null; k.partner = k.state === 'chase' || k.state === 'flee' ? k.partner : null;
  if (s !== 'sleep') k.sleep = false;
}
function think(k) {
  const c = C(), p = parentOf(k), b = k.beh, pr = n => (k.pref[n] || 0) * 1.2;
  if (bedtime(k)) { setState(k, 'sleep', 4); return; }
  if (k.grow > 0.9 && k.love >= 1.5 && k.joy > 0.55 && canBirth() && Math.random() < 0.35) { setState(k, 'lay', 6); return; }
  const dp = Math.abs(p.x - k.x), others = avail().filter(o => o !== k).length;
  const toy = nearestToy(k.x, 500), top = topAct();
  const w = {
    follow: 0.8 + 1.2 * U(b.sadakat) + (dp > 260 ? 4 : 0) + pr('follow'),
    romp: (p === c ? (c.activity ? 0.3 : 0.9) : 0.5) + U(b.oyun) * 0.6 + pr('romp'),
    explore: 0.4 + 1.2 * U(b.merak) + pr('explore'),
    toy: toy ? 0.6 + 1.4 * U(b.oyun) + pr('toy') : 0,
    ball: kin.ball ? 0.4 + U(b.oyun) + pr('ball') : 0,
    chase: others ? 0.5 + U(b.oyun) + pr('chase') : 0,
    imitate: 0.3 + 0.8 * U(b.sadakat) + Math.max(0, top ? top.v : 0) + (c.activity && !c.activity.a.id.startsWith('soy.') ? 0.6 : 0) + pr('imitate')
  };
  const keys = Object.keys(w);
  const s = softPick(keys, n => Math.max(0, w[n]) * (n === k.state ? 0.5 : 1));
  if (!s) { setState(k, 'follow'); return; }
  setState(k, s);
  if (s === 'chase') {
    const o = softPick(avail().filter(q => q !== k), q => 1 / (1 + Math.abs(q.x - k.x) / 200));
    if (!o) { setState(k, 'follow'); return; }
    k.partner = o; o.partner = k; o.state = 'flee'; o.st = 0; o.think = k.think; o.sub = null; o.sleep = false;
    k.think = o.think = 7 + Math.random() * 5;
  } else if (s === 'imitate') {
    const cur = c.activity && !c.activity.a.id.startsWith('soy.') && Math.abs(c.x - k.x) < 400 ? c.activity.a : null;
    if (p !== c && p.state && ['toy', 'ball', 'explore', 'romp'].includes(p.state)) { setState(k, p.state); return; }
    k.sub = imitateMode(cur || (top && top.a), k);
    if (k.sub === 'explore' || k.sub === 'toy' || k.sub === 'ball') { setState(k, k.sub); return; }
    if (k.sub === 'nap') { setState(k, 'sleep', 0); k.napT = 12; return; }
    k.think = 6 + Math.random() * 4;
  } else if (s === 'explore') {
    k.sub = { n: 1 + Math.floor(Math.random() * 3), x: p.x + sgn(Math.random() - 0.5) * (110 + 240 * U(b.cesaret)), wait: 0 };
    k.think = 14;
  }
}

// per-state steering: sets tx, ty, style, spd
function steer(k, dt) {
  const c = C(), p = parentOf(k), sp = kidSpeed(k), gy = ground(k.x), t = W.t;
  k.hopV = 0; k.bouncy = 0; k.lookAt = null;
  switch (k.state) {
    case 'follow': {
      const high = p.y < ground(p.x) - 150, d = Math.hypot(p.x - k.x, p.y - k.y);
      const hd = p === c ? Math.cos(c.heading || 0) : sgn(p.vx || 1);
      if ((high && U(k.beh.cesaret) > 0.45) || d > 260 || (high && d > 160)) {
        const back = 28 + (kin.kids.indexOf(k) + 1) * 20;
        k.style = 'float'; k.tx = p.x - hd * back + Math.sin(t * 1.3 + k.id) * 10; k.ty = p.y + 18 + Math.sin(t * 2 + k.id) * 8; k.spd = sp * 1.8 + 40;
      } else { k.style = 'hop'; k.tx = p.x + k.side; k.spd = sp; k.bouncy = 0.15 + 0.4 * k.joy; }
      k.lookAt = p;
      break;
    }
    case 'romp': {   // playing with its parent
      const pg = ground(p.x);
      if (p.y > pg - 130) { k.style = 'hop'; k.tx = p.x + Math.sin(t * 0.9 + k.id) * 30; k.spd = sp * 1.3; k.hopV = 330 + 140 * U(k.beh.cesaret); k.bouncy = 1; }
      else {
        const a = t * (1.8 + U(k.beh.hiz)) + k.id, R = 34 + k.r * 2;
        k.style = 'float'; k.tx = p.x + Math.cos(a) * R; k.ty = p.y + Math.sin(a) * R * 0.7; k.spd = sp * 2.2 + 60;
      }
      k.lookAt = p;
      break;
    }
    case 'explore': {
      const s = k.sub || (k.sub = { n: 1, x: k.x + 150, wait: 0 });
      k.style = 'hop'; k.tx = s.x; k.spd = sp; k.bouncy = 0.1;
      if (Math.abs(k.x - s.x) < 14) {
        s.wait += dt; k.look = Math.sin(t * 1.5 + k.id) > 0 ? 0 : Math.PI;
        if (s.wait > 1.2 + Math.random() * 0.02) { s.n--; s.wait = 0; s.x = p.x + sgn(Math.random() - 0.5) * (90 + 240 * U(k.beh.cesaret)); if (s.n <= 0) k.think = 0; }
      }
      if (Math.abs(p.x - k.x) > 520) k.think = 0;
      break;
    }
    case 'toy': {
      const tp = nearestToy(k.x, 600);
      if (!tp) { k.think = 0; break; }
      k.lookAt = tp;
      const s = k.sub || (k.sub = { jumps: 2 + Math.floor(Math.random() * 3), air: 0 });
      if (s.air > 0) { s.air -= dt; k.style = 'free'; if (s.air <= 0 && --s.jumps <= 0) k.think = 0; break; }
      const side = sgn(k.x - tp.x) || 1;
      k.style = 'hop'; k.tx = tp.x + side * 55; k.spd = sp;
      if (Math.abs(k.x - k.tx) < 25 && grounded(k) && k.hopT <= 0) {   // leap onto it, for real
        const T = 0.75, dx = tp.x - k.x + (Math.random() - 0.5) * 20, dy = (tp.y - 12) - k.y;
        k.vx = dx / T; k.vy = clamp((dy - 0.5 * BT.physics.gravity * T * T) / T, -900, -200);
        s.air = 1.4; k.style = 'free'; k.joy = Math.min(1, k.joy + 0.1);
      }
      break;
    }
    case 'ball': {
      const B = kin.ball; if (!B) { k.think = 0; break; }
      k.lookAt = B;
      k.style = 'hop'; k.tx = B.x + sgn(B.x - k.x) * 6; k.spd = sp * 1.25; k.hopV = 200 + 120 * U(k.beh.cesaret);
      if (Math.abs(B.x - p.x) > 600) B.vx += sgn(p.x - B.x) * 40 * dt;
      break;
    }
    case 'chase': case 'flee': {
      const o = k.partner;
      if (!o || !alive(o) || o.lock || o.sleep || (o.state !== 'chase' && o.state !== 'flee')) { k.partner = null; k.think = 0; break; }
      const cx = (k.x + o.x) / 2;
      if (k.state === 'chase') {
        k.style = 'hop'; k.tx = o.x; k.spd = sp * 1.35; k.hopV = 260 + 120 * U(k.beh.cesaret); k.lookAt = o;
        if (Math.hypot(o.x - k.x, o.y - k.y) < k.r + o.r + 3 && k.st > 0.8) {   // tag!
          k.state = 'flee'; o.state = 'chase'; k.st = o.st = 0; o.hopT = 0.7;
          k.joy = o.joy = 1; o.surprise = 1;
          hitFx((k.x + o.x) / 2, (k.y + o.y) / 2, k.hue, 0.45);
          if (BT.view.visible(k.x - 30, k.x + 30)) { learn.event('soy:ebe:' + k.id, { 'soy:oyun': 0.8 }, k); learn.event('soy:ebe:' + o.id, { 'soy:oyun': 0.8 }, o); }
        }
      } else {
        k.style = 'hop'; k.tx = k.x + sgn(k.x - o.x) * 120; k.spd = sp * 1.2; k.hopV = 280; k.lookAt = o;
        if (Math.abs(k.tx - p.x) > 320) k.tx = p.x - sgn(k.x - p.x) * 60;   // turn around near home
        void cx;
      }
      break;
    }
    case 'imitate': {
      const m = k.sub || 'mirror', pg = ground(k.x);
      if (m === 'sing') {
        k.style = 'float'; k.tx = p.x + k.side * 1.3; k.ty = ground(k.tx) - 45 - Math.sin(t * 2 + k.id) * 10; k.spd = sp * 1.6; k.lookAt = p;
        if (k.st > (k._singT || 0)) {
          k._singT = k.st + 0.55 + Math.random() * 0.5;
          fx(k.x, k.y, 0, -6, 1.2, k.hue, k.r * 0.8, true);
          if (BT.view.visible(k.x - 20, k.x + 20) && W.t - kin.lastSing > 0.3) { kin.lastSing = W.t; BT.audio?.play?.('bell', k.hue + Math.floor(Math.random() * 5) * 40, 0.35, k.x); }
        }
      } else if (m === 'sky') {
        const a = t * 1.6 + k.id; k.style = 'float'; k.tx = p.x + Math.cos(a) * 60; k.ty = ground(p.x) - 200 + Math.sin(a) * 40; k.spd = sp * 2;
      } else if (m === 'dig') {
        k.style = 'hop'; k.tx = k.sub2 ?? (k.sub2 = k.x); k.spd = sp; k.hopV = 120; k.bouncy = 1;
        if (grounded(k) && Math.random() < dt * 8) fx(k.x + (Math.random() - 0.5) * 6, k.y + k.r, (Math.random() - 0.5) * 60, -40 - Math.random() * 60, 0.6, k.hue + 20, 1.4);
      } else if (m === 'tend') {
        let pl = null; try { pl = nearestOf(BT.garden?.list?.(), k.x, 500); } catch (_) { pl = null; }
        const px = pl ? pl.x : p.x + k.side;
        k.style = 'float'; k.tx = px + Math.sin(t + k.id) * 12; k.ty = ground(px) - 60; k.spd = sp * 1.5;
        if (Math.random() < dt * 6) fx(k.x, k.y + k.r, 0, 40, 0.8, k.hue + 60, 1.3);
      } else if (m === 'build') {
        let pf = null; try { pf = nearestOf(BT.build?.platforms?.(), k.x, 500); } catch (_) { pf = null; }
        k.style = 'hop'; k.tx = pf ? (pf.x0 + pf.x1) / 2 : p.x + k.side; k.spd = sp; k.hopV = pf ? clamp(Math.sqrt(2 * BT.physics.gravity * Math.max(30, pg - pf.y + 30)), 200, 900) : 220; k.bouncy = 0.4;
      } else {   // mirror: shadow the parent's movement
        k.style = 'float'; k.tx = p.x + k.side * 0.9; k.ty = Math.min(p.y + 26, ground(p.x) - k.r - 4); k.spd = sp * 2 + 40; k.lookAt = p;
      }
      break;
    }
    case 'stretch': {   // just out of the hut in the morning: a slow stretch, a little hop, then off to play
      k.style = 'sleep'; k.lookAt = null; k.look = -Math.PI / 2;
      if (!k._hopped && k.st > 1.25) { k._hopped = true; k.vy = -170; k.joy = 0.85; }
      if (k.st > 1.9) { k._hopped = false; setState(k, 'follow', 0.4); }
      break;
    }
    case 'sleep': {
      if (k._inHut) {   // asleep at home: out at dawn (or if the hut is gone)
        k.style = 'hut'; k.think = Math.max(k.think, 1);
        if ((!night() && kin.dayT > 0.6 + (k.id % 5) * 1.1) || !hutOf(k)) exitHut(k);
        break;
      }
      const hut = night() ? hutOf(k) : null;
      if (hut) {
        const snap = k._snapHut || (k.st > 45 && !nearCam(k.x, 120) && !nearCam(hut.x, 120));
        k._snapHut = false; k.think = Math.max(k.think, 1);
        if (snap) { enterHut(k, hut, true); break; }
        if (!k.sleep) {   // walk (or fly, when far) home to its door
          const d = Math.abs(hut.x - k.x), far = d > 240;
          k.style = far ? 'float' : 'hop'; k.tx = hut.x; k.ty = hut.y - 40; k.spd = kidSpeed(k) * (far ? 1.7 : 1.1); k.bouncy = 0; k.hopV = 150;
          if (d < 10 && Math.abs(k.y - (hut.y - k.r)) < 50) enterHut(k, hut);
          else if (k.st > 70) { k.sleep = true; k.napT = 20; }   // too far tonight: a nap where it is, then on again
        } else {   // dozing outside: once rested a bit, get up and go home
          k.style = 'sleep'; k.napT -= dt;
          if (k.napT <= 0) { k.sleep = false; k.st = 0; }
        }
        break;
      }
      k._snapHut = false;
      const n = nestPos(), cx = n ? n.x : (c.home ?? c.x), idx = kin.kids.filter(q => q.state === 'sleep' && !q._inHut).indexOf(k);
      const slot = cx + (idx - 1.5) * 24 + (k.side > 0 ? 3 : -3);
      if (!k.sleep) {
        k.style = Math.abs(slot - k.x) > 300 ? 'float' : 'hop'; k.tx = slot; k.ty = (n && n.y != null ? n.y : ground(slot)) - 30; k.spd = kidSpeed(k) * 1.2;
        if (Math.abs(slot - k.x) < 14 && grounded(k)) { k.sleep = true; k.napT = Math.max(k.napT, 18 + 20 * U(k.beh.uyku)); }
        if (k.st > 25) { k.sleep = true; k.napT = 15; }
      } else {
        k.style = 'sleep';
        k.napT -= dt;
        if (!parentResting() && k.napT <= 0 && k.energy > (night() ? 0.95 : 0.5)) { k.sleep = false; k.think = 0; k.surprise = 0.4; }
      }
      k.think = Math.max(k.think, 1);
      break;
    }
    case 'lay': {   // a loved grown kid leaves its own seed
      k.style = 'float'; k.tx = k.x; k.ty = ground(k.x) - 40; k.spd = 60;
      if (Math.random() < dt * 20) { const a = Math.random() * TAU; fx(k.x + Math.cos(a) * 30, k.y + Math.sin(a) * 30, -Math.cos(a) * 40, -Math.sin(a) * 40, 0.7, k.hue, 1.5); }
      if (k.st > 2.2) {
        if (canBirth()) layEgg(k.x, k.y + k.r, mutate(k.genes, 0.12), mutate(k.beh, 0.15), k.id, k.gen + 1);
        k.love *= 0.6; setState(k, 'romp', 5);
      }
      break;
    }
    case 'ascend': {
      k.style = 'asc';
      break;
    }
  }
}

// movement for one kid
function locomote(k, dt) {
  const st = k.style;
  if (st === 'held') return;
  if (st === 'hut') {   // inside its hut: rests at the door spot, no physics
    if (!k._inHut) { k.style = 'hop'; return; }
    k.x = k._door; k.y = ground(k.x) - k.r; k.vx = k.vy = 0; k.noGravity = false;
    return;
  }
  if (st === 'asc') {
    k.asc += dt;
    const a = k.asc;
    k.x += (Math.sin(a * 1.6 + k.id) * 40 - 0) * dt; k.y -= (30 + a * 22) * dt;
    if (Math.random() < dt * 25) fx(k.x + (Math.random() - 0.5) * k.r, k.y + k.r, 0, 30, 1.2, k.hue, 1.4);
    if (a > ASC_T) becomeStar(k);
    return;
  }
  const gy = ground(k.x);
  if (!nearCam(k.x, 450) && st !== 'free') {   // far away: cheap update
    const d = clamp(k.tx - k.x, -k.spd * dt, k.spd * dt);
    k.x += d; k.y = (st === 'float' ? Math.min(gy - k.r, k.ty) : gy - k.r); k.vx = d / dt; k.vy = 0;
    return;
  }
  if (st === 'float') {
    k.noGravity = true;
    const dx = k.tx - k.x, dy = k.ty - k.y, d = Math.hypot(dx, dy) || 1, s = Math.min(k.spd, d * 3);
    const kk = Math.min(1, dt * 4);
    k.vx += (dx / d * s - k.vx) * kk; k.vy += (dy / d * s - k.vy) * kk;
  } else if (st === 'hop') {
    k.noGravity = false;
    const dx = k.tx - k.x;
    if (grounded(k)) {
      if (k.hopT <= 0 && (Math.abs(dx) > 10 || Math.random() < k.bouncy * dt * 3)) {
        const far = Math.abs(dx) > 10, dir = far ? sgn(dx) : sgn(Math.random() - 0.5);
        k.vx = far ? dir * Math.min(Math.abs(dx) * 2.4 + 30, k.spd) : dir * 15;
        k.vy = -(k.hopV || (170 + 200 * U(k.beh.cesaret))) * (0.75 + 0.35 * k.grow) * (far ? 1 : 0.7);
        k.hopT = 0.12 + Math.random() * 0.22; k.joy = Math.min(1, k.joy + 0.03);
      } else if (!(k.vy < -50)) k.vx *= Math.exp(-dt * 10);
    } else {
      const want = clamp(dx * 2.4, -k.spd, k.spd);
      k.vx += clamp(want - k.vx, -300 * dt, 300 * dt);
    }
  } else if (st === 'sleep') {
    k.noGravity = false; k.vx *= Math.exp(-dt * 8);
  } else if (st === 'free') {
    k.noGravity = false;
  }
  BT.physics.step(k, dt);
  const g2 = ground(k.x);
  if (k.y > g2 + 30 && !BT.terrain?.isWater?.(k.x, k.y)) { k.y = g2 - k.r; k.vy = Math.min(0, k.vy); }
  if (!Number.isFinite(k.x + k.y + k.vx + k.vy)) { const p = parentOf(k); k.x = p.x; k.y = ground(p.x) - 40; k.vx = k.vy = 0; }
}

function becomeStar(k) {
  const i = kin.kids.indexOf(k); if (i >= 0) kin.kids.splice(i, 1);
  const rec = kin.tree.find(r => r.id === k.id); if (rec) { rec.d = Math.round(W.age); rec.s = 1; }
  for (const q of kin.kids) if (q.parent === k.id) q.parent = k.parent;   // orphans follow the grandparent
  burst(k.x, k.y, k.hue, 10, 50);
  let taken = false;
  try { taken = !!BT.sky?.addStar?.({ x: k.x, y: k.y, hue: k.hue, size: k.r, id: 'soy:' + k.id, love: k.love }); } catch (_) { taken = false; }
  if (!taken) {
    kin.stars.push({ u: Math.random(), v: 0.05 + Math.random() * 0.25, h: Math.round(k.hue), s: r3(0.6 + Math.min(1, k.love / 5)) });
    if (kin.stars.length > 16) kin.stars.shift();
  }
  BT.bus.emit('removed', { kind: 'kin', id: k.id });
  BT.bus.emit('kinStar', { x: k.x, y: k.y, hue: k.hue, id: k.id });
}

function updateKid(k, i, dt) {
  k.age += dt; k.st += dt; k.hopT -= dt; k.think -= dt;
  k.grow = clamp(k.age / GROW_T, 0, 1); k.r = 5 + 6 * ease(k.grow);
  k._warm *= Math.exp(-dt * 1.5);
  k.surprise *= Math.exp(-dt * 2);
  k.joy += (0.5 - k.joy) * dt * 0.08;
  k.energy = clamp(k.energy + (k.sleep ? dt / 40 : -dt * (night() ? 2 : 1) / (300 + 200 * (1 - U(k.beh.uyku)))), 0, 1);
  // the player rewarding the kid teaches the kid to do more of what it was doing
  if (k._warm > 0.5 && learn.held) { const s = k.state === 'flee' ? 'chase' : k.state; k.pref[s] = clamp((k.pref[s] || 0) + dt * 0.4, -1, 2); k.joy = Math.min(1, k.joy + dt); }
  // going in / coming out of the hut (0 = outside, 1 = fully inside)
  if (k._inHut) k._in = Math.min(1, (k._in || 0) + dt / 1.1);
  else if (k._in > 0) k._in = Math.max(0, k._in - dt / 0.7);
  if (k.lock) {
    if (k._inHut) exitHut(k, true);   // someone took it straight out of bed (raw k.lock): let it go
    if (k._own && k._own.owner === k.lock) {   // borrowed through BT.kin.borrow: kept until released (with a safety limit)
      if (W.t - k._own.t > k._own.max) releaseKid(k, k.lock);
    } else {
      k._own = null;
      const cur = C().activity;
      if (!cur || cur.session !== k.lock) { k.lock = null; k.state = 'follow'; k.think = 0.5; }
    }
  }
  if (!k.lock && k.state !== 'ascend' && !k._inHut && k.age > k.life + Math.min(10, k.love) * 60) { setState(k, 'ascend', 99); k.asc = 0; k.noGravity = true; k.style = 'asc'; k.sleep = false; }
  if (!k.lock && k.state !== 'ascend') {
    if (k.state !== 'sleep' && k.state !== 'lay' && k.state !== 'stretch' && bedtime(k)) setState(k, 'sleep', 2);
    if (k.think <= 0) think(k);
    steer(k, dt);
  }
  locomote(k, dt);
  // look direction
  let la = k.look;
  if (k.lookAt && Number.isFinite(k.lookAt.x)) la = Math.atan2(k.lookAt.y - k.y, k.lookAt.x - k.x);
  else if (Math.abs(k.vx) + Math.abs(k.vy) > 20) la = Math.atan2(k.vy, k.vx);
  k.look += angDiff(la, k.look) * Math.min(1, dt * 5);
  // trail
  k.trailAcc += dt;
  if (k.trailAcc > 0.045) {
    k.trailAcc = 0; k.trail.push(k.x, k.y);
    if (k.trail.length > k._p.trail * 2) k.trail.splice(0, 2);
  }
  void i;
}

// ---------------------------------------------------------------- activities with the main creature
function pickKid(c, wfn) {
  const ks = avail().filter(k => Math.abs(k.x - c.x) < 700);
  return softPick(ks, k => Math.max(0.01, wfn(k)));
}
const ev = (k, kind, w) => learn.event('soy:' + kind + ':' + k.id, { ['soy:' + kind]: w ?? 1 }, k);

const actDogur = {
  id: 'soy.dogur', prior: 0.25, tags: ['sosyal', 'yapma'], maxTime: 24,
  score(c) {
    if (!canBirth()) return 0;
    const j = c.mood?.joy ?? 0.5;
    if (j < 0.62) return 0;
    return (0.5 + 0.8 * (j - 0.6)) * (kin.kids.length ? 1 : 1.6) * (night() ? 0.5 : 1);
  },
  start(c) {
    const x = c.x + (Math.random() - 0.5) * 80;
    return { ph: 'go', t: 0, x, seed: null, kid: null };
  },
  update(s, dt) {
    const c = C(); s.t += dt; c.mode = 'fly';
    const gy = ground(s.x);
    if (s.ph === 'go') { if (c.flyTo(s.x, gy - 120, dt, 0.8) || s.t > 5) { s.ph = 'glow'; s.t = 0; } }
    else if (s.ph === 'glow') {
      c.flyTo(s.x + Math.sin(s.t * 3) * 6, gy - 120 - s.t * 10, dt, 0.3);
      const h = BT.creatureLook?.hue?.() ?? 200;
      if (Math.random() < dt * 40) { const a = Math.random() * TAU, R = 50 + Math.random() * 30; fx(c.x + Math.cos(a) * R, c.y + Math.sin(a) * R, -Math.cos(a) * R * 1.6, -Math.sin(a) * R * 1.6, 0.55, h + Math.random() * 60, 1.8); }
      if (s.t > 2) { s.seed = layEgg(c.x, c.y + (c.r || 16), mainGenes(), mainBeh(), 0, 1); s.ph = 'watch'; s.t = 0; BT.creatureLook?.express?.('joy', 0.6); }
    } else if (s.ph === 'watch') {
      const e = s.seed, a = s.t * 1.4;
      c.flyTo(e.x + Math.cos(a) * 45, e.y - 70 + Math.sin(a) * 18, dt, 0.5);
      BT.creatureLook?.lookAt?.(e.x, e.y, 0.5);
      learn.event('soy:dogur', { 'soy:dogur': 0.6 }, e);
      if (e.kid) { s.kid = e.kid; s.ph = 'dance'; s.t = 0; }
      else if (!kin.eggs.includes(e) || s.t > 12) return true;
    } else if (s.ph === 'dance') {
      const k = s.kid, a = s.t * 3.2;
      c.flyTo(k.x + Math.cos(a) * 50, k.y - 30 + Math.sin(a) * 35, dt, 0.9);
      learn.event('soy:dogur', { 'soy:dogur': 1 }, k);
      if (s.t > 3) return true;
    }
    return false;
  },
  end() {}
};

const actKovala = {
  id: 'soy.kovala', prior: 0.15, tags: ['sosyal', 'oyun'], maxTime: 18,
  score(c) {
    if (!avail().length) return 0;
    return (0.55 + 0.45 * U(learn.expr('soy:kovala', 0)) - 0.3 * (c.mood?.tired ?? 0)) * (night() ? 0.6 : 1);
  },
  start(c) {
    const k = pickKid(c, k => 1 + 0.3 * Math.min(5, k.love) + U(k.beh.oyun));
    if (!k) return null;
    const s = { kid: k, it: Math.random() < 0.6 ? 'c' : 'k', t: 0, tags: 0, cool: 0.6, cx: (c.x + k.x) / 2 };
    k.lock = s; k.state = 'kovala'; k.sleep = false;
    return s;
  },
  update(s, dt) {
    const c = C(), k = s.kid; s.t += dt; s.cool -= dt;
    if (!alive(k)) return true;
    c.mode = 'fly';
    const baseY = ground(s.cx) - 110;
    // runners circle around the middle; pursuers cut straight across
    const orbit = (rx, ry, px, py, R) => {
      const a = Math.atan2(ry - baseY, rx - s.cx), ap = Math.atan2(py - baseY, px - s.cx);
      const na = a + (angDiff(a, ap) >= 0 ? 1 : -1) * 0.9;
      return [s.cx + Math.cos(na) * R, baseY + Math.sin(na) * R * 0.55];
    };
    const cBase = Math.max(c.speed?.() ?? 150, 150) * 1.4;
    ev(k, 'kovala', 1);
    if (s.it === 'c') {
      const [tx, ty] = orbit(k.x, k.y, c.x, c.y, 150);
      const kSp = kidSpeed(k) * 1.5 + 50;
      k.style = 'float'; k.tx = tx; k.ty = ty; k.spd = kSp; k.lookAt = c;
      if (s.cool > 0) c.flyTo(c.x + Math.cos(s.t * 6) * 10, c.y - 6, dt, 0.2); else c.flyTo(k.x, k.y, dt, (kSp * 1.18) / cBase);
    } else {
      const [tx, ty] = orbit(c.x, c.y, k.x, k.y, 170);
      c.flyTo(tx, ty, dt, 0.45);
      k.style = 'float'; k.tx = c.x; k.ty = c.y; k.lookAt = c;
      k.spd = s.cool > 0 ? 0 : 0.45 * cBase * 1.2;
      if (s.cool > 0) { k.tx = k.x + Math.cos(s.t * 9) * 6; k.ty = k.y; k.spd = 40; }
    }
    const d = Math.hypot(c.x - k.x, c.y - k.y);
    if (s.cool <= 0 && d < (c.r || 16) + k.r + 5) {
      s.it = s.it === 'c' ? 'k' : 'c'; s.cool = 1.1; s.tags++;
      k.joy = 1; k.surprise = 1;
      if (c.mood) c.mood.joy = Math.min(1, c.mood.joy + 0.04);
      burst((c.x + k.x) / 2, (c.y + k.y) / 2, k.hue, 10, 90); hitFx(k.x, k.y, k.hue, 0.6);
      BT.creatureLook?.express?.(s.it === 'k' ? 'surprise' : 'joy', 0.6);
    }
    return s.tags >= 6;
  },
  end(s) { const k = s.kid; if (k) { k.lock = null; setState(k, 'romp', 3); } }
};

// teaching: the creature shows a trick, the kid watches and tries the same
const FIG = [
  u => [Math.sin(u * TAU) * 55, -(1 - Math.cos(u * TAU)) * 55],                 // loop
  u => [Math.sin(u * TAU) * 70, Math.sin(u * TAU * 2) * 35],                   // figure eight
  u => [(u - 0.5) * 160, -Math.abs(Math.sin(u * Math.PI * 4)) * 60],          // hops through the air
  u => [Math.cos(u * TAU * 2) * 60 * (1 - u * 0.5) - 60, -u * 120 + Math.sin(u * TAU * 2) * 30 * (1 - u * 0.5)]  // spiral up
];
const actOgret = {
  id: 'soy.ogret', prior: 0.12, tags: ['sosyal', 'oyun'], maxTime: 22,
  score(c) {
    if (!avail().length) return 0;
    return (0.45 + 0.4 * U(learn.expr('soy:ogret', 0)) + (nearestToy(c.x, 450) ? 0.15 : 0)) * (night() ? 0.6 : 1);
  },
  start(c) {
    const k = pickKid(c, k => 1.2 - k.skill + 0.2 * Math.min(3, k.love));
    if (!k) return null;
    const tp = nearestToy(c.x, 450);
    const dir = tp ? (sgn(c.x - tp.x) || 1) : sgn(k.x - c.x);
    const L = tp ? { x: tp.x + dir * 140, y: ground(tp.x + dir * 140) - 80 } : { x: c.x, y: ground(c.x) - 160 };
    const s = { kid: k, tp, dir, L, ph: 'gather', t: 0, path: [], kpath: [], shape: Math.floor(Math.random() * FIG.length), ok: false, tries: 0, rec: 0, kt: 0, k0: null };
    k.lock = s; k.state = 'ogret'; k.sleep = false;
    kin.ghost = { path: s.path, kpath: s.kpath, hue: k.hue, life: 1 };
    return s;
  },
  update(s, dt) {
    const c = C(), k = s.kid; s.t += dt;
    if (!alive(k)) return true;
    const watchX = s.L.x + s.dir * 50;
    const record = (arr, x, y) => { s.rec += dt; if (s.rec > 0.04) { s.rec = 0; arr.push(x, y); if (arr.length > 400) arr.splice(0, 2); } };
    if (s.ph !== 'demo' || !s.tp) c.mode = 'fly';
    switch (s.ph) {
      case 'gather': {
        k.style = 'hop'; k.tx = watchX; k.spd = kidSpeed(k) * 1.2; k.lookAt = c;
        const there = c.flyTo(s.L.x, s.L.y, dt, 0.8);
        if ((there && Math.abs(k.x - watchX) < 40) || s.t > 4) { s.ph = 'demo'; s.t = 0; s.x0 = c.x; s.y0 = c.y; if (s.tp) this.launchC(s, c); }
        break;
      }
      case 'demo': {
        k.style = 'hop'; k.tx = watchX; k.bouncy = 0; k.hopV = 0; k.lookAt = c;
        ev(k, 'ogret', 0.6);
        record(s.path, c.x, c.y);
        if (!s.tp) {
          const u = Math.min(1, s.t / 3), [ox, oy] = FIG[s.shape](u);
          c.flyTo(s.x0 + ox, s.y0 + oy, dt, 1.2);
          if (s.t > 3.2) { s.ph = 'pause'; s.t = 0; }
        } else if (s.t > 2.2) { c.mode = 'fly'; s.ph = 'pause'; s.t = 0; }
        break;
      }
      case 'pause': {
        c.flyTo(k.x + s.dir * 40, k.y - 80, dt, 0.7); k.lookAt = c; k.style = 'hop'; k.tx = s.tp ? watchX : k.x;
        if (s.t > 1) { s.ph = 'try'; s.t = 0; s.kt = 0; s.kpath.length = 0; s.k0 = [k.x, k.y - 40]; s.tries++; if (s.tp) this.launchK(s, k); }
        break;
      }
      case 'try': {
        s.kt += dt; ev(k, 'ogret', 1);
        record(s.kpath, k.x, k.y);
        c.flyTo(k.x - s.dir * 50, Math.min(k.y, ground(k.x)) - 90, dt, 0.6);
        BT.creatureLook?.lookAt?.(k.x, k.y, 0.5);
        if (!s.tp) {
          const n = s.path.length / 2;
          if (n < 2) { s.ph = 'praise'; s.t = 0; break; }
          const u = Math.min(1, s.kt / 3.6), i = Math.min(n - 1, Math.floor(u * (n - 1))) * 2;
          const err = (1 - k.skill) * 16;
          k.style = 'float'; k.spd = 320; k.lookAt = null;
          k.tx = s.k0[0] + (s.path[i] - s.path[0]) * 0.6 + Math.sin(s.kt * 5 + k.id) * err;
          k.ty = s.k0[1] + (s.path[i + 1] - s.path[1]) * 0.6 + Math.cos(s.kt * 4) * err;
          if (u >= 1) { s.ok = true; s.ph = 'praise'; s.t = 0; k.skill = clamp(k.skill + 0.1, 0, 1); }
        } else {
          k.style = 'free';
          if (k._toyHit > s.tryStart) s.ok = true;
          if (s.kt > 2) {
            if (s.ok || s.tries >= 2) { s.ph = 'praise'; s.t = 0; k.skill = clamp(k.skill + (s.ok ? 0.12 : 0.04), 0, 1); }
            else { s.ph = 'pause'; s.t = 0; }
          }
        }
        break;
      }
      case 'praise': {
        const a = s.t * 3.5;
        c.flyTo(k.x + Math.cos(a) * 42, k.y - 20 + Math.sin(a) * 30, dt, 0.9);
        k.style = 'hop'; k.tx = k.x; k.bouncy = s.ok ? 1 : 0.2; k.hopV = s.ok ? 300 : 150; k.lookAt = c;
        if (s.ok && s.t < dt * 1.5) { burst(k.x, k.y, k.hue, 14, 110); k.joy = 1; BT.creatureLook?.express?.('joy', 0.7); }
        ev(k, 'ogret', 0.5);
        if (s.t > 1.8) return true;
        break;
      }
    }
    return false;
  },
  launchC(s, c) {   // a real ballistic leap onto the toy
    const T = 0.85, dx = s.tp.x - c.x, dy = (s.tp.y - 25) - c.y;
    c.launch?.(dx / T, (dy - 0.5 * BT.physics.gravity * T * T) / T);
  },
  launchK(s, k) {
    const T = 0.8, err = 1 + gauss() * (1 - k.skill) * 0.22, dx = s.tp.x - k.x, dy = (s.tp.y - 15) - k.y;
    k.vx = dx / T * err; k.vy = clamp((dy - 0.5 * BT.physics.gravity * T * T) / T, -1100, -150); k.style = 'free'; s.tryStart = W.t;
  },
  end(s) {
    const k = s.kid; if (k) { k.lock = null; setState(k, s.ok ? 'romp' : 'follow', 3); }
    if (kin.ghost) kin.ghost.fade = true;
    if (C().mode === 'physics') C().mode = 'fly';
  }
};

// lullaby: at night (or when tired) the creature gathers the kids and hums them to sleep
const actNinni = {
  id: 'soy.ninni', prior: 0.1, tags: ['sosyal', 'dinlenme'], maxTime: 16,
  score(c) {
    const ks = kin.kids.filter(k => !k.lock && k.state !== 'ascend' && !k.sleep);
    if (!ks.length) return 0;
    if (!night() && (c.mood?.tired ?? 0) < 0.6) return 0;
    return 0.5 + 0.4 * U(learn.expr('soy:ninni', 0));
  },
  start(c) {
    const ks = kin.kids.filter(k => !k.lock && k.state !== 'ascend' && !k.sleep && Math.abs(k.x - c.x) < 900);
    if (!ks.length) return null;
    const n = nestPos(), cx = n ? n.x : (c.home ?? c.x);
    const s = { kids: ks, cx, ny: n && n.y != null ? n.y : null, t: 0, ring: 0 };
    ks.forEach((k, i) => { k.lock = s; k.state = 'sleep'; k.sleep = false; k._slot = cx + (i - (ks.length - 1) / 2) * 24; });
    return s;
  },
  update(s, dt) {
    const c = C(); s.t += dt; c.mode = 'fly';
    const gy = ground(s.cx);
    c.flyTo(s.cx + Math.sin(s.t * 0.7) * 22, gy - 85 + Math.sin(s.t * 1.3) * 6, dt, 0.35);
    s.ring -= dt;
    if (s.ring <= 0) { s.ring = 1.1; fx(c.x, c.y, 0, 0, 2.2, BT.creatureLook?.hue?.() ?? 220, 26, true); }
    let all = true;
    for (const k of s.kids) {
      if (!alive(k)) continue;
      ev(k, 'ninni', 1);
      if (!k.sleep) {
        all = false;
        k.style = Math.abs(k._slot - k.x) > 260 ? 'float' : 'hop'; k.tx = k._slot; k.ty = (s.ny ?? gy) - 30; k.spd = kidSpeed(k); k.lookAt = c;
        if (Math.abs(k._slot - k.x) < 12 && grounded(k)) { k.sleep = true; k.napT = 30; k.style = 'sleep'; }
      } else k.style = 'sleep';
    }
    return all && s.t > 6;
  },
  end(s) { for (const k of s.kids) { if (k.lock === s) { k.lock = null; k.state = 'sleep'; k.think = 2; } } }
};

// toss: the creature carries a kid up and throws it, preferably onto a toy
const actFirlat = {
  id: 'soy.firlat', prior: 0.1, tags: ['sosyal', 'oyun', 'fizik'], maxTime: 14,
  score(c) {
    if (!avail().some(k => k.grow < 0.85)) return 0;
    return (0.4 + 0.45 * U(learn.expr('soy:firlat', 0)) + (nearestToy(c.x, 500) ? 0.15 : 0)) * (night() ? 0.6 : 1);
  },
  start(c) {
    const k = pickKid(c, k => (k.grow < 0.85 ? 1 + U(k.beh.cesaret) : 0));
    if (!k) return null;
    const s = { kid: k, ph: 'pick', t: 0, x0: c.x, spin: 0 };
    k.lock = s; k.state = 'firlat'; k.sleep = false;
    return s;
  },
  update(s, dt) {
    const c = C(), k = s.kid; s.t += dt; c.mode = 'fly';
    if (!alive(k)) return true;
    const cr = c.r || 16;
    if (s.ph === 'pick') {
      k.style = 'hop'; k.tx = k.x; k.lookAt = c; k.bouncy = 0.8;
      c.flyTo(k.x, k.y - cr - k.r, dt, 0.8);
      if (Math.hypot(c.x - k.x, c.y - k.y) < cr + k.r + 8 || s.t > 4) { s.ph = 'lift'; s.t = 0; k.style = 'held'; k.joy = 1; }
    } else if (s.ph === 'lift' || s.ph === 'spin') {
      k.style = 'held';
      if (s.ph === 'lift') { if (c.flyTo(s.x0, ground(s.x0) - 240, dt, 0.7) || s.t > 2.5) { s.ph = 'spin'; s.t = 0; s.cx = c.x; s.cy = c.y; } }
      else {
        const a = s.t * 7; c.flyTo(s.cx + Math.cos(a) * 30, s.cy + Math.sin(a) * 30, dt, 1.4);
        if (s.t > 1.1) this.toss(s, c, k);
      }
      k.x = c.x; k.y = c.y + cr + k.r * 0.7; k.vx = c.vx; k.vy = c.vy; k.lookAt = null;
      ev(k, 'firlat', 0.5);
    } else if (s.ph === 'fly') {
      k.style = 'free'; ev(k, 'firlat', 1);
      c.flyTo(k.x - k.vx * 0.2, Math.min(k.y, ground(k.x)) - 90, dt, 0.8);
      if (Math.random() < dt * 30) fx(k.x, k.y, 0, 0, 0.5, k.hue, 1.6);
      if ((grounded(k) && s.t > 0.6 && Math.abs(k.vx) + Math.abs(k.vy) < 60) || s.t > 4) { s.ph = 'land'; s.t = 0; k.joy = 1; k.surprise = 0.6; burst(k.x, k.y, k.hue, 8, 70); }
    } else {
      k.style = 'hop'; k.tx = c.x; k.spd = kidSpeed(k) * 1.4; k.bouncy = 1; k.hopV = 300; k.lookAt = c;
      c.flyTo(k.x, ground(k.x) - 70, dt, 0.5);
      ev(k, 'firlat', 0.6);
      if (s.t > 1.6) return true;
    }
    return false;
  },
  toss(s, c, k) {
    const tp = nearestToy(c.x, 450);
    if (tp) { const T = 0.9; k.vx = (tp.x - c.x) / T; k.vy = (tp.y - 20 - c.y - 0.5 * BT.physics.gravity * T * T) / T; }
    else { k.vx = sgn(Math.random() - 0.5) * (160 + 120 * Math.random()); k.vy = -260 - 120 * Math.random(); }
    k.style = 'free'; s.ph = 'fly'; s.t = 0; k.y = c.y + (c.r || 16) + k.r + 2;
    BT.creatureLook?.express?.('joy', 0.5);
  },
  end(s) { const k = s.kid; if (k && k.lock === s) { k.lock = null; if (k.style === 'held') k.style = 'free'; setState(k, 'romp', 3); } }
};

// ---------------------------------------------------------------- drawing
function drawFallbackBody(ctx, k, x, y, size, alpha, warm, sleeping, happy) {
  const p = k._p, t = W.t;
  const hue = warm ? 32 : k.hue + Math.sin(t * 0.7 + k.id) * p.drift * 0.3;
  const col = (l, a) => hsla(hue, warm ? 100 : 90, l, a * alpha);
  ctx.globalCompositeOperation = 'lighter';
  const flash = p.flash * Math.pow(Math.max(0, Math.sin(t * 7 + k.id)), 10), hr = size * (2.8 + 2 * flash + 1.2 * k.joy) * (sleeping ? 0.7 : 1);
  const g = ctx.createRadialGradient(x, y, 0, x, y, hr);
  g.addColorStop(0, col(62, 0.34)); g.addColorStop(1, col(50, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, hr, 0, TAU); ctx.fill();
  const n = Math.max(1, Math.round(p.limbs)), len = size * p.limbLen * (sleeping ? 0.6 : 1);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let j = 0; j < n; j++) {
    let ang = k.look + t * p.spin * (sleeping ? 0.2 : 1) + j * TAU / n, lx = x, ly = y;
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let s = 1; s <= 5; s++) { ang += p.curl * 0.45 + Math.sin(t * p.wobF * 3 + s + j) * p.wobA * 0.25; lx += Math.cos(ang) * len / 5; ly += Math.sin(ang) * len / 5; ctx.lineTo(lx, ly); }
    ctx.strokeStyle = col(58, 0.5); ctx.lineWidth = Math.max(1, size * 0.22); ctx.stroke();
    ctx.beginPath(); ctx.arc(lx, ly, size * 0.16 + 0.6, 0, TAU); ctx.fillStyle = col(76, 0.8); ctx.fill();
  }
  ctx.beginPath();
  if (p.star < 0.02) ctx.arc(x, y, size, 0, TAU);
  else { const m = p.points, inner = size * (1 - 0.5 * p.star); for (let i = 0; i < m * 2; i++) { const a = k.look + i * Math.PI / m, rr = i % 2 ? inner : size * (1 + 0.25 * p.star); ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); }
  ctx.fillStyle = col(68, 0.9); ctx.fill();
  // face
  ctx.globalCompositeOperation = 'source-over';
  const dark = `rgba(7,8,15,${0.88 * alpha})`, ne = p.eyes, er = size * (0.22 - 0.03 * (ne - 1));
  const fx0 = x + Math.cos(k.look) * size * 0.22, fy0 = y + Math.sin(k.look) * size * 0.16 - size * 0.06;
  const blink = ((t + k.id * 1.7) % 3.9) < 0.12;
  for (let j = 0; j < ne; j++) {
    const ex = fx0 + (j - (ne - 1) / 2) * size * 0.46, ey = fy0;
    if (sleeping || blink) { ctx.strokeStyle = dark; ctx.lineWidth = Math.max(0.8, size * 0.1); ctx.beginPath(); ctx.arc(ex, ey - er * 0.5, er, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke(); }
    else if (happy) { ctx.strokeStyle = dark; ctx.lineWidth = Math.max(0.8, size * 0.12); ctx.beginPath(); ctx.arc(ex, ey + er * 0.5, er, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke(); }
    else { ctx.fillStyle = dark; ctx.beginPath(); ctx.arc(ex, ey, er * (1 + 0.3 * k.surprise), 0, TAU); ctx.fill(); }
  }
}
let miniBroken = false;
// asleep inside the hut: only slow light bubbles rising from the roof
function drawHutSleep(ctx, k, a) {
  const t = W.t, x = k._door + 4, gy = ground(k._door), h = learn.warm(k) ? 32 : k.hue;
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 2; i++) {
    const ph = (t * 0.28 + k.id * 0.37 + i * 0.5) % 1, s = Math.sin(ph * Math.PI);
    ctx.strokeStyle = hsla(h, 80, 78, 0.55 * s * a); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(x + 5 + Math.sin(ph * 6 + i) * 4, gy - 32 - ph * 34, 1.3 + ph * 3, 0, TAU); ctx.stroke();
  }
}
function drawKid(ctx, k) {
  if (!BT.view.visible(k.x - 60, k.x + 60, 40)) return;
  const t = W.t, inside = k._in || 0;
  if (k._inHut && inside >= 1) { drawHutSleep(ctx, k, 1); return; }
  if (k._inHut) drawHutSleep(ctx, k, inside);
  const sleeping = !!k.sleep;
  const asc = k.state === 'ascend' ? clamp(k.asc / ASC_T, 0, 1) : 0, alpha = (1 - asc * asc) * (1 - inside);
  const warm = learn.warm(k);
  const air = !grounded(k) && k.style !== 'held';
  const happy = !sleeping && (k.joy > 0.75 && air || k.state === 'romp' && k.joy > 0.85);
  const breathe = sleeping ? 1 + 0.07 * Math.sin(t * 1.8 + k.id) : 1;
  // a small floor on the on-screen size (at normal zoom) so the little ones are easy to spot
  const minR = 5.6 / (BT.view.base || BT.view.zoom || 1);
  const size = Math.max(k.r, minR) * breathe * (1 - 0.55 * asc) * (1 - 0.5 * inside);
  const h = warm ? 32 : k.hue;
  ctx.globalCompositeOperation = 'lighter';
  // a faint glow of its own colour, so it reads against the dark
  {
    const gr = size * 3.6, g = ctx.createRadialGradient(k.x, k.y, size * 0.4, k.x, k.y, gr);
    g.addColorStop(0, hsla(h, 90, 66, (sleeping ? 0.1 : 0.17) * alpha)); g.addColorStop(1, hsla(h, 90, 55, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(k.x, k.y, gr, 0, TAU); ctx.fill();
  }
  // trail (thin, short)
  const tr = k.trail;
  if (tr.length >= 6 && !sleeping) {
    ctx.beginPath(); ctx.moveTo(tr[0], tr[1]);
    for (let i = 2; i < tr.length; i += 2) ctx.lineTo(tr[i], tr[i + 1]);
    ctx.lineTo(k.x, k.y);
    ctx.strokeStyle = hsla(h, 90, 60, 0.1 * alpha); ctx.lineWidth = size * 1.2; ctx.stroke();
    ctx.strokeStyle = hsla(h, 90, 70, 0.3 * alpha); ctx.lineWidth = Math.max(1, size * 0.35); ctx.stroke();
  }
  // the thread to its parent: the family tree, drawn in light
  const p = parentOf(k);
  if (!sleeping && asc === 0 && inside === 0) {
    const d = Math.hypot(p.x - k.x, p.y - k.y);
    if (d < 280 && d > 20) {
      ctx.beginPath(); ctx.moveTo(k.x, k.y); ctx.quadraticCurveTo((k.x + p.x) / 2, Math.max(k.y, p.y) + 30, p.x, p.y);
      ctx.strokeStyle = hsla(h, 80, 70, 0.07 * (1 - d / 280) * (1 + 0.4 * Math.sin(t * 2 + k.id))); ctx.lineWidth = 1; ctx.stroke();
    }
  }
  // warm: an orange glow around the one being loved right now
  if (warm) {
    const g = ctx.createRadialGradient(k.x, k.y, 0, k.x, k.y, size * 4);
    g.addColorStop(0, 'rgba(255,170,70,0.35)'); g.addColorStop(1, 'rgba(255,170,70,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(k.x, k.y, size * 4, 0, TAU); ctx.fill();
  }
  // body
  // morning stretch: taller and thinner for a moment, anchored at its feet
  let sx = 1, sy = 1;
  if (k.state === 'stretch') { const u = clamp(k.st / 1.2, 0, 1), s = Math.sin(u * Math.PI); sy = 1 + 0.38 * s; sx = 1 - 0.16 * s; }
  const scaled = sx !== 1 || sy !== 1;
  if (scaled) { ctx.save(); ctx.translate(k.x, k.y + size); ctx.scale(sx, sy); ctx.translate(-k.x, -k.y - size); }
  const dm = !miniBroken && BT.creatureLook?.drawMini;
  if (dm) {
    const st = k._st;
    st.heading = k.look; st.joy = happy ? 1 : clamp(k.joy - 0.3, 0, 1); st.sleep = sleeping ? 1 : (k.energy < 0.2 || k.state === 'stretch' ? 0.4 : 0);
    st.surprise = k.surprise; st.look[0] = Math.cos(k.look); st.look[1] = Math.sin(k.look) * 0.6;
    st.tilt = k.style === 'free' || k.style === 'held' ? Math.sin(t * 6 + k.id) * 0.3 : 0;
    ctx.save(); ctx.globalAlpha = alpha * (sleeping ? 0.8 : 1);
    try { dm(ctx, k.x, k.y, size, warm ? k._gw : k.genes, st); } catch (e) { miniBroken = true; console.warn('kin: drawMini failed, using own drawing', e); }
    ctx.restore();
  } else drawFallbackBody(ctx, k, k.x, k.y, size, alpha, warm, sleeping, happy);
  if (scaled) ctx.restore();
  ctx.globalCompositeOperation = 'lighter';
  // love: little motes circling the loved ones
  const motes = Math.min(5, Math.floor(k.love));
  for (let i = 0; i < motes; i++) {
    const a = t * 0.9 + i * TAU / motes + k.id, R = size * 2.3;
    ctx.fillStyle = hsla(warm ? 32 : 30 + i * 6, 100, 72, 0.55 * alpha);
    ctx.fillRect(k.x + Math.cos(a) * R - 1, k.y + Math.sin(a) * R * 0.8 - 1, 2, 2);
  }
  // sleeping: slow rising light bubbles
  if (sleeping && !k._inHut) {
    const ph = (t * 0.35 + k.id * 0.37) % 1;
    ctx.strokeStyle = hsla(h, 80, 78, 0.5 * Math.sin(ph * Math.PI)); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(k.x + size * 0.8 + Math.sin(ph * 6) * 3, k.y - size - ph * 26, 1.2 + ph * 2.5, 0, TAU); ctx.stroke();
  }
}
function drawEggs(ctx) {
  const t = W.t;
  for (const e of kin.eggs) {
    if (!BT.view.visible(e.x - 30, e.x + 30)) continue;
    const warm = learn.warm(e), h = warm ? 32 : e.hue;
    if (e.phase === 'seed') {
      const g = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, 16);
      g.addColorStop(0, hsla(h, 90, 80, 0.8)); g.addColorStop(1, hsla(h, 90, 60, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(e.x, e.y, 16, 0, TAU); ctx.fill();
      ctx.fillStyle = hsla(h, 90, 92, 1); ctx.beginPath(); ctx.arc(e.x, e.y, 2.5, 0, TAU); ctx.fill();
      continue;
    }
    const prog = clamp(e.t / e.hatch, 0, 1), pulse = 0.5 + 0.5 * Math.sin(t * (3 + 9 * prog * prog));
    const wob = prog > 0.55 ? Math.sin(t * 22) * 0.18 * (prog - 0.55) * 2.2 : 0;
    const hr = 16 + 10 * pulse + 8 * prog;
    const g = ctx.createRadialGradient(e.x, e.y - 4, 0, e.x, e.y - 4, hr);
    g.addColorStop(0, hsla(h, 90, 70, 0.3 + 0.35 * pulse)); g.addColorStop(1, hsla(h, 90, 55, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(e.x, e.y - 4, hr, 0, TAU); ctx.fill();
    ctx.save(); ctx.translate(e.x, e.y + 3); ctx.rotate(wob);
    ctx.beginPath(); ctx.ellipse(0, -7, 5.5, 7.5, 0, 0, TAU);
    ctx.strokeStyle = hsla(h, 90, 62, 0.25); ctx.lineWidth = 5; ctx.stroke();
    ctx.fillStyle = hsla(h, 85, 64 + 18 * pulse, 0.65); ctx.fill();
    ctx.strokeStyle = hsla(h, 90, 85, 0.9); ctx.lineWidth = 1.2; ctx.stroke();
    if (prog > 0.6) {   // cracks of light
      ctx.beginPath(); ctx.moveTo(-5, -8);
      const n = 2 + Math.floor((prog - 0.6) * 10);
      for (let i = 1; i <= n; i++) ctx.lineTo(-5 + i * 10 / (n + 0.01) * Math.min(1, (prog - 0.6) * 3), -8 + (i % 2 ? -2.5 : 2));
      ctx.strokeStyle = hsla(h + 30, 100, 92, 0.95); ctx.lineWidth = 1; ctx.stroke();
    }
    ctx.restore();
  }
}
function drawBall(ctx) {
  const B = kin.ball; if (!B || !BT.view.visible(B.x - 20, B.x + 20)) return;
  const fresh = clamp(1 - (W.t - B.last) / 1.5, 0, 1), h = (B.hue + W.t * 20) % 360;
  const g = ctx.createRadialGradient(B.x, B.y, 0, B.x, B.y, 14 + 10 * fresh);
  g.addColorStop(0, hsla(h, 90, 75, 0.35 + 0.4 * fresh)); g.addColorStop(1, hsla(h, 90, 60, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(B.x, B.y, 14 + 10 * fresh, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(B.x, B.y, B.r, 0, TAU);
  ctx.strokeStyle = hsla(h, 90, 62, 0.3); ctx.lineWidth = 4; ctx.stroke();
  ctx.strokeStyle = hsla(h, 90, 82, 0.95); ctx.lineWidth = 1.3; ctx.stroke();
  const a = B.x / B.r;   // it rolls
  ctx.beginPath(); ctx.moveTo(B.x - Math.cos(a) * B.r, B.y - Math.sin(a) * B.r); ctx.lineTo(B.x + Math.cos(a) * B.r, B.y + Math.sin(a) * B.r); ctx.stroke();
}
function drawGhost(ctx) {
  const G = kin.ghost; if (!G || G.life <= 0) return;
  const line = (arr, a, w, dash) => {
    if (arr.length < 4) return;
    ctx.beginPath(); ctx.moveTo(arr[0], arr[1]);
    for (let i = 2; i < arr.length; i += 2) ctx.lineTo(arr[i], arr[i + 1]);
    ctx.setLineDash(dash); ctx.strokeStyle = hsla(G.hue, 90, 70, a * G.life); ctx.lineWidth = w; ctx.stroke(); ctx.setLineDash([]);
  };
  const hc = BT.creatureLook?.hue?.() ?? G.hue;
  ctx.lineCap = 'round';
  const save = G.hue; G.hue = hc; line(G.path, 0.35, 1.6, [2, 7]); G.hue = save;
  line(G.kpath, 0.5, 1.2, []);
}
function drawFx(ctx) {
  for (const p of kin.fx) {
    const k = p.life / p.max;
    if (p.ring) {
      const r = p.s + (1 - k) * p.s * 2.2;
      ctx.strokeStyle = hsla(p.h, 90, 72, 0.5 * k); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, TAU); ctx.stroke();
    } else {
      ctx.fillStyle = hsla(p.h, 90, 75, 0.9 * k);
      const s = p.s * (0.5 + 0.5 * k); ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
    }
  }
}
function drawStars(ctx) {
  if (!kin.stars.length) return;
  const Wd = BT.view.W, Hd = BT.view.H, t = W.t;
  let light = 0.3; try { const l = BT.sky?.light?.(); if (Number.isFinite(l)) light = l; } catch (_) {}
  const base = 0.3 + 0.6 * (1 - light);
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < kin.stars.length; i++) {
    const s = kin.stars[i];
    const x = (((s.u * Wd - BT.view.cam.x * 0.03) % Wd) + Wd) % Wd, y = s.v * Hd;
    const tw = 0.7 + 0.3 * Math.sin(t * (1.3 + i * 0.21) + i), a = base * tw, R = 3 + 4 * s.s;
    ctx.strokeStyle = hsla(s.h, 90, 80, a * 0.8); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x - R, y); ctx.lineTo(x + R, y); ctx.moveTo(x, y - R); ctx.lineTo(x, y + R); ctx.stroke();
    ctx.fillStyle = hsla(s.h, 90, 88, a); ctx.beginPath(); ctx.arc(x, y, 1.3 + 0.6 * s.s, 0, TAU); ctx.fill();
  }
}

// ---------------------------------------------------------------- module
function restoreKid(o) {
  if (!o || !o.genes || !o.beh || !Number.isFinite(o.x)) return null;
  const k = makeKid(o);
  k.y = Number.isFinite(o.y) ? Math.min(o.y, ground(o.x) - k.r) : ground(o.x) - k.r;
  if (o.hut) { k.state = 'sleep'; k.think = 2; k._snapHut = true; }   // was asleep at home: back in bed if it is still night
  return k;
}
BT.register({
  name: 'kin', order: 60, layers: ['sky', 'kin'],
  init(data, opts) {
    kin.kids.length = 0; kin.eggs.length = 0; kin.tree.length = 0; kin.stars.length = 0; kin.fx.length = 0;
    kin.ball = null; kin.ghost = null; kin.nextId = 1; kin.lastBirth = -1e9;
    if (data && Array.isArray(data.kids)) {
      kin.nextId = data.nextId || 1;
      kin.lastBirth = Number.isFinite(data.lastBirth) ? data.lastBirth : -1e9;
      for (const o of data.kids.slice(0, 8)) { const k = restoreKid(o); if (k) kin.kids.push(k); }
      for (const e of (data.eggs || []).slice(0, 6)) if (e && e.genes && Number.isFinite(e.x)) kin.eggs.push({ x: e.x, y: ground(e.x) - 8, vx: 0, vy: 0, r: 4, phase: 'egg', t: e.t || 0, hatch: HATCH_T, genes: e.genes, beh: e.beh || mainBeh(), parent: e.parent || 0, gen: e.gen || 1, hue: e.hue || 200, love: 0, kid: null, grounded: -9 });
      if (Array.isArray(data.tree)) kin.tree.push(...data.tree.slice(-80));
      if (Array.isArray(data.stars)) kin.stars.push(...data.stars.slice(-16));
      if (kin.kids.length) spawnBall(kin.kids[0].x + 30);
    } else if (opts && opts.seeded) {
      // an opened-in-the-middle world: one small kid playing with its parent
      const c = C(), x = c.x + 40;
      const k = makeKid({ x, y: ground(x) - 10, genes: mainGenes(), beh: mainBeh(), gen: 1, parent: 0, age: 70, love: 0.5 });
      k.beh.oyun = Math.max(k.beh.oyun, 0.4); k.state = 'romp'; k.think = 20; k.joy = 0.9;
      kin.kids.push(k); treeAdd(k);
      kin.lastBirth = W.age;
      spawnBall(x + 60);
      kin.seededPending = true;
    }
    for (const a of [actDogur, actKovala, actOgret, actNinni, actFirlat]) if (!BT.activities.some(b => b.id === a.id)) BT.addActivity(a);
  },
  update(dt) {
    if (kin.seededPending && W.t > 0.8) {
      kin.seededPending = false;
      if (!C().activity && kin.kids.length) BT.runActivity(actKovala);
    }
    const nt = night(); kin.nightT = nt ? kin.nightT + dt : 0; kin.dayT = nt ? 0 : kin.dayT + dt;
    updateEggs(dt);
    const ks = kin.kids;
    for (let i = ks.length - 1; i >= 0; i--) { const k = ks[i]; if (k) updateKid(k, i, dt); }
    updateBall(dt);
    // particles
    const f = kin.fx; let j = 0;
    for (let i = 0; i < f.length; i++) {
      const p = f[i]; p.life -= dt; if (p.life <= 0) continue;
      const dr = Math.exp(-dt * 2.5); p.vx *= dr; p.vy *= dr; p.x += p.vx * dt; p.y += p.vy * dt;
      f[j++] = p;
    }
    f.length = j;
    if (kin.ghost) { if (kin.ghost.fade) kin.ghost.life -= dt * 0.5; if (kin.ghost.life <= 0) kin.ghost = null; }
  },
  draw(ctx, layer) {
    if (layer === 'sky') { drawStars(ctx); return; }
    ctx.globalCompositeOperation = 'lighter';
    drawGhost(ctx);
    drawEggs(ctx);
    drawBall(ctx);
    for (const k of kin.kids) drawKid(ctx, k);
    ctx.globalCompositeOperation = 'lighter';
    drawFx(ctx);
  },
  save() {
    return {
      v: 1, nextId: kin.nextId, lastBirth: Math.round(kin.lastBirth),
      kids: kin.kids.filter(k => k.state !== 'ascend').map(k => ({
        id: k.id, gen: k.gen, parent: k.parent, genes: k.genes, beh: k.beh, pref: Object.fromEntries(Object.entries(k.pref).map(([a, b]) => [a, r3(b)])),
        age: Math.round(k.age), love: r3(k.love), skill: r3(k.skill), energy: r3(k.energy), life: Math.round(k.life), x: Math.round(k.x), y: Math.round(k.y),
        ...(k._inHut ? { hut: 1 } : {})
      })),
      eggs: kin.eggs.map(e => ({ x: Math.round(e.x), genes: e.genes, beh: e.beh, parent: e.parent, gen: e.gen, hue: Math.round(e.hue), t: r3(e.t) })),
      tree: kin.tree.slice(-80), stars: kin.stars.slice(-16)
    };
  }
});

// ---------------------------------------------------------------- borrowing (other modules take a kid for a while)
// owner: any object (e.g. an activity session). k.lock === owner while borrowed; the owner steers it with
// k.style ('hop' | 'float' | 'free' | 'held'), k.tx, k.ty, k.spd. Town/culture's raw `k.lock = session` keeps working.
function kidOk(k) { return alive(k) && !k.lock && !k._inHut && k.state !== 'lay'; }
function borrowKid(k, owner, maxT) {
  if (!owner || !kidOk(k)) return false;
  k.lock = owner; k._own = { owner, t: W.t, max: Number.isFinite(maxT) && maxT > 0 ? maxT : 120 };
  k.sleep = false; k.state = 'borrowed'; k.st = 0; k.sub = null; k.lookAt = null; k._in = 0;
  if (k.partner) { if (k.partner.partner === k) k.partner.partner = null; k.partner = null; }
  if (k.style === 'sleep' || k.style === 'hut' || k.style === 'asc') k.style = 'hop';
  k.tx = k.x; k.ty = k.y; k.spd = kidSpeed(k);
  return true;
}
function releaseKid(k, owner) {
  if (!k || !k.lock) return false;
  if (owner === undefined ? !k._own : k.lock !== owner) return false;
  k.lock = null; k._own = null; k.lookAt = null;
  if (k.style !== 'asc') { if (k.style === 'held' || k.style === 'float' || k.style === 'free') { k.vx *= 0.3; k.vy *= 0.3; } k.style = 'hop'; k.noGravity = false; }
  if (k.state !== 'ascend') setState(k, 'follow', 0.4 + Math.random() * 0.6);
  return true;
}

// ---------------------------------------------------------------- API
BT.kin = {
  list: () => kin.kids,
  // borrow(kid, owner, maxSeconds?) -> bool: fails if locked, laying a seed, rising, or asleep in its hut
  borrow: borrowKid,
  // release(kid, owner) -> bool: gives the kid back to its own little brain
  release: releaseKid,
  // free({sleepers}) -> kids that borrow() would accept (awake ones unless sleepers: true)
  free: o => kin.kids.filter(k => kidOk(k) && k.state !== 'kultur' && (o?.sleepers || !k.sleep)),
  atHome: k => !!(k && k._inHut),   // asleep inside its hut
  owner: k => (k && k.lock) || null,
  eggs: () => kin.eggs,
  tree: () => kin.tree,           // [{id, p: parent id (0 = the creature), g: generation, h: hue, b: born (world.age), d: became a star, s}]
  cap,
  nearest(x) { let b = null, bd = Infinity; for (const k of kin.kids) { const d = Math.abs(k.x - x); if (d < bd) { bd = d; b = k; } } return b; },
  ball: () => kin.ball,
  canBirth,
  _dbg: kin
};
})();
