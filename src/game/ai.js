// Rival / attract-mode driver. Plans over a lateral grid ahead of the ball with dynamic
// programming (predicting moving hazards at arrival time), then steers with feed-forward
// compensation for the turn drift. Skill controls horizon, reaction rate, noise and mistakes.
import { hazardDist, jumpable } from '../track/hazards.js';
import { BALL_R as R, CENTRIFUGAL } from '../config.js';
import { clamp } from '../core/mathx.js';

export const SKILLS = {
  rookie: { id: 'rookie', name: 'ROOKIE', horizon: 0.75, interval: 0.16, noise: 0.22, mistake: 0.03, margin: 0.22 },
  pro: { id: 'pro', name: 'PRO', horizon: 1.05, interval: 0.09, noise: 0.1, mistake: 0.009, margin: 0.3 },
  elite: { id: 'elite', name: 'ELITE', horizon: 1.45, interval: 0.05, noise: 0.03, mistake: 0.0015, margin: 0.36 },
  cine: { id: 'cine', name: 'CINE', horizon: 1.5, interval: 0.05, noise: 0.0, mistake: 0, margin: 0.4 },
};

const COLS = 29, X0 = -7, DX = 0.5, INF = 1e9;
const DYNAMIC = { mover: 1, sweeper: 1, laser: 1, crusher: 1 };

export class AIController {
  constructor(body, skill, rng, { racing = false } = {}) {
    this.body = body; this.skill = skill; this.rng = rng; this.racing = racing;
    this.timer = 0; this.targetX = body.x; this.mistakeT = 0; this.mistakeDir = 0; this.wantJump = false;
    this.plan = []; // planned x per row
    this.rowDs = 2;
  }
  update(dt, t, canJump) {
    const b = this.body, sk = this.skill;
    const out = { steer: 0, jump: false };
    if (b.state !== 'roll') return out;
    this.timer -= dt;
    if (this.timer <= 0) { this.timer = sk.interval * (0.8 + this.rng.next() * 0.4); this.replan(t, canJump); }
    // mistakes: brief wrong input
    if (this.mistakeT > 0) { this.mistakeT -= dt; out.steer = this.mistakeDir; return out; }
    if (sk.mistake && this.rng.next() < sk.mistake * dt) { this.mistakeT = 0.18 + this.rng.next() * 0.2; this.mistakeDir = this.rng.sign(); }
    const f = b.f;
    const latMax = 8.5 + b.vs * 0.09;
    const drift = f.yawRate * b.vs * b.vs * CENTRIFUGAL - b.gravity() * Math.cos(f.pitch) * Math.sin(f.bank);
    const vxDes = clamp((this.targetX - b.x) * 7, -latMax, latMax);
    let u = (vxDes - drift / 10) / latMax;
    u += (this.rng.next() - 0.5) * sk.noise;
    out.steer = clamp(u, -1, 1);
    if (this.wantJump) { out.jump = true; this.wantJump = false; }
    return out;
  }
  replan(t, canJump) {
    const b = this.body, tr = b.track;
    const v = Math.max(8, b.vs);
    const ds = clamp(v * 0.06, 1.5, 4);
    const K = Math.min(42, Math.ceil((v * this.skill.horizon + 6) / ds));
    this.rowDs = ds;
    const latMax = 8.5 + v * 0.09;
    const shift = Math.max(1, Math.round((latMax * 0.72 * (ds / v)) / DX));
    const margin = R + this.skill.margin;
    // collect hazards in range once
    const hz = [];
    tr.forHazards(b.s, b.s + K * ds + 3, h => { if (!h.dead) hz.push(h); });
    const cost = this._cost || (this._cost = new Float64Array(COLS * 44));
    const best = this._best || (this._best = new Float64Array(COLS * 44));
    const sec0 = tr.sectionAt(b.s);
    for (let k = 0; k < K; k++) {
      const s = b.s + (k + 1) * ds;
      const tk = t + ((k + 1) * ds) / v;
      const f = tr.frame(s, this._f || (this._f = {}));
      let anyGround = false;
      const base = k * COLS;
      for (let j = 0; j < COLS; j++) {
        const x = X0 + j * DX;
        const g = tr.groundAt(s, x);
        let c;
        if (!g) c = INF;
        else {
          anyGround = true;
          const kind = g.kind;
          // keep the ball's centre away from tile edges
          if (!tr.groundAt(s, x - 0.42) || !tr.groundAt(s, x + 0.42)) c = INF;
          else {
            c = Math.abs(x) * 0.03;
            if (this.racing) c += f.yawRate * x * 6;
            if (kind === 'boost') c -= 3;
            if (kind === 'jump') c -= 4;
          }
        }
        if (c < INF) {
          for (let q = 0; q < hz.length; q++) {
            const h = hz[q];
            if (h.sMax < s - ds - 1 || h.sMin > s + ds + 1) continue;
            // evaluate at the point of this row's span closest to the hazard so thin walls are never skipped
            const se = Math.min(Math.max(h.s, s - ds * 0.5), s + ds * 0.5);
            const te = tk + (se - s) / v;
            let d = hazardDist(h, se, x, R, te);
            if (DYNAMIC[h.type]) d = Math.min(d, hazardDist(h, se, x, R, te - 0.1), hazardDist(h, se, x, R, te + 0.1));
            if (d < margin) { c = canJump && jumpable(h) ? c + 30 : INF; if (c >= INF) break; }
            else if (d < margin + 1.4) c += (margin + 1.4 - d) * 3;
          }
        }
        cost[base + j] = c;
      }
      if (!anyGround) for (let j = 0; j < COLS; j++) cost[base + j] = Math.abs(X0 + j * DX) * 0.03; // airborne over a gap
    }
    // aim hints (jump pads that must be hit)
    for (const sec of [sec0, tr.sections[sec0.i + 1], tr.sections[sec0.i + 2]]) {
      if (!sec || !sec.aims) continue;
      for (const a of sec.aims) {
        for (let k = 0; k < K; k++) {
          const s = b.s + (k + 1) * ds;
          if (s < a.s0 || s > a.s1) continue;
          for (let j = 0; j < COLS; j++) { const x = X0 + j * DX; if (x < a.x0 + 0.3 || x > a.x1 - 0.3) cost[k * COLS + j] += 400; }
        }
      }
    }
    // DP backwards
    for (let j = 0; j < COLS; j++) best[(K - 1) * COLS + j] = cost[(K - 1) * COLS + j];
    for (let k = K - 2; k >= 0; k--) {
      for (let j = 0; j < COLS; j++) {
        const c = cost[k * COLS + j];
        if (c >= INF) { best[k * COLS + j] = INF; continue; }
        let m = INF;
        for (let d = -shift; d <= shift; d++) { const jj = j + d; if (jj < 0 || jj >= COLS) continue; const v2 = best[(k + 1) * COLS + jj]; if (v2 < m) m = v2; }
        best[k * COLS + j] = c + m;
      }
    }
    // walk the best path from the current position
    let j = clamp(Math.round((b.x - X0) / DX), 0, COLS - 1);
    const plan = this.plan; plan.length = 0;
    for (let k = 0; k < K; k++) {
      let bj = j, bv = INF;
      for (let d = -shift; d <= shift; d++) {
        const jj = j + d; if (jj < 0 || jj >= COLS) continue;
        const v2 = best[k * COLS + jj] + Math.abs(d) * 0.02;
        if (v2 < bv) { bv = v2; bj = jj; }
      }
      j = bj; plan.push(X0 + j * DX);
    }
    const look = clamp(Math.round((v * 0.26) / ds), 1, plan.length) - 1;
    this.targetX = plan.length ? plan[look] : 0;
    // jump decision: a jumpable hazard sits on our line shortly ahead
    if (canJump && b.grounded) {
      for (let q = 0; q < hz.length && !this.wantJump; q++) {
        const h = hz[q];
        if (!jumpable(h)) continue;
        const d = h.s - b.s;
        if (d < v * 0.1 || d > v * 0.24) continue;
        if (hazardDist(h, h.s, b.x + b.vx * (d / v), R, t + d / v) < R + 0.4) this.wantJump = true;
      }
    }
  }
}
