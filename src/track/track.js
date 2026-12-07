// Track = path (geometry) + sections (gameplay content) + generator. Query API used by physics,
// AI and rendering. Everything is lazily generated ahead of the furthest query.
import { Path, newFrame } from './path.js';
import { Generator } from './generator.js';
import { hazardDist } from './hazards.js';
import { zoneIndexAt } from '../world/zones.js';
import { S0 } from '../config.js';

export class Track {
  constructor(seed, mode) {
    this.seed = seed >>> 0;
    this.mode = mode;
    this.path = new Path();
    this.sections = [];
    this._li = 0;
    this._g = { h: 0, slope: 0, kind: 'floor', tile: null };
    this.gen = new Generator(this, this.seed, mode);
    this.ensure(S0 + 200);
  }
  addSection(sec) { this.sections.push(sec); }
  ensure(s) {
    while (this.gen.s < s + 90) this.gen.next();
    const target = Math.min(s + 45, this.gen.s);
    if (this.path.end < target) this.path.extendTo(target);
  }
  frame(s, f = newFrame()) { if (s > this.path.end - 2) this.ensure(s + 2); return this.path.frame(s, f); }
  point(s, x, h, out) { if (s > this.path.end - 2) this.ensure(s + 2); return this.path.point(s, x, h, out); }
  vExp(s) { return this.gen.vExp(s); }
  zoneAt(s) { return zoneIndexAt(s); }

  sectionIndex(s) {
    const secs = this.sections;
    if (s >= this.gen.s) this.ensure(s + 5);
    let i = this._li;
    if (i >= secs.length) i = secs.length - 1;
    if (secs[i].s0 <= s && s < secs[i].s1) return i;
    if (i + 1 < secs.length && secs[i + 1].s0 <= s && s < secs[i + 1].s1) return (this._li = i + 1);
    let lo = 0, hi = secs.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (secs[mid].s0 <= s) lo = mid; else hi = mid - 1;
    }
    this._li = lo;
    return lo;
  }
  sectionAt(s) { return s < 0 ? this.sections[0] : this.sections[this.sectionIndex(s)]; }

  // ground under track-space point; returns shared object or null for a hole / off-track
  groundAt(s, x) {
    if (s < 0) return null;
    const sec = this.sectionAt(s);
    let best = null, bh = -1e9;
    for (let k = 0; k < sec.tiles.length; k++) {
      const t = sec.tiles[k];
      if (s < t.s0 || s >= t.s1) continue;
      const u = (s - t.s0) / (t.s1 - t.s0);
      const xl = t.xa0 + (t.xb0 - t.xa0) * u, xr = t.xa1 + (t.xb1 - t.xa1) * u;
      if (x < xl || x > xr) continue;
      const h = tileHeight(t, u);
      if (h > bh) { bh = h; best = t; }
    }
    if (!best) {
      // tiles from the neighbour section that might overlap boundary (pads etc.)
      return null;
    }
    const g = this._g;
    g.h = bh; g.tile = best; g.kind = best.kind; g.slope = tileSlope(best, (s - best.s0) / (best.s1 - best.s0));
    return g;
  }
  hasGround(s, x) { return this.groundAt(s, x) !== null; }
  // lateral extent of the floor at s (union of tiles), for cameras/AI
  extentAt(s) {
    const sec = this.sectionAt(s);
    let lo = 1e9, hi = -1e9;
    for (const t of sec.tiles) {
      if (s < t.s0 || s >= t.s1) continue;
      const u = (s - t.s0) / (t.s1 - t.s0);
      lo = Math.min(lo, t.xa0 + (t.xb0 - t.xa0) * u); hi = Math.max(hi, t.xa1 + (t.xb1 - t.xa1) * u);
    }
    return lo > hi ? null : [lo, hi];
  }
  bumperAt(s) {
    const sec = this.sectionAt(s);
    for (const b of sec.bumpers) if (s >= b.s0 && s < b.s1) return b;
    return null;
  }
  // iterate hazards whose extent overlaps [s0, s1]
  forHazards(s0, s1, cb) {
    let i = this.sectionIndex(Math.max(0, s0 - 40));
    const secs = this.sections;
    for (; i < secs.length && secs[i].s0 <= s1 + 40; i++) {
      const hz = secs[i].hazards;
      for (let k = 0; k < hz.length; k++) { const h = hz[k]; if (h.sMax >= s0 && h.sMin <= s1) cb(h); }
    }
  }
  forPickups(s0, s1, cb) {
    let i = this.sectionIndex(Math.max(0, s0 - 2));
    const secs = this.sections;
    for (; i < secs.length && secs[i].s0 <= s1 + 2; i++) {
      const p = secs[i].pickups;
      for (let k = 0; k < p.length; k++) if (p[k].s >= s0 && p[k].s <= s1) cb(p[k]);
    }
  }
  // is (s, x) at ground height blocked by a hazard at time t (with margin)?
  blocked(s, x, t, margin = 0.6, y = 0.5) {
    let hit = false;
    this.forHazards(s - 2, s + 2, h => { if (!hit && hazardDist(h, s, x, y, t) < margin) hit = true; });
    return hit;
  }
  // find a safe respawn point at or after s
  safeSpot(s) {
    for (let ss = s; ss < s + 400; ss += 2) {
      for (const x of [0, -1.5, 1.5, -3, 3]) {
        let ok = true;
        for (let d = -2; d <= 26 && ok; d += 2) { if (!this.groundAt(ss + d, x)) ok = false; }
        if (!ok) continue;
        this.forHazards(ss - 4, ss + 30, h => { if (h.dead) return; if (Math.abs((h.x ?? 0) - x) < 6 || h.type === 'laser' || h.type === 'sweeper' || h.type === 'hurdle') ok = false; });
        if (ok) return { s: ss, x };
      }
    }
    return { s, x: 0 };
  }
}

export function tileHeight(t, u) {
  if (t.h0 === t.h1) return t.h0;
  return t.curve === 'quad' ? t.h0 + (t.h1 - t.h0) * u * u : t.h0 + (t.h1 - t.h0) * u;
}
export function tileSlope(t, u) {
  if (t.h0 === t.h1) return 0;
  const L = t.s1 - t.s0;
  return t.curve === 'quad' ? (2 * (t.h1 - t.h0) * u) / L : (t.h1 - t.h0) / L;
}
