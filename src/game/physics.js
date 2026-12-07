// Ball physics in track space. s = arc length, x = lateral offset, h = height of the ball's
// bottom above the track surface. Turns push the ball outward, banking pulls it back in,
// crests can launch it, ramps and pads throw it, holes and edges swallow it.
import { BALL_R as R, GRAVITY, JUMP_V, PAD_V, CENTRIFUGAL } from '../config.js';
import { hazardDist } from '../track/hazards.js';
import { BASE_PITCH, newFrame } from '../track/path.js';
import { zoneDef, zoneIndexAt } from '../world/zones.js';

const SIN_BASE = Math.sin(BASE_PITCH);

export class BallBody {
  constructor(track) {
    this.track = track;
    this.f = newFrame();
    this.events = [];
    this.near = new Map();
    this.wp = { x: 0, y: 0, z: 0 }; this.wv = { x: 0, y: 0, z: 0 };
    this.shield = 0; this.overdrive = 0;
    this.reset(0, 0, 10);
  }
  reset(s, x = 0, v) {
    this.s = s; this.x = x; this.h = 0;
    this.vs = v ?? this.track.vExp(s);
    this.vx = 0; this.vh = 0;
    this.grounded = true; this.state = 'roll';
    this.airTime = 0; this.boostT = 0; this.jumpCd = 0; this.coyote = 0; this.lastPad = 0;
    this.ghostT = 0; this.fallT = 0; this.groundH = 0; this.stuck = false;
    this.near.clear();
    this.events.length = 0;
  }
  emit(type, data) { this.events.push(Object.assign({ type }, data)); }
  gravity() { return GRAVITY * (zoneDef(zoneIndexAt(this.s), this.track.seed).mods.gravityMul || 1); }

  step(dt, inp, t, o) {
    if (this.state === 'fall') return this.stepFall(dt);
    if (this.state !== 'roll') return;
    const tr = this.track, f = tr.frame(this.s, this.f);
    const g = this.gravity(), p = f.pitch, cp = Math.cos(p);

    // longitudinal: tends to the mode's target speed, steeper slopes add pace
    const vT = tr.vExp(this.s) * (o.speedMul || 1);
    let a = (vT - this.vs) * (this.vs > vT ? 0.7 : 0.32) + g * (Math.sin(p) - SIN_BASE) * 0.75;
    if (this.boostT > 0) { a += 22; this.boostT -= dt; }
    if (this.overdrive > 0) a += (vT * 1.25 - this.vs) * 0.8;
    if (!this.grounded) a *= 0.6;
    this.vs = Math.max(this.stuck ? 0 : 6, Math.min(this.vs + a * dt, vT * 1.7 + 25));

    // lateral: steering response + centrifugal drift + banking
    const latMax = (8.5 + this.vs * 0.09) * (o.sens || 1);
    const resp = this.grounded ? 10 : 3.2;
    this.vx += (inp.steer * latMax - this.vx) * (1 - Math.exp(-resp * dt));
    const cent = f.yawRate * this.vs * this.vs * CENTRIFUGAL;
    const bankG = -g * cp * Math.sin(f.bank);
    this.vx += (cent + bankG) * dt * (this.grounded ? 1 : 0.5);
    const xPrev = this.x;
    this.x += this.vx * dt;

    // along the track (inside line of a turn covers ground faster)
    const sPrev = this.s;
    this.s += (this.vs * dt) / Math.max(0.6, 1 + f.yawRate * this.x);

    // tunnel walls
    const bp = tr.bumperAt(this.s);
    if (bp) {
      if (this.x < bp.xl + R) { this.x = bp.xl + R; if (this.vx < -1.5) this.emit('bump', { v: -this.vx }); this.vx = Math.abs(this.vx) * 0.45; }
      else if (this.x > bp.xr - R) { this.x = bp.xr - R; if (this.vx > 1.5) this.emit('bump', { v: this.vx }); this.vx = -Math.abs(this.vx) * 0.45; }
    }

    // vertical
    this.jumpCd -= dt; this.coyote -= dt;
    let gr = tr.groundAt(this.s, this.x);
    if (this.grounded) {
      if (!gr) { this.grounded = false; this.coyote = 0.12; }
      else {
        const nAcc = g * cp - this.vs * this.vs * f.pitchRate;
        if (gr.h < this.h - 0.15 || nAcc < 0) { this.grounded = false; this.coyote = 0.1; }
        else if (gr.h > this.h + 0.4) { this.s = sPrev; this.vs = Math.max(4, this.vs * 0.3); this.emit('bump', { v: 10 }); }
        else { this.h = gr.h; this.vh = this.vs * gr.slope; this.onTile(gr, g); }
      }
    }
    if (o.canJump && inp.jump && this.jumpCd <= 0 && (this.grounded || this.coyote > 0)) {
      this.vh = Math.max(this.vh, 0) + JUMP_V * Math.sqrt(g / GRAVITY);
      this.grounded = false; this.coyote = 0; this.jumpCd = 0.35; this.airTime = 0;
      this.emit('jump');
    }
    if (!this.grounded) {
      this.vh += (-g * cp + this.vs * this.vs * f.pitchRate) * dt;
      this.h += this.vh * dt;
      this.airTime += dt;
      gr = tr.groundAt(this.s, this.x);
      if (gr && this.h <= gr.h) {
        if (this.h >= gr.h - 0.35 && this.vh <= 0.5) {
          const impact = -this.vh;
          this.h = gr.h;
          if (impact > 11) { this.vh = impact * 0.16; this.emit('land', { impact, air: this.airTime, bounce: true }); }
          else { this.vh = 0; this.grounded = true; if (impact > 2 || this.airTime > 0.25) this.emit('land', { impact, air: this.airTime }); this.airTime = 0; this.onTile(gr, g); }
        } else if (this.h > gr.h - 1.3) {
          // hit the side / front face of a tile from below: knocked back into the void
          if (sPrev < gr.tile.s0) { this.s = gr.tile.s0 - 0.02; this.vs = this.stuck ? 0 : Math.min(this.vs * 0.2, 4); }
          else { this.x = xPrev; this.vx = -this.vx * 0.3; }
          if (!this.stuck) this.emit('bump', { v: 12, face: true });
          this.stuck = true;
        }
      }
      if ((!gr || this.h < gr.h - 1.3) && this.h < -1.4) return this.startFall();
    }
    this.groundH = gr ? gr.h : null;

    // hazards
    if (this.ghostT > 0) this.ghostT -= dt;
    else {
      let hit = null;
      const cy = this.h + R;
      tr.forHazards(this.s - 3, this.s + 3, hz => {
        if (hz.dead || hit) return;
        const d = hazardDist(hz, this.s, this.x, cy, t);
        if (d < R * 0.82) hit = hz;
        else if (d < R + 1.1) { const m = this.near.get(hz); if (m === undefined || d < m) this.near.set(hz, d); }
      });
      if (hit) {
        this.near.delete(hit);
        if (this.overdrive > 0) { hit.dead = true; this.emit('smash', { hz: hit }); }
        else if (this.shield > 0) { this.shield--; hit.dead = true; this.vs *= 0.85; this.ghostT = 0.6; this.emit('shield', { hz: hit }); }
        else { this.state = 'dead'; this.emit('crash', { hz: hit }); return; }
      }
    }
    for (const [hz, d] of this.near) {
      if (this.s > hz.sMax + 1.2) {
        this.near.delete(hz);
        if (!hz.dead && d < R + 0.75) this.emit('near', { d, side: Math.sign((hz.x ?? 0) - this.x) || 1, hz });
      }
    }

    // pickups
    if (o.collect) {
      const rad = o.magnet ? 7 : 1.35;
      tr.forPickups(this.s - 1.5, this.s + rad + 0.5, pk => {
        if (pk.taken) return;
        const ds = pk.s - this.s, dx = pk.x - this.x, dy = pk.y - (this.h + R);
        const rr = pk.type === 'shard' ? rad : 1.6;
        if (ds * ds + dx * dx + dy * dy < rr * rr) { pk.taken = true; this.emit('pick', { pk }); }
      });
    }
  }

  onTile(gr, g) {
    const t = gr.tile;
    if (t.kind === 'boost' && this.lastPad !== t.id) { this.lastPad = t.id; this.boostT = 0.6; this.emit('boost'); }
    else if (t.kind === 'jump' && this.lastPad !== t.id) {
      this.lastPad = t.id; this.vh = PAD_V * Math.sqrt(g / GRAVITY); this.grounded = false; this.airTime = 0; this.emit('pad');
    }
  }

  startFall() {
    const f = this.track.frame(this.s, this.f);
    const hh = this.h + R;
    this.wp.x = f.px + f.rx * this.x + f.ux * hh; this.wp.y = f.py + f.ry * this.x + f.uy * hh; this.wp.z = f.pz + f.rz * this.x + f.uz * hh;
    this.wv.x = f.tx * this.vs + f.rx * this.vx + f.ux * this.vh;
    this.wv.y = f.ty * this.vs + f.ry * this.vx + f.uy * this.vh;
    this.wv.z = f.tz * this.vs + f.rz * this.vx + f.uz * this.vh;
    this.state = 'fall'; this.fallT = 0;
    this.emit('fall');
  }
  stepFall(dt) {
    this.fallT += dt;
    this.wv.y -= 34 * dt;
    const k = Math.exp(-0.25 * dt);
    this.wv.x *= k; this.wv.z *= k;
    this.wp.x += this.wv.x * dt; this.wp.y += this.wv.y * dt; this.wp.z += this.wv.z * dt;
  }
  // world-space centre of the ball
  worldPos(out) {
    if (this.state === 'fall') { out.x = this.wp.x; out.y = this.wp.y; out.z = this.wp.z; return out; }
    return this.track.point(this.s, this.x, this.h + R, out);
  }
}
