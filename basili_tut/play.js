/* Basılı Tut — oyunlar (play.js)
   Yaratık kendi oyunlarını icat eder ve oyuncuyu camı tıklatarak davet eder.
   Davet kabul edilince (basılı tutunca) parmak, yaratığın oyuncu için yaptığı nesne olur.
   Bir oyun dört şeyin birleşimidir: nesne × hedef × yaratığın rolü × sürpriz.
   Bölümler oyun alanı semtinde kurulur; bir sonraki bölüm, bir öncekinde olanlara göre yapılır.
   Sevilen oyunlar (kabul edilen, sonuna kadar oynanan, tekrar istenen) yavru verir. */
(function () {
'use strict';
const BT = window.BT;
const { clamp, lerp, softPick, mulberry32 } = BT.util;
const learn = BT.learn, world = BT.world, view = BT.view, physics = BT.physics;
const TAU = Math.PI * 2, AMBER = 36;

// ---------------------------------------------------------------- the grammar of games
const GOALS = {
  can:       { tools: ['raket', 'ruzgar', 'miknatis'], roles: ['top', 'rakip', 'takim'], twists: ['ters', 'ruzgarli', 'karanlik', 'kacan', 'kalabalik'] },
  topla:     { tools: ['kase', 'fener', 'miknatis'], roles: ['rakip', 'takim'], twists: ['ters', 'ruzgarli', 'karanlik', 'kalabalik'] },
  yuva:      { tools: ['ruzgar', 'miknatis'], roles: ['rakip', 'takim'], twists: ['ruzgarli', 'karanlik', 'kacan', 'kalabalik'] },
  saklambac: { tools: ['fener'], roles: ['saklanan'], twists: ['kalabalik'] },
  ezgi:      { tools: ['tokmak'], roles: ['ogretmen'], twists: ['karanlik', 'kalabalik'] }
};
const GOAL_NAMES = Object.keys(GOALS);
const MAX_GAMES = 8;
const pick = a => a[Math.floor(Math.random() * a.length)];

const S = { games: [], next: 1, cool: 35, decl: 0, cur: null, tapT: -9, totems: [],
  // a walk is not a game: it holds out its hand and you take it somewhere
  walk: { id: 0, goal: 'gezi', tool: 'el', role: null, twist: null, level: 1, love: 0, played: 0, wins: 0, gen: 0, hue: 200 } };

function invent(parent) {
  if (parent) {                                       // a child: one thing changes
    const g = { ...parent, id: S.next++, love: 0.3, played: 0, wins: 0, gen: (parent.gen || 0) + 1,
      level: Math.max(1, (parent.level || 1) - 1), seed: (Math.random() * 1e9) | 0,
      hue: Math.round((parent.hue + (Math.random() < 0.5 ? -1 : 1) * (25 + Math.random() * 30) + 360) % 360) };
    const G = GOALS[g.goal], what = pick(['tool', 'role', 'twist', 'twist']);
    if (what === 'tool' && G.tools.length > 1) g.tool = pick(G.tools.filter(t => t !== g.tool));
    else if (what === 'role' && G.roles.length > 1) g.role = pick(G.roles.filter(r => r !== g.role));
    else g.twist = g.twist && Math.random() < 0.35 ? null : pick(G.twists.filter(t => t !== g.twist));
    return g;
  }
  const tried = new Set(S.games.map(q => q.goal));
  const fresh = GOAL_NAMES.filter(n => !tried.has(n));
  const goal = S.games.length === 0 ? 'can' : pick(fresh.length ? fresh : GOAL_NAMES);
  const G = GOALS[goal];
  return { id: S.next++, goal, tool: S.games.length === 0 ? 'raket' : pick(G.tools), role: G.roles[S.games.length === 0 ? 0 : Math.floor(Math.random() * G.roles.length)],
    twist: S.games.length > 1 && Math.random() < 0.45 ? pick(G.twists) : null,
    level: 1, love: 0, played: 0, wins: 0, gen: 0, seed: (Math.random() * 1e9) | 0,
    hue: Math.round((BT.creatureLook?.hue?.() ?? 190) + (Math.random() - 0.5) * 60 + 360) % 360 };
}
function addGame(g) {
  S.games.push(g);
  if (S.games.length > MAX_GAMES) {                   // the least loved game is forgotten
    const w = S.games.filter(q => q !== g).sort((a, b) => a.love - b.love)[0];
    S.games.splice(S.games.indexOf(w), 1);
  }
  return g;
}
function chooseGame() {
  if (S.force) { const g = S.force; S.force = null; return g; }
  if (!S.games.length) return addGame(invent());
  const loved = S.games.filter(q => q.love > 0.2);
  if (!loved.length || Math.random() < (S.games.length < 3 ? 0.55 : 0.2)) return addGame(invent());
  const g = softPick(loved, q => Math.exp(Math.min(q.love, 8) / 1.6));
  if (g.love > 1.4 && Math.random() < 0.35) return addGame(invent(g));
  return g;
}

// ---------------------------------------------------------------- arena and levels
function makeArena() {
  const z = view.zoom, AW = Math.min(view.W / z * 0.9, 900), AH = Math.min(view.H / z * 0.58, AW * 1.6, 820);
  const cx = BT.land ? BT.land.center('oyun') : BT.creature.x;
  let gy = Infinity; for (let x = cx - AW / 2; x <= cx + AW / 2; x += 40) gy = Math.min(gy, BT.terrain.heightAt(x));
  const y1 = gy - 46, y0 = y1 - AH;
  return { cx, x0: cx - AW / 2, x1: cx + AW / 2, y0, y1, W: AW, H: AH, cy: (y0 + y1) / 2, s: clamp(AW / 440, 1, 1.4) };
}
const P = (A, u, v) => [A.x0 + u * A.W, A.y0 + v * A.H];
function layout(g, A) {
  const r = mulberry32(((g.seed ^ Math.imul(g.level, 2654435761)) >>> 0) || 7), L = g.level, s = A.s;
  const rr = (a, b) => a + (b - a) * r();
  const lay = { obs: [], bell: null, nests: [], bells: [], bushes: [] }, keep = [];
  const many = g.twist === 'kalabalik';
  if (g.goal === 'can') { const u = rr(0.2, 0.8), v = rr(0.13, 0.26); lay.bell = { u, v, u0: u, r: Math.max(18, 34 - L * 1.4) * s, flash: 0, moveT: 0 }; keep.push([u, v, 0.2], [0.5, 0.75, 0.15]); }
  if (g.goal === 'yuva') {
    const side = r() < 0.5 ? 0.15 : 0.85;
    lay.nests.push({ who: 'me', u: side, u0: side, r: 50 * s });
    if (g.role === 'rakip') lay.nests.push({ who: 'it', u: 1 - side, u0: 1 - side, r: 50 * s });
    keep.push([side, 0.9, 0.18], [1 - side, 0.9, 0.18], [0.5, 0.6, 0.12]);
  }
  if (g.goal === 'topla') keep.push([0.5, 0.05, 0.1]);
  if (g.goal === 'saklambac') {
    const n = 4 + Math.min(L, 4) + (many ? 2 : 0);
    for (let i = 0; i < n * 6 && lay.bushes.length < n; i++) {
      const u = rr(0.1, 0.9), v = rr(0.22, 0.9);
      if (lay.bushes.some(b => Math.hypot(b.u - u, (b.v - v) * A.H / A.W) < 0.17)) continue;
      lay.bushes.push({ u, v, r: rr(30, 44) * s, ph: r() * TAU, shake: 0 });
    }
  }
  if (g.goal === 'ezgi') {
    const n = Math.min(7, 3 + Math.floor(L / 2) + (many ? 1 : 0));
    for (let i = 0; i < n; i++) { const k = n === 1 ? 0.5 : i / (n - 1); lay.bells.push({ u: 0.13 + 0.74 * k, v: 0.62 - 0.32 * Math.sin(Math.PI * k), r: 26 * s, lit: 0, deg: i }); }
  }
  // obstacles the creature builds from its parts: walls, bumpers and springs
  if (g.goal === 'can' || g.goal === 'yuva' || (g.goal === 'topla' && g.tool === 'miknatis')) {
    const n = clamp(L - 1, 0, 5);
    for (let i = 0, tries = 0; i < n && tries < 60; tries++) {
      const u = rr(0.14, 0.86), v = rr(g.goal === 'yuva' ? 0.35 : 0.3, g.goal === 'yuva' ? 0.72 : 0.82);
      if (keep.some(k => Math.hypot(k[0] - u, k[1] - v) < k[2] + 0.08)) continue;
      if (lay.obs.some(o => Math.hypot(o.u - u, o.v - v) < 0.2)) continue;
      const kind = r() < 0.45 ? 'duvar' : r() < 0.6 ? 'tampon' : 'yay';
      lay.obs.push({ kind, u, v, a: (r() - 0.5) * 1.6, len: rr(0.14, 0.26), rad: rr(14, 22) * s, flash: 0 });
      i++;
    }
  }
  return lay;
}
function obsGeo(A, o) {
  const [x, y] = P(A, o.u, o.v);
  if (o.kind === 'tampon') return { x, y, r: o.rad };
  const L = (o.kind === 'yay' ? 0.6 : 1) * o.len * A.W / 2, c = Math.cos(o.a), s = Math.sin(o.a);
  return { ax: x - c * L, ay: y - s * L, bx: x + c * L, by: y + s * L, x, y };
}

// ---------------------------------------------------------------- a round
function newRound(cur) {
  if (Math.abs(((cur.g.hue - AMBER + 540) % 360) - 180) < 60) cur.g.hue = (cur.g.hue + 170) % 360;   // its colour never looks like yours
  const g = cur.g, A = cur.A, L = g.level, s = A.s, many = g.twist === 'kalabalik';
  cur.lay = layout(g, A);
  Object.assign(cur, { me: 0, it: 0, bodies: [], stars: [], spawnT: 0.6, t: 0, idle: 0, knockT: 0, result: null, mistakes: 0 });
  cur.grav = (g.twist === 'ters' ? -1 : 1) * 900;
  cur.wind = g.twist === 'ruzgarli' ? (Math.random() < 0.5 ? -1 : 1) * (160 + 30 * L) : 0;
  cur.dark = g.goal === 'saklambac' || g.tool === 'fener' || g.twist === 'karanlik';
  cur.T = Math.min(80, 42 + L * 3);
  const T = cur.tool; [T.x, T.y] = P(A, 0.5, 0.82); T.tx = T.x; T.ty = T.y;
  if (g.goal === 'can') {
    cur.need = 3 + Math.floor(L / 2);
    const nb = g.role === 'top' ? 1 : many ? 2 : 1;
    for (let i = 0; i < nb; i++) { const [x, y] = P(A, 0.4 + 0.2 * i, 0.6); cur.bodies.push({ x, y, vx: (Math.random() - 0.5) * 80, vy: -150, r: (g.role === 'top' ? BT.creature.r + 2 : 15 * s), kind: 'top', g: 1, drag: 0.15 }); }
  } else if (g.goal === 'topla') {
    cur.need = (g.role === 'takim' ? 9 : 6) + L + (many ? 3 : 0);
    if (g.tool === 'fener') for (let i = 0; i < cur.need + 4; i++) { const [x, y] = P(A, 0.08 + 0.84 * Math.random(), 0.12 + 0.8 * Math.random()); cur.stars.push({ x, y, vx: 0, vy: 0, r: 9 * s, seen: 0, got: null, ph: Math.random() * TAU }); }
    if (g.tool === 'miknatis') for (let i = 0; i < cur.need + 3; i++) { const [x, y] = P(A, 0.1 + 0.8 * Math.random(), 0.1 + 0.75 * Math.random()); cur.bodies.push({ x, y, vx: (Math.random() - 0.5) * 120, vy: (Math.random() - 0.5) * 120, r: 9 * s, kind: 'yildiz', g: 0, drag: 0.35, ph: Math.random() * TAU }); }
  } else if (g.goal === 'yuva') {
    const K = 5 + Math.floor(L / 2) + (many ? 3 : 0);
    cur.need = g.role === 'takim' ? K - 1 : Math.floor(K / 2) + 1; cur.K = K;
    for (let i = 0; i < K; i++) { const [x, y] = P(A, 0.35 + 0.3 * Math.random(), 0.5 + 0.3 * Math.random()); cur.bodies.push({ x, y, vx: (Math.random() - 0.5) * 100, vy: 0, r: 11 * s, kind: 'yavru', g: 1, drag: 0.6, hopT: Math.random() * 2, home: null, ph: Math.random() * TAU }); }
  } else if (g.goal === 'saklambac') {
    cur.need = 3 + Math.floor(L / 3); cur.hide = { phase: 'sakla', t: 0, bush: null, peek: 4, decoys: [] };
    if (many) for (let i = 0; i < 2; i++) cur.hide.decoys.push({ bush: null, t: Math.random() * 3 });
  } else if (g.goal === 'ezgi') {
    cur.round = 0; cur.rounds = 3; cur.seq = []; cur.need = cur.rounds;
    const n = cur.lay.bells.length; const len = Math.min(6, 2 + Math.floor(L / 2));
    for (let i = 0; i < len; i++) cur.seq.push(Math.floor(Math.random() * n));
    cur.mel = { phase: 'goster', i: 0, t: -0.6, pos: 0 };
    cur.T = 999;
  }
}

// ---------------------------------------------------------------- the player's object
const LIGHT = cur => cur.g.tool === 'fener' ? (55 + 150 * cur.tool.on) * cur.A.s : (95 + 60 * cur.tool.on) * cur.A.s;
function toolUpdate(cur, dt) {
  const T = cur.tool, I = BT.input, A = cur.A;
  const [wx, wy] = view.toWorld(I.sx, I.sy - (I.down ? 34 : 0));
  if (I.down || I.moved > 0) { T.tx = clamp(wx, A.x0 + 8, A.x1 - 8); T.ty = clamp(wy, A.y0 + 8, A.y1 - 8); }
  const k = Math.min(1, dt * 22), nx = lerp(T.x, T.tx, k), ny = lerp(T.y, T.ty, k);
  T.vx = (nx - T.x) / Math.max(dt, 1e-3); T.vy = (ny - T.y) / Math.max(dt, 1e-3); T.x = nx; T.y = ny;
  const on = I.down && I.by === 'play';
  T.on += ((on ? 1 : 0) - T.on) * Math.min(1, dt * 12);
  if (on) cur.idle = 0; else cur.idle += dt;
  T.tilt = lerp(T.tilt || 0, clamp(T.vx * 0.0009, -0.55, 0.55), Math.min(1, dt * 10));
}
function toolForce(cur, b, h) {
  const T = cur.tool, s = cur.A.s; if (T.on < 0.05) return;
  const dx = b.x - T.x, dy = b.y - T.y, d = Math.hypot(dx, dy) || 1, R = (cur.g.tool === 'miknatis' ? 130 : 200) * s;
  if (d > R) return;
  b.pushT = world.t;
  if (cur.g.tool === 'ruzgar') { const f = 2700 * (1 - d / R) * T.on; b.vx += dx / d * f * h; b.vy += dy / d * f * h; }
  else if (cur.g.tool === 'miknatis') { const f = 1000 * (1 - d / R) * T.on; b.vx -= dx / d * f * h; b.vy -= dy / d * f * h; if (d < 40 * s) { b.vx *= 1 - 6 * h; b.vy *= 1 - 6 * h; } }
}
function paddle(cur) {
  const T = cur.tool, L = 62 * cur.A.s, c = Math.cos(T.tilt), s = Math.sin(T.tilt);
  return [T.x - c * L, T.y - s * L, T.x + c * L, T.y + s * L];
}

// ---------------------------------------------------------------- physics inside the arena
function stepBody(cur, b, dt) {
  const A = cur.A, c = BT.creature, sp = Math.hypot(b.vx, b.vy);
  const n = clamp(Math.ceil(sp * dt / (b.r * 0.5)), 1, 8), h = dt / n;
  for (let i = 0; i < n; i++) {
    b.vy += cur.grav * (b.g ?? 1) * h; if (b.g) b.vx += cur.wind * h;
    toolForce(cur, b, h);
    b.vx *= 1 - (b.drag || 0) * h; b.vy *= 1 - (b.drag || 0) * h;
    const hit = r => { if (r && Math.abs(r.vn) > 140) { b.bonk = 1; BT.audio?.play?.('hit', cur.g.hue, clamp(Math.abs(r.vn) / 900, 0.15, 0.8), b.x); } };
    hit(physics.seg(b, A.x0, A.y1, A.x1, A.y1, 0.55, 0.05));
    hit(physics.seg(b, A.x0, A.y0, A.x1, A.y0, 0.6, 0.05));
    hit(physics.seg(b, A.x0, A.y0, A.x0, A.y1, 0.6, 0.05));
    hit(physics.seg(b, A.x1, A.y0, A.x1, A.y1, 0.6, 0.05));
    for (const o of cur.lay.obs) {
      const G = obsGeo(A, o); let r = null;
      if (o.kind === 'tampon') r = physics.circle(b, G.x, G.y, G.r, 1.05, 0.02);
      else r = physics.seg(b, G.ax, G.ay, G.bx, G.by, o.kind === 'yay' ? 1.35 : 0.5, 0.05, null, 4);
      if (r) { if (o.kind === 'yay' && r.vn < 0) { b.vx += r.nx * 260; b.vy += r.ny * 260; } if (Math.abs(r.vn) > 120) { o.flash = 1; hit(r); } }
    }
    if (cur.g.tool === 'raket') {
      const [ax, ay, bx, by] = paddle(cur), T = cur.tool;
      const r = physics.seg(b, ax, ay, bx, by, 0.75, 0.08, () => [T.vx * 0.9, T.vy * 0.9 - 120 * T.on], 6);
      if (r) { hit(r); T.flash = 1; }
    }
    if (cur.bump && b.kind !== 'self') { const r = physics.circle(b, c.x, c.y, c.r + 4, 0.95, 0.05, () => [c.vx, c.vy]); if (r) { hit(r); b.pushT = world.t; } }
    const s2 = Math.hypot(b.vx, b.vy); if (s2 > 1100) { b.vx *= 1100 / s2; b.vy *= 1100 / s2; }
    b.x += b.vx * h; b.y += b.vy * h;
  }
  b.x = clamp(b.x, A.x0 + b.r, A.x1 - b.r); b.y = clamp(b.y, A.y0 + b.r, A.y1 - b.r);
  b.bonk = Math.max(0, (b.bonk || 0) - dt * 4);
}
function moveTo(c, x, y, sp, dt) {
  const dx = x - c.x, dy = y - c.y, d = Math.hypot(dx, dy);
  if (d < 0.5) { c.vx *= 0.8; c.vy *= 0.8; return true; }
  const st = Math.min(d, sp * dt); c.vx = dx / d * sp; c.vy = dy / d * sp;
  c.x += dx / d * st; c.y += dy / d * st;
  if (d > 4) c.heading = Math.atan2(dy, dx);
  return d < 6;
}

// ---------------------------------------------------------------- goals
const score = (cur, who, x, y) => {
  cur[who]++;
  BT.audio?.play?.(who === 'me' ? 'reward' : 'bell', who === 'me' ? AMBER : cur.g.hue, 0.7, x);
  BT.creatureLook?.burst?.(x, y, who === 'me' ? AMBER : cur.g.hue, who === 'me' ? 8 : 5);
  cur.pop.push({ x, y, t: 0, hue: who === 'me' ? AMBER : cur.g.hue });
  if (who === 'me') BT.creatureLook?.express?.(cur.g.role === 'rakip' ? 'surprise' : 'joy', cur.g.role === 'rakip' ? 0.5 : 0.6);
  else BT.creatureLook?.express?.('joy', 0.4);
};
function playCan(cur, dt) {
  const g = cur.g, A = cur.A, c = BT.creature, bell = cur.lay.bell, L = g.level;
  if (g.twist === 'kacan') bell.u = clamp(bell.u0 + 0.28 * Math.sin(cur.t * (0.45 + 0.05 * L)), 0.1, 0.9);
  const [bx, by] = P(A, bell.u, bell.v);
  bell.flash = Math.max(0, bell.flash - dt * 2.5);
  if (bell.moveT > 0) { bell.moveT -= dt; if (bell.moveT <= 0) { bell.u0 = bell.u = 0.15 + 0.7 * Math.random(); bell.v = 0.12 + 0.16 * Math.random(); } }
  cur.bump = g.role === 'rakip' || g.role === 'takim';
  for (const b of cur.bodies) {
    stepBody(cur, b, dt);
    const r = physics.circle(b, bx, by, bell.r, 0.9, 0.02);
    if (r && bell.moveT <= 0 && bell.flash < 0.3) { bell.flash = 1; bell.moveT = 0.7; BT.audio?.play?.('bell', g.hue, 1, bx); score(cur, 'me', bx, by); }
  }
  const ball = cur.bodies[0];
  if (g.role === 'top') {                       // it IS the ball and loves it
    c.x = ball.x; c.y = ball.y; c.vx = ball.vx; c.vy = ball.vy;
    if (ball.bonk > 0.9 && Math.random() < 0.5) BT.creatureLook?.express?.('joy', 0.35);
  } else if (g.role === 'rakip') {              // a guardian between the ball and the bell
    const k = clamp(0.3 + 0.02 * L, 0.3, 0.45), tx = lerp(bx, ball.x, k), ty = lerp(by, ball.y, k);
    moveTo(c, tx, ty, 110 + 28 * L, dt);
  } else {                                      // a teammate who nudges the ball toward the bell
    const dx = bx - ball.x, dy = by - ball.y, d = Math.hypot(dx, dy) || 1, near = Math.hypot(ball.x - c.x, ball.y - c.y);
    if (near < 170 * A.s && Math.hypot(ball.vx, ball.vy) < 380) moveTo(c, ball.x - dx / d * 10, ball.y - dy / d * 10, 260, dt);
    else moveTo(c, lerp(ball.x, bx, 0.5) + Math.sin(cur.t) * 60, lerp(ball.y, by, 0.5), 120, dt);
  }
  if (cur.me >= cur.need) return 'win';
  return null;
}
function playTopla(cur, dt) {
  const g = cur.g, A = cur.A, c = BT.creature, T = cur.tool, s = A.s, L = g.level, up = cur.grav < 0;
  if (g.tool === 'kase') {
    cur.spawnT -= dt;
    if (cur.spawnT <= 0) {
      cur.spawnT = Math.max(0.42, 0.95 - 0.045 * L) * (g.twist === 'kalabalik' ? 0.7 : 1);
      const [x, y] = P(A, 0.08 + 0.84 * Math.random(), up ? 0.97 : 0.03);
      cur.stars.push({ x, y, vx: cur.wind * 0.25, vy: (up ? -1 : 1) * (70 + 9 * L + Math.random() * 30), r: 9 * s, got: null, ph: Math.random() * TAU });
    }
    const cupR = (30 + 14 * T.on) * s;
    for (const st of cur.stars) {
      if (st.got) continue;
      st.x += (st.vx + Math.sin(cur.t * 2 + st.ph) * 22) * dt; st.y += st.vy * dt; st.x = clamp(st.x, A.x0 + 8, A.x1 - 8);
      if (Math.abs(st.x - T.x) < cupR && Math.abs(st.y - T.y) < 14 * s) { st.got = 'me'; score(cur, 'me', st.x, st.y); }
      else if (Math.hypot(st.x - c.x, st.y - c.y) < c.r + st.r) { st.got = 'it'; score(cur, 'it', st.x, st.y); }
      if (st.y > A.y1 + 10 || st.y < A.y0 - 10) st.got = 'lost';
    }
    // it catches too: under the lowest falling star (or it waits in the middle)
    const fall = cur.stars.filter(q => !q.got).sort((a, b) => up ? a.y - b.y : b.y - a.y)[0];
    const sp = g.role === 'takim' ? 150 + 12 * L : 95 + 16 * L;
    if (fall) moveTo(c, fall.x, fall.y + (up ? -1 : 1) * 30, sp, dt); else moveTo(c, A.cx, A.cy, 80, dt);
  } else if (g.tool === 'fener') {
    const R = LIGHT(cur);
    for (const st of cur.stars) {
      if (st.got) continue;
      const d = Math.hypot(st.x - T.x, st.y - T.y);
      st.seen = d < R * 0.75 ? Math.min(1, st.seen + dt * 3) : Math.max(0, st.seen - dt * 0.8);
      if (d < R * 0.32 && T.on > 0.5) { st.hold = (st.hold || 0) + dt; if (st.hold > 0.45) { st.got = 'me'; score(cur, 'me', st.x, st.y); } } else st.hold = 0;
      if (Math.hypot(st.x - c.x, st.y - c.y) < c.r + st.r + 4) { st.got = 'it'; score(cur, 'it', st.x, st.y); }
    }
    // it sniffs its way to a star it can feel (slowly; faster at higher levels)
    if (!cur.sniff || cur.sniff.got) cur.sniff = softPick(cur.stars.filter(q => !q.got), q => 1 / (60 + Math.hypot(q.x - c.x, q.y - c.y)));
    if (cur.sniff) moveTo(c, cur.sniff.x + Math.sin(cur.t * 3) * 25, cur.sniff.y + Math.cos(cur.t * 2.3) * 20, (g.role === 'takim' ? 45 : 28) + 6 * L, dt);
  } else {                                          // magnet: floating stars
    for (const b of cur.bodies) {
      if (b.got) continue;
      if (Math.random() < dt * 0.9) { b.vx += (Math.random() - 0.5) * 160; b.vy += (Math.random() - 0.5) * 160; }
      stepBody(cur, b, dt);
      if (Math.hypot(b.x - T.x, b.y - T.y) < b.r + 10 * s) { b.got = 'me'; score(cur, 'me', b.x, b.y); }
      else if (Math.hypot(b.x - c.x, b.y - c.y) < b.r + c.r) { b.got = 'it'; score(cur, 'it', b.x, b.y); }
    }
    cur.bodies = cur.bodies.filter(b => !b.got);
    const tgt = cur.bodies.slice().sort((a, b) => Math.hypot(a.x - c.x, a.y - c.y) - Math.hypot(b.x - c.x, b.y - c.y))[0];
    if (tgt) moveTo(c, tgt.x, tgt.y, (g.role === 'takim' ? 90 : 55) + 12 * L, dt);
  }
  if (cur.stars.length > 60) cur.stars = cur.stars.filter(q => !q.got);
  if (g.role === 'takim') return cur.me + cur.it >= cur.need ? 'win' : null;
  if (cur.me >= cur.need) return 'win';
  if (cur.it >= cur.need) return 'lose';
  return null;
}
function playYuva(cur, dt) {
  const g = cur.g, A = cur.A, c = BT.creature, L = g.level;
  for (const n of cur.lay.nests) if (g.twist === 'kacan' && n.who === 'me') n.u = clamp(n.u0 + (n.u0 < 0.5 ? 1 : -1) * 0.18 * (0.5 - 0.5 * Math.cos(cur.t * 0.4)), 0.1, 0.9);
  const nestPos = n => P(A, n.u, 1 - (n.r * 0.5) / A.H);
  cur.bump = true;
  for (const b of cur.bodies) {
    if (b.home) { const n = cur.lay.nests.find(q => q.who === b.home) || cur.lay.nests[0], [nx, ny] = nestPos(n); b.x = lerp(b.x, nx + Math.cos(b.ph + cur.t) * n.r * 0.45, Math.min(1, dt * 3)); b.y = lerp(b.y, ny + Math.sin(b.ph * 2 + cur.t * 1.3) * n.r * 0.2, Math.min(1, dt * 3)); continue; }
    b.hopT -= dt;
    if (b.hopT <= 0 && world.t - (b.grounded ?? -9) < 0.2) { b.hopT = 1.4 + Math.random() * 2.2; b.vx += (Math.random() - 0.5) * 200; b.vy -= 200 + Math.random() * 100; }
    stepBody(cur, b, dt);
    for (const n of cur.lay.nests) {
      const [nx, ny] = nestPos(n);
      if (Math.hypot(b.x - nx, b.y - ny) < n.r * 0.85 && Math.hypot(b.vx, b.vy) < 380 && world.t - (b.pushT ?? -9) < 2) { b.inT = (b.inT || 0) + dt; b.inN = n.who; if (b.inT > 0.35) { b.home = n.who; score(cur, n.who, b.x, b.y); break; } }
      else if (b.inN === n.who) b.inT = 0;
    }
  }
  // it herds: get behind a free light and push it toward a nest
  const myNest = cur.lay.nests.find(n => n.who === (g.role === 'rakip' ? 'it' : 'me'));
  const free = cur.bodies.filter(b => !b.home);
  if (myNest && free.length) {
    const [nx, ny] = nestPos(myNest);
    if (!cur.herd || cur.herd.home) cur.herd = free.sort((a, b) => Math.abs(a.x - nx) - Math.abs(b.x - nx))[0];
    const b = cur.herd, dx = nx - b.x, dy = ny - b.y, d = Math.hypot(dx, dy) || 1;
    moveTo(c, b.x - dx / d * (b.r + c.r + 6), b.y - dy / d * (b.r + c.r + 6) - 4, (g.role === 'takim' ? 95 : 42) + 14 * L, dt);
  } else moveTo(c, A.cx, A.cy, 80, dt);
  if (g.role === 'takim') return cur.me >= cur.need ? 'win' : null;
  if (cur.me >= cur.need) return 'win';
  if (cur.it >= cur.need) return 'lose';
  if (!free.length) return cur.me > cur.it ? 'win' : 'lose';
  return null;
}
function playSaklambac(cur, dt) {
  const A = cur.A, c = BT.creature, T = cur.tool, H = cur.hide, L = cur.g.level, bushes = cur.lay.bushes;
  H.t += dt;
  for (const b of bushes) b.shake = Math.max(0, b.shake - dt * 2);
  if (H.phase === 'sakla') {                    // it goes off to hide while all is dark
    if (!H.bush) { H.bush = pick(bushes.filter(b => b !== H.last)); for (const d of H.decoys) d.bush = pick(bushes.filter(b => b !== H.bush)); }
    const [x, y] = P(A, H.bush.u, H.bush.v);
    moveTo(c, x, y + 4, 520, dt);
    if (H.t > 1.4) { H.phase = 'ara'; H.t = 0; H.peek = 3 + L * 0.8; c.x = x; c.y = y + 4; }
    return null;
  }
  if (H.phase === 'bulundu') {
    const [x, y] = P(A, H.bush.u, H.bush.v); moveTo(c, x, y - 70 * A.s, 200, dt);
    if (H.t > 1.1) { H.phase = 'sakla'; H.t = 0; H.last = H.bush; H.bush = null; }
    return cur.me >= cur.need ? 'win' : null;
  }
  const [x, y] = P(A, H.bush.u, H.bush.v); c.x = lerp(c.x, x + Math.sin(H.t * 1.3) * 4, Math.min(1, dt * 4)); c.y = lerp(c.y, y + 4, Math.min(1, dt * 4)); c.vx = c.vy = 0;
  H.peek -= dt;
  if (H.peek <= 0) { H.peek = 4 + L * 0.9 + Math.random() * 2; H.bush.shake = 1; H.glint = 0.6; BT.audio?.play?.('hit', cur.g.hue, 0.2, x); }
  H.glint = Math.max(0, (H.glint || 0) - dt);
  for (const d of H.decoys) { d.t -= dt; if (d.t <= 0 && d.bush) { d.t = 3 + Math.random() * 4; d.bush.shake = 0.8; d.glint = 0.5; } d.glint = Math.max(0, (d.glint || 0) - dt); }
  const R = LIGHT(cur);
  if (T.on > 0.5 && Math.hypot(T.x - c.x, T.y - c.y) < R * 0.55) {
    H.phase = 'bulundu'; H.t = 0; H.bush.shake = 1; score(cur, 'me', c.x, c.y); BT.creatureLook?.express?.('joy', 0.9); BT.creatureLook?.express?.('surprise', 0.6);
  }
  for (const d of H.decoys) if (d.bush && T.on > 0.5) { const [dx, dy] = P(A, d.bush.u, d.bush.v); if (Math.hypot(T.x - dx, T.y - dy) < R * 0.45) { cur.pop.push({ x: dx, y: dy, t: 0, hue: 160, fly: 1 }); d.bush = pick(bushes.filter(b => b !== H.bush)); } }
  return null;
}
function playEzgi(cur, dt) {
  const A = cur.A, c = BT.creature, M = cur.mel, bells = cur.lay.bells, L = cur.g.level;
  for (const b of bells) b.lit = Math.max(0, b.lit - dt * 2.2);
  const ring = (i, who) => {
    const b = bells[i], [x, y] = P(A, b.u, b.v); b.lit = 1; b.who = who;
    BT.audio?.play?.('note', cur.g.hue, 0.9, x, { deg: b.deg, len: 0.45, vel: 0.9, bell: true });
    cur.pop.push({ x, y, t: 0, hue: who === 'me' ? AMBER : cur.g.hue, ring: 1 });
  };
  const seq = cur.seq.slice(0, cur.seq.length);
  if (M.phase === 'goster') {                    // it plays the tune, flying from bell to bell
    M.t += dt;
    const gap = Math.max(0.42, 0.8 - 0.04 * L);
    const i = Math.floor(M.t / gap);
    if (i >= 0 && i < seq.length) {
      const b = bells[seq[i]], [x, y] = P(A, b.u, b.v);
      moveTo(c, x, y - 34 * A.s, 700, dt);
      if (M.i <= i && M.t - i * gap > gap * 0.45) { ring(seq[i], 'it'); M.i = i + 1; }
    } else if (i >= seq.length) { M.phase = 'sira'; M.pos = 0; M.wait = 0; moveTo(c, A.cx, A.y0 + 40, 200, dt); }
    return null;
  }
  // the player's turn: tap the bells in the same order
  moveTo(c, A.cx + Math.sin(cur.t) * 40, A.y0 + 46 * A.s, 120, dt);
  M.wait += dt;
  if (cur.tap) {
    cur.tap = false; M.wait = 0;
    const T = cur.tool; let hit = -1, best = Infinity;
    bells.forEach((b, i) => { const [x, y] = P(A, b.u, b.v), d = Math.hypot(x - T.x, y - T.y); if (d < b.r + 26 * A.s && d < best) { best = d; hit = i; } });
    if (hit >= 0) {
      ring(hit, 'me');
      if (hit === seq[M.pos]) { M.pos++; if (M.pos >= seq.length) { cur.me++; cur.round++; BT.creatureLook?.express?.('joy', 0.8); if (cur.round >= cur.rounds) return 'win'; cur.seq.push(Math.floor(Math.random() * bells.length)); M.phase = 'goster'; M.t = -1; M.i = 0; } }
      else { cur.mistakes++; BT.audio?.play?.('drop', cur.g.hue, 0.5, T.x); BT.creatureLook?.express?.('surprise', 0.6); if (cur.mistakes >= 3) return 'lose'; M.phase = 'goster'; M.t = -0.8; M.i = 0; }
    }
  }
  if (M.wait > 10) { M.phase = 'goster'; M.t = -0.5; M.i = 0; }
  return null;
}
const PLAY = { can: playCan, topla: playTopla, yuva: playYuva, saklambac: playSaklambac, ezgi: playEzgi };

// ---------------------------------------------------------------- the walk: your finger holds its hand
function findWish(c) {
  const opts = [];
  try { for (const q of BT.toys?.list?.() || []) if (q.build >= 1) opts.push({ x: q.x, y: (q._base ?? BT.terrain.heightAt(q.x)) - 70, w: 1.2 }); } catch (_) {}
  try { for (const d of BT.terrain?.discoveries || []) opts.push({ x: d.x, y: d.y - 40, w: 2 }); } catch (_) {}
  try { for (const s of BT.build?.list?.() || []) opts.push({ x: s.x, y: BT.terrain.heightAt(s.x) - 120, w: 0.6 }); } catch (_) {}
  const near = opts.filter(o => Math.abs(o.x - c.x) < 650 && Math.abs(o.x - c.x) > 60);
  return softPick(near, o => o.w / (100 + Math.abs(o.x - c.x)));
}
function walkStep(cur, dt) {
  const c = BT.creature, I = BT.input, W = cur.w, g = cur.g;
  c.mode = 'physics';
  const holding = I.down && I.by === 'play';
  if (holding) { const [wx, wy] = view.toWorld(I.sx, I.sy - 30); W.px = wx; W.py = Math.min(wy, BT.terrain.heightAt(wx) - 20); W.free = 0; W.held += dt; }
  else W.free += dt;
  W.t += dt; W.far = Math.max(W.far, Math.abs(c.x - W.x0));
  // its own wishes: now and then it leans toward something it finds interesting
  W.wishT -= dt;
  if (W.wishT <= 0) { W.wishT = 3 + Math.random() * 4; W.wish = findWish(c); if (W.wish) { BT.creatureLook?.lookAt?.(W.wish.x, W.wish.y, 2.5); BT.creatureLook?.express?.('curious', 0.5); } }
  let tx = W.px, ty = W.py;
  if (W.wish && holding) { tx += (W.wish.x - tx) * 0.12; ty += (W.wish.y - ty) * 0.08; }   // a tug on your hand
  if (!holding && W.wish && W.free > 1) { tx = W.wish.x; ty = W.wish.y; }              // let go: it runs off to it
  if (!c._rope && !c._ride) {
    const dx = tx - c.x, dy = ty - c.y, d = Math.hypot(dx, dy);
    const k = holding ? 14 + Math.max(0, d - 220) * 0.06 : 2.5, damp = holding ? 3.2 : 1.1;
    c.vx += (dx * k - c.vx * damp) * dt;
    c.vy += (dy * k - c.vy * damp - physics.gravity * (holding ? 0.62 : 0.4)) * dt;    // light as a balloon on a string
  }
  // it keeps having fun on the way: hops, flips, little whoops
  W.hopT -= dt;
  if (W.hopT <= 0) {
    W.hopT = 2.2 + Math.random() * 3;
    if (!c._rope && !c._ride) { c.vy -= 320 + Math.random() * 200; c.vx += (Math.random() - 0.5) * 300; }
    BT.creatureLook?.express?.('joy', 0.5);
  }
  const sp = Math.hypot(c.vx, c.vy);
  W.noteT -= dt;
  if (sp > 520 && W.noteT <= 0) { W.noteT = 0.45; BT.audio?.play?.('note', g.hue, 0.5, c.x, { deg: clamp(Math.round(sp / 140), 2, 9), len: 0.22, vel: 0.6 }); }
  if (sp > 30) c.heading = Math.atan2(c.vy, c.vx);
  // let go for long, or tired: it thanks you and goes on alone
  const tired = W.t > 160 || (BT.creature.mood?.tired ?? 0) > 0.95;
  if (W.free > 9 || (tired && !holding)) {
    g.love += 0.3 + Math.min(1, W.held / 40) + Math.min(0.6, W.fun * 0.05); g.played++;
    S.cool = 140 + Math.random() * 100;
    BT.releaseInput('play'); BT.creatureLook?.express?.('joy', 0.8);
    BT.bus.emit('game', { phase: 'end', result: 'gezi', far: Math.round(W.far), fun: W.fun });
    c.mode = 'fly'; return true;
  }
  return false;
}
function drawWalk(ctx, cur) {
  const c = BT.creature, W = cur.w, I = BT.input, holding = I.down && I.by === 'play';
  const a = holding ? 1 : clamp(1 - W.free / 9, 0.15, 1) * 0.6;
  const hx = holding ? W.px : lerp(W.px, c.x, clamp(W.free / 2, 0, 0.85)), hy = holding ? W.py : lerp(W.py, c.y - 20, clamp(W.free / 2, 0, 0.85));
  // the string sags between your hand and it
  const mx = (hx + c.x) / 2, my = Math.max(hy, c.y) + Math.min(120, Math.hypot(hx - c.x, hy - c.y) * 0.25);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo(mx, my, c.x, c.y); glow(ctx, AMBER, a * 0.8, 1.6);
  ctx.restore();
  if (holding || W.free < 9) drawTool(ctx, cur, hx, hy, 0.8, a);
  if (W.wish && Math.random() < 0.02) BT.creatureLook?.lookAt?.(W.wish.x, W.wish.y, 1);
}

// ---------------------------------------------------------------- the activity: invite, travel, build, play, again
function cleanup() {
  BT.releaseInput?.('play'); BT.camTarget = null; BT.focus = null;
  const c = BT.creature; if (c.mode === 'scripted') c.mode = 'fly';
  S.cur = null;
}
const davet = {
  id: 'oyun.davet', prior: 0.3, tags: ['oyun', 'sosyal'], maxTime: 900, keep: true,
  // the longer it has wanted to play with you, the more it wants to
  score(c) { return S.cool > 0 || c.mode === 'sleep' || S.cur || BT.away || BT.dream?.active?.() ? 0 : 1.2 + Math.min(S.want, 40) * 0.15; },
  start(c) {
    const wantWalk = S.force === 'gezi' || (!S.force && S.games.some(q => q.played > 0) && Math.random() < clamp(0.3 + 0.08 * S.walk.love, 0.15, 0.6));
    if (S.force === 'gezi') S.force = null;
    const g = wantWalk ? S.walk : chooseGame();
    if (wantWalk) { const h = BT.creatureLook?.hue?.() ?? 200; S.walk.hue = Math.abs(((h - AMBER + 540) % 360) - 180) < 60 ? (h + 170) % 360 : h; }
    const cur = S.cur = { g, phase: 'gel', t: 0, pt: 0, tool: { x: c.x, y: c.y, tx: c.x, ty: c.y, vx: 0, vy: 0, on: 0, tilt: 0 }, pop: [], fx: [], knocks: [], round: 0 };
    return cur;
  },
  update(cur, dt) {
    const c = BT.creature, g = cur.g; cur.pt += dt;
    if (cur.phase !== 'gezi') c.mode = 'scripted';
    const go = p => { cur.phase = p; cur.pt = 0; };
    if (cur.phase === 'gel') {                  // it comes close to the glass
      const [x, y] = view.toWorld(view.W / 2, view.H * 0.42);
      if (moveTo(c, x, y, 300, dt) || cur.pt > 5) go('davet');
      cur.tool.x = c.x + 34; cur.tool.y = c.y + 6;
      return false;
    }
    if (cur.phase === 'davet') {                // knock, knock — and it holds out the thing it made
      const [x, y] = view.toWorld(view.W / 2, view.H * 0.42);
      moveTo(c, x + Math.sin(cur.pt * 2) * 6, y + Math.sin(cur.pt * 3.1) * 4, 120, dt);
      cur.tool.x = c.x + 34 * Math.max(1, view.zoom); cur.tool.y = c.y + 6 + Math.sin(cur.pt * 4) * 4;
      if (Math.floor((cur.pt - dt) / 1.15) !== Math.floor(cur.pt / 1.15) && cur.pt < 8.5) {
        const [sx, sy] = view.toScreen(c.x, c.y); cur.knocks.push({ sx, sy, t: 0 }); cur.knocks.push({ sx, sy, t: -0.16 });
        BT.audio?.play?.('hit', g.hue, 0.35, c.x); BT.creatureLook?.express?.('surprise', 0.2);
      }
      if (learn.held) {                         // accepted
        BT.takeInput('play'); g.love += 0.5; S.decl = 0;
        BT.creatureLook?.express?.('joy', 1); BT.audio?.play?.('discover', g.hue, 0.8, c.x);
        if (g.goal === 'gezi') { cur.w = { px: c.x, py: c.y, t: 0, free: 0, held: 0, wishT: 2, wish: null, hopT: 3, noteT: 0, fun: 0, far: 0, x0: c.x }; go('gezi'); }
        else { cur.A = makeArena(); go('yol'); }
      } else if (cur.pt > 9.5) { g.love -= 0.4; S.decl++; go('kus'); }
      return false;
    }
    if (cur.phase === 'kus') {                  // not now. it drifts away, a little down
      c.y += 25 * dt; c.x += 30 * dt * Math.sign(Math.sin(g.id)); c.vx = 0; c.vy = 25;
      if (cur.pt > 2.2) { S.cool = 110 + 70 * Math.min(S.decl, 4); return true; }
      return false;
    }
    if (cur.phase === 'gezi') return walkStep(cur, dt);
    const A = cur.A;
    if (cur.phase === 'yol') {                  // off to the games district, carrying the thing
      BT.camTarget = { x: c.x, y: c.y + 60 };
      const arrived = moveTo(c, A.cx, A.cy, 900 + 400 * cur.pt, dt);
      cur.tool.x = c.x + 30; cur.tool.y = c.y + 8;
      if (arrived || cur.pt > 3.5) { c.x = A.cx; c.y = A.cy; newRound(cur); cur.build = 0; go('kur'); }
      return false;
    }
    BT.camTarget = { x: A.cx, y: A.cy - 6 };
    BT.focus = { x: A.cx, y: A.cy, r: Math.max(A.W, A.H) * 0.62, a: 0.62 };
    toolUpdate(cur, dt);
    if (cur.phase === 'kur') {                  // it builds the level, piece by piece
      cur.build = Math.min(1, cur.pt / 1.8);
      const obs = cur.lay.obs, k = Math.min(obs.length - 1, Math.floor(cur.build * obs.length));
      if (obs.length && k >= 0) { const [x, y] = P(A, obs[k].u, obs[k].v); moveTo(c, x, y - 30, 600, dt); }
      else moveTo(c, A.cx + Math.cos(cur.pt * 3) * A.W * 0.3, A.cy + Math.sin(cur.pt * 3) * A.H * 0.2, 500, dt);
      if (cur.pt > 2) { go('oyna'); cur.t = 0; cur.idle = 0; }
      return false;
    }
    if (cur.phase === 'oyna') {
      cur.t += dt;
      for (const o of cur.lay.obs) o.flash = Math.max(0, o.flash - dt * 3);
      let res = null; try { res = PLAY[g.goal](cur, dt); } catch (e) { console.error('[play ' + g.goal + ']', e); res = 'lose'; }
      if (!res && cur.t > cur.T) res = (g.role === 'rakip' && g.goal === 'yuva') ? (cur.me > cur.it ? 'win' : 'lose') : 'lose';
      if (!res && cur.idle > 16 && g.goal !== 'ezgi') res = 'gitti';
      if (!res && cur.idle > 28) res = 'gitti';
      if (res) finish(cur, res);
      return false;
    }
    if (cur.phase === 'sonuc') {
      if (cur.result === 'win') { moveTo(c, A.cx + Math.cos(cur.pt * 5) * 60, A.cy - 40 + Math.sin(cur.pt * 5) * 60, 600, dt); if (Math.random() < dt * 5) BT.creatureLook?.burst?.(A.x0 + Math.random() * A.W, A.y0 + Math.random() * A.H * 0.6, Math.random() < 0.5 ? AMBER : g.hue, 6); }
      else if (cur.result === 'gitti') { moveTo(c, A.cx, A.cy, 60, dt); }
      else { moveTo(c, A.cx, A.cy + 40, 50, dt); c.heading = lerp(c.heading, Math.PI / 2, dt); }
      if (cur.pt > 2.6) go(cur.result === 'gitti' ? 'veda' : 'tekrar');
      return false;
    }
    if (cur.phase === 'tekrar') {               // again? it holds the thing out once more
      moveTo(c, A.cx, A.cy - 20, 200, dt);
      cur.tool.tx = c.x + 36; cur.tool.ty = c.y + 6;
      if (S.tapT > world.t - 0.3 && cur.pt > 0.5) {
        g.love += 1; learn.bump('act:oyun.davet', 0.05); S.tapT = -9;
        BT.creatureLook?.express?.('joy', 1); BT.audio?.play?.('discover', g.hue, 0.7, c.x);
        cur.round++; newRound(cur); cur.build = 0; go('kur');
      } else if (cur.pt > 6.5) go('veda');
      return false;
    }
    if (cur.phase === 'veda') {                 // goodbye; the place stays
      BT.camTarget = null; BT.focus = null; BT.releaseInput('play');
      moveTo(c, A.cx, A.y0 - 60, 160, dt);
      if (cur.pt > 1.6) { S.cool = 150 + Math.random() * 120; return true; }
      return false;
    }
    return true;
  },
  end() { cleanup(); if (S.cool <= 0) S.cool = 60; }
};
function finish(cur, res) {
  const g = cur.g; cur.result = res; cur.phase = 'sonuc'; cur.pt = 0;
  g.played++;
  const left = 1 - cur.t / cur.T;
  if (res === 'win') { g.wins++; g.level += left > 0.5 && g.goal !== 'ezgi' ? 2 : 1; g.love += 0.3; BT.audio?.play?.('discover', g.hue, 1, cur.A.cx); BT.creatureLook?.express?.('joy', 1); }
  else if (res === 'lose') { g.level = Math.max(1, g.level - 1); g.love += 0.15; BT.audio?.play?.('drop', g.hue, 0.7, cur.A.cx); }
  else { g.love -= 0.2; BT.creatureLook?.express?.('curious', 0.6); }
  g.level = Math.min(g.level, 30);
  BT.bus.emit('game', { phase: 'end', result: res, goal: g.goal, level: g.level });
}

// ---------------------------------------------------------------- drawing
const glow = (ctx, hue, a, w, l = 70) => { ctx.strokeStyle = hsla(hue, 90, l, a * 0.22); ctx.lineWidth = w * 3.2; ctx.stroke(); ctx.strokeStyle = hsla(hue, 95, l + 8, a); ctx.lineWidth = w; ctx.stroke(); };
const { hsla } = BT.util;
function vis(cur, x, y, min = 0.08) {
  if (!cur.dark) return 1;
  if (cur.g.goal === 'saklambac' && cur.hide?.phase === 'sakla') return min * 0.5;
  const R = LIGHT(cur), d = Math.hypot(x - cur.tool.x, y - cur.tool.y);
  return clamp(1.2 - d / R, min, 1);
}
function drawTool(ctx, cur, x, y, scale = 1, a = 1) {
  const T = cur.tool, s = (cur.A?.s || 1) * scale, on = T.on, tool = cur.g.tool;
  ctx.save(); ctx.translate(x, y); ctx.globalCompositeOperation = 'lighter';
  const pulse = 0.75 + 0.25 * Math.sin(world.t * 6);
  ctx.beginPath(); ctx.arc(0, 0, 26 * s * (1 + 0.3 * on), 0, TAU); ctx.fillStyle = hsla(AMBER, 100, 60, 0.06 * a * (1 + on)); ctx.fill();
  if (tool === 'kase') {
    const R = (30 + 14 * on) * s, up = cur.grav < 0;
    ctx.beginPath(); ctx.arc(0, 0, R, up ? Math.PI : 0, up ? TAU : Math.PI); glow(ctx, AMBER, a, 2.6 * s);
  } else if (tool === 'fener') {
    ctx.beginPath(); ctx.arc(0, 0, 8 * s, 0, TAU); ctx.fillStyle = hsla(AMBER, 100, 75, a * (0.5 + 0.5 * on)); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-7 * s, -10 * s); ctx.quadraticCurveTo(0, -20 * s, 7 * s, -10 * s); glow(ctx, AMBER, a * 0.8, 1.6 * s);
  } else if (tool === 'ruzgar') {
    for (let i = 0; i < 3; i++) {
      const r0 = (8 + i * 7) * s * (1 + 0.5 * on), sp = world.t * (2 + 6 * on) + i * 2;
      ctx.beginPath(); ctx.arc(0, 0, r0, sp, sp + 4); glow(ctx, AMBER, a * (0.9 - i * 0.2), 1.8 * s);
    }
    if (on > 0.1) for (let i = 0; i < 8; i++) { const an = i / 8 * TAU + world.t, r1 = 30 * s + ((world.t * 160 + i * 37) % (120 * s)); ctx.beginPath(); ctx.moveTo(Math.cos(an) * r1, Math.sin(an) * r1); ctx.lineTo(Math.cos(an) * (r1 + 14 * s), Math.sin(an) * (r1 + 14 * s)); glow(ctx, AMBER, a * on * 0.5, 1.2 * s); }
  } else if (tool === 'miknatis') {
    ctx.beginPath(); ctx.arc(0, -2 * s, 11 * s, Math.PI, TAU); ctx.moveTo(-11 * s, -2 * s); ctx.lineTo(-11 * s, 10 * s); ctx.moveTo(11 * s, -2 * s); ctx.lineTo(11 * s, 10 * s); glow(ctx, AMBER, a, 3 * s);
    if (on > 0.1) for (let i = 0; i < 3; i++) { const r1 = (130 * s) * (1 - ((world.t * 0.9 + i / 3) % 1)); ctx.beginPath(); ctx.arc(0, 0, r1, 0, TAU); glow(ctx, AMBER, a * on * 0.12 * (1 - r1 / (130 * s)), 1 * s); }
  } else if (tool === 'raket') {
    ctx.rotate(T.tilt || 0); ctx.beginPath(); ctx.moveTo(-62 * s, 0); ctx.lineTo(62 * s, 0); glow(ctx, AMBER, a * (0.8 + 0.2 * (T.flash || 0)), (4 + 2 * on) * s);
  } else if (tool === 'el') {                    // an open loop of light: take my hand
    ctx.beginPath(); ctx.ellipse(0, 0, 11 * s * (1 + 0.15 * pulse), 8 * s, 0, 0, TAU); glow(ctx, AMBER, a, 2.4 * s);
    for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(k * 6 * s, -7 * s); ctx.lineTo(k * 7 * s, -15 * s); glow(ctx, AMBER, a * 0.8, 1.8 * s); }
  } else {
    ctx.beginPath(); ctx.arc(0, 0, (9 + 3 * on) * s, 0, TAU); glow(ctx, AMBER, a, 2.4 * s); ctx.beginPath(); ctx.moveTo(0, 9 * s); ctx.lineTo(0, 24 * s); glow(ctx, AMBER, a * 0.8, 2 * s);
  }
  ctx.globalAlpha = 1; ctx.restore();
  if (tool === 'raket') T.flash = Math.max(0, (T.flash || 0) - 0.06);
}
function drawArena(ctx, cur) {
  const A = cur.A, g = cur.g, b = cur.build ?? 1, L = cur.lay;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  // the frame burns down as time runs out
  const left = cur.phase === 'oyna' && cur.T < 900 ? clamp(1 - cur.t / cur.T, 0, 1) : 1, per = 2 * (A.W + A.H);
  const v = vis(cur, A.cx, A.cy, 0.35);
  ctx.beginPath(); ctx.rect(A.x0, A.y0, A.W, A.H);
  ctx.setLineDash([per * b * left, per]); glow(ctx, g.hue, 0.5 * v, 2); ctx.setLineDash([]);
  if (left < 0.25 && cur.phase === 'oyna') { ctx.beginPath(); ctx.rect(A.x0, A.y0, A.W, A.H); glow(ctx, 0, 0.25 * (0.5 + 0.5 * Math.sin(world.t * 10)), 1.2); }
  L.obs.forEach((o, i) => {
    if (b < (i + 1) / (L.obs.length + 1)) return;
    const G = obsGeo(A, o), hue = o.kind === 'yay' ? (g.hue + 120) % 360 : g.hue, vv = vis(cur, G.x, G.y, 0.18);
    ctx.beginPath();
    if (o.kind === 'tampon') ctx.arc(G.x, G.y, G.r, 0, TAU);
    else if (o.kind === 'yay') { const n = 7; for (let k = 0; k <= n; k++) { const u = k / n, x = lerp(G.ax, G.bx, u), y = lerp(G.ay, G.by, u), z = (k % 2 ? 1 : -1) * (k && k < n ? 5 : 0); ctx.lineTo(x - Math.sin(o.a) * z, y + Math.cos(o.a) * z); } }
    else { ctx.moveTo(G.ax, G.ay); ctx.lineTo(G.bx, G.by); }
    glow(ctx, hue, (0.6 + 0.4 * o.flash) * vv, o.kind === 'duvar' ? 3.2 : 2.4);
  });
  if (L.bell) {
    const [x, y] = P(A, L.bell.u, L.bell.v), r = L.bell.r * (1 + 0.25 * L.bell.flash), vv = vis(cur, x, y, 0.3);
    ctx.beginPath(); ctx.moveTo(x - r * 0.8, y + r * 0.55); ctx.quadraticCurveTo(x - r * 0.75, y - r, x, y - r); ctx.quadraticCurveTo(x + r * 0.75, y - r, x + r * 0.8, y + r * 0.55); ctx.closePath();
    ctx.fillStyle = hsla(g.hue, 90, 60, (0.08 + 0.3 * L.bell.flash) * vv); ctx.fill(); glow(ctx, g.hue, vv, 2.4);
    ctx.beginPath(); ctx.arc(x, y + r * 0.7, r * 0.18, 0, TAU); glow(ctx, g.hue, vv, 2);
  }
  for (const n of L.nests) {
    const [x, y] = P(A, n.u, 1 - (n.r * 0.5) / A.H), hue = n.who === 'me' ? AMBER : g.hue, vv = vis(cur, x, y, 0.3);
    ctx.beginPath(); ctx.ellipse(x, y + n.r * 0.3, n.r, n.r * 0.45, 0, 0, Math.PI); glow(ctx, hue, vv, 2.6);
    ctx.beginPath(); ctx.ellipse(x, y + n.r * 0.3, n.r, n.r * 0.45, 0, Math.PI, TAU); glow(ctx, hue, vv * 0.35, 1.4);
  }
  for (const bl of L.bells) {
    const [x, y] = P(A, bl.u, bl.v), hue = (g.hue + bl.deg * 45) % 360, vv = vis(cur, x, y, 0.2) * (cur.g.twist === 'karanlik' ? Math.max(bl.lit, 0.25) : 1), r = bl.r * (1 + 0.2 * bl.lit);
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = hsla(bl.who === 'me' && bl.lit > 0.1 ? AMBER : hue, 90, 60, (0.06 + 0.35 * bl.lit) * vv); ctx.fill(); glow(ctx, hue, vv * (0.6 + 0.4 * bl.lit), 2.2);
  }
  ctx.restore();
}
function drawPlay(ctx, cur) {
  const A = cur.A, g = cur.g, c = BT.creature;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const b of cur.bodies) {
    if (b.kind === 'top' && g.role === 'top') continue;
    const vv = vis(cur, b.x, b.y, b.kind === 'top' ? 0.35 : 0.15), hue = b.kind === 'yildiz' ? 52 : b.kind === 'yavru' ? (b.home === 'me' ? AMBER : b.home === 'it' ? g.hue : 160) : (g.hue + 180) % 360;
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r * (1 + 0.25 * (b.bonk || 0)), 0, TAU); ctx.fillStyle = hsla(hue, 90, 65, 0.22 * vv); ctx.fill(); glow(ctx, hue, vv, 2);
    if (b.kind === 'yavru') { ctx.fillStyle = hsla(hue, 40, 95, vv); ctx.beginPath(); ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.15, 1.6, 0, TAU); ctx.arc(b.x + b.r * 0.3, b.y - b.r * 0.15, 1.6, 0, TAU); ctx.fill(); }
  }
  for (const st of cur.stars) {
    if (st.got) continue;
    let vv = vis(cur, st.x, st.y, 0.05); if (g.tool === 'fener') vv = Math.max(st.seen * 0.9, 0.02);
    const r = st.r * (1 + 0.15 * Math.sin(world.t * 5 + st.ph));
    ctx.beginPath(); for (let k = 0; k < 10; k++) { const an = k / 10 * TAU - Math.PI / 2, rr = k % 2 ? r * 0.45 : r; ctx.lineTo(st.x + Math.cos(an) * rr, st.y + Math.sin(an) * rr); } ctx.closePath();
    ctx.fillStyle = hsla(52, 95, 70, 0.4 * vv); ctx.fill(); glow(ctx, 52, vv, 1.4);
  }
  for (const b of cur.bodies) if (b.kind === 'yildiz') { /* drawn above as bodies */ }
  ctx.restore();
}
function drawBushes(ctx, cur) {
  const A = cur.A, H = cur.hide, g = cur.g;
  ctx.save();
  for (const b of cur.lay.bushes) {
    const [x, y] = P(A, b.u, b.v), sh = Math.sin(world.t * 30) * 3 * b.shake, vv = vis(cur, x, y, 0.32), lit = clamp(vis(cur, x, y, 0) - 0.3, 0, 1);
    ctx.beginPath();
    for (let k = 0; k <= 12; k++) { const an = Math.PI + k / 12 * Math.PI, rr = b.r * (0.85 + 0.15 * Math.sin(k * 2.3 + b.ph)); ctx.lineTo(x + sh + Math.cos(an) * rr, y + 10 + Math.sin(an) * rr * 0.85); }
    ctx.closePath();
    ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = `rgba(6,10,14,${0.92 - 0.6 * lit})`; ctx.fill();
    ctx.globalCompositeOperation = 'lighter'; glow(ctx, 140, vv * 0.8, 1.8);
  }
  // a glint of eyes from behind a bush
  const eyes = (x, y, a, hue) => { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = hsla(hue, 60, 85, a); ctx.beginPath(); ctx.arc(x - 5, y - 6, 2.2, 0, TAU); ctx.arc(x + 5, y - 6, 2.2, 0, TAU); ctx.fill(); };
  if (H && H.bush && H.glint > 0) { const [x, y] = P(A, H.bush.u, H.bush.v); eyes(x, y, H.glint * 1.4, g.hue); }
  if (H) for (const d of H.decoys) if (d.bush && d.glint > 0) { const [x, y] = P(A, d.bush.u, d.bush.v); eyes(x + 8, y, d.glint * 1.4, 160); }
  ctx.restore();
}
function drawScore(ctx, cur) {
  const A = cur.A, g = cur.g, n = cur.need || 0, s = A.s; if (!n) return;
  const two = g.role === 'rakip', y = A.y0 - 16 * s, gap = Math.min(16 * s, (A.W * 0.45) / n);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const row = (count, hue, x0, dir) => { for (let i = 0; i < n; i++) { const x = x0 + dir * i * gap, on = i < count; ctx.beginPath(); ctx.arc(x, y, (on ? 4.2 : 3) * s, 0, TAU); if (on) { ctx.fillStyle = hsla(hue, 95, 65, 0.95); ctx.fill(); } else { ctx.strokeStyle = hsla(hue, 60, 70, 0.35); ctx.lineWidth = 1.2; ctx.stroke(); } } };
  const mine = g.role === 'takim' && g.goal === 'topla' ? cur.me + cur.it : cur.me;
  if (two) { row(mine, AMBER, A.x0 + 10 * s, 1); row(cur.it, g.hue, A.x1 - 10 * s, -1); }
  else row(mine, AMBER, A.cx - (n - 1) * gap / 2, 1);
  ctx.restore();
}
function drawPops(ctx, cur, dt) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const p of cur.pop) {
    p.t += dt; const k = p.t / 0.8;
    ctx.beginPath(); ctx.arc(p.x, p.y - (p.fly ? 80 * k : 0), 8 + 50 * k, 0, TAU); glow(ctx, p.hue, (1 - k) * 0.8, 2);
  }
  cur.pop = cur.pop.filter(p => p.t < 0.8);
  ctx.restore();
}
function drawTotems(ctx) {
  if (!BT.land || !S.games.length) return;
  const cx = BT.land.center('oyun'); if (!view.visible(cx - 500, cx + 500)) return;
  const list = S.games.slice().sort((a, b) => a.id - b.id), n = list.length, gap = 92;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  list.forEach((g, i) => {
    const x = cx + (i - (n - 1) / 2) * gap, gy = BT.terrain.heightAt(x), h = 70 + Math.min(g.level, 12) * 7, warm = g._warm > 0.05 && learn.heldGlow > 0.05;
    const hue = warm ? AMBER : g.hue, a = S.cur && S.cur.g === g ? 1 : 0.55 + 0.1 * Math.min(g.love, 4);
    ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x, gy - h); glow(ctx, hue, a * 0.7, 2);
    ctx.beginPath(); ctx.arc(x, gy - h - 12, 11, 0, TAU); glow(ctx, hue, a, 2);
    for (let k = 0; k < Math.min(g.wins, 8); k++) { ctx.beginPath(); ctx.arc(x + 7, gy - 12 - k * 8, 2, 0, TAU); ctx.fillStyle = hsla(AMBER, 90, 65, 0.8); ctx.fill(); }
    for (let k = 0; k < Math.min(g.gen, 5); k++) { ctx.beginPath(); ctx.arc(x - 7, gy - 12 - k * 8, 1.6, 0, TAU); ctx.fillStyle = hsla(hue, 80, 70, 0.7); ctx.fill(); }
    // its mark: the goal drawn small on top
    const yy = gy - h - 12; ctx.beginPath();
    if (g.goal === 'can') { ctx.moveTo(x - 6, yy + 4); ctx.quadraticCurveTo(x, yy - 10, x + 6, yy + 4); }
    else if (g.goal === 'topla') { for (let k = 0; k < 10; k++) { const an = k / 10 * TAU - Math.PI / 2, r = k % 2 ? 2.5 : 6; ctx.lineTo(x + Math.cos(an) * r, yy + Math.sin(an) * r); } ctx.closePath(); }
    else if (g.goal === 'yuva') { ctx.ellipse(x, yy + 2, 6, 3, 0, 0, Math.PI); }
    else if (g.goal === 'saklambac') { ctx.arc(x - 3, yy, 1.5, 0, TAU); ctx.moveTo(x + 4.5, yy); ctx.arc(x + 3, yy, 1.5, 0, TAU); }
    else { ctx.moveTo(x - 5, yy + 3); ctx.lineTo(x - 5, yy - 5); ctx.moveTo(x, yy + 3); ctx.lineTo(x, yy - 3); ctx.moveTo(x + 5, yy + 3); ctx.lineTo(x + 5, yy - 6); }
    glow(ctx, hue, a, 1.5);
  });
  ctx.restore();
}
let lastDraw = 0;
function draw(ctx, layer) {
  const cur = S.cur;
  if (layer === 'structures') { drawTotems(ctx); return; }
  if (!cur) return;
  const dt = clamp(world.t - lastDraw, 0, 0.05);
  if (layer === 'front' && cur.A && !cur.dark && cur.lay && cur.phase !== 'yol') {
    const A = cur.A, k = cur.phase === 'veda' ? Math.max(0, 1 - cur.pt) : (cur.build ?? 1);
    ctx.fillStyle = `rgba(6,7,13,${0.78 * k})`; ctx.fillRect(A.x0, A.y0, A.W, A.H);
    return;
  }
  if (layer === 'front' && cur.A && cur.dark && cur.phase !== 'yol' && cur.phase !== 'veda') {
    const T = cur.tool, R = cur.g.goal === 'saklambac' && cur.hide?.phase === 'sakla' ? 1 : LIGHT(cur);
    const gr = ctx.createRadialGradient(T.x, T.y, R * 0.3, T.x, T.y, R * 1.3);
    gr.addColorStop(0, 'rgba(3,4,9,0)'); gr.addColorStop(1, 'rgba(3,4,9,0.94)');
    ctx.fillStyle = gr; ctx.fillRect(cur.A.x0 - 1500, cur.A.y0 - 1500, cur.A.W + 3000, cur.A.H + 3000);
    return;
  }
  if (layer === 'fx' && cur.phase === 'gezi') { lastDraw = world.t; drawWalk(ctx, cur); return; }
  if (layer === 'fx') {
    lastDraw = world.t;
    if (cur.A && cur.lay && cur.phase !== 'yol') {
      drawArena(ctx, cur);
      if (cur.lay.bushes.length) drawBushes(ctx, cur);
      if (cur.phase !== 'veda') { drawPlay(ctx, cur); drawScore(ctx, cur); }
      drawPops(ctx, cur, dt);
    }
    const T = cur.tool;
    if (cur.phase === 'gel' || cur.phase === 'davet' || cur.phase === 'yol' || cur.phase === 'tekrar') drawTool(ctx, cur, T.x + (cur.phase === 'tekrar' ? 0 : 0), T.y, 0.9, 0.95);
    else if (cur.phase === 'kur' || cur.phase === 'oyna' || cur.phase === 'sonuc') drawTool(ctx, cur, T.x, T.y);
    // the first few times: a ghost of the thing slides under a ghost fingertip — "drag me"
    const early = (cur.phase === 'kur' || (cur.phase === 'oyna' && cur.t < 3 && !BT.input.down)) && S.games.reduce((n, q) => n + q.played, 0) < 3;
    if (early && cur.A) {
      const A = cur.A, k = Math.sin(world.t * 2.2), gx = A.cx + k * A.W * 0.28, gy = A.y0 + A.H * 0.8;
      ctx.save(); ctx.globalAlpha = 0.45; drawTool(ctx, cur, gx, gy - 34, 1, 0.6); ctx.restore();
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      ctx.beginPath(); ctx.arc(gx, gy, 15 * A.s, 0, TAU); ctx.fillStyle = 'rgba(233,236,245,0.10)'; ctx.fill();
      ctx.strokeStyle = 'rgba(233,236,245,0.35)'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
    }
    return;
  }
  if (layer === 'ui') {                         // knuckles on the glass
    for (const k of cur.knocks) {
      k.t += dt; if (k.t < 0) continue; const q = k.t / 0.9;
      ctx.beginPath(); ctx.arc(k.sx, k.sy, 20 + 90 * q, 0, TAU); ctx.strokeStyle = `rgba(233,236,245,${0.32 * (1 - q)})`; ctx.lineWidth = 2; ctx.stroke();
    }
    cur.knocks = cur.knocks.filter(k => k.t < 0.9);
  }
}

// ---------------------------------------------------------------- module
BT.addActivity(davet);
BT.register({
  name: 'play', order: 85, layers: ['structures', 'front', 'fx', 'ui'],
  init(data) {
    S.games = []; S.next = 1; S.cool = 35; S.cur = null;
    if (data && Array.isArray(data.games)) {
      for (const q of data.games) if (q && GOALS[q.goal] && GOALS[q.goal].tools.includes(q.tool)) S.games.push({ love: 0, played: 0, wins: 0, gen: 0, level: 1, hue: 200, seed: 1, twist: null, ...q });
      S.next = Math.max(data.next | 0, ...S.games.map(g => g.id + 1), 1);
      S.cool = clamp(+data.cool || 30, 10, 400);
      if (data.walk) { S.walk.love = +data.walk.love || 0; S.walk.played = data.walk.played | 0; }
    }
    BT.bus.on('hit', e => { const cur = S.cur, c = BT.creature; if (cur?.phase === 'gezi' && e && Number.isFinite(e.x) && Math.hypot(e.x - c.x, (e.y ?? c.y) - c.y) < 140) { cur.w.fun++; BT.creatureLook?.express?.('joy', 0.45); } });
    BT.bus.on('pdown', e => { if (e?.owner === 'play') { S.tapT = world.t; if (S.cur) S.cur.tap = true; } });
    BT.land?.provide?.('play', () => { if (!S.games.length) return []; const cx = BT.land.center('oyun'), w = S.games.length * 46 + 30; return [[cx - w, cx + w]]; });
  },
  update(dt) {
    if (!S.cur) { S.cool = Math.max(0, S.cool - dt); S.want = S.cool > 0 ? 0 : (S.want || 0) + dt; } else S.want = 0;
    // a hold near a totem tells it you liked that game
    for (const g of S.games) { g._warm = Math.max(0, (g._warm || 0) - dt); }
    if (!S.cur && learn.held && BT.land && Math.abs(BT.creature.x - BT.land.center('oyun')) < 500) {
      const near = S.games.slice().sort((a, b) => Math.abs(totemX(a) - BT.creature.x) - Math.abs(totemX(b) - BT.creature.x))[0];
      if (near && Math.abs(totemX(near) - BT.creature.x) < 70) learn.event('oyun:totem:' + near.id, { 'act:oyun.davet': 0.3 }, near);
    }
  },
  draw,
  save() { return { games: S.games.map(g => ({ id: g.id, goal: g.goal, tool: g.tool, role: g.role, twist: g.twist, level: g.level, love: +g.love.toFixed(2), played: g.played, wins: g.wins, gen: g.gen, seed: g.seed, hue: g.hue })), next: S.next, cool: Math.round(S.cool), walk: { love: +S.walk.love.toFixed(2), played: S.walk.played } }; }
});
function totemX(g) { const list = S.games.slice().sort((a, b) => a.id - b.id), n = list.length; return BT.land.center('oyun') + (list.indexOf(g) - (n - 1) / 2) * 92; }

BT.play = {
  games: () => S.games.map(g => ({ ...g })),
  walk: () => ({ ...S.walk }),
  current: () => S.cur && { far: S.cur.w ? Math.round(S.cur.w.far) : undefined, fun: S.cur.w?.fun, phase: S.cur.phase, goal: S.cur.g.goal, tool: S.cur.g.tool, role: S.cur.g.role, twist: S.cur.g.twist, level: S.cur.g.level, me: S.cur.me, it: S.cur.it, need: S.cur.need, t: S.cur.t, T: S.cur.T },
  // debug: invite now (optionally a given game shape)
  invite(shape) {
    if (S.cur) return false;
    if (shape && shape.goal === 'gezi') S.force = 'gezi';
    else if (shape) { const G = GOALS[shape.goal]; if (!G) return false; const g = invent(); Object.assign(g, { goal: shape.goal, tool: shape.tool || G.tools[0], role: shape.role || G.roles[0], twist: shape.twist ?? null, level: shape.level || 1 }); addGame(g); S.force = g; }
    S.cool = 0; BT.stopActivity(); const ok = BT.runActivity(davet); return ok;
  },
  _S: S
};
})();
