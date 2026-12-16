/* Basılı Tut — gökyüzü (sky.js)
   Gün/gece döngüsü, yıldızlar, ay, güneş, kutup ışığı, uzak dağlar, bulutlar, yağmur, rüzgâr, şimşek,
   ve yaratığın gökyüzünü değiştirdiği etkinlikler (yağmur çağırma, rüzgâr, takımyıldız, kutup ışığı, seyir).
   Sözleşme: CONTRACT.md */
(function () {
'use strict';
const BT = window.BT;
if (!BT || !BT.register) return;
const { clamp, lerp, U, mulberry32, noise1, fbm1 } = BT.util;
const TAU = Math.PI * 2;
const DAY_LEN = 360;                    // seconds of real time for a full day
const MAXC = 14;                        // constellations kept in the sky
const smooth = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
const mod = (a, n) => a - Math.floor(a / n) * n;
const rnd = (a, b) => a + Math.random() * (b - a);
const L = BT.learn;
const view = BT.view;
const ground = x => { const g = BT.terrain?.heightAt?.(x); return Number.isFinite(g) ? g : 0; };
const creatureHue = () => {
  const h = BT.creatureLook?.hue?.();
  return Number.isFinite(h) ? h : mod(360 * U(L.expr('renk', 0.15)) + 200, 360);
};
const hsl = (h, s, l) => `hsl(${mod(h, 360).toFixed(1)},${s.toFixed(1)}%,${l.toFixed(1)}%)`;
const hsla = (h, s, l, a) => `hsla(${mod(h, 360).toFixed(1)},${s.toFixed(1)}%,${l.toFixed(1)}%,${a.toFixed(3)})`;
const WARM = 'rgba(255,179,71,', WARM2 = 'rgba(255,205,130,';

// ---------------------------------------------------------------- state
const S = {
  phase: 0.765, days: 0,
  rain: 0, rainT: 0, rainHold: 0,
  wind: 0.12, windT: 0.12, windHold: 0,
  clock: 40,                         // seconds until the sky decides its own weather again
  cons: [], nid: 1,
  // derived each update
  elev: 0, dayL: 0, light: 0, starVis: 1, hue: 240, night: null,
  pal: null, gust: 0,
  flash: 0,
  emitR: -1, emitW: -9,
  last: { rain: -60, wind: -40, star: -40, aur: -90, see: -30 },
  lastNat: { shoot: 0 },
};
const shooting = [];  // {x,y,vx,vy,life,max,len,hue,_warm}
const sparks = [];    // thrown by the creature into the sky: {x0,y0,cons,pt,t,dur,hue}
const drops = [];     // rain, world coords
const splashes = [];  // {x,y,life}
const streaks = [];   // wind lines, world coords
const wisps = [];     // spiralling into a rain cloud
const clouds = [];
let bolt = null;      // lightning
const aurora = { a: 0, target: 0, until: 0, hue: 150, cx: 0, strip: null, stripHue: -1, love: 0 };
const gustObj = { love: 0 };          // target for wind rewards (streaks glow warm)

// ---------------------------------------------------------------- palette
// [phase, top, mid, horizon] in HSL. Kept dark: lightness never above ~26%.
const KF = [
  [0.000, [232, 45, 4.0], [234, 40, 6.5], [246, 36, 10]],
  [0.190, [234, 45, 5.0], [246, 38, 9.0], [262, 36, 13]],
  [0.235, [238, 46, 8.0], [268, 38, 14], [318, 46, 21]],
  [0.272, [222, 50, 12], [252, 36, 17], [345, 50, 24]],
  [0.320, [206, 55, 14], [200, 45, 18], [188, 42, 22]],
  [0.500, [204, 60, 16], [195, 50, 20], [182, 45, 25]],
  [0.680, [210, 55, 14], [206, 45, 18], [216, 40, 22]],
  [0.730, [230, 50, 11], [262, 38, 16], [336, 50, 23]],
  [0.765, [236, 48, 7.0], [268, 40, 12], [304, 46, 18]],
  [0.800, [236, 46, 5.0], [254, 40, 8.5], [272, 38, 13]],
  [0.860, [232, 45, 4.0], [236, 40, 6.5], [248, 36, 10.5]],
  [1.000, [232, 45, 4.0], [234, 40, 6.5], [246, 36, 10]],
];
const mixH = (a, b, k) => a + ((((b - a) % 360) + 540) % 360 - 180) * k;
const mix3 = (a, b, k) => [mixH(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
function palAt(p) {
  let i = 0; while (i < KF.length - 2 && p >= KF[i + 1][0]) i++;
  const A = KF[i], B = KF[i + 1], k = smooth(0, 1, (p - A[0]) / (B[0] - A[0]));
  return { top: mix3(A[1], B[1], k), mid: mix3(A[2], B[2], k), hor: mix3(A[3], B[3], k) };
}

function computeSky() {
  const p = S.phase;
  S.elev = Math.sin((p - 0.25) * TAU);
  S.dayL = smooth(-0.18, 0.35, S.elev);
  S.light = S.dayL * (1 - 0.35 * S.rain);
  S.starVis = (1 - smooth(0.02, 0.45, S.dayL)) * (1 - 0.75 * S.rain);
  const pal = palAt(p), shift = L.expr('hava:renk', 0) * 26, wet = S.rain;
  for (const k of ['top', 'mid', 'hor']) {
    const c = pal[k];
    c[0] += shift; c[1] *= 1 - 0.55 * wet; c[2] *= 1 - 0.22 * wet;
  }
  S.pal = pal; S.shift = shift;
  S.hue = mod(pal.mid[0], 360);
}

// ---------------------------------------------------------------- weather
function setRain(v, dur = 40) { S.rainT = clamp(+v || 0, 0, 1); S.rainHold = Math.max(1, dur); }
function setWind(v, dur = 40) { S.windT = clamp(+v || 0, -1, 1); S.windHold = Math.max(1, dur); }
function windAt(x) {
  const n = noise1(BT.world.t * 0.35 + (x || 0) * 0.0021, 7) - 0.5;
  return clamp(S.wind + n * (0.25 + 0.6 * Math.abs(S.wind)), -1, 1);
}
function weather(dt) {
  if (S.rainHold > 0) { S.rainHold -= dt; if (S.rainHold <= 0) { S.rainT = 0; S.clock = Math.min(S.clock, rnd(40, 90)); } }
  if (S.windHold > 0) { S.windHold -= dt; if (S.windHold <= 0) S.windT *= 0.3; }
  S.clock -= dt;
  if (S.clock <= 0) {
    S.clock = rnd(45, 120);
    if (S.rainHold <= 0) {
      const p = 0.14 + 0.12 * L.gene('hava:yagmur', 0);
      S.rainT = Math.random() < p ? rnd(0.3, 0.85) : 0;
      if (S.rainT) S.clock = rnd(30, 70);
    }
    if (S.windHold <= 0) {
      const mag = 0.05 + 0.25 * Math.random() + 0.25 * U(L.gene('hava:ruzgar', 0)) * Math.random();
      S.windT = (Math.random() < 0.5 ? -1 : 1) * mag * (S.rainT ? 1.4 : 1);
    }
  }
  const cold = (BT.season?.temp?.() ?? 0) < -0.4;               // in the cold it snows instead (season.js)
  S.rain += ((cold ? 0 : S.rainT) - S.rain) * Math.min(1, dt * (cold ? 0.8 : 0.22));
  if (S.rain < 0.002 && !S.rainT) S.rain = 0;
  S.wind += (S.windT - S.wind) * Math.min(1, dt * 0.3);
  S.gust = windAt(view.cam.x);
  if (Math.abs(S.rain - S.emitR) > 0.08 || Math.abs(S.wind - S.emitW) > 0.1) {
    S.emitR = S.rain; S.emitW = S.wind;
    BT.bus.emit('weather', { rain: S.rain, wind: S.wind });
  }
}

// ---------------------------------------------------------------- sky panorama (stars live on a wide wrapping band)
let P = 1400, stars = null, starGroups = null, starsKey = '', milky = null;
function skyOff() { return (S.days + S.phase) * P * 0.3 + view.cam.x * 0.03 * view.zoom; }
function wrapNear(x) { return x - P * Math.round((x - view.W / 2) / P); }   // panorama → nearest screen x
function buildStars() {
  const W = view.W, H = view.H;
  P = Math.max(1400, Math.ceil(W + 600));
  const r = mulberry32((BT.world.seed || 1) * 7 + 13), n = Math.round(P * H * 0.00046);
  stars = []; starGroups = [[], [], []];
  for (let i = 0; i < n; i++) {
    const v = Math.pow(r(), 1.35), y = v * H * 0.84;
    const big = r() < 0.07;
    const s = {
      u: r(), y, size: big ? 1.6 + r() * 1.1 : 0.6 + r() * 0.9,
      base: (0.35 + 0.65 * r()) * (1 - smooth(0.55, 0.84, y / H)), tw: 0.6 + r() * 3.2, ph: r() * TAU, big,
    };
    stars.push(s); starGroups[r() < 0.6 ? 0 : (r() < 0.7 ? 1 : 2)].push(s);
  }
  buildMilky(r, H);
  starsKey = W + 'x' + H;
}
function buildMilky(r, H) {
  const w = Math.ceil(P / 2), h = Math.ceil(H * 0.42);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const g = cv.getContext('2d');
  const band = x => h * (0.42 + 0.22 * Math.sin(x / w * TAU + 0.8) + 0.07 * Math.sin(x / w * TAU * 3 + 2));
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 170; i++) {
    const x = r() * w, y = band(x) + (r() - 0.5) * h * 0.16, rad = 10 + r() * 34;
    const hue = 225 + r() * 60;
    for (const dx of [-w, 0, w]) {
      if (x + dx < -rad || x + dx > w + rad) continue;
      const gr = g.createRadialGradient(x + dx, y, 0, x + dx, y, rad);
      gr.addColorStop(0, hsla(hue, 50, 55, 0.05)); gr.addColorStop(1, hsla(hue, 50, 40, 0));
      g.fillStyle = gr; g.fillRect(x + dx - rad, y - rad, rad * 2, rad * 2);
    }
  }
  g.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 40; i++) {
    const x = r() * w, y = band(x) + (r() - 0.5) * h * 0.05, rad = 5 + r() * 12;
    for (const dx of [-w, 0, w]) {
      const gr = g.createRadialGradient(x + dx, y, 0, x + dx, y, rad);
      gr.addColorStop(0, 'rgba(0,0,0,0.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(x + dx - rad, y - rad, rad * 2, rad * 2);
    }
  }
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 1400; i++) {
    const x = r() * w, y = band(x) + (r() + r() + r() - 1.5) * h * 0.14;
    g.fillStyle = hsla(220 + r() * 50, 40, 80, 0.15 + r() * 0.45);
    g.fillRect(x, y, 0.6, 0.6);
  }
  milky = cv;
}

// aurora strip: column 0 = its hue, 1 = shifted hue, 2 = warm (approved)
function auroraStrip(h) {
  if (aurora.strip && Math.abs(aurora.stripHue - h) < 4) return aurora.strip;
  const cv = aurora.strip || document.createElement('canvas'); cv.width = 3; cv.height = 128;
  const g = cv.getContext('2d'); g.clearRect(0, 0, 3, 128);
  const cols = [[h, 0], [h + 55, 0], [34, 1]];
  cols.forEach(([hh, w], i) => {
    const gr = g.createLinearGradient(0, 0, 0, 128);
    gr.addColorStop(0, hsla(hh + 70, 80, 55, 0));
    gr.addColorStop(0.4, hsla(hh + 40, 80, 52, w ? 0.1 : 0.05));
    gr.addColorStop(0.72, hsla(hh, 85, 56, 0.35));
    gr.addColorStop(0.86, hsla(hh - 10, 90, 64, 0.75));
    gr.addColorStop(1, hsla(hh - 10, 90, 60, 0));
    g.fillStyle = gr; g.fillRect(i, 0, 1, 128);
  });
  aurora.strip = cv; aurora.stripHue = h;
  return cv;
}
function startAurora(hue, cx, dur) {
  aurora.hue = hue; aurora.cx = cx; aurora.target = 1; aurora.until = BT.world.t + dur; aurora.love = aurora.love || 0;
}

// ---------------------------------------------------------------- shooting stars
function shoot(x, y, ang, speed, hue, life) {
  if (shooting.length > 24) return null;
  const W = view.W, H = view.H;
  if (x == null) { x = rnd(0.1, 0.9) * W; y = rnd(0.04, 0.32) * H; }
  if (ang == null) ang = Math.random() < 0.5 ? rnd(0.22, 0.6) : Math.PI - rnd(0.22, 0.6);
  speed = speed || rnd(520, 820);
  const s = { x, y, vx: Math.cos(ang) * speed, vy: Math.sin(ang) * speed, life: 0, max: life || rnd(0.55, 1.0), len: rnd(0.07, 0.12), hue: hue ?? rnd(190, 260), love: 0 };
  shooting.push(s);
  return s;
}

// ---------------------------------------------------------------- constellations
function newCons(c) {
  const [sx, sy] = view.toScreen(c.x, c.y), off = skyOff();
  const ax = mod(sx + off, P), ay = clamp(sy - 150, 40, view.H * 0.42);
  const n = 4 + Math.floor(Math.random() * 3 + 2 * Math.random() * U(L.expr('hava:yildiz', 0)));
  const plan = [[ax, ay]];
  let ang = rnd(0, TAU), x = ax, y = ay;
  const turn = rnd(0.5, 1.5) * (Math.random() < 0.5 ? -1 : 1);
  for (let i = 1; i < n; i++) {
    ang += turn * rnd(0.4, 1.2) + rnd(-0.4, 0.4);
    const st = rnd(36, 70);
    let nx = x + Math.cos(ang) * st, ny = y + Math.sin(ang) * st * 0.8;
    if (Math.abs(nx - ax) > 140) { ang = Math.PI - ang; nx = x + Math.cos(ang) * st; }
    if (ny < 26 || ny > view.H * 0.55) { ang = -ang; ny = y + Math.sin(ang) * st * 0.8; }
    x = nx; y = clamp(ny, 26, view.H * 0.55);
    plan.push([x, y]);
  }
  const cons = { id: S.nid++, h: creatureHue(), p: [], n, c: n >= 4 && Math.random() < 0.35, l: 0, b: S.days, _g: [] };
  S.cons.push(cons);
  return { cons, plan };
}
function cullCons() {
  while (S.cons.length > MAXC) {
    let worst = null, ws = Infinity;
    for (const c of S.cons) {
      const sc = (c.l || 0) + 0.25 * (c.b - S.days) + (c.love || 0);
      if (sc < ws) { ws = sc; worst = c; }
    }
    removeCons(worst, true);
  }
}
function removeCons(c, fall) {
  const i = S.cons.indexOf(c); if (i < 0) return;
  S.cons.splice(i, 1);
  if (fall && S.starVis > 0.3) {               // an unloved constellation falls as a shower
    const off = skyOff();
    for (const p of c.p.slice(0, 5)) {
      const x = wrapNear(p[0] - off);
      if (x > -40 && x < view.W + 40) shoot(x, p[1], Math.PI / 2 + rnd(-0.7, 0.7), rnd(300, 520), c.h, rnd(0.6, 1.0));
    }
  }
}
function throwSpark(c, cons, pt) {
  const [sx, sy] = view.toScreen(c.x, c.y);
  sparks.push({ x0: sx, y0: sy, cons, pt, t: 0, dur: 0.8, hue: creatureHue() });
}
function newDay() {
  // old, unloved constellations sometimes fall away at dawn of a new day: the loved ones stay
  for (const c of S.cons.slice()) {
    const love = (c.l || 0) + (c.love || 0);
    if (love < 0.5 && S.days - c.b >= 3 && Math.random() < 0.3) removeCons(c, false);
  }
}

// ---------------------------------------------------------------- clouds
function cloudShape(w, h, seed) {
  const r = mulberry32(seed), P2 = new Path2D(), D = new Path2D();
  const n = 3 + Math.floor(r() * 3);
  P2.moveTo(-w / 2, 0);
  let px = -w / 2, py = -h * 0.12;
  P2.quadraticCurveTo(-w / 2 - h * 0.25, -h * 0.08, px, py);
  for (let i = 1; i <= n; i++) {
    const nx = -w / 2 + w * i / n, ny = i === n ? -h * 0.12 : -h * (0.3 + r() * 0.25);
    const bh = h * (0.55 + r() * 0.6) * (1 - Math.abs(i - 0.5 - n / 2) / n * 0.8);
    P2.bezierCurveTo(px, py - bh, nx, ny - bh, nx, ny);
    if (i < n && r() < 0.7) { D.moveTo(nx - w * 0.08, ny + h * 0.18); D.quadraticCurveTo(nx, ny - h * 0.05, nx + w * 0.07, ny + h * 0.12); }
    px = nx; py = ny;
  }
  P2.quadraticCurveTo(w / 2 + h * 0.25, -h * 0.08, w / 2, 0);
  P2.closePath();
  return { path: P2, detail: D };
}
function makeCloud(o) {
  const w = o.w || rnd(110, 250), h = w * rnd(0.26, 0.36), seed = (Math.random() * 1e9) | 0;
  const sh = cloudShape(w, h, seed);
  return Object.assign({ x: 0, sy0: 0, f: rnd(0.2, 0.55), w, h, alpha: 0, want: 1, path: sh.path, detail: sh.detail, love: 0, world: false, grow: 1, y: 0 }, o, { path: sh.path, detail: sh.detail, w, h });
}
function cloudScreen(c) {
  const z = view.zoom;
  if (c.world) return view.toScreen(c.x, c.y);
  const refCam = -(view.H / 2 - 90) / z;
  return [(c.x - view.cam.x * c.f) * z + view.W / 2, c.sy0 - (view.cam.y - refCam) * c.f * z];
}
function cloudCover() { return clamp(0.18 + 0.85 * S.rain + 0.1 * Math.abs(S.wind), 0, 1); }
function spawnCloud(anywhere) {
  const z = view.zoom, f = rnd(0.18, 0.6), W = view.W;
  const c = makeCloud({ f, sy0: rnd(0.06, 0.42) * view.H });
  const dir = S.wind >= 0 ? -1 : 1;
  const sx = anywhere ? rnd(-0.1, 1.1) * W : (dir < 0 ? -c.w * z * 0.6 - 20 : W + c.w * z * 0.6 + 20);
  c.x = (sx - W / 2) / z + view.cam.x * f;
  clouds.push(c);
  return c;
}
function updateClouds(dt) {
  const want = Math.round(2 + cloudCover() * 8), z = view.zoom, W = view.W;
  let live = 0;
  for (const c of clouds) if (!c.world && c.want) live++;
  if (live < want && Math.random() < dt * 0.5) spawnCloud(Math.random() < 0.5);
  if (live > want) for (const c of clouds) if (!c.world && c.want) { c.want = 0; break; }
  for (let i = clouds.length - 1; i >= 0; i--) {
    const c = clouds[i];
    const w = windAt(c.world ? c.x : view.cam.x);
    c.x += (w * 34 + 2) * dt * (c.world ? 0.6 : (0.4 + c.f));
    c.alpha += ((c.want ? 1 : 0) - c.alpha) * Math.min(1, dt * (c.want ? 0.4 : 0.6));
    c._warm = (c._warm || 0) * Math.max(0, 1 - dt * 3);
    if (!c.want && c.alpha < 0.01) { clouds.splice(i, 1); continue; }
    if (c.world) {
      if (c.fadeWhenDry && S.rain < 0.05 && S.rainHold <= 0) c.want = 0;
      if (!view.visible(c.x - c.w, c.x + c.w, 900)) c.want = 0;
      continue;
    }
    const [sx] = cloudScreen(c), half = c.w * z * 0.6 + 30;
    if (sx < -half - 60) c.x += (W + 2 * half + 60) / z;
    else if (sx > W + half + 60) c.x -= (W + 2 * half + 60) / z;
  }
}

// ---------------------------------------------------------------- rain, wind lines, wisps, lightning
function respawnDrop(d, top) {
  const l = view.left(), r = view.right(), w = S.wind * 220;
  d.x = rnd(l - 60, r + 60) - w * 0.6;
  d.y = top ? view.top() - rnd(10, 120) : rnd(view.top(), view.bottom());
  d.vy = rnd(640, 820); d.vx = w + rnd(-15, 15);
  const fall = Math.max(0, (ground(d.x) - d.y) / d.vy);
  const lx = d.x + d.vx * fall, gy = ground(lx), wy = BT.terrain?.waterAt?.(lx);
  d.gy = Number.isFinite(wy) ? Math.min(gy, wy) : gy;
}
function updateRain(dt) {
  const n = Math.min(260, Math.round(S.rain * 170 * Math.max(1, view.W / 400)));
  while (drops.length < n) { const d = {}; respawnDrop(d, false); drops.push(d); }
  if (drops.length > n) drops.length = n;
  const l = view.left() - 160, r = view.right() + 160, top = view.top() - 200, bot = view.bottom() + 40;
  for (const d of drops) {
    d.x += d.vx * dt; d.y += d.vy * dt;
    if (d.y >= d.gy) {
      if (splashes.length < 50 && d.x > l && d.x < r) splashes.push({ x: d.x, y: d.gy, life: 0 });
      respawnDrop(d, true);
    } else if (d.x < l || d.x > r || d.y > bot || d.y < top) respawnDrop(d, true);
  }
  for (let i = splashes.length - 1; i >= 0; i--) { splashes[i].life += dt * 3.5; if (splashes[i].life >= 1) splashes.splice(i, 1); }
}
function addStreak(x, y, dir, warmObj, hue) {
  if (streaks.length > 22) return;
  streaks.push({ x, y, dir, life: 0, max: rnd(1.2, 2.4), len: rnd(50, 130), amp: rnd(4, 12), ph: rnd(0, TAU), hue, obj: warmObj || null });
}
function updateStreaks(dt) {
  const aw = Math.abs(S.wind);
  if (aw > 0.3 && Math.random() < dt * (aw - 0.25) * 4) {
    addStreak(rnd(view.left(), view.right()), rnd(view.top() + 80, ground(view.cam.x) - 40), Math.sign(S.wind), null);
  }
  for (let i = streaks.length - 1; i >= 0; i--) {
    const s = streaks[i]; s.life += dt;
    s.x += windAt(s.x) * 260 * dt + s.dir * 30 * dt;
    if (s.life > s.max) streaks.splice(i, 1);
  }
  for (let i = wisps.length - 1; i >= 0; i--) {
    const w = wisps[i]; w.life += dt; w.ang += dt * (2.2 + 60 / Math.max(10, w.rad)); w.rad -= dt * 30;
    if (w.rad < 8 || w.life > 2.5) wisps.splice(i, 1);
  }
}
function strike() {
  const x = rnd(view.left() + 30, view.right() - 30), y0 = view.top() + rnd(40, 120), y1 = ground(x);
  const pts = [[x, y0]], n = 14;
  let cx = x;
  for (let i = 1; i <= n; i++) { cx += rnd(-26, 26); pts.push([cx, lerp(y0, y1, i / n)]); }
  const br = [], bi = 4 + Math.floor(Math.random() * 5);
  let bx = pts[bi][0], by = pts[bi][1]; br.push([bx, by]);
  const sd = Math.random() < 0.5 ? -1 : 1;
  for (let i = 0; i < 5; i++) { bx += sd * rnd(8, 30); by += rnd(15, 35); br.push([bx, by]); }
  bolt = { pts, br, life: 0, max: 0.45, hue: S.hue, love: 0, x, y: y1 };
  S.flash = 1;
  L.event('sky:simsek', { 'hava:simsek': 0.25 }, bolt);
  BT.bus.emit('lightning', { x, y: y1, hue: S.hue });
  try { BT.audio?.play?.('thunder', S.hue, 0.9); } catch (_) {}
}

// ---------------------------------------------------------------- update
let lastShootTry = 0;
function update(dt) {
  S.phase += dt / DAY_LEN;
  if (S.phase >= 1) { S.phase -= 1; S.days++; newDay(); }
  weather(dt);
  computeSky();
  const night = S.dayL < 0.3;
  if (night !== S.night) { S.night = night; BT.bus.emit('day', { phase: S.phase, night }); }

  // natural shooting stars at night
  const t = BT.world.t;
  if (S.starVis > 0.4 && t - lastShootTry > 0.5) {
    lastShootTry = t;
    const rate = (1 / 22) * (0.5 + U(L.expr('hava:yildiz', 0))) * S.starVis;
    if (Math.random() < rate * 0.5) {
      const s = shoot();
      if (s) L.event('sky:kayan', { 'hava:yildiz': 0.12 }, s);
    }
  }
  for (let i = shooting.length - 1; i >= 0; i--) {
    const s = shooting[i]; s.life += dt; s.x += s.vx * dt; s.y += s.vy * dt;
    if (s.life > s.max) shooting.splice(i, 1);
  }
  // sparks thrown by the creature land as stars
  for (let i = sparks.length - 1; i >= 0; i--) {
    const k = sparks[i]; k.t += dt;
    if (k.t >= k.dur) {
      sparks.splice(i, 1);
      const c = k.cons;
      if (S.cons.includes(c)) {
        c.p.push([Math.round(k.pt[0] * 10) / 10, Math.round(k.pt[1] * 10) / 10]); c._g.push(0);
        L.event('sky:cons:' + c.id, { 'hava:yildiz': 0.6 }, c);
        const cr = BT.creature;
        BT.bus.emit('bell', { x: cr.x, y: cr.y - 120, hue: c.h });
      }
    }
  }
  for (const c of S.cons) {
    if (c._g) for (let j = 0; j < c._g.length; j++) if (c._g[j] < 1) c._g[j] = Math.min(1, c._g[j] + dt * 2.2);
    if (c.love) { c.l = (c.l || 0) + c.love; c.love = 0; }
    c._warm = (c._warm || 0) * Math.max(0, 1 - dt * 3);
  }

  // aurora: rare, at night; the creature can call it too
  if (S.starVis > 0.6 && aurora.target === 0 && Math.random() < dt / 900 * (0.5 + 1.5 * U(L.gene('hava:kutup', 0)))) {
    startAurora(rnd(120, 170), mod(skyOff() + view.W * rnd(0.2, 0.8), P), rnd(40, 80));
  }
  if (aurora.target && t > aurora.until) aurora.target = 0;
  const atgt = aurora.target * smooth(0.05, 0.5, S.starVis) * (1 - 0.7 * S.rain);
  aurora.a += (atgt - aurora.a) * Math.min(1, dt * 0.25);
  if (aurora.a > 0.15) L.event('sky:kutup', { 'hava:kutup': 0.5 }, aurora);
  aurora._warm = (aurora._warm || 0) * Math.max(0, 1 - dt * 3);

  // lightning: rare, only in heavy rain
  if (S.rain > 0.55 && Math.random() < dt * (S.rain - 0.5) / (10 - 5 * U(L.gene('hava:simsek', 0)))) strike();
  S.flash = Math.max(0, S.flash - dt * 4);
  if (bolt) { bolt.life += dt; if (bolt.life > bolt.max) bolt = null; }

  updateClouds(dt);
  updateRain(dt);
  updateStreaks(dt);
  gustObj._warm = (gustObj._warm || 0) * Math.max(0, 1 - dt * 3);
  for (const s of shooting) s._warm = (s._warm || 0) * Math.max(0, 1 - dt * 3);
  if (bolt) bolt._warm = (bolt._warm || 0) * Math.max(0, 1 - dt * 3);
}

// ---------------------------------------------------------------- draw: sky layer (screen)
let gradKey = '', grad = null;
function drawSky(ctx) {
  const W = view.W, H = view.H, t = BT.world.t, pal = S.pal;
  if (!pal) return;
  if (starsKey !== W + 'x' + H) buildStars();
  const hy = (H - 90) / H;
  const key = Math.round(S.phase * 700) + '|' + Math.round(S.rain * 30) + '|' + Math.round(S.shift) + '|' + H;
  if (key !== gradKey) {
    gradKey = key;
    grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, hsl(...pal.top));
    grad.addColorStop(0.5, hsl(...pal.mid));
    grad.addColorStop(clamp(hy - 0.04, 0.55, 0.97), hsl(...pal.hor));
    grad.addColorStop(1, hsl(pal.hor[0], pal.hor[1] * 0.6, pal.hor[2] * 0.55));
  }
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'lighter';
  const off = skyOff(), sv = S.starVis;

  // milky way
  if (sv > 0.02 && milky) {
    const mw = milky.width, mh = milky.height, src = mod(off, P) / 2;
    ctx.globalAlpha = sv * 0.85;
    const w1 = Math.min(mw - src, W / 2);
    if (w1 > 0) ctx.drawImage(milky, src, 0, w1, mh, 0, 0, w1 * 2, mh * 2);
    if (w1 < W / 2) ctx.drawImage(milky, 0, 0, W / 2 - w1, mh, w1 * 2, 0, (W / 2 - w1) * 2, mh * 2);
    ctx.globalAlpha = 1;
  }
  // stars
  if (sv > 0.01) {
    const twA = 0.2 + 0.55 * U(L.expr('hava:parilti', 0)), cols = ['#cfd8ff', '#ffffff', '#ffd9c0'];
    for (let gI = 0; gI < 3; gI++) {
      ctx.fillStyle = cols[gI];
      for (const s of starGroups[gI]) {
        let x = s.u * P - off; x -= Math.floor(x / P) * P; if (x > P - 4) x -= P;
        if (x > W + 3) continue;
        const a = sv * s.base * (1 - twA + twA * Math.sin(t * s.tw + s.ph));
        if (a < 0.03) continue;
        ctx.globalAlpha = Math.min(1, a);
        const z = s.size; ctx.fillRect(x - z / 2, s.y - z / 2, z, z);
        if (s.big && a > 0.35) { ctx.globalAlpha = a * 0.35; ctx.fillRect(x - z * 2, s.y - 0.4, z * 4, 0.8); ctx.fillRect(x - 0.4, s.y - z * 2, 0.8, z * 4); }
      }
    }
    ctx.globalAlpha = 1;
  }
  // aurora
  if (aurora.a > 0.01) drawAurora(ctx, off);
  // sun and moon on an arc over the screen
  const cx = W / 2, cy = H * 0.86, rx = W * 0.62, ry = H * 0.62;
  const sa = (S.phase - 0.25) * TAU;
  const sunX = cx - rx * Math.cos(sa), sunY = cy - ry * Math.sin(sa);
  const nearH = 1 - smooth(0, 0.45, Math.abs(S.elev));
  if (S.elev > -0.25) {   // horizon glow at sunrise / sunset
    const ga = nearH * 0.32 * (1 - 0.6 * S.rain);
    if (ga > 0.01) {
      const gx = clamp(sunX, -W * 0.2, W * 1.2), gy = H - 90;
      const gr = ctx.createRadialGradient(gx, gy, 0, gx, gy, W * 0.9);
      gr.addColorStop(0, hsla(pal.hor[0] + 18, 70, 45, ga)); gr.addColorStop(0.5, hsla(pal.hor[0], 60, 30, ga * 0.35)); gr.addColorStop(1, hsla(pal.hor[0], 60, 20, 0));
      ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
    }
  }
  if (S.elev > -0.12) {
    const a = smooth(-0.12, 0.05, S.elev) * (1 - 0.7 * S.rain), sh = lerp(44, 18, nearH), r = 15;
    const gr = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, 110);
    gr.addColorStop(0, hsla(sh, 80, 62, 0.28 * a)); gr.addColorStop(0.3, hsla(sh, 70, 45, 0.1 * a)); gr.addColorStop(1, hsla(sh, 70, 40, 0));
    ctx.fillStyle = gr; ctx.fillRect(sunX - 110, sunY - 110, 220, 220);
    ctx.fillStyle = hsla(sh, 75, 66, 0.5 * a); ctx.beginPath(); ctx.arc(sunX, sunY, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = hsla(sh, 80, 70, 0.35 * a); ctx.lineWidth = 1.2;
    for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.arc(sunX, sunY, r + 7 + i * 9 + Math.sin(t * 0.8 + i) * 1.5, 0, TAU); ctx.globalAlpha = 0.6 - i * 0.3; ctx.stroke(); }
    ctx.globalAlpha = 1;
  }
  drawMoon(ctx, cx, cy, rx, ry, sa);
  // constellations the creature made
  if (sv > 0.03 && S.cons.length) drawCons(ctx, off, sv, t);
  // shooting stars
  for (const s of shooting) {
    const k = s.life / s.max, a = Math.sin(Math.PI * Math.min(1, k)) * Math.max(sv, 0.35), warm = L.warm(s);
    const tx = s.x - s.vx * s.len, ty = s.y - s.vy * s.len;
    if (Math.max(s.x, tx) < -10 || Math.min(s.x, tx) > W + 10) continue;
    const gr = ctx.createLinearGradient(tx, ty, s.x, s.y);
    gr.addColorStop(0, 'rgba(0,0,0,0)');
    gr.addColorStop(1, warm ? WARM2 + (0.95 * a) + ')' : hsla(s.hue, 80, 82, 0.9 * a));
    ctx.strokeStyle = gr; ctx.lineCap = 'round';
    ctx.lineWidth = 3.5; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(s.x, s.y); ctx.stroke();
    ctx.lineWidth = 1.3; ctx.globalAlpha = 1; ctx.stroke();
    ctx.fillStyle = warm ? WARM2 + a + ')' : hsla(s.hue, 60, 90, a); ctx.beginPath(); ctx.arc(s.x, s.y, 1.6, 0, TAU); ctx.fill();
  }
  // lightning flash
  if (S.flash > 0.01) { ctx.fillStyle = hsla(S.hue + 10, 45, 55, 0.22 * S.flash * S.flash); ctx.fillRect(0, 0, W, H); }
  ctx.globalCompositeOperation = 'source-over';
}
function drawMoon(ctx, cx, cy, rx, ry, sa) {
  const lun = mod((S.days + S.phase + 1.3) / 8, 1);       // lunar month: 8 days
  const ma = sa - lun * TAU;
  const mx = cx - rx * Math.cos(ma), my = cy - ry * Math.sin(ma), el = Math.sin(ma);
  if (el < -0.05) return;
  const a = smooth(-0.05, 0.12, el) * (1 - 0.55 * S.dayL) * (1 - 0.6 * S.rain), r = 12;
  if (a < 0.02) return;
  const lit = 0.5 - 0.5 * Math.cos(lun * TAU);           // 0 new .. 1 full
  const gr = ctx.createRadialGradient(mx, my, 0, mx, my, r * 7);
  gr.addColorStop(0, hsla(215, 60, 70, 0.16 * a * (0.3 + lit))); gr.addColorStop(1, hsla(215, 60, 50, 0));
  ctx.fillStyle = gr; ctx.fillRect(mx - r * 7, my - r * 7, r * 14, r * 14);
  ctx.strokeStyle = hsla(220, 40, 70, 0.18 * a); ctx.lineWidth = 1;     // earthshine rim
  ctx.beginPath(); ctx.arc(mx, my, r, 0, TAU); ctx.stroke();
  if (lit < 0.03) return;
  const c = Math.cos(lun * TAU), wax = lun < 0.5;
  ctx.beginPath();
  if (wax) { ctx.arc(mx, my, r, -Math.PI / 2, Math.PI / 2, false); ctx.ellipse(mx, my, Math.abs(r * c) + 0.01, r, 0, Math.PI / 2, -Math.PI / 2, c > 0); }
  else { ctx.arc(mx, my, r, Math.PI / 2, Math.PI * 1.5, false); ctx.ellipse(mx, my, Math.abs(r * c) + 0.01, r, 0, Math.PI * 1.5, Math.PI / 2, c > 0); }
  ctx.closePath();
  ctx.fillStyle = hsla(212, 45, 80, 0.75 * a); ctx.fill();
  ctx.strokeStyle = hsla(212, 60, 85, 0.5 * a); ctx.lineWidth = 1; ctx.stroke();
}
function drawAurora(ctx, off) {
  const W = view.W, H = view.H, t = BT.world.t, warm = L.warm(aurora);
  const strip = auroraStrip(aurora.hue), step = 5, A = aurora.a;
  for (let sx = -step; sx < W + step; sx += step) {
    let dx = sx + off - aurora.cx; dx -= P * Math.round(dx / P);
    const env = 1 - smooth(260, 560, Math.abs(dx));
    if (env <= 0) continue;
    const n1 = fbm1(dx * 0.006 + t * 0.06, 3, 31), n2 = noise1(dx * 0.03 - t * 0.7, 37);
    const base = H * (0.3 + 0.08 * Math.sin(dx * 0.007 + t * 0.15)) + (n1 - 0.5) * 70;
    const h = 90 + 150 * n1 * env;
    const a = A * env * (0.25 + 0.75 * n2 * n2) * (0.6 + 0.4 * Math.sin(dx * 0.05 + t * 1.3));
    if (a < 0.01) continue;
    ctx.globalAlpha = Math.min(1, a);
    const col = warm ? 2 : (n1 > 0.55 ? 1 : 0);
    ctx.drawImage(strip, col, 0, 1, 128, sx, base - h, step + 0.6, h);
  }
  ctx.globalAlpha = 1;
}
function drawCons(ctx, off, sv, t) {
  ctx.lineCap = 'round';
  for (const c of S.cons) {
    if (!c.p.length) continue;
    const sh = wrapNear(c.p[0][0] - off) - (c.p[0][0] - off);
    let minx = Infinity, maxx = -Infinity;
    for (const p of c.p) { const x = p[0] - off + sh; if (x < minx) minx = x; if (x > maxx) maxx = x; }
    if (maxx < -20 || minx > view.W + 20) continue;
    const warm = L.warm(c), love = (c.l || 0);
    const a = sv * (0.45 + 0.45 * Math.min(1, love / 3)) * (0.9 + 0.1 * Math.sin(t * 0.9 + c.id));
    const h = c.h, X = p => p[0] - off + sh;
    // lines, drawn growing
    const path = new Path2D();
    for (let i = 1; i < c.p.length; i++) {
      const g = c._g?.[i] ?? 1, A = c.p[i - 1], B = c.p[i];
      path.moveTo(X(A), A[1]); path.lineTo(lerp(X(A), X(B), g), lerp(A[1], B[1], g));
    }
    if (c.c && c.p.length >= c.n && c.n >= 3) {
      const A = c.p[c.p.length - 1], B = c.p[0], g = c._g?.[c.p.length - 1] ?? 1;
      path.moveTo(X(A), A[1]); path.lineTo(lerp(X(A), X(B), g), lerp(A[1], B[1], g));
    }
    ctx.strokeStyle = warm ? WARM + (0.3 * a) + ')' : hsla(h, 80, 60, 0.14 * a);
    ctx.lineWidth = 4; ctx.stroke(path);
    ctx.strokeStyle = warm ? WARM2 + (0.85 * a) + ')' : hsla(h, 80, 74, 0.5 * a);
    ctx.lineWidth = 1; ctx.stroke(path);
    for (let i = 0; i < c.p.length; i++) {
      const p = c.p[i], x = X(p), y = p[1], g = c._g?.[i] ?? 1;
      const pulse = 1 + 0.25 * Math.sin(t * 2 + i * 1.7 + c.id), r = (2.2 + 1.2 * Math.min(1, love / 4)) * pulse * (0.4 + 0.6 * g) + (1 - g) * 5;
      ctx.fillStyle = warm ? WARM + (0.25 * a) + ')' : hsla(h, 85, 60, 0.18 * a);
      ctx.beginPath(); ctx.arc(x, y, r * 2.6, 0, TAU); ctx.fill();
      ctx.fillStyle = warm ? WARM2 + a + ')' : hsla(h, 70, 86, a);
      ctx.beginPath(); ctx.arc(x, y, r * 0.6, 0, TAU); ctx.fill();
      ctx.strokeStyle = warm ? WARM2 + (0.6 * a) + ')' : hsla(h, 80, 80, 0.45 * a); ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(x - r * 2.2, y); ctx.lineTo(x + r * 2.2, y); ctx.moveTo(x, y - r * 2.2); ctx.lineTo(x, y + r * 2.2); ctx.stroke();
    }
  }
}

// ---------------------------------------------------------------- draw: far layer (parallax mountains + clouds)
const MT = [
  { f: 0.10, amp: 330, sc: 0.0017, seed: 101, lift: 64, dark: 0.62, glow: 0.12 },
  { f: 0.22, amp: 230, sc: 0.0027, seed: 211, lift: 38, dark: 0.42, glow: 0.16 },
  { f: 0.38, amp: 140, sc: 0.0042, seed: 307, lift: 14, dark: 0.27, glow: 0.2 },
];
const ys = new Float32Array(512);
function mHeight(m, x) {
  const s = (BT.world.seed || 1) % 997;
  const a = fbm1(x * m.sc, 4, m.seed + s), b = 1 - Math.abs(2 * fbm1(x * m.sc * 0.6, 3, m.seed + s + 5) - 1);
  return m.amp * Math.pow(clamp(0.55 * a + 0.5 * b - 0.18, 0.02, 1), 1.35);
}
function drawFar(ctx) {
  const pal = S.pal; if (!pal) return;
  const z = view.zoom, W = view.W, H = view.H, refCam = -(H / 2 - 90) / z, hor = pal.hor;
  const bh = BT.terrain?.biomeAt?.(view.cam.x)?.hue;
  const ridgeH = Number.isFinite(bh) ? mixH(hor[0], bh, 0.35) : hor[0] + 10;
  for (let li = 0; li < MT.length; li++) {
    const m = MT[li];
    BT.view.parallax(ctx, m.f);
    const step = 7 / z, half = W / 2 / z + step * 2, cx = view.cam.x * m.f;
    const x0 = Math.floor((cx - half) / step) * step, n = Math.min(511, Math.ceil(2 * half / step) + 2);
    const yb = refCam * m.f + (H / 2 - 90 - m.lift) / z;
    for (let i = 0; i <= n; i++) ys[i] = yb - mHeight(m, x0 + i * step);
    const ridge = new Path2D();
    ridge.moveTo(x0, ys[0]);
    for (let i = 1; i <= n; i++) ridge.lineTo(x0 + i * step, ys[i]);
    const fill = new Path2D(ridge);
    fill.lineTo(x0 + n * step, yb + 3000); fill.lineTo(x0, yb + 3000); fill.closePath();
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = hsl(hor[0], hor[1] * 0.7, Math.max(2.5, hor[2] * m.dark));
    ctx.fill(fill);
    // mist at the foot of each range
    const sb = (yb - view.cam.y * m.f) * z + H / 2;
    if (!Number.isFinite(sb)) continue;   // camera not settled yet (first frames after a reload)
    ctx.save(); view.screenTransform(ctx);
    const mg = ctx.createLinearGradient(0, sb - 120, 0, sb + 10);
    const ma = (0.16 + 0.25 * S.rain + 0.12 * (1 - smooth(0, 0.5, Math.abs(S.elev)))) * (li === 0 ? 0.8 : 1);
    mg.addColorStop(0, hsla(hor[0], hor[1], hor[2], 0)); mg.addColorStop(1, hsla(hor[0], hor[1], hor[2] * 0.9, ma));
    ctx.fillStyle = mg; ctx.fillRect(0, sb - 120, W, 130);
    ctx.restore();
    // glowing ridge line
    ctx.globalCompositeOperation = 'lighter'; ctx.lineJoin = 'round';
    const ga = m.glow * (0.6 + 0.4 * S.starVis) * (1 - 0.4 * S.rain);
    ctx.strokeStyle = hsla(ridgeH, 60, 55, ga * 0.35); ctx.lineWidth = 5 / z; ctx.stroke(ridge);
    ctx.strokeStyle = hsla(ridgeH, 70, 68, ga); ctx.lineWidth = 1.1 / z; ctx.stroke(ridge);
  }
  // clouds
  view.screenTransform(ctx);
  drawClouds(ctx);
}
function drawClouds(ctx) {
  const z = view.zoom, W = view.W, pal = S.pal, mid = pal.mid, hor = pal.hor;
  const lineH = mixH(hor[0], mid[0], 0.5), dark = S.rain;
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  for (const c of clouds) {
    if (c.alpha < 0.01) continue;
    const [sx, sy] = cloudScreen(c), sc = z * (c.world ? 1 : 0.55 + c.f * 0.9) * (c.grow ?? 1);
    if (sc <= 0.01 || sx + c.w * sc < -20 || sx - c.w * sc > W + 20) continue;
    const a = c.alpha * (c.world ? 1 : 0.55 + 0.45 * c.f), warm = L.warm(c);
    ctx.save();
    ctx.translate(sx, sy); ctx.scale(sc, sc);
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = hsla(mid[0], mid[1] * 0.6, mid[2] * (0.75 - 0.25 * dark), (0.62 + 0.25 * dark) * a);
    ctx.fill(c.path);
    ctx.globalCompositeOperation = 'lighter';
    const L0 = 48 + 14 * S.dayL;
    ctx.strokeStyle = warm ? WARM + (0.3 * a) + ')' : hsla(lineH, 50, L0, 0.09 * a); ctx.lineWidth = 7 / sc; ctx.stroke(c.path);
    ctx.strokeStyle = warm ? WARM2 + (0.9 * a) + ')' : hsla(lineH, 55, L0 + 18, 0.32 * a); ctx.lineWidth = 1.2 / sc; ctx.stroke(c.path);
    ctx.globalAlpha = 0.6; ctx.stroke(c.detail); ctx.globalAlpha = 1;
    ctx.restore();
  }
}

// ---------------------------------------------------------------- draw: fx layer (world: rain, wind, wisps, lightning; then screen: sparks)
function drawFx(ctx) {
  const t = BT.world.t, z = view.zoom, pal = S.pal; if (!pal) return;
  ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  if (drops.length) {
    const p = new Path2D(), k = 0.028;
    for (const d of drops) { p.moveTo(d.x, d.y); p.lineTo(d.x - d.vx * k, d.y - d.vy * k); }
    ctx.strokeStyle = hsla(S.hue + 10, 45, 72, 0.32 * Math.min(1, S.rain * 2)); ctx.lineWidth = 1 / z; ctx.stroke(p);
  }
  if (splashes.length) {
    ctx.strokeStyle = hsla(S.hue + 10, 50, 72, 0.35); ctx.lineWidth = 0.9 / z;
    for (const s of splashes) {
      ctx.globalAlpha = 1 - s.life;
      ctx.beginPath(); ctx.ellipse(s.x, s.y, 2 + 9 * s.life, 1 + 2.5 * s.life, 0, Math.PI, TAU); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  for (const s of streaks) {
    if (!view.visible(s.x - s.len, s.x + s.len, 20)) continue;
    const k = s.life / s.max, a = Math.sin(Math.PI * k) * 0.5, warm = s.obj && L.warm(s.obj);
    const hue = s.hue ?? pal.hor[0] + 20;
    ctx.beginPath();
    for (let i = 0; i <= 10; i++) {
      const x = s.x - s.dir * s.len * i / 10, y = s.y + s.amp * Math.sin(s.ph + i * 0.7 + t * 3) * (i / 10);
      if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
    }
    ctx.strokeStyle = warm ? WARM + (0.25 * a) + ')' : hsla(hue, 60, 60, 0.12 * a); ctx.lineWidth = 5 / z; ctx.stroke();
    ctx.strokeStyle = warm ? WARM2 + (0.8 * a) + ')' : hsla(hue, 60, 78, 0.5 * a); ctx.lineWidth = 1 / z; ctx.stroke();
  }
  for (const w of wisps) {
    const a = Math.min(1, w.life * 2) * clamp(w.rad / 40, 0, 1) * 0.6;
    ctx.strokeStyle = hsla(w.hue, 70, 75, a); ctx.lineWidth = 1.3 / z;
    ctx.beginPath(); ctx.arc(w.cx(), w.cy(), w.rad, w.ang, w.ang + 0.9); ctx.stroke();
  }
  if (bolt) {
    const k = bolt.life / bolt.max, fl = (Math.sin(bolt.life * 70) > -0.3 ? 1 : 0.35) * (1 - k), warm = L.warm(bolt);
    const p = new Path2D();
    bolt.pts.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1]));
    bolt.br.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1]));
    ctx.lineJoin = 'round';
    ctx.strokeStyle = warm ? WARM + (0.4 * fl) + ')' : hsla(bolt.hue + 20, 70, 65, 0.3 * fl); ctx.lineWidth = 9 / z; ctx.stroke(p);
    ctx.strokeStyle = warm ? WARM2 + fl + ')' : hsla(bolt.hue + 20, 60, 88, 0.95 * fl); ctx.lineWidth = 1.8 / z; ctx.stroke(p);
  }
  // sparks flying from the creature up to their place in the sky (screen space)
  if (sparks.length) {
    view.screenTransform(ctx);
    const off = skyOff();
    for (const k of sparks) {
      const e = k.t / k.dur, q = e * e * (3 - 2 * e);
      const tx = wrapNear(k.pt[0] - off), ty = k.pt[1];
      const mx = (k.x0 + tx) / 2 + (tx - k.x0) * 0.2, my = Math.min(k.y0, ty) - 60;
      const x = (1 - q) * (1 - q) * k.x0 + 2 * (1 - q) * q * mx + q * q * tx, y = (1 - q) * (1 - q) * k.y0 + 2 * (1 - q) * q * my + q * q * ty;
      const gr = ctx.createRadialGradient(x, y, 0, x, y, 14);
      gr.addColorStop(0, hsla(k.hue, 90, 75, 0.7)); gr.addColorStop(1, hsla(k.hue, 90, 60, 0));
      ctx.fillStyle = gr; ctx.fillRect(x - 14, y - 14, 28, 28);
      ctx.fillStyle = hsla(k.hue, 70, 88, 0.95); ctx.beginPath(); ctx.arc(x, y, 2, 0, TAU); ctx.fill();
    }
  }
  ctx.globalCompositeOperation = 'source-over';
}

// ---------------------------------------------------------------- activities
const now = () => BT.world.t;
const since = k => now() - S.last[k];
const sleeping = c => c.mode === 'sleep';

BT.addActivity({
  id: 'hava.yagmur', prior: 0.15, tags: ['hava', 'bakım'], maxTime: 26,
  score(c) {
    if (sleeping(c) || S.rain > 0.3 || S.rainT > 0.3) return 0;
    const plants = BT.garden?.list?.()?.length ?? 0;
    const cd = smooth(40, 120, since('rain'));
    return cd * (0.25 + Math.min(0.4, plants * 0.05)) * (0.6 + 0.8 * U(L.gene('hava:yagmur', 0)));
  },
  start(c) {
    if (S.rain > 0.3) return null;
    const g = ground(c.x);
    const cloud = makeCloud({ world: true, x: c.x, y: g - 470, f: 1, w: rnd(170, 240), grow: 0.05, want: 1, alpha: 0 });
    clouds.push(cloud);
    S.last.rain = now();
    return { ph: 0, t: 0, cloud, ang: 0 };
  },
  update(s, dt) {
    const c = BT.creature, cl = s.cloud; s.t += dt; c.mode = 'fly';
    if (s.ph === 0) {
      if (c.flyTo(cl.x, cl.y + 30, dt, 1.1) || s.t > 4) { s.ph = 1; s.t = 0; }
      return false;
    }
    if (s.ph === 1) {
      s.ang += dt * (3 + s.t * 0.7);
      const r = Math.max(36, 95 - s.t * 12);
      c.flyTo(cl.x + Math.cos(s.ang) * r, cl.y - 10 + Math.sin(s.ang) * r * 0.5, dt, 1.7);
      cl.grow = Math.min(1, 0.05 + s.t / 5.5);
      if (Math.random() < dt * 9 && wisps.length < 30) {
        const w = { ang: rnd(0, TAU), rad: rnd(60, 120), life: 0, hue: creatureHue(), cx: () => cl.x, cy: () => cl.y - cl.h * 0.3 };
        wisps.push(w);
      }
      L.event('sky:yagmur', { 'hava:yagmur': 0.5 }, cl);
      if (s.t > 6) {
        const want = 0.55 + 0.4 * U(L.expr('hava:yagmur', 0));
        setRain(want, 35 + 30 * U(L.gene('hava:yagmur', 0)));
        S.rain = Math.max(S.rain, 0.25);               // first drops right away
        cl.fadeWhenDry = true;
        s.ph = 2; s.t = 0;
        BT.bus.emit('bell', { x: cl.x, y: cl.y, hue: creatureHue() });
      }
      return false;
    }
    // dance in the rain under its cloud
    L.event('sky:yagmur', { 'hava:yagmur': 0.5 }, cl);
    c.flyTo(cl.x + Math.sin(s.t * 1.7) * 90, cl.y + 140 + Math.sin(s.t * 3.4) * 30, dt, 0.9);
    return s.t > 5;
  },
  end(s) { if (s.ph < 2) s.cloud.want = 0; },
});

BT.addActivity({
  id: 'hava.ruzgar', prior: 0.1, tags: ['hava', 'oyun'], maxTime: 16,
  score(c) {
    if (sleeping(c)) return 0;
    return smooth(30, 90, since('wind')) * 0.3 * (0.6 + 0.8 * U(L.gene('hava:ruzgar', 0)));
  },
  start(c) {
    const dir = S.wind > 0.25 ? -1 : S.wind < -0.25 ? 1 : (Math.random() < 0.5 ? -1 : 1);
    S.last.wind = now();
    return { ph: 0, t: 0, dir, x0: c.x, hue: creatureHue() };
  },
  update(s, dt) {
    const c = BT.creature; s.t += dt; c.mode = 'fly';
    const g = ground(s.x0);
    if (s.ph === 0) {
      if (c.flyTo(s.x0 - s.dir * 200, g - 270, dt, 1.2) || s.t > 3.5) {
        s.ph = 1; s.t = 0;
        setWind(s.dir * (0.5 + 0.45 * U(L.expr('hava:ruzgar', 0))), 30 + 25 * U(L.gene('hava:ruzgar', 0)));
      }
      return false;
    }
    if (s.ph === 1) {
      const tx = s.x0 - s.dir * 200 + s.dir * s.t * 110, ty = g - 260 + Math.sin(s.t * 3.2) * 80;
      c.flyTo(tx, ty, dt, 1.8);
      if (Math.random() < dt * 10) addStreak(c.x - s.dir * rnd(0, 40), c.y + rnd(-50, 50), s.dir, gustObj, s.hue + rnd(-20, 20));
      L.event('sky:ruzgar', { 'hava:ruzgar': 0.5 }, gustObj);
      if (s.t > 5.5) { s.ph = 2; s.t = 0; }
      return false;
    }
    c.flyTo(s.x0, g - 300, dt, 0.8);
    return s.t > 2;
  },
});

BT.addActivity({
  id: 'hava.yildiz', prior: 0.2, tags: ['hava', 'yapma', 'müzik'], maxTime: 30,
  score(c) {
    if (sleeping(c) || S.starVis < 0.3) return 0;
    return S.starVis * smooth(20, 70, since('star')) * 0.55 * (0.6 + 0.8 * U(L.gene('hava:yildiz', 0)));
  },
  start(c) {
    if (S.starVis < 0.2) return null;
    S.last.star = now();
    return { ph: 0, t: 0, x0: c.x, y0: ground(c.x) - 540, cons: null, plan: null, thrown: 0, next: 0.2 };
  },
  update(s, dt) {
    const c = BT.creature; s.t += dt; c.mode = 'fly';
    if (s.ph === 0) {
      if (c.flyTo(s.x0, s.y0, dt, 1.1) || s.t > 5) {
        const o = newCons(c); s.cons = o.cons; s.plan = o.plan; s.ph = 1; s.t = 0;
      }
      return false;
    }
    if (s.ph === 1) {
      const a = s.t * 1.7;
      c.flyTo(s.x0 + Math.cos(a) * 75, s.y0 + Math.sin(a) * 35, dt, 0.8);
      s.next -= dt;
      if (s.next <= 0 && s.thrown < s.plan.length) { throwSpark(c, s.cons, s.plan[s.thrown]); s.thrown++; s.next = 0.85; }
      L.event('sky:cons:' + s.cons.id, { 'hava:yildiz': 0.4 }, s.cons);
      if (s.thrown >= s.plan.length && s.cons.p.length >= s.plan.length) {
        s.ph = 2; s.t = 0;
        const off = skyOff();
        for (let i = 0; i < 3 + Math.round(2 * U(L.expr('hava:yildiz', 0))); i++) {
          const p = s.cons.p[i % s.cons.p.length];
          shoot(wrapNear(p[0] - off), p[1], rnd(0.3, Math.PI - 0.3), rnd(380, 640), s.cons.h, rnd(0.6, 1.1));
        }
      }
      return false;
    }
    c.flyTo(s.x0, s.y0 - 30, dt, 0.5);
    L.event('sky:cons:' + s.cons.id, { 'hava:yildiz': 0.4 }, s.cons);
    return s.t > 2.5;
  },
  end(s) {
    if (!s.cons) return;
    const pending = sparks.filter(k => k.cons === s.cons).length;
    if (s.cons.p.length + pending < 2) { removeCons(s.cons, false); return; }
    s.cons.n = s.cons.p.length + pending;
    cullCons();
  },
});

BT.addActivity({
  id: 'hava.kutup', prior: 0.05, tags: ['hava', 'keşif'], maxTime: 18,
  score(c) {
    if (sleeping(c) || S.starVis < 0.55 || aurora.target) return 0;
    return smooth(90, 240, since('aur')) * 0.22 * (0.5 + U(L.gene('hava:kutup', 0)));
  },
  start(c) {
    if (S.starVis < 0.4) return null;
    S.last.aur = now();
    return { ph: 0, t: 0, x0: c.x, y0: ground(c.x) - 600, ang: 0 };
  },
  update(s, dt) {
    const c = BT.creature; s.t += dt; c.mode = 'fly';
    if (s.ph === 0) {
      if (c.flyTo(s.x0, s.y0, dt, 1.2) || s.t > 5) { s.ph = 1; s.t = 0; }
      return false;
    }
    if (s.ph === 1) {
      s.ang += dt * (2 + s.t * 1.4);
      const r = 30 + s.t * 18;
      c.flyTo(s.x0 + Math.cos(s.ang) * r, s.y0 - s.t * 25 + Math.sin(s.ang) * r * 0.6, dt, 1.6);
      if (s.t > 4) {
        const [sx] = view.toScreen(c.x, c.y);
        startAurora(creatureHue(), mod(skyOff() + sx, P), 50 + 50 * U(L.gene('hava:kutup', 0)));
        aurora.a = Math.max(aurora.a, 0.2);
        s.ph = 2; s.t = 0;
        BT.bus.emit('bell', { x: c.x, y: c.y, hue: creatureHue() });
      }
      return false;
    }
    c.flyTo(s.x0 + Math.sin(s.t) * 40, s.y0 + 60, dt, 0.5);
    return s.t > 4;
  },
});

BT.addActivity({
  id: 'hava.seyir', prior: 0.1, tags: ['dinlenme', 'hava', 'keşif'], maxTime: 16,
  score(c) {
    if (sleeping(c)) return 0;
    const twilight = 1 - smooth(0.05, 0.4, Math.abs(S.elev));
    const v = 0.35 * twilight + 0.15 * S.starVis * Math.min(1, S.cons.length / 3) + 0.1 * aurora.a;
    return v * smooth(30, 90, since('see')) * (0.6 + 0.8 * U(L.gene('hava:seyir', 0)));
  },
  start(c) {
    S.last.see = now();
    return { t: 0, x: c.x, y: ground(c.x) - 70, shot: 0 };
  },
  update(s, dt) {
    const c = BT.creature; s.t += dt; c.mode = 'fly';
    c.flyTo(s.x + Math.sin(s.t * 0.4) * 14, s.y + Math.sin(s.t * 1.3) * 6, dt, 0.35);
    if (S.starVis > 0.3 && (s.t > 3 && s.shot === 0 || s.t > 8.5 && s.shot === 1)) {
      s.shot++;
      const st = shoot(); if (st) L.event('sky:kayan', { 'hava:yildiz': 0.3, 'hava:seyir': 0.3 }, st);
    }
    L.event('sky:seyir', { 'hava:seyir': 0.4 }, null);
    return s.t > 12;
  },
});

// ---------------------------------------------------------------- wind force on bodies
BT.physics?.addForce?.((b, h) => {
  if (b.noWind) return;
  const w = windAt(b.x); if (Math.abs(w) < 0.03) return;
  const air = (BT.world.t - (b.grounded ?? -9)) > 0.12 ? 1 : 0.3;
  const k = 75 * air * clamp(12 / (b.r || 10), 0.3, 1.6), vw = w * 260;
  if ((vw > 0 && b.vx < vw) || (vw < 0 && b.vx > vw)) b.vx += w * k * h;
}, 'sky-wind');

// ---------------------------------------------------------------- public API
BT.sky = {
  phase: () => S.phase,
  isNight: () => S.dayL < 0.3,
  light: () => S.light,
  wind: () => S.wind,
  windAt,
  rain: () => S.rain,
  setRain, setWind,
  hueTint: () => S.hue,
  starVis: () => S.starVis,
  flash: () => S.flash,
  cloudCover,
  day: () => S.days,
  constellations: () => S.cons,
  aurora: () => aurora.a,
  // a constellation from outside (a dream): shape = [[u, v], ...] in 0..1 screen units
  addCons(shape, hue, closed) {
    if (!Array.isArray(shape) || shape.length < 2) return null;
    const H = view.H || 780, off = (S.days + S.phase) * P * 0.3, W = view.W || 400;
    const c = { id: S.nid++, h: Number.isFinite(hue) ? hue : creatureHue(), p: shape.slice(0, 12).map(([u, v]) => [Math.round(mod(off + u * W, P)), Math.round(v * H)]), n: Math.min(12, shape.length), c: !!closed, l: 1, b: S.days, _g: shape.map(() => 1) };
    S.cons.push(c); return c.id;
  },
  debug: {
    setPhase(p) { S.phase = mod(p, 1); computeSky(); },
    shoot: () => shoot(),
    aurora: (hue) => startAurora(hue ?? 150, mod(skyOff() + view.W / 2, P), 60),
    lightning: () => strike(),
    state: () => S,
  },
};

// ---------------------------------------------------------------- module
function seedCons() {
  const h = creatureHue(), H = view.H || 780, off = (S.days + S.phase) * P * 0.3, W = view.W || 400;
  const shapes = [
    [[0.18, 0.12], [0.28, 0.08], [0.36, 0.14], [0.33, 0.24], [0.22, 0.22]],
    [[0.66, 0.2], [0.74, 0.14], [0.84, 0.17], [0.9, 0.09]],
  ];
  shapes.forEach((sh, k) => {
    const c = { id: S.nid++, h: h + k * 40, p: sh.map(([u, v]) => [Math.round(mod(off + u * W, P)), Math.round(v * H)]), n: sh.length, c: k === 0, l: 0.5, b: S.days, _g: sh.map(() => 1) };
    S.cons.push(c);
  });
}
BT.register({
  name: 'sky', order: 5, layers: ['sky', 'far', 'fx'],
  init(data, opts) {
    L.explore('hava:renk', 0, 0.5);
    L.explore('hava:parilti', 0, 0.3);
    for (const g of ['hava:yagmur', 'hava:ruzgar', 'hava:yildiz', 'hava:kutup', 'hava:simsek', 'hava:seyir']) L.gene(g, 0);
    if (data && typeof data === 'object') {
      S.phase = mod(+data.p || 0, 1); S.days = data.d | 0;
      S.rain = clamp(+data.r || 0, 0, 1); S.rainT = clamp(+data.rt || 0, 0, 1); S.rainHold = +data.rh || 0;
      S.wind = clamp(+data.w || 0, -1, 1); S.windT = clamp(+data.wt || 0, -1, 1); S.windHold = +data.wh || 0;
      S.clock = +data.k || 40; S.nid = data.nid || 1;
      S.cons = Array.isArray(data.cons) ? data.cons.filter(c => c && Array.isArray(c.p)).map(c => ({ id: c.id, h: +c.h || 200, p: c.p.slice(0, 12), n: c.n || c.p.length, c: !!c.c, l: +c.l || 0, b: c.b | 0, _g: c.p.map(() => 1) })) : [];
      for (const c of S.cons) if (c.id >= S.nid) S.nid = c.id + 1;
    } else if (opts?.fresh) {
      S.phase = 0.745; S.days = 0; S.rain = S.rainT = 0; S.wind = S.windT = 0.08; S.cons = [];
    } else {
      // first opening: afterglow, the first stars, a gentle aurora and a falling star
      S.phase = 0.762; S.days = 0; S.wind = S.windT = 0.15; S.clock = 90;
      seedCons();
      startAurora(rnd(130, 170), mod((S.days + S.phase) * P * 0.3 + (view.W || 400) * 0.55, P), 55);
      aurora.a = 0.05;
      setTimeout(() => { try { shoot((view.W || 400) * 0.2, (view.H || 780) * 0.1, 0.45, 700, 210, 1.1); } catch (_) {} }, 2600);
    }
    for (let i = 0; i < 3 + Math.round(cloudCover() * 6); i++) { const c = spawnCloud(true); c.alpha = 0.6; }
    computeSky();
  },
  update,
  draw(ctx, layer) {
    if (layer === 'sky') drawSky(ctx);
    else if (layer === 'far') drawFar(ctx);
    else if (layer === 'fx') drawFx(ctx);
  },
  save() {
    const r3 = v => Math.round(v * 1000) / 1000;
    return {
      p: r3(S.phase), d: S.days, r: r3(S.rain), rt: r3(S.rainT), rh: Math.round(S.rainHold), w: r3(S.wind), wt: r3(S.windT), wh: Math.round(S.windHold),
      k: Math.round(S.clock), nid: S.nid,
      cons: S.cons.filter(c => c.p.length >= 2).map(c => ({ id: c.id, h: Math.round(c.h), p: c.p.map(q => [Math.round(mod(q[0], P)), Math.round(q[1])]), n: c.n, c: c.c ? 1 : 0, l: Math.round((c.l || 0) * 100) / 100, b: c.b })),
    };
  },
});
})();
