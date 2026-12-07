// Pooled particle effects: sparks, explosions, debris chunks and shockwave rings (world space).
import * as THREE from 'three';
import { G } from './shaders.js';

const _v = new THREE.Vector3(), _c = new THREE.Color(), _c2 = new THREE.Color(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _e = new THREE.Euler();

export class FX {
  constructor(scene, max = 2400) {
    this.scene = scene;
    this.max = max; this.n = 0; this.scale = 1;
    this.pos = new Float32Array(max * 3); this.vel = new Float32Array(max * 3);
    this.col = new Float32Array(max * 3); this.life = new Float32Array(max); this.maxLife = new Float32Array(max);
    this.size = new Float32Array(max); this.grav = new Float32Array(max); this.drag = new Float32Array(max);
    const g = this.geo = new THREE.BufferGeometry();
    this.aPos = new THREE.BufferAttribute(new Float32Array(max * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.aCol = new THREE.BufferAttribute(new Float32Array(max * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.aSize = new THREE.BufferAttribute(new Float32Array(max), 1).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this.aPos); g.setAttribute('aCol', this.aCol); g.setAttribute('aSize', this.aSize);
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uScale: { value: 600 }, uFogColor: G.uFogColor, uFogDensity: G.uFogDensity },
      vertexShader: /* glsl */`attribute vec3 aCol; attribute float aSize; uniform float uScale; varying vec3 vCol; varying float vFog;
        uniform float uFogDensity;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv; vCol = aCol;
          float d = length(mv.xyz); vFog = exp(-uFogDensity * uFogDensity * d * d);
          gl_PointSize = clamp(aSize * uScale / max(-mv.z, 0.3), 1.0, 64.0); }`,
      fragmentShader: /* glsl */`varying vec3 vCol; varying float vFog;
        void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c); if (d > 0.5) discard;
          float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vCol * a * a * 2.0 * vFog, 1.0); }`,
      blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
    });
    this.points = new THREE.Points(g, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 10;
    scene.add(this.points);

    // debris chunks
    this.dMax = 160;
    const dg = new THREE.BoxGeometry(1, 1, 1);
    this.dMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.debris = new THREE.InstancedMesh(dg, this.dMat, this.dMax);
    this.debris.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.debris.frustumCulled = false;
    this.debris.count = 0;
    this.debris.setColorAt(0, _c.set(0));
    scene.add(this.debris);
    this.dl = [];
    for (let i = 0; i < this.dMax; i++) this.dl.push({ p: new THREE.Vector3(), v: new THREE.Vector3(), r: new THREE.Vector3(), w: new THREE.Vector3(), s: 1, life: 0, max: 1, c: new THREE.Color() });
    this.dN = 0;

    // shockwave rings
    this.rings = [];
    const rg = new THREE.RingGeometry(0.82, 1, 64, 1);
    for (let i = 0; i < 10; i++) {
      const mat = new THREE.ShaderMaterial({
        uniforms: { uColor: { value: new THREE.Color() }, uA: { value: 0 } },
        vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
        fragmentShader: 'uniform vec3 uColor; uniform float uA; void main(){ gl_FragColor = vec4(uColor * uA, 1.0); }',
        blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      });
      const m = new THREE.Mesh(rg, mat);
      m.visible = false; m.frustumCulled = false; m.renderOrder = 11;
      scene.add(m);
      this.rings.push({ m, life: 0, max: 1, r: 1 });
    }
  }

  // --- emitters ---
  spawn(x, y, z, vx, vy, vz, color, life, size, grav = 18, drag = 1.2) {
    if (this.n >= this.max) return;
    const i = this.n++, i3 = i * 3;
    this.pos[i3] = x; this.pos[i3 + 1] = y; this.pos[i3 + 2] = z;
    this.vel[i3] = vx; this.vel[i3 + 1] = vy; this.vel[i3 + 2] = vz;
    this.col[i3] = color.r; this.col[i3 + 1] = color.g; this.col[i3 + 2] = color.b;
    this.life[i] = life; this.maxLife[i] = life; this.size[i] = size; this.grav[i] = grav; this.drag[i] = drag;
  }
  burst(p, n, o = {}) {
    n = Math.round(n * this.scale);
    const col = _c.copy(o.color || new THREE.Color(1, 1, 1));
    const sp = o.speed ?? 8, life = o.life ?? 0.7, size = o.size ?? 0.18, up = o.up ?? 0, dir = o.dir, spread = o.spread ?? 1;
    for (let k = 0; k < n; k++) {
      // random direction (optionally biased along dir)
      let x = Math.random() * 2 - 1, y = Math.random() * 2 - 1, z = Math.random() * 2 - 1;
      const l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l;
      const m = sp * (0.3 + Math.random() * 0.7);
      let vx = x * m * spread, vy = y * m * spread + up, vz = z * m * spread;
      if (dir) { vx += dir.x; vy += dir.y; vz += dir.z; }
      const hot = 0.6 + Math.random() * 0.8;
      this.spawn(p.x, p.y, p.z, vx, vy, vz, _c2.setRGB(col.r * hot, col.g * hot, col.b * hot), life * (0.5 + Math.random() * 0.8), size * (0.6 + Math.random() * 0.8), o.grav ?? 18, o.drag ?? 1.2);
    }
  }
  ring(p, normal, color, radius = 6, dur = 0.5, w = 1) {
    const r = this.rings.find(x => x.life <= 0) || this.rings[0];
    r.m.position.copy(p);
    _v.copy(normal).normalize();
    r.m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), _v);
    r.m.material.uniforms.uColor.value.copy(color).multiplyScalar(2.2 * w);
    r.life = dur; r.max = dur; r.r = radius;
    r.m.visible = true;
  }
  chunks(p, color, n, sp = 10, vel = null, size = 0.35) {
    n = Math.round(n * Math.max(0.4, this.scale));
    for (let k = 0; k < n; k++) {
      const d = this.dl[this.dN % this.dMax]; this.dN++;
      d.p.copy(p).add(_v.set((Math.random() - 0.5) * 1.2, (Math.random() - 0.5) * 1.2, (Math.random() - 0.5) * 1.2));
      d.v.set((Math.random() - 0.5) * 2, Math.random() * 1.2, (Math.random() - 0.5) * 2).normalize().multiplyScalar(sp * (0.4 + Math.random() * 0.8));
      if (vel) d.v.addScaledVector(vel, 0.6);
      d.r.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      d.w.set((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14);
      d.s = size * (0.5 + Math.random());
      d.life = d.max = 1.2 + Math.random() * 1.2;
      d.c.copy(color).multiplyScalar(1.2 + Math.random() * 1.5);
    }
  }
  // big crash
  explode(p, color, vel, normal) {
    // hot core in the racer's own colour (warmed), not white
    const hot = color.clone().multiplyScalar(1.3).lerp(new THREE.Color(2.0, 1.1, 0.25), 0.3);
    this.burst(p, 90, { color, speed: 18, life: 0.9, size: 0.3, dir: vel ? _s.copy(vel).multiplyScalar(0.25) : null });
    this.burst(p, 40, { color: hot, speed: 9, life: 0.35, size: 0.4 });
    this.chunks(p, color, 22, 12, vel);
    this.ring(p, normal || new THREE.Vector3(0, 1, 0), color, 9, 0.55, 1.4);
    this.ring(p, normal || new THREE.Vector3(0, 1, 0), hot, 4, 0.3, 0.8);
  }
  smash(p, color, vel) {
    this.burst(p, 55, { color, speed: 14, life: 0.7, size: 0.25, dir: vel ? _s.copy(vel).multiplyScalar(0.4) : null });
    this.chunks(p, color, 14, 9, vel, 0.45);
  }
  pickup(p, color, normal) {
    this.burst(p, 18, { color, speed: 5, life: 0.45, size: 0.14, grav: 0, drag: 3 });
    this.ring(p, normal, color, 2.2, 0.3, 0.8);
  }
  update(dt) {
    // particles
    let n = this.n;
    const P = this.pos, V = this.vel;
    for (let i = 0; i < n; i++) {
      this.life[i] -= dt;
      if (this.life[i] <= 0) {
        // swap-remove
        n--;
        const j = n;
        if (i !== j) {
          P[i * 3] = P[j * 3]; P[i * 3 + 1] = P[j * 3 + 1]; P[i * 3 + 2] = P[j * 3 + 2];
          V[i * 3] = V[j * 3]; V[i * 3 + 1] = V[j * 3 + 1]; V[i * 3 + 2] = V[j * 3 + 2];
          this.col[i * 3] = this.col[j * 3]; this.col[i * 3 + 1] = this.col[j * 3 + 1]; this.col[i * 3 + 2] = this.col[j * 3 + 2];
          this.life[i] = this.life[j]; this.maxLife[i] = this.maxLife[j]; this.size[i] = this.size[j]; this.grav[i] = this.grav[j]; this.drag[i] = this.drag[j];
        }
        i--;
        continue;
      }
      const dr = Math.max(0, 1 - this.drag[i] * dt);
      V[i * 3] *= dr; V[i * 3 + 1] = V[i * 3 + 1] * dr - this.grav[i] * dt; V[i * 3 + 2] *= dr;
      P[i * 3] += V[i * 3] * dt; P[i * 3 + 1] += V[i * 3 + 1] * dt; P[i * 3 + 2] += V[i * 3 + 2] * dt;
    }
    this.n = n;
    const ap = this.aPos.array, ac = this.aCol.array, as = this.aSize.array;
    for (let i = 0; i < n; i++) {
      const k = this.life[i] / this.maxLife[i];
      ap[i * 3] = P[i * 3]; ap[i * 3 + 1] = P[i * 3 + 1]; ap[i * 3 + 2] = P[i * 3 + 2];
      const f = k * k;
      ac[i * 3] = this.col[i * 3] * f; ac[i * 3 + 1] = this.col[i * 3 + 1] * f; ac[i * 3 + 2] = this.col[i * 3 + 2] * f;
      as[i] = this.size[i] * (0.4 + 0.6 * k);
    }
    this.geo.setDrawRange(0, n);
    this.aPos.needsUpdate = true; this.aCol.needsUpdate = true; this.aSize.needsUpdate = true;
    this.points.visible = n > 0;

    // debris
    let cnt = 0;
    for (const d of this.dl) {
      if (d.life <= 0) continue;
      d.life -= dt;
      d.v.y -= 22 * dt;
      d.p.addScaledVector(d.v, dt);
      d.r.addScaledVector(d.w, dt);
      const k = Math.max(0, d.life / d.max);
      _e.set(d.r.x, d.r.y, d.r.z); _q.setFromEuler(_e);
      const sc = d.s * Math.min(1, k * 2.5);
      _m.compose(d.p, _q, _s.set(sc, sc, sc));
      this.debris.setMatrixAt(cnt, _m);
      this.debris.setColorAt(cnt, _c.copy(d.c).multiplyScalar(0.4 + k));
      cnt++;
    }
    this.debris.count = cnt;
    this.debris.instanceMatrix.needsUpdate = true;
    if (this.debris.instanceColor) this.debris.instanceColor.needsUpdate = true;

    for (const r of this.rings) {
      if (r.life <= 0) { r.m.visible = false; continue; }
      r.life -= dt;
      const k = 1 - Math.max(0, r.life) / r.max;
      const e = 1 - Math.pow(1 - k, 3);
      r.m.scale.setScalar(0.3 + e * r.r);
      r.m.material.uniforms.uA.value = (1 - k) * (1 - k);
    }
  }
  clear() {
    this.n = 0;
    for (const d of this.dl) d.life = 0;
    for (const r of this.rings) r.life = 0;
    this.update(0);
  }
}
