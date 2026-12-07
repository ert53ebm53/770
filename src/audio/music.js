// Procedural music: a lookahead step sequencer driving three songs.
//  menu  - 96 BPM lush synthwave (free running)
//  game  - 140 BPM "OVERDRIVE": composed darksynth/trance track locked to race time (laser gates pulse
//          on the beat): count-in build, drop at GO, supersaw hook, rolling bass, pluck arps, breakdowns,
//          and a new key with a fresh drop at every zone gate; layers grow with intensity
//  zen   - 70 BPM ambient (half-time of the hazard clock)
import { RNG, hashString } from '../core/rng.js';

const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
const PROGS = [
  [[0, 'm'], [8, 'M'], [3, 'M'], [10, 'M']],
  [[0, 'm'], [5, 'm'], [8, 'M'], [7, 'M']],
  [[0, 'm'], [10, 'M'], [8, 'M'], [10, 'M']],
  [[0, 'm'], [3, 'M'], [10, 'M'], [5, 'm']],
  [[0, 'm'], [8, 'M'], [5, 'm'], [7, 'M']],
  [[0, 'm'], [7, 'm'], [8, 'M'], [3, 'M']],
];
const _ = null;
const ARPS = [
  [0, 1, 2, 3, 2, 1, 0, 1, 0, 1, 2, 3, 2, 3, 2, 1],
  [0, 2, 1, 3, 0, 2, 1, 3, 0, 2, 1, 3, 2, 3, 1, 2],
  [0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 3, 2, 1, 0],
  [3, 2, 1, 0, 3, 2, 1, 0, 3, 2, 1, 0, 1, 2, 3, 2],
  [0, 3, 1, 3, 2, 3, 1, 3, 0, 3, 1, 3, 2, 3, 4, 3],
];
const KEYS = [0, 3, -2, 5, 1, -4, 7, 2, -1, 4, -3];
const PENTA = [0, 3, 5, 7, 10, 12, 15, 17, 19, 22];
const tones = (q) => (q === 'm' ? [0, 3, 7, 12, 15] : [0, 4, 7, 12, 16]);
const mod = (a, n) => ((a % n) + n) % n;

class Inst {
  constructor(e) { this.e = e; this.ctx = e.ctx; }
  env(g, w, a, peak, dur, rel = 0.05) {
    g.gain.setValueAtTime(0, w); g.gain.linearRampToValueAtTime(peak, w + a);
    g.gain.setValueAtTime(peak, w + Math.max(a, dur - rel)); g.gain.exponentialRampToValueAtTime(0.0001, w + dur + rel);
  }
  kick(w, v = 1) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(155, w); o.frequency.exponentialRampToValueAtTime(46, w + 0.11);
    g.gain.setValueAtTime(0, w); g.gain.linearRampToValueAtTime(0.95 * v, w + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, w + 0.36);
    o.connect(g); g.connect(this.e.drums); o.start(w); o.stop(w + 0.4);
    this.e.noise(w, 0.012, 0.25 * v, { type: 'highpass', f: 2500, dest: this.e.drums });
    this.e.noteKick(w);
  }
  pump(w, beat, depth = 0.62) {
    const p = this.e.pump.gain;
    p.cancelScheduledValues(w); p.setValueAtTime(1 - depth, w); p.linearRampToValueAtTime(1, w + beat * 0.55);
  }
  snare(w, v = 1) {
    this.e.noise(w, 0.17, 0.42 * v, { type: 'bandpass', f: 1900, q: 0.8, dest: this.e.drums, verb: 0.18 });
    this.e.osc('triangle', 200, w, 0.09, 0.3 * v, { f1: 150, dest: this.e.drums });
  }
  clap(w, v = 1) {
    for (let i = 0; i < 3; i++) this.e.noise(w + i * 0.011, 0.025, 0.32 * v, { type: 'bandpass', f: 1400, q: 1.6, dest: this.e.drums });
    this.e.noise(w + 0.033, 0.2, 0.3 * v, { type: 'bandpass', f: 1300, q: 1.2, dest: this.e.drums, verb: 0.35 });
  }
  hat(w, v = 1, open = false) { this.e.noise(w, open ? 0.24 : 0.045, (open ? 0.15 : 0.12) * v, { type: 'highpass', f: open ? 6500 : 8000, q: 0.8, dest: this.e.drums }); }
  crash(w, v = 1) { this.e.noise(w, 1.8, 0.24 * v, { type: 'highpass', f: 4200, f1: 3000, q: 0.5, dest: this.e.drums, verb: 0.6 }); }
  perc(w, v = 1, f = 700) { this.e.osc('sine', f, w, 0.12, 0.25 * v, { f1: f * 0.55, dest: this.e.drums }); }
  shaker(w, v = 1) { this.e.noise(w, 0.06, 0.06 * v, { type: 'bandpass', f: 6000, q: 1.5, dest: this.e.drums }); }
  bass(w, m, dur, v = 1, bright = 1) {
    const c = this.ctx, f = mtof(m), flt = c.createBiquadFilter(), g = c.createGain();
    flt.type = 'lowpass'; flt.Q.value = 6;
    flt.frequency.setValueAtTime(260 + 1100 * v * bright, w); flt.frequency.exponentialRampToValueAtTime(140, w + Math.max(0.05, dur));
    for (const d of [-8, 8]) { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = d; o.connect(flt); o.start(w); o.stop(w + dur + 0.08); }
    const sub = c.createOscillator(); sub.type = 'sine'; sub.frequency.value = f / 2; const sg = c.createGain(); sg.gain.value = 0.7; sub.connect(sg); sg.connect(g); sub.start(w); sub.stop(w + dur + 0.08);
    flt.connect(g); this.env(g, w, 0.004, 0.26 * v, dur, 0.04);
    g.connect(this.e.pump);
  }
  pad(w, ms, dur, v = 1, cutoff = 1300) {
    const c = this.ctx, flt = c.createBiquadFilter(), g = c.createGain();
    flt.type = 'lowpass'; flt.Q.value = 1.5;
    flt.frequency.setValueAtTime(cutoff * 0.5, w); flt.frequency.linearRampToValueAtTime(cutoff, w + dur * 0.5); flt.frequency.linearRampToValueAtTime(cutoff * 0.6, w + dur);
    for (const m of ms) for (const d of [-11, 11]) { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m); o.detune.value = d; o.connect(flt); o.start(w); o.stop(w + dur + 0.9); }
    flt.connect(g);
    g.gain.setValueAtTime(0, w); g.gain.linearRampToValueAtTime(0.055 * v, w + Math.min(0.5, dur * 0.3));
    g.gain.setValueAtTime(0.055 * v, w + dur); g.gain.exponentialRampToValueAtTime(0.0001, w + dur + 0.8);
    g.connect(this.e.pump);
    const s = c.createGain(); s.gain.value = 0.45; g.connect(s); s.connect(this.e.mVerbSend);
  }
  arp(w, m, dur, v = 1) {
    const c = this.ctx, g = c.createGain(), flt = c.createBiquadFilter();
    flt.type = 'lowpass'; flt.frequency.value = 2600; flt.Q.value = 2;
    const o1 = c.createOscillator(); o1.type = 'square'; o1.frequency.value = mtof(m);
    const o2 = c.createOscillator(); o2.type = 'triangle'; o2.frequency.value = mtof(m + 12);
    o1.connect(flt); o2.connect(flt); flt.connect(g);
    this.env(g, w, 0.003, 0.07 * v, dur * 0.8, 0.05);
    o1.start(w); o2.start(w); o1.stop(w + dur + 0.1); o2.stop(w + dur + 0.1);
    g.connect(this.e.pump);
    const d = c.createGain(); d.gain.value = 0.5; g.connect(d); d.connect(this.e.delaySend);
  }
  lead(w, m, dur, v = 1) {
    const c = this.ctx, g = c.createGain(), flt = c.createBiquadFilter();
    flt.type = 'lowpass'; flt.frequency.setValueAtTime(1800, w); flt.frequency.linearRampToValueAtTime(3600, w + 0.08); flt.Q.value = 3;
    const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 5.6; lg.gain.setValueAtTime(0, w); lg.gain.linearRampToValueAtTime(9, w + 0.25);
    lfo.connect(lg);
    for (const d of [-7, 7]) { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m); o.detune.value = d; lg.connect(o.detune); o.connect(flt); o.start(w); o.stop(w + dur + 0.2); }
    lfo.start(w); lfo.stop(w + dur + 0.2);
    flt.connect(g); this.env(g, w, 0.01, 0.075 * v, dur, 0.12);
    g.connect(this.e.musicBus);
    const d = c.createGain(); d.gain.value = 0.55; g.connect(d); d.connect(this.e.delaySend);
    const r = c.createGain(); r.gain.value = 0.35; g.connect(r); r.connect(this.e.mVerbSend);
  }
  bell(w, m, dur, v = 1) {
    const c = this.ctx, car = c.createOscillator(), modl = c.createOscillator(), mg = c.createGain(), g = c.createGain();
    car.frequency.value = mtof(m); modl.frequency.value = mtof(m) * 3.5;
    mg.gain.setValueAtTime(mtof(m) * 2.2, w); mg.gain.exponentialRampToValueAtTime(1, w + dur);
    modl.connect(mg); mg.connect(car.frequency); car.connect(g);
    g.gain.setValueAtTime(0, w); g.gain.linearRampToValueAtTime(0.09 * v, w + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, w + dur);
    car.start(w); modl.start(w); car.stop(w + dur + 0.05); modl.stop(w + dur + 0.05);
    g.connect(this.e.musicBus);
    const d = c.createGain(); d.gain.value = 0.4; g.connect(d); d.connect(this.e.delaySend);
    const r = c.createGain(); r.gain.value = 0.6; g.connect(r); r.connect(this.e.mVerbSend);
  }
  sub(w, m, dur, v = 1) { const c = this.ctx, o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = mtof(m); o.connect(g); this.env(g, w, 0.03, 0.22 * v, dur, 0.2); g.connect(this.e.pump); o.start(w); o.stop(w + dur + 0.3); }
  // wide detuned supersaw (six voices spread across the stereo field) with a square sub-octave for body
  saw(w, m, dur, v = 1, bright = 1) {
    const c = this.ctx, f = mtof(m), g = c.createGain(), flt = c.createBiquadFilter();
    flt.type = 'lowpass'; flt.Q.value = 0.9;
    const top = Math.min(9000, 2200 + 2400 * bright + f * 2);
    flt.frequency.setValueAtTime(top * 0.35, w);
    flt.frequency.exponentialRampToValueAtTime(top, w + 0.025);
    flt.frequency.exponentialRampToValueAtTime(top * 0.55, w + Math.max(0.08, dur));
    const end = w + dur + 0.3;
    let vib = null;
    if (dur > 0.3) {
      const lfo = c.createOscillator(); lfo.frequency.value = 5.2; vib = c.createGain();
      vib.gain.setValueAtTime(0, w + 0.18); vib.gain.linearRampToValueAtTime(14, w + 0.45);
      lfo.connect(vib); lfo.start(w); lfo.stop(end);
    }
    const det = [-21, -12, -5, 5, 12, 21], pan = [-0.75, -0.45, -0.15, 0.15, 0.45, 0.75];
    for (let n = 0; n < det.length; n++) {
      const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = det[n];
      if (vib) vib.connect(o.detune);
      if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan[n]; o.connect(p); p.connect(flt); } else o.connect(flt);
      o.start(w); o.stop(end);
    }
    const sq = c.createOscillator(), sg = c.createGain(); sq.type = 'square'; sq.frequency.value = f / 2; sg.gain.value = 0.35;
    sq.connect(sg); sg.connect(flt); sq.start(w); sq.stop(end);
    flt.connect(g); this.env(g, w, 0.006, 0.034 * v, dur, 0.16);
    g.connect(this.e.musicBus);
    const d = c.createGain(); d.gain.value = 0.3; g.connect(d); d.connect(this.e.delaySend);
    const r = c.createGain(); r.gain.value = 0.4; g.connect(r); r.connect(this.e.mVerbSend);
  }
  // short plucked arp note (filter snaps shut), fed to the dotted-eighth delay
  pluck(w, m, dur, v = 1, pan = 0) {
    const c = this.ctx, f = mtof(m), g = c.createGain(), flt = c.createBiquadFilter();
    flt.type = 'lowpass'; flt.Q.value = 5;
    flt.frequency.setValueAtTime(Math.min(12000, f * 7), w); flt.frequency.exponentialRampToValueAtTime(Math.max(300, f * 1.1), w + 0.14);
    const o1 = c.createOscillator(), o2 = c.createOscillator();
    o1.type = 'sawtooth'; o1.frequency.value = f; o1.detune.value = -6;
    o2.type = 'square'; o2.frequency.value = f; o2.detune.value = 6;
    o1.connect(flt); o2.connect(flt);
    let node = flt;
    if (pan && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; flt.connect(p); node = p; }
    node.connect(g);
    const len = Math.max(0.09, dur * 1.6);
    g.gain.setValueAtTime(0, w); g.gain.linearRampToValueAtTime(0.055 * v, w + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, w + len);
    o1.start(w); o2.start(w); o1.stop(w + len + 0.05); o2.stop(w + len + 0.05);
    g.connect(this.e.pump);
    const d = c.createGain(); d.gain.value = 0.42; g.connect(d); d.connect(this.e.delaySend);
  }
  // noise + saw sweep that rises into a drop
  riser(w, dur, v = 1) {
    const c = this.ctx, src = c.createBufferSource(), flt = c.createBiquadFilter(), g = c.createGain();
    src.buffer = this.e.noiseBuf; src.loop = true;
    flt.type = 'bandpass'; flt.Q.value = 2.5;
    flt.frequency.setValueAtTime(350, w); flt.frequency.exponentialRampToValueAtTime(7500, w + dur);
    g.gain.setValueAtTime(0.0001, w); g.gain.exponentialRampToValueAtTime(0.2 * v, w + dur); g.gain.linearRampToValueAtTime(0, w + dur + 0.04);
    src.connect(flt); flt.connect(g); g.connect(this.e.musicBus);
    const r = c.createGain(); r.gain.value = 0.5; g.connect(r); r.connect(this.e.mVerbSend);
    src.start(w); src.stop(w + dur + 0.1);
    const o = c.createOscillator(), of = c.createBiquadFilter(), og = c.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(110, w); o.frequency.exponentialRampToValueAtTime(880, w + dur);
    of.type = 'lowpass'; of.frequency.setValueAtTime(400, w); of.frequency.exponentialRampToValueAtTime(5000, w + dur);
    og.gain.setValueAtTime(0.0001, w); og.gain.exponentialRampToValueAtTime(0.03 * v, w + dur); og.gain.linearRampToValueAtTime(0, w + dur + 0.03);
    o.connect(of); of.connect(og); og.connect(this.e.musicBus); o.start(w); o.stop(w + dur + 0.05);
  }
  // sub boom + filtered noise tail that marks a drop
  impact(w, v = 1) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(110, w); o.frequency.exponentialRampToValueAtTime(32, w + 0.7);
    g.gain.setValueAtTime(0, w); g.gain.linearRampToValueAtTime(0.7 * v, w + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, w + 1.3);
    o.connect(g); g.connect(this.e.drums); o.start(w); o.stop(w + 1.35);
    this.e.noise(w, 0.9, 0.3 * v, { type: 'lowpass', f: 2400, f1: 180, q: 0.7, dest: this.e.drums, verb: 0.7 });
  }
}

// ---------------- songs ----------------
// "OVERDRIVE" - the in-game track. 140 BPM, natural minor, everything written in scale degrees so the
// hook rides diatonically over every chord. Arrangement (24-bar cycle, restarted with a drop at GO and
// at every zone gate):  A (8 bars, hook)  ->  B (8 bars, counter-melody)  ->  BREAK (4 bars, no kick,
// build-up)  ->  A2 (4 bars, hook + harmony). Layers grow with intensity (1 = zone 01, 3 = zone 04+).
const SCALE = [0, 2, 3, 5, 7, 8, 10];
const sc = d => SCALE[mod(d, 7)] + 12 * Math.floor(d / 7);
const fold = (m, lo, hi) => { while (m < lo) m += 12; while (m > hi) m -= 12; return m; };
// chord roots as scale degrees, two bars each
const G_PROGS = [[0, 5, 2, 6], [0, 6, 5, 6], [0, 3, 5, 6], [5, 6, 0, 0], [0, 5, 3, 6], [5, 3, 0, 6]];
// melodies: [step in bar, scale degree relative to the chord root, length in 16ths]
const HOOK_CALL = [[0, 4, 3], [3, 4, 3], [6, 5, 2], [8, 4, 2], [10, 2, 2], [12, 4, 2], [14, 7, 2]];
const HOOK_ANSWER = [[0, 7, 3], [3, 6, 3], [6, 4, 4], [10, 2, 2], [12, 4, 4]];
const HOOK_TURN = [[0, 7, 2], [2, 6, 2], [4, 4, 2], [6, 2, 2], [8, 1, 2], [10, 2, 2], [12, 4, 4]];
const COUNTER_1 = [[0, 9, 6], [6, 7, 2], [8, 6, 4], [12, 4, 4]];
const COUNTER_2 = [[0, 4, 3], [3, 5, 3], [6, 6, 2], [8, 7, 8]];
const G_ARPS = [
  [0, 2, 4, 7, 4, 2, 0, 2, 0, 2, 4, 7, 9, 7, 4, 2],
  [7, 4, 2, 4, 7, 4, 2, 4, 9, 7, 4, 2, 7, 4, 2, 0],
  [0, 4, 7, 4, 2, 4, 7, 9, 0, 4, 7, 4, 2, 4, 9, 7],
];
// rolling bass: semitones over the chord root, silent under the kick
const G_BASS = [
  [_, 0, 0, 12, _, 0, 0, 0, _, 0, 0, 12, _, 0, 7, 12],
  [_, 0, 12, 0, _, 0, 12, 0, _, 0, 12, 0, _, 12, 0, 12],
  [_, _, 0, 0, _, 0, 0, 12, _, _, 0, 0, _, 0, 12, 7],
];

class GameSong {
  constructor(e, { seed = 1, zone = 0 } = {}) {
    this.i = new Inst(e); this.bpm = 140; this.seed = seed;
    this.intensity = 1; this.k0 = 0; this.pending = null; this.lastK = -1e9;
    this.fillFrom = 1e9; this.fillUntil = -1e9;
    this.cfg = this.makeCfg(zone);
  }
  makeCfg(z) {
    const r = new RNG(hashString(`music:${this.seed}:${z}`));
    return {
      key: z < KEYS.length ? KEYS[z] : r.int(-5, 6),
      prog: G_PROGS[z === 0 ? 0 : r.int(0, G_PROGS.length - 1)],
      arp: G_ARPS[z === 0 ? 0 : r.int(0, G_ARPS.length - 1)],
      bass: G_BASS[z === 0 ? 0 : r.int(0, G_BASS.length - 1)],
      perc: r.int(0, 2),
    };
  }
  setZone(z, instant) {
    const cfg = this.makeCfg(z);
    if (instant) this.cfg = cfg; else this.pending = cfg;   // drops on the next beat
  }
  fill() { this.fillFrom = this.lastK + 1; this.fillUntil = this.lastK + 40; }
  chord(cd, lo, hi) { return [0, 2, 4].map(d => fold(45 + this.cfg.key + sc(cd + d), lo, hi)).sort((a, b) => a - b); }
  countIn(k, w, rate) {
    // six beats: riser + swelling tonic, soft kicks, then a snare roll into the drop at GO
    const I = this.i, beat = 1 / rate, cd = this.cfg.prog[0], kr = 45 + this.cfg.key;
    if (k === -24) {
      I.riser(w, beat * 6, 0.85);
      I.pad(w, this.chord(cd, 55, 67), beat * 6, 0.9, 900);
      I.sub(w, fold(kr + sc(cd), 36, 47), beat * 6, 0.7);
    }
    if (k < -8 && mod(k, 4) === 0) { I.kick(w, 0.5 + (k + 24) * 0.015); I.pump(w, beat, 0.4); }
    if (k >= -8) I.snare(w, 0.2 + (k + 8) * 0.05);
    if (k >= -16 && mod(k, 2) === 0) I.hat(w, 0.35 + (k + 16) * 0.02);
  }
  step(k, w, rate) {
    this.lastK = k;
    if (k < 0) { this.countIn(k, w, rate); return; }
    const I = this.i, sd = 0.25 / rate, beat = 1 / rate;
    if (this.pending && mod(k - this.k0, 4) === 0) { this.cfg = this.pending; this.pending = null; this.k0 = k; this.fillUntil = -1e9; }
    const j = k - this.k0, st = mod(j, 16), bar = Math.floor(j / 16);
    const c = this.cfg, it = this.intensity;
    const cyc = mod(bar, 24), sec = cyc < 8 ? 'A' : cyc < 16 ? 'B' : cyc < 20 ? 'BRK' : 'A2';
    const brk = sec === 'BRK';
    const ph = mod(bar, 8), cd = c.prog[Math.floor(ph / 2)], kr = 45 + c.key;
    const filling = k >= this.fillFrom && k < this.fillUntil;
    // ---- drops
    if (j === 0) { I.crash(w, 1); I.impact(w, 1); }
    else if (st === 0 && (cyc === 0 || cyc === 8)) I.crash(w, 0.65);
    else if (st === 0 && cyc === 20) { I.crash(w, 1); I.impact(w, 0.8); }
    // ---- drums
    if (!brk && st % 4 === 0) { I.kick(w, 1); I.pump(w, beat); }
    if (!brk && (st === 4 || st === 12)) { I.clap(w, 0.8); I.snare(w, 0.4); }
    if (!brk) {
      if (st % 4 === 2) I.hat(w, it >= 2 ? 0.7 : 0.62, it >= 2);
      else if (st % 2 === 1) I.hat(w, 0.32 + (it >= 3 ? 0.1 : 0));
      if (it >= 2 && [3, 7, 11, 14].includes(st)) I.perc(w, 0.42, c.perc === 0 ? 620 : c.perc === 1 ? 880 : 440);
      if (it >= 3) I.shaker(w, st % 2 ? 0.8 : 0.5);
    } else {
      if (st % 2 === 0) I.shaker(w, 0.9);
      if (cyc === 18 && st === 0) I.riser(w, beat * 8, 1);
      if (cyc === 19) {
        if (st % 4 === 0) { I.kick(w, 0.75); I.pump(w, beat, 0.4); }
        if (st >= 8 || st % 2 === 0) I.snare(w, 0.25 + st * 0.045);
      }
    }
    if (filling) I.snare(w, Math.min(0.95, 0.3 + (k - this.fillFrom) * 0.04));
    else if (!brk && (cyc === 7 || cyc === 23) && st >= 8 && st % 2 === 0) I.snare(w, 0.3 + (st - 8) * 0.07);
    // ---- bass
    const bRoot = fold(kr + sc(cd), 36, 47);
    if (!brk) {
      const bn = c.bass[st];
      if (bn != null) I.bass(w, bRoot + bn, sd * 0.9, 0.8 + (st % 4 === 2 ? 0.15 : 0), it >= 3 ? 1.3 : 1);
    } else if (st === 0) I.sub(w, bRoot, beat * 4, 0.95);
    // ---- pad (two bars per chord)
    if (st === 0 && ph % 2 === 0) I.pad(w, this.chord(cd, 55, 67), beat * 8, brk ? 1.35 : it >= 2 ? 0.95 : 0.8, brk ? 1600 : it >= 3 ? 1900 : 1400);
    // ---- pluck arp
    const aRoot = fold(kr + sc(cd), 67, 78);
    I.pluck(w, aRoot + sc(cd + c.arp[st]) - sc(cd), sd, brk ? 0.85 : 0.62, st % 2 ? 0.35 : -0.35);
    // ---- lead
    const lRoot = fold(kr + sc(cd), 64, 75);
    const L = rel => lRoot + sc(cd + rel) - sc(cd);
    const hook = ph === 7 ? HOOK_TURN : ph % 2 === 0 ? HOOK_CALL : HOOK_ANSWER;
    let mel = null;
    if (sec === 'A' || sec === 'A2') mel = hook;
    else if (sec === 'B') mel = it >= 2 ? (ph % 2 === 0 ? COUNTER_1 : COUNTER_2) : hook;
    else if (ph % 2 === 0) mel = HOOK_CALL;
    if (mel) {
      for (const [s0, rel, len] of mel) {
        if (s0 !== st) continue;
        const dur = len * sd * 0.92;
        if (brk) { I.bell(w, L(rel), Math.min(1.4, dur * 2.2), 0.75); continue; }
        I.saw(w, L(rel), dur, 1, it >= 3 ? 1.25 : 1);
        if (it >= 3 || sec === 'A2') I.saw(w, L(rel + 2), dur, 0.45, 0.8);
      }
    }
  }
}

// chord-tone indices, so the bell line never clashes with the chord underneath
const MENU_MOTIF = [{ step: 0, t: 2, len: 3 }, { step: 3, t: 3, len: 3 }, { step: 6, t: 4, len: 2 }, { step: 8, t: 3, len: 4 }, { step: 12, t: 2, len: 4 },
  { step: 16, t: 1, len: 3 }, { step: 19, t: 2, len: 3 }, { step: 22, t: 0, len: 2 }, { step: 24, t: 1, len: 8 }];

class MenuSong {
  constructor(e) { this.i = new Inst(e); this.bpm = 96; this.r = new RNG(77); this.motif = MENU_MOTIF; }
  step(k, w, rate) {
    const I = this.i, st = mod(k, 16), bar = Math.floor(k / 16), sd = 0.25 / rate, beat = 1 / rate;
    const prog = PROGS[0], sec = mod(bar, 32);
    const ch = prog[Math.floor(mod(bar, 8) / 2)];
    const root = 45 + ch[0], tn = tones(ch[1]);
    const lvl = sec < 4 ? 0 : sec < 12 ? 1 : sec < 28 ? 2 : 1;
    if (st === 0 && bar % 2 === 0) I.pad(w, [root + 12 + tn[0], root + 12 + tn[1], root + 12 + tn[2], root + 24 + tn[1]], beat * 8, 1.1, lvl >= 2 ? 1500 : 1000);
    if (st === 0 && bar % 2 === 0) I.sub(w, root - 12, beat * 8, 0.9);
    if (lvl >= 1 && st % 2 === 0) I.arp(w, root + 24 + tn[ARPS[2][st] % 4], sd * 2, 0.55);
    if (lvl >= 1 && (st === 0 || st === 8 || (lvl >= 2 && st === 10))) { I.kick(w, 0.7); I.pump(w, beat, 0.45); }
    if (lvl >= 1 && st % 4 === 2) I.hat(w, 0.4);
    if (lvl >= 2 && (st === 4 || st === 12)) I.clap(w, 0.55);
    if (lvl >= 2 && st % 2 === 1) I.hat(w, 0.22);
    if (lvl >= 2 && sec >= 16) { const ms = mod(k, 32); for (const n of this.motif) if (n.step === ms) I.bell(w, root + 24 + tn[n.t], Math.min(1.5, n.len * sd * 2), 0.9); }
    if (lvl >= 1 && [0, 3, 6, 10, 12].includes(st)) I.bass(w, root - 12 + (st === 6 ? 12 : 0), sd * 1.5, 0.5, 0.6);
  }
}

class ZenSong {
  constructor(e, { seed = 3 } = {}) { this.i = new Inst(e); this.bpm = 70; this.r = new RNG(hashString('zen' + seed)); }
  step(k, w, rate) {
    if (k < 0) return;
    const I = this.i, st = mod(k, 16), bar = Math.floor(k / 16), beat = 1 / rate;
    const prog = PROGS[3];
    const ch = prog[Math.floor(mod(bar, 8) / 2)];
    const root = 45 + ch[0], tn = tones(ch[1]);
    if (st === 0 && bar % 2 === 0) I.pad(w, [root + 12 + tn[0], root + 12 + tn[2], root + 24 + tn[1]], beat * 8, 1.2, 900);
    if (st === 0) I.sub(w, root - 12, beat * 4, 0.7);
    if (st % 2 === 0 && this.r.chance(0.32)) I.bell(w, root + 24 + PENTA[this.r.int(0, 7)], 2.2, 0.7);
    if (st % 4 === 2) I.shaker(w, 0.8);
    if (st === 0 && bar % 4 === 0) I.kick(w, 0.35);
  }
}

const SONGS = { game: GameSong, menu: MenuSong, zen: ZenSong };

export class Music {
  constructor(e) {
    this.e = e; this.song = null; this.kind = null;
    this.anchor = { pos: 0, time: 0, rate: 0 }; this.next = null; this.free = false;
  }
  play(kind, opts = {}) {
    const e = this.e;
    if (!e.ready) { this.pendingKind = [kind, opts]; return; }
    const now = e.now;
    if (this.kind === kind && kind === 'menu' && this.song) return;
    e.musicBus.gain.cancelScheduledValues(now);
    e.musicBus.gain.setTargetAtTime(0, now, 0.06);
    e.musicBus.gain.setTargetAtTime(1, now + 0.3, 0.05);
    this.kind = kind;
    this.song = kind && SONGS[kind] ? new SONGS[kind](e, opts) : null;
    if (!this.song) return;
    e.delay.delayTime.setValueAtTime(0.75 * 60 / this.song.bpm, now);
    this.free = kind === 'menu' || opts.free;
    if (this.free) { this.anchor = { pos: 0, time: now + 0.32, rate: this.song.bpm / 60 }; this.next = 0; }
    else { this.anchor = { pos: 0, time: now, rate: 0 }; this.next = null; }
    this.clearFilter();
  }
  stop() { this.play(null); }
  // driven clock: pos in beats, rate in beats/sec (0 = paused)
  setClock(pos, rate) {
    if (!this.e.ready || !this.song || this.free) return;
    const now = this.e.now, a = this.anchor;
    const pred = a.pos + (now - a.time) * a.rate;
    if (Math.abs(rate - a.rate) > 1e-6 || Math.abs(pred - pos) > 0.08) {
      this.anchor = { pos, time: now, rate };
      if (this.next == null || Math.abs(pred - pos) > 0.5) this.next = Math.ceil(pos * 4 - 1e-6);
    }
  }
  tick() {
    const e = this.e;
    if (!e.ready || !this.song) return;
    const a = this.anchor;
    if (a.rate <= 0 || this.next == null) return;
    const now = e.now;
    const pos = a.pos + (now - a.time) * a.rate;
    const horizon = pos + 0.13 * a.rate;
    let guard = 0;
    while (this.next / 4 < horizon && guard++ < 64) {
      const sb = this.next / 4;
      if (sb >= pos - 0.02) {
        const when = Math.max(now, a.time + (sb - a.pos) / a.rate);
        try { this.song.step(this.next, when, a.rate); } catch (err) { /* keep the clock alive */ }
      }
      this.next++;
    }
  }
  setIntensity(v) { if (this.song && 'intensity' in this.song) this.song.intensity = v; }
  zone(z) { if (this.song && this.song.setZone) this.song.setZone(z, false); }
  fill() { if (this.song && this.song.fill) this.song.fill(); }
  duck(on, f = 320) {
    if (!this.e.ready) return;
    const now = this.e.now, lp = this.e.musicLP.frequency;
    lp.cancelScheduledValues(now); lp.setValueAtTime(lp.value, now);
    lp.exponentialRampToValueAtTime(on ? f : 20000, now + (on ? 0.6 : 0.4));
  }
  clearFilter() { if (this.e.ready) { const lp = this.e.musicLP.frequency; lp.cancelScheduledValues(this.e.now); lp.setValueAtTime(20000, this.e.now); } }
}
