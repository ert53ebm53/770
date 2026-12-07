// Track centreline sampled every DS metres. Each sample stores a full orthonormal frame
// (T = downhill tangent, R = right, U = up) so track-space (s, x, h) maps to world space.
import { clamp } from '../core/mathx.js';

export const DS = 1;
export const BASE_PITCH = 0.2;
const FIELDS = ['px', 'py', 'pz', 'tx', 'ty', 'tz', 'rx', 'ry', 'rz', 'ux', 'uy', 'uz', 'pitch', 'yawRate', 'pitchRate', 'bank', 'yaw'];

export class Path {
  constructor() {
    this.cap = 0; this.n = 0; this.d = {};
    this._grow(4096);
    this.yaw = 0; this.pitch = BASE_PITCH; this.yawRateCur = 0; this.bankCur = 0;
    this.x = 0; this.y = 0; this.z = 0;
    this.controls = []; this.ci = 0;
    this.ctl = { yawRate: 0, pitch: BASE_PITCH, kYaw: 0.07, kPitch: 0.05 };
    this._push(0);
  }
  _grow(cap) {
    for (const f of FIELDS) {
      const a = new Float64Array(cap);
      if (this.d[f]) a.set(this.d[f].subarray(0, this.n));
      this.d[f] = a;
    }
    this.cap = cap;
  }
  get end() { return (this.n - 1) * DS; }
  // control keys must be added in increasing s order
  addControl(s, ctl) { this.controls.push(Object.assign({ s }, ctl)); }
  extendTo(s) { while (this.end < s) this._step(); }
  _step() {
    const s = this.end;
    while (this.ci < this.controls.length && this.controls[this.ci].s <= s + 1e-6) {
      const c = this.controls[this.ci++];
      for (const k in c) if (k !== 's') this.ctl[k] = c[k];
    }
    const c = this.ctl;
    const prevPitch = this.pitch;
    this.yawRateCur += (c.yawRate - this.yawRateCur) * c.kYaw;
    this.pitch += (c.pitch - this.pitch) * c.kPitch;
    const bankT = clamp(this.yawRateCur * 10, -0.34, 0.34);
    this.bankCur += (bankT - this.bankCur) * 0.08;
    const yawMid = this.yaw + this.yawRateCur * DS * 0.5;
    const pMid = (prevPitch + this.pitch) * 0.5;
    const cp = Math.cos(pMid);
    this.x += -Math.sin(yawMid) * cp * DS;
    this.y += -Math.sin(pMid) * DS;
    this.z += -Math.cos(yawMid) * cp * DS;
    this.yaw += this.yawRateCur * DS;
    this._push((this.pitch - prevPitch) / DS);
  }
  _push(pitchRate) {
    if (this.n >= this.cap) this._grow(this.cap * 2);
    const i = this.n++, d = this.d;
    const yaw = this.yaw, p = this.pitch, b = this.bankCur;
    const sy = Math.sin(yaw), cy = Math.cos(yaw), sp = Math.sin(p), cp = Math.cos(p), sb = Math.sin(b), cb = Math.cos(b);
    const r0x = cy, r0z = -sy;
    const u0x = -sy * sp, u0y = cp, u0z = -cy * sp;
    d.px[i] = this.x; d.py[i] = this.y; d.pz[i] = this.z;
    d.tx[i] = -sy * cp; d.ty[i] = -sp; d.tz[i] = -cy * cp;
    d.rx[i] = r0x * cb + u0x * sb; d.ry[i] = u0y * sb; d.rz[i] = r0z * cb + u0z * sb;
    d.ux[i] = u0x * cb - r0x * sb; d.uy[i] = u0y * cb; d.uz[i] = u0z * cb - r0z * sb;
    d.pitch[i] = p; d.yawRate[i] = this.yawRateCur; d.pitchRate[i] = pitchRate; d.bank[i] = b; d.yaw[i] = yaw;
  }
  // Fill f with the interpolated frame at arc length s.
  frame(s, f) {
    if (s > this.end) this.extendTo(s + 8);
    let u = s / DS;
    if (u < 0) u = 0;
    const maxU = this.n - 1.000001;
    if (u > maxU) u = maxU;
    const i = u | 0, t = u - i, j = i + 1, d = this.d;
    f.px = d.px[i] + (d.px[j] - d.px[i]) * t; f.py = d.py[i] + (d.py[j] - d.py[i]) * t; f.pz = d.pz[i] + (d.pz[j] - d.pz[i]) * t;
    f.tx = d.tx[i] + (d.tx[j] - d.tx[i]) * t; f.ty = d.ty[i] + (d.ty[j] - d.ty[i]) * t; f.tz = d.tz[i] + (d.tz[j] - d.tz[i]) * t;
    f.rx = d.rx[i] + (d.rx[j] - d.rx[i]) * t; f.ry = d.ry[i] + (d.ry[j] - d.ry[i]) * t; f.rz = d.rz[i] + (d.rz[j] - d.rz[i]) * t;
    f.ux = d.ux[i] + (d.ux[j] - d.ux[i]) * t; f.uy = d.uy[i] + (d.uy[j] - d.uy[i]) * t; f.uz = d.uz[i] + (d.uz[j] - d.uz[i]) * t;
    f.pitch = d.pitch[i] + (d.pitch[j] - d.pitch[i]) * t;
    f.yawRate = d.yawRate[i] + (d.yawRate[j] - d.yawRate[i]) * t;
    f.pitchRate = d.pitchRate[j];
    f.bank = d.bank[i] + (d.bank[j] - d.bank[i]) * t;
    f.yaw = d.yaw[i] + (d.yaw[j] - d.yaw[i]) * t;
    return f;
  }
  // world position of track-space point (s, x, h) -> out {x,y,z}
  point(s, x, h, out, f = _f) {
    this.frame(s, f);
    out.x = f.px + f.rx * x + f.ux * h;
    out.y = f.py + f.ry * x + f.uy * h;
    out.z = f.pz + f.rz * x + f.uz * h;
    return out;
  }
}
const _f = {};
export function newFrame() { return { px: 0, py: 0, pz: 0, tx: 0, ty: 0, tz: -1, rx: 1, ry: 0, rz: 0, ux: 0, uy: 1, uz: 0, pitch: 0, yawRate: 0, pitchRate: 0, bank: 0, yaw: 0 }; }
