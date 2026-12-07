// Seeded, section-by-section track generator. All gameplay geometry is in track space.
// Patterns guarantee a passable route given the expected speed at that distance.
import { RNG, hashString } from '../core/rng.js';
import { BASE_PITCH } from './path.js';
import { BEAT } from './hazards.js';
import { clamp, TAU } from '../core/mathx.js';
import { S0, ZONE_LEN, GRAVITY, PAD_V } from '../config.js';
import { zoneDef, zoneIndexAt } from '../world/zones.js';

// [name, unlock zone, weight, requirement]
const PATTERNS = [
  ['runway', 0, 0.3], ['scatter', 0, 1.4], ['slalom', 0, 1.0], ['gates', 0, 1.1], ['narrow', 0, 0.8], ['drop', 0, 0.5],
  ['holes', 0, 0.75], ['split', 0, 0.7], ['ramp', 1, 0.85], ['launch', 1, 0.5], ['hurdles', 1, 0.8, 'jump'],
  ['movers', 2, 1.1], ['tunnel', 2, 0.6], ['sweeper', 3, 1.0], ['lasers', 4, 0.9],
  ['crushers', 5, 0.8], ['pillars', 5, 0.8], ['zigzag', 6, 0.6], ['boostlane', 0, 0.7, 'pads'],
];

class SB {
  constructor(g, name, s0) {
    this.g = g; this.name = name; this.s0 = s0; this.len = 0; this.W = g.curW;
    this.tiles = []; this.hazards = []; this.pickups = []; this.bumpers = []; this.arches = [];
    this.keys = null; this.noTurn = false; this.tunnel = false; this.turnMul = 1; this.aims = [];
  }
  tile(a, b, xa0, xa1, xb0 = xa0, xb1 = xa1, o = {}) {
    this.tiles.push({
      s0: this.s0 + a, s1: this.s0 + b, xa0, xa1, xb0, xb1, h0: o.h0 || 0, h1: o.h1 || 0, curve: o.curve || 'lin',
      kind: o.kind || 'floor', cap0: !!o.cap0, cap1: !!o.cap1, id: this.g.idc++,
    });
  }
  floor(a, b, W = this.W, o) { this.tile(a, b, -W / 2, W / 2, -W / 2, W / 2, o); }
  hz(type, a, p) {
    const h = Object.assign({ id: this.g.idc++, type, s: this.s0 + a }, p);
    let ext = 0.5;
    if (type === 'sweeper') ext = h.L + h.th + 0.6;
    else if (type === 'laser') ext = 0.2;
    else ext = h.l;
    h.sMin = h.s - ext; h.sMax = h.s + ext;
    this.hazards.push(h);
    return h;
  }
  block(a, x, l, w, y1, y0 = 0) { return this.hz('block', a, { x, l, w, y0, y1 }); }
  pick(type, a, x, y = 0.9) {
    const m = this.g.mode;
    if (type === 'shard' && !m.pickups) return;
    if (type === 'time' && !m.timer) return;
    this.pickups.push({ type, s: this.s0 + a, x, y, id: this.g.idc++, taken: false });
  }
  line(a, b, xf, step = 3.2, yf) { for (let u = a; u <= b; u += step) this.pick('shard', u, xf(u), yf ? yf(u) : 0.9); }
  arch(a, kind, data) { this.arches.push(Object.assign({ s: this.s0 + a, kind }, data)); }
}

export class Generator {
  constructor(track, seed, mode) {
    this.track = track; this.mode = mode; this.seed = seed;
    this.rng = new RNG(hashString('track:' + seed + ':' + (mode.ruleset || mode.id)));
    this.s = 0; this.idc = 1; this.secIndex = 0; this.recent = []; this.yawEst = 0;
    this.curW = this.width(S0);
    this.puCounter = 0;
    const b = new SB(this, 'start', 0);
    b.len = S0 + 38; b.floor(0, b.len); b.noTurn = true;
    b.arch(S0 - 2, 'start');
    this.emit(b);
  }
  // ---- difficulty model
  // the first zone already bites (diffBase), then it climbs to full difficulty around 8 km
  diff(s) { return clamp((s - S0) / 9000 + (this.mode.diffBase ?? 0.16) + (this.mode.diffOffset || 0), 0, 1); }
  zone(s) { return zoneDef(zoneIndexAt(s), this.seed); }
  vExp(s) {
    const sp = this.mode.speed, d = Math.max(0, s - S0);
    // quick early ramp plus a steady linear climb: like the classic, the descent never stops speeding up
    const v = sp.v0 + (sp.vMax - sp.v0) * (1 - Math.exp(-d / sp.ramp)) + (sp.lin || 0) * d;
    return Math.min(sp.cap || Infinity, v) * (this.zone(s).mods.speedMul || 1);
  }
  width(s) {
    const zi = zoneIndexAt(s);
    const base = Math.max(8.0, 9.9 - Math.min(zi, 8) * 0.24);
    return base * (this.mode.widthMul || 1) * (this.zone(s).mods.widthMul || 1);
  }
  latSpeed(v) { return 8.5 + v * 0.09; }
  // planning speed: expected speed plus headroom for boosts and drops
  vPlan(s) { return this.vExp(s) * 1.15; }
  gravity(s) { return GRAVITY * (this.zone(s).mods.gravityMul || 1); }
  dens() { return this.mode.density || 1; }

  nextMilestone(s) {
    const d = s - S0;
    const list = [];
    const zk = Math.floor(d / ZONE_LEN + 1e-9) + 1;
    list.push({ s: S0 + zk * ZONE_LEN, kind: 'zone', zone: zk });
    if (this.mode.checkpointEvery) {
      const c = this.mode.checkpointEvery, k = Math.floor(d / c + 1e-9) + 1;
      if ((k * c) % ZONE_LEN !== 0) list.push({ s: S0 + k * c, kind: 'checkpoint' });
    }
    if (this.mode.finish && d < this.mode.finish) list.push({ s: S0 + this.mode.finish, kind: 'finish' });
    list.sort((a, b) => a.s - b.s);
    return list[0];
  }

  next() {
    const m = this.nextMilestone(this.s + 0.001);
    const lead = 30;
    if (m && this.s >= m.s - lead - 0.01) { this.emit(this.milestone(m)); return; }
    if (this.mode.finish && this.s > S0 + this.mode.finish) {
      const b = new SB(this, 'runway', this.s); this.runway(b, 60); this.emit(b); return;
    }
    const name = this.choosePattern();
    const b = new SB(this, name, this.s);
    this[name](b);
    if (m && b.s0 + b.len > m.s - lead) {
      const fill = new SB(this, 'runway', this.s);
      this.runway(fill, m.s - lead - this.s, true);
      if (fill.len > 0.05) this.emit(fill); else this.s = m.s - lead;
      return;
    }
    this.emit(b);
  }

  choosePattern() {
    const zi = zoneIndexAt(this.s) + (this.mode.zoneShift || 0);
    const items = [];
    for (const [name, z, w, req] of PATTERNS) {
      if (z > zi) continue;
      if (req && !this.mode[req]) continue;
      let wt = w;
      if (z === zi && zi > 0) wt *= 2.2;
      if (this.recent.includes(name)) wt *= 0.25;
      if (this.mode.zen && (name === 'lasers' || name === 'crushers')) wt *= 0.4;
      items.push([name, wt]);
    }
    return this.rng.weighted(items);
  }

  emit(b) {
    const r = this.rng;
    const s0 = b.s0, s1 = b.s0 + b.len;
    // path controls
    let keys = b.keys;
    if (!keys) {
      const v = this.vExp(s0), D = this.diff(s0);
      const kmax = Math.min(0.008 + 0.024 * D, 55 / (v * v)) * b.turnMul;
      const pitch = BASE_PITCH + r.range(-0.035, 0.06);
      const x = r.next();
      let sign = r.sign();
      if (Math.abs(this.yawEst) > 0.9 && r.chance(0.7)) sign = -Math.sign(this.yawEst);
      if (b.noTurn || x < 0.3) keys = [{ a: 0, yawRate: 0, pitch, kYaw: 0.07, kPitch: 0.05 }];
      else if (x < 0.72) keys = [{ a: 0, yawRate: sign * r.range(0.35, 1) * kmax, pitch, kYaw: 0.07, kPitch: 0.05 }];
      else {
        const k1 = sign * r.range(0.4, 1) * kmax;
        keys = [{ a: 0, yawRate: k1, pitch, kYaw: 0.07, kPitch: 0.05 }, { a: b.len * 0.5, yawRate: -k1 * r.range(0.6, 1.1) }];
      }
    }
    let yr = this.lastYawRate || 0;
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i], c = Object.assign({}, k);
      delete c.a;
      this.track.path.addControl(s0 + k.a, c);
      if (c.yawRate !== undefined) yr = c.yawRate;
      const segEnd = i + 1 < keys.length ? keys[i + 1].a : b.len;
      this.yawEst += yr * Math.max(0, segEnd - k.a);
    }
    this.lastYawRate = yr;
    for (const bp of b.bumpers) { bp.s0 += s0; bp.s1 += s0; }
    const sec = {
      i: this.secIndex++, name: b.name, s0, s1, W: b.W, zone: zoneIndexAt(s0 + 0.5),
      tiles: b.tiles, hazards: b.hazards, pickups: b.pickups, bumpers: b.bumpers, arches: b.arches, tunnel: b.tunnel, aims: b.aims,
    };
    this.track.addSection(sec);
    this.s = s1;
    this.recent.push(b.name); if (this.recent.length > 2) this.recent.shift();
    // power-ups sprinkled through hazard sections (Rush)
    if (this.mode.powerups && b.hazards.length && this.s > S0 + 150) {
      this.puCounter += b.len;
      if (this.puCounter > 380) {
        this.puCounter = 0;
        const type = r.weighted([['shield', 3], ['magnet', 2], ['overdrive', 2], ['slowmo', 1.5]]);
        sec.pickups.push({ type, s: s0 + Math.min(b.len - 4, 8 + r.next() * 6), x: r.range(-1, 1) * (b.W / 2 - 1.6), y: 1.0, id: this.idc++, taken: false });
      }
    }
    if (this.mode.timer && b.hazards.length && r.chance(0.35)) {
      sec.pickups.push({ type: 'time', s: s0 + b.len * r.range(0.3, 0.8), x: r.range(-1, 1) * (b.W / 2 - 1.4), y: 1.0, id: this.idc++, taken: false });
    }
  }

  milestone(m) {
    const b = new SB(this, 'gate', this.s);
    const a0 = m.s - this.s;
    const newW = m.kind === 'zone' ? this.width(m.s + 1) : b.W;
    b.floor(0, a0, b.W);
    if (Math.abs(newW - b.W) > 0.01) b.tile(a0, a0 + 12, -b.W / 2, b.W / 2, -newW / 2, newW / 2);
    else b.floor(a0, a0 + 12, b.W);
    b.floor(a0 + 12, a0 + 32, newW);
    b.len = a0 + 32;
    b.noTurn = true;
    b.arch(a0, m.kind, { zone: m.zone });
    if (m.kind === 'finish') b.tiles.push({ s0: m.s - 2, s1: m.s + 2, xa0: -b.W / 2, xa1: b.W / 2, xb0: -b.W / 2, xb1: b.W / 2, h0: 0.015, h1: 0.015, curve: 'lin', kind: 'finish', cap0: false, cap1: false, id: this.idc++ });
    this.curW = newW;
    return b;
  }

  // ---------------- patterns ----------------
  runway(b, len, filler) {
    const r = this.rng;
    b.len = len ?? r.range(35, 70);
    b.floor(0, b.len);
    if (filler) { b.noTurn = b.len < 25; return; }
    if (this.mode.pickups && r.chance(0.6) && b.len > 20) {
      const A = b.W * 0.28, ph = r.range(0, 6), f = r.range(0.04, 0.08);
      b.line(8, b.len - 6, u => A * Math.sin(u * f + ph));
    }
    if (r.chance(0.3)) b.arch(b.len * 0.5, 'deco');
  }

  scatter(b) {
    const r = this.rng, v = this.vPlan(b.s0), D = this.diff(b.s0), hw = b.W / 2, dn = this.dens();
    b.len = r.range(70, 125); b.floor(0, b.len);
    const spacing = Math.max(7, v * (0.46 - 0.1 * D)) / Math.sqrt(dn);
    let a = Math.max(10, v * 0.4);
    while (a < b.len - 5) {
      const l = r.range(0.45, 1.0), y1 = r.range(1.3, 2.6);
      if (!(D > 0.12 && r.chance((0.22 + 0.2 * D) * dn))) {
        const w = r.range(0.62, 0.95 + 0.55 * D);
        let x = r.range(-hw + w, hw - w);
        const fl = x - w + hw, fr = hw - x - w;
        if (Math.max(fl, fr) < 2.5) x = fl > fr ? -hw + 2.5 + w : hw - 2.5 - w;
        b.block(a, x, l, w, y1);
        if (r.chance(0.45)) b.pick('shard', a, fl > fr ? (-hw + x - w) / 2 : (hw + x + w) / 2);
      } else {
        const gap = r.range(2.6, 3.4), gx = r.range(-hw + gap / 2 + 0.6, hw - gap / 2 - 0.6);
        const lw = ((gx - gap / 2 + hw) / 2) * r.range(0.5, 1), rw = ((hw - gx - gap / 2) / 2) * r.range(0.5, 1);
        if (lw > 0.35) b.block(a, gx - gap / 2 - lw, l, lw, y1);
        if (rw > 0.35) b.block(a, gx + gap / 2 + rw, l, rw, y1);
        b.pick('shard', a, gx);
      }
      a += spacing * r.range(0.85, 1.25);
    }
  }

  slalom(b) {
    const r = this.rng, v = this.vPlan(b.s0), D = this.diff(b.s0), W = b.W, hw = W / 2;
    const n = r.int(3, 5 + Math.floor(3 * D));
    const spacing = Math.max(10, v * (0.62 - 0.12 * D)) / Math.sqrt(this.dens());
    const cov = Math.min(0.64, 0.5 + 0.14 * D);
    const lead = Math.max(10, v * 0.4);
    b.len = lead + (n - 1) * spacing + 10; b.floor(0, b.len);
    let side = r.sign();
    for (let k = 0; k < n; k++) {
      const a = lead + k * spacing, cw = cov * W;
      b.block(a, side * (hw - cw / 2), r.range(0.5, 0.9), cw / 2, r.range(1.4, 2.4));
      b.pick('shard', a, -side * cw / 2);
      side = -side;
    }
    b.turnMul = 0.7;
  }

  gates(b) {
    const r = this.rng, v = this.vPlan(b.s0), D = this.diff(b.s0), hw = b.W / 2;
    const n = r.int(2, 3 + Math.floor(2 * D));
    const open = Math.max(2.6, 4.4 - 1.8 * D);
    const spacing = Math.max(16, v * 0.7) / Math.sqrt(this.dens());
    const maxShift = this.latSpeed(v) * 0.6 * (spacing / v);
    const lead = Math.max(12, v * 0.45);
    b.len = lead + (n - 1) * spacing + 10; b.floor(0, b.len);
    const lim = hw - open / 2 - 0.3;
    let ox = r.range(-1, 1) * lim;
    for (let k = 0; k < n; k++) {
      if (k > 0) {
        let d = r.range(-1, 1) * maxShift;
        if (Math.abs(d) < 1.2) d = Math.sign(d || 1) * Math.min(1.2, maxShift);
        ox = clamp(ox + d, -lim, lim);
      }
      const a = lead + k * spacing;
      const l = ox - open / 2, rr = ox + open / 2;
      if (l > -hw + 0.1) b.block(a, (-hw + l) / 2, 0.45, (l + hw) / 2, 2.6);
      if (rr < hw - 0.1) b.block(a, (rr + hw) / 2, 0.45, (hw - rr) / 2, 2.6);
      b.pick('shard', a, ox);
    }
    b.turnMul = 0.6;
  }

  narrow(b) {
    const r = this.rng, v = this.vPlan(b.s0), D = this.diff(b.s0), hw = b.W / 2;
    const wn = Math.max(2.9, 4.8 - 1.7 * D);
    const taper = 10, mid = r.range(30, 55 + 25 * D);
    b.len = taper * 2 + mid;
    const lim = hw - wn / 2;
    let off = r.range(-1, 1) * lim * 0.5;
    b.tile(0, taper, -hw, hw, off - wn / 2, off + wn / 2, { cap1: false });
    const parts = r.int(1, 3), pl = mid / parts;
    const maxDrift = Math.min(0.1, (this.latSpeed(v) * 0.45) / v) * pl;
    let a = taper;
    for (let p = 0; p < parts; p++) {
      const nOff = clamp(off + r.range(-1, 1) * maxDrift, -lim, lim);
      b.tile(a, a + pl, off - wn / 2, off + wn / 2, nOff - wn / 2, nOff + wn / 2);
      const o0 = off, o1 = nOff, a0 = a;
      b.line(a + 2, a + pl - 2, u => o0 + (o1 - o0) * ((u - a0) / pl), 3.5);
      off = nOff; a += pl;
    }
    b.tile(a, b.len, off - wn / 2, off + wn / 2, -hw, hw);
    b.turnMul = 0.6;
  }

  drop(b) {
    const r = this.rng, D = this.diff(b.s0), hw = b.W / 2;
    b.len = r.range(80, 115); b.floor(0, b.len);
    const steep = r.range(0.5, 0.68);
    b.keys = [{ a: 0, yawRate: 0, pitch: steep, kYaw: 0.1, kPitch: 0.07 }, { a: b.len * 0.5, pitch: BASE_PITCH + r.range(-0.02, 0.04), kPitch: 0.045 }];
    b.line(b.len * 0.45, b.len - 8, () => 0, 3);
    if (D > 0.3) {
      const a = b.len * 0.82, w = r.range(0.7, 1.2);
      b.block(a, r.sign() * (hw - w - r.range(0.2, 1.5)), 0.6, w, 1.8);
    }
  }

  holes(b) {
    const r = this.rng, v = this.vPlan(b.s0), D = this.diff(b.s0), W = b.W, hw = W / 2;
    const cols = W > 9.2 ? 4 : 3, cw = W / cols;
    const rowLen = Math.max(5, v * 0.2), rows = r.int(6, 9 + Math.floor(6 * D));
    const lead = 8;
    b.floor(0, lead, W, { cap1: true });
    // carve a guaranteed route first: stay in a column, or shift one column over enough rows
    // (both columns present while shifting), then sprinkle extra tiles as alternatives/decoys
    const need = Math.max(1, Math.ceil(cw / (this.latSpeed(v) * 0.45 * rowLen / v)));
    let col = r.int(0, cols - 1), shiftLeft = 0, dir = 0;
    const pExtra = 0.5 - 0.25 * D;
    for (let row = 0; row < rows; row++) {
      const a = lead + row * rowLen;
      const route = [col];
      if (shiftLeft > 0) {
        route.push(col + dir);
        if (--shiftLeft === 0) col += dir;
      } else if (row > 0 && row < rows - need - 1 && r.chance(0.4)) {
        dir = col === 0 ? 1 : col === cols - 1 ? -1 : r.sign();
        shiftLeft = need;
        route.push(col + dir);
        if (--shiftLeft === 0) col += dir;
      }
      for (let c = 0; c < cols; c++) {
        if (!route.includes(c) && !r.chance(pExtra)) continue;
        b.tile(a, a + rowLen, -hw + c * cw, -hw + (c + 1) * cw, -hw + c * cw, -hw + (c + 1) * cw, { cap0: true, cap1: true });
      }
      if (this.mode.pickups && r.chance(0.5)) b.pick('shard', a + rowLen / 2, -hw + (route[0] + 0.5) * cw);
    }
    const end = lead + rows * rowLen;
    b.floor(end, end + 10, W, { cap0: true });
    b.len = end + 10;
    b.turnMul = 0.5;
  }


  ramp(b) {
    const r = this.rng, v = this.vExp(b.s0), D = this.diff(b.s0), W = b.W, hw = W / 2;
    b.noTurn = true;
    const runup = Math.max(18, v * 0.5), rl = 8, hr = r.range(0.9, 1.3);
    const vL = v * 0.78, slope = 2 * hr / rl, vh0 = vL * slope;
    const gy = this.gravity(b.s0) * Math.cos(BASE_PITCH);
    const tf = (vh0 + Math.sqrt(vh0 * vh0 + 2 * gy * hr)) / gy;
    const gap = clamp(vL * tf * 0.5, 5, 16);
    const narrowRamp = D > 0.3 && r.chance(0.5);
    const rw = narrowRamp ? Math.max(3.4, W * r.range(0.4, 0.6)) : W;
    const rx = narrowRamp ? r.range(-1, 1) * (hw - rw / 2) : 0;
    b.floor(0, runup, W, { cap1: narrowRamp });
    b.tile(runup, runup + rl, rx - rw / 2, rx + rw / 2, rx - rw / 2, rx + rw / 2, { h0: 0, h1: hr, curve: 'quad', kind: 'ramp', cap1: true });
    const V = v * 1.18, vhF = V * slope, tF = (vhF + Math.sqrt(vhF * vhF + 2 * gy * hr)) / gy;
    const land = runup + rl + gap, landLen = Math.max(32, V * tF - gap + v * 0.6);
    b.floor(land, land + landLen, W, { cap0: true });
    b.len = land + landLen;
    if (this.mode.pickups) {
      const vh = v * slope;
      for (let u = 3; u < v * tf * 0.9; u += 3.2) { const t = u / v; b.pick('shard', runup + rl + u, rx, hr + vh * t - 0.5 * gy * t * t + 0.6); }
    }
  }

  launch(b) {
    const r = this.rng, v = this.vExp(b.s0), D = this.diff(b.s0), W = b.W, hw = W / 2;
    b.noTurn = true;
    const runup = Math.max(16, v * 0.45), padLen = 3.2, padW = Math.max(3.2, 5.6 - 2 * D);
    const px = r.range(-1, 1) * (hw - padW / 2) * 0.7;
    const gs = runup + padLen + 1.5;
    b.floor(0, gs, W, { cap1: true });
    b.tile(runup, runup + padLen, px - padW / 2, px + padW / 2, px - padW / 2, px + padW / 2, { kind: 'jump', h0: 0.02, h1: 0.02 });
    b.aims.push({ s0: b.s0 + runup - 6, s1: b.s0 + runup + padLen - 0.4, x0: px - padW / 2, x1: px + padW / 2 });
    const gy = this.gravity(b.s0) * Math.cos(BASE_PITCH);
    const dist = v * 0.8 * (2 * PAD_V / gy);
    const gap = clamp(dist * 0.55, 10, 30);
    const landLen = Math.max(40, v * 1.18 * (2 * PAD_V / gy) - gap + v * 0.6);
    b.floor(gs + gap, gs + gap + landLen, W, { cap0: true });
    b.len = gs + gap + landLen;
    if (this.mode.pickups) {
      for (let u = 3; u < dist; u += 3.5) { const t = u / v; b.pick('shard', runup + padLen + u, px, PAD_V * t - 0.5 * gy * t * t + 0.8); }
    }
  }

  split(b) {
    const r = this.rng, v = this.vPlan(b.s0), D = this.diff(b.s0), hw = b.W / 2;
    const lead = 8, Ls = r.range(40, 70 + 20 * D), taper = 8, out = 8;
    const gw = r.range(1.4, 2.4 + 0.8 * D), cx = r.range(-1, 1) * 1.2;
    b.floor(0, lead);
    b.tile(lead, lead + taper, -hw, cx, -hw, cx - gw / 2);
    b.tile(lead, lead + taper, cx, hw, cx + gw / 2, hw);
    b.tile(lead + taper, lead + taper + Ls, -hw, cx - gw / 2);
    b.tile(lead + taper, lead + taper + Ls, cx + gw / 2, hw);
    const e = lead + taper + Ls;
    b.tile(e, e + taper, -hw, cx - gw / 2, -hw, cx);
    b.tile(e, e + taper, cx + gw / 2, hw, cx, hw);
    b.floor(e + taper, e + taper + out);
    b.len = e + taper + out;
    const laneL = [-hw, cx - gw / 2], laneR = [cx + gw / 2, hw];
    for (let a = lead + taper + Math.max(8, v * 0.3); a < e - 6; a += Math.max(12, v * 0.55)) {
      const lane = r.chance(0.5) ? laneL : laneR;
      const lw = lane[1] - lane[0];
      const bw = Math.min(lw - 2.1, r.range(0.9, 1.6));
      if (bw < 0.5) continue;
      const atInner = r.chance(0.5);
      const x = (lane === laneL) === atInner ? lane[1] - bw / 2 : lane[0] + bw / 2;
      b.block(a, x, r.range(0.5, 0.8), bw / 2, r.range(1.3, 2));
      const other = lane === laneL ? laneR : laneL;
      b.pick('shard', a, (other[0] + other[1]) / 2);
    }
    b.turnMul = 0.7;
  }

  hurdles(b) {
    const r = this.rng, v = this.vPlan(b.s0), hw = b.W / 2;
    const air = 0.8 / Math.sqrt(this.zone(b.s0).mods.gravityMul || 1);
    const n = r.int(2, 4), spacing = Math.max(30, v * (air + 0.55)), lead = Math.max(14, v * 0.6);
    b.len = lead + (n - 1) * spacing + Math.max(14, v * (air + 0.2)); b.floor(0, b.len);
    for (let k = 0; k < n; k++) {
      const a = lead + k * spacing;
      b.hz('hurdle', a, { x: 0, l: 0.35, w: hw + 0.05, y0: 0, y1: r.range(0.6, 0.8) });
      b.pick('shard', a, r.range(-1, 1) * (hw - 1), 2.3);
    }
    b.turnMul = 0.5;
  }

  movers(b) {
    const r = this.rng, v = this.vPlan(b.s0), D = this.diff(b.s0), hw = b.W / 2;
    const n = r.int(2, 4 + Math.floor(2 * D));
    const spacing = Math.max(16, v * 0.72) / Math.sqrt(this.dens());
    const lead = Math.max(12, v * 0.45);
    b.len = lead + (n - 1) * spacing + 12; b.floor(0, b.len);
    for (let k = 0; k < n; k++) {
      const a = lead + k * spacing;
      const om = TAU * r.range(0.22, 0.42 + 0.25 * D), ph = r.range(0, TAU), y1 = r.range(1.5, 2.2);
      if (D > 0.3 && r.chance(0.45)) {
        const w = r.range(0.72, 0.88), ax = hw - w - 0.25;
        b.hz('mover', a, { x: 0, ax, om, ph, l: 0.8, w, y0: 0, y1 });
        b.hz('mover', a, { x: 0, ax: -ax, om, ph, l: 0.8, w, y0: 0, y1 });
      } else {
        const w = r.range(0.9, 1.35);
        b.hz('mover', a, { x: 0, ax: hw - w - 0.25, om, ph, l: r.range(0.6, 1.0), w, y0: 0, y1 });
      }
    }
    b.turnMul = 0.6;
  }

  tunnel(b) {
    const r = this.rng, v = this.vPlan(b.s0), D = this.diff(b.s0), hw = b.W / 2;
    b.len = r.range(85, 140); b.floor(0, b.len);
    b.tunnel = true;
    b.bumpers.push({ s0: 0, s1: b.len, xl: -hw, xr: hw });
    const useMovers = r.chance(0.45) && zoneIndexAt(b.s0) + (this.mode.zoneShift || 0) >= 2;
    const spacing = Math.max(14, v * 0.6) / Math.sqrt(this.dens());
    for (let a = Math.max(16, v * 0.5); a < b.len - 10; a += spacing * r.range(0.9, 1.2)) {
      if (useMovers) {
        const w = r.range(0.9, 1.2);
        b.hz('mover', a, { x: 0, ax: hw - w - 0.25, om: TAU * r.range(0.25, 0.45 + 0.2 * D), ph: r.range(0, TAU), l: 0.7, w, y0: 0, y1: 1.8 });
      } else {
        const w = r.range(0.6, 0.9 + 0.4 * D);
        b.block(a, r.range(-hw + w + 0.1, hw - w - 0.1), r.range(0.5, 0.9), w, r.range(1.4, 2.4));
      }
    }
    b.line(10, b.len - 8, u => Math.sin(u * 0.07) * (hw - 1.5), 4);
    b.turnMul = 0.8;
  }

  sweeper(b) {
    const r = this.rng, v = this.vPlan(b.s0), D = this.diff(b.s0), hw = b.W / 2;
    const n = r.int(1, 2 + Math.floor(2 * D));
    const spacing = Math.max(24, v * 0.95) / Math.sqrt(this.dens());
    const lead = Math.max(14, v * 0.5);
    b.len = lead + (n - 1) * spacing + 16; b.floor(0, b.len);
    const L = hw - 1.75;
    for (let k = 0; k < n; k++) {
      const a = lead + k * spacing;
      b.hz('sweeper', a, { x: 0, L, th: 0.28, y0: 0, y1: 1.05, om: r.sign() * r.range(1.1, 1.7 + 0.9 * D), ph: r.range(0, TAU) });
      b.pick('shard', a, r.sign() * (hw - 0.85));
    }
    b.turnMul = 0.5;
  }

  lasers(b) {
    const r = this.rng, v = this.vPlan(b.s0), D = this.diff(b.s0), hw = b.W / 2;
    const n = r.int(2, 3 + Math.floor(2 * D));
    const spacing = Math.max(22, v * 0.9) / Math.sqrt(this.dens());
    const lead = Math.max(14, v * 0.5);
    b.len = lead + (n - 1) * spacing + 14; b.floor(0, b.len);
    const period = BEAT * 8;
    for (let k = 0; k < n; k++) {
      const a = lead + k * spacing, xs = r.range(-1.6, 1.6), gate = this.idc++;
      const ph = (k * 2 + r.int(0, 3)) * BEAT;
      b.hz('laser', a, { gate, x0: -hw, x1: xs, y0: 0, y1: 1.3, period, duty: 0.5, ph });
      b.hz('laser', a, { gate, x0: xs, x1: hw, y0: 0, y1: 1.3, period, duty: 0.5, ph: ph + period / 2 });
    }
    b.turnMul = 0.4;
  }

  crushers(b) {
    const r = this.rng, v = this.vPlan(b.s0), hw = b.W / 2;
    const n = r.int(2, 4);
    const spacing = Math.max(18, v * 0.78) / Math.sqrt(this.dens());
    const lead = Math.max(12, v * 0.45);
    b.len = lead + (n - 1) * spacing + 12; b.floor(0, b.len);
    for (let k = 0; k < n; k++) {
      const a = lead + k * spacing, lane = 2.8;
      const lx = r.range(-hw + lane / 2, hw - lane / 2);
      const regions = [[-hw, lx - lane / 2], [lx + lane / 2, hw]];
      for (const [x0, x1] of regions) {
        const wd = x1 - x0;
        if (wd < 1.0) continue;
        b.hz('crusher', a, { x: (x0 + x1) / 2, l: 1.1, w: wd / 2 - 0.05, hgt: 2.2, up: 3.2, f: r.range(0.35, 0.55), ph: r.next() });
      }
      b.pick('shard', a, lx);
    }
    b.turnMul = 0.5;
  }

  pillars(b) {
    const r = this.rng, v = this.vPlan(b.s0), D = this.diff(b.s0), hw = b.W / 2;
    b.len = r.range(60, 100); b.floor(0, b.len);
    const lead = Math.max(10, v * 0.4);
    const A = hw - 1.7, latCap = (this.latSpeed(v) * 0.5) / v;
    const om = Math.min(0.12, latCap / Math.max(0.1, A)), ph = r.range(0, TAU);
    const xc = u => A * Math.sin(u * om + ph);
    const dens = 0.55 + 0.35 * D;
    for (let a = lead; a < b.len - 6; a += 3.4) {
      for (let x = -hw + 0.6; x <= hw - 0.6; x += 2.3) {
        const jx = x + r.range(-0.5, 0.5), ja = a + r.range(-0.8, 0.8);
        if (Math.abs(jx - xc(ja)) < 1.75 || !r.chance(dens)) continue;
        b.hz('pillar', ja, { x: clamp(jx, -hw + 0.35, hw - 0.35), l: 0.32, w: 0.32, y0: 0, y1: r.range(3.5, 6) });
      }
    }
    b.line(lead, b.len - 6, xc, 3);
    b.turnMul = 0.4;
  }

  zigzag(b) {
    const r = this.rng, v = this.vPlan(b.s0), hw = b.W / 2;
    const seg = r.range(14, 20), nseg = r.int(4, 6), Wz = Math.max(4.4, b.W * 0.55);
    b.len = seg * nseg + 12;
    b.tile(0, 6, -hw, hw, -Wz / 2, Wz / 2);
    b.tile(6, b.len - 6, -Wz / 2, Wz / 2);
    b.tile(b.len - 6, b.len, -Wz / 2, Wz / 2, -hw, hw);
    const kz = Math.min(0.055, 80 / (v * v));
    b.keys = [];
    const pitch = BASE_PITCH + r.range(-0.02, 0.04);
    for (let i = 0; i < nseg; i++) b.keys.push({ a: 6 + i * seg, yawRate: (i % 2 ? -1 : 1) * kz * (i === 0 ? 0.6 : 1), kYaw: 0.22, pitch, kPitch: 0.05 });
    b.keys.push({ a: b.len - 6, yawRate: 0, kYaw: 0.12 });
    b.line(8, b.len - 8, () => 0, 3.5);
  }

  boostlane(b) {
    const r = this.rng, hw = b.W / 2;
    b.len = r.range(60, 90); b.floor(0, b.len);
    const n = r.int(2, 3);
    for (let k = 0; k < n; k++) {
      const a = 12 + k * (b.len - 22) / n, x = r.range(-1, 1) * (hw - 1.6);
      b.tile(a, a + 4, x - 1.3, x + 1.3, x - 1.3, x + 1.3, { kind: 'boost', h0: 0.02, h1: 0.02 });
      b.line(a + 6, a + 16, () => x, 3.3);
    }
  }
}
