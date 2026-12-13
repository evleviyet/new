/* Basılı Tut — away.js: while you were away.
   The world keeps a clock. Open it again after a while and you do not land in a frozen world:
   the camera pulls back over the whole world and the time you missed runs past fast (sun and
   moon racing, the creature building, playing, sleeping). A tap skips it. Then the camera comes
   back down to the creature, who is glad to see you. */
(function () {
'use strict';
const BT = window.BT; if (!BT) return;
const { clamp } = BT.util, view = BT.view;
const TAU = Math.PI * 2, MIN_AWAY = 120;          // seconds of real time before the world has news
const fin = Number.isFinite;
let A = null, frameT = 0, scale = 10, hiddenAt = 0;

function finish() {
  if (!A || A.phase !== 'warp') return;
  BT.debug.timeScale = 1;
  A.phase = 'greet'; A.close = true; A.t = 0;
  try { BT.creatureLook?.express?.('joy', 1, true); } catch (_) {}
  BT.bus.emit('awayEnd', { ran: Math.round(A.ran), away: Math.round(A.away) });
  setTimeout(() => { try { BT.audio?.play?.('bell', undefined, 0.7); } catch (_) {} }, 300);
}
BT.bus.on('awaySkip', finish);
function begin(sec) {
  if (A || !(sec >= MIN_AWAY)) return;
  // an hour away is about one day of the world; more than that is compressed
  const game = clamp(sec * 0.1, 30, 600);
  frameT = 0; scale = 10;
  A = BT.away = { game, ran: 0, t: 0, close: false, phase: 'warp', away: sec };
  BT.bus.emit('awayStart', { away: Math.round(sec), game: Math.round(game) });
}
// a phone keeps the page in memory: coming back to it after a while counts too
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { hiddenAt = Date.now(); return; }
  if (hiddenAt && !BT.input.owner) begin((Date.now() - hiddenAt) / 1000);
  hiddenAt = 0;
});

BT.register({
  name: 'away', order: 93, layers: ['ui'],
  init(data) {
    const at = data && fin(data.at) ? data.at : null;
    if (!at || !BT.save.data) return;                 // a new world has no past
    begin((Date.now() - at) / 1000);
  },
  update(dt) {
    if (!A || A.phase !== 'warp') return;
    A.ran += dt;
    if (A.ran >= A.game) finish();
  },
  draw(ctx) {
    if (!A) return;
    const now = performance.now(), fdt = frameT ? now - frameT : 16; frameT = now;
    const W = view.W, H = view.H;
    if (A.phase === 'warp') {
      // as fast as this phone allows without stuttering
      scale = clamp(scale * (fdt > 45 ? 0.85 : fdt < 24 ? 1.08 : 1), 3, 60);
      BT.debug.timeScale = scale;
      A.t += fdt / 1000;
      const p = clamp(A.ran / A.game, 0, 1), fade = clamp(A.t / 0.8, 0, 1);
      // a soft vignette, like looking through a window from far away
      const g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.75);
      g.addColorStop(0, 'rgba(7,8,15,0)'); g.addColorStop(1, `rgba(7,8,15,${0.55 * fade})`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // the time still to run, as a ring that closes
      const cx = W / 2, cy = 70, r = 13;
      ctx.lineCap = 'round';
      ctx.strokeStyle = `rgba(233,236,245,${0.18 * fade})`; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke();
      ctx.strokeStyle = `rgba(233,236,245,${0.7 * fade})`;
      ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + TAU * p); ctx.stroke();
      const a = -Math.PI / 2 + TAU * ((A.t * 1.5) % 1);
      ctx.fillStyle = `rgba(255,179,71,${0.8 * fade})`; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 2.5, 0, TAU); ctx.fill();
      ctx.lineCap = 'butt';
      return;
    }
    // greeting: rings spread from the creature, as if it waved at the glass
    A.t += fdt / 1000;
    const c = BT.creature, [sx, sy] = view.toScreen(c.x, c.y);
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 3; i++) {
      const u = (A.t - i * 0.35) / 1.6; if (u <= 0 || u >= 1) continue;
      ctx.strokeStyle = `rgba(255,190,110,${0.5 * (1 - u)})`; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(sx, sy, 20 + u * 90, 0, TAU); ctx.stroke();
    }
    ctx.globalCompositeOperation = 'source-over';
    if (A.t > 3.2) { A = null; BT.away = null; }
  },
  save() { return { at: document.hidden && hiddenAt ? hiddenAt : Date.now() }; }
});

BT.awayInfo = () => A ? { phase: A.phase, ran: A.ran, game: A.game, away: A.away } : null;
})();
