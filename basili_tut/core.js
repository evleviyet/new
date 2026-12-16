/* Basılı Tut — çekirdek (core.js)
   Sahibi: baş geliştirici. Diğer ajanlar bu dosyayı DEĞİŞTİRMEZ; ihtiyaçlarını raporlarında yazar.
   Sözleşme: CONTRACT.md */
(function () {
'use strict';
const BT = window.BT = window.BT || {};
BT.VERSION = 1;

// ---------------------------------------------------------------- util
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = k => k * k * (3 - 2 * k);
const U = g => (g + 1) / 2;
function gauss() { let a = 0, b = 0; while (!a) a = Math.random(); while (!b) b = Math.random(); return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * b); }
function mulberry32(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hash1(n) { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function noise1(x, seed = 0) { const i = Math.floor(x), f = x - i, a = hash1(i + seed * 1013), b = hash1(i + 1 + seed * 1013); return a + (b - a) * f * f * (3 - 2 * f); }
function fbm1(x, oct = 4, seed = 0) { let s = 0, amp = 0.5, fr = 1, n = 0; for (let i = 0; i < oct; i++) { s += amp * noise1(x * fr, seed + i); n += amp; amp *= 0.5; fr *= 2; } return s / n; }
const hsla = (h, s, l, a) => `hsla(${((h % 360) + 360) % 360},${s}%,${l}%,${a})`;
const softPick = (items, weightOf) => {
  const ws = items.map(weightOf), sum = ws.reduce((a, b) => a + Math.max(0, b), 0);
  if (!items.length || sum <= 0) return null;
  let r = Math.random() * sum;
  for (let i = 0; i < items.length; i++) { r -= Math.max(0, ws[i]); if (r <= 0) return items[i]; }
  return items[items.length - 1];
};
BT.util = { clamp, lerp, ease, U, gauss, mulberry32, hash1, noise1, fbm1, hsla, softPick };

// ---------------------------------------------------------------- event bus
const listeners = {};
BT.bus = {
  on(name, fn) { (listeners[name] = listeners[name] || []).push(fn); return () => BT.bus.off(name, fn); },
  off(name, fn) { listeners[name] = (listeners[name] || []).filter(f => f !== fn); },
  emit(name, data) { for (const fn of (listeners[name] || []).slice()) { try { fn(data); } catch (e) { console.error('[bus ' + name + ']', e); } } }
};

// ---------------------------------------------------------------- modules
BT.modules = [];
BT.register = mod => { if (!mod || !mod.name) throw new Error('module needs a name'); mod._err = 0; BT.modules.push(mod); };
function guard(mod, what, fn) {
  if (mod._off) return;
  try { fn(); } catch (e) {
    mod._err++; console.error('[' + mod.name + '.' + what + ']', e);
    if (mod._err > 30) { mod._off = true; console.warn('[core] module disabled after repeated errors:', mod.name); }
  }
}

// ---------------------------------------------------------------- world, view
const world = BT.world = { t: 0, age: 0, dt: 0, fresh: false, seed: 1 };
const view = BT.view = {
  W: 0, H: 0, dpr: 1, zoom: 1, cam: { x: 0, y: -400 },
  // base = the normal zoom for this screen; uz = the player's own zoom (1 = close, uzMin = the whole world)
  base: 1, uz: 1, uzT: 1, uzMin: 0.2, pan: 0,
  map() { return clamp((1 - view.uz) / Math.max(0.05, 1 - view.uzMin), 0, 1); },
  toScreen(x, y) { return [(x - view.cam.x) * view.zoom + view.W / 2, (y - view.cam.y) * view.zoom + view.H / 2]; },
  toWorld(sx, sy) { return [(sx - view.W / 2) / view.zoom + view.cam.x, (sy - view.H / 2) / view.zoom + view.cam.y]; },
  left() { return view.cam.x - view.W / 2 / view.zoom; },
  right() { return view.cam.x + view.W / 2 / view.zoom; },
  top() { return view.cam.y - view.H / 2 / view.zoom; },
  bottom() { return view.cam.y + view.H / 2 / view.zoom; },
  visible(x0, x1, pad = 100) { return x1 >= view.left() - pad && x0 <= view.right() + pad; },
  worldTransform(ctx) { const z = view.zoom * view.dpr; ctx.setTransform(z, 0, 0, z, view.dpr * (view.W / 2 - view.cam.x * view.zoom), view.dpr * (view.H / 2 - view.cam.y * view.zoom)); },
  screenTransform(ctx) { ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0); },
  // f = 0 stuck to the screen, 1 = moves with the world
  parallax(ctx, f) { const z = view.zoom * view.dpr; ctx.setTransform(z, 0, 0, z, view.dpr * (view.W / 2 - view.cam.x * view.zoom * f), view.dpr * (view.H / 2 - view.cam.y * view.zoom * f)); }
};
BT.LAYERS = ['sky', 'far', 'back', 'structures', 'plants', 'toys', 'kin', 'creature', 'front', 'fx', 'ui'];
const SCREEN_LAYERS = { sky: true, ui: true };

// ---------------------------------------------------------------- learning
const learn = BT.learn = {
  g: {}, ex: {}, eps: {}, explorable: {}, baseline: 0.15, lessons: 0,
  held: false, heldGlow: 0, heldInTry: 0, tryAge: 0, tryLen: 1.5, events: [],
  gene(n, d = 0) { if (!(n in learn.g)) { learn.g[n] = clamp(d, -1, 1); learn.ex[n] = learn.g[n]; } return learn.g[n]; },
  set(n, v) { learn.gene(n); learn.g[n] = clamp(v, -1, 1); },
  bump(n, v) { learn.set(n, learn.gene(n) + v); },
  // expressed value = gene + current exploration try, smoothed. Use this for anything visible.
  expr(n, d = 0) { learn.gene(n, d); return learn.ex[n]; },
  on(n, th = 0.3, d = 0) { return clamp((U(learn.expr(n, d)) - th) / (1 - th), 0, 1); },
  explore(n, d = 0, weight = 1) { learn.gene(n, d); learn.explorable[n] = weight; },
  newTry() {
    learn.eps = {};
    const names = Object.keys(learn.explorable);
    for (let k = 0; k < 3 && names.length; k++) {
      const n = softPick(names, m => learn.explorable[m]);
      learn.eps[n] = gauss() * 0.42 + (learn.g[n] < -0.3 ? 0.2 : 0);
    }
    learn.tryAge = 0; learn.heldInTry = 0; learn.tryLen = 1.2 + Math.random();
  },
  endTry() {
    const r = clamp(learn.heldInTry / learn.tryLen, 0, 1.5), adv = r - learn.baseline;
    if (Math.abs(adv) > 0.01) { const k = adv > 0 ? 0.6 : 0.18; for (const n in learn.eps) learn.bump(n, k * adv * learn.eps[n]); }
    learn.baseline += (r - learn.baseline) * 0.12;
    if (r > 0.15) learn.addLesson();
    learn.newTry();
  },
  addLesson() { learn.lessons++; drawLessons(); },
  // Something happened that the player may approve of. Holding during it or up to 2 s after rewards `genes`
  // (name -> weight) and adds love to `target` (any object; gets .love and ._warm). Same key within 0.6 s extends it.
  event(key, genes, target) {
    let ev = null;
    for (const e of learn.events) if (e.key === key && world.t - e.end < 0.6) { ev = e; break; }
    if (!ev) { ev = { key, genes: genes || {}, target: target || null, end: world.t, got: false, touch() { this.end = world.t; } }; learn.events.push(ev); }
    ev.end = world.t;
    return ev;
  },
  credit(info) { return info && info.key ? learn.event(info.key, info.genes, info.target) : null; },
  update(dt) {
    learn.heldGlow += ((learn.held ? 1 : 0) - learn.heldGlow) * Math.min(1, dt * 8);
    if (learn.held) { learn.heldInTry += dt; for (const n in learn.eps) learn.eps[n] = clamp(learn.eps[n] * (1 + 0.35 * dt), -1.2, 1.2); }
    else { learn.tryAge += dt; if (learn.tryAge > learn.tryLen) learn.endTry(); }
    const k = Math.min(1, dt * 2.2);
    for (const n in learn.g) { const tgt = clamp(learn.g[n] + (learn.eps[n] || 0), -1, 1); learn.ex[n] += (tgt - learn.ex[n]) * k; }
    const keep = [];
    for (const ev of learn.events) {
      if (world.t <= ev.end + 2) {
        if (learn.held) {
          for (const n in ev.genes) learn.bump(n, ev.genes[n] * 0.3 * dt);
          if (ev.target) { ev.target.love = (ev.target.love || 0) + dt; ev.target._warm = 1; }
          if (!ev.got) { ev.got = true; learn.addLesson(); BT.bus.emit('reward', { key: ev.key, x: creature.x, y: creature.y }); }
        }
        keep.push(ev);
      } else if (!ev.got) for (const n in ev.genes) learn.bump(n, -ev.genes[n] * 0.12);
    }
    learn.events = keep;
  },
  // true while the player is holding and this target is being credited
  warm(target) { return !!(target && target._warm > 0.05 && learn.heldGlow > 0.05); },
  dump() { return { g: learn.g, baseline: learn.baseline, lessons: learn.lessons }; },
  load(d) { if (!d) return; Object.assign(learn.g, d.g || {}); for (const n in learn.g) learn.ex[n] = learn.g[n]; learn.baseline = d.baseline ?? 0.15; learn.lessons = d.lessons || 0; }
};
let lessonsEl = null;
function drawLessons() { if (lessonsEl) lessonsEl.innerHTML = '<i></i>'.repeat(Math.min(learn.lessons, 24)); }

// ---------------------------------------------------------------- physics
const physics = BT.physics = {
  gravity: 1500, maxSpeed: 1400, colliders: [], forces: [],
  addCollider(fn, name) { physics.colliders.push({ fn, name: name || 'collider' }); },
  addForce(fn, name) { physics.forces.push({ fn, name: name || 'force' }); },
  step(body, dt) {
    const sp = Math.hypot(body.vx, body.vy), r = body.r || 10;
    const steps = clamp(Math.ceil(sp * dt / (r * 0.4)), 2, 10), h = dt / steps;
    for (let i = 0; i < steps; i++) {
      if (!body.noGravity) body.vy += physics.gravity * h;
      for (const f of physics.forces) { try { f.fn(body, h); } catch (e) { console.error('[force ' + f.name + ']', e); } }
      for (const c of physics.colliders) { try { c.fn(body, h); } catch (e) { console.error('[collider ' + c.name + ']', e); } }
      const s = Math.hypot(body.vx, body.vy);
      if (s > physics.maxSpeed) { body.vx *= physics.maxSpeed / s; body.vy *= physics.maxSpeed / s; }
      body.x += body.vx * h; body.y += body.vy * h;
      if (body.y < -6000) { body.y = -6000; body.vy = Math.abs(body.vy) * 0.3; }
    }
  },
  // Resolve a ball against a capsule segment. surf(qx,qy) -> [vx,vy] surface velocity (moving parts). Returns hit or null.
  seg(body, ax, ay, bx, by, e = 0.2, fr = 0.02, surf = null, thick = 2) {
    const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy || 1;
    const s = clamp(((body.x - ax) * dx + (body.y - ay) * dy) / L2, 0, 1), qx = ax + s * dx, qy = ay + s * dy;
    let nx = body.x - qx, ny = body.y - qy; const d = Math.hypot(nx, ny), lim = body.r + thick;
    if (d >= lim) return null;
    if (d < 1e-6) { const l = Math.sqrt(L2); nx = -dy / l; ny = dx / l; if (ny > 0) { nx = -nx; ny = -ny; } } else { nx /= d; ny /= d; }
    body.x = qx + nx * lim; body.y = qy + ny * lim;
    return physics._bounce(body, nx, ny, e, fr, surf ? surf(qx, qy) : null, qx, qy, s);
  },
  circle(body, cx0, cy0, rad, e = 0.3, fr = 0.02, surf = null) {
    let nx = body.x - cx0, ny = body.y - cy0; const d = Math.hypot(nx, ny), lim = rad + body.r;
    if (d >= lim || d < 1e-6) return null;
    nx /= d; ny /= d; body.x = cx0 + nx * lim; body.y = cy0 + ny * lim;
    return physics._bounce(body, nx, ny, e, fr, surf ? surf(nx, ny) : null, cx0 + nx * rad, cy0 + ny * rad, 0);
  },
  _bounce(body, nx, ny, e, fr, sv, qx, qy, s) {
    const svx = sv ? sv[0] : 0, svy = sv ? sv[1] : 0;
    let rvx = body.vx - svx, rvy = body.vy - svy; const vn = rvx * nx + rvy * ny;
    if (vn < 0) { rvx -= (1 + e) * vn * nx; rvy -= (1 + e) * vn * ny; const tx = -ny, ty = nx, vt = rvx * tx + rvy * ty; rvx -= vt * fr * tx; rvy -= vt * fr * ty; }
    body.vx = rvx + svx; body.vy = rvy + svy;
    if (ny < -0.5) body.grounded = world.t;
    return { nx, ny, vn, qx, qy, s };
  }
};

// ---------------------------------------------------------------- creature body (look & mood drawn by creature.js)
const creature = BT.creature = {
  x: 0, y: -300, vx: 0, vy: 0, r: 16, heading: -0.6, mode: 'fly', grounded: -9,
  mood: { joy: 0.5, curiosity: 0.6, tired: 0 }, activity: null, isMain: true,
  // colliders call body.touched?.(info) on contact; for the main creature that is a chance to be approved of
  touched(info) { learn.credit(info); BT.bus.emit('touch', info); },
  speed() { return 18 + 150 * U(learn.expr('hiz', 0.1)); },
  flyTo(x, y, dt, mul = 1) {
    const want = Math.atan2(y - creature.y, x - creature.x);
    let d = want - creature.heading; d = Math.atan2(Math.sin(d), Math.cos(d));
    creature.heading += d * Math.min(1, 6 * dt);
    const sp = Math.max(creature.speed(), 150) * 1.4 * mul, dist = Math.hypot(x - creature.x, y - creature.y);
    const step = Math.min(dist, sp * dt * (Math.abs(d) < 1.2 ? 1 : 0.4));
    creature.x += Math.cos(creature.heading) * step; creature.y += Math.sin(creature.heading) * step;
    creature.vx = Math.cos(creature.heading) * sp; creature.vy = Math.sin(creature.heading) * sp;
    return dist < 12;
  },
  wander(dt) {
    const turn = learn.expr('donus', 0.45) * 2.4, wobF = 0.4 + 6.5 * U(learn.expr('titresimF', -0.2)), wobA = 1.3 * U(learn.expr('titresimA', 0.3));
    creature.heading += (turn + Math.sin(world.t * wobF * Math.PI * 2) * wobA * 1.5) * dt;
    const ground = BT.terrain.heightAt(creature.x), hiY = ground - 700, loY = ground - creature.r * 3;
    const home = creature.home ?? creature.x;
    if (creature.y > loY || creature.y < hiY || Math.abs(creature.x - home) > 450) {
      let d = Math.atan2((ground - 300) - creature.y, home - creature.x) - creature.heading; d = Math.atan2(Math.sin(d), Math.cos(d));
      creature.heading += d * Math.min(1, 3 * dt);
    }
    const sp = creature.speed();
    creature.x += Math.cos(creature.heading) * sp * dt; creature.y = Math.min(ground - creature.r, creature.y + Math.sin(creature.heading) * sp * dt);
    creature.vx = Math.cos(creature.heading) * sp; creature.vy = Math.sin(creature.heading) * sp;
  },
  launch(vx, vy) { creature.mode = 'physics'; creature.vx = vx; creature.vy = vy; }
};

// ---------------------------------------------------------------- land: the world is split into districts so things don't pile up
// köy = nest and buildings, bahce = garden, park = toys, oyun = the games it invites the player to.
// Positions are fixed to an origin saved with the world, so districts don't wander when `home` drifts.
const land = BT.land = {
  origin: null, W: 900,
  slots: { koy: 0, bahce: -1, park: 1, oyun: 2 },
  providers: {},
  center(kind) { const o = Number.isFinite(land.origin) ? land.origin : (Number.isFinite(creature.home) ? creature.home : creature.x); return o + (land.slots[kind] ?? 0) * land.W; },
  half(kind) { return kind === 'oyun' ? land.W * 0.5 : land.W * 0.42; },
  inside(kind, x) { return Math.abs(x - land.center(kind)) <= land.half(kind); },
  which(x) { let best = 'koy', d = Infinity; for (const k in land.slots) { const e = Math.abs(x - land.center(k)); if (e < d) { d = e; best = k; } } return best; },
  // a module tells the land what it occupies: fn() -> [[x0, x1], ...]
  provide(name, fn) { land.providers[name] = fn; },
  // how much [a, b] overlaps things owned by other modules (0 = free)
  busy(a, b, except) {
    let o = 0;
    for (const n in land.providers) {
      if (n === except) continue;
      let spans = []; try { spans = land.providers[n]() || []; } catch (_) {}
      for (const sp of spans) o += Math.max(0, Math.min(b, sp[1]) - Math.max(a, sp[0]));
    }
    return o;
  }
};

// ---------------------------------------------------------------- activities (the creature's possible doings)
BT.activities = [];
BT.addActivity = a => { if (!a || !a.id) throw new Error('activity needs an id'); BT.activities.push(a); learn.gene('act:' + a.id, a.prior ?? 0); };
// Runs one activity. Used by the fallback mind and available to mind.js.
BT.runActivity = (a) => {
  let session = null;
  try { session = a.start(creature); } catch (e) { console.error('[activity ' + a.id + '.start]', e); }
  if (!session) return false;
  creature.activity = { a, session, t: 0, ev: null };
  BT.bus.emit('activity', { id: a.id, phase: 'start' });
  return true;
};
BT.stopActivity = () => {
  const cur = creature.activity; if (!cur) return;
  try { cur.a.end?.(cur.session); } catch (e) { console.error('[activity ' + cur.a.id + '.end]', e); }
  creature.activity = null; BT.bus.emit('activity', { id: cur.a.id, phase: 'end' });
  if (creature.mode !== 'sleep') creature.mode = 'fly';
};
function stepActivity(dt) {
  const cur = creature.activity; if (!cur) return;
  cur.t += dt;
  cur.ev = learn.event('act:' + cur.a.id, { ['act:' + cur.a.id]: 0.35 });
  let done = false;
  try { done = cur.a.update(cur.session, dt); } catch (e) { console.error('[activity ' + cur.a.id + '.update]', e); done = true; }
  if (done || cur.t > (cur.a.maxTime || 30)) BT.stopActivity();
}
// Fallback mind: wander a little, then pick an available activity by score × learned liking.
const fallbackMind = { idle: 1.5, update(dt) {
  if (creature.activity) return;
  fallbackMind.idle -= dt;
  if (fallbackMind.idle > 0) return;
  fallbackMind.idle = 1 + Math.random() * 2;
  const opts = BT.activities.map(a => { let s = 0; try { s = a.score(creature) || 0; } catch (e) { console.error(e); } return { a, s }; }).filter(o => o.s > 0);
  const pick = softPick(opts, o => o.s * Math.exp(learn.gene('act:' + o.a.id) / 0.35));
  if (pick) BT.runActivity(pick.a);
} };

// ---------------------------------------------------------------- saving
const SAVE_KEY = 'basili_tut_evren', FRESH_KEY = 'basili_tut_evren_bos';
const OLD_KEYS = { parca: 'basili_tut_parca', dunya: 'basili_tut_dunya', ilk: 'basili_tut' };
BT.save = {
  data: null, old: {},
  collect() {
    const o = { v: 1, seed: world.seed, age: world.age, learn: learn.dump(), pos: { x: creature.x, y: creature.y }, origin: land.origin };
    for (const m of BT.modules) if (m.save && !m._off) { try { o[m.name] = m.save(); } catch (e) { console.error('[' + m.name + '.save]', e); } }
    return o;
  },
  write() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(BT.save.collect())); } catch (_) {} }
};
const OLD_GENES = ['hiz','donus','titresimF','titresimA','nabiz','renk','renkKayma','iz','kol','kolBoy','donme','kivrim','kuyruk','kivilcim','yildiz','goz','ses','yanip'];
function migrateLook(old) {
  // Earlier versions: the first 18 genes of the parts version, or a subset of older ones. Look and abilities carry over.
  if (!old || !Array.isArray(old.theta)) return false;
  OLD_GENES.forEach((n, i) => { if (typeof old.theta[i] === 'number') learn.set(n, old.theta[i]); });
  learn.lessons = old.lessons || 0;
  return true;
}
const readJSON = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (_) { return null; } };

BT.reset = () => {
  try { localStorage.removeItem(SAVE_KEY); localStorage.setItem(FRESH_KEY, '1'); } catch (_) {}
  try { window.claude?.hot?.snapshot?.(() => null); } catch (_) {}
  location.reload();
};

// ---------------------------------------------------------------- input
// The finger. Normally a hold is approval (learning). A module may take the finger for a while
// (BT.input.owner = 'play'): then presses steer that module's object and teach nothing.
const input = BT.input = { sx: 0, sy: 0, down: false, owner: null, by: null, moved: 0,
  world() { return view.toWorld(input.sx, input.sy); } };
function setupInput(btn, hintEl) {
  // Two fingers pinch the camera out to see the whole world (it never teaches). While zoomed out,
  // a tap brings the camera back to the creature. The mouse wheel does the same on a computer.
  const pts = new Map(); let pinch = null, swallow = false, drag = null, pend = 0;
  // a hold starts a moment after the finger lands, so a second finger (a pinch) never teaches
  const startHold = () => { pend = 0; if (input.down && !input.by && !learn.held && pts.size < 2) { learn.held = true; BT.bus.emit('held'); BT.bus.emit('gesture'); } };
  const spread = () => { const v = [...pts.values()]; return v.length < 2 ? 0 : Math.hypot(v[0][0] - v[1][0], v[0][1] - v[1][1]); };
  const track = e => {
    if (e.clientX == null) return;
    if (pts.has(e.pointerId)) pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pinch && pts.size >= 2) { const d = spread(); if (d > 10) view.uzT = clamp(pinch.u0 * d / pinch.d0, view.uzMin, 1); return; }
    if (drag && pts.size === 1) { const dx = e.clientX - drag.sx; drag.moved = Math.max(drag.moved, Math.abs(dx), Math.abs(e.clientY - drag.sy)); view.pan = drag.p0 - dx / view.zoom; return; }
    if (e.isPrimary === false) return;
    input.moved += Math.hypot(e.clientX - input.sx, e.clientY - input.sy); input.sx = e.clientX; input.sy = e.clientY;
  };
  const cancelHold = () => {   // a hold that turned into a pinch: no reward, no punishment
    if (learn.held) { learn.held = false; learn.heldInTry = 0; learn.newTry(); BT.bus.emit('released'); }
  };
  const press = e => {
    if (e.target === btn) return;
    e.preventDefault();
    if (e.pointerId != null) pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size >= 2) {
      if (!input.owner && !BT.away) { clearTimeout(pend); pend = 0; cancelHold(); input.down = false; drag = null; pinch = { d0: Math.max(20, spread()), u0: view.uzT }; swallow = true; }
      return;
    }
    if (swallow) return;
    track(e); input.moved = 0;
    // zoomed out: one finger slides the map; a plain tap goes back to the creature
    if (!input.owner && !BT.away && view.uz < 0.85) { drag = { sx: e.clientX, sy: e.clientY, p0: view.pan, moved: 0 }; swallow = true; return; }
    input.down = true; input.by = input.owner;
    if (hintEl && !hintEl.classList.contains('gone')) { hintEl.classList.add('gone'); world.touched = true; }
    if (BT.away) { BT.bus.emit('awaySkip'); input.down = false; swallow = true; return; }
    if (input.by) { BT.bus.emit('pdown', { owner: input.by }); BT.bus.emit('gesture'); return; }
    if (!learn.held) { clearTimeout(pend); pend = setTimeout(startHold, 110); }
  };
  const release = e => {
    if (e && e.pointerId != null) pts.delete(e.pointerId); else pts.clear();
    if (pinch && pts.size < 2) { pinch = null; if (view.uzT > 0.85) view.uzT = 1; else BT.bus.emit('mapOpen'); }
    if (drag && !pts.size) { if (drag.moved < 10) { view.uzT = 1; BT.bus.emit('mapClose'); } drag = null; }
    if (swallow) { if (!pts.size) swallow = false; input.down = false; return; }
    if (pts.size) return;
    if (pend) { clearTimeout(pend); pend = 0; }   // a touch shorter than that teaches nothing
    const by = input.by; input.down = false; input.by = null;
    if (by) { BT.bus.emit('pup', { owner: by }); return; }
    if (!learn.held) return; learn.held = false; learn.endTry(); BT.bus.emit('released'); BT.save.write();
  };
  window.addEventListener('pointerdown', press, { passive: false });
  window.addEventListener('pointermove', track);
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  window.addEventListener('blur', () => release());
  window.addEventListener('contextmenu', e => e.preventDefault());
  window.addEventListener('wheel', e => {
    if (input.owner || BT.away) return;
    e.preventDefault();
    view.uzT = clamp(view.uzT * Math.exp(-e.deltaY * 0.0016), view.uzMin, 1);
    if (view.uzT > 0.93) view.uzT = 1;
  }, { passive: false });
  btn?.addEventListener('click', () => BT.reset());
}
// a module taking the finger while a hold is under way turns that hold into its own
BT.takeInput = owner => { input.owner = owner; if (owner && learn.held) { learn.held = false; learn.endTry(); input.by = owner; if (input.down) BT.bus.emit('pdown', { owner }); } };
BT.releaseInput = owner => { if (input.owner === owner) input.owner = null; if (input.by === owner) input.by = null; };

// ---------------------------------------------------------------- loop
BT.debug = { timeScale: 1, frameMs: 0, errors: () => BT.modules.filter(m => m._err).map(m => [m.name, m._err, !!m._off]) };
let cv, ctx, lastNow = 0;
function resize() {
  view.dpr = Math.min(window.devicePixelRatio || 1, 2);
  view.W = cv.clientWidth; view.H = cv.clientHeight;
  cv.width = Math.round(view.W * view.dpr); cv.height = Math.round(view.H * view.dpr);
  view.base = clamp(Math.min(view.H / 950, view.W / 420), 0.4, 1.3);
  view.zoom = view.base * view.uz;
  BT.bus.emit('resize', view);
}
// the span the map has to show: every district plus a margin, and wherever the creature is
function worldSpan() {
  let a = land.center('bahce') - land.half('bahce') - 350, b = land.center('oyun') + land.half('oyun') + 350;
  a = Math.min(a, creature.x - 300); b = Math.max(b, creature.x + 300);
  // buried ruins lie outside the districts: the map should reach them too
  try { const r = BT.ruins?.span?.(); if (r && Number.isFinite(r[0]) && Number.isFinite(r[1])) { a = Math.min(a, r[0]); b = Math.max(b, r[1]); } } catch (_) {}
  return [a, b];
}
function updateCamera(dt) {
  const [wa, wb] = worldSpan();
  view.uzMin = clamp(view.W / ((wb - wa) * view.base), 0.06, 0.9);
  if (input.owner || BT.away && BT.away.close) view.uzT = 1;          // a game or a greeting needs the close view
  if (BT.away && !BT.away.close) view.uzT = view.uzMin;
  view.uzT = clamp(view.uzT, view.uzMin, 1);
  view.uz += (view.uzT - view.uz) * Math.min(1, dt * 7);
  if (Math.abs(view.uz - view.uzT) < 0.002) view.uz = view.uzT;
  if (view.uz > 0.98) view.pan = 0;
  view.zoom = view.base * view.uz;
  const m = view.map();
  const z = view.zoom, ground = BT.terrain.heightAt(creature.x);
  const groundCam = ground - (view.H / 2 - 90) / z;          // keeps the ground near the bottom
  const highCam = creature.y + 0.15 * view.H / z;             // follows it up when it climbs
  let ty = Math.min(groundCam, highCam), tx = creature.x;
  const ct = BT.camTarget; if (ct && Number.isFinite(ct.x) && Number.isFinite(ct.y)) { tx = ct.x; ty = ct.y; }
  if (m > 0) {
    // zoomed out: drift toward the middle of the world and keep the ground low on the screen
    view.pan = clamp(view.pan, (wa - wb) / 2, (wb - wa) / 2);
    const mx = (wa + wb) / 2 + view.pan;
    let g = 0; for (let i = 0; i <= 8; i++) g += BT.terrain.heightAt(wa + (wb - wa) * i / 8); g /= 9;
    const my = g - (view.H * 0.5 - view.H * 0.3) / z;
    tx += (mx - tx) * m; ty += (my - ty) * m;
  }
  const k = Math.min(1, dt * (m > 0 ? 6 : 2.5));
  view.cam.x += (tx - view.cam.x) * k; view.cam.y += (ty - view.cam.y) * k;
}
function update(dt) {
  world.dt = dt; world.t += dt; world.age += dt;
  learn.update(dt);
  for (const m of BT.modules) if (m.update) guard(m, 'update', () => m.update(dt));
  // the creature's body
  if (creature.mode === 'physics') physics.step(creature, dt);
  if (BT.mind && BT.mind.update) { try { BT.mind.update(dt); } catch (e) { console.error('[mind.update]', e); } } else fallbackMind.update(dt);
  stepActivity(dt);
  if (!creature.activity && creature.mode !== 'sleep') { creature.mode = 'fly'; creature.wander(dt); }
  updateCamera(dt);
}
// Everything the creature is not near sinks a little into the dark, so the eye knows where to look.
// A game can move the light: BT.focus = { x, y, r, a } (world coords, radius in world units, strength 0..1).
BT.focus = null;
let veilA = 0.32, veilX = 0, veilY = 0, veilR = 300;
function drawVeil() {
  const f = BT.focus, k = Math.min(1, world.dt * 3);
  const tx = f ? f.x : creature.x, ty = f ? f.y : creature.y, tr = f ? f.r : 330, ta = (f ? (f.a ?? 0.55) : 0.32) * (1 - view.map());
  veilX += (tx - veilX) * k; veilY += (ty - veilY) * k; veilR += (tr - veilR) * k; veilA += (ta - veilA) * k;
  if (!Number.isFinite(veilX + veilY + veilR)) { veilX = tx; veilY = ty; veilR = tr; }
  const [sx, sy] = view.toScreen(veilX, veilY), r = Math.max(40, veilR * view.zoom);
  if (!Number.isFinite(sx) || !Number.isFinite(sy)) return;
  view.screenTransform(ctx);
  const g = ctx.createRadialGradient(sx, sy, r * 0.55, sx, sy, r * 1.6);
  g.addColorStop(0, 'rgba(7,8,15,0)'); g.addColorStop(1, `rgba(7,8,15,${veilA})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, view.W, view.H);
}
function render() {
  const t0 = performance.now();
  view.screenTransform(ctx);
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  ctx.fillStyle = '#07080f'; ctx.fillRect(0, 0, view.W, view.H);
  let creatureDrawn = false;
  for (const layer of BT.LAYERS) {
    for (const m of BT.modules) {
      if (!m.draw || !m.layers || !m.layers.includes(layer)) continue;
      if (layer === 'creature') creatureDrawn = true;
      ctx.save();
      if (SCREEN_LAYERS[layer]) view.screenTransform(ctx); else view.worldTransform(ctx);
      guard(m, 'draw:' + layer, () => m.draw(ctx, layer));
      ctx.restore();
    }
    if (layer === 'toys') drawVeil();
    if (layer === 'creature' && !creatureDrawn) {   // fallback body
      view.worldTransform(ctx); ctx.fillStyle = '#9ff'; ctx.beginPath(); ctx.arc(creature.x, creature.y, creature.r, 0, Math.PI * 2); ctx.fill();
    }
  }
  // the player's touch: a warm glow from below and a ring around the creature
  const hg = learn.heldGlow;
  if (hg > 0.01) {
    view.screenTransform(ctx); ctx.globalCompositeOperation = 'source-over';
    const gr = ctx.createRadialGradient(view.W / 2, view.H, 0, view.W / 2, view.H, Math.max(view.W, view.H));
    gr.addColorStop(0, `rgba(255,170,70,${0.06 * hg})`); gr.addColorStop(1, 'rgba(255,170,70,0)');
    ctx.fillStyle = gr; ctx.fillRect(0, 0, view.W, view.H);
    const [sx, sy] = view.toScreen(creature.x, creature.y);
    ctx.strokeStyle = `rgba(255,179,71,${0.6 * hg})`; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(sx, sy, creature.r * view.zoom * (1.9 + 0.5 * hg), 0, Math.PI * 2); ctx.stroke();
  }
  // zoomed out, the creature is a speck: a soft pulsing ring says where it is
  const mk = view.map();
  if (mk > 0.15) {
    view.screenTransform(ctx);
    const [sx, sy] = view.toScreen(creature.x, creature.y), p = 0.5 + 0.5 * Math.sin(world.t * 3);
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = `rgba(233,236,245,${0.5 * mk})`; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(sx, sy, 9 + 5 * p, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = `rgba(233,236,245,${0.8 * mk})`; ctx.beginPath(); ctx.arc(sx, sy, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
  }
  BT.debug.frameMs = performance.now() - t0;
}
function frame(now) {
  let dt = Math.min(0.033, (now - lastNow) / 1000 || 0); lastNow = now;
  if (BT.reducedMotion) dt *= 0.5;
  const n = Math.max(1, Math.round(BT.debug.timeScale));
  for (let i = 0; i < n; i++) update(dt);
  // a NaN anywhere in the creature's motion would blank the world forever; put it back in the sky instead
  if (!Number.isFinite(creature.x) || !Number.isFinite(creature.y) || !Number.isFinite(creature.vx) || !Number.isFinite(creature.vy)) {
    const h = BT.home ?? 0; creature.x = Number.isFinite(h) ? h : 0; creature.y = -300; creature.vx = creature.vy = 0;
    if (!Number.isFinite(view.cam.x) || !Number.isFinite(view.cam.y)) { view.cam.x = creature.x; view.cam.y = creature.y; }
  }
  render();
  requestAnimationFrame(frame);
}

BT.boot = function () {
  cv = document.getElementById('field'); ctx = cv.getContext('2d');
  lessonsEl = document.getElementById('lessons');
  const hintEl = document.getElementById('hint'), btn = document.getElementById('again');
  BT.reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  BT.ctx = ctx;
  if (!BT.terrain) {                        // fallback flat ground if terrain.js is missing
    BT.terrain = { heightAt: () => 0 };
    physics.addCollider(b => { if (b.y > -b.r) { b.y = -b.r; if (b.vy > 0) b.vy = -b.vy * 0.3; b.vx *= 0.95; b.grounded = world.t; } }, 'flat-ground');
  }
  let fresh = false; try { fresh = localStorage.getItem(FRESH_KEY) === '1'; localStorage.removeItem(FRESH_KEY); } catch (_) {}
  const hot = window.claude?.hot?.data;
  let saved = hot && hot.v === 1 ? hot : null;
  if (!saved && !fresh) { const v = readJSON(SAVE_KEY); if (v && v.v === 1) saved = v; }
  BT.save.data = saved;
  for (const k in OLD_KEYS) BT.save.old[k] = fresh ? null : readJSON(OLD_KEYS[k]);
  world.fresh = fresh; world.seeded = !saved && !fresh;
  world.seed = (saved && saved.seed) || Math.floor(Math.random() * 1e9);
  if (saved) { learn.load(saved.learn); world.age = saved.age || 0; const pos = saved.pos; if (pos && Number.isFinite(pos.x) && Number.isFinite(pos.y)) { creature.x = pos.x; creature.y = pos.y; } }
  else if (!fresh) migrateLook(BT.save.old.parca || BT.save.old.dunya || BT.save.old.ilk);
  if (fresh) { for (const n of OLD_GENES.slice(0, 12)) learn.set(n, (Math.random() * 2 - 1) * 0.4); learn.lessons = 0; }
  if (saved && world.touched !== false && hintEl) { hintEl.classList.add('gone'); }
  land.moved = !!saved && !Number.isFinite(saved.origin);   // an older world: modules move their things into their district once
  land.origin = saved && Number.isFinite(saved.origin) ? saved.origin : (saved && saved.mind && Number.isFinite(saved.mind.h) ? saved.mind.h : creature.x);
  BT.modules.sort((a, b) => (a.order || 0) - (b.order || 0));
  resize();
  new ResizeObserver(resize).observe(cv);
  for (const m of BT.modules) guard(m, 'init', () => m.init?.(saved ? saved[m.name] ?? null : null, { fresh, seeded: world.seeded, old: BT.save.old }));
  view.cam.x = creature.x; view.cam.y = BT.terrain.heightAt(creature.x) - (view.H / 2 - 90) / view.zoom;
  learn.newTry(); drawLessons();
  setupInput(btn, hintEl);
  setInterval(() => BT.save.write(), 5000);
  try { window.claude?.hot?.snapshot?.(() => BT.save.collect()); } catch (_) {}
  BT.bus.emit('boot', { fresh, seeded: world.seeded });
  requestAnimationFrame(t => { lastNow = t; requestAnimationFrame(frame); });
};
})();
