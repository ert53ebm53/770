// Owns the 3D scene: streams track sections in/out around every view, animates dynamic hazards
// and pickups, and re-themes sky / fog / mountains / weather per view from the zone blend.
import * as THREE from 'three';
import { TrackMeshes } from './trackmesh.js';
import { Sky } from './sky.js';
import { Weather, WEATHER_MAP } from './weather.js';
import { FX } from './fx.js';
import { G } from './shaders.js';
import { zoneBlend, zoneDef, zoneProgress } from './zones.js';
import { VIEW_AHEAD } from '../config.js';
import { lerp } from '../core/mathx.js';

const COLOR_KEYS = ['floor', 'grid', 'edge', 'side', 'hazard', 'hazardEdge', 'accent', 'top', 'mid', 'horizon', 'bottom', 'fog', 'sun', 'cloud', 'm0', 'm1'];

export function makeEnv() {
  const e = { sunDir: new THREE.Vector3(), weather: {}, zone: 0, zoneB: 0, t: 0 };
  for (const k of COLOR_KEYS) e[k] = new THREE.Color();
  return e;
}

function weatherAt(z, prog) { return prog < 0.5 ? z.weatherA : z.weatherB; }

export class World {
  constructor() {
    this.scene = new THREE.Scene();
    this.meshes = new TrackMeshes();
    this.sky = new Sky(this.scene);
    this.weather = new Weather(this.scene, { thunder: (d, v) => this.onThunder && this.onThunder(d, v) });
    this.fx = new FX(this.scene);
    this.root = new THREE.Group();
    this.scene.add(this.root);
    this.built = new Map();
    this.track = null;
    this.sharedGeos = new Set(Object.values(this.meshes.puGeos));
    this.envs = [makeEnv(), makeEnv(), makeEnv(), makeEnv(), makeEnv()];
    this.onThunder = null;
    this.flash = 0;
  }

  setTrack(track) {
    for (const b of this.built.values()) this.disposeSection(b);
    this.built.clear();
    this.track = track;
    this.fx.clear();
  }

  disposeSection(b) {
    this.root.remove(b.group);
    b.group.traverse(o => {
      if (o.geometry && !this.sharedGeos.has(o.geometry)) o.geometry.dispose();
      const m = o.material;
      if (m && m.userData && m.userData.own) m.dispose();
    });
    b.disposed = true;
  }

  // focus: array of s positions to keep built around
  stream(focus, budget = 2) {
    const tr = this.track;
    if (!tr || !focus.length) return;
    let lo = Infinity, hi = -Infinity;
    for (const s of focus) { lo = Math.min(lo, s); hi = Math.max(hi, s); }
    const keepLo = lo - 70, keepHi = hi + VIEW_AHEAD;
    tr.ensure(keepHi);
    // dispose sections far behind every view
    for (const [i, b] of this.built) {
      if (b.sec.s1 < keepLo - 30 || b.sec.s0 > keepHi + 200) { this.disposeSection(b); this.built.delete(i); }
    }
    // build missing sections: urgent ones (close ahead) without budget
    const want = [];
    for (const sec of tr.sections) {
      if (sec.s1 < keepLo || sec.s0 > keepHi) continue;
      if (this.built.has(sec.i)) continue;
      let d = Infinity;
      for (const s of focus) d = Math.min(d, sec.s0 > s ? sec.s0 - s : sec.s1 < s ? (s - sec.s1) * 2 : 0);
      want.push([d, sec]);
    }
    want.sort((a, b) => a[0] - b[0]);
    let n = 0;
    for (const [d, sec] of want) {
      if (d > 170 && n >= budget) break;
      const b = this.meshes.build(tr, sec);
      this.root.add(b.group);
      this.built.set(sec.i, b);
      n++;
    }
  }

  buildAll(focus) { this.stream(focus, 1e9); }

  // t: race time (hazard clock)
  update(dt, t, focus) {
    const tr = this.track;
    if (tr) {
      let lo = Infinity, hi = -Infinity;
      for (const s of focus) { lo = Math.min(lo, s); hi = Math.max(hi, s); }
      for (const b of this.built.values()) {
        if (b.sec.s1 < lo - 40 || b.sec.s0 > hi + VIEW_AHEAD) continue;
        for (const d of b.dyn) this.meshes.updateDynamic(tr, d, t, b.group.position);
        for (const pk of b.pickups) {
          if (pk.p.taken) { pk.g.visible = false; continue; }
          pk.icon.rotation.y += dt * 2.4; pk.icon.rotation.x = Math.sin(t * 2 + pk.p.s) * 0.4;
          pk.ring.rotation.z += dt * 1.2;
          pk.ring.rotation.y = Math.sin(t * 1.3 + pk.p.s) * 0.5;
        }
      }
    }
    this.fx.update(dt);
    this.sky.mountains.update(dt);
  }

  pickupTaken(pk) {
    if (!this.track) return;
    const sec = this.track.sectionAt(pk.s);
    const b = sec && this.built.get(sec.i);
    if (!b) return;
    if (pk.type === 'shard' && b.shards && pk._inst != null) {
      b.shards.mesh.setMatrixAt(pk._inst, new THREE.Matrix4().makeScale(0, 0, 0));
      b.shards.mesh.instanceMatrix.needsUpdate = true;
    }
    for (const p of b.pickups) if (p.p === pk) p.g.visible = false;
  }

  hazardDestroyed(hz) {
    if (!this.track) return;
    const sec = this.track.sectionAt(hz.s);
    const b = sec && this.built.get(sec.i);
    if (!b) return;
    if (hz.type === 'block' || hz.type === 'pillar' || hz.type === 'hurdle') this.meshes.rebuildHazards(this.track, b);
    else for (const d of b.dyn) if (d.hz === hz && d.static) d.static.visible = false;
  }

  // environment at track position s (zone blend), written into env
  envAt(s, env) {
    const seed = this.track ? this.track.seed : 0;
    const bl = zoneBlend(s, 70, 25);
    const A = zoneDef(bl.a, seed), B = zoneDef(bl.b, seed), t = bl.t;
    for (const k of COLOR_KEYS) env[k].copy(A.c[k]).lerp(B.c[k], t);
    const fa = A.fogDensity * (A.mods.fogMul || 1), fb = B.fogDensity * (B.mods.fogMul || 1);
    env.fogDensity = lerp(fa, fb, t);
    const el = lerp(A.sun.elev, B.sun.elev, t), az = lerp(A.sun.azim, B.sun.azim, t);
    env.sunDir.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)).normalize();
    env.sunSize = lerp(A.sun.size, B.sun.size, t); env.sunGlow = lerp(A.sun.glow, B.sun.glow, t);
    env.stripes = lerp(A.sun.stripes || 0, B.sun.stripes || 0, t); env.planet = lerp(A.sun.planet ? 1 : 0, B.sun.planet ? 1 : 0, t);
    env.stars = lerp(A.stars, B.stars, t); env.aurora = lerp(A.aurora, B.aurora, t); env.clouds = lerp(A.clouds, B.clouds, t); env.nebula = lerp(A.nebula, B.nebula, t);
    env.bloom = lerp(A.bloom || 1, B.bloom || 1, t);
    env.mStyle = t < 0.5 ? A.mStyle : B.mStyle;
    env.mAlpha = 1;
    env.zone = t < 0.5 ? bl.a : bl.b; env.zoneA = bl.a; env.zoneB = bl.b; env.t = t;
    // weather mix
    const w = env.weather; for (const k in w) w[k] = 0;
    const wa = WEATHER_MAP[t < 0.5 ? weatherAt(A, zoneProgress(s)) : weatherAt(B, 0)] || {};
    for (const k in wa) w[k] = (w[k] || 0) + wa[k];
    return env;
  }

  // called once per frame with the primary view's env (weather + mountains are shared)
  applyShared(env, camVel, dt, t) {
    this.sky.mountains.setStyle(env.mStyle, false);
    this.weather.setTargets(env.weather);
    this.weather.setDataColor(env.grid);
    this.weather.setRainColor(env.edge);
    this.weather.update(dt, camVel, t);
  }

  // called before rendering each view
  applyView(env, cam) {
    G.uFogColor.value.copy(env.fog);
    G.uFogDensity.value = env.fogDensity;
    this.sky.apply(env);
    this.sky.follow(cam);
    this.weather.follow(cam);
    G.uFlash.value = Math.max(this.weather.flash, this.flash);
  }
}
