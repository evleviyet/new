/* Basılı Tut — Yabancı (stranger.js)
   Every 2–4 game days, in daylight, a stranger creature comes in from the edge of the world.
   The creature notices it (surprise, then curiosity), they approach, the stranger copies its moves,
   then they do something together (chase in the air, a toy, a duet, a spin dance). Before it goes it
   leaves something real: a seed (garden), a small object that stays, or a melody the creature hums later.
   Holding while they are together loves the stranger; loved strangers come back more often (max 3 known).
   API: BT.stranger = { current(), known(), debug: { arrive() } }. Bus: 'stranger' {phase, id, x, y, hue, known}. */
(function () {
'use strict';
const BT = window.BT;
if (!BT || !BT.register) { console.error('stranger.js: core.js missing'); return; }
const { clamp, lerp, U, hsla, mulberry32, softPick } = BT.util;
const TAU = Math.PI * 2, DAY = 360, L = BT.learn, C = BT.creature;
const ALLG = ['hiz', 'donus', 'titresimF', 'titresimA', 'nabiz', 'renk', 'renkKayma', 'iz', 'kol', 'kolBoy', 'donme', 'kivrim', 'kuyruk', 'kivilcim', 'yildiz', 'goz', 'ses', 'yanip'];
const KINDS = ['kovala', 'oyuncak', 'duet', 'dans'];
const WARM_RENK = 2 * (190 / 360) - 1;      // drawMini hue -> orange
const MAXOBJ = 8, MAXKNOWN = 3, MAXMEL = 3;

const S = { next: 0, nid: 1, known: [], objs: [], mel: [], cur: null, seed: null, rings: [], hum: null, humT: 60, oid: 1 };
const fin = v => typeof v === 'number' && isFinite(v);
const ground = x => { try { const h = BT.terrain?.heightAt?.(x); return fin(h) ? h : 0; } catch (_) { return 0; } };
const isWater = x => { try { return BT.terrain?.waterAt?.(x) != null; } catch (_) { return false; } };
const night = () => { try { return !!BT.sky?.isNight?.(); } catch (_) { return false; } };
const daylight = () => { try { return !night() && (BT.sky?.light?.() ?? 1) > 0.4; } catch (_) { return true; } };
const playerBusy = () => !!(BT.input?.owner || BT.away || (BT.play?.current?.()));
const normHue = h => ((h % 360) + 360) % 360;
const note = (deg, len, vel, x, hue, bell) => { try { BT.audio?.play?.('note', hue, 0.55, x, { deg, len, vel, bell: !!bell }); } catch (_) {} };
const express = (e, s, tg) => { try { BT.creatureLook?.express?.(e, s, tg); } catch (_) {} };
const lookAt = (x, y, d) => { try { BT.creatureLook?.lookAt?.(x, y, d); } catch (_) {} };
const burst = (x, y, h, n) => { try { BT.creatureLook?.burst?.(x, y, h, n); } catch (_) {} };
const emit = (n, d) => { try { BT.bus.emit(n, d); } catch (_) {} };
const halfW = () => { const v = BT.view; const w = (v?.right?.() ?? 240) - (v?.left?.() ?? -240); return fin(w) ? w / 2 : 240; };

// ---------------------------------------------------------------- who the stranger is
function rngOf(id) { return mulberry32((id * 7919 + (BT.world.seed | 0) * 31) | 0); }
function persOf(id) {
  const r = rngOf(id + 1000);
  return { shy: r(), play: r(), music: r(), spd: 0.7 + 0.6 * r(), bob: 0.5 + r() };
}
function melOf(id) {
  const r = rngOf(id + 2000), n = 5 + Math.floor(r() * 3), out = [];
  let d = Math.floor(r() * 5);
  for (let i = 0; i < n; i++) { out.push([d, [1, 1, 0.5, 1.5, 1][Math.floor(r() * 5)], +(0.6 + 0.4 * r()).toFixed(2)]); d = clamp(d + Math.round((r() * 2 - 1) * 3), -1, 8); }
  out[n - 1][1] = 2;
  return out;
}
function newGenes(id) {
  const r = rngOf(id), g = [], gs = () => { let a = 0; for (let i = 0; i < 3; i++) a += r() * 2 - 1; return a * 0.55; };
  const myRenk = L.gene('renk', 0.15);
  for (const n of ALLG) {
    let v;
    if (n === 'renk') { const off = (0.55 + 0.7 * r()) * (r() < 0.5 ? -1 : 1); v = myRenk + off; if (v > 1) v -= 2; if (v < -1) v += 2; }
    else if (['kuyruk', 'kivilcim', 'yildiz', 'goz', 'ses', 'yanip'].includes(n)) v = r() * 2 - 1;
    else v = gs();
    g.push(+clamp(v, -1, 1).toFixed(2));
  }
  const big = r() < 0.5, s = 16 * (big ? 1.2 + 0.3 * r() : 0.55 + 0.25 * r());
  return { g, s: +s.toFixed(1) };
}
function geneObj(arr) { const o = {}; ALLG.forEach((n, i) => { o[n] = arr[i] ?? 0; }); return o; }
function hueOf(go) {
  try { const p = BT.creatureLook?.pheno?.(go); if (p && fin(p.hue)) return normHue(p.hue); } catch (_) {}
  return normHue(360 * U(go.renk) + 200);
}

// ---------------------------------------------------------------- arrival
function pickVisitor() {
  const loved = S.known.filter(k => k);
  let maxL = 0; for (const k of loved) maxL = Math.max(maxL, k.l || 0);
  const pr = loved.length ? clamp(0.12 + 0.18 * maxL, 0.12, 0.85) : 0;
  if (loved.length && Math.random() < pr) return softPick(loved, k => 0.15 + (k.l || 0));
  return null;
}
function interval() {
  let maxL = 0; for (const k of S.known) maxL = Math.max(maxL, k.l || 0);
  return DAY * (2 + 2 * Math.random()) / (1 + 0.15 * Math.min(6, maxL));
}
let forced = null;   // debug: {kind, gift}
function arrive(force) {
  if (S.cur) return false;
  const rec = pickVisitor();
  let id, g, s, back = false;
  if (rec) { id = rec.id; g = rec.g; s = rec.s; back = true; }
  else { id = S.nid++; const ng = newGenes(id); g = ng.g; s = ng.s; }
  const genes = geneObj(g), warmG = Object.assign({}, genes, { renk: WARM_RENK, renkKayma: -1 });
  const side = Math.random() < 0.5 ? -1 : 1, hw = halfW();
  const x = C.x + side * (hw + 120), y = ground(x) - 220 - Math.random() * 140;
  S.cur = {
    id, g, s, genes, warmG, hue: hueOf(genes), pers: persOf(id), mel: melOf(id), back, rec,
    x, y, vx: 0, vy: 0, heading: side > 0 ? Math.PI : 0, side,
    ph: 'arrive', t: 0, wait: 0, noticed: false, kicked: false, love: 0, gotLove: 0, surprise: 0, joy: 0,
    trail: new Float32Array(20), tn: 0, tAcc: 0, humAcc: 2
  };
  S.next = BT.world.age + interval();
  emit('stranger', { phase: 'arrive', id, x, y, hue: S.cur.hue, known: back });
  return true;
}
function leave(cur) {
  if (!cur || cur.ph === 'leave') return;
  cur.ph = 'leave'; cur.t = 0;
  emit('stranger', { phase: 'leave', id: cur.id, x: cur.x, y: cur.y, hue: cur.hue, known: cur.back });
}
// remember the stranger once they have met (love grows live)
function remember(cur) {
  let rec = S.known.find(k => k.id === cur.id);
  if (!rec) {
    if (S.known.length >= MAXKNOWN) { let lo = S.known[0]; for (const k of S.known) if ((k.l || 0) < (lo.l || 0)) lo = k; S.known.splice(S.known.indexOf(lo), 1); }
    rec = { id: cur.id, g: cur.g, s: cur.s, l: 0, v: 0 };
    S.known.push(rec);
  }
  rec.v++; cur.rec = rec;
}

// ---------------------------------------------------------------- motion helpers
// critically damped spring toward (tx, ty) with a speed cap
function spring(o, tx, ty, dt, k, cap) {
  const w = Math.sqrt(k);
  o.vx += (k * (tx - o.x) - 2 * w * o.vx) * dt; o.vy += (k * (ty - o.y) - 2 * w * o.vy) * dt;
  const sp = Math.hypot(o.vx, o.vy); if (sp > cap) { o.vx *= cap / sp; o.vy *= cap / sp; }
  o.x += o.vx * dt; o.y += o.vy * dt;
  const g = ground(o.x) - (o.r || 12) - 3; if (o.y > g) { o.y = g; if (o.vy > 0) o.vy = 0; }
  if (sp > 25) { let d = Math.atan2(o.vy, o.vx) - o.heading; d = Math.atan2(Math.sin(d), Math.cos(d)); o.heading += d * Math.min(1, dt * 6); }
}
function drive(c, tx, ty, dt, k = 30, cap = 260) {
  c.mode = 'fly';
  if (!fin(c.vx)) c.vx = 0; if (!fin(c.vy)) c.vy = 0;
  spring(c, tx, ty, dt, k, cap);
}
function safeY(x, y, lo = 60) { const g = ground(x); return clamp(y, g - 460, g - lo); }

// ---------------------------------------------------------------- the stranger's own life (outside the meeting)
function updateStranger(cur, dt) {
  cur.t += dt;
  cur.surprise = Math.max(0, cur.surprise - dt * 0.8); cur.joy = Math.max(0, cur.joy - dt * 0.4);
  cur.tAcc += dt;
  if (cur.tAcc > 0.06) { cur.tAcc = 0; const i = (cur.tn % 10) * 2; cur.trail[i] = cur.x; cur.trail[i + 1] = cur.y; cur.tn++; }
  cur.r = cur.s;
  const t = BT.world.t, P = cur.pers, bob = Math.sin(t * 2.2 * P.bob + cur.id) * 10 * P.bob;
  if (cur.ph === 'arrive' || cur.ph === 'wait') {
    const dist = 110 + 140 * P.shy;
    const tx = C.x + cur.side * dist, ty = safeY(tx, Math.min(C.y, ground(tx) - 90) - 30 + bob);
    spring(cur, tx, ty, dt, 3, (cur.ph === 'arrive' ? 120 : 70) * P.spd);
    // the creature notices it as it comes into view
    if (!cur.noticed && Math.abs(cur.x - C.x) < halfW() + 20 && C.mode !== 'sleep') {
      cur.noticed = true;
      if (!C.activity || C.activity.a !== act) { express(cur.back ? 'joy' : 'surprise', cur.back ? 0.7 : 0.8, cur); express('curious', 0.7); }
      lookAt(cur.x, cur.y, 3);
    }
    if (cur.ph === 'arrive' && Math.hypot(cur.x - tx, cur.y - ty) < 60) { cur.ph = 'wait'; cur.wait = 0; }
    if (cur.ph === 'wait') {
      cur.wait += dt;
      // a musical stranger hums single notes while it waits
      if (P.music > 0.55 && (cur.humAcc -= dt) <= 0) { cur.humAcc = 2.5 + 2 * Math.random(); const n = cur.mel[Math.floor(Math.random() * cur.mel.length)]; note(n[0], 0.5, 0.5 * n[2], cur.x, cur.hue, true); ring(cur.x, cur.y - cur.s * 2, cur.hue, 0.7); }
      // a sleeping or very busy creature: it gives up after a while
      if (cur.wait > 55 || (C.mode === 'sleep' && cur.wait > 8) || night()) leave(cur);
      // first nudge: put down whatever it is doing (not a player's game, not sleep, not a 'keep' activity)
      else if (!cur.kicked && cur.wait > 3 && C.activity && C.activity.a !== act && !C.activity.a.keep && !(C.activity.a.tags || []).includes('dinlenme') && !playerBusy() && C.activity.t > 2.5) {
        cur.kicked = true; express('curious', 0.8, cur); BT.stopActivity();
      }
    }
  } else if (cur.ph === 'leave') {
    const tx = C.x + cur.side * (halfW() + 500), ty = ground(tx) - 300;
    spring(cur, tx, ty, dt, 1.5, 150 * P.spd);
    if (cur.t > 22 || Math.abs(cur.x - C.x) > halfW() + 320) { syncLove(cur); S.cur = null; }
  }
  if (BT.away && (cur.ph === 'arrive' || cur.ph === 'wait')) leave(cur);
  if (cur.ph === 'meet' && C.activity?.a !== act) leave(cur);
}
function syncLove(cur) { if (cur.rec) { cur.rec.l = +clamp((cur.rec.l || 0) + (cur.love - cur.gotLove), 0, 20).toFixed(2); cur.gotLove = cur.love; } }

// ---------------------------------------------------------------- the meeting (the creature's activity)
function chooseKind(cur) {
  if (forced?.kind && KINDS.includes(forced.kind)) return forced.kind;
  const P = cur.pers, toy = nearToy(cur.x);
  const base = { kovala: 0.6 + P.play, oyuncak: toy ? 0.5 + P.play : 0, duet: 0.3 + 1.2 * P.music, dans: 0.5 + 0.6 * (1 - P.shy) };
  return softPick(KINDS.filter(k => base[k] > 0), k => base[k] * Math.exp(L.gene('yabanci:' + k, 0) / 0.5)) || 'kovala';
}
function nearToy(x) {
  try { const q = BT.toys?.nearest?.(x); if (q && fin(q.x) && Math.abs(q.x - x) < 520) return q; } catch (_) {}
  return null;
}
function chooseGift(cur) {
  if (forced?.gift && ['ezgi', 'tohum', 'nesne'].includes(forced.gift)) { const g = forced.gift; forced = null; return g; }
  const P = cur.pers, w = { ezgi: 0.2 + 1.3 * P.music, tohum: BT.garden ? 0.7 : 0, nesne: 0.8 };
  if (S.mel.some(m => m.sid === cur.id)) w.ezgi *= 0.2;
  return softPick(Object.keys(w).filter(k => w[k] > 0), k => w[k] * Math.exp(L.gene('yabanci:h_' + k, 0) / 0.5)) || 'nesne';
}
// creature-movement patterns copied by the stranger
const PAT = [
  (u) => [Math.cos(u * 2.4) * 40 - 40, Math.sin(u * 2.4) * 40],                // loop
  (u) => [Math.sin(u * 1.8) * 55, Math.sin(u * 3.6) * 28],                     // figure eight
  (u) => [Math.sin(u * 1.1) * 30, -Math.abs(Math.sin(u * 3.4)) * 70],          // hops
  (u) => [((u * 1.3) % 2 < 1 ? (u * 1.3) % 1 : 1 - (u * 1.3) % 1) * 90 - 45, Math.sin(u * 7) * 14] // zigzag sweep
];
const act = {
  id: 'yabanci.bulus', prior: 0.25, tags: ['sosyal', 'oyun'], maxTime: 80,
  score(c) {
    const cur = S.cur;
    if (!cur || (cur.ph !== 'wait' && cur.ph !== 'arrive') || !cur.noticed) return 0;
    if (c.mode === 'sleep' || playerBusy()) return 0;
    return 6;
  },
  start(c) {
    const cur = S.cur; if (!cur || (cur.ph !== 'wait' && cur.ph !== 'arrive')) return null;
    if (c.mode === 'sleep' || playerBusy()) return null;
    cur.ph = 'meet'; cur.t = 0; remember(cur);
    const dir = Math.sign(cur.x - c.x) || 1;
    const s = { ph: 'notice', t: 0, dir, c0x: c.x, c0y: c.y, s0x: cur.x, s0y: cur.y, mx: 0, my: 0, kind: null, gift: null, pat: [0, 1], beat: 0, bi: 0, cross: 1, giftDone: false };
    c.vx = c.vy = 0;
    express(cur.back ? 'joy' : 'surprise', 1, cur); cur.surprise = 1;
    if (cur.back) { burst(c.x, c.y, cur.hue, 10); }
    emit('stranger', { phase: 'meet', id: cur.id, x: cur.x, y: cur.y, hue: cur.hue, known: cur.back });
    try { BT.memory?.add?.('a', (c.x + cur.x) / 2, cur.hue, 1.5); } catch (_) {}
    return s;
  },
  update(s, dt) {
    const cur = S.cur, c = C;
    if (!cur || cur.ph !== 'meet') return true;
    if (playerBusy() || c.mode === 'sleep' || c.mode === 'physics' && s.ph !== 'notice') return true;
    s.t += dt; cur.t += dt;
    const t = BT.world.t, dir = s.dir;
    // love: holding while they are together
    const genes = { 'yabanci:sev': 0.5 };
    if (s.kind && s.ph === 'together') genes['yabanci:' + s.kind] = 0.8;
    if (s.gift && s.ph === 'gift') genes['yabanci:h_' + s.gift] = 0.8;
    if (s.ph !== 'notice') L.event('yabanci:' + cur.id, genes, cur);
    switch (s.ph) {
      case 'notice': {
        c.mode = 'fly'; c.vx *= 0.9; c.vy *= 0.9;
        lookAt(cur.x, cur.y, 1);
        cur.vx *= 0.9; cur.vy *= 0.9; cur.x += cur.vx * dt; cur.y += cur.vy * dt;
        if (s.t > 0.8 && !s.cu) { s.cu = 1; express('curious', 0.9, cur); }
        if (s.t > 1.5) {
          s.ph = 'approach'; s.t = 0;
          s.mx = (c.x + cur.x) / 2; s.my = safeY(s.mx, Math.min(c.y, cur.y) - 10, 110);
          s.c0x = c.x; s.c0y = c.y; s.s0x = cur.x; s.s0y = cur.y;
        }
        break;
      }
      case 'approach': {
        const T = 3.2 + 1.5 * cur.pers.shy, u = BT.util.ease ? BT.util.ease(clamp(s.t / T, 0, 1)) : clamp(s.t / T, 0, 1);
        const us = clamp((s.t - 0.9 * cur.pers.shy) / T, 0, 1);
        drive(c, lerp(s.c0x, s.mx - dir * 48, u), lerp(s.c0y, s.my, u) + Math.sin(t * 3) * 3, dt, 40, 160);
        spring(cur, lerp(s.s0x, s.mx + dir * 48, us), lerp(s.s0y, s.my, us) + Math.sin(t * 2.6) * 4, dt, 30, 150);
        lookAt(cur.x, cur.y, 0.5);
        if (s.t > T + 0.9 * cur.pers.shy + 0.4) { s.ph = 'mimic'; s.t = 0; s.pat = [Math.floor(Math.random() * 4), Math.floor(Math.random() * 4)]; express('joy', 0.4); cur.joy = 0.6; }
        break;
      }
      case 'mimic': {
        const T = cur.back ? 5 : 9, lag = 0.35 + 0.4 * cur.pers.shy;
        const pc = (tt) => PAT[s.pat[tt < T / 2 ? 0 : 1]](tt);
        const a = pc(s.t), b = pc(Math.max(0, s.t - lag));
        drive(c, s.mx - dir * 55 + a[0], s.my + a[1], dt, 45, 260);
        spring(cur, s.mx + dir * 55 - b[0], s.my + b[1], dt, 45, 260);   // mirrored, a moment later
        if (s.t > 1.2) lookAt(cur.x, cur.y, 0.4);
        if (s.t > T) { s.ph = 'together'; s.t = 0; s.kind = chooseKind(cur); s.toy = s.kind === 'oyuncak' ? nearToy(s.mx) : null; s.bi = 0; s.beat = 0; s.cross = 1; express('joy', 0.7); cur.joy = 1; }
        break;
      }
      case 'together': {
        const T = 15;
        if (together[s.kind](s, cur, c, dt, t) || s.t > T) {
          s.ph = 'gift'; s.t = 0; s.gift = chooseGift(cur); s.giftDone = false; s.bi = 0; s.beat = 0;
          s.gx = cur.x; s.gy = cur.y;
        }
        break;
      }
      case 'gift': {
        if (giftStep(s, cur, c, dt, t)) { s.ph = 'bye'; s.t = 0; express('joy', 0.9, cur); cur.joy = 1; }
        break;
      }
      case 'bye': {
        const a = s.t * 4.5;
        drive(c, s.bx ?? (s.bx = c.x), s.by ?? (s.by = c.y), dt, 30, 120);
        spring(cur, s.bx + Math.cos(a) * 46 * s.dir, s.by + Math.sin(a) * 30 - 10, dt, 60, 320);
        lookAt(cur.x, cur.y, 0.4);
        if (s.t > 2.4) return true;
        break;
      }
    }
    return false;
  },
  end(s) {
    const cur = S.cur;
    if (cur && cur.ph === 'meet') { cur.side = Math.sign(cur.x - C.x) || cur.side; leave(cur); syncLove(cur); }
  }
};

// ---------------------------------------------------------------- doing something together (return true = done early)
const together = {
  // a chase in the air: round an ellipse, overtaking each other
  kovala(s, cur, c, dt, t) {
    const cx = s.mx, cy = s.my - 70, rx = 150, ry = 65;
    s.ang = (s.ang ?? Math.atan2(c.y - cy, c.x - cx)) + dt * (1.6 + 0.8 * clamp(s.t / 4, 0, 1)) * s.dir;
    const gap = 0.9 * Math.cos(Math.PI * s.t / 3.2);
    if (Math.sign(gap) !== s.cross) { s.cross = Math.sign(gap); burst(c.x, c.y, cur.hue, 6); emit('hit', { kind: 'yabanci', x: c.x, y: c.y, hue: cur.hue, strength: 0.4 }); cur.joy = 1; express('joy', 0.5); }
    const a = s.ang, b = s.ang + gap * s.dir;
    drive(c, cx + Math.cos(a) * rx, safeY(cx, cy + Math.sin(a) * ry), dt, 50, 420);
    spring(cur, cx + Math.cos(b) * rx, safeY(cx, cy + Math.sin(b) * ry + Math.sin(t * 5) * 8), dt, 50, 420);
    return false;
  },
  // both hop on a toy, taking turns
  oyuncak(s, cur, c, dt, t) {
    const q = s.toy;
    if (!q || q.dying) { s.kind = 'kovala'; return false; }
    let px = q.x, py = q.y - 30;
    try { const p = BT.toys?.perch?.(q); if (p && fin(p[0]) && fin(p[1])) { px = p[0]; py = p[1]; } } catch (_) {}
    if (s.t < 2.2) { drive(c, px - 20, py - 60, dt, 25, 300); spring(cur, px + 20, py - 70, dt, 25, 300); return false; }
    const u = s.t - 2.2, P = 0.75;
    const hc = Math.abs(Math.sin(Math.PI * u / P)) * 70, hs = Math.abs(Math.sin(Math.PI * u / P + Math.PI / 2)) * 70;
    const k = Math.floor(u / (P / 2));
    if (k !== s.bi) { s.bi = k; const me = k % 2 === 0; emit('hit', { kind: 'yabanci', x: px, y: py, hue: me ? BT.creatureLook?.hue?.() : cur.hue, strength: 0.5 }); if (me) ring(px - 20, py, cur.hue, 0.6); else ring(px + 20, py, cur.hue, 0.6); }
    drive(c, px - 20, py - c.r - hc, dt, 120, 600);
    spring(cur, px + 20, py - cur.s - hs, dt, 120, 600);
    try { L.event('yabanci:toy:' + q.id, { 'yabanci:oyuncak': 0.4 }, q); } catch (_) {}
    return false;
  },
  // a duet: the creature sings a note, the stranger answers with its bell voice
  duet(s, cur, c, dt, t) {
    const m = cur.mel, beat = 0.42;
    drive(c, s.mx - s.dir * 42, s.my + (s.hopC || 0), dt, 40, 200);
    spring(cur, s.mx + s.dir * 42, s.my + (s.hopS || 0), dt, 40, 200);
    s.hopC = (s.hopC || 0) * Math.exp(-dt * 6); s.hopS = (s.hopS || 0) * Math.exp(-dt * 6);
    lookAt(cur.x, cur.y, 0.4);
    s.beat -= dt;
    if (s.beat <= 0) {
      const i = s.bi++, round = Math.floor(i / (2 * m.length));
      if (round >= 2) return true;
      const n = m[Math.floor(i / 2) % m.length], mine = i % 2 === 0;
      const deg = mine ? n[0] : clamp(n[0] + 2, -2, 9);
      if (mine) { note(deg, n[1] * beat, n[2], c.x, BT.creatureLook?.hue?.(), false); ring(c.x, c.y - 22 - deg * 3, BT.creatureLook?.hue?.() ?? cur.hue, 0.8); s.hopC = -10; }
      else { note(deg, n[1] * beat, n[2], cur.x, cur.hue, true); ring(cur.x, cur.y - 22 - deg * 3, cur.hue, 0.8); s.hopS = -10; }
      s.beat = beat * (mine ? 0.9 : n[1]);
    }
    return false;
  },
  // a spin dance: orbiting a shared centre, closer and faster, then apart in a burst
  dans(s, cur, c, dt, t) {
    const T = 10, u = clamp(s.t / T, 0, 1), R = 75 - 50 * Math.sin(Math.PI * u);
    s.ang = (s.ang ?? 0) + dt * (1.5 + 4 * Math.sin(Math.PI * u)) * s.dir;
    const cy = s.my - 30;
    drive(c, s.mx + Math.cos(s.ang + Math.PI) * R, safeY(s.mx, cy + Math.sin(s.ang + Math.PI) * R * 0.6), dt, 70, 500);
    spring(cur, s.mx + Math.cos(s.ang) * R, safeY(s.mx, cy + Math.sin(s.ang) * R * 0.6), dt, 70, 500);
    if (s.t > T) { burst(s.mx, cy, cur.hue, 14); burst(s.mx, cy, BT.creatureLook?.hue?.(), 10); express('joy', 1); emit('bell', { x: s.mx, y: cy, hue: cur.hue }); return true; }
    return false;
  }
};

// ---------------------------------------------------------------- the gift
function giftStep(s, cur, c, dt, t) {
  const gx = s.gx;
  if (s.gift === 'ezgi') {
    // the stranger sings its melody, then the creature sings it back: now it knows it
    const m = cur.mel, beat = 0.46;
    drive(c, s.mx - s.dir * 50, s.my, dt, 30, 160);
    spring(cur, s.mx + s.dir * 50, s.my - 10, dt, 30, 160);
    lookAt(cur.x, cur.y, 0.4);
    s.beat -= dt;
    if (s.beat <= 0) {
      const i = s.bi++;
      if (i >= m.length * 2) {
        if (!s.giftDone) { s.giftDone = true; learnMelody(cur); }
        return s.beat < -1.2;
      }
      const mine = i >= m.length, n = m[i % m.length];
      if (mine) { note(n[0], n[1] * beat, n[2], c.x, BT.creatureLook?.hue?.(), false); ring(c.x, c.y - 24 - n[0] * 3, cur.hue, 0.9); }
      else { note(n[0], n[1] * beat, n[2], cur.x, cur.hue, true); ring(cur.x, cur.y - 24 - n[0] * 3, cur.hue, 0.9); }
      s.beat = n[1] * beat + (i === m.length - 1 ? 0.6 : 0);
    }
    return false;
  }
  // seed or object: the stranger goes down near the ground, lets it go, and it falls
  let x = s.mx + s.dir * 20;
  for (let k = 0; k < 6 && isWater(x); k++) x += s.dir * 40;
  const gy = ground(x);
  drive(c, s.mx - s.dir * 50, Math.min(s.my, gy - 70), dt, 25, 160);
  if (!s.dropped) {
    spring(cur, x, gy - 55, dt, 20, 200);
    lookAt(cur.x, cur.y + 20, 0.4);
    if (s.t > 1.8) { s.dropped = true; S.seed = { x: cur.x, y: cur.y + cur.s, vy: 0, h: cur.hue, kind: s.gift, sid: cur.id, t: 0, done: false, ok: null }; }
    return false;
  }
  spring(cur, x, gy - 80, dt, 20, 200);
  lookAt(S.seed ? S.seed.x : x, S.seed ? S.seed.y : gy, 0.4);
  return s.t > 4.2 || (S.seed && S.seed.done && s.t > 3);
}
function landSeed(sd) {
  sd.done = true;
  const x = sd.x;
  if (sd.kind === 'tohum') {
    let ok = false;
    try {
      // a family the garden does not know yet first; otherwise a seed of what grows here
      const fams = BT.garden?.families?.() || [];
      const fresh = ['kristal', 'balon', 'can'].find(f => !fams.includes(f));
      if (fresh && BT.garden?.unlock) ok = !!BT.garden.unlock(fresh);
      if (!ok) for (const d of [0, 30, -30, 60, -60, 100, -100]) { if (BT.garden?.plantAt?.(x + d)) { ok = true; break; } }
    } catch (_) { ok = false; }
    if (ok) { burst(x, ground(x) - 6, sd.h, 8); return; }
  }
  addObj(x, sd.h, sd.sid);
}
function addObj(x, h, sid) {
  if (S.objs.length >= MAXOBJ) { let lo = S.objs[0]; for (const o of S.objs) if ((o.l || 0) < (lo.l || 0)) lo = o; S.objs.splice(S.objs.indexOf(lo), 1); }
  const o = { id: S.oid++, x: +x.toFixed(1), h: Math.round(h), k: sid % 4, l: 0, b: Math.round(BT.world.age) };
  S.objs.push(o);
  burst(x, ground(x) - 6, h, 8);
  emit('built', { kind: 'hediye', id: o.id, x, y: ground(x), hue: h });
}
function learnMelody(cur) {
  const ex = S.mel.find(m => m.sid === cur.id);
  if (ex) { ex.l = +(ex.l + 0.3).toFixed(2); ex.c = 0; return; }
  if (S.mel.length >= MAXMEL) { let lo = S.mel[0]; for (const m of S.mel) if ((m.l || 0) < (lo.l || 0)) lo = m; S.mel.splice(S.mel.indexOf(lo), 1); }
  S.mel.push({ sid: cur.id, n: cur.mel.map(n => n.slice()), h: Math.round(cur.hue), l: 0, c: 0 });
  try { BT.audio?.addMotif?.(cur.mel, 0.5); } catch (_) {}   // it becomes part of the creature's own song too
  S.humT = 25 + 20 * Math.random();
}

// ---------------------------------------------------------------- humming the melodies it learned
function updateHum(dt) {
  if (S.hum) {
    const h = S.hum, c = C;
    if (c.mode === 'sleep' || BT.away || BT.input?.owner || S.cur && S.cur.ph === 'meet') { S.hum = null; return; }
    L.event('yabanci:ezgi:' + h.m.sid, { 'yabanci:ezgi': 0.5 }, h.m);
    h.t -= dt;
    if (h.t <= 0) {
      if (h.i >= h.m.n.length) { S.hum = null; return; }
      const n = h.m.n[h.i++], beat = 0.44;
      note(n[0], n[1] * beat, n[2] * 0.75, c.x, h.m.h, false);
      ring(c.x + (h.i - h.m.n.length / 2) * 7, c.y - c.r * 1.8 - n[0] * 4, h.m.h, 0.6, h.m);
      h.t = n[1] * beat;
    }
    return;
  }
  if (!S.mel.length) return;
  S.humT -= dt;
  if (S.humT > 0) return;
  const c = C, busy = c.mode === 'sleep' || BT.away || BT.input?.owner || S.cur || c.activity?.a?.id === 'muzik.cal';
  if (busy) { S.humT = 6; return; }
  const m = softPick(S.mel, q => 0.3 + (q.l || 0));
  if (!m) return;
  m.c = (m.c || 0) + 1;
  S.hum = { m, i: 0, t: 0.2 };
  const lv = clamp(L.gene('yabanci:ezgi', 0), -1, 1);
  S.humT = (70 + 80 * Math.random()) / (1 + 0.5 * Math.min(4, m.l || 0)) * (1 - 0.35 * lv);
  // an unloved tune is slowly forgotten
  if (m.c > 10 && (m.l || 0) < 0.3) S.mel.splice(S.mel.indexOf(m), 1);
}

// ---------------------------------------------------------------- light rings (notes)
function ring(x, y, h, big, owner) {
  S.rings.push({ x, y, h, life: 1, big: big || 0.6, o: owner || null });
  if (S.rings.length > 24) S.rings.shift();
}

// ---------------------------------------------------------------- update
let acc = 0;
function update(dt) {
  if (!(dt > 0)) return;
  for (const r of S.rings) r.life -= dt * 0.9;
  if (S.rings.length && S.rings[0].life <= 0) S.rings = S.rings.filter(r => r.life > 0);
  if (S.cur) updateStranger(S.cur, dt);
  if (S.seed) {
    const sd = S.seed; sd.t += dt;
    if (!sd.done) { sd.vy = Math.min(sd.vy + 260 * dt, 220); sd.y += sd.vy * dt; sd.x += Math.sin(sd.t * 5) * 12 * dt; if (sd.y >= ground(sd.x) - 3) { sd.y = ground(sd.x) - 3; landSeed(sd); } }
    else if (sd.t > 6) S.seed = null;
  }
  updateHum(dt);
  // loving the things strangers left: the creature passing close by
  for (const o of S.objs) {
    if (Math.abs(o.x - C.x) < 40 && Math.abs(ground(o.x) - C.y) < 70 && C.mode !== 'sleep') L.event('hediye:' + o.id, { 'yabanci:hediye': 0.3 }, o);
    if (o.love) { o.l = +clamp((o.l || 0) + o.love, 0, 20).toFixed(2); o.love = 0; }
    if (o._warm > 0) o._warm = Math.max(0, o._warm - dt);
  }
  for (const m of S.mel) { if (m.love) { m.l = +clamp((m.l || 0) + m.love, 0, 20).toFixed(2); m.love = 0; } if (m._warm > 0) m._warm = Math.max(0, m._warm - dt); }
  if (S.cur) { if (S.cur._warm > 0) S.cur._warm = Math.max(0, S.cur._warm - dt); syncLove(S.cur); }
  // time for a visitor?
  acc += dt; if (acc < 1) return; acc = 0;
  if (!S.cur && BT.world.age >= S.next && daylight() && C.mode !== 'sleep' && !playerBusy()) arrive(false);
}

let miniBroken = false;
// ---------------------------------------------------------------- drawing (cheap: one mini body, a few arcs)
function drawStranger(ctx) {
  const cur = S.cur; if (!cur || !BT.view.visible(cur.x - 40, cur.x + 40, 60)) return;
  const warm = L.warm(cur), t = BT.world.t;
  ctx.globalCompositeOperation = 'lighter';
  // short trail of light beads
  const n = Math.min(10, cur.tn);
  for (let k = 1; k <= n; k++) {
    const i = ((cur.tn - k) % 10) * 2, a = 0.22 * (1 - k / (n + 1));
    ctx.fillStyle = hsla(warm ? 32 : cur.hue, 90, 65, a);
    ctx.beginPath(); ctx.arc(cur.trail[i], cur.trail[i + 1], Math.max(1, cur.s * 0.35 * (1 - k / 12)), 0, TAU); ctx.fill();
  }
  // halo (orange while loved)
  ctx.fillStyle = hsla(warm ? 32 : cur.hue, 90, 60, warm ? 0.2 : 0.045);
  ctx.beginPath(); ctx.arc(cur.x, cur.y, cur.s * (warm ? 3 : 1.9), 0, TAU); ctx.fill();
  const dm = !miniBroken && BT.creatureLook?.drawMini;
  if (dm) {
    const st = cur._st || (cur._st = { look: [0, 0] });
    const dx = C.x - cur.x, dy = C.y - cur.y, d = Math.hypot(dx, dy) || 1;
    st.heading = cur.heading; st.joy = cur.joy; st.surprise = cur.surprise; st.sleep = 0; st.phase = cur.id * 1.7;
    st.look[0] = dx / d; st.look[1] = dy / d * 0.6; st.tilt = Math.sin(t * 3 + cur.id) * 0.15 * cur.pers.bob;
    ctx.save();
    try { dm(ctx, cur.x, cur.y, cur.s, warm ? cur.warmG : cur.genes, st); } catch (e) { miniBroken = true; }
    ctx.restore();
  } else {
    ctx.strokeStyle = hsla(cur.hue, 80, 60, 0.3); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cur.x, cur.y, cur.s, 0, TAU); ctx.stroke();
    ctx.strokeStyle = hsla(cur.hue, 95, 82, 0.9); ctx.lineWidth = 1.4; ctx.stroke();
  }
  ctx.globalCompositeOperation = 'source-over';
}
function drawObjs(ctx) {
  if (!S.objs.length) return;
  const t = BT.world.t;
  ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (const o of S.objs) {
    if (!BT.view.visible(o.x - 20, o.x + 20, 20)) continue;
    const gy = ground(o.x) - 10, warm = L.warm(o), h = warm ? 32 : o.h, pul = 0.75 + 0.25 * Math.sin(t * 1.6 + o.id);
    const near = clamp(1 - Math.abs(C.x - o.x) / 120, 0, 1), a = (0.6 + 0.4 * near) * pul;
    ctx.save(); ctx.translate(o.x, gy); ctx.scale(1.5, 1.5);
    ctx.fillStyle = hsla(h, 90, 60, 0.12 * a + (warm ? 0.15 : 0)); ctx.beginPath(); ctx.arc(0, -5, 13, 0, TAU); ctx.fill();
    for (let pass = 0; pass < 2; pass++) {
      ctx.strokeStyle = pass ? hsla(h, 95, 84, 0.95 * a) : hsla(h, 85, 60, 0.3 * a); ctx.lineWidth = pass ? 1.1 : 3.5;
      ctx.beginPath();
      if (o.k === 0) { ctx.moveTo(-8, 0); ctx.quadraticCurveTo(-2, -16, 7, -15); ctx.moveTo(-3, -6); ctx.lineTo(1, -11); ctx.moveTo(1, -10); ctx.lineTo(4, -15); }  // feather
      else if (o.k === 1) { for (let i = 0; i <= 14; i++) { const u = i / 14, r = 2 + 7 * u, an = u * 9; const px = Math.cos(an) * r, py = -7 + Math.sin(an) * r * 0.8; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } }  // shell
      else if (o.k === 2) { ctx.ellipse(0, -4, 7, 4.5, 0, 0, TAU); ctx.moveTo(3, -12); ctx.arc(0, -12, 3, 0, TAU); }                                         // stone with a ring
      else { for (let i = 0; i < 5; i++) { const an = -Math.PI / 2 + i * TAU / 5; ctx.moveTo(0, -7); ctx.lineTo(Math.cos(an) * 8, -7 + Math.sin(an) * 8); } }   // little star
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.globalCompositeOperation = 'source-over';
}
function drawFx(ctx) {
  const sd = S.seed;
  if ((S.rings.length || (sd && !sd.done))) ctx.globalCompositeOperation = 'lighter';
  if (sd && !sd.done) {
    ctx.fillStyle = hsla(sd.h, 95, 80, 0.9); ctx.beginPath(); ctx.arc(sd.x, sd.y, 2.6, 0, TAU); ctx.fill();
    ctx.fillStyle = hsla(sd.h, 90, 60, 0.18); ctx.beginPath(); ctx.arc(sd.x, sd.y, 8, 0, TAU); ctx.fill();
  }
  if (S.rings.length) {
    ctx.lineWidth = 1.2;
    for (const r of S.rings) {
      const warm = r.o && L.warm(r.o), a = clamp(r.life, 0, 1);
      ctx.strokeStyle = hsla(warm ? 32 : r.h, 90, 75, 0.7 * a * a);
      ctx.beginPath(); ctx.arc(r.x, r.y - (1 - a) * 14, 3 + (1 - a) * 12 * r.big, 0, TAU); ctx.stroke();
    }
  }
  ctx.globalCompositeOperation = 'source-over';
}

// ---------------------------------------------------------------- module
BT.addActivity(act);
BT.register({
  name: 'stranger', order: 72, layers: ['plants', 'kin', 'fx'],
  init(data, opts) {
    L.gene('yabanci:sev', 0);
    for (const k of KINDS) L.gene('yabanci:' + k, 0);
    const age = BT.world.age || 0;
    if (data && !opts?.fresh) {
      S.next = fin(data.n) ? data.n : age + interval();
      S.nid = Math.max(1, data.i | 0);
      S.known = (Array.isArray(data.k) ? data.k : []).filter(k => k && fin(k.id) && Array.isArray(k.g) && k.g.length === ALLG.length).slice(0, MAXKNOWN)
        .map(k => ({ id: k.id, g: k.g.map(v => clamp(+v || 0, -1, 1)), s: clamp(+k.s || 16, 6, 30), l: clamp(+k.l || 0, 0, 20), v: k.v | 0 }));
      S.objs = (Array.isArray(data.o) ? data.o : []).filter(o => o && fin(o[0])).slice(0, MAXOBJ).map(o => ({ id: o[4] | 0, x: o[0], h: o[1] | 0, k: (o[2] | 0) % 4, l: +o[3] || 0, b: o[5] | 0 }));
      S.oid = 1 + S.objs.reduce((m, o) => Math.max(m, o.id), 0);
      S.mel = (Array.isArray(data.m) ? data.m : []).filter(m => m && Array.isArray(m.n) && m.n.length).slice(0, MAXMEL)
        .map(m => ({ sid: m.s | 0, n: m.n.slice(0, 9).map(q => [clamp(q[0] | 0, -2, 9), clamp(+q[1] || 1, 0.25, 2), clamp(+q[2] || 0.7, 0.2, 1)]), h: m.h | 0, l: +m.l || 0, c: m.c | 0 }));
      for (const k of S.known) S.nid = Math.max(S.nid, k.id + 1);
    } else {
      S.next = age + DAY * (opts?.seeded ? 0.6 + 0.8 * Math.random() : 2 + 2 * Math.random());
    }
  },
  update,
  draw(ctx, layer) {
    if (layer === 'plants') drawObjs(ctx);
    else if (layer === 'kin') drawStranger(ctx);
    else if (layer === 'fx') drawFx(ctx);
  },
  save() {
    if (S.cur) syncLove(S.cur);
    return {
      n: Math.round(S.next), i: S.nid,
      k: S.known.map(k => ({ id: k.id, g: k.g, s: k.s, l: +(+k.l || 0).toFixed(2), v: k.v })),
      o: S.objs.map(o => [o.x, o.h, o.k, +(+o.l || 0).toFixed(2), o.id, o.b]),
      m: S.mel.map(m => ({ s: m.sid, n: m.n, h: m.h, l: +(+m.l || 0).toFixed(2), c: m.c }))
    };
  }
});

// ---------------------------------------------------------------- API
BT.stranger = {
  current() {
    const c = S.cur; if (!c) return null;
    return { id: c.id, phase: c.ph, step: C.activity?.a === act ? C.activity.session.ph : null, kind: C.activity?.a === act ? C.activity.session.kind : null,
      gift: C.activity?.a === act ? C.activity.session.gift : null, x: c.x, y: c.y, hue: c.hue, size: c.s, known: c.back, love: c.love || 0 };
  },
  known: () => S.known.map(k => ({ id: k.id, love: k.l, visits: k.v, size: k.s, hue: hueOf(geneObj(k.g)) })),
  gifts: () => ({ objects: S.objs.map(o => ({ id: o.id, x: o.x, hue: o.h, kind: o.k, love: o.l })), melodies: S.mel.map(m => ({ from: m.sid, notes: m.n.length, love: m.l })) }),
  next: () => S.next,
  debug: {
    arrive(opts) { if (S.cur) return false; forced = opts && typeof opts === 'object' ? opts : null; return arrive(true); },
    state: () => S
  }
};
})();
