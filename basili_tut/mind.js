/* Basılı Tut — zihin (mind.js)
   Sahibi: Zihin ajanı. Dürtüler (merak, sıkılma, yorgunluk, neşe), etkinlik seçimi, yer hafızası.
   Sözleşme: CONTRACT.md */
(function () {
'use strict';
const BT = window.BT;
if (!BT || !BT.register) return;
const { clamp, lerp, softPick, hsla } = BT.util;
const C = BT.creature, L = BT.learn;

const CELL = 200;                 // world x cell size for place memory
const MAX_CELLS = 160;
const RECENT = 6;
const ACTIVE_TAGS = { oyun: 1.3, 'keşif': 1.2, yapma: 1.1, arazi: 1.1, hava: 0.9, sosyal: 1, 'bakım': 0.8, 'müzik': 0.7 };

// ---------------------------------------------------------------- state
const D = { merak: 0.6, sikilma: 0, yorgunluk: 0.1, nese: 0.5 };
const st = {
  counts: {},            // activity id -> times started
  recent: [],            // most recent first: activity ids
  fail: {},              // id -> world.t until which it is not tried (failed start)
  breath: 1.2,           // pause before the next decision
  think: 0,              // 0..1 thinking glow
  sparks: [],            // internal reward rings {t, hue}
  lastExpr: -9,
  stay: 0, anchor: null, // time spent around the same place
  lastCell: null,
  homeT: 0,
  cur: null,             // {id, tags, t0}
  log: [],               // recent decisions (for tests/debug)
  lastLook: null,
  nightTime: 0, nightSleep: 0
};
const mem = {};          // cell index -> {v: seconds, l: love, n: entries}

const night = () => { try { return !!BT.sky?.isNight?.(); } catch (_) { return false; } };
const heightAt = x => { try { const h = BT.terrain?.heightAt?.(x); return Number.isFinite(h) ? h : 0; } catch (_) { return 0; } };
const hue = () => { try { const h = BT.creatureLook?.hue?.(); return Number.isFinite(h) ? h : 190; } catch (_) { return 190; } };
const cellOf = x => Math.floor(x / CELL);
const cellMid = i => (i + 0.5) * CELL;
const tagsOf = a => (a && Array.isArray(a.tags)) ? a.tags : [];
const findAct = id => BT.activities.find(a => a.id === id);
const hasTag = (a, t) => tagsOf(a).includes(t);
const bump = (k, v) => { D[k] = clamp(D[k] + v, 0, 1); };

function express(kind, s = 0.8, force = false) {
  const t = BT.world.t;
  if (!force && t - st.lastExpr < 1.6) return;
  st.lastExpr = t;
  try { BT.creatureLook?.express?.(kind, s); } catch (_) {}
}
// the creature rewarding itself for something new (intrinsic, does not touch genes)
function selfReward(strength, kind) {
  bump('nese', 0.12 * strength);
  bump('merak', -0.08 * strength);
  express(kind || 'surprise', 0.5 + 0.5 * strength);
  if (st.sparks.length < 4) st.sparks.push({ t: 0, s: strength, hue: hue() });
}

// ---------------------------------------------------------------- place memory
function cell(i, create) {
  let m = mem[i];
  if (!m && create) { m = mem[i] = { v: 0, l: 0, n: 0 }; }
  return m;
}
function pruneMem() {
  const keys = Object.keys(mem);
  if (keys.length <= MAX_CELLS) return;
  keys.sort((a, b) => (mem[a].v + mem[a].l * 60) - (mem[b].v + mem[b].l * 60));
  for (let i = 0; i < keys.length - MAX_CELLS; i++) delete mem[keys[i]];
}
const memory = {
  cells: mem, CELL,
  visits: x => (mem[cellOf(x)]?.v || 0),
  love: x => (mem[cellOf(x)]?.l || 0),
  get stay() { return st.stay; },
  // best loved places, most loved first: [{x, love, visits}]
  loved(n = 5) {
    return Object.keys(mem).filter(k => mem[k].l > 0).sort((a, b) => mem[b].l - mem[a].l).slice(0, n)
      .map(k => ({ x: cellMid(+k), love: mem[k].l, visits: mem[k].v }));
  },
  // less visited side: -1 or 1
  quietSide(x) {
    const c = cellOf(x); let l = 0, r = 0;
    for (let i = 1; i <= 8; i++) { l += (mem[c - i]?.v || 0) / i; r += (mem[c + i]?.v || 0) / i; }
    if (Math.abs(l - r) < 3) return Math.random() < 0.5 ? -1 : 1;
    return l < r ? -1 : 1;
  }
};

function updatePlace(dt) {
  const i = cellOf(C.x);
  if (i !== st.lastCell) {
    const fresh = !mem[i];
    const m = cell(i, true); m.n++;
    if (fresh && st.lastCell !== null) {          // a place never been to: a small thrill
      bump('merak', -0.05); bump('nese', 0.03);
      if (st.cur && hasTag(findAct(st.cur.id), 'keşif')) selfReward(0.4, 'curious');
    }
    st.lastCell = i; pruneMem();
  }
  mem[i].v = Math.min(1e5, mem[i].v + dt);
  if (st.anchor === null || Math.abs(C.x - st.anchor) > 380) { st.anchor = C.x; st.stay = 0; }
  else st.stay += dt;
  // home drifts toward the nest, else toward the most loved place
  st.homeT -= dt;
  if (st.homeT <= 0) {
    st.homeT = 0.5;
    let target = null, rate = 0.02;
    let nest = null; try { nest = BT.build?.nest?.(); } catch (_) {}
    const nx = typeof nest === 'number' ? nest : nest?.x;
    if (Number.isFinite(nx)) { target = nx; rate = 0.08; }
    else {
      let best = 0.6, bi = null;
      for (const k in mem) { const s = mem[k].l + 0.08 * Math.log1p(mem[k].v / 20); if (mem[k].l > 0.3 && s > best) { best = s; bi = +k; } }
      if (bi !== null) target = cellMid(bi);
    }
    if (!Number.isFinite(C.home)) C.home = C.x;
    if (target !== null) C.home += (target - C.home) * Math.min(1, rate * 0.5);
  }
}
function placeUrge() {   // wants to see somewhere else
  const here = mem[cellOf(C.x)]?.v || 0;
  return clamp(Math.max(clamp((st.stay - 40) / 70, 0, 1), Math.log1p(here / 40) / 5), 0, 1);
}

// ---------------------------------------------------------------- drives
function updateDrives(dt) {
  const isNight = night(), cur = C.activity, a = cur?.a, tags = tagsOf(a);
  const resting = C.mode === 'sleep' || tags.includes('dinlenme');
  // curiosity: grows with time, faster when stuck in one place
  bump('merak', dt * (0.012 + 0.02 * clamp((st.stay - 40) / 70, 0, 1)) * (resting ? 0.3 : 1));
  if (tags.includes('keşif')) bump('merak', -0.035 * dt);
  // boredom: follows how monotonous the recent doings are, and how long the current one lasts
  const bored = resting ? 0 : clamp(0.08 + 1.1 * monotony() + (cur ? Math.min(0.3, cur.t / 60) : 0), 0, 1);
  D.sikilma += (bored - D.sikilma) * Math.min(1, (bored > D.sikilma ? 0.05 : 0.025) * dt);
  // tiredness: effort and night raise it, rest lowers it
  if (resting) bump('yorgunluk', -dt * (C.mode === 'sleep' ? 0.04 : 0.025) * (isNight ? 0.35 : 1));
  else {
    let effort = 0.0025;
    if (cur) { let e = 0.5; for (const t of tags) e = Math.max(e, ACTIVE_TAGS[t] || 0.5); effort = 0.006 * e; }
    bump('yorgunluk', dt * (effort + (isNight ? 0.009 : -0.001)));
  }
  // joy: fades toward a calm baseline, play and company raise it
  D.nese += (0.3 - D.nese) * Math.min(1, 0.04 * dt);
  if (tags.includes('oyun')) bump('nese', 0.015 * dt);
  if (tags.includes('sosyal')) bump('nese', 0.01 * dt);
  if (L.held) bump('nese', 0.04 * dt);
  // the body shows the drives
  const m = C.mood || (C.mood = { joy: 0.5, curiosity: 0.6, tired: 0 }), k = Math.min(1, dt * 1.5);
  m.joy += (D.nese - m.joy) * k;
  m.curiosity += (D.merak - m.curiosity) * k;
  m.tired += (D.yorgunluk - m.tired) * k;
  if (isNight) { st.nightTime += dt; if (resting) st.nightSleep += dt; }
}

// how much the recent doings resemble the latest one (0 varied .. 1 the same thing again and again)
function simOf(id1, id2) {
  if (id1 === id2) return 1;
  const t1 = tagsOf(findAct(id1)), t2 = tagsOf(findAct(id2));
  if (!t1.length || !t2.length) return 0;
  let same = 0; for (const t of t1) if (t2.includes(t)) same++;
  return 0.5 * same / (t1.length + t2.length - same);
}
function monotony() {
  const r = st.recent; if (r.length < 2) return 0;
  let num = 0, den = 0, k = 1;
  for (let i = 1; i < r.length; i++) { num += k * simOf(r[0], r[i]); den += k; k *= 0.7; }
  return num / den;
}

// ---------------------------------------------------------------- choosing
function driveMatch(a) {
  const tags = tagsOf(a), isNight = night(), y = D.yorgunluk, active = !tags.includes('dinlenme');
  if (!tags.length) return active ? 1 - 0.7 * y * y : 1;
  let lsum = 0;
  for (const t of tags) {
    let f = 1;
    switch (t) {
      case 'keşif': f = (0.35 + 1.7 * D.merak) * (1 + 1.2 * placeUrge()); break;
      case 'dinlenme':
        f = isNight ? (0.7 + 3.2 * Math.pow(y, 1.5)) * (3 + 6 * y) : 0.05 + 3.2 * Math.pow(y, 1.5);
        if (y > 0.85) f *= 1 + 30 * (y - 0.85);        // exhausted: rest wins over almost anything
        break;
      case 'oyun': f = 0.55 + 0.9 * D.nese + 0.5 * D.sikilma; break;
      case 'yapma': f = 0.6 + 0.5 * D.merak + 0.4 * D.nese; break;
      case 'bakım': f = 0.75 + 0.4 * (1 - D.sikilma) + 0.2 * y; break;
      case 'sosyal': f = 0.6 + 0.8 * D.nese; break;
      case 'müzik': f = 0.6 + 0.5 * D.nese + (isNight ? 0.6 * y : 0); break;
      case 'hava': f = 0.45 + 0.7 * D.sikilma + 0.4 * D.merak; break;
      case 'arazi': f = 0.5 + 0.5 * D.merak + 0.6 * D.sikilma; break;
    }
    lsum += Math.log(Math.max(1e-3, f));
  }
  let w = Math.exp(lsum / tags.length);          // geometric mean: many tags are not over-rewarded
  if (active) w *= (1 - 0.85 * y * y) * (isNight ? 0.45 : 1);
  return w;
}
function novelty(a) {
  const n = st.counts[a.id] || 0;
  return n === 0 ? 1 + 2.2 * D.merak : 1 + 1.1 * D.merak / (1 + n);
}
function repetition(a) {
  let rep = 0, k = 1;
  for (const id of st.recent) { rep += k * (id === a.id ? 1 : 0.9 * simOf(a.id, id)); k *= 0.55; }
  let p = Math.exp(-rep * (0.8 + 1.8 * D.sikilma));
  if (hasTag(a, 'dinlenme') && (night() || D.yorgunluk > 0.6)) p = Math.max(p, 0.75);
  return p;
}
function weigh(a) {
  if ((st.fail[a.id] || -1) > BT.world.t) return 0;
  let s = 0;
  try { s = +a.score(C) || 0; } catch (e) { console.error('[mind score ' + a.id + ']', e); s = 0; }
  if (!(s > 0)) return 0;
  const g = L.gene('act:' + a.id, a.prior ?? 0);
  return s * Math.exp(g / 0.35) * driveMatch(a) * novelty(a) * repetition(a);
}
function decide() {
  const opts = [];
  for (const a of BT.activities) { const w = weigh(a); if (w > 0 && Number.isFinite(w)) opts.push({ a, w }); }
  if (!opts.length) { st.breath = 1 + Math.random(); return; }
  // tries in order of a weighted draw; a refusal blocks that one for a while
  for (let tries = 0; tries < 3 && opts.length; tries++) {
    const pick = softPick(opts, o => o.w);
    if (!pick) break;
    if (BT.runActivity(pick.a)) {
      const sum = opts.reduce((s, o) => s + o.w, 0);
      st.log.push({ t: +BT.world.t.toFixed(1), id: pick.a.id, p: +(pick.w / sum).toFixed(2) });
      if (st.log.length > 40) st.log.shift();
      st.think = 1;
      return;
    }
    st.fail[pick.a.id] = BT.world.t + 4;
    opts.splice(opts.indexOf(pick), 1);
  }
  st.breath = 0.6;
}

function onStart(id) {
  const a = findAct(id);
  const n = st.counts[id] || 0;
  // boredom jumps when it is the same thing again, eases with variety
  const sim = st.recent.length ? simOf(id, st.recent[0]) : 0;
  if (!hasTag(a, 'dinlenme')) bump('sikilma', sim > 0 ? 0.12 * sim : -0.06);
  if (n === 0 && BT.world.t > 0.5) selfReward(1, 'surprise');   // first time ever doing this
  st.counts[id] = n + 1;
  st.recent.unshift(id); if (st.recent.length > RECENT) st.recent.length = RECENT;
  st.cur = { id, t0: BT.world.t };
}
function onEnd(id) {
  const dur = st.cur ? BT.world.t - st.cur.t0 : 1;
  st.cur = null;
  if (/yem|meyve|eat|fruit/i.test(id)) bump('nese', 0.12);
  if (dur < 0.4) st.fail[id] = BT.world.t + 3;            // ended at once: do not flicker back to it
  // a short breath between doings: drift, look around
  st.breath = (0.7 + Math.random() * 1.4) * (1 + 0.8 * D.yorgunluk) * (1 - 0.3 * D.nese);
}

// ---------------------------------------------------------------- update (called by core every frame)
let mod = null;
function update(dt) {
  try {
    if (!(dt > 0)) return;
    updateDrives(dt);
    updatePlace(dt);
    for (const s of st.sparks) s.t += dt;
    st.sparks = st.sparks.filter(s => s.t < 1.4);
    st.think = Math.max(0, st.think - dt * 1.4);
    const cur = C.activity;
    if (cur) {
      // too sleepy at night: put down what it is doing
      if (night() && D.yorgunluk > 0.93 && cur.t > 6 && !hasTag(cur.a, 'dinlenme') && !cur.a.keep) BT.stopActivity();
      return;
    }
    if (C.mode === 'sleep') {          // asleep with no activity (someone else put it to bed)
      if ((D.yorgunluk < 0.08 && !night()) || D.yorgunluk < 0.01) { C.mode = 'fly'; express('joy', 0.4, true); }
      return;
    }
    st.breath -= dt;
    if (st.breath < 0.6) st.think = Math.max(st.think, 1 - st.breath / 0.6);
    if (st.breath <= 0) decide();
  } catch (e) {
    if (mod) mod._err = (mod._err || 0) + 1;
    console.error('[mind.update]', e);
  }
}

// ---------------------------------------------------------------- own activities
function thingsNear(x, r) {
  const out = [];
  const add = (list, kind) => {
    if (!Array.isArray(list)) return;
    for (let i = 0; i < list.length && i < 300; i++) {
      const o = list[i]; if (!o) continue;
      const ox = Number.isFinite(o.x) ? o.x : o.pos?.x;
      if (!Number.isFinite(ox) || Math.abs(ox - x) > r) continue;
      let oy = Number.isFinite(o.y) ? o.y : o.pos?.y;
      if (!Number.isFinite(oy)) oy = heightAt(ox) - 30;
      out.push({ x: ox, y: oy, obj: o, kind, key: kind + ':' + (o.id ?? i) });
    }
  };
  const get = f => { try { return f(); } catch (_) { return null; } };
  add(get(() => BT.toys?.list?.()), 'toy');
  add(get(() => BT.garden?.list?.()), 'bitki');
  add(get(() => BT.kin?.list?.()), 'soy');
  add(get(() => BT.build?.list?.()), 'bina');
  add(get(() => BT.terrain?.discoveries), 'kesif');
  return out;
}

const bakin = {
  id: 'zihin.bakin', prior: 0, tags: ['bakım'], maxTime: 12,
  score(c) { return thingsNear(c.x, 520).length ? 0.4 : 0.22; },
  start(c) {
    const things = thingsNear(c.x, 520);
    let tgt = null;
    if (things.length) tgt = softPick(things, o => (1 + (o.obj.love || 0) * 0.3) / (1 + Math.abs(o.x - c.x) / 200) * (st.lastLook === o.key ? 0.2 : 1));
    if (!tgt) {   // nothing made yet: look at a spot of ground or up at the sky
      const tx = c.x + (Math.random() * 2 - 1) * 220;
      tgt = Math.random() < 0.6 ? { x: tx, y: heightAt(tx) - 6, key: null } : { x: tx, y: heightAt(tx) - 650, key: null };
    }
    st.lastLook = tgt.key;
    const side = c.x < tgt.x ? -1 : 1;
    return { tgt, side, phase: 'go', t: 0, look: 1.6 + Math.random() * 1.8, hx: 0, hy: 0 };
  },
  update(s, dt) {
    const c = C, g = s.tgt; s.t += dt;
    // a moving target (toy, child) is followed
    if (g.obj) { const ox = Number.isFinite(g.obj.x) ? g.obj.x : g.obj.pos?.x, oy = Number.isFinite(g.obj.y) ? g.obj.y : g.obj.pos?.y; if (Number.isFinite(ox)) g.x = ox; if (Number.isFinite(oy)) g.y = oy; }
    const ground = heightAt(g.x);
    const hx = g.x + s.side * 46, hy = Math.min(ground - c.r * 1.6, g.y - 34);
    if (s.phase === 'go') {
      if (c.flyTo(hx, hy, dt, 0.55) || s.t > 6) { s.phase = 'look'; s.t = 0; s.bx = c.x; s.by = c.y; if (g.key && g.obj) L.event('bak:' + g.key, { 'act:zihin.bakin': 0.2 }, g.obj); }
      return false;
    }
    // hover and study it: gaze turns to it, a slow bob, a little tilt now and then
    c.mode = 'fly';
    c.x += (hx - c.x) * Math.min(1, dt * 1.5); c.y = lerp(c.y, s.by + Math.sin(s.t * 2.1) * 4, Math.min(1, dt * 3));
    let want = Math.atan2(g.y - c.y, g.x - c.x) + Math.sin(s.t * 1.3) * 0.25;
    let d = want - c.heading; d = Math.atan2(Math.sin(d), Math.cos(d)); c.heading += d * Math.min(1, dt * 4);
    c.vx = c.vy = 0;
    if (g.key && g.obj) L.event('bak:' + g.key, { 'act:zihin.bakin': 0.2 }, g.obj);
    if (s.t > 0.4 && !s.noticed) { s.noticed = true; if (Math.random() < 0.5) express('curious', 0.5); bump('merak', -0.03); }
    return s.t > s.look;
  }
};

const ufuk = {
  id: 'zihin.ufuk', prior: 0.1, tags: ['keşif'], maxTime: 26,
  score(c) {
    if (BT.activities.some(a => a.id === 'kesif.git')) return 0;   // terrain has its own expedition
    return 0.25 + 0.6 * placeUrge();
  },
  start(c) {
    let tx = null;
    try {
      const u = BT.terrain?.nearestUnexplored?.(c.x);
      const ux = typeof u === 'number' ? u : (u && Number.isFinite(u.x) ? u.x : null);
      if (Number.isFinite(ux) && Math.abs(ux - c.x) < 2600) tx = ux;
    } catch (_) {}
    if (tx === null) tx = c.x + memory.quietSide(c.x) * (480 + Math.random() * 520);
    return { tx, phase: 'go', t: 0, look: 2 + Math.random() * 1.5, dir: Math.sign(tx - c.x) || 1, alt: 140 + Math.random() * 160 };
  },
  update(s, dt) {
    const c = C; s.t += dt;
    if (s.phase === 'go') {
      const ty = heightAt(s.tx) - s.alt + Math.sin(s.t * 1.7) * 20;
      // stay above the ground on the way
      const ahead = heightAt(c.x + s.dir * 60) - c.r * 4;
      const arrived = c.flyTo(s.tx, Math.min(ty, ahead), dt, 1.15);
      if (arrived || s.t > 16) { s.phase = 'look'; s.t = 0; s.by = c.y; express('curious', 0.7); }
      return false;
    }
    // at the edge of the known: hover and scan the horizon both ways
    c.mode = 'fly'; c.vx = c.vy = 0;
    c.y = lerp(c.y, s.by + Math.sin(s.t * 1.8) * 5, Math.min(1, dt * 3));
    const want = (s.dir > 0 ? 0 : Math.PI) + Math.sin(s.t * 1.6) * 0.9 - 0.2;
    let d = want - c.heading; d = Math.atan2(Math.sin(d), Math.cos(d)); c.heading += d * Math.min(1, dt * 3);
    return s.t > s.look;
  }
};

const dinlen = {
  id: 'zihin.dinlen', prior: 0, tags: ['dinlenme'], maxTime: 60,
  score(c) {
    if (BT.activities.some(a => a !== dinlen && hasTag(a, 'dinlenme'))) return 0;  // the body has its own sleep
    return 0.15 + 0.85 * D.yorgunluk;
  },
  start(c) {
    const x = c.x + (Number.isFinite(c.home) ? clamp(c.home - c.x, -150, 150) : 0);
    return { x, phase: 'down', t: 0 };
  },
  update(s, dt) {
    const c = C; s.t += dt;
    if (s.phase === 'down') {
      const gy = heightAt(s.x) - c.r * 1.3;
      if (c.flyTo(s.x, gy, dt, 0.45) || s.t > 8) { s.phase = 'sleep'; s.t = 0; c.mode = 'sleep'; express('sleepy', 0.9, true); }
      return false;
    }
    c.mode = 'sleep'; c.vx = c.vy = 0;
    const isNight = night();
    return (D.yorgunluk < 0.05 && !isNight) || D.yorgunluk < 0.005 || (!isNight && s.t > 30 && D.yorgunluk < 0.3);
  },
  end(s) { if (C.mode === 'sleep') C.mode = 'fly'; express('joy', 0.3, true); }
};

// ---------------------------------------------------------------- bus: the world tells the mind what happened
function hookBus() {
  const on = (n, f) => BT.bus.on(n, d => { try { f(d || {}); } catch (e) { console.error('[mind bus ' + n + ']', e); } });
  on('activity', d => { if (d.phase === 'start') onStart(d.id); else if (d.phase === 'end') onEnd(d.id); });
  on('reward', d => {
    bump('nese', 0.2);
    const m = cell(cellOf(C.x), true); m.l = Math.min(30, m.l + 1);
  });
  on('discover', d => { selfReward(1, 'surprise'); bump('merak', -0.2); if (Number.isFinite(d.x)) { const m = cell(cellOf(d.x), true); m.l = Math.min(30, m.l + 0.3); } });
  on('unlock', () => { selfReward(0.9, 'surprise'); bump('merak', -0.15); });
  on('built', d => { bump('merak', -0.02); bump('nese', 0.05); if (Math.random() < 0.4) express('joy', 0.5); });
  on('birth', () => { bump('nese', 0.3); selfReward(0.8, 'joy'); });
  on('bloom', () => bump('nese', 0.04));
  on('fruit', () => bump('nese', 0.02));
  on('eat', () => bump('nese', 0.12));
  on('wake', () => {});
}

// ---------------------------------------------------------------- draw: a faint light while it thinks
function draw(ctx, layer) {
  if (layer !== 'fx') return;
  if (C.mode === 'sleep') return;
  const th = st.think, hasSparks = st.sparks.length;
  if (th < 0.02 && !hasSparks) return;
  if (!BT.view.visible(C.x - 40, C.x + 40)) return;
  const h = hue(), x = C.x, y = C.y - C.r * 2.3;
  ctx.globalCompositeOperation = 'lighter';
  if (th >= 0.02) {
    const a = th * (0.5 + 0.5 * Math.sin(BT.world.t * 9)) * 0.5 + th * 0.15;
    const gr = ctx.createRadialGradient(x, y, 0, x, y, 10);
    gr.addColorStop(0, hsla(h + 30, 90, 85, 0.35 * a)); gr.addColorStop(1, hsla(h + 30, 90, 70, 0));
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = hsla(h + 30, 100, 92, 0.55 * a); ctx.beginPath(); ctx.arc(x, y, 1.4, 0, Math.PI * 2); ctx.fill();
  }
  for (const s of st.sparks) {   // a ring of self-delight: something new happened
    const k = s.t / 1.4, r = C.r * (1.4 + 1.6 * k), a = (1 - k) * 0.3 * (0.5 + 0.5 * s.s);
    ctx.strokeStyle = hsla(s.hue + 40, 90, 75, a * 0.5); ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(C.x, C.y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = hsla(s.hue + 40, 100, 88, a); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(C.x, C.y, r, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.globalCompositeOperation = 'source-over';
}

// ---------------------------------------------------------------- module
const r3 = v => Math.round(v * 1000) / 1000;
mod = {
  name: 'mind', order: 95, layers: ['fx'],
  init(data, opts) {
    for (const a of [bakin, ufuk, dinlen]) if (!findAct(a.id)) BT.addActivity(a);
    hookBus();
    if (data && Array.isArray(data.d)) {
      [D.merak, D.sikilma, D.yorgunluk, D.nese] = data.d.map(v => clamp(+v || 0, 0, 1));
      if (data.c && typeof data.c === 'object') for (const k in data.c) st.counts[k] = +data.c[k] || 0;
      if (Array.isArray(data.r)) st.recent = data.r.slice(0, RECENT).filter(x => typeof x === 'string');
      if (Array.isArray(data.m)) for (const e of data.m) if (Array.isArray(e)) mem[e[0]] = { v: +e[1] || 0, l: +e[2] || 0, n: +e[3] || 1 };
      if (Number.isFinite(data.h)) C.home = data.h;
    } else if (opts && opts.fresh) {
      D.merak = 0.75; D.sikilma = 0; D.yorgunluk = 0.05; D.nese = 0.45;
    } else {
      D.merak = 0.55 + Math.random() * 0.2; D.sikilma = 0.1; D.yorgunluk = 0.15 + Math.random() * 0.15; D.nese = 0.5;
    }
    if (!Number.isFinite(C.home)) C.home = C.x;
    st.anchor = C.x; st.lastCell = cellOf(C.x); cell(st.lastCell, true);
    C.mood.joy = D.nese; C.mood.curiosity = D.merak; C.mood.tired = D.yorgunluk;
  },
  update() {},          // the work happens in BT.mind.update, which core calls after the modules
  draw,
  save() {
    const keys = Object.keys(mem).sort((a, b) => (mem[b].v + mem[b].l * 60) - (mem[a].v + mem[a].l * 60)).slice(0, 120);
    return {
      d: [D.merak, D.sikilma, D.yorgunluk, D.nese].map(r3),
      c: st.counts, r: st.recent.slice(0, RECENT),
      m: keys.map(k => [+k, Math.round(mem[k].v), Math.round(mem[k].l * 100) / 100, mem[k].n]),
      h: Number.isFinite(C.home) ? Math.round(C.home) : null
    };
  }
};
BT.register(mod);

BT.mind = {
  update,
  drives: () => ({ merak: D.merak, sikilma: D.sikilma, yorgunluk: D.yorgunluk, nese: D.nese }),
  // other modules may nudge a drive: BT.mind.nudge('merak', -0.2)
  nudge(name, dv) { if (name in D && Number.isFinite(dv)) bump(name, dv); },
  memory,
  // for tests and debugging
  stats: () => ({ counts: { ...st.counts }, recent: st.recent.slice(), log: st.log.slice(), stay: st.stay, nightTime: st.nightTime, nightSleep: st.nightSleep, home: C.home, cells: Object.keys(mem).length }),
  weights() { const o = {}; for (const a of BT.activities) o[a.id] = +weigh(a).toFixed(3); return o; }
};
})();
