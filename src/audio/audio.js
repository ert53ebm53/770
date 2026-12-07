// Web Audio engine: bus routing, reverb/delay, synthesized SFX and continuous roll/wind beds.
// Everything is generated in code; no audio files.
import { Music } from './music.js';

export const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

function makeIR(ctx, seconds, decay) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  return buf;
}
function distCurve(k) {
  const n = 1024, c = new Float32Array(n);
  for (let i = 0; i < n; i++) { const x = (i / (n - 1)) * 2 - 1; c[i] = ((1 + k) * x) / (1 + k * Math.abs(x)); }
  return c;
}

export class AudioEngine {
  constructor() {
    this.ctx = null; this.ready = false;
    this.vol = { master: 0.8, music: 0.7, sfx: 0.9 };
    this.pulse = 0; this.kicks = [];
    this.lastHover = 0;
  }
  init(ctxOverride) {
    if (this.ctx) { if (this.ctx.state === 'suspended' && this.ctx.resume) this.ctx.resume(); return true; }
    const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
    if (!ctxOverride && !AC) return false;
    let ctx;
    try { ctx = ctxOverride || new AC({ latencyHint: 'interactive' }); } catch (e) { return false; }
    this.ctx = ctx;
    const G = v => { const g = ctx.createGain(); g.gain.value = v; return g; };
    this.out = G(this.vol.master);
    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -9; this.comp.knee.value = 5; this.comp.ratio.value = 10; this.comp.attack.value = 0.003; this.comp.release.value = 0.14;
    this.out.connect(this.comp); this.comp.connect(ctx.destination);
    // music chain
    this.musicVol = G(this.vol.music); this.musicVol.connect(this.out);
    this.musicLP = ctx.createBiquadFilter(); this.musicLP.type = 'lowpass'; this.musicLP.frequency.value = 20000; this.musicLP.Q.value = 0.8;
    this.musicLP.connect(this.musicVol);
    this.musicBus = G(1); this.musicBus.connect(this.musicLP);
    this.pump = G(1); this.pump.connect(this.musicBus);
    this.drums = G(1); this.drums.connect(this.musicBus);
    this.mVerb = ctx.createConvolver(); this.mVerb.buffer = makeIR(ctx, 2.6, 2.4);
    this.mVerbSend = G(1); this.mVerbSend.connect(this.mVerb);
    this.mVerbOut = G(0.32); this.mVerb.connect(this.mVerbOut); this.mVerbOut.connect(this.musicBus);
    this.delay = ctx.createDelay(2); this.delay.delayTime.value = 0.32;
    this.delayFb = G(0.36); this.delayLP = ctx.createBiquadFilter(); this.delayLP.type = 'lowpass'; this.delayLP.frequency.value = 2600;
    this.delaySend = G(1); this.delaySend.connect(this.delay);
    this.delay.connect(this.delayLP); this.delayLP.connect(this.delayFb); this.delayFb.connect(this.delay);
    this.delayOut = G(0.42); this.delayLP.connect(this.delayOut); this.delayOut.connect(this.pump);
    // sfx chain
    this.sfxVol = G(this.vol.sfx); this.sfxVol.connect(this.out);
    this.sVerb = ctx.createConvolver(); this.sVerb.buffer = makeIR(ctx, 1.4, 3);
    this.sVerbSend = G(1); this.sVerbSend.connect(this.sVerb);
    this.sVerbOut = G(0.4); this.sVerb.connect(this.sVerbOut); this.sVerbOut.connect(this.sfxVol);
    // shared buffers
    const len = ctx.sampleRate * 2;
    this.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const nd = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) nd[i] = Math.random() * 2 - 1;
    this.dist = ctx.createWaveShaper(); this.dist.curve = distCurve(18); this.dist.oversample = '2x';
    this.distOut = G(0.5); this.dist.connect(this.distOut); this.distOut.connect(this.sfxVol);
    // beds: rolling + wind
    this.beds = {};
    for (const [name, type, f, q] of [['roll', 'bandpass', 220, 1.2], ['wind', 'bandpass', 900, 0.6], ['air', 'highpass', 2500, 0.5]]) {
      const src = ctx.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
      const flt = ctx.createBiquadFilter(); flt.type = type; flt.frequency.value = f; flt.Q.value = q;
      const g = G(0);
      src.connect(flt); flt.connect(g); g.connect(this.sfxVol);
      src.start();
      this.beds[name] = { src, flt, g };
    }
    this.hum = ctx.createOscillator(); this.hum.type = 'sawtooth'; this.hum.frequency.value = 55;
    this.humF = ctx.createBiquadFilter(); this.humF.type = 'lowpass'; this.humF.frequency.value = 180;
    this.humG = G(0); this.hum.connect(this.humF); this.humF.connect(this.humG); this.humG.connect(this.sfxVol); this.hum.start();
    this.music = new Music(this);
    this.ready = true;
    if (!ctxOverride) {
      this.timer = setInterval(() => this.music.tick(), 25);
      document.addEventListener('visibilitychange', () => { if (document.hidden) this.ctx.suspend && this.ctx.suspend(); else this.ctx.resume && this.ctx.resume(); });
    }
    return true;
  }
  get now() { return this.ctx ? this.ctx.currentTime : 0; }
  setVolumes(v) {
    Object.assign(this.vol, v);
    if (!this.ready) return;
    const t = this.now;
    this.out.gain.setTargetAtTime(this.vol.master, t, 0.03);
    this.musicVol.gain.setTargetAtTime(this.vol.music, t, 0.03);
    this.sfxVol.gain.setTargetAtTime(this.vol.sfx, t, 0.03);
  }
  // --- beat pulse for visuals ---
  noteKick(when) { this.kicks.push(when); if (this.kicks.length > 8) this.kicks.shift(); }
  updatePulse() {
    if (!this.ready) return 0;
    const now = this.now;
    let last = -1;
    for (const k of this.kicks) if (k <= now) last = Math.max(last, k);
    this.pulse = last < 0 ? 0 : Math.exp(-(now - last) * 7);
    return this.pulse;
  }

  // --- primitives ---
  osc(type, f, t, dur, peak, { a = 0.005, dest = this.sfxVol, f1 = null, curve = 'exp', detune = 0, verb = 0 } = {}) {
    const ctx = this.ctx, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); o.detune.value = detune;
    if (f1 != null) { if (curve === 'exp') o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur); else o.frequency.linearRampToValueAtTime(f1, t + dur); }
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest);
    if (verb) { const s = ctx.createGain(); s.gain.value = verb; g.connect(s); s.connect(dest === this.sfxVol || dest === this.dist ? this.sVerbSend : this.mVerbSend); }
    o.start(t); o.stop(t + dur + 0.05);
    return { o, g };
  }
  noise(t, dur, peak, { type = 'bandpass', f = 1000, f1 = null, q = 1, a = 0.004, dest = this.sfxVol, verb = 0, pan = 0 } = {}) {
    const ctx = this.ctx, src = ctx.createBufferSource(), flt = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = this.noiseBuf;
    flt.type = type; flt.frequency.setValueAtTime(f, t); flt.Q.value = q;
    if (f1 != null) flt.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(flt); flt.connect(g);
    let node = g;
    if (pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); node = p; }
    node.connect(dest);
    if (verb) { const s = ctx.createGain(); s.gain.value = verb; node.connect(s); s.connect(dest === this.sfxVol || dest === this.dist ? this.sVerbSend : this.mVerbSend); }
    src.start(t, Math.random() * 1.5); src.stop(t + dur + 0.05);
    return { src, flt, g };
  }

  // --- game SFX ---
  play(name, p = {}) {
    if (!this.ready || this.ctx.state !== 'running' && !this.offline) return;
    const t = this.now + 0.004;
    const fn = this['sfx_' + name];
    if (fn) fn.call(this, t, p);
  }
  sfx_jump(t) {
    this.osc('sine', 260, t, 0.16, 0.32, { f1: 720 });
    this.osc('triangle', 520, t, 0.1, 0.12, { f1: 1300 });
    this.noise(t, 0.08, 0.12, { type: 'highpass', f: 3000 });
  }
  sfx_pad(t) {
    this.osc('triangle', 180, t, 0.45, 0.35, { f1: 980 });
    this.osc('sine', 360, t + 0.02, 0.4, 0.15, { f1: 1960, verb: 0.3 });
    this.noise(t, 0.3, 0.12, { type: 'bandpass', f: 800, f1: 5000, q: 2 });
  }
  sfx_land(t, { impact = 6 } = {}) {
    const k = Math.min(1, impact / 16);
    this.osc('sine', 140, t, 0.18, 0.25 + k * 0.45, { f1: 42 });
    this.noise(t, 0.12 + k * 0.1, 0.12 + k * 0.3, { type: 'lowpass', f: 900 + k * 1500, q: 0.7 });
  }
  sfx_boost(t) {
    this.osc('sawtooth', 120, t, 0.5, 0.12, { f1: 520 });
    this.noise(t, 0.55, 0.28, { type: 'bandpass', f: 400, f1: 4000, q: 1.5 });
    this.osc('square', 880, t + 0.03, 0.12, 0.05, { f1: 1760 });
  }
  sfx_bump(t, { v = 10 } = {}) {
    const k = Math.min(1, v / 20);
    this.osc('sine', 90, t, 0.22, 0.35 + k * 0.35, { f1: 40 });
    this.noise(t, 0.15, 0.25 + k * 0.2, { type: 'lowpass', f: 1400, q: 1 });
    this.osc('square', 60, t, 0.08, 0.1, { f1: 35, dest: this.dist });
  }
  sfx_crash(t, { big = 1 } = {}) {
    // blast
    const n = this.noise(t, 1.3, 0.9 * big, { type: 'lowpass', f: 7000, f1: 160, q: 0.9, dest: this.dist, verb: 0.6 });
    this.noise(t, 0.35, 0.6 * big, { type: 'bandpass', f: 1800, f1: 400, q: 0.8 });
    // sub drop
    this.osc('sine', 120, t, 0.9, 0.9 * big, { f1: 26 });
    this.osc('triangle', 70, t, 0.4, 0.35 * big, { f1: 30, dest: this.dist });
    // metallic ring
    this.osc('square', 1240, t + 0.01, 0.6, 0.05, { f1: 1180, verb: 0.8 });
    this.osc('square', 1673, t + 0.01, 0.5, 0.035, { f1: 1600, verb: 0.8 });
    // debris tinkles
    for (let i = 0; i < 7; i++) this.noise(t + 0.08 + Math.random() * 0.6, 0.06, 0.08 + Math.random() * 0.08, { type: 'bandpass', f: 2500 + Math.random() * 4000, q: 6, pan: Math.random() * 1.6 - 0.8 });
    return n;
  }
  sfx_smash(t) {
    this.noise(t, 0.5, 0.6, { type: 'lowpass', f: 5000, f1: 300, dest: this.dist, verb: 0.3 });
    this.osc('sine', 160, t, 0.35, 0.6, { f1: 40 });
    for (let i = 0; i < 4; i++) this.noise(t + 0.05 + Math.random() * 0.25, 0.05, 0.1, { type: 'bandpass', f: 3000 + Math.random() * 3000, q: 5 });
  }
  sfx_shield(t) {
    this.noise(t, 0.6, 0.35, { type: 'highpass', f: 2000, f1: 8000, q: 0.7, verb: 0.5 });
    this.osc('sine', 1600, t, 0.5, 0.2, { f1: 300, verb: 0.5 });
    this.osc('triangle', 2400, t, 0.3, 0.1, { f1: 600 });
  }
  sfx_near(t, { side = 0, combo = 1 } = {}) {
    this.noise(t, 0.35, 0.32, { type: 'bandpass', f: 600, f1: 3800, q: 2.5, pan: side * 0.8, a: 0.05 });
    this.osc('sine', mtof(84 + Math.min(12, combo)), t + 0.04, 0.12, 0.08);
  }
  sfx_shard(t, { combo = 0 } = {}) {
    const m = 81 + (combo % 12);
    this.osc('sine', mtof(m), t, 0.22, 0.16, { verb: 0.3 });
    this.osc('sine', mtof(m + 7), t + 0.045, 0.25, 0.12, { verb: 0.3 });
    this.osc('triangle', mtof(m + 12), t + 0.09, 0.2, 0.05);
  }
  sfx_power(t, { type } = {}) {
    const base = { shield: 72, magnet: 74, overdrive: 67, slowmo: 64, time: 76 }[type] || 72;
    [0, 4, 7, 12, 16].forEach((iv, i) => this.osc('sawtooth', mtof(base + iv), t + i * 0.035, 0.35, 0.06, { verb: 0.4 }));
    this.noise(t, 0.5, 0.15, { type: 'highpass', f: 4000, f1: 9000, q: 0.5, verb: 0.4 });
  }
  sfx_overdrive(t) {
    this.osc('sawtooth', 55, t, 1.2, 0.3, { f1: 220, dest: this.dist });
    this.noise(t, 1.0, 0.3, { type: 'bandpass', f: 200, f1: 3000, q: 1.2 });
  }
  sfx_slowmo(t) {
    this.osc('sine', 600, t, 1.0, 0.3, { f1: 90, verb: 0.6 });
    this.noise(t, 0.9, 0.2, { type: 'lowpass', f: 3000, f1: 200, q: 1 });
  }
  sfx_fall(t) {
    this.osc('sine', 900, t, 1.6, 0.22, { f1: 90, curve: 'exp', verb: 0.5 });
    this.noise(t, 1.6, 0.25, { type: 'bandpass', f: 1200, f1: 200, q: 1.2 });
  }
  sfx_gate(t, { big = 1 } = {}) {
    this.noise(t, 1.8, 0.45 * big, { type: 'highpass', f: 6000, f1: 2500, q: 0.4, verb: 0.9 });
    this.osc('sine', 80, t, 0.8, 0.6 * big, { f1: 30 });
    this.noise(t, 0.6, 0.4, { type: 'bandpass', f: 300, f1: 3000, q: 1 });
    [0, 7, 12, 19].forEach((iv, i) => this.osc('triangle', mtof(69 + iv), t + 0.02 + i * 0.05, 0.9, 0.05, { verb: 0.8 }));
  }
  sfx_checkpoint(t) {
    this.osc('sine', mtof(81), t, 0.25, 0.2, { verb: 0.4 });
    this.osc('sine', mtof(88), t + 0.1, 0.4, 0.2, { verb: 0.4 });
  }
  sfx_riser(t, { dur = 2 } = {}) {
    const n = this.noise(t, dur + 0.1, 0.0001, { type: 'bandpass', f: 300, f1: 7000, q: 2.2 });
    n.g.gain.cancelScheduledValues(t); n.g.gain.setValueAtTime(0.0001, t); n.g.gain.exponentialRampToValueAtTime(0.28, t + dur); n.g.gain.linearRampToValueAtTime(0, t + dur + 0.08);
    const o = this.osc('sawtooth', 110, t, dur + 0.1, 0.0001, { f1: 880, dest: this.sfxVol });
    o.g.gain.cancelScheduledValues(t); o.g.gain.setValueAtTime(0.0001, t); o.g.gain.exponentialRampToValueAtTime(0.06, t + dur); o.g.gain.linearRampToValueAtTime(0, t + dur + 0.08);
  }
  sfx_count(t, { n = 3 } = {}) {
    if (n > 0) { this.osc('square', mtof(69), t, 0.18, 0.12); this.osc('sine', mtof(81), t, 0.2, 0.12); }
    else { this.osc('square', mtof(81), t, 0.5, 0.14, { verb: 0.4 }); this.osc('sine', mtof(93), t, 0.6, 0.12, { verb: 0.4 }); this.noise(t, 0.4, 0.2, { type: 'highpass', f: 5000 }); }
  }
  sfx_thunder(t, { vol = 1 } = {}) {
    this.noise(t, 2.8, 0.55 * vol, { type: 'lowpass', f: 400, f1: 60, q: 0.7, a: 0.08, verb: 0.6 });
    this.noise(t, 0.4, 0.3 * vol, { type: 'lowpass', f: 1800, f1: 200, q: 0.5 });
    this.osc('sine', 48, t, 2, 0.35 * vol, { f1: 30, a: 0.05 });
  }
  sfx_combo(t, { level = 1 } = {}) {
    const m = 72 + Math.min(level, 10) * 2;
    this.osc('square', mtof(m), t, 0.12, 0.07); this.osc('square', mtof(m + 12), t + 0.06, 0.16, 0.06, { verb: 0.3 });
  }
  sfx_finish(t) {
    [0, 4, 7, 11, 14, 19].forEach((iv, i) => this.osc('sawtooth', mtof(64 + iv), t + i * 0.07, 1.2, 0.05, { verb: 0.7 }));
    this.noise(t, 1.5, 0.3, { type: 'highpass', f: 5000, f1: 3000, verb: 0.8 });
  }
  sfx_ui_hover(t) {
    if (t - this.lastHover < 0.04) return; this.lastHover = t;
    this.osc('sine', 2100, t, 0.035, 0.05);
  }
  sfx_ui_select(t) { this.osc('square', 880, t, 0.06, 0.06); this.osc('square', 1320, t + 0.05, 0.09, 0.06); this.noise(t, 0.05, 0.05, { type: 'highpass', f: 6000 }); }
  sfx_ui_back(t) { this.osc('square', 660, t, 0.06, 0.05); this.osc('square', 440, t + 0.05, 0.09, 0.05); }
  sfx_ui_toggle(t) { this.osc('triangle', 1500, t, 0.05, 0.07); }
  sfx_unlock(t) { [0, 7, 12, 16, 19, 24].forEach((iv, i) => this.osc('triangle', mtof(72 + iv), t + i * 0.06, 0.6, 0.07, { verb: 0.7 })); }

  // continuous beds, called every frame with the focused racer's state
  beds_update(o) {
    if (!this.ready) return;
    const t = this.now, b = this.beds;
    const v = o ? o.v : 0;
    const roll = o && o.grounded && o.alive ? Math.min(1, v / 60) : 0;
    b.roll.g.gain.setTargetAtTime(roll * 0.22, t, 0.05);
    b.roll.flt.frequency.setTargetAtTime(160 + v * 9, t, 0.05);
    const wind = o && o.alive ? Math.min(1, (v / 80) ** 2) : 0;
    b.wind.g.gain.setTargetAtTime(wind * 0.18 + (o && !o.grounded && o.alive ? 0.05 : 0), t, 0.1);
    b.wind.flt.frequency.setTargetAtTime(500 + v * 18, t, 0.1);
    b.air.g.gain.setTargetAtTime(o && !o.grounded && o.alive ? 0.06 : 0, t, 0.08);
    this.humG.gain.setTargetAtTime(o && o.alive && (o.overdrive || o.boost) ? 0.06 : 0, t, 0.05);
    this.hum.frequency.setTargetAtTime(40 + v * 0.8, t, 0.1);
  }
  silenceBeds() { if (this.ready) this.beds_update(null); }
}
