/* Basılı Tut — dream.js: the creature dreams.
   During the day it remembers where you held (the places you loved). Asleep at night, the screen
   sinks into its dream: those places float up as bubbles of the real world, turned, upside down,
   drifting into each other. Hold while two of them mix, and the next morning it tries to make that
   dream real: two toys joined into one, or, with no toy in the dream, a new constellation. */
(function () {
'use strict';
const BT = window.BT; if (!BT) return;
const { clamp } = BT.util, learn = BT.learn, world = BT.world, view = BT.view;
const TAU = Math.PI * 2, DUR = 26, MAX_FRAGS = 30;
const LAYERS = ['far', 'back', 'structures', 'plants', 'toys', 'kin', 'creature', 'front'];

const S = { frags: [], pending: null, made: [] };   // made: dream-born toy ids
let dream = null, awakeT = 99, sleptT = 0, dreamtThisSleep = false, goTo = null, self = null;
let rr = 0, lastStart = -1e9;   // rr: which bubble re-renders its picture this frame
const C = () => BT.creature;
const hueNow = () => { const h = BT.creatureLook?.hue?.(); return Number.isFinite(h) ? h : 200; };
const night = () => !!BT.sky?.isNight?.();
const fin = Number.isFinite;
const rnd = (a, b) => a + Math.random() * (b - a);

// ---------------------------------------------------------------- adaptive quality (drawing only)
// The dream draws the world again inside its bubbles. If real frames get slow while dreaming,
// show fewer bubbles, repaint their pictures less often and thin the motes. Never touches dream logic.
const QL = [
  { max: 4, every: 1, motes: 40, dpr: 1.5 },
  { max: 3, every: 2, motes: 20, dpr: 1.5 },
  { max: 2, every: 3, motes: 20, dpr: 1 }
];
let ql = 0, qForce = -1, lastFrame = 0, ema = 16.7, slowT = 0, skipN = 0, fc = 0, frameDt = 1 / 60;
function measure() {
  const now = performance.now(), ms = now - lastFrame; lastFrame = now;
  frameDt = clamp(ms / 1000, 0, 0.1);
  if (!(ms > 0) || ms > 250) return;            // first frame or a hidden tab
  if (skipN > 0) { skipN--; return; }            // let a change settle before judging it
  ema += (ms - ema) * 0.08;
  if (ema > 28) { slowT += ms / 1000; if (slowT > 0.8 && ql < QL.length - 1) { ql++; slowT = 0; ema = 22; skipN = 12; } }
  else slowT = Math.max(0, slowT - ms / 2000);
}

// ---------------------------------------------------------------- what it remembers
BT.bus.on('reward', d => {
  if (!d || !fin(d.x) || !fin(d.y) || BT.away) return;
  for (const f of S.frags) if (Math.abs(f.x - d.x) < 130 && world.age - f.a < 90) { f.w += 1; f.a = world.age; return; }
  S.frags.push({ x: Math.round(d.x), y: Math.round(d.y), w: 1, a: world.age });
  if (S.frags.length > MAX_FRAGS) S.frags.splice(0, S.frags.length - MAX_FRAGS);
});

function pickPlaces() {
  const recent = S.frags.filter(f => world.age - f.a < 1200).sort((a, b) => (b.w + (b.a - world.age) / 300) - (a.w + (a.a - world.age) / 300));
  const pool = recent.length ? recent : S.frags.slice().sort((a, b) => b.w - a.w);
  const out = [];
  for (const f of pool) { if (out.every(o => Math.abs(o.x - f.x) > 140)) out.push(f); if (out.length >= 4) break; }
  if (out.length < 2 && BT.land) {   // a first night: it dreams of its own districts
    for (const k of ['park', 'bahce', 'koy', 'oyun']) {
      const x = BT.land.center(k); if (out.every(o => Math.abs(o.x - x) > 300)) out.push({ x, y: (BT.terrain?.heightAt?.(x) ?? 0) - 60, w: 0, a: 0 });
      if (out.length >= 3) break;
    }
  }
  return out;
}

// ---------------------------------------------------------------- a dream
function start() {
  const places = pickPlaces(); if (!places.length) return;
  const hue = hueNow();
  dream = {
    t: 0, hue, hold: 0, loved: false,
    bubbles: places.map((f, i) => ({
      f, born: 1.2 + i * 2.6, ph: rnd(0, TAU), sp: rnd(0.12, 0.22),
      rot: rnd(-0.5, 0.5), spin: rnd(-0.12, 0.12) * (i ? 1 : 0.5),
      flip: i > 0 && Math.random() < 0.55, mirror: Math.random() < 0.4, zk: rnd(0.42, 0.7), hue: hue + rnd(-50, 50)
    })),
    ghost: { x: 0, y: 0, k: 0 }
  };
  lastStart = world.age;
  ql = Math.max(0, ql - 1); ema = 16.7; slowT = 0; skipN = 20; lastFrame = 0;   // each dream tries one level better
  BT.takeInput('dream');
  BT.bus.emit('dream', { phase: 'start', n: places.length });
}
function stop() {
  if (!dream) return;
  const b = dream.bubbles;
  if (dream.loved && b.length) S.pending = { a: { x: b[0].f.x, y: b[0].f.y }, b: b[1] ? { x: b[1].f.x, y: b[1].f.y } : null, hue: dream.hue };
  BT.releaseInput('dream');
  BT.bus.emit('dream', { phase: 'end', loved: dream.loved });
  dream = null;
}
function bubblePos(b, i, t) {
  const W = view.W, H = view.H, R = Math.min(W, H) * 0.25;
  const ax = W * (0.5 + 0.28 * Math.sin(b.ph + t * b.sp)), ay = H * (0.42 + 0.2 * Math.sin(b.ph * 1.7 + t * b.sp * 1.3));
  // the two loved places drift together in the second half and mix
  const mix = i < 2 && dream.bubbles.length > 1 ? clamp((t - DUR * 0.42) / 5, 0, 1) * (1 - clamp((t - DUR + 4) / 3, 0, 1)) : 0;
  const mx = W / 2 + (i === 0 ? -1 : 1) * R * 0.42, my = H * 0.42;
  return [ax + (mx - ax) * mix, ay + (my - ay) * mix, R * (1 + 0.18 * mix), mix];
}
// Each bubble keeps its own picture of its place and repaints it only every few frames,
// so a dream costs about one extra world drawing per frame.
function renderPlace(b, size, zk, maxDpr = 1.5) {
  const f = b.f, dpr = Math.min(view.dpr, maxDpr), px = Math.max(16, Math.ceil(size * dpr));
  if (!b.cv) { b.cv = document.createElement('canvas'); b.cx = b.cv.getContext('2d'); }
  const oc = b.cv, octx = b.cx;
  if (oc.width !== px) { oc.width = px; oc.height = px; }
  const svd = view.dpr; view.dpr = dpr;
  const sv = { W: view.W, H: view.H, zoom: view.zoom, x: view.cam.x, y: view.cam.y };
  view.W = size; view.H = size; view.zoom = view.base * zk; view.cam.x = f.x; view.cam.y = f.y - 30;
  octx.setTransform(1, 0, 0, 1, 0, 0); octx.globalCompositeOperation = 'source-over'; octx.globalAlpha = 1;
  octx.clearRect(0, 0, px, px);
  try {
    for (const layer of LAYERS) for (const m of BT.modules) {
      if (m === self || m._off || !m.draw || !m.layers || !m.layers.includes(layer)) continue;
      octx.save(); view.worldTransform(octx);
      try { m.draw(octx, layer); } catch (_) {}
      octx.restore();
    }
  } finally { view.W = sv.W; view.H = sv.H; view.zoom = sv.zoom; view.cam.x = sv.x; view.cam.y = sv.y; view.dpr = svd; }
  return oc;
}
function drawDream(ctx) {
  const d = dream, t = d.t, W = view.W, H = view.H;
  measure();
  const Q = QL[qForce >= 0 ? qForce : ql];
  const fade = clamp(t / 2.5, 0, 1) * clamp((DUR - t) / 2.5, 0, 1);
  // the room goes dark violet
  ctx.globalCompositeOperation = 'source-over';
  const g = ctx.createRadialGradient(W / 2, H * 0.45, 0, W / 2, H * 0.45, Math.max(W, H) * 0.8);
  g.addColorStop(0, `hsla(${d.hue + 40},45%,9%,${0.9 * fade})`); g.addColorStop(1, `hsla(${d.hue + 60},50%,3%,${0.97 * fade})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // drifting motes
  ctx.globalCompositeOperation = 'lighter';
  const step = 40 / Q.motes;
  for (let i = 0; i < 40; i += step) {
    const x = (i * 97.3 + t * (8 + i % 5 * 3)) % W, y = (i * 211.7 - t * (5 + i % 3 * 4) + H * 10) % H, a = 0.25 * fade * (0.5 + 0.5 * Math.sin(t * 2 + i));
    ctx.fillStyle = `hsla(${d.hue + i * 9},70%,75%,${a})`; ctx.beginPath(); ctx.arc(x, y, 1 + i % 3 * 0.6, 0, TAU); ctx.fill();
  }
  // bubbles past the quality limit fade out rather than vanish
  for (let i = 0; i < d.bubbles.length; i++) { const b = d.bubbles[i], want = i < Q.max ? 1 : 0; b.qa = b.qa === undefined ? want : clamp(b.qa + (want - b.qa > 0 ? 1 : -1) * frameDt * 2, 0, 1); }
  const pos = [], shown = d.bubbles.filter(b => t > b.born && b.qa > 0);
  const turn = shown.length && fc++ % Q.every === 0 ? shown[rr++ % shown.length] : null;
  d.bubbles.forEach((b, i) => {
    const appear = clamp((t - b.born) / 1.6, 0, 1) * fade * b.qa; if (appear <= 0) { pos.push(null); return; }
    const [x, y, R, mix] = bubblePos(b, i, t); pos.push([x, y, R]);
    const img = b === turn || !b.cv ? renderPlace(b, Math.min(view.W, view.H) * 0.59, b.zk, Q.dpr) : b.cv;
    ctx.save();
    ctx.globalCompositeOperation = i > 0 && mix > 0.05 ? 'lighter' : 'source-over';
    ctx.globalAlpha = appear * (i > 0 && mix > 0.05 ? 0.85 : 1);
    ctx.beginPath(); ctx.arc(x, y, R * (0.6 + 0.4 * appear), 0, TAU); ctx.clip();
    ctx.translate(x, y); ctx.rotate(b.rot + t * b.spin); ctx.scale(b.mirror ? -1 : 1, b.flip ? -1 : 1);
    ctx.fillStyle = `hsla(${b.hue},40%,12%,0.9)`; ctx.fillRect(-R, -R, R * 2, R * 2);
    ctx.drawImage(img, -R, -R, R * 2, R * 2);
    ctx.restore();
    // rim: the creature's colour, amber where you hold it
    const warm = i < 2 && d.bubbles.length > 1 ? (d.glow || 0) : 0;
    ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1;
    ctx.strokeStyle = `hsla(${b.hue},70%,70%,${0.35 * appear})`; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, R * (0.6 + 0.4 * appear), 0, TAU); ctx.stroke();
    if (warm > 0.02) { ctx.strokeStyle = `rgba(255,179,71,${0.8 * warm * appear})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, R * (0.6 + 0.4 * appear) + 4, 0, TAU); ctx.stroke(); }
  });
  // the dreaming one: a small copy of the creature wandering from bubble to bubble
  const live = pos.filter(Boolean);
  if (live.length) {
    const k = (t * 0.22) % live.length, i0 = Math.floor(k), i1 = (i0 + 1) % live.length, u = k - i0, e = u * u * (3 - 2 * u);
    const gx = live[i0][0] + (live[i1][0] - live[i0][0]) * e + Math.sin(t * 1.3) * 18, gy = live[i0][1] + (live[i1][1] - live[i0][1]) * e - Math.sin(e * Math.PI) * 60;
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = fade;
    try { BT.creatureLook?.drawMini?.(ctx, gx, gy, 13, null, { dream: 1 }); } catch (_) {}
    ctx.globalAlpha = 1;
  }
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
}

// ---------------------------------------------------------------- the morning after
function realize() {
  const p = S.pending; S.pending = null; if (!p) return;
  const toys = (BT.toys?.list?.() || []).filter(q => q.build >= 1 && !q.dying);
  const near = x => { let best = null, bd = 280; for (const q of toys) { const dd = Math.abs(q.x - x); if (dd < bd) { bd = dd; best = q; } } return best; };
  let a = near(p.a.x), b = p.b ? near(p.b.x) : null;
  if (!a && b) { a = b; b = null; }
  if (a && BT.toys?.dream) {
    const toy = BT.toys.dream(a, b !== a ? b : null, (a.hue + (b ? ((b.hue - a.hue + 540) % 360 - 180) * 0.5 : 0) + 360) % 360);
    if (toy) { S.made.push(toy.id); if (S.made.length > 12) S.made.shift(); goTo = { toy, t: 0 }; BT.bus.emit('dreamReal', { kind: 'toy', id: toy.id, x: toy.x }); return; }
  }
  // nothing to build from: the dream goes up into the sky
  const n = 5 + (Math.random() * 3 | 0), cx = rnd(0.3, 0.7), cy = rnd(0.12, 0.2), sh = [];
  for (let i = 0; i < n; i++) { const an = i / n * TAU + rnd(-0.3, 0.3), r = rnd(0.06, 0.13); sh.push([cx + Math.cos(an) * r * 1.4, cy + Math.sin(an) * r * 0.8]); }
  BT.sky?.addCons?.(sh, p.hue, true);
  BT.bus.emit('dreamReal', { kind: 'stars' });
}

// ---------------------------------------------------------------- module
BT.register({
  name: 'dream', order: 92, layers: ['fx', 'ui'],
  init(data) {
    self = this;
    if (data && Array.isArray(data.frags)) S.frags = data.frags.filter(f => f && fin(f.x) && fin(f.y)).slice(-MAX_FRAGS).map(f => ({ x: f.x, y: f.y, w: +f.w || 1, a: +f.a || 0 }));
    if (data && data.pending && data.pending.a && fin(data.pending.a.x)) S.pending = data.pending;
    if (data && Array.isArray(data.made)) S.made = data.made.filter(fin).slice(-12);
    if (BT.land?.moved) S.frags = [];
  },
  update(dt) {
    const c = C(); if (!c) return;
    const asleep = c.mode === 'sleep';
    if (asleep) { sleptT += dt; awakeT = 0; } else { awakeT += dt; sleptT = 0; if (awakeT > 20) dreamtThisSleep = false; }
    if (dream) {
      dream.t += dt;
      const holding = BT.input.down && BT.input.by === 'dream';
      const mixing = dream.t > DUR * 0.42 + 2 && dream.t < DUR - 3;
      if (holding) { dream.hold += dt; if (!dream.loved && dream.hold > 0.6) { dream.loved = true; learn.addLesson(); BT.bus.emit('dream', { phase: 'loved' }); } }
      dream.glow = clamp((dream.glow || 0) + ((holding || dream.loved) && mixing ? 1 : -1) * dt * 3, 0, 1) * (dream.loved || holding ? 1 : 0.9);
      if (!asleep || dream.t >= DUR || BT.away) stop();
      return;
    }
    if (asleep && !dreamtThisSleep && sleptT > 5 && world.age - lastStart > 240 && night() && !BT.away && !BT.input.owner && !BT.play?.current?.()) { dreamtThisSleep = true; start(); }
    if (S.pending && !asleep && !night() && awakeT > 3 && !BT.away && !BT.input.owner && !BT.play?.current?.()) realize();
    if (goTo) {
      goTo.t += dt;
      if (goTo.t > 30 || goTo.toy.dying) goTo = null;
      else if (BT.toys?.ready?.(goTo.toy) && !BT.input.owner && c.mode !== 'sleep') { BT.toys.play(goTo.toy); goTo = null; }
    }
  },
  draw(ctx, layer) {
    if (layer === 'fx') {
      // toys born from a dream keep a faint violet shimmer
      if (!S.made.length || !BT.toys?.list) return;
      const t = world.t;
      ctx.globalCompositeOperation = 'lighter';
      for (const q of BT.toys.list()) {
        if (!q.dream || !view.visible(q.x - 120, q.x + 120)) continue;
        const y = (q._base ?? q.y ?? 0) - 70;
        for (let i = 0; i < 5; i++) {
          const a = t * 0.6 + i * 1.257, x = q.x + Math.cos(a) * 60, yy = y + Math.sin(a * 1.3) * 34;
          ctx.fillStyle = `hsla(${275 + i * 12},80%,75%,${0.35 + 0.25 * Math.sin(t * 2 + i)})`;
          ctx.beginPath(); ctx.arc(x, yy, 2.2, 0, TAU); ctx.fill();
        }
      }
      ctx.globalCompositeOperation = 'source-over';
      return;
    }
    if (dream) drawDream(ctx);
  },
  save() { return { frags: S.frags.map(f => ({ x: f.x, y: f.y, w: f.w, a: Math.round(f.a) })), pending: S.pending, made: S.made.slice() }; }
});

BT.dream = {
  active: () => !!dream,
  frags: () => S.frags.slice(),
  pending: () => S.pending,
  start: () => { if (!dream) start(); return !!dream; },
  _realize: realize, _S: S,
  // drawing quality while dreaming: {level, forced, ema}; _quality(n) forces a level (-1 = adaptive)
  quality: () => ({ level: qForce >= 0 ? qForce : ql, forced: qForce >= 0, ema: +ema.toFixed(1) }),
  _quality: n => { qForce = Number.isInteger(n) && n >= 0 && n < QL.length ? n : -1; return qForce; }
};
})();
