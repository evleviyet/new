/* Basılı Tut — fauna.js : yaban hayatı
   Göllerde balıklar, çayırda kelebek ve çekirgeler, gökte kuş sürüleri, mantar ormanında ateşböcekleri,
   kristal ovada sürünen parıltılar. Yalnızca kameranın yakını simüle edilir; uzak hücreler tohumdan yeniden doğar.
   Yaratık bir canlıyla vakit geçirince dost olur (en fazla 3), dost bir süre onu izler. */
(function () {
'use strict';
const BT = window.BT = window.BT || {};
const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const R = Math.random;
const CELL = 300, FCELL = 1500, MAXN = 25, MAXF = 3, BOND = 16;
const KINDS = ['balik', 'kelebek', 'cekirge', 'kus', 'atesbocegi', 'parilti'];
const FEAR = { balik: 90, kelebek: 85, cekirge: 90, kus: 140, atesbocegi: 70, parilti: 70 };
const FLAP = { balik: 7, kelebek: 15, cekirge: 1, kus: 9, atesbocegi: 1, parilti: 1 };

const F = {
  animals: [], friends: [], flock: null, rip: [], cells: new Map(), taken: new Set(), mem: new Map(),
  cnt: { dost: 0, sicra: 0, dagil: 0, dans: 0 }, refT: 0, geziT: 0, gezi: false, act: null, cool: {},
  ff: { love: 0, _warm: 0 }, sync: { s: 0, c: 0, n: 0 }, acc: { s: 0, c: 0, n: 0 }, ffT: 0, lastF: -1e9,
  msU: 0, msD: 0
};
const E = { c: null, T: 0, night: false, sleep: false, cs: 0, ch: 190, wind: 0, gezi: false, thr: 0, bold: {} };

// ---------------------------------------------------------------- safe helpers
const W = () => BT.world || { t: 0, seed: 1 };
const gh = x => { try { const h = BT.terrain?.heightAt?.(x); return Number.isFinite(h) ? h : 0; } catch (_) { return 0; } };
const wat = x => { try { const s = BT.terrain?.waterAt?.(x); return Number.isFinite(s) ? s : null; } catch (_) { return null; } };
const ex = (n, d = 0) => { try { const v = BT.learn?.expr?.(n, d); return Number.isFinite(v) ? v : d; } catch (_) { return d; } };
const U = g => (g + 1) / 2;
const bold = k => U(ex('fauna:' + k, 0));
const night = () => { try { return !!BT.sky?.isNight?.(); } catch (_) { return false; } };
const ev = (key, genes, target) => { try { BT.learn?.event?.(key, genes, target); } catch (_) {} };
const warm = o => { try { return !!BT.learn?.warm?.(o); } catch (_) { return false; } };
const cHue = () => { try { const h = BT.creatureLook?.hue?.(); return Number.isFinite(h) ? h : 190; } catch (_) { return 190; } };
const feel = (e, s) => { try { BT.creatureLook?.express?.(e, s); } catch (_) {} };
const burst = (x, y, h, n) => { try { BT.creatureLook?.burst?.(x, y, h, n); } catch (_) {} };
const mixHue = (a, b, t) => a + ((((b - a) % 360) + 540) % 360 - 180) * t;
const hh = h => Math.round(((h % 360) + 360) % 360);
const noise = (x, s) => { try { return BT.util?.noise1?.(x, s) ?? 0.5; } catch (_) { return 0.5; } };
function rng(i, salt) {
  const seed = ((W().seed | 0) ^ Math.imul(i | 0, 0x9E3779B1) ^ Math.imul(salt, 0x85EBCA77)) >>> 0;
  return BT.util?.mulberry32 ? BT.util.mulberry32(seed) : R;
}
const cool = (k, sec) => clamp((W().t - (F.cool[k] ?? -1e9)) / sec, 0, 1);
const count = () => F.animals.length + F.friends.length;

const HUE = {
  balik: (b, r) => mixHue(b, 190, 0.5) + (r - 0.5) * 50,
  kelebek: (b, r) => b + 50 + r * 160,
  cekirge: (b, r) => b - 40 + r * 50,
  kus: (b, r) => 205 + r * 50,
  atesbocegi: (b, r) => 52 + r * 40,
  parilti: (b, r) => mixHue(b, 285, 0.6) + (r - 0.5) * 60,
};

// ---------------------------------------------------------------- water fx
function ripple(x, y, h, s) { if (F.rip.length > 14) F.rip.shift(); F.rip.push({ x, y, h, s, t: 0 }); }
function splash(x, y, h, s) {
  ripple(x, y, h, s);
  const c = BT.creature;
  if (c && Math.abs(c.x - x) < 320) BT.bus?.emit?.('hit', { kind: 'water', x, y, hue: hh(h), strength: 0.25 * s });
}

// ---------------------------------------------------------------- spawning (seeded cells)
function genCell(i) {
  const x0 = i * CELL, cx = x0 + CELL / 2, r = rng(i, 11);
  let bio = null; try { bio = BT.terrain?.biomeAt?.(cx); } catch (_) {}
  const name = bio?.name || 'cayir', bh = Number.isFinite(bio?.hue) ? bio.hue : 148;
  const specs = [];
  const n = (k, base) => Math.max(0, base + (r() < bold(k) ? 1 : 0) - (r() < 0.3 ? 1 : 0));
  const add = (kind, cnt, extra) => {
    for (let k = 0; k < cnt; k++) {
      let hx = x0 + 20 + r() * (CELL - 40);
      if (extra?.lake) hx = extra.lake.x + (r() - 0.5) * extra.lake.w;
      const hue = HUE[kind](bh, r());
      if (kind !== 'balik' && wat(hx) !== null) continue;
      specs.push(Object.assign({ kind, hx, hue, si: specs.length }, extra));
    }
  };
  switch (name) {
    case 'cayir': add('kelebek', n('kelebek', 1)); add('cekirge', n('cekirge', 1)); add('atesbocegi', n('atesbocegi', 0)); break;
    case 'mantar': add('atesbocegi', n('atesbocegi', 2)); add('cekirge', n('cekirge', 0)); break;
    case 'kristal': add('parilti', n('parilti', 2)); add('atesbocegi', n('atesbocegi', 0)); break;
    case 'kayalik': add('cekirge', n('cekirge', 1)); add('parilti', n('parilti', 1)); break;
    default: add('kelebek', n('kelebek', 1)); add('cekirge', n('cekirge', 0));
  }
  for (const sx of [x0 + 50, x0 + 150, x0 + 250]) {
    let lk = null; try { lk = BT.terrain?.lakeAt?.(sx); } catch (_) {}
    if (lk && Number.isFinite(lk.x) && Number.isFinite(lk.w) && Math.floor(lk.x / CELL) === i) {
      add('balik', clamp(n('balik', 2) + (lk.w > 140 ? 1 : 0), 1, 4), { lake: { x: lk.x, w: lk.w, y: lk.y } });
      break;
    }
  }
  return specs;
}
function base(id, kind, x, hue) {
  const m = F.mem.get(id);
  return { id, kind, x, y: gh(x) - 3, hx: x, hue, vx: 0, vy: 0, st: '', st2: '', t: R() * 3, ph: R() * TAU, bp: R() * TAU,
    dir: R() < 0.5 ? -1 : 1, bond: m ? m.b : 0, love: m ? m.l : 0, _warm: 0, a: 0, evT: 0, b: 0.2, d: 1e9, dx: 0, dy: 0 };
}
function spawn(sp, id, cell) {
  const a = base(id, sp.kind, sp.hx, sp.hue);
  a.cell = cell; a.si = sp.si; a.lake = sp.lake || null;
  KIND[a.kind].init(a);
  return a;
}
function makeFlock(k, cx, span) {
  const r = rng(k, 22), hx = k * FCELL + (r() - 0.5) * 500;
  const fl = { id: 'f' + k, k, hx, tx: hx, ty: gh(hx) - 280, tt: 0, sc: 0, members: [], with: false, roost: night(),
    love: 0, _warm: 0, cx: hx, cy: gh(hx) - 280, vx: 0, vy: 0 };
  const n = Math.min(4 + Math.floor(r() * 3) + (r() < bold('kus') ? 1 : 0), MAXN - count());
  if (n < 3) return null;
  const sx = Math.abs(hx - cx) < span ? cx + (hx >= cx ? 1 : -1) * (span + 40) : hx;
  const hue = HUE.kus(0, r());
  for (let j = 0; j < n; j++) {
    const id = fl.id + '_' + j, rr = r();
    if (F.taken.has(id)) continue;
    let rx = hx + (j - n / 2) * 17;
    for (let q = 0; q < 8 && wat(rx) !== null; q++) rx += 60;
    const a = base(id, 'kus', sx + (rr - 0.5) * 60, hue + (rr - 0.5) * 24);
    Object.assign(a, { fl, hx, rx, si: j, cell: null, st: 'fly', y: gh(sx) - 260 + (r() - 0.5) * 50, vx: (hx >= sx ? 1 : -1) * 90 });
    if (fl.roost) { a.x = rx; a.y = gh(rx) - 3; a.st = 'sleep'; a.vx = 0; }
    fl.members.push(a); F.animals.push(a);
  }
  return fl.members.length ? fl : null;
}
function remember(a) {
  if (!a.love && !a.bond) return;
  F.mem.set(a.id, { l: a.love || 0, b: a.bond || 0 });
  if (F.mem.size > 200) F.mem.delete(F.mem.keys().next().value);
}
function sweep() {
  let j = 0;
  for (const a of F.animals) {
    if (a.toFriend) { makeFriend(a); continue; }
    if (a.dead) {
      remember(a);
      const cell = F.cells.get(a.cell); if (cell && !a.perm) cell.live[a.si] = false;
      if (a.fl) { const i = a.fl.members.indexOf(a); if (i >= 0) a.fl.members.splice(i, 1); }
      continue;
    }
    F.animals[j++] = a;
  }
  F.animals.length = j;
  if (F.flock && !F.flock.members.length) F.flock = null;
}
function refresh() {
  const v = BT.view; if (!v || !v.cam) return;
  const cx = v.cam.x; if (!Number.isFinite(cx)) return;
  const span = (v.W || 400) / 2 / (v.zoom || 1) + 330;
  const i0 = Math.floor((cx - span) / CELL), i1 = Math.floor((cx + span) / CELL);
  for (const a of F.animals) if (a.kind !== 'kus' && (a.cell < i0 || a.cell > i1)) a.dead = true;
  for (const i of [...F.cells.keys()]) if (i < i0 || i > i1) F.cells.delete(i);
  // one bird flock at a time: the nearest seeded one
  const fk = Math.round(cx / FCELL), pb = 0.6 + 0.35 * bold('kus');
  let want = null, wd = 1e9;
  for (let k = fk - 1; k <= fk + 1; k++) {
    if (rng(k, 21)() > pb) continue;
    const hx = k * FCELL + (rng(k, 22)() - 0.5) * 500, d = Math.abs(hx - cx);
    if (d < 1700 && d < wd) { wd = d; want = k; }
  }
  if (F.flock && F.flock.k !== want && Math.abs(F.flock.cx - cx) > span + 150) for (const b of F.flock.members) b.dead = true;
  sweep();
  if (!F.flock && want !== null && count() <= MAXN - 3) F.flock = makeFlock(want, cx, span);
  const order = []; for (let i = i0; i <= i1; i++) order.push(i);
  order.sort((p, q) => Math.abs((p + 0.5) * CELL - cx) - Math.abs((q + 0.5) * CELL - cx));
  for (const i of order) {
    let cell = F.cells.get(i);
    if (!cell) { cell = { i, specs: genCell(i), live: {} }; F.cells.set(i, cell); }
    for (const sp of cell.specs) {
      if (count() >= MAXN) return;
      const id = 'c' + i + '_' + sp.si;
      if (cell.live[sp.si] || F.taken.has(id)) continue;
      cell.live[sp.si] = true; F.animals.push(spawn(sp, id, i));
    }
  }
}

// ---------------------------------------------------------------- species
function jump(a, s, dir) {
  const lk = a.lake; if (!lk) return;
  const xl = lk.x - lk.w * 0.82, xr = lk.x + lk.w * 0.82, vx = 55 + R() * 55;
  if (a.x + dir * vx * 0.9 > xr || a.x + dir * vx * 0.9 < xl) dir = -dir;
  a.st = 'jump'; a.vy = -(230 + R() * 110); a.vx = dir * vx; a.y = s; a.jt = 4 + R() * 4;
  splash(a.x, s, a.hue, 0.6); F.cnt.sicra++;
  if (a.d < 420) ev('fauna:j:' + a.id, { 'fauna:balik': 0.5 }, a);
}
function hop(a, dir, k) {
  a.st = 'hop'; a.dir = dir; a.vx = dir * (70 + R() * 50) * k; a.vy = -(170 + R() * 90) * k; a.y -= 1;
}
function scatter(fl) {
  fl.sc = 2.5; F.cnt.dagil++;
  if (Math.hypot(fl.cx - E.c.x, fl.cy - E.c.y) < 420) ev('fauna:sc:' + fl.id, { 'fauna:kus': 0.5 }, fl);
}
function steer(a, tx, ty, sp, k, dt) {
  const dx = tx - a.x, dy = ty - a.y, l = Math.hypot(dx, dy) || 1, v = Math.min(sp, l * 2), q = Math.min(1, dt * k);
  a.vx += (dx / l * v - a.vx) * q; a.vy += (dy / l * v - a.vy) * q;
}

const KIND = {
  // fish: swims in its lake, nibbles at the surface, leaps; curious under a calm creature, darts away from a fast one
  balik: {
    init(a) { const s = a.lake ? a.lake.y : (wat(a.x) ?? gh(a.x)); a.y = s + 14; a.st = 'swim'; a.tyf = 0.4; a.tx = a.x; a.ang = 0; a.jt = 2 + R() * 6; },
    upd(a, dt, E) {
      const lk = a.lake; if (!lk) { a.dead = true; return; }
      a.ph += dt * (6 + Math.abs(a.vx) * 0.12);
      if (a.st === 'jump') {
        a.vy += 640 * dt; a.x += a.vx * dt; a.y += a.vy * dt; a.ang = Math.atan2(a.vy, a.vx);
        const s2 = wat(a.x) ?? lk.y;
        if (a.vy > 0 && a.y > s2) { a.st = 'swim'; a.y = s2 + 3; a.vy = 0; a.vx *= 0.5; splash(a.x, s2, a.hue, 1); }
        return;
      }
      const s = wat(a.x);
      if (s === null) {           // the water is gone here (sculpted): slip back to the lake or fade
        a.x += (lk.x - a.x) * Math.min(1, dt * 2); a.y = gh(a.x) - 3; a.lost = (a.lost || 0) + dt;
        if (a.lost > 3) { a.dead = true; a.perm = true; }
        return;
      }
      a.lost = 0; a.t -= dt; a.jt -= dt;
      const xl = lk.x - lk.w * 0.82, xr = lk.x + lk.w * 0.82, bot = gh(a.x) - 6, top = s + 6, c = E.c;
      let boost = 1;
      if (a.esc) { a.tx = c.x + (c.vx >= 0 ? 26 : -26); a.tyf = 0.12; boost = 1.7; }
      else if (a.fear) {
        a.tx = a.x + Math.sign(a.dx || 1) * 140; a.tyf = 1; boost = 2.8; a.st = 'swim';
        if (E.gezi && a.jt <= 0 && Math.abs(a.dx) < 150 && c.y < s + 40) { jump(a, s, Math.sign(a.dx || 1)); return; }
      } else if (!E.sleep && Math.abs(a.dx) < 180 && c.y > s - 180 && c.y < s + 8 && E.cs < 150) {
        a.tx = c.x + Math.sin(E.T * 1.3 + a.ph * 0.1) * 24; a.tyf = 0.08; boost = 1.3;
        if (a.evT <= 0) { a.evT = 3; ev('fauna:b:' + a.id, { 'fauna:balik': 0.4 }, a); }
      } else if (a.t < 0) {
        a.t = 2 + R() * 4; a.tx = xl + R() * (xr - xl); a.tyf = 0.2 + R() * 0.8;
        a.st = R() < 0.25 ? 'nib' : 'swim';
      }
      if (a.st === 'nib' && a.y < s + 4 && R() < dt * 1.5) ripple(a.x, s, a.hue, 0.35);
      if (a.st === 'swim' && a.jt <= 0 && !a.fear && !a.esc && R() < dt / 20) { jump(a, s, Math.sign(a.vx || 1)); return; }
      a.tx = clamp(a.tx, xl, xr);
      const want = clamp((a.tx - a.x) * 1.5, -55 * boost, 55 * boost) + Math.sin(E.T * 0.7 + a.bp) * 8;
      a.vx += (want - a.vx) * Math.min(1, dt * 2.5);
      a.x = clamp(a.x + a.vx * dt, xl, xr);
      const ty = a.st === 'nib' ? s + 2 : top + Math.max(0, bot - top) * a.tyf, dy = (ty - a.y) * Math.min(1, dt * 1.5 * boost);
      a.y = clamp(a.y + dy, s + 2, Math.max(s + 2, bot));
      a.ang = Math.atan2(clamp(dy / Math.max(dt, 1e-3), -40, 40) * 0.5, a.vx || 0.01);
    }
  },
  // butterfly: flutters around its home, lands to feed, sleeps on the ground at night, scatters from a fast creature
  kelebek: {
    init(a) { a.y = gh(a.x) - 40 - R() * 70; a.st = 'fly'; a.tx = a.x; a.ty = a.y; },
    upd(a, dt, E) {
      const c = E.c, g = gh(a.x);
      if (a.dance > 0) {          // caught: circles the creature's head
        a.dance -= dt; const an = E.T * 4 + a.bp;
        a.vx = (c.x + Math.cos(an) * 26 - a.x) * 6; a.vy = (c.y - 8 + Math.sin(an) * 18 - a.y) * 6;
        a.x += a.vx * dt; a.y += a.vy * dt; a.ph += dt * 16; a.st = 'fly'; return;
      }
      if (E.night && !a.fear && !a.chase) {
        a.st = 'sleep'; a.x += a.vx * dt; a.vx *= 0.95; a.y += (g - 5 - a.y) * Math.min(1, dt * 1.5); a.ph += dt * 0.3; return;
      }
      if (a.st === 'sleep') { a.st = 'fly'; a.t = 0; }
      a.t -= dt;
      let sp = 38;
      if (a.fear || (a.chase && a.d < 130)) {
        const k = 1 / (a.d || 1);
        a.tx = a.x + a.dx * k * 120; a.ty = Math.min(g - 30, a.y + a.dy * k * 60 - 50);
        if (Math.abs(a.tx - a.hx) > 380) a.tx = a.hx + Math.sign(a.tx - a.hx) * 380;
        sp = a.chase ? 72 : 95; a.st = 'fly'; a.t = 1.2;
        if (a.fear && a.evT <= 0 && a.d < 300) { a.evT = 3; ev('fauna:k:' + a.id, { 'fauna:kelebek': 0.4 }, a); }
      } else if (a.t < 0) {
        if (a.st !== 'fly' || R() < 0.65) { a.st = 'fly'; a.t = 3 + R() * 4; a.tx = a.hx + (R() - 0.5) * 320; a.ty = gh(a.tx) - 25 - R() * 110; }
        else { a.st = 'land'; a.t = 7; a.tx = a.hx + (R() - 0.5) * 240; if (wat(a.tx) !== null) a.st = 'fly'; }
      }
      if (a.st === 'land' || a.st === 'rest') {
        const gy = gh(a.x) - 5;
        if (a.st === 'land') {
          a.vx += ((a.tx - a.x) * 1.2 - a.vx) * Math.min(1, dt * 2); a.x += a.vx * dt;
          a.y += ((Math.abs(a.tx - a.x) < 20 ? gy : gy - 40) - a.y) * Math.min(1, dt * 2);
          if (Math.abs(a.y - gy) < 2) { a.st = 'rest'; a.t = 3 + R() * 4; }
          a.ph += dt * 12;
        } else { a.y = gy; a.vx = 0; a.ph += dt * 1.2; }
        return;
      }
      const tx = a.tx - a.x, ty = a.ty - a.y, l = Math.hypot(tx, ty) || 1, q = Math.min(1, dt * 2);
      a.vx += ((tx / l) * sp + E.wind * 25 - a.vx) * q;
      a.vy += ((ty / l) * sp - a.vy) * q + Math.sin(E.T * 7 + a.bp) * 160 * dt;
      a.x += a.vx * dt; a.y += a.vy * dt;
      if (a.y > g - 7) { a.y = g - 7; a.vy = -Math.abs(a.vy); }
      if (l < 15) a.t = Math.min(a.t, 0.3);
      a.ph += dt * 15;
    }
  },
  // hopper: sits, nibbles, hops; hops closer to a calm creature, leaps away from a fast one; sleeps at night
  cekirge: {
    init(a) { a.st = 'sit'; a.y = gh(a.x) - 3; },
    upd(a, dt, E) {
      const c = E.c;
      if (a.st === 'hop') {
        a.vy += 720 * dt; a.x += a.vx * dt; a.y += a.vy * dt;
        const s = wat(a.x), gy = (s ?? gh(a.x)) - 3;
        if (a.vy > 0 && a.y >= gy) {
          a.y = gy; a.st = 'sit'; a.vx = 0;
          if (s !== null) { a.t = 0.05; a.dir = Math.sign(a.hx - a.x) || 1; ripple(a.x, s, a.hue, 0.5); }
        }
        return;
      }
      const s = wat(a.x); a.y = (s ?? gh(a.x)) - 3;
      a.t -= dt; a.ph += dt;
      if (a.fear || (a.chase && a.d < 60)) {
        hop(a, Math.sign(a.dx || 1), 1.3);
        if (a.evT <= 0 && a.d < 300) { a.evT = 2.5; ev('fauna:h:' + a.id, { 'fauna:cekirge': 0.4 }, a); }
        return;
      }
      if (E.night && !a.chase) { a.st2 = 'sleep'; return; }
      a.st2 = '';
      const curious = !E.sleep && a.d < 260 && E.cs < 130 && Math.abs(a.dx) > 50 && c.y > gh(c.x) - 260;
      if (curious && a.t > 0.9) a.t = 0.6 + R() * 0.5;
      if (a.t < 0) {
        const dir = curious ? -Math.sign(a.dx) : (Math.abs(a.x - a.hx) > 130 ? Math.sign(a.hx - a.x) : (R() < 0.5 ? -1 : 1));
        hop(a, dir || 1, curious ? 0.8 : 0.6 + R() * 0.5); a.t = curious ? 0.8 : 2 + R() * 4;
        if (curious && a.evT <= 0) { a.evT = 3; ev('fauna:h:' + a.id, { 'fauna:cekirge': 0.4 }, a); }
      }
    }
  },
  // birds: a flock (boids) roaming the sky; scatters when the creature rushes in, regroups; roosts on the ground at night
  kus: {
    init(a) {},
    upd(a, dt, E) {
      const fl = a.fl; if (!fl) { a.dead = true; return; }
      if (fl.roost) {
        if (a.st !== 'sleep') {
          const tx = a.rx, ty = gh(a.rx) - 3, d = Math.hypot(tx - a.x, ty - a.y);
          if (d < 5) { a.st = 'sleep'; a.vx = a.vy = 0; a.x = tx; a.y = ty; }
          else { steer(a, tx, ty, 130, 3, dt); a.x += a.vx * dt; a.y += a.vy * dt; a.ph += dt * 10; }
        } else {
          a.y = gh(a.x) - 3;
          if (a.fear) { a.st = 'fly'; a.vy = -160; a.vx = Math.sign(a.dx || 1) * 120; if (fl.sc <= 0) scatter(fl); }
        }
        return;
      }
      if (a.st === 'sleep') a.st = 'fly';
      let ax = 0, ay = 0;
      const tx = fl.tx - a.x, ty = fl.ty - a.y, tl = Math.hypot(tx, ty) || 1, coh = fl.sc > 0 ? 0.1 : 1;
      ax += tx / tl * 70; ay += ty / tl * 70;
      ax += (fl.cx - a.x) * 0.9 * coh + (fl.vx - a.vx) * 1.2 * coh;
      ay += (fl.cy - a.y) * 0.9 * coh + (fl.vy - a.vy) * 1.2 * coh;
      for (const b of fl.members) {
        if (b === a) continue;
        const ddx = a.x - b.x, ddy = a.y - b.y, d2 = ddx * ddx + ddy * ddy;
        if (d2 < 484 && d2 > 0.01) { const d = Math.sqrt(d2); ax += ddx / d * (22 - d) * 30; ay += ddy / d * (22 - d) * 30; }
      }
      const c = E.c;
      if (fl.with) {             // the creature flies with them: it is one of the flock
        ax += (c.x - a.x) * 0.5 + (c.vx - a.vx) * 0.6; ay += (c.y - a.y) * 0.5 + (c.vy - a.vy) * 0.6;
        if (a.d < 26) { ax += a.dx / (a.d || 1) * 400; ay += a.dy / (a.d || 1) * 400; }
      } else if (a.fear) {
        ax += a.dx / (a.d || 1) * 900; ay += a.dy / (a.d || 1) * 900 - 200;
        if (fl.sc <= 0) scatter(fl);
      }
      const g = gh(a.x); if (a.y > g - 60) ay -= (a.y - (g - 60)) * 8;
      a.vx += ax * dt; a.vy += ay * dt;
      const sp = Math.hypot(a.vx, a.vy) || 1, mx = fl.sc > 0 ? 260 : (fl.with ? 230 : 150), mn = 60;
      if (sp > mx) { a.vx *= mx / sp; a.vy *= mx / sp; } else if (sp < mn) { a.vx *= mn / sp; a.vy *= mn / sp; }
      a.x += a.vx * dt; a.y += a.vy * dt;
      a.ph += dt * (fl.sc > 0 ? 20 : 9 + (a.vy < 0 ? 6 : 0));
    }
  },
  // firefly: drifts at night, its flashes slowly fall into step with the others; circles a calm creature; sleeps by day
  atesbocegi: {
    init(a) { a.y = gh(a.x) - 30 - R() * 60; a.st = 'fly'; },
    upd(a, dt, E) {
      const c = E.c, g = gh(a.x);
      a.bp += dt * TAU * 0.42;
      if (!E.night) { a.st = 'sleep'; a.y += (g - 5 - a.y) * Math.min(1, dt); a.b = 0.07 + 0.04 * Math.sin(E.T + a.ph); return; }
      a.st = 'fly';
      const sy = F.sync; if (sy.n > 1) a.bp += Math.sin(Math.atan2(sy.s, sy.c) - a.bp) * 0.9 * dt;
      const isik = F.act?.kind === 'isik' && a.d < 600;
      if (isik) a.bp += Math.sin(E.T * TAU * 0.42 - a.bp) * 2 * dt;
      F.acc.s += Math.sin(a.bp); F.acc.c += Math.cos(a.bp); F.acc.n++;
      let tx, ty, sp = 30;
      if (a.fear && !isik) { tx = a.x + a.dx / (a.d || 1) * 100; ty = a.y + a.dy / (a.d || 1) * 100; sp = 110; }
      else if (isik || (E.sleep ? a.d < 170 : a.d < 220 && E.cs < 150)) {
        const an = E.T * (isik ? 0.9 : 0.5) + a.ph * 3, rr = isik ? 34 + (a.si % 3) * 14 : 50;
        tx = c.x + Math.cos(an) * rr; ty = c.y + Math.sin(an) * rr * 0.7; sp = isik ? 90 : 45;
      } else {
        tx = a.hx + (noise(E.T * 0.07 + a.ph * 7, 3) - 0.5) * 340;
        ty = gh(tx) - 20 - noise(E.T * 0.11 + a.ph * 5, 5) * 110;
      }
      steer(a, tx, ty, sp, 2, dt);
      a.x += a.vx * dt; a.y += a.vy * dt; if (a.y > g - 6) a.y = g - 6;
      const s = Math.sin(a.bp); a.b = 0.12 + 0.88 * (s > 0 ? s * s * s * s : 0);
    }
  },
  // crystal glimmer: crawls along the ground, stops to feed, curls into a ring when startled; bolder at night
  parilti: {
    init(a) { a.st = 'crawl'; a.y = gh(a.x) - 2; a.trx = [a.x, a.x, a.x, a.x, a.x]; a.try_ = [a.y, a.y, a.y, a.y, a.y]; },
    upd(a, dt, E) {
      a.t -= dt; a.ph += dt;
      if (a.st === 'curl') { if (a.t < 0) a.st = 'crawl'; }
      else if (a.fear) {
        a.st = 'curl'; a.t = 2 + R() * 2;
        if (a.evT <= 0 && a.d < 300) { a.evT = 3; ev('fauna:p:' + a.id, { 'fauna:parilti': 0.4 }, a); }
      } else {
        const curious = (E.night || a.chase || E.sleep) && a.d < 200 && E.cs < 120;
        if (curious) {
          if (Math.abs(a.dx) > 30) { a.dir = -Math.sign(a.dx); a.st = 'crawl'; }
          else if (a.st !== 'feed') { a.st = 'feed'; a.t = 2.5; if (a.evT <= 0) { a.evT = 3; ev('fauna:p:' + a.id, { 'fauna:parilti': 0.4 }, a); } }
        } else if (a.t < 0) {
          if (a.st === 'feed') { a.st = 'crawl'; a.t = 3 + R() * 5; if (R() < 0.4) a.dir = -a.dir; }
          else { a.st = 'feed'; a.t = 2 + R() * 3; }
        }
        if (Math.abs(a.x - a.hx) > 170) a.dir = Math.sign(a.hx - a.x) || 1;
      }
      if (a.st === 'crawl') {
        const sp = (E.night ? 17 : 9) * (1 + 0.6 * Math.max(0, Math.sin(a.ph * 5))), nx = a.x + a.dir * sp * dt;
        if (wat(nx) !== null) a.dir = -a.dir; else a.x = nx;
      }
      a.y = gh(a.x) - 2;
      trail(a);
    }
  }
};
function trail(a) {
  const X = a.trx, Y = a.try_; if (!X) return;
  X[0] = a.x; Y[0] = a.y;
  for (let i = 1; i < X.length; i++) {
    const dx = X[i] - X[i - 1], dy = Y[i] - Y[i - 1], d = Math.hypot(dx, dy);
    if (d > 4) { X[i] = X[i - 1] + dx / d * 4; Y[i] = Y[i - 1] + dy / d * 4; }
  }
}

// ---------------------------------------------------------------- friends
function makeFriend(a) {
  a.toFriend = false;
  if (F.friends.length >= MAXF) return;
  if (a.fl) { const i = a.fl.members.indexOf(a); if (i >= 0) a.fl.members.splice(i, 1); a.fl = null; }
  let slot = 0; while (F.friends.some(f => f.slot === slot)) slot++;
  Object.assign(a, { fr: true, st: 'follow', ft: 90 + R() * 60, trT: 8, trick: 0, slot, chase: false, esc: false, dance: 0, a: 1, dead: false });
  F.friends.push(a); F.taken.add(a.id); F.cnt.dost++;
  BT.bus?.emit?.('friend', { kind: a.kind, id: a.id, hue: hh(a.hue), x: a.x, y: a.y });
  feel('joy', 0.9); burst(a.x, a.y, a.hue, 12);
  try { BT.audio?.play?.('bloom', hh(a.hue), 1, a.x); } catch (_) {}
  ev('fauna:dost:' + a.id, { 'fauna:dost': 0.7, ['fauna:' + a.kind]: 0.4 }, a);
}
function friendUpd(a, dt, E) {
  const c = E.c, T = E.T, k = a.slot || 0;
  a.dx = a.x - c.x; a.dy = a.y - c.y; a.d = Math.hypot(a.dx, a.dy);
  a._warm = (a._warm || 0) * Math.exp(-dt * 3);
  a.ph += dt * FLAP[a.kind]; a.bp += dt * TAU * 0.42;
  if (a.kind === 'atesbocegi') { const s = Math.sin(a.bp); a.b = 0.2 + 0.8 * (s > 0 ? s * s * s : 0); }
  if (E.sleep) a.st = 'nap'; else if (a.st === 'nap') a.st = 'follow';
  a.ft -= dt;
  if (a.st === 'follow' && a.ft < 0) { a.st = 'rest'; a.ft = 40 + R() * 40; a.rx = a.x; a.ry = Math.min(a.y, gh(a.x) - 20); }
  else if (a.st === 'rest' && (a.ft < 0 || (a.d < 110 && a.ft < 30))) {
    a.st = 'follow'; a.ft = (80 + R() * 70) * (1 + U(ex('fauna:dost', 0)));
    if (a.d > 900) { a.x = c.x + (R() < 0.5 ? -1 : 1) * 520; a.y = c.y - 120; }
  }
  const ground = a.kind === 'cekirge' || a.kind === 'parilti';
  let tx, ty;
  if (a.st === 'nap') { tx = c.x + (k - 1) * 28 + 14; ty = a.kind === 'balik' ? c.y + 4 : gh(tx) - 4; }
  else if (a.st === 'rest') {
    tx = a.rx + Math.sin(T * 0.4 + a.bp * 0.1) * 30; ty = ground ? gh(tx) - 3 : a.ry + Math.cos(T * 0.6 + k) * 10;
  } else {
    a.trT -= dt;
    if (a.trT < 0 && a.d < 120) {        // a little trick: a quick loop around its friend
      a.trick = 1.8; a.trT = 22 + R() * 25; feel('joy', 0.5); burst(a.x, a.y, a.hue, 6);
      ev('fauna:dost:' + a.id, { 'fauna:dost': 0.6, ['fauna:' + a.kind]: 0.3 }, a);
    }
    const fast = a.trick > 0; if (fast) a.trick -= dt;
    const an = T * (fast ? 5 : 0.55 + 0.12 * k) + k * 2.1, rr = (a.kind === 'parilti' ? c.r + 7 : 34 + 12 * k) * (fast ? 0.8 : 1);
    tx = c.x + Math.cos(an) * rr - (c.vx || 0) * 0.12; ty = c.y + Math.sin(an) * rr * 0.65 - 4;
    if (a.kind === 'cekirge') ty -= Math.abs(Math.sin(T * 4 + k)) * 12;
    if (a.kind === 'kus') ty -= 14;
  }
  const kk = Math.min(1, dt * (a.st === 'follow' ? 3 : 1.5));
  let mx = (tx - a.x) * kk, my = (ty - a.y) * kk; const ml = Math.hypot(mx, my), lim = 320 * dt;
  if (ml > lim) { mx *= lim / ml; my *= lim / ml; }
  a.x += mx; a.y += my; a.vx = mx / Math.max(dt, 1e-3); a.vy = my / Math.max(dt, 1e-3);
  if (a.kind === 'balik') a.ang = Math.atan2(a.vy * 0.4, a.vx || 0.01);
  if (a.kind === 'cekirge') { a.dir = a.vx >= 0 ? 1 : -1; a.st2 = a.st === 'nap' ? 'sleep' : ''; }
  if (a.kind === 'parilti') trail(a);
  if (!Number.isFinite(a.x) || !Number.isFinite(a.y)) { a.x = c.x; a.y = c.y - 30; }
}
function restoreFriend(d) {
  const c = BT.creature || { x: 0, y: -300 };
  const a = base(String(d.i), d.k, (c.x || 0) + 40 * (F.friends.length + 1), Number.isFinite(+d.h) ? +d.h : 200);
  a.cell = null; a.si = F.friends.length; a.lake = null; KIND[a.kind].init(a);
  Object.assign(a, { x: (c.x || 0) + 40 * (F.friends.length + 1), y: (c.y || -300) - 20, fr: true, st: 'follow', ft: 60 + R() * 60,
    trT: 10 + R() * 10, trick: 0, slot: F.friends.length, bond: BOND, love: +d.l || 0, a: 1 });
  if (a.trx) { a.trx.fill(a.x); a.try_.fill(a.y); }
  F.friends.push(a); F.taken.add(a.id);
}

// ---------------------------------------------------------------- drawing
function S2(ctx, h, s, l, al) {
  ctx.lineWidth = 3.4; ctx.strokeStyle = `hsla(${h},${s}%,${l - 12}%,${(0.22 * al).toFixed(3)})`; ctx.stroke();
  ctx.lineWidth = 1.15; ctx.strokeStyle = `hsla(${h},${s}%,${l + 10}%,${(0.9 * al).toFixed(3)})`; ctx.stroke();
}
const DRAW = {
  balik(ctx, a, h, s, l, al) {
    const ca = Math.cos(a.ang || 0), sa = Math.sin(a.ang || 0), x = a.x, y = a.y, L = 6.5, Wd = 2.8, wag = Math.sin(a.ph) * 2.2;
    const px = (u, v) => x + ca * u - sa * v, py = (u, v) => y + sa * u + ca * v;
    ctx.beginPath();
    ctx.moveTo(px(L, 0), py(L, 0));
    ctx.quadraticCurveTo(px(0, -Wd * 2), py(0, -Wd * 2), px(-L, 0), py(-L, 0));
    ctx.quadraticCurveTo(px(0, Wd * 2), py(0, Wd * 2), px(L, 0), py(L, 0));
    ctx.moveTo(px(-L, 0), py(-L, 0)); ctx.lineTo(px(-L - 4, -3 + wag), py(-L - 4, -3 + wag));
    ctx.moveTo(px(-L, 0), py(-L, 0)); ctx.lineTo(px(-L - 4, 3 + wag), py(-L - 4, 3 + wag));
    const under = !a.fr && a.st !== 'jump' ? 0.7 : 1;
    S2(ctx, h, s, l, al * under);
    if (a.fr) { ctx.beginPath(); ctx.arc(x, y, 11, 0, TAU); S2(ctx, h, s, l, al * 0.25); }
  },
  kelebek(ctx, a, h, s, l, al) {
    const x = a.x, y = a.y;
    const o = a.st === 'sleep' || a.st === 'nap' ? 0.12 : a.st === 'rest' ? 0.35 + 0.65 * Math.abs(Math.sin(a.ph)) : 0.2 + 0.8 * Math.abs(Math.sin(a.ph));
    ctx.beginPath();
    ctx.moveTo(x, y - 3); ctx.lineTo(x, y + 3);
    for (let d = -1; d <= 1; d += 2) {
      ctx.moveTo(x, y - 1); ctx.lineTo(x + d * 7.5 * o, y - 6.5); ctx.lineTo(x + d * 6.5 * o, y + 0.5); ctx.closePath();
      ctx.moveTo(x, y + 0.5); ctx.lineTo(x + d * 5 * o, y + 5); ctx.lineTo(x + d * 1.5 * o, y + 5.5); ctx.closePath();
    }
    S2(ctx, h, s, l, al);
  },
  cekirge(ctx, a, h, s, l, al) {
    const x = a.x, y = a.y, d = a.dir || 1, sl = a.st2 === 'sleep';
    ctx.beginPath();
    ctx.moveTo(x - 5 * d, y - 1.5); ctx.lineTo(x + 4 * d, y - 4);
    ctx.lineTo(x + 8 * d, y - 9 + (sl ? 5 : Math.sin(a.ph * 6)));
    ctx.moveTo(x - d, y - 3);
    if (a.st === 'hop') { ctx.lineTo(x - 6 * d, y - 1); ctx.lineTo(x - 11 * d, y + 2); }
    else { ctx.lineTo(x - 5 * d, y - 8); ctx.lineTo(x - 7 * d, y + 3); }
    ctx.moveTo(x + 2 * d, y - 3.3); ctx.lineTo(x + 3 * d, y + 3);
    S2(ctx, h, s, l, al);
  },
  kus(ctx, a, h, s, l, al) {
    const x = a.x, y = a.y;
    ctx.beginPath();
    if (a.st === 'sleep') { ctx.moveTo(x - 4, y + 2); ctx.quadraticCurveTo(x, y - 6, x + 4, y + 2); }
    else {
      const f = Math.sin(a.ph), wy = -1 - 4.5 * f;
      ctx.moveTo(x - 8, y + wy); ctx.quadraticCurveTo(x - 3.5, y - 2 + f, x, y); ctx.quadraticCurveTo(x + 3.5, y - 2 + f, x + 8, y + wy);
    }
    S2(ctx, h, s, l, al);
  },
  atesbocegi(ctx, a, h, s, l, al) {
    const b = clamp(a.b * al, 0, 1);
    ctx.fillStyle = `hsla(${h},90%,60%,${(0.24 * b).toFixed(3)})`;
    ctx.beginPath(); ctx.arc(a.x, a.y, 5 + 7 * b, 0, TAU); ctx.fill();
    ctx.fillStyle = `hsla(${h},100%,78%,${Math.min(1, (a.st === 'sleep' ? 0.1 : 0.35) + b).toFixed(3)})`;
    ctx.beginPath(); ctx.arc(a.x, a.y, 1.5 + 0.8 * b, 0, TAU); ctx.fill();
  },
  parilti(ctx, a, h, s, l, al, T) {
    ctx.beginPath();
    if (a.st === 'curl') { ctx.arc(a.x, a.y - 3, 3.5, 0, TAU); S2(ctx, h, s, l, al); return; }
    const X = a.trx, Y = a.try_, mv = a.st === 'crawl' || a.fr ? 1 : 0;
    for (let i = 0; i < X.length; i++) {
      const py = Y[i] - Math.abs(Math.sin(T * 5 - i * 0.9)) * 1.6 * mv;
      if (i) ctx.lineTo(X[i], py); else ctx.moveTo(X[i], py);
    }
    S2(ctx, h, s, l, al);
    const p = a.st === 'feed' ? 0.5 + 0.5 * Math.sin(T * 4) : 0.6;
    ctx.fillStyle = `hsla(${h},${s}%,${l + 15}%,${(al * p).toFixed(3)})`;
    ctx.beginPath(); ctx.arc(X[0], Y[0] - 0.5, 1.8 + (a.st === 'feed' ? 1.5 * p : 0), 0, TAU); ctx.fill();
  }
};
function paint(ctx, a) {
  const w = warm(a) || (a.fl && warm(a.fl)) || (a.kind === 'atesbocegi' && warm(F.ff));
  const h = w ? 32 : hh(mixHue(a.hue, E.ch, 0.25)), s = w ? 100 : 78, l = w ? 62 : 64;
  const al = clamp(a.a, 0, 1) * (a.st === 'sleep' || a.st === 'nap' || a.st2 === 'sleep' ? (a.kind === 'atesbocegi' ? 1 : 0.4) : 1);
  if (al < 0.02) return;
  if (a.fr && a.kind !== 'balik') {     // a friend carries a faint halo
    ctx.beginPath(); ctx.arc(a.x, a.y - (a.kind === 'cekirge' ? 3 : 0), 12, 0, TAU);
    ctx.lineWidth = 1; ctx.strokeStyle = `hsla(${h},70%,70%,${(0.13 * al).toFixed(3)})`; ctx.stroke();
  }
  // drawn a little larger than world units so they read on a phone
  ctx.setTransform(SZ.m[0] * SC, 0, 0, SZ.m[3] * SC, SZ.m[4] + (SZ.m[0] * a.x) * (1 - SC), SZ.m[5] + (SZ.m[3] * a.y) * (1 - SC));
  DRAW[a.kind](ctx, a, h, s, l, al, E.T);
}
const SC = 1.35, SZ = { m: [1, 0, 0, 1, 0, 0] };
function grabTransform(ctx) {
  const t = ctx.getTransform?.(); if (t) { SZ.m[0] = t.a; SZ.m[3] = t.d; SZ.m[4] = t.e; SZ.m[5] = t.f; }
}

// ---------------------------------------------------------------- activities
function pickNear(kinds, r, ok) {
  const c = BT.creature; if (!c) return null;
  let best = null, bd = r;
  for (const a of F.animals) {
    if (a.dead || a.fr || !kinds.includes(a.kind) || (ok && !ok(a))) continue;
    const d = Math.hypot(a.x - c.x, a.y - c.y); if (d < bd) { bd = d; best = a; }
  }
  return best;
}
const ACTS = [
  { // fly with the bird flock
    id: 'fauna.suru', prior: 0.2, tags: ['oyun', 'sosyal'], maxTime: 18,
    score(c) {
      const fl = F.flock; if (night() || !fl || fl.roost || fl.members.length < 3) return 0;
      return Math.hypot(fl.cx - c.x, fl.cy - c.y) < 1000 ? 0.5 * cool('suru', 30) : 0;
    },
    start(c) { const fl = F.flock; if (!fl || fl.roost) return null; fl.with = true; F.act = { kind: 'suru', fl }; return { fl, t: 0, ph: 'join', et: 0 }; },
    update(s, dt) {
      const fl = s.fl, c = BT.creature; s.t += dt;
      if (F.flock !== fl || fl.members.length < 2 || fl.roost) return true;
      c.mode = 'fly';
      if (s.ph === 'join') {
        if (c.flyTo(fl.cx, fl.cy, dt, 1.25) || Math.hypot(fl.cx - c.x, fl.cy - c.y) < 40) s.ph = 'fly';
        return s.t > 8;
      }
      c.flyTo(fl.cx + fl.vx * 0.5, fl.cy + fl.vy * 0.5, dt, 0.75);
      s.et -= dt; if (s.et < 0) { s.et = 0.5; ev('fauna:suru:' + fl.id, { 'fauna:kus': 0.5 }, fl); }
      return s.t > 16;
    },
    end(s) { if (s?.fl) s.fl.with = false; F.act = null; F.cool.suru = W().t; }
  },
  { // chase a butterfly (or a hopper, or a crystal glimmer)
    id: 'fauna.kovala', prior: 0.2, tags: ['oyun'], maxTime: 15,
    score(c) {
      if (c.mode === 'sleep') return 0;
      const n = night(), a = pickNear(['kelebek', 'cekirge', 'parilti'], 600, q => q.kind === 'parilti' || !n);
      return a ? 0.45 * cool('kovala', 25) : 0;
    },
    start(c) {
      const n = night(), a = pickNear(['kelebek', 'cekirge', 'parilti'], 600, q => q.kind === 'parilti' || !n);
      if (!a) return null; a.chase = true; F.act = { kind: 'kovala', a };
      return { a, t: 0, et: 0, hx: c.x, hy: c.y };
    },
    update(s, dt) {
      const a = s.a, c = BT.creature; s.t += dt;
      if (!a || a.dead) return true;
      if (a.fr) { feel('joy', 0.8); return true; }
      c.mode = 'fly'; s.et -= dt;
      if (s.et < 0) { s.et = 0.6; ev('fauna:kov:' + a.id, { ['fauna:' + a.kind]: 0.4 }, a); }
      if (a.kind === 'kelebek') {
        if (a.dance > 0) c.flyTo(s.hx + Math.sin(s.t * 2) * 8, s.hy, dt, 0.3);
        else if (c.flyTo(a.x, a.y + 4, dt, 0.5) || a.d < 24) {
          a.dance = 2.4; s.hx = c.x; s.hy = c.y;
          ev('fauna:kov:' + a.id, { 'fauna:kelebek': 0.7 }, a); feel('joy', 0.6);
        }
      } else if (a.kind === 'cekirge') {
        c.flyTo(a.x, gh(a.x) - 26 - Math.abs(Math.sin(s.t * 5)) * 26, dt, 0.55);
      } else {
        c.flyTo(a.x - (a.dir || 1) * 20, gh(a.x) - 26, dt, 0.22);
      }
      return s.t > 13;
    },
    end(s) { if (s?.a) { s.a.chase = false; s.a.dance = 0; } F.act = null; F.cool.kovala = W().t; }
  },
  { // keep a fish company: skim the lake while it swims alongside and leaps over
    id: 'fauna.esl', prior: 0.2, tags: ['oyun', 'keşif'], maxTime: 16,
    score(c) { if (c.mode === 'sleep') return 0; return pickNear(['balik'], 900, q => q.st !== 'jump') ? 0.45 * cool('esl', 30) : 0; },
    start(c) {
      const a = pickNear(['balik'], 900); if (!a || !a.lake) return null;
      a.esc = true; F.act = { kind: 'esl', a }; return { a, t: 0, jt: 2.5, dir: c.x < a.lake.x ? 1 : -1, et: 0 };
    },
    update(s, dt) {
      const a = s.a, c = BT.creature; s.t += dt;
      if (!a || a.dead || a.fr || !a.lake) return true;
      const lk = a.lake, surf = wat(clamp(c.x, lk.x - lk.w * 0.8, lk.x + lk.w * 0.8)) ?? lk.y;
      const xl = lk.x - lk.w * 0.8, xr = lk.x + lk.w * 0.8;
      if (c.x > xr - 10) s.dir = -1; if (c.x < xl + 10) s.dir = 1;
      c.mode = 'fly';
      const far = Math.abs(c.x - a.x) > 120 || Math.abs(c.y - surf) > 90;
      c.flyTo(clamp(c.x + s.dir * 40, xl, xr), surf - 26 + Math.sin(s.t * 3) * 6, dt, far ? 1 : 0.35);
      s.jt -= dt;
      if (s.jt < 0 && a.st === 'swim' && Math.abs(a.dx) < 80 && !far) { s.jt = 2.2 + R() * 1.5; jump(a, wat(a.x) ?? surf, s.dir); }
      s.et -= dt; if (s.et < 0) { s.et = 0.6; ev('fauna:esl:' + a.id, { 'fauna:balik': 0.4 }, a); }
      return s.t > 14;
    },
    end(s) { if (s?.a) s.a.esc = false; F.act = null; F.cool.esl = W().t; }
  },
  { // night: hover among the fireflies; they gather round and flash in time with it
    id: 'fauna.isik', prior: 0.2, tags: ['sosyal', 'dinlenme'], maxTime: 18,
    score(c) {
      if (!night() || c.mode === 'sleep') return 0;
      let n = 0; for (const a of F.animals) if (a.kind === 'atesbocegi' && Math.abs(a.x - c.x) < 700) n++;
      return n >= 2 ? 0.5 * cool('isik', 35) : 0;
    },
    start(c) {
      let sx = 0, sy = 0, n = 0;
      for (const a of F.animals) if (a.kind === 'atesbocegi' && Math.abs(a.x - c.x) < 700) { sx += a.x; sy += a.y; n++; }
      if (!n) return null;
      F.act = { kind: 'isik' }; const x = sx / n;
      return { x, y: Math.min(sy / n, gh(x) - 70), t: 0, et: 0 };
    },
    update(s, dt) {
      const c = BT.creature; s.t += dt; c.mode = 'fly';
      c.flyTo(s.x + Math.sin(s.t * 0.6) * 40, s.y + Math.sin(s.t * 1.1) * 15, dt, s.t < 4 ? 1 : 0.25);
      s.et -= dt; if (s.et < 0) { s.et = 0.5; ev('fauna:isik', { 'fauna:atesbocegi': 0.5 }, F.ff); }
      return s.t > 16;
    },
    end() { F.act = null; F.cool.isik = W().t; F.cnt.dans++; }
  }
];
for (const a of ACTS) { try { BT.addActivity?.(a); } catch (e) { console.error('[fauna activity]', e); } }

// ---------------------------------------------------------------- module
BT.register?.({
  name: 'fauna', order: 55, layers: ['plants', 'kin'],
  init(data, opts) {
    F.animals = []; F.friends = []; F.flock = null; F.cells.clear(); F.taken.clear(); F.rip = []; F.act = null;
    if (data && typeof data === 'object') {
      if (data.n && typeof data.n === 'object') for (const k in F.cnt) F.cnt[k] = +data.n[k] || 0;
      if (Array.isArray(data.f)) for (const d of data.f.slice(0, MAXF)) if (d && KIND[d.k] && d.i != null) restoreFriend(d);
    } else if (opts?.seeded) {
      restoreFriend({ k: 'kelebek', i: 'tohum_0', h: 330, l: 0.5 });
    }
  },
  update(dt) {
    const t0 = performance.now();
    const c = BT.creature; if (!c || !Number.isFinite(c.x) || !Number.isFinite(c.y)) return;
    E.c = c; E.T = W().t; E.night = night(); E.sleep = c.mode === 'sleep';
    E.cs = Math.hypot(c.vx || 0, c.vy || 0); E.ch = cHue();
    try { E.wind = clamp(+BT.sky?.wind?.() || 0, -1, 1); } catch (_) { E.wind = 0; }
    F.geziT -= dt;
    if (F.geziT < 0) { F.geziT = 0.25; let p = null; try { p = BT.play?.current?.(); } catch (_) {} F.gezi = p?.phase === 'gezi'; }
    E.gezi = F.gezi;
    E.thr = E.sleep ? 0 : clamp((E.cs - 70) / 180, 0, 1) + (E.gezi ? 0.7 : 0) + (c.mode === 'physics' ? 0.25 : 0);
    for (const k of KINDS) E.bold[k] = bold(k);
    F.refT -= dt; if (F.refT < 0) { F.refT = 0.4; refresh(); }
    const fl = F.flock;
    if (fl) {
      fl.tt -= dt; fl.sc = Math.max(0, fl.sc - dt); fl._warm = (fl._warm || 0) * Math.exp(-dt * 3);
      const m = fl.members; let sx = 0, sy = 0, vx = 0, vy = 0;
      for (const b of m) { sx += b.x; sy += b.y; vx += b.vx; vy += b.vy; }
      if (m.length) { fl.cx = sx / m.length; fl.cy = sy / m.length; fl.vx = vx / m.length; fl.vy = vy / m.length; }
      if (fl.tt < 0) { fl.tt = 5 + R() * 6; fl.tx = fl.hx + (R() - 0.5) * 1100; fl.ty = gh(fl.tx) - 190 - R() * 220; }
      fl.roost = E.night && !fl.with;
    }
    F.sync = F.acc; F.acc = { s: 0, c: 0, n: 0 };
    F.ff._warm = (F.ff._warm || 0) * Math.exp(-dt * 3);
    const act = F.act, oneFriend = !act || !act.made;
    for (const a of F.animals) {
      if (a.dead) continue;
      a.dx = a.x - c.x; a.dy = a.y - c.y; a.d = Math.hypot(a.dx, a.dy);
      const calm = a.esc || a.dance > 0 || (a.fl && a.fl.with) || (a.kind === 'atesbocegi' && act?.kind === 'isik');
      a.fear = !calm && E.thr > 0.25 && a.d < FEAR[a.kind] * (0.45 + E.thr) * (1.25 - 0.5 * E.bold[a.kind]);
      a.evT -= dt; a._warm = (a._warm || 0) * Math.exp(-dt * 3); a.a = Math.min(1, a.a + dt * 1.2);
      KIND[a.kind].upd(a, dt, E);
      if (!Number.isFinite(a.x) || !Number.isFinite(a.y)) { a.dead = true; continue; }
      // time spent together turns into friendship (faster when the player loves this one)
      const inAct = act && (act.a === a || (act.fl && a.fl === act.fl) || (act.kind === 'isik' && a.kind === 'atesbocegi' && a.d < 160));
      if (!E.sleep && a.d < (inAct ? 110 : 70)) a.bond += dt * (inAct ? 1 : 0.15) * (1 + Math.min(2, a.love || 0));
      if (a.bond > BOND && oneFriend && F.friends.length < MAXF && W().t - F.lastF > 30) {
        a.toFriend = true; F.lastF = W().t; if (act) act.made = true;
      }
    }
    for (const a of F.friends) friendUpd(a, dt, E);
    if (F.animals.some(a => a.dead || a.toFriend)) sweep();
    for (const r of F.rip) r.t += dt;
    while (F.rip.length && F.rip[0].t > 1.3) F.rip.shift();
    // fireflies that flash together are a moment worth loving
    F.ffT -= dt;
    const sy = F.sync;
    if (sy.n >= 3 && F.ffT <= 0 && Math.hypot(sy.s, sy.c) / sy.n > 0.8 && Math.sin(Math.atan2(sy.s, sy.c)) > 0.9) {
      const near = F.animals.some(a => a.kind === 'atesbocegi' && a.d < 400);
      if (near) { F.ffT = 3; ev('fauna:ff', { 'fauna:atesbocegi': 0.5 }, F.ff); }
    }
    F.msU += (performance.now() - t0 - F.msU) * 0.05;
  },
  draw(ctx, layer) {
    if (!E.c) return;
    const t0 = performance.now(), v = BT.view;
    const L = v.left() - 30, Rr = v.right() + 30, Tp = v.top() - 40, Bt = v.bottom() + 40;
    ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    grabTransform(ctx);
    if (layer === 'plants') {
      for (const r of F.rip) {
        if (r.x < L || r.x > Rr) continue;
        const k = r.t / 1.3, rx = 3 + k * 26 * (0.5 + r.s);
        ctx.beginPath(); ctx.ellipse(r.x, r.y, rx, rx * 0.22, 0, 0, TAU);
        ctx.lineWidth = 1; ctx.strokeStyle = `hsla(${hh(r.h)},70%,72%,${((1 - k) * 0.55 * Math.min(1, r.s + 0.3)).toFixed(3)})`; ctx.stroke();
      }
      for (const a of F.animals) if (a.x > L && a.x < Rr && a.y > Tp && a.y < Bt) paint(ctx, a);
    } else if (layer === 'kin') {
      for (const a of F.friends) if (a.x > L && a.x < Rr && a.y > Tp && a.y < Bt) paint(ctx, a);
    }
    F.msD += (performance.now() - t0 - F.msD) * 0.05;
  },
  save() {
    return {
      f: F.friends.map(a => ({ k: a.kind, i: a.id, h: hh(a.hue), l: Math.round((a.love || 0) * 100) / 100 })),
      n: { ...F.cnt }
    };
  }
});

// ---------------------------------------------------------------- public API
const info = a => ({ id: a.id, kind: a.kind, x: a.x, y: a.y, st: a.st, friend: !!a.fr, hue: hh(a.hue) });
BT.fauna = {
  kinds: KINDS.slice(),
  near(x, r = 200) { const out = []; for (const a of F.animals) if (Math.abs(a.x - x) <= r) out.push(info(a)); for (const a of F.friends) if (Math.abs(a.x - x) <= r) out.push(info(a)); return out; },
  friends() { return F.friends.map(info); },
  list() { return F.animals.map(info); },
  count,
  counts() { return { ...F.cnt }; },
  flock() { const f = F.flock; return f ? { x: f.cx, y: f.cy, n: f.members.length, roost: f.roost, scatter: f.sc > 0 } : null; },
  debug: {
    befriend(kind) {
      const a = pickNear(kind ? [kind] : KINDS, 1e9); if (!a || F.friends.length >= MAXF) return false;
      a.toFriend = true; F.lastF = W().t; sweep(); return true;
    },
    ms: () => ({ update: F.msU, draw: F.msD }),
    state: () => F
  }
};
})();
