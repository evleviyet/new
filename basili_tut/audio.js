/* Basılı Tut — ses (audio.js). Sahibi: Ses ajanı.
   Üretken ortam dokusu, olay sesleri ve yaratığın şarkısı. Her şey sentez; dosya yok.
   Ses açılamasa da (izin yok, test ortamı) şarkı etkinliği ve ışık halkaları çalışır. */
(function () {
'use strict';
const BT = window.BT;
if (!BT || !BT.register) return;
const { clamp, lerp, U } = BT.util;
const rnd = Math.random;

// ---------------------------------------------------------------- tonality (shared by pad, events, song)
// modes ordered bright -> dark; pentatonic / modal
const MODES = [
  [0, 2, 4, 6, 7, 9, 11],   // lydian
  [0, 2, 4, 7, 9],          // major pentatonic
  [0, 2, 5, 7, 9],          // suspended pentatonic
  [0, 2, 3, 7, 9],          // dorian-ish pentatonic
  [0, 3, 5, 7, 10],         // minor pentatonic
  [0, 2, 3, 5, 7, 8, 10]    // aeolian
];
const key = { hue: 200, semi: 7, mode: 1, root: 110 * Math.pow(2, 7 / 12), scale: MODES[1], night: false };
const wrap360 = h => ((h % 360) + 360) % 360;
const angDiff = (a, b) => { let d = wrap360(a) - wrap360(b); if (d > 180) d -= 360; if (d < -180) d += 360; return d; };
function freq(deg, oct = 0) {
  const sc = key.scale, L = sc.length, o = Math.floor(deg / L), i = deg - o * L;
  return key.root * Math.pow(2, (sc[i] + 12 * (o + oct)) / 12);
}
const semiF = (semi, oct = 0) => key.root * Math.pow(2, semi / 12 + oct);
function nearestSemi(target) { let best = key.scale[0]; for (const s of key.scale) if (Math.abs(s - target) < Math.abs(best - target)) best = s; return best; }
const degOfHue = h => Math.floor(wrap360(h ?? key.hue) / 360 * key.scale.length);
function creatureHue() {
  try { const h = BT.creatureLook?.hue?.(); if (typeof h === 'number' && isFinite(h)) return h; } catch (_) {}
  return 360 * U(BT.learn.expr('renk', 0)) + 200;
}

// ---------------------------------------------------------------- engine (works on AudioContext and OfflineAudioContext)
let E = null, failed = false, gestured = false;
const MAX_VOICES = 18;
const PRIORITY = { reward: 1, discover: 1, unlock: 1, birth: 1, note: 1 };
const MIN_GAP = { hit: 0.06, bell: 0.08, built: 0.25, discover: 0.5, unlock: 0.6, birth: 0.8, bloom: 0.2, fruit: 0.15,
  grow: 1.2, reward: 0.22, sleep: 1, wake: 1, sculpt: 0.15, weather: 2.5, held: 0.3, released: 0.3, drop: 0.07, note: 0.05 };

function makeNoise(ac, sec) {
  const n = Math.floor(ac.sampleRate * sec), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = rnd() * 2 - 1;
  return b;
}
function makeImpulse(ac, sec) {
  const n = Math.floor(ac.sampleRate * sec), b = ac.createBuffer(2, n, ac.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = b.getChannelData(c);
    for (let i = 0; i < n; i++) { const k = i / n; d[i] = (rnd() * 2 - 1) * Math.pow(1 - k, 2.8) * (i < 200 ? i / 200 : 1); }
  }
  return b;
}
function makeEngine(ac, live) {
  const e = { ac, live, voices: [], last: {}, created: 0, dropped: 0, persistent: 0 };
  const P = n => { e.persistent++; return n; };
  e.master = P(ac.createGain()); e.master.gain.value = live ? 0 : 0.25;
  if (live) { e.master.gain.setValueAtTime(0, ac.currentTime); e.master.gain.linearRampToValueAtTime(0.25, ac.currentTime + 2.5); }
  e.comp = P(ac.createDynamicsCompressor());
  e.comp.threshold.value = -16; e.comp.knee.value = 12; e.comp.ratio.value = 5; e.comp.attack.value = 0.004; e.comp.release.value = 0.25;
  e.master.connect(e.comp); e.comp.connect(ac.destination);
  e.verb = P(ac.createConvolver()); e.verb.buffer = makeImpulse(ac, 2.6);
  e.verbOut = P(ac.createGain()); e.verbOut.gain.value = 0.55; e.verb.connect(e.verbOut); e.verbOut.connect(e.master);
  e.send = P(ac.createGain()); e.send.gain.value = 0.32; e.send.connect(e.verb);
  e.sfx = P(ac.createGain()); e.sfx.gain.value = 1.5; e.sfx.connect(e.master);
  e.noiseBuf = makeNoise(ac, 2);
  // --- pad: three detuned oscillators + sub, low-pass, slow LFOs (breathing)
  const pad = e.pad = {};
  pad.filt = P(ac.createBiquadFilter()); pad.filt.type = 'lowpass'; pad.filt.frequency.value = 700; pad.filt.Q.value = 0.8;
  pad.amp = P(ac.createGain()); pad.amp.gain.value = 0.075;
  pad.out = P(ac.createGain()); pad.out.gain.value = live ? 0 : 1;
  if (live) pad.out.gain.setTargetAtTime(1, ac.currentTime + 0.5, 2.5);
  pad.filt.connect(pad.amp); pad.amp.connect(pad.out); pad.out.connect(e.master); pad.out.connect(e.send);
  pad.oscs = []; pad.gains = [];
  const spec = [['sawtooth', -7, 0.30], ['sawtooth', 6, 0.24], ['triangle', 3, 0.32], ['sine', 0, 0.0]];
  for (const [type, det, g] of spec) {
    const o = P(ac.createOscillator()), gg = P(ac.createGain());
    o.type = type; o.detune.value = det; o.frequency.value = key.root; gg.gain.value = g;
    o.connect(gg); gg.connect(pad.filt); o.start(); pad.oscs.push(o); pad.gains.push(gg);
  }
  pad.lfoF = P(ac.createOscillator()); pad.lfoF.frequency.value = 0.055; pad.lfoFg = P(ac.createGain()); pad.lfoFg.gain.value = 260;
  pad.lfoF.connect(pad.lfoFg); pad.lfoFg.connect(pad.filt.frequency); pad.lfoF.start();
  pad.lfoA = P(ac.createOscillator()); pad.lfoA.frequency.value = 0.085; pad.lfoAg = P(ac.createGain()); pad.lfoAg.gain.value = 0.03;
  pad.lfoA.connect(pad.lfoAg); pad.lfoAg.connect(pad.amp.gain); pad.lfoA.start();
  // --- rain and wind from one looping noise source
  e.noise = P(ac.createBufferSource()); e.noise.buffer = e.noiseBuf; e.noise.loop = true;
  e.rainHP = P(ac.createBiquadFilter()); e.rainHP.type = 'highpass'; e.rainHP.frequency.value = 450;
  e.rainLP = P(ac.createBiquadFilter()); e.rainLP.type = 'lowpass'; e.rainLP.frequency.value = 2400;
  e.rainAmp = P(ac.createGain()); e.rainAmp.gain.value = 0;
  e.noise.connect(e.rainHP); e.rainHP.connect(e.rainLP); e.rainLP.connect(e.rainAmp); e.rainAmp.connect(e.master); e.rainAmp.connect(e.send);
  e.windBP = P(ac.createBiquadFilter()); e.windBP.type = 'bandpass'; e.windBP.frequency.value = 380; e.windBP.Q.value = 0.9;
  e.windAmp = P(ac.createGain()); e.windAmp.gain.value = 0;
  e.noise.connect(e.windBP); e.windBP.connect(e.windAmp); e.windAmp.connect(e.master);
  e.noise.start();
  e.chordDeg = 0;
  setPad(e, 0.01, true);
  return e;
}
function setPad(e, tc, now) {
  try {
    const t = e.ac.currentTime, cd = e.chordDeg, fs = [freq(cd, 0), freq(cd + 2, 0), freq(cd + 4, 0), freq(0, -1)];
    e.pad.oscs.forEach((o, i) => { if (now) o.frequency.setValueAtTime(fs[i], t); else o.frequency.setTargetAtTime(fs[i], t, tc); });
  } catch (_) {}
}

// ---------------------------------------------------------------- voices (pooled, swept by time)
function voice(e, pos, level, t, lp) {
  const ac = e.ac, v = { nodes: [], srcs: [], t1: t, out: ac.createGain() };
  v.out.gain.value = level * pos.g; v.nodes.push(v.out);
  let head = v.out;
  if (lp) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; f.Q.value = 0.4; head.connect(f); head = f; v.nodes.push(f); }
  if (pos.pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = pos.pan; head.connect(p); head = p; v.nodes.push(p); }
  head.connect(e.sfx); head.connect(e.send);
  e.voices.push(v);
  return v;
}
function env(g, t, a, d, peak) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
}
// o: {f, t, a, d, g, type, f1, glide, det, vib, vibRate}
function tone(e, v, o) {
  const ac = e.ac, osc = ac.createOscillator(), g = ac.createGain(), end = o.t + o.a + o.d + 0.05;
  osc.type = o.type || 'sine';
  osc.frequency.setValueAtTime(o.f, o.t);
  if (o.f1) osc.frequency.exponentialRampToValueAtTime(o.f1, o.t + (o.glide || (o.a + o.d)));
  if (o.det) osc.detune.value = o.det;
  env(g, o.t, o.a, o.d, o.g);
  osc.connect(g); g.connect(v.out); osc.start(o.t); osc.stop(end);
  v.nodes.push(osc, g); v.srcs.push(osc);
  if (o.vib) {
    const l = ac.createOscillator(), lg = ac.createGain();
    l.frequency.value = o.vibRate || 5; lg.gain.setValueAtTime(0, o.t); lg.gain.linearRampToValueAtTime(o.f * o.vib, o.t + o.a + 0.25);
    l.connect(lg); lg.connect(osc.frequency); l.start(o.t); l.stop(end);
    v.nodes.push(l, lg); v.srcs.push(l);
  }
  v.t1 = Math.max(v.t1, end);
}
// o: {t, a, d, g, type, f, f1, q}
function noise(e, v, o) {
  const ac = e.ac, src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), end = o.t + o.a + o.d + 0.05;
  src.buffer = e.noiseBuf; f.type = o.type || 'bandpass'; f.Q.value = o.q ?? 1;
  f.frequency.setValueAtTime(o.f, o.t);
  if (o.f1) f.frequency.exponentialRampToValueAtTime(o.f1, o.t + o.a + o.d);
  env(g, o.t, o.a, o.d, o.g);
  src.connect(f); f.connect(g); g.connect(v.out); src.start(o.t, rnd() * 1.5); src.stop(end);
  v.nodes.push(src, f, g); v.srcs.push(src);
  v.t1 = Math.max(v.t1, end);
}
function bellTone(e, v, f, t, g, d = 2.2) {
  tone(e, v, { f, t, a: 0.003, d, g, type: 'sine' });
  tone(e, v, { f: f * 2.76, t, a: 0.002, d: d * 0.45, g: g * 0.35, type: 'sine' });
  tone(e, v, { f: f * 5.4, t, a: 0.001, d: d * 0.22, g: g * 0.15, type: 'sine' });
}
function sweep(e) {
  const now = e.ac.currentTime;
  if (!e.voices.length) return;
  const keep = [];
  for (const v of e.voices) {
    if (v.t1 < now - 0.05) { for (const n of v.nodes) { try { n.disconnect(); } catch (_) {} } }
    else keep.push(v);
  }
  e.voices = keep;
}
function steal(e) {
  const v = e.voices[0]; if (!v) return;
  const now = e.ac.currentTime;
  try { v.out.gain.cancelScheduledValues(now); v.out.gain.setValueAtTime(v.out.gain.value, now); v.out.gain.linearRampToValueAtTime(0, now + 0.04); } catch (_) {}
  for (const s of v.srcs) { try { s.stop(now + 0.06); } catch (_) {} }
  v.t1 = now + 0.06;
  e.voices.shift(); e.dying = (e.dying || []); e.dying.push(v);
}

// ---------------------------------------------------------------- recipes
function synth(e, kind, hue, s, pos, t, data) {
  const d0 = degOfHue(hue);
  let v;
  switch (kind) {
    case 'hit': {
      s = clamp(s ?? 0.5, 0.05, 1.2);
      const f = freq(d0 + Math.floor(rnd() * 3), s > 0.75 ? 0 : 1);
      v = voice(e, pos, 0.55 * Math.pow(s, 0.7), t, 3200);
      tone(e, v, { f, f1: f * 0.72, glide: 0.12, t, a: 0.004, d: 0.16 + 0.3 * s, g: 0.5, type: 'triangle' });
      tone(e, v, { f: f * 2, t, a: 0.003, d: 0.1, g: 0.12, type: 'sine' });
      noise(e, v, { t, a: 0.002, d: 0.035, g: 0.12 * s, f: f * 4, q: 2 });
      break;
    }
    case 'bell': {
      v = voice(e, pos, 0.5 * clamp(s ?? 1, 0.3, 1.2), t);
      bellTone(e, v, freq(d0, 2), t, 0.4, 2.4);
      break;
    }
    case 'built': {
      const soft = data && /bitki|plant|tohum/.test(String(data.kind || ''));
      v = voice(e, pos, soft ? 0.32 : 0.45, t, 2600);
      const L = key.scale.length, steps = [0, 1, 2, 3, L], base = d0 % L;
      steps.forEach((st, i) => tone(e, v, { f: freq(base + st, 1), t: t + i * 0.085, a: 0.008, d: 0.45 + i * 0.08, g: 0.3, type: 'triangle' }));
      tone(e, v, { f: freq(base + L, 2), t: t + steps.length * 0.085, a: 0.02, d: 1.0, g: 0.12, type: 'sine' });
      break;
    }
    case 'discover': {
      const k = String(data?.kind || '');
      v = voice(e, pos, 0.42, t, 7000);
      if (/yank|magara|mağara/.test(k)) {             // an echo: a soft call answered fainter, three times
        for (let i = 0; i < 4; i++) tone(e, v, { f: freq(d0 + 2, 1), t: t + i * 0.32, a: 0.01, d: 0.5, g: 0.36 * Math.pow(0.5, i), type: 'sine' });
        tone(e, v, { f: freq(d0, 0), t, a: 0.3, d: 1.6, g: 0.12, type: 'triangle', vib: 0.006, vibRate: 4 });
      } else {
        let dd = d0;
        for (let i = 0; i < 6; i++) { dd += 1 + Math.floor(rnd() * 2); tone(e, v, { f: freq(dd, 2), t: t + i * 0.055, a: 0.004, d: 0.7, g: 0.16, type: 'sine' }); }
        tone(e, v, { f: freq(d0, 1), t, a: 0.25, d: 1.5, g: 0.18, type: 'sine', vib: 0.008, vibRate: 5.5 });
        noise(e, v, { t, a: 0.35, d: 0.9, g: 0.05, f: 7000, type: 'highpass', q: 0.5 });
      }
      break;
    }
    case 'unlock': {
      v = voice(e, pos, 0.45, t);
      bellTone(e, v, freq(d0, 2), t, 0.3, 1.8);
      bellTone(e, v, freq(d0 + key.scale.length, 2), t + 0.16, 0.26, 2.2);
      tone(e, v, { f: semiF(nearestSemi(7), 1), t: t + 0.16, a: 0.1, d: 1.2, g: 0.1, type: 'triangle' });
      break;
    }
    case 'birth': {
      v = voice(e, pos, 0.42, t, 4000);
      const mel = [0, 2, 1, 3, 5], lens = [0.12, 0.12, 0.1, 0.14, 0.3];
      let tt = t;
      mel.forEach((m, i) => { const f = freq(d0 + m, 2); tone(e, v, { f: f * 1.04, f1: f, glide: 0.03, t: tt, a: 0.008, d: 0.22 + (i === 4 ? 0.5 : 0), g: 0.3, type: 'sine' }); tt += lens[i]; });
      break;
    }
    case 'bloom': {
      v = voice(e, pos, 0.3, t, 3000);
      tone(e, v, { f: freq(d0, 2), t, a: 0.04, d: 0.7, g: 0.3, type: 'sine' });
      tone(e, v, { f: freq(d0 + 2, 2), t: t + 0.13, a: 0.04, d: 0.9, g: 0.26, type: 'triangle' });
      break;
    }
    case 'fruit': {
      v = voice(e, pos, 0.4, t, 2400);
      const f = freq(d0, 1);
      tone(e, v, { f: f * 0.8, f1: f * 1.3, glide: 0.08, t, a: 0.006, d: 0.26, g: 0.45, type: 'sine' });
      break;
    }
    case 'grow': {
      v = voice(e, pos, 0.12, t);
      tone(e, v, { f: freq(d0, 3), t, a: 0.06, d: 0.5, g: 0.3, type: 'sine' });
      break;
    }
    case 'reward': {
      // warm, always the same "yes" chord on the home note of the key: a gentle upward strum, a low warmth, a high glow
      const streak = clamp(Math.floor(s || 0), 0, 3);
      v = voice(e, pos, 0.62, t, 2000);
      const th = nearestSemi(4), fi = nearestSemi(7), semis = [0, th, fi, 12 + (streak ? [0, th, fi, 12][streak] : 0)];
      semis.forEach((sm, i) => tone(e, v, { f: semiF(sm, 1), t: t + i * 0.055, a: 0.018, d: 1.0 + i * 0.12, g: 0.24 - i * 0.025, type: 'triangle' }));
      tone(e, v, { f: semiF(0, 0), t, a: 0.03, d: 0.7, g: 0.22, type: 'sine' });
      tone(e, v, { f: semiF(12 + fi, 2), t: t + 0.18, a: 0.12, d: 0.9, g: 0.05, type: 'sine', vib: 0.004, vibRate: 6 });
      break;
    }
    case 'sleep': {
      v = voice(e, pos, 0.3, t, 900);
      tone(e, v, { f: freq(4, 0), t, a: 0.3, d: 1.4, g: 0.3, type: 'sine' });
      tone(e, v, { f: freq(0, 0), t: t + 0.6, a: 0.4, d: 2.0, g: 0.3, type: 'sine' });
      break;
    }
    case 'wake': {
      v = voice(e, pos, 0.28, t, 2200);
      [0, 2, 4].forEach((dd, i) => tone(e, v, { f: freq(dd, 1), t: t + i * 0.16, a: 0.08, d: 0.8, g: 0.28, type: 'sine' }));
      break;
    }
    case 'sculpt': {
      s = clamp(s ?? 0.5, 0.15, 1); const up = (data?.dy ?? 1) < 0;
      v = voice(e, pos, 0.5 * s, t, 900);
      noise(e, v, { t, a: 0.02, d: 0.35, g: 0.35, f: up ? 220 : 420, f1: up ? 420 : 160, type: 'lowpass', q: 0.7 });
      tone(e, v, { f: up ? 52 : 78, f1: up ? 86 : 44, glide: 0.25, t, a: 0.01, d: 0.3, g: 0.45, type: 'sine' });
      break;
    }
    case 'weather': {
      v = voice(e, pos, 0.5, t);
      noise(e, v, { t, a: 0.7, d: 1.6, g: 0.4, f: 300, f1: 1100, q: 0.8 });
      break;
    }
    case 'held': {
      v = voice(e, pos, 0.1, t);
      noise(e, v, { t, a: 0.3, d: 0.45, g: 0.5, f: 480, f1: 1100, q: 1.3 });
      break;
    }
    case 'released': {
      v = voice(e, pos, 0.09, t);
      noise(e, v, { t, a: 0.05, d: 0.6, g: 0.5, f: 1000, f1: 420, q: 1.3 });
      break;
    }
    case 'drop': {
      v = voice(e, pos, 0.07, t);
      const f = 1800 + rnd() * 1800;
      tone(e, v, { f, f1: f * 0.6, glide: 0.05, t, a: 0.002, d: 0.07, g: 0.5, type: 'sine' });
      break;
    }
    case 'note': {          // the creature's song; data: {deg, len, vel, bell}
      const dd = data?.deg ?? 0, dur = clamp(data?.len ?? 0.4, 0.12, 2), vel = clamp(data?.vel ?? 0.8, 0, 1) * clamp(s ?? 1, 0, 1.2);
      const f = freq(dd, 1);
      v = voice(e, pos, 0.5 * vel, t, 1800 + 1400 * U(BT.learn?.expr?.('ses:parlak', 0) ?? 0));
      if (data?.bell) { bellTone(e, v, f * 2, t, 0.3, 1.2 + dur); }
      else {
        tone(e, v, { f: f * 0.985, f1: f, glide: 0.06, t, a: 0.035, d: dur + 0.25, g: 0.32, type: 'sine', vib: 0.006, vibRate: 5 });
        tone(e, v, { f, t, a: 0.05, d: dur * 0.8 + 0.1, g: 0.1, type: 'triangle', det: 5 });
      }
      break;
    }
    default: return false;
  }
  return !!v;
}

// ---------------------------------------------------------------- public play
function spatial(x) {
  if (typeof x !== 'number' || !isFinite(x)) return { g: 1, pan: 0 };
  const V = BT.view, half = Math.max(120, ((V.right?.() ?? 240) - (V.left?.() ?? -240)) / 2), dx = x - (V.cam?.x ?? 0), ad = Math.abs(dx);
  let g = 1;
  if (ad > half) g = Math.pow(clamp(1 - (ad - half) / (half * 3), 0, 1), 1.5);
  return { g, pan: clamp(dx / (half * 1.3), -0.8, 0.8) };
}
let lastReward = -9, streak = 0;
function play(kind, hue, strength, x, data) {
  try {
    if (!E || E.ac.state !== 'running' || document.hidden || BT.away?.phase === 'warp') return false;
    const now = E.ac.currentTime;
    if (now - (E.last[kind] ?? -9) < (MIN_GAP[kind] ?? 0.08)) { E.dropped++; return false; }
    const pos = spatial(x);
    if (pos.g < 0.04) { E.dropped++; return false; }
    sweep(E);
    if (E.dying) E.dying = E.dying.filter(v => { if (v.t1 < now - 0.05) { for (const n of v.nodes) { try { n.disconnect(); } catch (_) {} } return false; } return true; });
    if (E.voices.length >= MAX_VOICES) { if (PRIORITY[kind]) steal(E); else { E.dropped++; return false; } }
    E.last[kind] = now;
    const n0 = E.voices.length;
    const ok = synth(E, kind, hue, strength, pos, now + 0.01, data);
    if (E.voices.length > n0) E.created += E.voices[E.voices.length - 1].nodes.length;
    return ok;
  } catch (e) { return false; }
}

// ---------------------------------------------------------------- the creature's song: motifs that are loved repeat and evolve
const song = { lib: [], nid: 1, hum: null, humT: 6, lastEnd: -99, rings: [], seq: 0 };
const G = { tempo: 'ses:tempo', aralik: 'ses:aralik', olcek: 'ses:olcek', parlak: 'ses:parlak' };
const ex = (n, d = 0) => { try { return BT.learn.expr(n, d); } catch (_) { return d; } };
function newMotif() {
  const n = 4 + Math.floor(rnd() * 4), leap = 1 + Math.round(3 * U(ex(G.aralik, -0.2)));
  let d = Math.floor(rnd() * 5); const notes = [];
  for (let i = 0; i < n; i++) {
    notes.push([d, [1, 1, 1, 0.5, 2, 1.5][Math.floor(rnd() * 6)], +(0.6 + rnd() * 0.4).toFixed(2)]);
    d = clamp(d + Math.round((rnd() * 2 - 1) * leap), -2, 9);
  }
  if (rnd() < 0.5) notes[n - 1][0] = 0;       // often resolve home
  notes[n - 1][1] = Math.max(notes[n - 1][1], 1.5);
  return { id: song.nid++, n: notes, love: 0 };
}
function mutate(m) {
  const n = m.n.map(x => x.slice()), leap = 1 + Math.round(2 * U(ex(G.aralik, -0.2)));
  const k = m.love > 1.2 ? 1 : 1 + Math.floor(rnd() * 2);
  for (let j = 0; j < k; j++) {
    const r = rnd(), i = Math.floor(rnd() * n.length);
    if (r < 0.35) n[i][0] = clamp(n[i][0] + (rnd() < 0.5 ? -1 : 1) * (1 + Math.floor(rnd() * leap)), -2, 9);
    else if (r < 0.5 && n.length > 1) { const i2 = (i + 1) % n.length; const t = n[i][0]; n[i][0] = n[i2][0]; n[i2][0] = t; }
    else if (r < 0.65) n[i][1] = n[i][1] >= 1 && rnd() < 0.5 ? n[i][1] / 2 : Math.min(2, n[i][1] * 1.5);
    else if (r < 0.77 && n.length < 9) n.splice(i, 0, [clamp(n[i][0] + (rnd() < 0.5 ? 1 : -1), -2, 9), 0.5, 0.7]);
    else if (r < 0.86 && n.length > 3) n.splice(i, 1);
    else if (r < 0.94) { const sh = rnd() < 0.5 ? 1 : -1; for (const x of n) x[0] = clamp(x[0] + sh, -2, 9); }
    else { const piv = n[0][0]; for (let q = Math.floor(n.length / 2); q < n.length; q++) n[q][0] = clamp(2 * piv - n[q][0], -2, 9); }
  }
  return { id: song.nid++, n, love: 0, p: m.id, _pl: m.love || 0 };
}
function addMotif(m) {
  if (song.lib.includes(m)) return;
  song.lib.push(m);
  while (song.lib.length > 8) {
    let lo = null; for (const x of song.lib) if (x !== m && (!lo || x.love < lo.love)) lo = x;
    song.lib.splice(song.lib.indexOf(lo), 1);
  }
}
// returns {m (to play), base (library motif)}; loved motifs come back as they are, others drift
function pickMotif() {
  if (!song.lib.length) addMotif(newMotif());
  if (song.lib.length < 3 && rnd() < 0.3) addMotif(newMotif());
  const base = BT.util.softPick(song.lib, m => Math.exp(1.1 * Math.min(4, m.love || 0))) || song.lib[0];
  const keep = clamp(0.25 + 0.18 * (base.love || 0), 0.25, 0.85);
  return { m: rnd() < keep ? base : mutate(base), base };
}
function beatLen() { return 0.62 - 0.36 * U(ex(G.tempo, 0)); }
function songGenes(w) {
  const g = w >= 1 ? { ses: 0.15 } : {};             // 'ses' belongs to creature.js: only the played song nudges it
  for (const n of [G.tempo, G.aralik, G.olcek, G.parlak]) g[n] = clamp(ex(n, 0) * 1.4, -0.7, 0.7) * w;
  return g;
}
function ring(x, y, deg, big, m) {
  song.rings.push({ x, y, deg, life: 1, big, m, seq: song.seq, hue: key.hue + deg * 14 });
  if (song.rings.length > 48) song.rings.shift();
}
// one note of the song: sound, light ring, chance for the player to love it
function sing(m, note, x, y, big, bell, w) {
  const len = note[1] * beatLen();
  if (note[2] > 0) {
    play('note', key.hue, w, x, { deg: note[0], len, vel: note[2], bell });
    ring(x, y, note[0], big, m);
  }
  return len;
}
// one reward chance per phrase (refreshed every frame while it plays, like the core does for activities)
function phraseEvent(m, w) { try { BT.learn.event('ses:m' + m.id, songGenes(w), m); } catch (_) {} }
// after a phrase: a loved variation joins the repertoire (inheriting some of its parent's love); an unloved one fades
function finishMotif(m, love0) {
  if (!m) return;
  const gained = (m.love || 0) - (love0 || 0);
  if (!song.lib.includes(m)) { if (gained > 0.25) { m.love += 0.4 * (m._pl || 0); addMotif(m); } }
  else if (gained < 0.01) m.love = Math.max(0, (m.love || 0) - 0.04);
  for (const x of song.lib) x.love = clamp(x.love || 0, 0, 8);
}

function humUpdate(dt) {
  const c = BT.creature;
  const h = BT.learn.on('ses', 0.35);
  const busy = c.activity?.a?.id === 'muzik.cal' || c.mode === 'sleep' || sleeping;
  if (song.hum) {
    const r = song.hum;
    if (busy) { finishMotif(r.m, r.love0); song.hum = null; return; }
    phraseEvent(r.m, 0.5);
    r.t -= dt;
    if (r.t <= 0) {
      if (r.i >= r.m.n.length) { finishMotif(r.m, r.love0); song.hum = null; return; }
      const nt = r.m.n[r.i++];
      r.t += sing(r.m, nt, c.x + (r.i - r.m.n.length / 2) * 7, c.y - c.r * 1.8 - nt[0] * 4, false, false, 0.55 * (0.4 + 0.6 * h));
    }
    return;
  }
  if (h <= 0 || busy) return;
  song.humT -= dt;
  if (song.humT <= 0) {
    const pk = pickMotif();
    song.seq++;
    song.hum = { m: pk.m, love0: pk.m.love || 0, i: 0, t: 0 };
    song.humT = lerp(28, 9, h) * (0.7 + rnd() * 0.6);
  }
}

// activity: the creature plays music on toys around it, or in the air
const playAct = {
  id: 'muzik.cal', prior: 0.1, tags: ['müzik', 'oyun'], maxTime: 26,
  score(c) {
    if (c.mode === 'sleep' || sleeping) return 0;
    if (BT.world.t - song.lastEnd < 28) return 0;
    return 0.18 + 0.45 * U(ex('ses', 0)) + (nearToys(c).length ? 0.12 : 0);
  },
  start(c) {
    const pk = pickMotif(), toys = nearToys(c);
    const ground = BT.terrain?.heightAt?.(c.x) ?? 0;
    const dir = rnd() < 0.5 ? -1 : 1, len = pk.m.n.length;
    song.seq++;
    c.mode = 'fly';
    return {
      m: pk.m, base: pk.base, love0: pk.m.love || 0, notes: pk.m.n, i: 0, t: 0, rep: 0, reps: 2 + (pk.base.love > 1 ? 1 : 0) + (rnd() < 0.4 ? 1 : 0),
      toys, dir, variant: null,
      x0: c.x - dir * len * 16, y0: clamp(c.y, ground - 420, ground - 150)
    };
  },
  update(s, dt) {
    const c = BT.creature, notes = s.notes, n = notes[s.i], p = notePos(s, s.i);
    const arrived = c.flyTo(p.x, p.y, dt, s.toys.length ? 1 : 0.75);
    phraseEvent(s.variant || s.m, 1);
    s.t += dt;
    const need = s.i ? notes[s.i - 1][1] * beatLen() : 0.2;
    if (s.t >= need && (arrived || s.t > need * 2.5 || Math.hypot(c.x - p.x, c.y - p.y) < 40)) {
      sing(s.variant || s.m, n, p.x, p.y, true, s.toys.length > 0, 1);
      s.i++; s.t = 0;
      if (s.i >= notes.length) {
        s.i = 0; s.rep++; s.t = -beatLen() * 1.5; song.seq++;
        if (s.rep >= s.reps) return true;
        if (s.rep === s.reps - 1 && !s.variant && rnd() < 0.7) { s.variant = mutate(s.m); s.notes = s.variant.n; }  // answer itself with a variation
      }
    }
    return false;
  },
  end(s) {
    song.lastEnd = BT.world.t;
    if (!s) return;
    finishMotif(s.m, s.love0);
    if (s.variant) finishMotif(s.variant, 0);
  }
};
function nearToys(c) {
  let l = [];
  try { l = BT.toys?.list?.() || []; } catch (_) { l = []; }
  const out = [];
  for (const t of l) { if (t && typeof t.x === 'number' && typeof t.y === 'number' && Math.abs(t.x - c.x) < 320) out.push(t); }
  out.sort((a, b) => a.x - b.x);
  return out.slice(0, 5);
}
function notePos(s, i) {
  const n = s.notes[i] || s.notes[0];
  if (s.toys.length) {
    const k = s.toys.length, t = s.toys[((n[0] % k) + k) % k];
    return { x: t.x, y: t.y - 34 - n[0] * 3 };
  }
  return { x: s.x0 + s.dir * i * 32, y: s.y0 - n[0] * 17 };
}

// ---------------------------------------------------------------- ambience: tonality drift, day/night colour, rain, wind
let sleeping = false, chordT = 4, ambT = 0, lastReal = 0, nightFlag = null;
function skyLight() {
  try {
    const l = BT.sky?.light?.(); if (typeof l === 'number' && isFinite(l)) return clamp(l, 0, 1);
    const n = BT.sky?.isNight?.(); if (typeof n === 'boolean') return n ? 0.15 : 0.8;
    const ph = BT.sky?.phase?.(); if (typeof ph === 'number') return clamp(0.5 - 0.5 * Math.cos(ph * Math.PI * 2), 0, 1);
  } catch (_) {}
  return nightFlag === null ? 0.55 : (nightFlag ? 0.15 : 0.8);
}
function updateKey(rdt, light) {
  const h = creatureHue();
  key.hue = wrap360(key.hue + angDiff(h, key.hue) * Math.min(1, rdt / 20));
  const semiC = key.hue / 30;
  let ds = semiC - key.semi; ds = ((ds % 12) + 18) % 12 - 6;
  let changed = false;
  if (Math.abs(ds) > 0.75) { key.semi = ((Math.round(semiC) % 12) + 12) % 12; changed = true; }
  key.night = light < 0.35;
  const mv = U(ex(G.olcek, 0)) * 4 + (key.night ? 1 : 0);
  if (Math.abs(mv - key.mode) > 0.75) { key.mode = clamp(Math.round(mv), 0, MODES.length - 1); changed = true; }
  key.scale = MODES[key.mode];
  key.root = 110 * Math.pow(2, key.semi / 12);
  return changed;
}
function ambience(rdt) {
  const light = skyLight();
  const changed = updateKey(rdt, light);
  if (!E || E.ac.state !== 'running') return;
  try {
    const ac = E.ac, t = ac.currentTime, pad = E.pad;
    const sl = sleeping || BT.creature?.mode === 'sleep';
    chordT -= rdt;
    if (chordT <= 0 || changed) {
      if (chordT <= 0) { const L = key.scale.length, opts = [0, 0, 3 % L, 4 % L, 2, L - 2]; E.chordDeg = opts[Math.floor(rnd() * opts.length)]; chordT = 16 + rnd() * 14; }
      setPad(E, 3, false);
    }
    const cut = (260 + 1150 * light) * (sl ? 0.55 : 1);
    pad.filt.frequency.setTargetAtTime(cut, t, 2);
    pad.lfoFg.gain.setTargetAtTime(cut * 0.4, t, 2);
    pad.amp.gain.setTargetAtTime(0.075 * (sl ? 0.6 : 1), t, 2);
    pad.gains[2].gain.setTargetAtTime(0.32 * (0.4 + 0.6 * light), t, 3);
    pad.gains[3].gain.setTargetAtTime(0.4 * (1 - light), t, 3);       // a deep drone at night
    pad.lfoF.frequency.setTargetAtTime(0.035 + 0.05 * light, t, 3);
    let rain = 0, wind = 0;
    try { rain = clamp(+BT.sky?.rain?.() || 0, 0, 1); wind = clamp(+BT.sky?.wind?.() || 0, -1, 1); } catch (_) {}
    E.rainAmp.gain.setTargetAtTime(0.22 * Math.pow(rain, 1.2), t, 1.5);
    E.rainLP.frequency.setTargetAtTime(1400 + 2200 * rain, t, 2);
    E.windAmp.gain.setTargetAtTime(0.09 * Math.abs(wind) * (0.6 + 0.4 * Math.sin(BT.world.t * 0.7)), t, 0.8);
    E.windBP.frequency.setTargetAtTime(280 + 320 * Math.abs(wind) + 120 * Math.sin(BT.world.t * 0.31), t, 1);
    if (rain > 0.2 && rnd() < rain * rdt * 2.5) play('drop', key.hue, 1, (BT.view.cam?.x ?? 0) + (rnd() - 0.5) * 500);
    sweep(E);
  } catch (_) {}
}

// ---------------------------------------------------------------- start / stop
function wake() {
  gestured = true;
  if (failed) return;
  try {
    if (!E) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { failed = true; return; }
      const ac = new AC({ latencyHint: 'playback' });
      updateKey(100, skyLight());
      E = makeEngine(ac, true);
    }
    if (E.ac.state === 'suspended' && !document.hidden) E.ac.resume().catch(() => {});
  } catch (e) { failed = true; E = null; }
}
document.addEventListener('visibilitychange', () => {
  try {
    if (!E) return;
    if (document.hidden) E.ac.suspend().catch(() => {});
    else if (gestured) E.ac.resume().catch(() => {});
  } catch (_) {}
});

const on = (name, fn) => BT.bus.on(name, d => { try { fn(d || {}); } catch (_) {} });
on('gesture', wake);
on('held', () => { if (E && E.ac.state === 'suspended') wake(); play('held'); });
on('released', () => play('released'));
on('hit', d => play('hit', d.hue, d.strength > 3 ? d.strength / 800 : d.strength, d.x, d));
on('bell', d => play('bell', d.hue, 1, d.x, d));
on('built', d => play('built', d.hue, 1, d.x, d));
on('discover', d => play('discover', d.hue ?? key.hue + 60, 1, d.x, d));
on('unlock', d => play('unlock', key.hue, 1, d.x, d));
on('birth', d => play('birth', d.hue, 1, d.x, d));
on('bloom', d => play('bloom', d.hue, 1, d.x, d));
on('fruit', d => play('fruit', d.hue, 1, d.x, d));
on('grow', d => play('grow', d.hue, 1, d.x, d));
on('reward', () => {
  const t = BT.world.t; streak = t - lastReward < 3 ? streak + 1 : 0; lastReward = t;
  play('reward', key.hue, streak);
});
on('sleep', () => { sleeping = true; play('sleep'); });
on('wake', () => { sleeping = false; play('wake'); });
on('sculpt', d => play('sculpt', key.hue, Math.abs(d.dy || 10) / 20, d.x, d));
on('weather', d => play('weather', key.hue, 1, undefined, d));
on('season', d => { if (!d.boot) play('bell', key.hue, 0.6); });
on('day', d => { nightFlag = !!d.night; chordT = Math.min(chordT, 1.5); });

// ---------------------------------------------------------------- module
BT.register({
  name: 'audio', order: 90, layers: ['fx'],
  init(data) {
    try {
      if (data && Array.isArray(data.lib)) {
        song.lib = data.lib.filter(m => m && Array.isArray(m.n) && m.n.length).slice(0, 8)
          .map(m => ({ id: m.id | 0, n: m.n.slice(0, 9).map(x => [x[0] | 0, +x[1] || 1, +x[2] || 0.7]), love: +m.love || 0, p: m.p }));
        song.nid = Math.max(data.nid | 0, ...song.lib.map(m => m.id + 1), 1);
      }
      if (!song.lib.length) { addMotif(newMotif()); if (BT.world.seeded) { const a = newMotif(); a.love = 0.6; addMotif(a); } }
      for (const n of [G.tempo, G.aralik, G.olcek, G.parlak]) BT.learn.explore(n, 0, 0.45);
      BT.addActivity(playAct);
      updateKey(100, skyLight());
    } catch (e) { console.error('[audio.init]', e); }
  },
  update(dt) {
    for (const m of song.lib) if (m._warm) m._warm *= 0.9;
    humUpdate(dt);
    for (const r of song.rings) r.life -= dt * (r.big ? 0.55 : 0.9);
    if (song.rings.length && song.rings[0].life <= 0) song.rings = song.rings.filter(r => r.life > 0);
    const now = performance.now() / 1000;
    if (!lastReal) lastReal = now;
    const rdt = now - lastReal;
    if (rdt >= 0.25) { lastReal = now; ambience(Math.min(rdt, 2)); }
  },
  draw(ctx, layer) {
    if (layer !== 'fx' || !song.rings.length) return;
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    let prev = null;
    for (const r of song.rings) {
      if (!BT.view.visible(r.x - 40, r.x + 40)) { prev = r; continue; }
      const warm = r.m && BT.learn.warm(r.m), a = clamp(r.life, 0, 1), k = 1 - a;
      const h = warm ? 32 : r.hue, sat = warm ? 100 : 80, lit = warm ? 62 : 70;
      const rad = (r.big ? 7 : 3.5) + k * (r.big ? 22 : 10);
      // a thread between consecutive notes of one phrase (the melody's contour)
      if (prev && prev.seq === r.seq && r.big) {
        ctx.strokeStyle = BT.util.hsla(h, sat, lit, 0.12 * Math.min(a, prev.life));
        ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(prev.x, prev.y); ctx.lineTo(r.x, r.y); ctx.stroke();
      }
      ctx.strokeStyle = BT.util.hsla(h, sat, lit * 0.8, 0.22 * a); ctx.lineWidth = r.big ? 5 : 3;
      ctx.beginPath(); ctx.arc(r.x, r.y, rad, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = BT.util.hsla(h, sat, lit + 15, 0.85 * a); ctx.lineWidth = r.big ? 1.4 : 1;
      ctx.beginPath(); ctx.arc(r.x, r.y, rad, 0, Math.PI * 2); ctx.stroke();
      if (a > 0.6) { ctx.fillStyle = BT.util.hsla(h, sat, 85, (a - 0.6) * 2); ctx.fillRect(r.x - 1, r.y - 1, 2, 2); }
      prev = r;
    }
    ctx.globalCompositeOperation = 'source-over';
  },
  save() {
    return { nid: song.nid, lib: song.lib.map(m => ({ id: m.id, n: m.n, love: Math.round((m.love || 0) * 100) / 100, p: m.p })) };
  }
});

// ---------------------------------------------------------------- API
BT.audio = {
  play(kind, hue, strength, x, data) { return play(kind, hue ?? key.hue, strength, x, data); },
  key() { return { hue: key.hue, root: key.root, scale: key.scale.slice(), mode: key.mode, night: key.night }; },
  freq,
  get running() { return !!(E && E.ac.state === 'running'); },
  get ctx() { return E ? E.ac : null; },
  // a melody from outside (a stranger's song) joins the creature's repertoire; notes [[deg, len, vel], ...]
  addMotif(notes, love = 0) {
    if (!Array.isArray(notes) || notes.length < 2) return null;
    const n = notes.slice(0, 9).map(x => [clamp(Math.round(+x[0] || 0), -2, 9), clamp(+x[1] || 1, 0.5, 2), clamp(+x[2] || 0.8, 0.3, 1)]);
    const m = { id: song.nid++, n, love: +love || 0 }; addMotif(m); return m.id;
  },
  motifs() { return song.lib.map(m => ({ id: m.id, love: m.love, n: m.n.length, p: m.p, notes: m.n.map(x => x.slice(0, 3)) })); },
  stats() {
    if (!E) return { state: failed ? 'failed' : 'off', voices: 0, nodes: 0, rings: song.rings.length };
    sweep(E);
    const live = E.voices.reduce((s, v) => s + v.nodes.length, 0) + (E.dying || []).reduce((s, v) => s + v.nodes.length, 0);
    return { state: E.ac.state, voices: E.voices.length, nodes: E.persistent + live, created: E.created, dropped: E.dropped, rings: song.rings.length };
  },
  // test helper: render the ambience and every event sound offline; resolves {peak, rms}
  // only: render just that one kind (no pad), to compare levels
  async offline(sec = 8, only) {
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!OAC) return null;
    const oac = new OAC(2, Math.floor(44100 * sec), 44100), e = makeEngine(oac, false);
    if (only) {
      if (only !== 'pad') { e.pad.out.gain.value = 0; synth(e, only, key.hue, 1, { g: 1, pan: 0 }, 0.05, { deg: 2, len: 0.5, vel: 1, kind: 'kristal' }); }
      else e.pad.gains[3].gain.value = 0.3;
    } else { e.rainAmp.gain.value = 0.22 * 0.6; e.windAmp.gain.value = 0.06; }
    if (!only) {
      const kinds = ['hit', 'bell', 'built', 'discover', 'unlock', 'birth', 'bloom', 'fruit', 'reward', 'sleep', 'wake', 'sculpt', 'weather', 'held', 'released', 'grow'];
      let t = 0.2;
      for (let rep = 0; rep < 2; rep++) for (const k of kinds) {
        synth(e, k, rnd() * 360, 1, { g: 1, pan: rnd() - 0.5 }, t, { kind: rep ? 'yankı' : 'kristal', dy: -10 });
        for (let i = 0; i < 4; i++) synth(e, 'note', key.hue, 1, { g: 1, pan: 0 }, t + i * 0.1, { deg: i * 2, len: 0.3, vel: 1 });
        t += (sec - 1) / (kinds.length * 2);
      }
      for (let i = 0; i < 12; i++) synth(e, 'hit', rnd() * 360, 1.2, { g: 1, pan: 0 }, sec * 0.5, {});   // a pile-up
    }
    const buf = await oac.startRendering();
    let peak = 0, sum = 0, n = 0;
    for (let c = 0; c < buf.numberOfChannels; c++) { const d = buf.getChannelData(c); for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); if (a > peak) peak = a; sum += d[i] * d[i]; n++; } }
    return { peak, rms: Math.sqrt(sum / n) };
  }
};
})();
