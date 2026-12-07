// Builds render meshes for one track section: floor tiles, glowing edges, static hazards, tunnels,
// gates/arches, roadside pylons, far decor and pickups. Dynamic hazards get their own objects.
import * as THREE from 'three';
import { GeoBuilder, addBox } from './geom.js';
import { floorMaterial, glowMaterial, hazardMaterial, solidMaterial, lineMaterial, membraneMaterial, G } from './shaders.js';
import { lerpZoneColor, zoneDef, zoneIndexAt } from './zones.js';
import { tileHeight } from '../track/track.js';
import { newFrame } from '../track/path.js';
import { RNG, hashString } from '../core/rng.js';
import { moverX, sweeperAngle, crusherBottom, laserOn, laserWarn } from '../track/hazards.js';

const THICK = 0.7, EW = 0.13;
const KIND = { floor: 0, boost: 2, jump: 3, ramp: 4, finish: 5 };
const _f = newFrame(), _f2 = newFrame();
const cA = new THREE.Color(), cB = new THREE.Color(), cC = new THREE.Color(), cD = new THREE.Color();
const PU_COLORS = { shield: '#3ee8ff', magnet: '#ff3b6b', overdrive: '#ff9a1f', slowmo: '#b07bff', time: '#39ff88' };

function arr(c, k = 1) { return [c.r * k, c.g * k, c.b * k]; }

export class TrackMeshes {
  constructor() {
    this.mats = {
      floor: floorMaterial(), glow: glowMaterial({ intensity: 2.6 }), hazard: hazardMaterial(),
      solid: solidMaterial(), line: lineMaterial(1.4), soft: glowMaterial({ intensity: 1.2 }),
    };
    this.mats.floor.side = THREE.DoubleSide;
    this.mats.solid.side = THREE.DoubleSide;
    this.shardGeo = new THREE.OctahedronGeometry(0.34, 0); this.shardGeo.scale(0.8, 1.35, 0.8);
    this.shardMat = new THREE.ShaderMaterial({
      uniforms: { uTime: G.uTime },
      vertexShader: /* glsl */`
        attribute float aPhase; attribute vec3 aTint; uniform float uTime; varying float vShade; varying vec3 vTint;
        void main() {
          vTint = aTint;
          float a = uTime * 2.6 + aPhase;
          vec3 p = vec3(position.x * cos(a) - position.z * sin(a), position.y, position.x * sin(a) + position.z * cos(a));
          p.y += sin(uTime * 3.0 + aPhase) * 0.12;
          vShade = 0.6 + 0.4 * normalize(normal).y;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0);
        }`,
      fragmentShader: /* glsl */`varying float vShade; varying vec3 vTint; void main() { gl_FragColor = vec4(vTint * (1.6 + vShade), 1.0); }`,
    });
    this.decorCache = new Map();
    this.puGeos = {
      ring: new THREE.TorusGeometry(0.75, 0.06, 6, 28),
      shield: new THREE.IcosahedronGeometry(0.42, 0),
      magnet: new THREE.TorusGeometry(0.34, 0.11, 6, 12, Math.PI),
      overdrive: new THREE.ConeGeometry(0.32, 0.8, 4),
      slowmo: new THREE.OctahedronGeometry(0.42, 0),
      time: new THREE.CylinderGeometry(0.38, 0.38, 0.12, 12),
    };
    this.puMats = {};
    for (const k in PU_COLORS) this.puMats[k] = new THREE.MeshBasicMaterial({ color: new THREE.Color(PU_COLORS[k]).multiplyScalar(2.2) });
  }

  build(track, sec) {
    const seed = track.seed;
    const O = track.frame(sec.s0, _f);
    const ox = O.px, oy = O.py, oz = O.pz;
    const group = new THREE.Group();
    group.position.set(ox, oy, oz);
    const out = { group, dyn: [], pickups: [], shards: null, sec };
    const P = (s, x, h, f = _f) => { track.frame(s, f); return [f.px + f.rx * x + f.ux * h - ox, f.py + f.ry * x + f.uy * h - oy, f.pz + f.rz * x + f.uz * h - oz]; };

    // ---------- floor ----------
    const fb = new GeoBuilder({ aUV: 2, aBase: 3, aLine: 3, aKind: 1 });
    const gb = new GeoBuilder({ aCol: 3 });
    const sAlign = Math.floor(sec.s0 / 4) * 4;
    for (const t of sec.tiles) {
      const len = t.s1 - t.s0;
      const n = Math.max(1, Math.ceil(len / 1.0));
      const kind = KIND[t.kind] ?? 0;
      const pad = kind === 2 || kind === 3;
      const cx = (t.xa0 + t.xa1) / 2, cs = (t.s0 + t.s1) / 2;
      let prevL = -1, prevR = -1, prevLb = -1, prevRb = -1, prevE = null;
      for (let i = 0; i <= n; i++) {
        const u = i / n, s = t.s0 + len * u;
        const xl = t.xa0 + (t.xb0 - t.xa0) * u, xr = t.xa1 + (t.xb1 - t.xa1) * u;
        const h = tileHeight(t, u);
        lerpZoneColor('floor', s, seed, cA); lerpZoneColor('grid', s, seed, cB);
        if (t.kind === 'ramp') cB.multiplyScalar(1.6);
        const base = arr(cA), line = arr(cB);
        const uvL = pad ? [xl - cx, s - cs] : [xl, s - sAlign], uvR = pad ? [xr - cx, s - cs] : [xr, s - sAlign];
        const L = fb.v(...P(s, xl, h), { aUV: uvL, aBase: base, aLine: line, aKind: kind });
        const R = fb.v(...P(s, xr, h), { aUV: uvR, aBase: base, aLine: line, aKind: kind });
        // sides
        const sideBase = arr(lerpZoneColor('side', s, seed, cC));
        const Lt = fb.v(...P(s, xl, h), { aUV: [0, s], aBase: sideBase, aLine: line, aKind: 1 });
        const Lb = fb.v(...P(s, xl, h - THICK), { aUV: [1, s], aBase: sideBase, aLine: line, aKind: 1 });
        const Rt = fb.v(...P(s, xr, h), { aUV: [0, s], aBase: sideBase, aLine: line, aKind: 1 });
        const Rb = fb.v(...P(s, xr, h - THICK), { aUV: [1, s], aBase: sideBase, aLine: line, aKind: 1 });
        if (i > 0) {
          fb.quad(prevL, prevR, R, L);
          fb.quad(prevE.Lt, Lt, Lb, prevE.Lb);
          fb.quad(prevE.Rt, prevE.Rb, Rb, Rt);
        }
        // glowing edge strips along both sides
        const ec = pad ? arr(t.kind === 'boost' ? cD.set('#ff9a2a') : cD.set('#3ee8ff')) : arr(lerpZoneColor('edge', s, seed, cD));
        const e1 = gb.v(...P(s, xl, h + 0.012), { aCol: ec }), e2 = gb.v(...P(s, xl + EW, h + 0.012), { aCol: ec });
        const e3 = gb.v(...P(s, xr - EW, h + 0.012), { aCol: ec }), e4 = gb.v(...P(s, xr, h + 0.012), { aCol: ec });
        const e5 = gb.v(...P(s, xl - 0.005, h - 0.02), { aCol: ec }), e6 = gb.v(...P(s, xl - 0.005, h - 0.16), { aCol: ec });
        const e7 = gb.v(...P(s, xr + 0.005, h - 0.02), { aCol: ec }), e8 = gb.v(...P(s, xr + 0.005, h - 0.16), { aCol: ec });
        if (i > 0) {
          gb.quad(prevE.e1, prevE.e2, e2, e1); gb.quad(prevE.e3, prevE.e4, e4, e3);
          gb.quad(prevE.e5, e5, e6, prevE.e6); gb.quad(prevE.e7, prevE.e8, e8, e7);
        }
        prevL = L; prevR = R;
        prevE = { Lt, Lb, Rt, Rb, e1, e2, e3, e4, e5, e6, e7, e8 };
        // caps
        if ((i === 0 && t.cap0) || (i === n && t.cap1)) {
          const sideB = arr(lerpZoneColor('side', s, seed, cC));
          const a = fb.v(...P(s, xl, h), { aUV: [0, s], aBase: sideB, aLine: line, aKind: 1 });
          const b = fb.v(...P(s, xr, h), { aUV: [0, s], aBase: sideB, aLine: line, aKind: 1 });
          const c = fb.v(...P(s, xr, h - THICK), { aUV: [1, s], aBase: sideB, aLine: line, aKind: 1 });
          const d = fb.v(...P(s, xl, h - THICK), { aUV: [1, s], aBase: sideB, aLine: line, aKind: 1 });
          fb.quad(a, b, c, d);
          const ds = i === 0 ? 1 : -1;
          const q1 = gb.v(...P(s, xl, h + 0.013), { aCol: ec }), q2 = gb.v(...P(s, xr, h + 0.013), { aCol: ec });
          const q3 = gb.v(...P(s + ds * EW, xr, h + 0.013), { aCol: ec }), q4 = gb.v(...P(s + ds * EW, xl, h + 0.013), { aCol: ec });
          gb.quad(q1, q2, q3, q4);
          const r1 = gb.v(...P(s, xl, h - 0.02), { aCol: ec }), r2 = gb.v(...P(s, xr, h - 0.02), { aCol: ec });
          const r3 = gb.v(...P(s, xr, h - 0.16), { aCol: ec }), r4 = gb.v(...P(s, xl, h - 0.16), { aCol: ec });
          gb.quad(r1, r2, r3, r4);
        }
      }
    }

    // ---------- tunnel ----------
    if (sec.tunnel) {
      for (const bp of sec.bumpers) {
        const n = Math.max(1, Math.ceil((bp.s1 - bp.s0) / 2));
        let prev = null;
        for (let i = 0; i <= n; i++) {
          const s = bp.s0 + (bp.s1 - bp.s0) * (i / n);
          const sideB = arr(lerpZoneColor('side', s, seed, cC), 1.4), line = arr(lerpZoneColor('grid', s, seed, cB));
          const H = 4.6;
          const v = [
            fb.v(...P(s, bp.xl, 0), { aUV: [1, s], aBase: sideB, aLine: line, aKind: 1 }),
            fb.v(...P(s, bp.xl, H), { aUV: [0, s], aBase: sideB, aLine: line, aKind: 1 }),
            fb.v(...P(s, bp.xr, H), { aUV: [0, s], aBase: sideB, aLine: line, aKind: 1 }),
            fb.v(...P(s, bp.xr, 0), { aUV: [1, s], aBase: sideB, aLine: line, aKind: 1 }),
          ];
          if (prev) { fb.quad(prev[0], v[0], v[1], prev[1]); fb.quad(prev[1], v[1], v[2], prev[2]); fb.quad(prev[2], v[2], v[3], prev[3]); }
          prev = v;
          // light strips along the walls
          const ec = arr(lerpZoneColor('edge', s, seed, cD));
          if (i > 0) {
            const s0 = s - (bp.s1 - bp.s0) / n;
            for (const [x, h0, h1] of [[bp.xl + 0.02, 0.15, 0.3], [bp.xr - 0.02, 0.15, 0.3], [bp.xl + 0.02, 3.6, 3.75], [bp.xr - 0.02, 3.6, 3.75]]) {
              const a = gb.v(...P(s0, x, h0), { aCol: ec }), b = gb.v(...P(s, x, h0), { aCol: ec }), c = gb.v(...P(s, x, h1), { aCol: ec }), d = gb.v(...P(s0, x, h1), { aCol: ec });
              gb.quad(a, b, c, d);
            }
          }
          // ring frames every 8 m
          if (i % 4 === 0) {
            const ac = arr(lerpZoneColor('accent', s, seed, cD), 0.9);
            const pts = [[bp.xl + 0.03, 0], [bp.xl + 0.03, H - 0.03], [bp.xr - 0.03, H - 0.03], [bp.xr - 0.03, 0]];
            for (let k = 0; k < 3; k++) {
              const [x0, y0] = pts[k], [x1, y1] = pts[k + 1];
              const a = gb.v(...P(s, x0, y0), { aCol: ac }), b = gb.v(...P(s, x1, y1), { aCol: ac });
              const c = gb.v(...P(s + 0.25, x1, y1), { aCol: ac }), d = gb.v(...P(s + 0.25, x0, y0), { aCol: ac });
              gb.quad(a, b, c, d);
            }
          }
        }
      }
    }

    // ---------- roadside light posts ----------
    if (!sec.tunnel) {
      const step = 16;
      for (let s = Math.ceil(sec.s0 / step) * step; s < sec.s1; s += step) {
        const ext = track.extentAt(s);
        if (!ext) continue;
        const ec = arr(lerpZoneColor('edge', s, seed, cD), 0.8);
        for (const x of [ext[0] - 0.9, ext[1] + 0.9]) {
          const a = gb.v(...P(s, x - 0.05, -2.2), { aCol: ec }), b = gb.v(...P(s, x + 0.05, -2.2), { aCol: ec });
          const c = gb.v(...P(s, x + 0.05, 1.3), { aCol: ec }), d = gb.v(...P(s, x - 0.05, 1.3), { aCol: ec });
          gb.quad(a, b, c, d);
          const a2 = gb.v(...P(s - 0.05, x, -2.2), { aCol: ec }), b2 = gb.v(...P(s + 0.05, x, -2.2), { aCol: ec });
          const c2 = gb.v(...P(s + 0.05, x, 1.3), { aCol: ec }), d2 = gb.v(...P(s - 0.05, x, 1.3), { aCol: ec });
          gb.quad(a2, b2, c2, d2);
        }
      }
    }

    // ---------- hazards ----------
    const hb = new GeoBuilder({ aFUV: 2, aFSize: 2, aCore: 3, aEdge: 3 });
    for (const hz of sec.hazards) {
      if (hz.dead) continue;
      const core = arr(lerpZoneColor('hazard', hz.s, seed, cA)), edge = arr(lerpZoneColor('hazardEdge', hz.s, seed, cB));
      if (hz.type === 'block' || hz.type === 'pillar' || hz.type === 'hurdle') {
        track.frame(hz.s, _f2);
        const yc = (hz.y0 + hz.y1) / 2;
        const c = [_f2.px + _f2.rx * hz.x + _f2.ux * yc - ox, _f2.py + _f2.ry * hz.x + _f2.uy * yc - oy, _f2.pz + _f2.rz * hz.x + _f2.uz * yc - oz];
        const ax = [_f2.rx, _f2.ry, _f2.rz], ay = [_f2.ux, _f2.uy, _f2.uz];
        const az = [ax[1] * ay[2] - ax[2] * ay[1], ax[2] * ay[0] - ax[0] * ay[2], ax[0] * ay[1] - ax[1] * ay[0]];
        addBox(hb, c, ax, ay, az, hz.w, (hz.y1 - hz.y0) / 2, hz.l, { aCore: core, aEdge: edge });
      } else {
        const d = this.dynamicHazard(track, hz, core, edge, ox, oy, oz);
        for (const ob of d.objs) group.add(ob);
        if (d.static) group.add(d.static);
        out.dyn.push(d);
      }
    }

    // ---------- arches ----------
    for (const ar of sec.arches) this.arch(track, sec, ar, gb, fb, group, ox, oy, oz, P);

    // ---------- pickups ----------
    const shards = sec.pickups.filter(p => p.type === 'shard');
    if (shards.length) {
      const im = new THREE.InstancedMesh(this.shardGeo, this.shardMat, shards.length);
      const ph = new Float32Array(shards.length), tint = new Float32Array(shards.length * 3);
      const m = new THREE.Matrix4();
      shards.forEach((p, i) => {
        const q = P(p.s, p.x, p.y);
        m.makeTranslation(q[0], q[1], q[2]);
        im.setMatrixAt(i, p.taken ? m.makeScale(0, 0, 0) : m);
        ph[i] = (p.s * 0.7) % 6.28;
        lerpZoneColor('accent', p.s, seed, cA).toArray(tint, i * 3);
        p._inst = i;
      });
      im.geometry = this.shardGeo.clone();
      im.geometry.setAttribute('aPhase', new THREE.InstancedBufferAttribute(ph, 1));
      im.geometry.setAttribute('aTint', new THREE.InstancedBufferAttribute(tint, 3));
      im.frustumCulled = false;
      group.add(im);
      out.shards = { mesh: im, list: shards };
    }
    for (const p of sec.pickups) {
      if (p.type === 'shard' || p.taken) continue;
      const g = new THREE.Group();
      const ring = new THREE.Mesh(this.puGeos.ring, this.puMats[p.type]);
      const icon = new THREE.Mesh(this.puGeos[p.type] || this.puGeos.shield, this.puMats[p.type]);
      g.add(ring, icon);
      const q = P(p.s, p.x, p.y + 0.3);
      g.position.set(q[0], q[1], q[2]);
      group.add(g);
      out.pickups.push({ p, g, ring, icon });
    }

    // ---------- far decor ----------
    this.decor(track, sec, group, ox, oy, oz);

    if (!fb.empty) { const m = new THREE.Mesh(fb.build(), this.mats.floor); m.frustumCulled = true; group.add(m); }
    if (!gb.empty) group.add(new THREE.Mesh(gb.build(), this.mats.glow));
    if (!hb.empty) { out.hazMesh = new THREE.Mesh(hb.build(), this.mats.hazard); group.add(out.hazMesh); }
    return out;
  }

  // rebuild merged static hazards after one gets destroyed
  rebuildHazards(track, built) {
    const sec = built.sec, seed = track.seed;
    if (built.hazMesh) { built.group.remove(built.hazMesh); built.hazMesh.geometry.dispose(); built.hazMesh = null; }
    const o = built.group.position;
    const hb = new GeoBuilder({ aFUV: 2, aFSize: 2, aCore: 3, aEdge: 3 });
    for (const hz of sec.hazards) {
      if (hz.dead || !(hz.type === 'block' || hz.type === 'pillar' || hz.type === 'hurdle')) continue;
      const core = arr(lerpZoneColor('hazard', hz.s, seed, cA)), edge = arr(lerpZoneColor('hazardEdge', hz.s, seed, cB));
      track.frame(hz.s, _f2);
      const yc = (hz.y0 + hz.y1) / 2;
      const c = [_f2.px + _f2.rx * hz.x + _f2.ux * yc - o.x, _f2.py + _f2.ry * hz.x + _f2.uy * yc - o.y, _f2.pz + _f2.rz * hz.x + _f2.uz * yc - o.z];
      const ax = [_f2.rx, _f2.ry, _f2.rz], ay = [_f2.ux, _f2.uy, _f2.uz];
      const az = [ax[1] * ay[2] - ax[2] * ay[1], ax[2] * ay[0] - ax[0] * ay[2], ax[0] * ay[1] - ax[1] * ay[0]];
      addBox(hb, c, ax, ay, az, hz.w, (hz.y1 - hz.y0) / 2, hz.l, { aCore: core, aEdge: edge });
    }
    if (!hb.empty) { built.hazMesh = new THREE.Mesh(hb.build(), this.mats.hazard); built.group.add(built.hazMesh); }
  }

  dynamicHazard(track, hz, core, edge, ox, oy, oz) {
    const d = { hz, objs: [] };
    const mk = (hx, hy, hzz) => {
      const b = new GeoBuilder({ aFUV: 2, aFSize: 2, aCore: 3, aEdge: 3 });
      addBox(b, [0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], hx, hy, hzz, { aCore: core, aEdge: edge });
      const m = new THREE.Mesh(b.build(), this.mats.hazard);
      m.matrixAutoUpdate = false; m.frustumCulled = false;
      return m;
    };
    if (hz.type === 'mover') d.objs.push(mk(hz.w, (hz.y1 - hz.y0) / 2, hz.l));
    else if (hz.type === 'crusher') d.objs.push(mk(hz.w, hz.hgt / 2, hz.l));
    else if (hz.type === 'sweeper') { d.objs.push(mk(hz.L, (hz.y1 - hz.y0) / 2, hz.th)); d.objs.push(mk(0.5, (hz.y1 + 0.35) / 2, 0.5)); }
    else if (hz.type === 'laser') {
      const len = hz.x1 - hz.x0;
      const mat = new THREE.ShaderMaterial({
        uniforms: { uI: { value: 1 }, uColor: { value: new THREE.Color().fromArray(edge) }, uTime: G.uTime },
        vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
        fragmentShader: /* glsl */`uniform float uI; uniform vec3 uColor; uniform float uTime; varying vec2 vUv;
          void main(){ float core = 1.0 - abs(vUv.y - 0.5) * 2.0; core = pow(max(core,0.0), 1.5);
            float dash = uI < 0.3 ? step(0.5, fract(vUv.x * 30.0 - uTime * 4.0)) : 1.0;
            gl_FragColor = vec4(uColor * (0.5 + core * 3.0) * uI * dash, 1.0); }`,
        blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      });
      mat.userData.own = true;
      const beams = new THREE.Group();
      for (let k = 0; k < 4; k++) {
        const pl = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.16), mat);
        pl.position.y = hz.y0 + 0.2 + (k * (hz.y1 - hz.y0 - 0.2)) / 3;
        pl.rotation.x = (k % 2) * Math.PI / 2;
        beams.add(pl);
      }
      beams.matrixAutoUpdate = false; beams.frustumCulled = false;
      d.objs.push(beams); d.laserMat = mat;
      // emitter posts
      const pb = new GeoBuilder({ aFUV: 2, aFSize: 2, aCore: 3, aEdge: 3 });
      track.frame(hz.s, _f2);
      const ax = [_f2.rx, _f2.ry, _f2.rz], ay = [_f2.ux, _f2.uy, _f2.uz];
      const az = [ax[1] * ay[2] - ax[2] * ay[1], ax[2] * ay[0] - ax[0] * ay[2], ax[0] * ay[1] - ax[1] * ay[0]];
      for (const x of [hz.x0, hz.x1]) {
        const c = [_f2.px + _f2.rx * x + _f2.ux * 0.8 - ox, _f2.py + _f2.ry * x + _f2.uy * 0.8 - oy, _f2.pz + _f2.rz * x + _f2.uz * 0.8 - oz];
        addBox(pb, c, ax, ay, az, 0.12, 0.8, 0.12, { aCore: core, aEdge: edge });
      }
      const posts = new THREE.Mesh(pb.build(), this.mats.hazard);
      d.static = posts;
    }
    return d;
  }

  // per-frame update of dynamic hazards; o = section group origin
  updateDynamic(track, d, t, o) {
    const hz = d.hz;
    for (const ob of d.objs) ob.visible = !hz.dead;
    if (hz.dead) return;
    const f = track.frame(hz.s, _f2);
    const R = [f.rx, f.ry, f.rz], U = [f.ux, f.uy, f.uz], T = [f.tx, f.ty, f.tz];
    const m = d.objs[0].matrix;
    const set = (mat, X, Y, Z, px, py, pz) => mat.set(X[0], Y[0], Z[0], px - o.x, X[1], Y[1], Z[1], py - o.y, X[2], Y[2], Z[2], pz - o.z, 0, 0, 0, 1);
    const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    if (hz.type === 'mover') {
      const x = moverX(hz, t), yc = (hz.y0 + hz.y1) / 2;
      set(m, R, U, cross(R, U), f.px + R[0] * x + U[0] * yc, f.py + R[1] * x + U[1] * yc, f.pz + R[2] * x + U[2] * yc);
    } else if (hz.type === 'crusher') {
      const yc = crusherBottom(hz, t) + hz.hgt / 2;
      set(m, R, U, cross(R, U), f.px + R[0] * hz.x + U[0] * yc, f.py + R[1] * hz.x + U[1] * yc, f.pz + R[2] * hz.x + U[2] * yc);
    } else if (hz.type === 'sweeper') {
      const a = sweeperAngle(hz, t), c = Math.cos(a), sn = Math.sin(a);
      const A = [T[0] * c + R[0] * sn, T[1] * c + R[1] * sn, T[2] * c + R[2] * sn];
      const yc = (hz.y0 + hz.y1) / 2;
      const cx = f.px + R[0] * hz.x, cy = f.py + R[1] * hz.x, cz = f.pz + R[2] * hz.x;
      set(m, A, U, cross(A, U), cx + U[0] * yc, cy + U[1] * yc, cz + U[2] * yc);
      const yh = (hz.y1 + 0.35) / 2;
      set(d.objs[1].matrix, R, U, cross(R, U), cx + U[0] * yh, cy + U[1] * yh, cz + U[2] * yh);
    } else if (hz.type === 'laser') {
      const xm = (hz.x0 + hz.x1) / 2;
      set(m, R, U, cross(R, U), f.px + R[0] * xm, f.py + R[1] * xm, f.pz + R[2] * xm);
      const on = laserOn(hz, t), warn = laserWarn(hz, t);
      d.laserMat.uniforms.uI.value = on ? 1 : warn > 0 && warn < 0.4 ? (Math.sin(t * 60) > 0 ? 0.55 : 0.15) : 0.12;
    }
  }

  arch(track, sec, ar, gb, fb, group, ox, oy, oz, P) {
    const seed = track.seed, s = ar.s;
    const ext = track.extentAt(s) || [-5, 5];
    const W2 = Math.max(-ext[0], ext[1]) + 1.4;
    const next = zoneDef(ar.kind === 'zone' ? ar.zone : zoneIndexAt(s), seed);
    let col;
    if (ar.kind === 'zone') col = next.c.accent.clone();
    else if (ar.kind === 'checkpoint') col = new THREE.Color('#39ff88');
    else if (ar.kind === 'finish') col = new THREE.Color('#ffffff');
    else if (ar.kind === 'start') col = next.c.accent.clone();
    else col = lerpZoneColor('grid', s, seed, new THREE.Color());
    const H = ar.kind === 'deco' ? 6.5 : 8.5, th = ar.kind === 'deco' ? 0.12 : ar.kind === 'start' ? 0.2 : 0.28;
    const c = arr(col, ar.kind === 'deco' ? 0.8 : ar.kind === 'start' ? 0.5 : ar.kind === 'finish' ? 0.8 : 1.05);
    const frame = [[-W2, -1.5], [-W2, H], [W2, H], [W2, -1.5]];
    for (let k = 0; k < 3; k++) {
      const [x0, y0] = frame[k], [x1, y1] = frame[k + 1];
      const nx = y1 - y0, ny = -(x1 - x0), nl = Math.hypot(nx, ny), ux = (nx / nl) * th, uy = (ny / nl) * th;
      for (const ds of [-th, th]) {
        const a = gb.v(...P(s + ds, x0 - ux, y0 - uy), { aCol: c }), b = gb.v(...P(s + ds, x1 - ux, y1 - uy), { aCol: c });
        const cc = gb.v(...P(s + ds, x1 + ux, y1 + uy), { aCol: c }), d = gb.v(...P(s + ds, x0 + ux, y0 + uy), { aCol: c });
        gb.quad(a, b, cc, d); gb.quad(a, d, cc, b);
      }
    }
    if (ar.kind === 'deco') return;
    // pillars and beam (dark solids)
    const solidB = arr(lerpZoneColor('side', s, seed, cC), 2.2), line = arr(col, 0.4);
    const box = (x0, x1, y0, y1) => {
      const q = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
      const vs = [];
      for (const ds of [-0.6, 0.6]) for (const [x, y] of q) vs.push(fb.v(...P(s + ds, x, y), { aUV: [0.3, s], aBase: solidB, aLine: line, aKind: 1 }));
      fb.quad(vs[0], vs[1], vs[2], vs[3]); fb.quad(vs[4], vs[5], vs[6], vs[7]);
      fb.quad(vs[0], vs[1], vs[5], vs[4]); fb.quad(vs[1], vs[2], vs[6], vs[5]); fb.quad(vs[2], vs[3], vs[7], vs[6]); fb.quad(vs[3], vs[0], vs[4], vs[7]);
    };
    box(-W2 - 1.0, -W2 - 0.3, -3, H + 1); box(W2 + 0.3, W2 + 1.0, -3, H + 1); box(-W2 - 1.0, W2 + 1.0, H + 0.3, H + 1.3);
    if (ar.kind === 'zone' || ar.kind === 'finish' || ar.kind === 'start') {
      const mat = membraneMaterial(col);
      mat.userData.own = true;
      mat.uniforms.uAlpha.value = ar.kind === 'zone' ? 0.55 : ar.kind === 'start' ? 0.16 : 0.25;
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(W2 * 2, H + 1.5), mat);
      const f = track.frame(s, _f2);
      const yc = (H - 1.5) / 2;
      pl.position.set(f.px + f.ux * yc - ox, f.py + f.uy * yc - oy, f.pz + f.uz * yc - oz);
      const R = new THREE.Vector3(f.rx, f.ry, f.rz), U = new THREE.Vector3(f.ux, f.uy, f.uz), Z = new THREE.Vector3().crossVectors(R, U);
      pl.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(R, U, Z));
      pl.renderOrder = 5;
      group.add(pl);
    }
  }

  decor(track, sec, group, ox, oy, oz) {
    const r = new RNG(hashString(`decor:${track.seed}:${sec.i}`));
    const z = zoneDef(zoneIndexAt(sec.s0 + 1), track.seed);
    const types = z.decor;
    const len = sec.s1 - sec.s0;
    const count = Math.round(len / 13);
    if (!count) return;
    const solid = { pos: [], nrm: [], col: [] }, lines = { pos: [], col: [] };
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(), p = new THREE.Vector3(), v = new THREE.Vector3(), nm = new THREE.Matrix3();
    const body = z.c.floor.clone().multiplyScalar(2.6).add(z.c.side);
    const glow = z.c.grid.clone().lerp(z.c.edge, 0.4);
    for (let i = 0; i < count; i++) {
      const type = r.pick(types);
      const s = sec.s0 + r.next() * len;
      const f = track.frame(s, _f2);
      const side = r.sign();
      const d = 36 + Math.pow(r.next(), 1.3) * 170;
      const hx = Math.cos(f.yaw), hz2 = -Math.sin(f.yaw);
      const upright = ['pylon', 'obelisk', 'tower', 'spike', 'monolith', 'stalk', 'mesa', 'pyramid'].includes(type);
      const big = 1 + d * 0.022;
      const scale = (type === 'ring' || type === 'frame' ? r.range(3, 7) : r.range(1.4, 3.6)) * big;
      const yOff = upright ? -r.range(26, 60) - d * 0.08 : r.range(-46, 22) - d * 0.06;
      p.set(f.px + hx * side * d - ox, f.py + yOff - oy, f.pz + hz2 * side * d - oz);
      if (upright) e.set(0, r.next() * 6.28, 0); else e.set(r.next() * 6.28, r.next() * 6.28, r.next() * 6.28);
      q.setFromEuler(e);
      sc.set(scale, upright ? scale * r.range(1.2, 3.2) : scale, scale);
      m.compose(p, q, sc);
      nm.getNormalMatrix(m);
      const g = this.decorGeo(type);
      const pos = g.solid.attributes.position, nrm = g.solid.attributes.normal;
      const bc = body.clone().multiplyScalar(r.range(0.7, 1.3));
      for (let k = 0; k < pos.count; k++) {
        v.fromBufferAttribute(pos, k).applyMatrix4(m); solid.pos.push(v.x, v.y, v.z);
        v.fromBufferAttribute(nrm, k).applyMatrix3(nm).normalize(); solid.nrm.push(v.x, v.y, v.z);
        solid.col.push(bc.r, bc.g, bc.b);
      }
      const ep = g.edges.attributes.position;
      const gk = r.range(0.5, 1.1);
      for (let k = 0; k < ep.count; k++) { v.fromBufferAttribute(ep, k).applyMatrix4(m); lines.pos.push(v.x, v.y, v.z); lines.col.push(glow.r * gk, glow.g * gk, glow.b * gk); }
    }
    if (solid.pos.length) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(solid.pos, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(solid.nrm, 3));
      g.setAttribute('aCol', new THREE.Float32BufferAttribute(solid.col, 3));
      group.add(new THREE.Mesh(g, this.mats.solid));
    }
    if (lines.pos.length) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(lines.pos, 3));
      g.setAttribute('aCol', new THREE.Float32BufferAttribute(lines.col, 3));
      group.add(new THREE.LineSegments(g, this.mats.line));
    }
  }

  decorGeo(type) {
    let g = this.decorCache.get(type);
    if (g) return g;
    let geo;
    switch (type) {
      case 'pylon': geo = new THREE.BoxGeometry(0.6, 6, 0.6); break;
      case 'cube': geo = new THREE.BoxGeometry(2, 2, 2); break;
      case 'frame': {
        const parts = [[0, 1, 2.2, 0.12], [0, -1, 2.2, 0.12], [1, 0, 0.12, 2.2], [-1, 0, 0.12, 2.2]].map(([x, y, w, h]) => new THREE.BoxGeometry(w, h, 0.12).translate(x, y, 0));
        geo = mergeGeos(parts); break;
      }
      case 'ring': geo = new THREE.TorusGeometry(1, 0.05, 4, 32); break;
      case 'orb': geo = new THREE.IcosahedronGeometry(1.2, 1); break;
      case 'pyramid': geo = new THREE.ConeGeometry(2.2, 3, 4); break;
      case 'mesa': geo = new THREE.CylinderGeometry(2.2, 3, 2.4, 6); break;
      case 'obelisk': geo = mergeGeos([new THREE.BoxGeometry(0.9, 6, 0.9).translate(0, 3, 0), new THREE.ConeGeometry(0.64, 1.2, 4).rotateY(Math.PI / 4).translate(0, 6.6, 0)]); break;
      case 'crystal': geo = new THREE.OctahedronGeometry(1.2, 0).scale(0.6, 1.8, 0.6); break;
      case 'spike': geo = new THREE.ConeGeometry(0.8, 5, 3); break;
      case 'rock': geo = new THREE.DodecahedronGeometry(1.4, 0).scale(1.3, 0.8, 1); break;
      case 'stalk': geo = mergeGeos([new THREE.CylinderGeometry(0.12, 0.2, 5, 5).translate(0, 2.5, 0), new THREE.IcosahedronGeometry(0.8, 0).translate(0, 5.4, 0)]); break;
      case 'tower': geo = mergeGeos([new THREE.BoxGeometry(1.2, 8, 1.2).translate(0, 4, 0), new THREE.BoxGeometry(1.8, 0.3, 1.8).translate(0, 6, 0), new THREE.BoxGeometry(1.8, 0.3, 1.8).translate(0, 3, 0)]); break;
      case 'asteroid': { geo = new THREE.IcosahedronGeometry(1.4, 1); const ps = geo.attributes.position; for (let i = 0; i < ps.count; i++) { const k = 0.8 + ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1 * 0.4; ps.setXYZ(i, ps.getX(i) * k, ps.getY(i) * k, ps.getZ(i) * k); } geo.computeVertexNormals(); break; }
      case 'monolith': geo = new THREE.BoxGeometry(1.2, 7, 0.4); break;
      default: geo = new THREE.BoxGeometry(1, 1, 1);
    }
    const solid = geo.index ? geo.toNonIndexed() : geo;
    solid.computeVertexNormals();
    g = { solid, edges: new THREE.EdgesGeometry(geo, 20) };
    this.decorCache.set(type, g);
    return g;
  }
}

function mergeGeos(list) {
  const pos = [];
  for (const g0 of list) { const g = g0.index ? g0.toNonIndexed() : g0; const a = g.attributes.position; for (let i = 0; i < a.count; i++) pos.push(a.getX(i), a.getY(i), a.getZ(i)); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  return g;
}
