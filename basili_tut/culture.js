/* Basılı Tut — kültür (culture.js)
   Yaratığın ve yavrularının kültürü: oyuncunun sevdiği oyunlar oyuncu yokken de oynanır (taklit),
   yaratık oyunları yavrulara öğretir, öğrenen yavru kendi başına oynar ve küçüklere öğretir (gelenek),
   gecelerde şenlik (halka dansı, ezgi, gökte ışık), ritüeller (güneşi selamlama, doğum kutlaması).
   Dışarıya: BT.culture. Olaylar: 'festival' {phase}, 'tradition' {phase:'learn'}, 'ritual' {kind}. */
(function () {
'use strict';
const BT = window.BT;
if (!BT || !BT.register) return;
const { clamp, lerp, hsla, gauss, softPick, U } = BT.util;
const learn = BT.learn, W = BT.world, view = BT.view;
const TAU = Math.PI * 2, AMBER = 34;

// ---------------------------------------------------------------- safe helpers
const C = () => BT.creature;
const ground = x => { let h; try { h = BT.terrain?.heightAt?.(x); } catch (_) { h = 0; } return Number.isFinite(h) ? h : 0; };
const night = () => { try { return !!BT.sky?.isNight?.(); } catch (_) { return false; } };
const skyPhase = () => { try { const p = BT.sky?.phase?.(); return Number.isFinite(p) ? p : null; } catch (_) { return null; } };
const dayNo = () => { try { const d = BT.sky?.day?.(); if (Number.isFinite(d)) return d; } catch (_) {} return Math.floor(W.age / 360); };
const cHue = () => { try { const h = BT.creatureLook?.hue?.(); return Number.isFinite(h) ? h : 190; } catch (_) { return 190; } };
const kids = () => { try { const l = BT.kin?.list?.(); return Array.isArray(l) ? l : []; } catch (_) { return []; } };
const sound = (kind, hue, s, x, d) => { try { BT.audio?.play?.(kind, hue, s, x, d); } catch (_) {} };
const burst = (x, y, hue, n) => { try { BT.creatureLook?.burst?.(x, y, hue, n); } catch (_) {} };
const express = (e, s) => { try { BT.creatureLook?.express?.(e, s); } catch (_) {} };
const emit = (n, d) => { try { BT.bus.emit(n, d); } catch (_) {} };
const r2 = v => Math.round((+v || 0) * 100) / 100;
const pickOne = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
const alive = k => k && kids().includes(k) && k.state !== 'ascend';
let playing = false;               // the player is in a game: our games pause

// ---------------------------------------------------------------- state (saved parts have no '_')
const MOVES = ['don', 'zipla', 'dalga', 'nefes', 'yuksel', 'capraz'];
const FW = ['halka', 'sogut', 'yildiz'];
const S = {
  trad: [],                      // {k, goal, tool, role, hue, love, src, n, chain, gen, born, pl}
  know: {},                      // kid id -> {trad key: chain}
  fest: { day: 0, n: 0, love: 0, last: -1e9, moves: [], song: null, fw: { shape: 'halka', love: 0 }, want: 0, why: '', wantT: 0 },
  rit: { sun: { love: 0, n: 0, day: -1 }, birth: { love: 0, n: 0 } },
  solo: null, cur: null, kutla: null,
  rk: [], sp: [], rings: [], notes: [], rw: [],
  hk: 0, soloT: 25
};
const newMove = not => { const o = MOVES.filter(m => m !== not); return { m: pickOne(o), sp: r2(0.7 + Math.random() * 0.7), dir: Math.random() < 0.5 ? -1 : 1, love: 0 }; };
function newSong() { const n = []; let d = Math.floor(Math.random() * 5); for (let i = 0; i < 6; i++) { n.push([d, pickOne([1, 1, 0.5, 2]), r2(0.6 + Math.random() * 0.4)]); d = clamp(d + Math.round((Math.random() * 2 - 1) * 2), -2, 9); } n[5][0] = 0; n[5][1] = 2; return { n, love: 0 }; }
function mutateSong(s) { const n = s.n.map(q => q.slice()), i = Math.floor(Math.random() * n.length); n[i][0] = clamp(n[i][0] + (Math.random() < 0.5 ? -1 : 1) * (1 + Math.floor(Math.random() * 2)), -2, 9); if (Math.random() < 0.3) n[i][1] = n[i][1] >= 1 ? n[i][1] / 2 : n[i][1] * 2; return { n, love: 0 }; }
function ensureFest() {
  const F = S.fest, len = 3 + Math.min(3, Math.floor(F.love / 2));
  while (F.moves.length < len) F.moves.push(newMove(F.moves[F.moves.length - 1]?.m));
  if (!F.song || !Array.isArray(F.song.n) || !F.song.n.length) F.song = newSong();
  if (!F.fw || !FW.includes(F.fw.shape)) F.fw = { shape: 'halka', love: 0 };
}
// melody: the creature's own most loved motif if audio exposes its notes, else the festival's song
function festNotes() {
  try {
    const ms = BT.audio?.motifs?.();
    if (Array.isArray(ms) && ms.length) { const m = ms.slice().sort((a, b) => (b.love || 0) - (a.love || 0))[0]; const n = m.notes || m.n; if (Array.isArray(n) && n.length && Array.isArray(n[0]) && (m.love || 0) >= S.fest.song.love) return n; }
  } catch (_) {}
  return S.fest.song.n;
}

// ---------------------------------------------------------------- traditions
function syncTrad() {
  let games = [];
  try { games = BT.play?.games?.() || []; } catch (_) { games = []; }
  for (const g of games) {
    if (!g || !g.goal || g.goal === 'gezi') continue;
    const k = g.goal + ':' + g.tool;
    let t = S.trad.find(q => q.k === k);
    if (!t) {
      if (!((g.love || 0) >= 1 || ((g.played || 0) > 0 && (g.love || 0) > 0.6))) continue;
      t = { k, goal: g.goal, tool: g.tool, role: g.role, hue: Number.isFinite(g.hue) ? g.hue : cHue(), love: 0, src: 0, n: 0, chain: 0, gen: 0, born: Math.round(W.age), pl: 0 };
      S.trad.push(t);
    }
    t.src = Math.max(0, +g.love || 0); t.role = g.role;
  }
  while (S.trad.length > 6) {
    const lo = S.trad.slice().sort((a, b) => (a.love + a.src * 0.5 + a.n) - (b.love + b.src * 0.5 + b.n))[0];
    S.trad.splice(S.trad.indexOf(lo), 1);
  }
}
const tradW = t => Math.exp(Math.min(6, t.love + t.src * 0.6) / 1.5);
const pickTrad = (list = S.trad) => softPick(list, tradW);
const knows = (k, t) => !!(k && S.know[k.id] && t.k in S.know[k.id]);
function learnGame(k, t, chain) {
  if (!k || !t || knows(k, t)) return;
  (S.know[k.id] = S.know[k.id] || {})[t.k] = chain;
  t.n++; t.chain = Math.max(t.chain, chain); t.gen = Math.max(t.gen, k.gen || 1);
  burst(k.x, k.y, t.hue, 9); sound('unlock', t.hue, 0.5, k.x);
  S.rings.push({ x: k.x, y: k.y, r: 6, life: 1, hue: t.hue });
  k.joy = 1;
  emit('tradition', { phase: 'learn', key: t.k, id: k.id, chain, gen: k.gen || 1 });
}

// ---------------------------------------------------------------- kids: lock (during our activities) or borrow (kids' own games)
function freeKid(k, wake) {
  // a kid asleep in its hut is only woken for a festival (kin.js lets it out quietly when locked)
  if (k && !wake && BT.kin?.atHome?.(k)) return false;
  return k && k.state !== 'ascend' && k.state !== 'lay' && !k.lock && k.state !== 'kultur' && (wake || (!k.sleep && k.state !== 'sleep'));
}
function takeKids(s, n, x, wake, filter) {
  if (S.solo) endSolo(false);
  const list = kids().filter(k => freeKid(k, wake) && (!filter || filter(k))).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x)).slice(0, n);
  for (const k of list) { k.lock = s; k.state = 'kultur'; k.sleep = false; k.lookAt = null; }
  return list;
}
function freeKids(s) {
  for (const k of s.kids || []) {
    if (!k) continue;
    if (k.lock === s) k.lock = null;
    if (k.state === 'kultur') { k.state = 'follow'; k.think = 0.5 + Math.random(); k.st = 0; k.sub = null; }
    if (k.style === 'held' || k.style === 'float') { k.style = 'hop'; k.vx = 0; k.vy = 0; k.noGravity = false; }
    k.lookAt = null;
  }
}
// precise placement for dances: 'held' bodies are not simulated by kin, we move them
function place(k, x, y, dt, rate = 6) {
  const ox = k.x, oy = k.y, a = Math.min(1, dt * rate);
  k.style = 'held'; k.x += (x - k.x) * a; k.y += (y - k.y) * a;
  k.vx = (k.x - ox) / Math.max(dt, 1e-3); k.vy = (k.y - oy) / Math.max(dt, 1e-3);
}

// ---------------------------------------------------------------- mini games: imitations of the player's games
function mkP(o, isC, skill) { return { o, isC, skill, score: 0, cd: 0 }; }
function steerP(p, tx, ty, dt, sp) {
  if (p.isC) { const c = p.o; c.mode = 'fly'; c.flyTo(tx, Math.min(ty, ground(tx) - 20), dt, clamp(sp / 260, 0.3, 1.2)); }
  else { const k = p.o; k.style = 'float'; k.tx = tx; k.ty = Math.min(ty, ground(tx) - (k.r || 6)); k.spd = sp; }
}
function makeGame(t, x, players) {
  const gy = ground(x), side = Math.random() < 0.5 ? -1 : 1;
  const G = { t: 0, tr: t, goal: t.goal, hue: t.hue, x, gy, side, players, flash: 0, held: 0, scores: 0 };
  if (G.goal === 'saklambac' && players.length < 2) G.goal = 'topla';
  if (G.goal === 'can' || G.goal === 'yuva') {
    G.ball = { x: x - side * 40, y: gy - 130, vx: 0, vy: 0, r: 7, hide: 0, last: null };
    G.T = G.goal === 'can' ? { x: x + side * 120, y: gy - 150, r: 14, f: 0 } : { x: x + side * 125, y: ground(x + side * 125) - 12, r: 16, f: 0 };
  } else if (G.goal === 'topla') { G.stars = []; G.spT = 0; }
  else if (G.goal === 'saklambac') { G.spots = [-140, -55, 55, 140].map(d => ({ x: x + d, y: ground(x + d) - 12, who: null, f: 0 })); G.seek = 0; G.ph = 'say'; G.st = 0; }
  else { G.goal = 'ezgi'; G.pads = []; for (let d = 0; d < 7; d++) G.pads.push({ x: x + (d - 3) * 34, y: gy - 46 - d * 13, f: 0 }); G.phrase = null; G.turn = 0; G.round = 0; }
  return G;
}
function scored(G, p, x, y, big) {
  p.score++; G.scores++; G.flash = 1;
  burst(x, y, G.hue, big ? 10 : 5);
  S.rings.push({ x, y, r: 5, life: 1, hue: G.hue });
  learn.event('kultur:an:' + G.tr.k, { 'kultur:oyun': 0.6 }, G.tr);
  if (p.isC) express('joy', 0.6);
  else { learn.event('kultur:yavru:' + p.o.id, { 'kultur:oyun': 0.2 }, p.o); p.o.joy = Math.min(1, (p.o.joy || 0) + 0.25); }
}
function kick(G, p) {
  const b = G.ball, T = G.T, tf = 0.8 + Math.random() * 0.3, gr = 520, err = (1 - p.skill) * 0.45;
  let vx = (T.x - b.x) / tf, vy = (T.y - b.y) / tf - 0.5 * gr * tf;
  vx *= 1 + gauss() * err; vy *= 1 + gauss() * err * 0.6;
  b.vx = clamp(vx, -600, 600); b.vy = clamp(vy, -820, 300); b.last = p; p.cd = 0.9;
  sound('hit', G.hue, 0.22, b.x);
}
function stepBall(G, dt) {
  const b = G.ball, T = G.T, P = G.players;
  T.f = Math.max(0, T.f - dt * 1.5);
  if (b.hide > 0) { b.hide -= dt; if (b.hide <= 0) { b.x = G.x - G.side * 40; b.y = G.gy - 150; b.vx = (Math.random() - 0.5) * 40; b.vy = 0; } }
  else {
    b.vy += 520 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
    const x0 = G.x - 165, x1 = G.x + 165;
    if (b.x < x0) { b.x = x0; b.vx = Math.abs(b.vx) * 0.7; } else if (b.x > x1) { b.x = x1; b.vx = -Math.abs(b.vx) * 0.7; }
    if (b.y < G.gy - 360) { b.y = G.gy - 360; b.vy = Math.abs(b.vy) * 0.5; }
    const gy = ground(b.x) - b.r;
    if (b.y > gy) { b.y = gy; b.vy = -Math.abs(b.vy) * 0.55; b.vx *= 0.86; if (Math.abs(b.vy) < 30) b.vy = 0; }
    const inGoal = G.goal === 'can' ? Math.hypot(b.x - T.x, b.y - T.y) < T.r + b.r : (Math.abs(b.x - T.x) < T.r && b.y > T.y - 12 && b.vy >= 0);
    if (inGoal) { T.f = 1; b.hide = 0.8; sound(G.goal === 'can' ? 'bell' : 'hit', G.hue, 0.6, T.x); scored(G, b.last || P[0], T.x, T.y, true); }
  }
  G.ct = (G.ct || 0) - dt;
  if (G.ct <= 0) { G.ct = 0.5; let best = null, bd = 1e9; for (const p of P) { const d = Math.abs(p.o.x - b.x) + Math.abs(p.o.y - b.y) * 0.5 + (p.cd > 0 ? 220 : 0) + (p.isC ? 60 : 0); if (d < bd) { bd = d; best = p; } } G.chaser = best; }
  P.forEach((p, i) => {
    p.cd -= dt;
    if (p === G.chaser && b.hide <= 0) {
      steerP(p, b.x - G.side * 14, b.y + 3, dt, p.isC ? 170 : 140 + 80 * p.skill);
      const pr = p.isC ? 16 : (p.o.r || 7);
      if (p.cd <= 0 && Math.hypot(p.o.x - b.x, p.o.y - b.y) < pr + b.r + 7) kick(G, p);
    } else steerP(p, G.x + (i - (P.length - 1) / 2) * 50 - G.side * 40, G.gy - 70 - (p.isC ? 70 : 0) + Math.sin(W.t * 2 + i) * 10, dt, 110);
  });
}
function stepStars(G, dt) {
  const st = G.stars;
  G.spT -= dt;
  if (st.length < 4 && G.spT <= 0) { G.spT = 0.7; const x = G.x + (Math.random() - 0.5) * 300; st.push({ x, y: ground(x) - 40 - Math.random() * 170, ph: Math.random() * TAU, a: 0 }); }
  for (const s of st) { s.a = Math.min(1, s.a + dt * 2); s.ph += dt; }
  G.players.forEach((p, i) => {
    let best = null, bd = 1e9;
    st.forEach((s, j) => { const d = Math.hypot(s.x - p.o.x, s.y - p.o.y) * (1 + 0.35 * ((j + i) % 3)); if (d < bd) { bd = d; best = s; } });
    if (!best) { steerP(p, G.x + (i - 1) * 40, G.gy - 80, dt, 90); return; }
    steerP(p, best.x, best.y, dt, p.isC ? 140 : 110 + 90 * p.skill);
    if (best.a > 0.8 && Math.hypot(best.x - p.o.x, best.y - p.o.y) < (p.isC ? 22 : 14)) {
      st.splice(st.indexOf(best), 1); scored(G, p, best.x, best.y, false);
      sound('note', G.hue, 0.5, best.x, { deg: p.score % 7, len: 0.25, vel: 0.6 });
    }
  });
}
function stepHide(G, dt) {
  const P = G.players, seeker = P[G.seek % P.length], hid = P.filter(p => p !== seeker);
  G.st += dt;
  if (G.ph === 'say') {
    if (!G.assigned) { const sp = shuffle(G.spots.slice()); for (const s of G.spots) s.who = null; hid.forEach((p, j) => { p.spot = sp[j % sp.length]; p.spot.who = p; p.found = false; }); G.assigned = true; }
    steerP(seeker, G.x, G.gy - 95, dt, 120);
    for (const p of hid) steerP(p, p.spot.x, p.spot.y - 2, dt, 160);
    if (G.st > 3.2) { G.ph = 'ara'; G.st = 0; G.order = shuffle(G.spots.slice()); G.oi = 0; G.wait = 0; }
  } else if (G.ph === 'ara') {
    hid.forEach((p, j) => p.found ? steerP(p, seeker.o.x - (j + 1) * 22, seeker.o.y + 12, dt, 170) : steerP(p, p.spot.x, p.spot.y - 2, dt, 160));
    const sp = G.order[G.oi];
    if (!sp || hid.every(p => p.found)) { G.ph = 'bitti'; G.st = 0; return; }
    steerP(seeker, sp.x, sp.y - 26, dt, 110 + 60 * seeker.skill);
    if (Math.hypot(seeker.o.x - sp.x, seeker.o.y - (sp.y - 26)) < 16 || G.st > 3) {
      G.wait += dt;
      if (G.wait > 0.5) {
        if (sp.who && !sp.who.found) { sp.who.found = true; sp.f = 1; scored(G, seeker, sp.x, sp.y - 10, true); if (G.first == null) G.first = P.indexOf(sp.who); }
        else sp.f = 0.35;
        G.oi++; G.wait = 0; G.st = 0;
      }
    }
  } else {
    P.forEach((p, i) => steerP(p, G.x + (i - (P.length - 1) / 2) * 30, G.gy - 60 - Math.abs(Math.sin(G.st * 5 + i)) * 30, dt, 160));
    if (G.st > 1.6) { G.seek = G.first ?? (G.seek + 1); G.first = null; G.ph = 'say'; G.st = 0; G.assigned = false; }
  }
  for (const s of G.spots) s.f = Math.max(0, s.f - dt);
}
function stepEcho(G, dt) {
  const P = G.players;
  if (!G.phrase) {
    G.phrase = []; let d = Math.floor(Math.random() * 7);
    for (let i = 0, n = Math.min(6, 3 + G.round); i < n; i++) { G.phrase.push(d); d = clamp(d + Math.round((Math.random() * 2 - 1) * 2), 0, 6); }
    G.turn = 0; G.ni = -1; G.nt = 0.7;
  }
  const who = P[G.turn % P.length];
  G.nt -= dt;
  if (G.nt <= 0) {
    G.ni++;
    if (G.ni >= G.phrase.length) {
      G.turn++; G.ni = -1; G.nt = 0.9;
      if (G.turn >= Math.max(2, P.length)) { G.round++; G.phrase = null; }
    } else {
      const want = G.phrase[G.ni], lead = G.turn === 0, ok = lead || Math.random() < 0.55 + 0.4 * who.skill + (learn.held ? 0.2 : 0);
      const d = ok ? want : clamp(want + (Math.random() < 0.5 ? -1 : 1), 0, 6), pad = G.pads[d];
      pad.f = ok ? 1 : 0.3; G.pad = pad;
      sound('note', G.hue, ok ? 0.55 : 0.25, pad.x, { deg: d, len: 0.35, vel: ok ? 0.8 : 0.35 });
      S.rings.push({ x: pad.x, y: pad.y, r: 4, life: 0.8, hue: G.hue + d * 14 });
      if (!lead && ok && G.ni === G.phrase.length - 1) scored(G, who, pad.x, pad.y - 10, false);
      G.nt = 0.42;
    }
  }
  P.forEach((p, i) => {
    if (p === who && G.pad && G.ni >= 0) steerP(p, G.pad.x, G.pad.y - 12, dt, 300);
    else steerP(p, G.x - 170 + i * 22, G.gy - 40 - (p.isC ? 50 : 0) + Math.sin(W.t * 2 + i) * 6, dt, 120);
  });
  for (const p of G.pads) p.f = Math.max(0, p.f - dt * 1.4);
}
function stepGame(G, dt) {
  G.t += dt; G.flash = Math.max(0, G.flash - dt * 2);
  if (learn.held) G.held += dt;
  learn.event('kultur:oyun:' + G.tr.k, { 'kultur:oyun': 0.3 }, G.tr);
  if (G.goal === 'can' || G.goal === 'yuva') stepBall(G, dt);
  else if (G.goal === 'topla') stepStars(G, dt);
  else if (G.goal === 'saklambac') stepHide(G, dt);
  else stepEcho(G, dt);
}

// ---------------------------------------------------------------- drawing helpers
function glow(ctx, hue, a, w, l = 60) {
  ctx.strokeStyle = hsla(hue, 90, l, a * 0.2); ctx.lineWidth = w * 3.2; ctx.stroke();
  ctx.strokeStyle = hsla(hue, 95, l + 18, a); ctx.lineWidth = w; ctx.stroke();
}
function emblem(ctx, goal, x, y, s) {
  ctx.beginPath();
  if (goal === 'can') { ctx.moveTo(x - 6 * s, y + 4 * s); ctx.quadraticCurveTo(x, y - 10 * s, x + 6 * s, y + 4 * s); }
  else if (goal === 'topla') { for (let k = 0; k < 10; k++) { const an = k / 10 * TAU - Math.PI / 2, r = (k % 2 ? 2.5 : 6) * s; ctx.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); } ctx.closePath(); }
  else if (goal === 'yuva') ctx.ellipse(x, y + 2 * s, 6 * s, 3 * s, 0, 0, Math.PI);
  else if (goal === 'saklambac') { ctx.arc(x - 3 * s, y, 1.5 * s, 0, TAU); ctx.moveTo(x + 4.5 * s, y); ctx.arc(x + 3 * s, y, 1.5 * s, 0, TAU); }
  else { ctx.moveTo(x - 5 * s, y + 3 * s); ctx.lineTo(x - 5 * s, y - 5 * s); ctx.moveTo(x, y + 3 * s); ctx.lineTo(x, y - 3 * s); ctx.moveTo(x + 5 * s, y + 3 * s); ctx.lineTo(x + 5 * s, y - 6 * s); }
}
function drawGame(ctx, G) {
  if (!G || !view.visible(G.x - 200, G.x + 200)) return;
  const warm = learn.warm(G.tr), hue = warm ? AMBER : G.hue, a = 0.55 + 0.45 * G.flash;
  // field: two small posts and a faint ground line
  for (const s of [-1, 1]) { const px = G.x + s * 175, py = ground(px); ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py - 22); glow(ctx, hue, 0.4, 1.4); }
  if (G.goal === 'can' || G.goal === 'yuva') {
    const T = G.T, b = G.ball;
    ctx.beginPath();
    if (G.goal === 'can') { ctx.moveTo(T.x, T.y - T.r - 40); ctx.lineTo(T.x, T.y - T.r); glow(ctx, hue, 0.35, 1); ctx.beginPath(); ctx.moveTo(T.x - T.r, T.y + 4); ctx.quadraticCurveTo(T.x - T.r, T.y - T.r * 1.3, T.x, T.y - T.r); ctx.quadraticCurveTo(T.x + T.r, T.y - T.r * 1.3, T.x + T.r, T.y + 4); ctx.closePath(); }
    else { ctx.moveTo(T.x - T.r, T.y - 10); ctx.quadraticCurveTo(T.x - T.r, T.y + 8, T.x, T.y + 8); ctx.quadraticCurveTo(T.x + T.r, T.y + 8, T.x + T.r, T.y - 10); }
    glow(ctx, hue, 0.6 + 0.4 * T.f, 1.8 + 2 * T.f);
    if (T.f > 0.05) { ctx.beginPath(); ctx.arc(T.x, T.y, T.r + 30 * (1 - T.f), 0, TAU); glow(ctx, hue, T.f * 0.6, 1.2); }
    if (b.hide <= 0) { ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, TAU); glow(ctx, warm ? AMBER : (G.hue + 180) % 360, 0.9, 1.8); }
  } else if (G.goal === 'topla') {
    for (const s of G.stars) { const y = s.y + Math.sin(s.ph * 2) * 4; ctx.beginPath(); for (let k = 0; k < 10; k++) { const an = k / 10 * TAU - Math.PI / 2 + s.ph * 0.5, r = k % 2 ? 2.6 : 6.5; ctx.lineTo(s.x + Math.cos(an) * r, y + Math.sin(an) * r); } ctx.closePath(); glow(ctx, warm ? AMBER : 52, s.a * 0.9, 1.4); }
  } else if (G.goal === 'saklambac') {
    for (const s of G.spots) { ctx.beginPath(); ctx.moveTo(s.x - 24, s.y + 12); ctx.quadraticCurveTo(s.x - 20, s.y - 16, s.x - 4, s.y - 10); ctx.quadraticCurveTo(s.x + 6, s.y - 24, s.x + 16, s.y - 8); ctx.quadraticCurveTo(s.x + 28, s.y - 4, s.x + 24, s.y + 12); glow(ctx, warm ? AMBER : (G.hue + 120) % 360, 0.45 + 0.55 * s.f, 1.5 + s.f * 2); }
  } else if (G.pads) {
    G.pads.forEach((p, d) => { ctx.beginPath(); ctx.moveTo(p.x - 12, p.y); ctx.lineTo(p.x + 12, p.y); glow(ctx, warm ? AMBER : G.hue + d * 14, 0.4 + 0.6 * p.f, 1.6 + 2 * p.f); });
  }
  void a;
}

// ---------------------------------------------------------------- fireworks and rings
function rocket(x, gy, hue, big) {
  if (S.rk.length > 6) return;
  S.rk.push({ x, y: gy - 20, vx: (Math.random() - 0.5) * 50, vy: -(430 + Math.random() * 170) * (big ? 1.15 : 1), hue, big, shape: S.fest.fw.shape, py: gy });
}
function explode(r) {
  const n = r.big ? 28 : 18, sh = r.shape, warmT = S.fest.fw;
  for (let i = 0; i < n && S.sp.length < 260; i++) {
    const an = i / n * TAU + Math.random() * 0.2;
    let v = sh === 'sogut' ? 130 + Math.random() * 50 : sh === 'yildiz' ? (i % 2 ? 110 : 260) : 220 + Math.random() * 40;
    if (r.big) v *= 1.25;
    const L = sh === 'sogut' ? 2.4 : 1.4;
    S.sp.push({ x: r.x, y: r.y, vx: Math.cos(an) * v, vy: Math.sin(an) * v, life: L, L, hue: r.hue + (Math.random() - 0.5) * 30, g: sh === 'sogut' ? 70 : 140 });
  }
  sound('hit', r.hue, r.big ? 0.35 : 0.2, r.x);
  learn.event('kultur:isik', { 'kultur:senlik': 0.3 }, warmT);
}
function stepFx(dt) {
  for (let i = S.rk.length - 1; i >= 0; i--) { const r = S.rk[i]; r.vy += 300 * dt; r.x += r.vx * dt; r.y += r.vy * dt; if (r.vy > -70) { S.rk.splice(i, 1); explode(r); } }
  const sp = S.sp; let j = 0;
  for (let i = 0; i < sp.length; i++) { const p = sp[i]; p.life -= dt; if (p.life <= 0) continue; const d = Math.exp(-dt * 0.9); p.vx *= d; p.vy = p.vy * d + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; sp[j++] = p; }
  sp.length = j;
  const rg = S.rings; j = 0;
  for (let i = 0; i < rg.length; i++) { const q = rg[i]; q.life -= dt * 0.9; q.r += dt * 50; if (q.life > 0) rg[j++] = q; }
  rg.length = j; if (rg.length > 24) rg.splice(0, rg.length - 24);
  // scheduled notes
  for (let i = S.notes.length - 1; i >= 0; i--) { const n = S.notes[i]; if (W.t >= n.at) { S.notes.splice(i, 1); sound('note', n.hue, n.s ?? 0.6, n.x, { deg: n.deg, len: n.len ?? 0.4, vel: n.vel ?? 0.8 }); S.rings.push({ x: n.x, y: n.y, r: 4, life: 1, hue: n.hue + n.deg * 14 }); } }
}
function drawFx(ctx) {
  const fw = learn.warm(S.fest.fw);
  for (const r of S.rk) { if (!view.visible(r.x - 20, r.x + 20)) continue; ctx.beginPath(); ctx.moveTo(r.x, r.y); ctx.lineTo(r.x - r.vx * 0.06, r.y - r.vy * 0.06); glow(ctx, fw ? AMBER : r.hue, 0.8, 1.4); }
  for (const p of S.sp) {
    const a = clamp(p.life / p.L, 0, 1), h = fw ? AMBER : p.hue;
    ctx.beginPath(); ctx.moveTo(p.x - p.vx * 0.12, p.y - p.vy * 0.12); ctx.lineTo(p.x, p.y);
    ctx.strokeStyle = hsla(h, 95, 60, a * 0.25); ctx.lineWidth = 4; ctx.stroke();
    ctx.strokeStyle = hsla(h, 95, 80, a); ctx.lineWidth = 1.6; ctx.stroke();
  }
  for (const q of S.rings) { if (!view.visible(q.x - q.r, q.x + q.r)) continue; ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, TAU); ctx.strokeStyle = hsla(q.hue, 90, 70, q.life * 0.45); ctx.lineWidth = 1.2; ctx.stroke(); }
}

// ---------------------------------------------------------------- activities
const blocked = () => playing || !!S.cur;
// the camera looks at our game instead of only at the creature (released only if still ours)
function setCam(x, y) { if (playing) return; if (!S.cam || BT.camTarget !== S.cam) { S.cam = { x, y }; BT.camTarget = S.cam; } S.cam.x = x; S.cam.y = y; }
function clearCam() { if (S.cam && BT.camTarget === S.cam) BT.camTarget = null; S.cam = null; }
function festPlace() {
  let n = null; try { n = BT.build?.nest?.(); } catch (_) { n = null; }
  let x0 = n ? (n.x ?? n[0]) : null;
  if (!Number.isFinite(x0)) x0 = BT.land?.center?.('koy');
  if (!Number.isFinite(x0)) return C().x;
  // the village square: the freest ground beside the nest
  let best = x0, bb = Infinity;
  for (const d of [0, 230, -230, 340, -340]) {
    let b = 0; try { b = BT.land?.busy?.(x0 + d - 110, x0 + d + 110, 'culture') || 0; } catch (_) { b = 0; }
    b += Math.abs(d) * 0.05 + (BT.terrain?.isWater?.(x0 + d, ground(x0 + d) - 2) ? 999 : 0);
    if (b < bb) { bb = b; best = x0 + d; }
  }
  return best;
}
function gamePlace() {
  const o = BT.land?.center?.('oyun');
  return Number.isFinite(o) ? o + 330 : C().x;
}

// the creature and its kids play a loved game together, in the playground
const actOyun = {
  id: 'kultur.oyun', prior: 0.1, tags: ['oyun', 'sosyal'], maxTime: 42,
  score() {
    if (blocked() || !S.trad.length) return 0;
    if (!kids().some(k => freeKid(k, false))) return 0;
    const best = Math.max(...S.trad.map(t => t.love + t.src));
    return (0.4 + 0.2 * Math.min(4, best)) * (0.6 + 0.6 * learn.on('kultur:oyun', 0.2, 0)) * (night() ? 0.35 : 1);
  },
  start(c) {
    if (blocked()) return null;
    const t = pickTrad(); if (!t) return null;
    const s = { kind: 'oyun', t: 0, ph: 'git', tr: t, x: gamePlace(), G: null, kids: [] };
    s.kids = takeKids(s, 3, s.x, false);
    if (!s.kids.length) return null;
    S.cur = s; c.mode = 'fly';
    return s;
  },
  update(s, dt) {
    if (playing) return true;
    s.t += dt;
    const c = C();
    if (s.ph === 'git') {
      const gy = ground(s.x), there = c.flyTo(s.x, gy - 140, dt, 0.9);
      s.kids.forEach((k, i) => { k.style = 'float'; k.tx = s.x + (i - 1) * 40; k.ty = gy - 50; k.spd = 280; });
      if (Math.abs(c.x - s.x) < 300) setCam(s.x, gy - 330);
      if ((there && s.kids.every(k => Math.abs(k.x - s.x) < 120)) || s.t > 9) {
        const P = [mkP(c, true, 0.8), ...s.kids.map(k => mkP(k, false, knows(k, s.tr) ? 0.75 : 0.35))];
        s.G = makeGame(s.tr, s.x, P); s.ph = 'oyna'; s.t = 0;
      }
      return false;
    }
    s.kids = s.kids.filter(k => alive(k) && k.lock === s);
    if (!s.kids.length && s.ph === 'oyna') return true;
    s.G.players = s.G.players.filter(p => p.isC || s.kids.includes(p.o));
    stepGame(s.G, dt); setCam(s.x, s.G.gy - 330);
    return s.t > 26;
  },
  end(s) { freeKids(s); clearCam(); s.tr.pl++; if (S.cur === s) S.cur = null; }
};

// the creature teaches a loved game to a kid; a kid that learns it plays it on its own later
const actOgret = {
  id: 'kultur.ogret', prior: 0.12, tags: ['sosyal', 'oyun'], maxTime: 34,
  score() {
    if (blocked() || night()) return 0;
    const ts = S.trad.filter(t => t.love + t.src >= 1);
    if (!ts.length) return 0;
    const ok = kids().some(k => freeKid(k, false) && (k.grow ?? 1) > 0.15 && ts.some(t => !knows(k, t)));
    return ok ? 0.7 + 0.5 * learn.on('kultur:ogret', 0.2, 0.1) : 0;
  },
  start(c) {
    if (blocked()) return null;
    const ts = S.trad.filter(t => t.love + t.src >= 1);
    const cand = kids().filter(k => freeKid(k, false) && (k.grow ?? 1) > 0.15 && ts.some(t => !knows(k, t)));
    const k0 = cand.sort((a, b) => Math.abs(a.x - c.x) - Math.abs(b.x - c.x))[0]; if (!k0) return null;
    const t = pickTrad(ts.filter(q => !knows(k0, q))); if (!t) return null;
    const s = { kind: 'ogret', t: 0, ph: 'gel', tr: t, kids: [], tries: 0, x: k0.x };
    s.kids = takeKids(s, 1, k0.x, false, k => k === k0);
    if (!s.kids.length) return null;
    s.kid = s.kids[0]; S.cur = s; c.mode = 'fly';
    return s;
  },
  update(s, dt) {
    if (playing) return true;
    const c = C(), k = s.kid; s.t += dt;
    if (!alive(k) || k.lock !== s) return true;
    const gy = ground(s.x);
    if (s.ph !== 'gel') setCam(s.x - 40, gy - 330);
    if (s.ph === 'gel') {
      const there = c.flyTo(s.x + 30, gy - 110, dt, 0.8);
      k.style = 'float'; k.tx = s.x - 150; k.ty = gy - 40; k.spd = 160; k.lookAt = c;
      if ((there && Math.abs(k.x - (s.x - 150)) < 40) || s.t > 4) { s.ph = 'goster'; s.t = 0; s.G = makeGame(s.tr, s.x, [mkP(c, true, 0.9)]); }
    } else if (s.ph === 'goster') {
      stepGame(s.G, dt);
      k.style = 'float'; k.tx = s.x - 185; k.ty = gy - 40 + Math.sin(s.t * 3) * 4; k.spd = 120; k.lookAt = c;
      if (s.t > (s.tries ? 5 : 8)) { s.ph = 'dene'; s.t = 0; s.kp = mkP(k, false, 0.45 + 0.15 * s.tries); s.G = makeGame(s.tr, s.x, [s.kp]); s.G.held = 0; }
    } else if (s.ph === 'dene') {
      stepGame(s.G, dt);
      c.flyTo(s.x - 160, gy - 150 + Math.sin(s.t * 2) * 10, dt, 0.5);
      learn.event('kultur:ogret:' + k.id, { 'kultur:ogret': 0.5 }, k);
      if (s.t > 8 || s.kp.score >= 2) {
        s.ok = s.kp.score >= 1 || s.G.held > 0.4 || Math.random() < 0.3;
        s.ph = 'sonuc'; s.t = 0;
        if (s.ok) { learnGame(k, s.tr, 1); express('joy', 1); } else { s.tries++; express('curious', 0.5); }
      }
    } else {
      if (s.ok) { c.flyTo(k.x + Math.cos(s.t * 4) * 40, k.y - 30 + Math.sin(s.t * 4) * 30, dt, 0.8); k.style = 'float'; k.tx = k.x; k.ty = gy - 40 - Math.abs(Math.sin(s.t * 6)) * 30; k.spd = 200; }
      else { c.flyTo(k.x + 30, k.y - 40, dt, 0.5); }
      if (s.t > 2.2) { if (s.ok || s.tries >= 2) return true; s.ph = 'goster'; s.t = 0; s.G = makeGame(s.tr, s.x, [mkP(c, true, 0.9)]); }
    }
    return false;
  },
  end(s) { freeKids(s); clearCam(); if (S.cur === s) S.cur = null; }
};

// the festival: a ring dance, the creature's loved melody, light bursting in the sky
function slotPos(s, mv, i, N, t) {
  let a = i / N * TAU + s.rot, r = s.R, dy = 0;
  const sp = mv.sp;
  if (mv.m === 'zipla') dy = -Math.abs(Math.sin(t * sp * 3 + (i % 2) * 0.4)) * 30;
  else if (mv.m === 'dalga') dy = -Math.max(0, Math.sin(t * sp * 3 - i / N * TAU * 2)) * 38;
  else if (mv.m === 'nefes') r *= 1 + 0.35 * Math.sin(t * sp * 2.2);
  else if (mv.m === 'yuksel') dy = -(0.5 - 0.5 * Math.cos(t * sp * 1.6)) * 80;
  else if (mv.m === 'capraz') { r *= 1 + (i % 2 ? 1 : -1) * 0.45 * Math.sin(t * sp * 2.4); a += (i % 2 ? 1 : -1) * Math.sin(t * sp) * 0.5; }
  return [s.x + Math.cos(a) * r, s.gy - 26 + Math.sin(a) * r * 0.28 + dy, Math.sin(a)];
}
const rotSpeed = mv => (mv.m === 'don' ? 1.1 : mv.m === 'yuksel' ? 0.45 : mv.m === 'dalga' ? 0.25 : 0.12) * mv.sp * mv.dir;
const actFest = {
  id: 'kultur.senlik', prior: 0.2, tags: ['sosyal', 'müzik'], maxTime: 70, keep: true,
  score() { return S.fest.want && !blocked() ? 8 : 0; },
  start(c) {
    if (blocked()) return null;
    ensureFest();
    const x = festPlace(), gy = ground(x);
    const s = { kind: 'senlik', t: 0, ph: 'topla', x, gy, kids: [], prog: S.fest.moves.slice(), mi: 0, mt: 0, rot: 0, lan: 0, ni: 0, nt: 1.2, fwT: 2, song: festNotes() };
    s.kids = takeKids(s, 6, x, true);
    s.N = Math.max(6, s.kids.length); s.R = 70 + 7 * s.N;
    s.slot = Array.from({ length: s.N }, () => ({ x, y: gy }));
    S.cur = s; S.fest.want = 0; S.fest.day = dayNo(); S.fest.last = W.age; S.fest.n++;
    c.mode = 'fly';
    emit('festival', { phase: 'start', x, kids: s.kids.length, moves: s.prog.map(m => m.m), why: S.fest.why });
    return s;
  },
  update(s, dt) {
    if (playing) return true;
    const c = C(), ch = cHue(); s.t += dt;
    s.kids = s.kids.filter(k => alive(k) && k.lock === s);
    s.lan = Math.min(1, s.lan + dt / 3);
    if (Math.abs(c.x - s.x) < 350) setCam(s.x, s.gy - 360);
    const mv = s.prog[Math.min(s.mi, s.prog.length - 1)] || { m: 'don', sp: 1, dir: 1, love: 0 };
    if (s.ph === 'topla') {
      c.flyTo(s.x, s.gy - 170, dt, 0.9);
      s.rot += dt * 0.2;
      for (let i = 0; i < s.N; i++) { const [x, y] = slotPos(s, { m: 'don', sp: 1, dir: 1 }, i, s.N, 0); s.slot[i].x = x; s.slot[i].y = y; }
      s.kids.forEach((k, i) => place(k, s.slot[i].x, s.slot[i].y, dt, 2.5));
      if (s.t > 5) { s.ph = 'dans'; s.t = 0; s.mt = 0; emit('festival', { phase: 'dance', x: s.x }); }
      return false;
    }
    // melody, one note at a time; the creature sways above the ring
    s.nt -= dt;
    if (s.nt <= 0 && s.song.length) {
      const n = s.song[s.ni % s.song.length]; s.ni++;
      const len = clamp((n[1] || 1) * 0.36, 0.15, 0.9);
      if ((n[2] ?? 1) > 0) { sound('note', ch, 0.8, s.x, { deg: n[0], len, vel: n[2] ?? 0.8 }); S.rings.push({ x: c.x, y: c.y, r: 8, life: 1, hue: ch + n[0] * 14 }); }
      s.nt = len + (s.ni % s.song.length === 0 ? 0.8 : 0);
    }
    c.flyTo(s.x + Math.sin(s.t * 1.3) * 46, s.gy - 175 + Math.cos(s.t * 2.6) * 22, dt, 0.5);
    learn.event('kultur:ezgi', { 'kultur:senlik': 0.3 }, S.fest.song);
    s.fwT -= dt;
    if (s.ph === 'dans') {
      s.mt += dt; s.rot += rotSpeed(mv) * dt;
      for (let i = 0; i < s.N; i++) { const [x, y] = slotPos(s, mv, i, s.N, s.mt); s.slot[i].x = x; s.slot[i].y = y; }
      s.kids.forEach((k, i) => place(k, s.slot[i].x, s.slot[i].y, dt, 7));
      learn.event('kultur:dans:' + s.mi, { 'kultur:senlik': 0.5, 'kultur:dans': 0.3 }, mv);
      if (s.fwT <= 0) { s.fwT = 1.6 + Math.random() * 1.6 - Math.min(0.9, S.fest.fw.love * 0.15); rocket(s.x + (Math.random() - 0.5) * s.R * 2, s.gy, pickOne([ch, ch + 40, ...s.kids.map(k => k.hue)]), false); }
      if (s.mt > 6.5) { s.mi++; s.mt = 0; if (s.mi >= s.prog.length) { s.ph = 'final'; s.t = 0; s.fin = s.prog.slice().sort((a, b) => b.love - a.love)[0]; emit('festival', { phase: 'finale', x: s.x }); } }
      return false;
    }
    // finale: the most loved move, everything bursts
    const fm = s.fin || mv;
    s.mt += dt; s.rot += rotSpeed(fm) * dt;
    for (let i = 0; i < s.N; i++) { const [x, y] = slotPos(s, fm, i, s.N, s.mt); s.slot[i].x = x; s.slot[i].y = y - Math.abs(Math.sin(s.t * 6 + i)) * 14; }
    s.kids.forEach((k, i) => place(k, s.slot[i].x, s.slot[i].y, dt, 7));
    learn.event('kultur:senlik', { 'kultur:senlik': 0.6 }, S.fest);
    if (s.fwT <= 0) { s.fwT = 0.3; rocket(s.x + (Math.random() - 0.5) * s.R * 2.4, s.gy, ch + (Math.random() - 0.5) * 120, Math.random() < 0.5); }
    return s.t > 4.5;
  },
  end(s) { freeKids(s); clearCam(); if (S.cur === s) S.cur = null; evolveFest(s); emit('festival', { phase: 'end', x: s.x }); }
};
// the festival's form evolves: loved moves stay, unloved ones are replaced
function evolveFest(s) {
  const F = S.fest;
  const got = s.prog.reduce((a, m) => a + (m.love || 0), 0) + (F.song.love || 0) * 0.5;
  F.love = r2(F.love * 0.9 + got * 0.5);
  F.moves = s.prog.map(m => {
    if ((m.love || 0) < 0.3) return newMove(m.m);
    return { m: m.m, sp: r2(clamp(m.sp + (Math.random() - 0.5) * 0.1, 0.6, 1.6)), dir: m.dir, love: r2(m.love * 0.85) };
  });
  F.moves.sort((a, b) => b.love - a.love);   // loved moves open the next festival
  if ((F.song.love || 0) < 0.3) F.song = mutateSong(F.song); else F.song.love = r2(F.song.love * 0.85);
  if ((F.fw.love || 0) < 0.3) F.fw = { shape: pickOne(FW.filter(f => f !== F.fw.shape)), love: 0 }; else F.fw.love = r2(F.fw.love * 0.85);
  ensureFest();
}

// morning ritual: rising up to greet the sun
const actSelam = {
  id: 'kultur.selam', prior: 0.15, tags: ['sosyal', 'müzik'], maxTime: 16, keep: true,
  score(c) { return sunDue() && !blocked() && c.mode !== 'sleep' ? 3 + S.rit.sun.love : 0; },
  start(c) {
    if (blocked()) return null;
    const s = { kind: 'selam', t: 0, x: c.x, gy: ground(c.x), T: 6 + 1.5 * Math.min(3, S.rit.sun.love), kids: [] };
    s.kids = takeKids(s, 3, c.x, false);
    S.cur = s; S.rit.sun.day = dayNo(); S.rit.sun.n++; c.mode = 'fly';
    const h = cHue(), up = S.rit.sun.love > 1 ? [0, 2, 4, 7] : [0, 2, 4];
    up.forEach((d, i) => S.notes.push({ at: W.t + 1.6 + i * 0.55, deg: d, len: 0.5, hue: h, x: c.x, y: s.gy - 330 }));
    emit('ritual', { kind: 'selam', x: c.x });
    return s;
  },
  update(s, dt) {
    if (playing) return true;
    const c = C(); s.t += dt;
    c.flyTo(s.x, s.gy - 330 + Math.sin(s.t * 1.5) * 8, dt, 0.45);
    c.heading = lerp(c.heading, -Math.PI / 2 - 0.5, Math.min(1, dt * 2));
    s.kids = s.kids.filter(k => alive(k) && k.lock === s);
    s.kids.forEach((k, i) => place(k, s.x + (i - (s.kids.length - 1) / 2) * 28, s.gy - 40 - Math.min(1, s.t / 3) * 90 - Math.sin(s.t * 2 + i) * 6, dt, 2.5));
    learn.event('kultur:selam', { 'kultur:selam': 0.6 }, S.rit.sun);
    return s.t > s.T;
  },
  end(s) { freeKids(s); if (S.cur === s) S.cur = null; }
};
function sunDue() { const p = skyPhase(); return p != null && p > 0.23 && p < 0.36 && S.rit.sun.day !== dayNo(); }

// a birth is celebrated: the creature circles the newborn, the others hop around it
const actKutla = {
  id: 'kultur.kutla', prior: 0.15, tags: ['sosyal'], maxTime: 12, keep: true,
  score(c) { return S.kutla && W.t < S.kutla.until && !blocked() && c.mode !== 'sleep' ? 5 : 0; },
  start(c) {
    if (blocked() || !S.kutla) return null;
    const nb = kids().find(k => k.id === S.kutla.id);
    const x = nb ? nb.x : S.kutla.x;
    const s = { kind: 'kutla', t: 0, x, gy: ground(x), nb, kids: [] };
    s.kids = takeKids(s, 5, x, false);
    S.cur = s; S.kutla = null; c.mode = 'fly';
    emit('ritual', { kind: 'kutla', x });
    return s;
  },
  update(s, dt) {
    if (playing) return true;
    const c = C(); s.t += dt;
    const cx = s.nb && alive(s.nb) ? s.nb.x : s.x, cy = s.nb && alive(s.nb) ? s.nb.y : s.gy - 20;
    c.flyTo(cx + Math.cos(s.t * 2.2) * 70, cy - 50 + Math.sin(s.t * 2.2) * 36, dt, 0.9);
    s.kids = s.kids.filter(k => alive(k) && k.lock === s);
    const others = s.kids.filter(k => k !== s.nb), n = Math.max(1, others.length);
    others.forEach((k, i) => { const a = i / n * TAU + s.t * 0.8; place(k, cx + Math.cos(a) * 55, s.gy - 20 + Math.sin(a) * 14 - Math.abs(Math.sin(s.t * 5 + i)) * 26, dt, 5); });
    learn.event('kultur:kutla', { 'kultur:kutla': 0.6 }, S.rit.birth);
    if (Math.random() < dt * 1.2) rocket(cx + (Math.random() - 0.5) * 120, s.gy, s.nb?.hue ?? cHue(), false);
    return s.t > 7;
  },
  end(s) { freeKids(s); if (S.cur === s) S.cur = null; }
};

// ---------------------------------------------------------------- kids' own games (no creature needed)
function trySolo() {
  if (playing || S.cur || S.solo || !S.trad.length) return false;
  const camX = view.cam.x;
  const cands = kids().filter(k => freeKid(k, false) && Math.abs(k.x - camX) < 320 && S.know[k.id] && S.trad.some(t => knows(k, t)));
  if (!cands.length) return false;
  const k = pickOne(cands);
  const t = pickTrad(S.trad.filter(q => knows(k, q))); if (!t) return false;
  const mate = kids().filter(q => q !== k && freeKid(q, false) && Math.abs(q.x - k.x) < 260).sort((a, b) => Math.abs(a.x - k.x) - Math.abs(b.x - k.x))[0];
  const ks = mate ? [k, mate] : [k];
  for (const q of ks) { q.state = 'kultur'; q.think = 99; q.sleep = false; }
  const x = clamp(k.x, camX - 120, camX + 120);
  S.solo = { kids: ks, tr: t, G: makeGame(t, x, ks.map(q => mkP(q, false, knows(q, t) ? 0.75 : 0.35))), teacher: k };
  emit('tradition', { phase: 'play', key: t.k, id: k.id });
  return true;
}
function endSolo(done) {
  const so = S.solo; if (!so) return;
  S.solo = null;
  if (done) {
    so.tr.pl++;
    // a grown kid passes the game on to the one it played with
    for (const q of so.kids) if (q !== so.teacher && alive(q) && !knows(q, so.tr) && (so.teacher.grow ?? 1) > 0.35 && Math.random() < 0.4 + (so.G.held > 0.5 ? 0.45 : 0)) learnGame(q, so.tr, (S.know[so.teacher.id]?.[so.tr.k] ?? 1) + 1);
  }
  freeKids({ kids: so.kids });
}
function stepSolo(dt) {
  const so = S.solo; if (!so) return;
  if (playing || so.kids.some(k => !alive(k) || k.state !== 'kultur' || k.lock)) { endSolo(false); return; }
  for (const k of so.kids) k.think = 99;
  learn.event('kultur:solo:' + so.tr.k, { 'kultur:oyun': 0.4 }, so.tr);
  stepGame(so.G, dt);
  if (so.G.t > 16) endSolo(true);
}

// ---------------------------------------------------------------- housekeeping: when festivals and rituals are due
function festPeriod() { return S.fest.love > 4 ? 1 : 2; }
function wantFest(why) { if (S.fest.want) return; S.fest.want = 1; S.fest.why = why; S.fest.wantT = 0; }
function housekeeping() {
  syncTrad();
  // forget kids that are gone (became stars)
  if (BT.kin) { const ids = new Set(kids().map(k => String(k.id))); for (const id in S.know) if (!ids.has(id)) delete S.know[id]; }
  const nt = night();
  if (nt && dayNo() - S.fest.day >= festPeriod()) wantFest('gece');
  if (!nt && S.fest.want && S.fest.why === 'gece') S.fest.want = 0;   // the night passed: next night
  S.rw = S.rw.filter(t => W.t - t < 40);
  if (S.rw.length >= 6 && W.age - S.fest.last > 300) { wantFest('sevgi'); S.rw.length = 0; }
}
function canInterrupt(c) {
  const cur = c.activity;
  if (!cur) return true;
  if (cur.a.keep || cur.a.id.startsWith('kultur.')) return false;
  return cur.t > 2;
}
function forceRun(a) {
  const c = C();
  if (playing || S.cur || c.mode === 'sleep' || !canInterrupt(c)) return false;
  BT.stopActivity();
  return BT.runActivity(a);
}

// ---------------------------------------------------------------- draw: the festival ground, lanterns, sun rays
function drawFest(ctx, s) {
  if (!view.visible(s.x - s.R - 60, s.x + s.R + 60)) return;
  const mv = s.ph === 'final' ? (s.fin || s.prog[0]) : s.prog[Math.min(s.mi, s.prog.length - 1)];
  const warm = mv && learn.warm(mv), ch = cHue(), hue = warm ? AMBER : ch;
  // the dance floor: an ellipse of light on the ground
  ctx.beginPath(); ctx.ellipse(s.x, s.gy - 26, s.R, s.R * 0.28, 0, 0, TAU); glow(ctx, hue, 0.55 * s.lan, 1.4);
  ctx.beginPath(); ctx.ellipse(s.x, s.gy - 26, s.R * 0.35, s.R * 0.1, 0, 0, TAU); glow(ctx, hue, 0.3 * s.lan, 1);
  // empty places in the ring are lanterns that dance too
  for (let i = s.kids.length; i < s.N; i++) {
    const p = s.slot[i]; if (!p) continue;
    const y = lerp(s.gy, p.y, s.lan);
    ctx.beginPath(); ctx.moveTo(p.x, y - 10); ctx.lineTo(p.x + 7, y); ctx.lineTo(p.x, y + 10); ctx.lineTo(p.x - 7, y); ctx.closePath();
    glow(ctx, warm ? AMBER : ch + i * 25, 0.9 * s.lan, 1.8);
    ctx.beginPath(); ctx.arc(p.x, y, 2, 0, TAU); ctx.fillStyle = hsla(warm ? AMBER : ch + i * 25, 95, 85, 0.9 * s.lan); ctx.fill();
  }
  // the culture's emblems: every tradition hangs above the ring, brighter the further it was passed on
  const T = S.trad, n = T.length;
  T.forEach((t, i) => { const x = s.x + (i - (n - 1) / 2) * 30, y = s.gy - 260 - Math.sin(W.t + i) * 4; emblem(ctx, t.goal, x, y, 1); glow(ctx, learn.warm(t) ? AMBER : t.hue, (0.35 + 0.12 * Math.min(4, t.chain + t.n * 0.3)) * s.lan, 1.2); });
}
function drawSelam(ctx, s) {
  const c = C(), k = clamp(s.t / 2.5, 0, 1) * clamp((s.T - s.t) / 1.5, 0, 1);
  if (k <= 0) return;
  const warm = learn.warm(S.rit.sun), hue = warm ? AMBER : 45, rays = 7 + 2 * Math.min(4, Math.floor(S.rit.sun.love));
  ctx.beginPath();
  for (let i = 0; i < rays; i++) {
    const a = -Math.PI / 2 + (i / (rays - 1) - 0.5) * 1.9 + Math.sin(W.t * 0.7) * 0.05, r0 = 26, r1 = 26 + (60 + 30 * Math.sin(W.t * 2 + i)) * k;
    ctx.moveTo(c.x + Math.cos(a) * r0, c.y + Math.sin(a) * r0); ctx.lineTo(c.x + Math.cos(a) * r1, c.y + Math.sin(a) * r1);
  }
  glow(ctx, hue, 0.7 * k, 1.3);
}

// ---------------------------------------------------------------- module
const warmTargets = () => [...S.trad, ...S.fest.moves, ...(S.cur?.prog || []), S.fest.song, S.fest.fw, S.fest, S.rit.sun, S.rit.birth];
for (const a of [actOyun, actOgret, actFest, actSelam, actKutla]) BT.addActivity(a);
BT.register({
  name: 'culture', order: 88, layers: ['toys', 'fx'],
  init(data, opts) {
    S.trad = []; S.know = {}; S.solo = null; S.cur = null; S.rk.length = 0; S.sp.length = 0; S.rings.length = 0;
    const d = data && data.v === 1 ? data : null;
    if (d) {
      if (Array.isArray(d.trad)) for (const t of d.trad.slice(0, 6)) if (t && t.k && t.goal) S.trad.push({ love: 0, src: 0, n: 0, chain: 0, gen: 0, born: 0, pl: 0, hue: 190, ...t });
      if (d.know && typeof d.know === 'object') for (const id in d.know) if (d.know[id] && typeof d.know[id] === 'object') S.know[id] = { ...d.know[id] };
      const f = d.fest || {};
      Object.assign(S.fest, { day: f.day | 0, n: f.n | 0, love: +f.love || 0, last: Number.isFinite(f.last) ? f.last : -1e9,
        moves: Array.isArray(f.moves) ? f.moves.filter(m => m && MOVES.includes(m.m)).map(m => ({ m: m.m, sp: +m.sp || 1, dir: m.dir < 0 ? -1 : 1, love: +m.love || 0 })) : [],
        song: f.song && Array.isArray(f.song.n) ? { n: f.song.n.filter(Array.isArray).slice(0, 10), love: +f.song.love || 0 } : null,
        fw: f.fw && FW.includes(f.fw.shape) ? { shape: f.fw.shape, love: +f.fw.love || 0 } : null });
      const r = d.rit || {};
      S.rit.sun = { love: +r.sun?.love || 0, n: r.sun?.n | 0, day: Number.isFinite(r.sun?.day) ? r.sun.day : -1 };
      S.rit.birth = { love: +r.birth?.love || 0, n: r.birth?.n | 0 };
    } else S.fest.day = dayNo() - (opts?.seeded ? 1 : 0);
    ensureFest();
    BT.bus.on('reward', () => S.rw.push(W.t));
    BT.bus.on('birth', e => {
      if (!e) return;
      const x = Number.isFinite(e.x) ? e.x : C().x, gy = ground(x), h = Number.isFinite(e.hue) ? e.hue : cHue();
      S.rit.birth.n++;
      rocket(x - 40, gy, h, false); rocket(x + 40, gy, cHue(), false);
      [0, 2, 4, 7].forEach((dg, i) => S.notes.push({ at: W.t + 0.4 + i * 0.22, deg: dg, len: 0.3, hue: h, x, y: gy - 60 - i * 10, s: 0.5 }));
      S.kutla = { id: e.id, x, until: W.t + 25 };
      if (kids().length >= 3 && W.age - S.fest.last > 300) wantFest('dogum');
    });
    BT.bus.on('day', e => { if (e?.night) housekeeping(); });
    BT.bus.on('wake', () => { if (sunDue() || (skyPhase() != null && skyPhase() < 0.45 && skyPhase() > 0.2 && S.rit.sun.day !== dayNo())) S.selamSoon = W.t + 3; });
  },
  update(dt) {
    let cur = null; try { cur = BT.play?.current?.(); } catch (_) { cur = null; }
    playing = !!cur;
    for (const o of warmTargets()) if (o && o._warm) o._warm = Math.max(0, o._warm - dt * 1.5);
    stepFx(dt);
    S.hk -= dt;
    if (S.hk <= 0) {
      S.hk = 1; housekeeping();
      const c = C();
      if (S.fest.want) {
        S.fest.wantT += 1;
        // a festival night: if it fell asleep, it wakes up for it
        if (c.mode === 'sleep' && S.fest.wantT > 20 && !playing && !S.cur && !(c.activity?.a?.keep)) { BT.stopActivity(); c.mode = 'fly'; }
        forceRun(actFest);
      } else if (sunDue() && (!c.activity || (S.selamSoon && W.t > S.selamSoon))) { S.selamSoon = 0; forceRun(actSelam); }
      else if (S.kutla && W.t < S.kutla.until && !c.activity?.a?.id?.startsWith('soy.')) forceRun(actKutla);
      if (S.kutla && W.t > S.kutla.until) S.kutla = null;
      S.soloT -= 1;
      if (S.soloT <= 0) { S.soloT = 18 + Math.random() * 22 - Math.min(10, learn.on('kultur:oyun', 0.2, 0) * 10); trySolo(); }
    }
    stepSolo(dt);
  },
  draw(ctx, layer) {
    ctx.globalCompositeOperation = 'lighter';
    if (layer === 'toys') {
      if (S.solo) drawGame(ctx, S.solo.G);
      const s = S.cur;
      if (s && s.G && !playing) drawGame(ctx, s.G);
      if (s && s.kind === 'senlik') drawFest(ctx, s);
      return;
    }
    if (S.cur && S.cur.kind === 'selam') drawSelam(ctx, S.cur);
    drawFx(ctx);
  },
  save() {
    const F = S.fest;
    return {
      v: 1,
      trad: S.trad.map(t => ({ k: t.k, goal: t.goal, tool: t.tool, role: t.role, hue: Math.round(t.hue), love: r2(t.love), src: r2(t.src), n: t.n, chain: t.chain, gen: t.gen, born: t.born, pl: t.pl })),
      know: S.know,
      fest: { day: F.day, n: F.n, love: r2(F.love), last: Math.round(F.last), moves: F.moves.map(m => ({ m: m.m, sp: m.sp, dir: m.dir, love: r2(m.love) })), song: { n: F.song.n, love: r2(F.song.love) }, fw: { shape: F.fw.shape, love: r2(F.fw.love) } },
      rit: { sun: { love: r2(S.rit.sun.love), n: S.rit.sun.n, day: S.rit.sun.day }, birth: { love: r2(S.rit.birth.love), n: S.rit.birth.n } }
    };
  }
});

// ---------------------------------------------------------------- API
BT.culture = {
  traditions: () => S.trad.map(t => ({ key: t.k, goal: t.goal, tool: t.tool, role: t.role, hue: t.hue, love: r2(t.love), src: r2(t.src), learners: t.n, chain: t.chain, gen: t.gen, played: t.pl,
    knownBy: Object.keys(S.know).filter(id => t.k in S.know[id]).map(Number) })),
  know: id => ({ ...(S.know[id] || {}) }),
  festival: () => ({ active: S.cur?.kind === 'senlik' ? S.cur.ph : null, want: !!S.fest.want, why: S.fest.why, day: S.fest.day, n: S.fest.n, love: r2(S.fest.love),
    moves: S.fest.moves.map(m => ({ ...m, _warm: undefined })), shape: S.fest.fw.shape, period: festPeriod() }),
  rituals: () => ({ sun: { ...S.rit.sun, _warm: undefined }, birth: { ...S.rit.birth, _warm: undefined } }),
  current: () => (S.cur ? { kind: S.cur.kind, ph: S.cur.ph, goal: S.cur.G?.goal, kids: S.cur.kids?.length || 0 } : S.solo ? { kind: 'solo', goal: S.solo.G.goal, kids: S.solo.kids.length } : null),
  // debug: 'senlik' | 'selam' | 'oyun' | 'ogret' | 'kutla' | 'solo'
  start(kind) {
    if (kind === 'senlik') { wantFest('debug'); return forceRun(actFest); }
    if (kind === 'selam') { S.rit.sun.day = -1; const c = C(); if (playing || S.cur || c.mode === 'sleep') return false; BT.stopActivity(); return BT.runActivity(actSelam); }
    if (kind === 'kutla') { const k = kids()[kids().length - 1]; S.kutla = { id: k?.id, x: k?.x ?? C().x, until: W.t + 25 }; return forceRun(actKutla); }
    if (kind === 'solo') { S.soloT = 0; return trySolo(); }
    syncTrad();
    const a = kind === 'ogret' ? actOgret : actOyun;
    if (!(a.score(C()) > 0)) return false;
    return forceRun(a);
  },
  _S: S
};
})();
