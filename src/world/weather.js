// Camera-relative weather: rain/data streaks, snow/ash/embers/spores/sand points, meteors and
// lightning. Particles move relative to the camera so streaks stretch with your speed.
import * as THREE from 'three';
import { G } from './shaders.js';

const BOX = { x: 45, yLo: -22, yHi: 32, z: 45 };

class Streaks {
  constructor(n, color, fall, len, width) {
    this.n = n; this.fall = fall; this.len = len; this.w = 0; this.color = new THREE.Color(color);
    this.p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) this.respawn(i, true);
    const pos = new Float32Array(n * 6), a = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) { a[i * 2] = 1; a[i * 2 + 1] = 0; }
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.geo.setAttribute('aA', new THREE.BufferAttribute(a, 1));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uColor: { value: this.color }, uOpacity: { value: 0 } },
      vertexShader: 'attribute float aA; varying float vA; void main(){ vA = aA; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: 'uniform vec3 uColor; uniform float uOpacity; varying float vA; void main(){ gl_FragColor = vec4(uColor * vA * uOpacity, 1.0); }',
      blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
    });
    this.obj = new THREE.LineSegments(this.geo, this.mat);
    this.obj.frustumCulled = false;
    this.width = width;
  }
  respawn(i, any) {
    const p = this.p;
    p[i * 3] = (Math.random() * 2 - 1) * BOX.x;
    p[i * 3 + 1] = any ? BOX.yLo + Math.random() * (BOX.yHi - BOX.yLo) : BOX.yHi - Math.random() * 4;
    p[i * 3 + 2] = (Math.random() * 2 - 1) * BOX.z;
  }
  update(dt, camVel, wind) {
    this.obj.visible = this.w > 0.01;
    if (!this.obj.visible) return;
    const n = Math.floor(this.n * Math.min(1, this.w));
    this.geo.setDrawRange(0, n * 2);
    this.mat.uniforms.uOpacity.value = 0.14 + this.w * 0.22;
    const rx = wind - camVel.x, ry = -this.fall - camVel.y, rz = -camVel.z;
    const rl = Math.hypot(rx, ry, rz) || 1;
    const L = Math.min(4.5, Math.max(this.len, rl * 0.035));
    const dx = (rx / rl) * L, dy = (ry / rl) * L, dz = (rz / rl) * L;
    const p = this.p, pos = this.geo.attributes.position.array;
    for (let i = 0; i < n; i++) {
      let x = p[i * 3] + rx * dt, y = p[i * 3 + 1] + ry * dt, z = p[i * 3 + 2] + rz * dt;
      if (y < BOX.yLo) y += BOX.yHi - BOX.yLo; else if (y > BOX.yHi) y -= BOX.yHi - BOX.yLo;
      if (x < -BOX.x) x += 2 * BOX.x; else if (x > BOX.x) x -= 2 * BOX.x;
      if (z < -BOX.z) z += 2 * BOX.z; else if (z > BOX.z) z -= 2 * BOX.z;
      p[i * 3] = x; p[i * 3 + 1] = y; p[i * 3 + 2] = z;
      pos[i * 6] = x; pos[i * 6 + 1] = y; pos[i * 6 + 2] = z;
      pos[i * 6 + 3] = x - dx; pos[i * 6 + 4] = y - dy; pos[i * 6 + 5] = z - dz;
    }
    this.geo.attributes.position.needsUpdate = true;
  }
}

class Flakes {
  // kind: behaviour preset
  constructor(n, color, size, kind, additive) {
    this.n = n; this.kind = kind; this.w = 0;
    this.p = new Float32Array(n * 3); this.ph = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      this.p[i * 3] = (Math.random() * 2 - 1) * BOX.x; this.p[i * 3 + 1] = BOX.yLo + Math.random() * (BOX.yHi - BOX.yLo); this.p[i * 3 + 2] = (Math.random() * 2 - 1) * BOX.z;
      this.ph[i] = Math.random() * 100;
    }
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    this.geo.setAttribute('aPh', new THREE.BufferAttribute(this.ph, 1));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color(color) }, uSize: { value: size }, uOpacity: { value: 0 }, uTime: G.uTime, uScale: { value: 600 } },
      vertexShader: /* glsl */`attribute float aPh; uniform float uSize; uniform float uTime; uniform float uScale; varying float vF;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv;
          vF = 0.6 + 0.4 * sin(uTime * 3.0 + aPh * 7.0);
          gl_PointSize = clamp(uSize * uScale / max(-mv.z, 0.8), 1.0, 9.0); }`,
      fragmentShader: /* glsl */`uniform vec3 uColor; uniform float uOpacity; varying float vF;
        void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c); if (d > 0.5) discard; float a = smoothstep(0.5, 0.1, d);
          gl_FragColor = vec4(uColor * vF, a * uOpacity); }`,
      transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.obj = new THREE.Points(this.geo, this.mat);
    this.obj.frustumCulled = false;
  }
  update(dt, camVel, wind, t) {
    this.obj.visible = this.w > 0.01;
    if (!this.obj.visible) return;
    const n = Math.floor(this.n * Math.min(1, this.w));
    this.geo.setDrawRange(0, n);
    this.mat.uniforms.uOpacity.value = Math.min(0.75, 0.15 + this.w * 0.5);
    const p = this.p, pos = this.geo.attributes.position.array, k = this.kind;
    let fy = -3, wx = wind, sway = 1.2;
    if (k === 'ash') { fy = -1.4; sway = 0.8; }
    else if (k === 'embers') { fy = 2.2; sway = 1.6; }
    else if (k === 'spores') { fy = 0.35; sway = 1.0; }
    else if (k === 'sand') { fy = -0.6; wx = wind + 26; sway = 2; }
    else if (k === 'blizzard') { fy = -7; wx = wind + 14; sway = 3; }
    for (let i = 0; i < n; i++) {
      const ph = this.ph[i];
      let x = p[i * 3] + (wx + Math.sin(t * 1.3 + ph) * sway - camVel.x) * dt;
      let y = p[i * 3 + 1] + (fy + Math.cos(t * 0.9 + ph) * sway * 0.3 - camVel.y) * dt;
      let z = p[i * 3 + 2] + (Math.cos(t * 1.1 + ph * 1.7) * sway - camVel.z) * dt;
      if (y < BOX.yLo) y += BOX.yHi - BOX.yLo; else if (y > BOX.yHi) y -= BOX.yHi - BOX.yLo;
      if (x < -BOX.x) x += 2 * BOX.x; else if (x > BOX.x) x -= 2 * BOX.x;
      if (z < -BOX.z) z += 2 * BOX.z; else if (z > BOX.z) z -= 2 * BOX.z;
      p[i * 3] = x; p[i * 3 + 1] = y; p[i * 3 + 2] = z;
      pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
    }
    this.geo.attributes.position.needsUpdate = true;
  }
}

class Meteors {
  constructor(group) {
    this.list = [];
    this.w = 0; this.timer = 1;
    const mat = new THREE.ShaderMaterial({
      uniforms: { uO: { value: 1 } },
      vertexShader: 'attribute float aT; varying float vT; void main(){ vT = aT; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: 'uniform float uO; varying float vT; void main(){ gl_FragColor = vec4(vec3(1.0, 0.85, 0.7) * pow(vT, 2.0) * 3.0 * uO, 1.0); }',
      blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
    });
    for (let i = 0; i < 6; i++) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
      g.setAttribute('aT', new THREE.BufferAttribute(new Float32Array([1, 0]), 1));
      const m = new THREE.LineSegments(g, mat.clone());
      m.frustumCulled = false; m.visible = false;
      group.add(m);
      this.list.push({ m, life: 0, p: new THREE.Vector3(), v: new THREE.Vector3() });
    }
  }
  update(dt) {
    this.timer -= dt;
    if (this.w > 0.05 && this.timer <= 0) {
      this.timer = (0.4 + Math.random() * 1.6) / this.w;
      const mt = this.list.find(x => x.life <= 0);
      if (mt) {
        const a = Math.random() * Math.PI * 2, el = 0.25 + Math.random() * 0.5;
        mt.p.set(Math.cos(a) * 900, 300 + el * 500, Math.sin(a) * 900);
        mt.v.set(-Math.cos(a + 0.6) * 700, -260 - Math.random() * 200, -Math.sin(a + 0.6) * 700);
        mt.life = 0.9 + Math.random() * 0.8; mt.max = mt.life;
      }
    }
    for (const mt of this.list) {
      if (mt.life <= 0) { mt.m.visible = false; continue; }
      mt.life -= dt;
      mt.p.addScaledVector(mt.v, dt);
      const pos = mt.m.geometry.attributes.position.array;
      pos[0] = mt.p.x; pos[1] = mt.p.y; pos[2] = mt.p.z;
      pos[3] = mt.p.x - mt.v.x * 0.18; pos[4] = mt.p.y - mt.v.y * 0.18; pos[5] = mt.p.z - mt.v.z * 0.18;
      mt.m.geometry.attributes.position.needsUpdate = true;
      mt.m.material.uniforms.uO.value = Math.sin((mt.life / mt.max) * Math.PI);
      mt.m.visible = true;
    }
  }
}

export const WEATHER_MAP = {
  clear: {}, drizzle: { rain: 0.35 }, rain: { rain: 0.8 }, storm: { rain: 1, storm: 1 }, snow: { snow: 0.75 },
  blizzard: { blizzard: 1, snow: 0.4 }, sand: { sand: 1 }, embers: { embers: 1, ash: 0.25 }, spores: { spores: 1 },
  ash: { ash: 0.9 }, data: { data: 0.8 }, meteors: { meteors: 1 },
};

export class Weather {
  constructor(scene, hooks = {}) {
    this.hooks = hooks;
    this.group = new THREE.Group();
    scene.add(this.group);
    this.sys = {
      rain: new Streaks(2200, '#a9c8ff', 38, 0.9),
      data: new Streaks(900, '#39ff88', 13, 1.6),
      snow: new Flakes(2200, '#9fb4d0', 0.1, 'snow', false),
      blizzard: new Flakes(2600, '#a8b8d0', 0.085, 'blizzard', false),
      ash: new Flakes(1600, '#4a4a4a', 0.08, 'ash', false),
      embers: new Flakes(1300, '#ff7a2a', 0.07, 'embers', true),
      spores: new Flakes(1100, '#c8ff5a', 0.07, 'spores', true),
      sand: new Flakes(2600, '#9a6a3a', 0.06, 'sand', false),
    };
    for (const k in this.sys) this.group.add(this.sys[k].obj);
    this.skyGroup = new THREE.Group();
    scene.add(this.skyGroup);
    this.meteors = new Meteors(this.skyGroup);
    this.rainBase = this.sys.rain.color.clone();
    this.target = {}; this.storm = 0;
    this.flash = 0; this.flashSeq = []; this.lightTimer = 3;
    this.bolt = this.makeBolt();
    this.skyGroup.add(this.bolt);
    this.reducedFlash = false;
  }
  makeBolt() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(40 * 3), 3));
    const m = new THREE.Line(g, new THREE.LineBasicMaterial({ color: new THREE.Color(3, 3.2, 4), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    m.frustumCulled = false; m.visible = false;
    return m;
  }
  strike() {
    const a = Math.random() * Math.PI * 2, R = 700 + Math.random() * 300;
    const pos = this.bolt.geometry.attributes.position.array;
    let x = Math.cos(a) * R, y = 520, z = Math.sin(a) * R;
    for (let i = 0; i < 40; i++) {
      pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
      x += (Math.random() - 0.5) * 50; z += (Math.random() - 0.5) * 50; y -= 14 + Math.random() * 6;
    }
    this.bolt.geometry.attributes.position.needsUpdate = true;
    const k = this.reducedFlash ? 0.3 : 1;
    this.flashSeq = [[0, 0.9 * k], [0.06, 0.25 * k], [0.12, 0.75 * k], [0.2, 0.1 * k], [0.45, 0]];
    this.flashT = 0;
    this.bolt.visible = true;
    if (this.hooks.thunder) this.hooks.thunder(0.25 + Math.random() * 1.1, 0.6 + Math.random() * 0.4);
  }
  setTargets(map) { this.target = map; }
  update(dt, camVel, t) {
    for (const k in this.sys) {
      const s = this.sys[k];
      const tg = this.target[k] || 0;
      s.w += (tg - s.w) * Math.min(1, dt * 0.8);
    }
    this.meteors.w += ((this.target.meteors || 0) - this.meteors.w) * Math.min(1, dt);
    this.storm += ((this.target.storm || 0) - this.storm) * Math.min(1, dt);
    const wind = 2 + this.storm * 6;
    for (const k in this.sys) {
      const s = this.sys[k];
      if (s instanceof Streaks) s.update(dt, camVel, wind); else s.update(dt, camVel, wind, t);
    }
    this.meteors.update(dt);
    // lightning
    if (this.storm > 0.4) {
      this.lightTimer -= dt;
      if (this.lightTimer <= 0) { this.lightTimer = 2.5 + Math.random() * 5.5; this.strike(); }
    }
    let f = 0;
    if (this.flashSeq.length) {
      this.flashT += dt;
      const seq = this.flashSeq;
      for (let i = 0; i < seq.length - 1; i++) if (this.flashT >= seq[i][0] && this.flashT < seq[i + 1][0]) f = seq[i][1];
      if (this.flashT > seq[seq.length - 1][0]) { this.flashSeq = []; this.bolt.visible = false; }
    }
    this.flash = f;
  }
  follow(cam) { this.group.position.copy(cam.position); this.skyGroup.position.copy(cam.position); }
  setDataColor(c) { this.sys.data.color.copy(c); }
  // rain picks up the zone's neon instead of reading as white streaks
  setRainColor(c) { this.sys.rain.color.copy(this.rainBase).lerp(c, 0.7); }
}
