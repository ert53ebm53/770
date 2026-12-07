// A run / race: owns the track, racers (local humans, AI rivals, remote players, ghosts),
// the race clock (locked to the music: 140 BPM), scoring, deaths/respawns, zone progression
// and the UI feed. Rendering reads views(); the HUD reads hud(i); the app drains feed.
import * as THREE from 'three';
import { Track } from '../track/track.js';
import { BallBody } from './physics.js';
import { AIController, SKILLS } from './ai.js';
import { BallView, RACER_COLORS } from '../world/ball.js';
import { ChaseCam, CineCam } from './camera.js';
import { RNG, hashString } from '../core/rng.js';
import { zoneDef, zoneIndexAt, zoneStart } from '../world/zones.js';
import { S0, ZONE_LEN, BALL_R } from '../config.js';
import { clamp } from '../core/mathx.js';

export const BPS = 140 / 60;
const COUNT_BEATS = 6;
const SUB = 1 / 120;
const NOIN = { steer: 0, jump: false };
const _p = new THREE.Vector3(), _q = new THREE.Vector3(), _n = new THREE.Vector3();
const PU = {
  shield: { name: 'SHIELD', col: '#3ee8ff' }, magnet: { name: 'MAGNET', col: '#ff3b6b' },
  overdrive: { name: 'OVERDRIVE', col: '#ff9a1f' }, slowmo: { name: 'SLOW-MO', col: '#b07bff' }, time: { name: '+2 S', col: '#39ff88' },
};

// stand-in body for remote players and ghosts (positions come from outside)
export class ProxyBody {
  constructor(track) {
    this.track = track; this.s = 0; this.x = 0; this.h = 0; this.vs = 0; this.vx = 0; this.vh = 0;
    this.state = 'roll'; this.grounded = true; this.shield = 0; this.ghostT = 0; this.overdrive = 0; this.boostT = 0;
    this.wp = { x: 0, y: 0, z: 0 }; this.wv = { x: 0, y: 0, z: 0 }; this.fallT = 0; this.events = [];
  }
  worldPos(out) {
    if (this.state === 'fall') { out.x = this.wp.x; out.y = this.wp.y; out.z = this.wp.z; return out; }
    return this.track.point(this.s, this.x, this.h + BALL_R, out);
  }
  gravity() { return 24; }
}

export class Racer {
  constructor(ses, o, idx) {
    const tr = ses.track;
    this.idx = idx; this.id = o.id ?? `r${idx}`; this.name = o.name || `RACER ${idx + 1}`;
    this.kind = o.kind; this.color = o.color || RACER_COLORS[idx % 4]; this.skin = o.skin || 'core';
    this.local = o.kind === 'human';
    this.sim = o.kind === 'human' || o.kind === 'ai';
    this.body = this.sim ? new BallBody(tr) : new ProxyBody(tr);
    this.input = o.input || null; this.sens = o.sens || 1;
    this.ai = o.kind === 'ai' ? new AIController(this.body, SKILLS[o.skill] || SKILLS.pro, new RNG(hashString(`ai:${ses.seed}:${idx}`)), { racing: !!ses.mode.race }) : null;
    this.skill = o.skill || null;
    this.ghost = o.ghost || null; // recorded data for kind 'ghost'
    this.score = 0; this.maxS = 0; this.combo = 0; this.comboT = 0; this.mult = 1; this.best = 0;
    this.nearN = 0; this.shards = 0; this.smashN = 0; this.airBest = 0; this.maxV = 0; this.deaths = 0;
    this.alive = true; this.dead = false; this.finished = false; this.finishT = 0; this.place = 0;
    this.respawnT = 0; this.deadT = 0; this.magnetT = 0; this.slowT = 0;
    this.zone = 0; this.riserZone = -1; this.timeLeft = ses.mode.timer || 0; this.cpNext = ses.mode.checkpointEvery ? S0 + ses.mode.checkpointEvery : Infinity;
    this.autopilot = null; this.rec = null; this.view = null; this.cam = null; this.status = '';
    this.net = null; // remote interpolation buffer
  }
  get dist() { return Math.max(0, this.maxS - S0); }
}

export class Session {
  // cfg: { mode, seed, players:[{name,input,skin,sens}], bots:[{name,skill,skin}], remotes:[{id,name,skin,color}],
  //        ghost, attract, net, startS, camPreset }
  constructor(app, cfg) {
    this.app = app; this.cfg = cfg; this.mode = cfg.mode;
    this.seed = cfg.seed >>> 0;
    this.track = new Track(this.seed, this.mode);
    this.world = app.world;
    this.world.setTrack(this.track);
    this.feed = [];
    this.t = -COUNT_BEATS / BPS;
    this.state = cfg.attract ? 'run' : 'countdown';
    if (cfg.attract) this.t = 0;
    this.lastCount = 4; this.paused = false;
    this.timeScale = 1; this.deathSlowT = 0; this.overT = -1; this.over = false; this.result = null;
    this.finishCount = 0; this.firstFinishT = -1;
    this.flash = 0;
    this.racers = []; this.humans = [];
    const startS = cfg.startS || 10;
    const all = [];
    (cfg.players || []).forEach(p => all.push(Object.assign({ kind: 'human' }, p)));
    (cfg.remotes || []).forEach(p => all.push(Object.assign({ kind: 'remote' }, p)));
    (cfg.bots || []).forEach(p => all.push(Object.assign({ kind: 'ai' }, p)));
    if (cfg.ghost) all.push({ kind: 'ghost', name: cfg.ghost.name || 'GHOST', ghost: cfg.ghost, skin: cfg.ghost.skin || 'core', color: '#ffffff' });
    const n = all.filter(o => o.kind !== 'ghost').length;
    const lanes = n <= 1 ? [0] : n === 2 ? [-1.2, 1.2] : n === 3 ? [-2, 0, 2] : [-2.7, -0.9, 0.9, 2.7];
    let li = 0;
    all.forEach((o, i) => {
      if (!o.color) o.color = RACER_COLORS[(o.slot ?? i) % 4];
      const r = new Racer(this, o, i);
      const lane = o.kind === 'ghost' ? 0 : lanes[(o.lane ?? li++) % lanes.length];
      const v0 = this.mode.race ? 8 : this.track.vExp(startS);
      r.body.reset ? r.body.reset(startS, lane, v0) : Object.assign(r.body, { s: startS, x: lane });
      r.maxS = startS;
      r.view = new BallView(this.world.scene, { skin: r.skin, color: r.color, ghost: o.kind === 'ghost' });
      if (r.local) { r.cam = new ChaseCam(); r.cam.setPreset(cfg.camPreset || 'chase'); r.cam.shakeScale = cfg.shake === false ? 0 : 1; r.rec = { s: [], x: [], h: [], st: [], next: 0 }; this.humans.push(r); }
      // with several racers on track, default-skinned balls keep their racer colour so they stay distinguishable
      if (n > 1 && o.kind !== 'ghost') r.skinFixed = true;
      this.racers.push(r);
    });
    this.cine = cfg.attract || !this.humans.length ? new CineCam() : null;
    this.spec = this.humans.length === 3 ? new CineCam() : null;
    this.primary = this.humans[0] || this.racers[0];
    this.world.buildAll(this.racers.map(r => r.body.s));
    this.zoneShown = -1;
    if (!cfg.attract) this.push({ type: 'zone', zone: zoneDef(0, this.seed), view: -1, first: true });
  }
  push(e) { this.feed.push(e); }
  audio() { return this.app.audio; }
  sfx(name, p, r) {
    const a = this.app.audio;
    if (!a || this.cfg.attract) return;
    if (r && !r.local) {
      // rivals: attenuate by distance to the primary camera
      const cam = this.primary && this.primary.cam ? this.primary.cam.cam : null;
      if (!cam) return;
      r.body.worldPos(_p);
      const d = _p.distanceTo(cam.position);
      if (d > 70) return;
      if (name !== 'crash' && name !== 'smash' && name !== 'land' && name !== 'jump' && name !== 'pad') return;
      p = Object.assign({}, p, { big: Math.max(0.15, 1 - d / 70) * 0.7 });
    }
    a.play(name, p);
  }

  // ---------------- main update (real dt) ----------------
  update(rdt) {
    rdt = Math.min(rdt, 0.05);
    if (this.paused) { this.syncMusic(0); return; }
    // time scale: death slow-mo, slow-mo power-up
    let ts = 1;
    if (this.deathSlowT > 0) { this.deathSlowT -= rdt; ts = 0.3; }
    else if (this.humans.length === 1 && this.humans[0].slowT > 0) ts = 0.62;
    this.timeScale += (ts - this.timeScale) * Math.min(1, rdt * 10);
    const dt = rdt * this.timeScale;

    if (this.state === 'countdown') {
      this.t += dt;
      const n = Math.ceil((-this.t * BPS) / 2 - 1e-6);
      if (n !== this.lastCount && n >= 1 && n <= 3) { this.lastCount = n; this.push({ type: 'count', n }); this.sfx('count', { n }); }
      if (this.t >= 0) {
        this.state = 'run'; this.push({ type: 'count', n: 0 }); this.sfx('count', { n: 0 });
        for (const r of this.racers) if (this.mode.race && r.body.vs < 9) r.body.vs = 12;
      }
    } else if (this.state === 'run' || this.state === 'ending') {
      const steps = Math.max(1, Math.ceil(dt / SUB)), h = dt / steps;
      for (let k = 0; k < steps; k++) {
        const tt = this.t + h * (k + 1);
        for (const r of this.racers) this.stepRacer(r, h, tt);
      }
      this.t += dt;
      for (const r of this.racers) this.frameRacer(r, dt, rdt);
      this.checkEnd(rdt);
    }
    if (this.cfg.net) this.cfg.net.update(this, rdt);
    // remotes & ghosts
    for (const r of this.racers) {
      if (r.kind === 'ghost') this.playGhost(r);
      else if (r.kind === 'remote' && this.cfg.net) this.cfg.net.applyRemote(this, r);
    }
    // visuals
    for (const r of this.racers) r.view.update(rdt, r.body, this.track);
    for (const r of this.humans) {
      const target = this.spectateTarget(r);
      r.cam.update(rdt, target.body, this.track, r.input && !r.dead ? r.lastSteer || 0 : 0, r.slowT > 0 ? 1 : 0);
    }
    if (this.cine) this.cine.update(rdt, this.leader().body, this.track);
    if (this.spec) this.spec.update(rdt, this.leader().body, this.track);
    this.flash = Math.max(0, this.flash - rdt * 3);
    this.syncMusic(this.timeScale);
    // audio beds follow the primary human
    const a = this.app.audio;
    if (a && !this.cfg.attract) {
      const r = this.primary;
      if (r && r.local && this.state !== 'countdown') a.beds_update({ v: r.body.vs, grounded: r.body.grounded, alive: !r.dead && r.body.state === 'roll', overdrive: r.body.overdrive > 0, boost: r.body.boostT > 0 });
      else a.silenceBeds();
    }
  }
  syncMusic(scale) {
    const a = this.app.audio;
    if (!a || !a.music || this.cfg.attract) return;
    if (this.mode.music === 'zen') a.music.setClock(this.t * BPS / 2, scale * BPS / 2);
    else a.music.setClock(this.t * BPS, scale * BPS);
  }
  leader() {
    let best = null;
    for (const r of this.racers) { if (r.kind === 'ghost') continue; if (!best || (r.alive && !best.alive) || (r.alive === best.alive && r.body.s > best.body.s)) best = r; }
    return best || this.racers[0];
  }
  spectateTarget(r) {
    if (!r.dead || this.mode.respawn) return r;
    if (r.deadT < 2.2) return r;
    const l = this.leader();
    return l.alive ? l : r;
  }

  stepRacer(r, h, t) {
    if (!r.sim) return;
    const b = r.body;
    if (b.state === 'roll') {
      let inp = NOIN;
      if (r.ai) inp = r.ai.update(h, t, this.mode.jump);
      else if (r.autopilot) inp = r.autopilot.update(h, t, this.mode.jump);
      else if (r.input && !r.dead) { inp = r.input.read(); r.lastSteer = inp.steer; }
      b.step(h, inp, t, { canJump: this.mode.jump, collect: r.local && this.mode.pickups && !r.finished, magnet: r.magnetT > 0, sens: r.sens });
    } else if (b.state === 'fall') b.step(h, NOIN, t, {});
    if (b.events.length) { for (const e of b.events) this.onEvent(r, e); b.events.length = 0; }
  }

  // ---------------- events from physics ----------------
  onEvent(r, e) {
    const b = r.body, fx = this.world.fx;
    const vis = !this.cfg.attract || true;
    switch (e.type) {
      case 'jump': this.sfx('jump', {}, r); break;
      case 'pad': this.sfx('pad', {}, r); if (vis) { b.worldPos(_p); fx.burst(_p, 18, { color: new THREE.Color(0.3, 1.2, 1.6), speed: 6, life: 0.4, size: 0.15 }); } break;
      case 'boost': this.sfx('boost', {}, r); if (r.cam) r.cam.addKick(8); break;
      case 'land':
        this.sfx('land', { impact: e.impact }, r);
        if (r.cam && e.impact > 7) r.cam.addShake(Math.min(0.6, e.impact / 30));
        if (e.impact > 9) { b.worldPos(_p); fx.burst(_p, 10, { color: new THREE.Color(r.color), speed: 5, life: 0.35, size: 0.12, grav: 10 }); }
        if (r.local && e.air > 0.9 && !e.bounce) this.award(r, Math.round(e.air * 40), `AIR ${e.air.toFixed(1)}s`, '#9ff6ff');
        r.airBest = Math.max(r.airBest, e.air || 0);
        break;
      case 'bump':
        this.sfx('bump', { v: e.v }, r);
        if (r.cam) r.cam.addShake(0.5);
        break;
      case 'near':
        if (!r.local) break;
        r.nearN++;
        {
          const razor = e.d < BALL_R + 0.3;
          this.award(r, razor ? 100 : 50, razor ? 'RAZOR' : 'NEAR MISS', razor ? '#ff3bd4' : '#ffffff');
          this.sfx('near', { side: e.side, combo: r.combo });
          if (r.cam) r.cam.addKick(2);
        }
        break;
      case 'pick': this.onPickup(r, e.pk); break;
      case 'smash':
        r.smashN++;
        b.worldPos(_p); fx.smash(_p, this.world.envs[0].hazard.clone().multiplyScalar(2), _q.set(0, 0, 0));
        this.world.hazardDestroyed(e.hz);
        this.sfx('smash', {}, r);
        if (r.local) this.award(r, 150, 'SMASH', '#ff9a1f');
        if (r.cam) r.cam.addShake(0.4);
        break;
      case 'shield':
        b.worldPos(_p); fx.smash(_p, new THREE.Color(0.3, 1.4, 2), null);
        fx.ring(_p, this.upAt(b), new THREE.Color(0.3, 1.2, 1.6), 5, 0.4);
        this.world.hazardDestroyed(e.hz);
        this.sfx('shield', {}, r);
        if (r.local) this.pop(r, 'SHIELD BROKEN', '#3ee8ff');
        if (r.cam) r.cam.addShake(0.7);
        break;
      case 'crash': this.onDeath(r, 'crash', e); break;
      case 'fall': this.sfx('fall', {}, r); if (r.cam) r.cam.addShake(0.2); r.fallPending = true; break;
    }
  }
  upAt(b) { const f = this.track.frame(Math.max(0, b.s), b.f || undefined); return _n.set(f.ux, f.uy, f.uz); }

  onPickup(r, pk) {
    this.world.pickupTaken(pk);
    const b = r.body; b.worldPos(_p);
    const col = new THREE.Color(pk.type === 'shard' ? this.world.envs[0].accent : PU[pk.type].col);
    this.world.fx.pickup(_p, col, this.upAt(b));
    if (pk.type === 'shard') { r.shards++; this.award(r, 10, null); this.sfx('shard', { combo: r.combo }); return; }
    this.sfx('power', { type: pk.type });
    switch (pk.type) {
      case 'shield': b.shield = Math.min(2, b.shield + 1); break;
      case 'magnet': r.magnetT = 8; break;
      case 'overdrive': b.overdrive = 5; this.sfx('overdrive'); if (r.cam) r.cam.addKick(10); break;
      case 'slowmo': r.slowT = 5; this.sfx('slowmo'); break;
      case 'time': r.timeLeft += 2; break;
    }
    this.pop(r, PU[pk.type].name, PU[pk.type].col, true);
  }

  award(r, pts, label, color) {
    if (!r.local) return;
    if (this.mode.combo) { r.combo++; r.comboT = 2.6; r.mult = Math.min(8, 1 + Math.floor(r.combo / 4)); if (r.combo % 4 === 0 && r.combo > 0) this.sfx('combo', { level: r.mult }); }
    const got = Math.round(pts * (this.mode.combo ? r.mult : 1) * (this.mode.scoreMul || 1));
    r.score += got;
    if (label) this.push({ type: 'pop', view: this.humans.indexOf(r), text: label, pts: got, color: color || '#fff' });
  }
  pop(r, text, color, big) { if (r.local) this.push({ type: 'pop', view: this.humans.indexOf(r), text, color, big: !!big }); }

  onDeath(r, how) {
    if (r.dead) return;
    const b = r.body, fx = this.world.fx;
    r.dead = true; r.deadT = 0; r.deaths++; r.combo = 0; r.mult = 1; r.comboT = 0;
    r.deathS = b.s;
    if (how === 'crash') {
      b.worldPos(_p);
      const vel = new THREE.Vector3();
      const f = this.track.frame(Math.max(0, b.s));
      vel.set(f.tx, f.ty, f.tz).multiplyScalar(b.vs * 0.6);
      fx.explode(_p, new THREE.Color(r.color).multiplyScalar(1.6), vel, _n.set(f.ux, f.uy, f.uz));
      this.sfx('crash', { big: 1 }, r);
      if (r.cam) r.cam.addShake(1.4);
      if (r.local) this.flash = Math.max(this.flash, 0.5);
    }
    if (this.mode.respawn || this.cfg.attract) {
      r.respawnT = how === 'crash' ? 1.1 : 0.4;
      if (this.mode.timer && r.local) { r.timeLeft -= 4; this.pop(r, '-4 S', '#ff3b6b', true); }
    } else {
      r.alive = false;
      if (r.local && this.humans.length === 1) {
        this.deathSlowT = how === 'crash' ? 0.9 : 0.4;
        if (this.app.audio && this.app.audio.music) this.app.audio.music.duck(true);
        this.overT = how === 'crash' ? 1.5 : 1.0;
      } else if (r.local) this.pop(r, 'ELIMINATED', '#ff3b6b', true);
      if (!r.local && !this.cfg.attract) this.push({ type: 'elim', name: r.name, color: r.color });
    }
  }

  respawn(r) {
    const base = Math.max(S0, (r.deathS || r.body.s) - 25);
    const sp = this.track.safeSpot(base);
    r.body.reset(sp.s, sp.x, this.track.vExp(sp.s) * 0.7);
    r.body.ghostT = 1.5;
    r.dead = false; r.fallPending = false;
    r.view.resetTrail();
    if (r.cam) r.cam.snap();
  }

  // per frame bookkeeping (dt = scaled, rdt = real)
  frameRacer(r, dt, rdt) {
    const b = r.body;
    if (!r.sim) return;
    if (b.state === 'fall' && !r.dead && b.fallT > (this.mode.respawn ? 0.9 : 1.0)) this.onDeath(r, 'fall');
    if (r.dead) {
      r.deadT += rdt;
      if ((this.mode.respawn || this.cfg.attract) && r.respawnT > 0) { r.respawnT -= dt; if (r.respawnT <= 0) this.respawn(r); }
      return;
    }
    // powerups / combo timers
    if (b.overdrive > 0) b.overdrive = Math.max(0, b.overdrive - dt);
    if (r.magnetT > 0) r.magnetT -= dt;
    if (r.slowT > 0) r.slowT -= rdt;
    if (r.comboT > 0) { r.comboT -= dt; if (r.comboT <= 0) { if (r.combo >= 4 && r.local) this.push({ type: 'pop', view: this.humans.indexOf(r), text: `COMBO x${r.mult} ENDED`, color: '#9aa', small: true }); r.combo = 0; r.mult = 1; } }
    r.maxV = Math.max(r.maxV, b.vs);
    // distance score
    if (b.s > r.maxS) {
      const d = b.s - r.maxS;
      r.maxS = b.s;
      if (r.local || this.mode.race) r.score += d * (this.mode.scoreMul || 1);
    }
    // zones
    const zi = zoneIndexAt(b.s);
    if (zi > r.zone) {
      r.zone = zi;
      const z = zoneDef(zi, this.seed);
      if (r.local) {
        this.push({ type: 'zone', zone: z, view: this.humans.indexOf(r) });
        this.sfx('gate', { big: 1 });
        if (r === this.primary || r === this.leadHuman()) { const m = this.app.audio && this.app.audio.music; if (m) { m.zone(zi); m.setIntensity(Math.min(3, 1 + Math.floor((zi + 1) / 2))); } }
        b.worldPos(_p);
        this.world.fx.ring(_p, this.upAt(b), z.c.accent, 14, 0.8, 1.2);
        this.world.fx.burst(_p, 60, { color: z.c.accent.clone().multiplyScalar(1.5), speed: 16, life: 0.8, size: 0.22, grav: 0, drag: 2 });
        this.flash = Math.max(this.flash, 0.35);
        if (r.cam) r.cam.addKick(6);
        if (this.mode.timer) { const bonus = Math.max(6, 14 - zi); r.timeLeft += bonus; this.pop(r, `+${bonus} S`, '#39ff88', true); }
      }
    }
    // pre-gate riser
    if (r.local && (r === this.leadHuman())) {
      const gate = zoneStart(r.zone + 1);
      const tt = (gate - b.s) / Math.max(5, b.vs);
      if (tt < 1.9 && tt > 0.4 && r.riserZone !== r.zone + 1) {
        r.riserZone = r.zone + 1;
        this.sfx('riser', { dur: tt });
        const m = this.app.audio && this.app.audio.music; if (m) m.fill();
      }
    }
    // time attack checkpoints & clock
    if (this.mode.timer && r.local) {
      if (b.s >= r.cpNext) {
        r.cpNext += this.mode.checkpointEvery;
        if ((r.cpNext - this.mode.checkpointEvery - S0) % ZONE_LEN !== 0) { const bonus = Math.max(5, 11 - r.zone); r.timeLeft += bonus; this.pop(r, `CHECKPOINT +${bonus} S`, '#39ff88', true); this.sfx('checkpoint'); }
      }
      r.timeLeft -= dt;
      if (r.timeLeft <= 0 && r.alive) {
        r.timeLeft = 0; r.alive = false; r.dead = true; r.status = 'TIME UP';
        this.pop(r, 'TIME UP', '#ff3b6b', true);
        if (this.humans.length === 1) { this.overT = 1.2; this.deathSlowT = 0.6; const m = this.app.audio && this.app.audio.music; if (m) m.duck(true); }
      }
    }
    // race finish
    if (this.mode.finish && !r.finished && b.s >= S0 + this.mode.finish) {
      r.finished = true; r.finishT = this.t; r.place = ++this.finishCount;
      if (this.firstFinishT < 0) this.firstFinishT = this.t;
      if (r.local) {
        this.push({ type: 'finish', view: this.humans.indexOf(r), place: r.place, time: r.finishT });
        this.sfx('finish');
        r.autopilot = new AIController(b, SKILLS.cine, new RNG(5), { racing: false });
      } else if (!this.cfg.attract) this.push({ type: 'rivalFinish', name: r.name, color: r.color, place: r.place });
    }
    // ghost recording (10 Hz)
    if (r.rec && this.t >= r.rec.next) {
      r.rec.next = this.t + 0.1;
      r.rec.s.push(Math.round(b.s * 100) / 100); r.rec.x.push(Math.round(b.x * 100) / 100); r.rec.h.push(Math.round(b.h * 100) / 100); r.rec.st.push(b.state === 'roll' ? 0 : 1);
    }
  }
  leadHuman() { let l = null; for (const h of this.humans) if (!l || h.body.s > l.body.s) l = h; return l; }

  playGhost(r) {
    const g = r.ghost, i = this.t / 0.1;
    const n = g.s.length;
    if (!n || i < 0) { r.body.s = g.s[0] || 10; r.body.x = g.x[0] || 0; r.body.h = 0; return; }
    const k = Math.min(n - 2, Math.floor(i)), u = clamp(i - k, 0, 1);
    if (i >= n - 1 || g.st[Math.min(n - 1, Math.ceil(i))]) { r.view.setVisible(false); r.dead = true; return; }
    r.body.s = g.s[k] + (g.s[k + 1] - g.s[k]) * u; r.body.x = g.x[k] + (g.x[k + 1] - g.x[k]) * u; r.body.h = g.h[k] + (g.h[k + 1] - g.h[k]) * u;
    r.body.vs = (g.s[k + 1] - g.s[k]) / 0.1;
    r.maxS = Math.max(r.maxS, r.body.s);
  }

  checkEnd(rdt) {
    if (this.over || this.cfg.attract) return;
    if (this.overT > 0) { this.overT -= rdt; if (this.overT <= 0) this.end(); return; }
    const H = this.humans;
    if (!H.length) return;
    if (this.mode.race) {
      const rivals = this.racers.filter(r => r.kind !== 'ghost');
      if (this.mode.survival) {
        const alive = rivals.filter(r => r.alive);
        const humansAlive = H.filter(r => r.alive);
        if (!humansAlive.length || (alive.length <= 1 && rivals.length > 1)) { this.state = 'ending'; this.overT = 1.6; if (alive.length === 1) alive[0].winner = true; }
      } else {
        const allDone = H.every(r => r.finished);
        if (allDone) { this.state = 'ending'; this.overT = 2.2; }
        else if (this.firstFinishT >= 0 && this.t - this.firstFinishT > 30) { this.state = 'ending'; this.overT = 0.5; }
      }
    } else if (H.every(r => !r.alive)) { if (this.overT < 0) this.overT = 0.8; }
  }

  end() {
    if (this.over) return;
    this.over = true; this.state = 'over';
    const list = this.racers.filter(r => r.kind !== 'ghost');
    // placing
    if (this.mode.race) {
      const fin = list.filter(r => r.finished).sort((a, b) => a.finishT - b.finishT);
      const rest = list.filter(r => !r.finished).sort((a, b) => (b.alive - a.alive) || (b.maxS - a.maxS));
      [...fin, ...rest].forEach((r, i) => { r.place = i + 1; });
    } else {
      [...list].sort((a, b) => b.score - a.score).forEach((r, i) => { r.place = i + 1; });
    }
    this.result = {
      mode: this.mode, seed: this.seed, time: this.t,
      racers: list.map(r => ({
        name: r.name, color: r.color, kind: r.kind, local: r.local, skin: r.skin, place: r.place,
        score: Math.round(r.score), dist: Math.round(r.dist), zone: r.zone, near: r.nearN, shards: r.shards, smash: r.smashN,
        maxV: r.maxV, finished: r.finished, finishT: r.finishT, deaths: r.deaths, air: r.airBest, alive: r.alive, winner: !!r.winner,
        ghost: r.rec ? { s: r.rec.s, x: r.rec.x, h: r.rec.h, st: r.rec.st, name: r.name, skin: r.skin, score: Math.round(r.score) } : null,
      })),
    };
    this.push({ type: 'over', result: this.result });
  }

  // views for rendering: one per local human (+ spectator quad when 3)
  views() {
    if (!this.humans.length) return [{ cam: this.cine, s: this.leader().body.s, racer: this.leader() }];
    const v = this.humans.map(r => ({ cam: r.cam, s: this.spectateTarget(r).body.s, racer: r }));
    if (this.spec) v.push({ cam: this.spec, s: this.leader().body.s, racer: this.leader(), spectator: true });
    return v;
  }
  focus() { return this.racers.filter(r => r.kind !== 'ghost' || !r.dead).map(r => r.body.s); }

  hud(i) {
    const r = this.humans[i];
    if (!r) return null;
    const b = r.body;
    const z = zoneDef(r.zone, this.seed);
    const zp = clamp((b.s - zoneStart(r.zone)) / ZONE_LEN, 0, 1);
    let place = 0, of = 0;
    const field = this.racers.filter(x => x.kind !== 'ghost');
    if (field.length > 1) {
      of = field.length;
      const sorted = [...field].sort((a, c) => (c.finished - a.finished) || (a.finished && c.finished ? a.finishT - c.finishT : 0) || (c.alive - a.alive) || (c.body.s - a.body.s));
      place = sorted.indexOf(r) + 1;
    }
    return {
      score: Math.floor(r.score), dist: Math.floor(r.dist), speed: Math.round(Math.max(0, b.vs) * 3.6), zone: z, zoneP: zp, mult: r.mult, combo: r.combo, comboT: r.comboT,
      shield: b.shield, magnet: Math.max(0, r.magnetT), overdrive: b.overdrive, slow: Math.max(0, r.slowT), time: this.mode.timer ? Math.max(0, r.timeLeft) : null,
      place, of, finished: r.finished, finishT: r.finishT, dead: r.dead, alive: r.alive, respawn: this.mode.respawn && r.dead ? Math.max(0, r.respawnT) : 0,
      progress: this.mode.finish ? clamp((b.s - S0) / this.mode.finish, 0, 1) : null, raceT: Math.max(0, this.t), color: r.color, name: r.name,
    };
  }
  // positions of every racer along the race for the progress bar
  standings() {
    return this.racers.filter(r => r.kind !== 'ghost').map(r => ({ name: r.name, color: r.color, local: r.local, s: r.body.s, p: this.mode.finish ? clamp((r.body.s - S0) / this.mode.finish, 0, 1) : 0, alive: r.alive, finished: r.finished, finishT: r.finishT, dist: Math.max(0, r.maxS - S0), kind: r.kind }));
  }

  setPaused(p) {
    if (this.over || this.cfg.attract) return;
    this.paused = p;
    const m = this.app.audio && this.app.audio.music;
    if (m) m.duck(p, 600);
    if (p && this.app.audio) this.app.audio.silenceBeds();
  }
  dispose() {
    for (const r of this.racers) r.view.dispose();
    if (this.app.audio) this.app.audio.silenceBeds();
  }
}
