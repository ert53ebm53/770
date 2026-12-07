// Ball visuals: skinned glowing orb, cross-ribbon trail, ground glow, shield bubble and overdrive aura.
import * as THREE from 'three';
import { G } from './shaders.js';
import { BALL_R } from '../config.js';
import { newFrame } from '../track/path.js';

export const RACER_COLORS = ['#39ff88', '#ff3b6b', '#3ee8ff', '#ffb03b'];

// pattern ids: 0 bands, 1 hex, 2 magma noise, 3 prism, 4 void rings, 5 glitch, 6 starfield, 7 chrome
export const SKINS = [
  { id: 'core', name: 'CORE', base: '#04140c', line: null, rim: null, pattern: 0, unlock: null, desc: 'Standard issue. Takes the colour of the zone.' },
  { id: 'volt', name: 'VOLT', base: '#030c1c', line: '#3ee8ff', rim: '#9ff6ff', pattern: 1, unlock: { stat: 'bestDist', v: 2000, label: 'Reach 2,000 m in any run' } },
  { id: 'magma', name: 'MAGMA', base: '#160300', line: '#ff5a1f', rim: '#ffb03b', pattern: 2, unlock: { stat: 'bestZone', v: 6, label: 'Reach Zone 06' } },
  { id: 'toxin', name: 'TOXIN', base: '#061000', line: '#b6ff2e', rim: '#eaff9a', pattern: 2, unlock: { stat: 'wins', v: 3, label: 'Win 3 races' } },
  { id: 'void', name: 'VOID', base: '#000000', line: '#ffffff', rim: '#ffffff', pattern: 4, unlock: { stat: 'nearTotal', v: 150, label: '150 near misses (total)' } },
  { id: 'aurum', name: 'AURUM', base: '#140c00', line: '#ffd54a', rim: '#fff1b0', pattern: 1, unlock: { stat: 'bestRush', v: 60000, label: 'Score 60,000 in Rush' } },
  { id: 'glitch', name: 'GLITCH', base: '#0a0010', line: '#ff2bd6', rim: '#2bffea', pattern: 5, unlock: { stat: 'dailies', v: 3, label: 'Play 3 Daily Runs' } },
  { id: 'nebula', name: 'NEBULA', base: '#05021a', line: '#9a6bff', rim: '#ff7ae0', pattern: 6, unlock: { stat: 'bestHardcore', v: 3000, label: 'Reach 3,000 m in Hardcore' } },
  { id: 'prism', name: 'PRISM', base: '#06060c', line: '#ffffff', rim: '#ffffff', pattern: 3, unlock: { stat: 'bestZone', v: 10, label: 'Reach Zone 10' } },
  { id: 'chrome', name: 'CHROME', base: '#1c222c', line: '#d8e6ff', rim: '#ffffff', pattern: 7, unlock: { stat: 'runs', v: 60, label: 'Finish 60 runs' } },
];
export const skinById = id => SKINS.find(s => s.id === id) || SKINS[0];

const ballVS = /* glsl */`
  varying vec3 vObj; varying vec3 vN; varying vec3 vViewPos;
  void main() { vObj = position; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vViewPos = mv.xyz; gl_Position = projectionMatrix * mv; }`;
const ballFS = /* glsl */`
  uniform vec3 uBase, uLine, uRim; uniform float uPattern, uTime, uAlpha, uHot, uFogDensity, uFlash; uniform vec3 uFogColor;
  varying vec3 vObj; varying vec3 vN; varying vec3 vViewPos;
  float h3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float n3(vec3 x) { vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
  vec3 hsv(float h) { return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); }
  void main() {
    vec3 N = normalize(vN); vec3 V = normalize(-vViewPos);
    float fr = pow(1.0 - max(dot(N, V), 0.0), 2.4);
    vec3 p = normalize(vObj);
    float lat = asin(clamp(p.y, -1.0, 1.0)), lon = atan(p.z, p.x);
    float pat = 0.0; vec3 line = uLine;
    if (uPattern < 0.5) {
      pat = smoothstep(0.9, 0.97, abs(sin(lat * 5.0))) + smoothstep(0.93, 0.985, abs(sin(lon * 3.0)));
    } else if (uPattern < 1.5) {
      vec2 q = vec2(lon * 2.2, lat * 2.6);
      vec2 g = abs(fract(q + vec2(0.5 * floor(q.y), 0.0)) - 0.5);
      pat = smoothstep(0.42, 0.48, max(g.x, g.y));
    } else if (uPattern < 2.5) {
      float n = n3(p * 3.5 + vec3(0.0, uTime * 0.3, 0.0)) * 0.65 + n3(p * 8.0) * 0.35;
      pat = smoothstep(0.52, 0.62, n) * 1.4;
    } else if (uPattern < 3.5) {
      line = hsv(fract(lon / 6.2831 + lat * 0.2 + uTime * 0.15));
      pat = 0.55 + 0.6 * smoothstep(0.85, 0.97, abs(sin(lat * 6.0)));
    } else if (uPattern < 4.5) {
      pat = smoothstep(0.95, 0.99, abs(sin(lat * 10.0)));
    } else if (uPattern < 5.5) {
      float row = floor(lat * 12.0 + floor(uTime * 8.0) * 0.37);
      float gl = step(0.78, h3(vec3(row, floor(uTime * 10.0), 1.0)));
      pat = smoothstep(0.9, 0.97, abs(sin(lon * 4.0 + gl * 2.0))) + gl * 0.6;
      line = mix(uLine, uRim, step(0.5, h3(vec3(row, 3.0, floor(uTime * 6.0)))));
    } else if (uPattern < 6.5) {
      vec3 c = floor(p * 18.0);
      pat = step(0.93, h3(c)) * (0.6 + 0.4 * sin(uTime * 3.0 + h3(c + 2.0) * 20.0)) * 2.0 + n3(p * 2.5) * 0.3;
    } else {
      vec3 R = reflect(-V, N);
      pat = 0.25 + 0.75 * smoothstep(-0.2, 0.5, R.y) + smoothstep(0.97, 0.99, abs(sin(lat * 3.0)));
    }
    vec3 Ld = normalize(vec3(0.3, 0.9, 0.4));
    float l = 0.35 + 0.65 * max(dot(N, Ld), 0.0);
    float spec = pow(max(dot(reflect(-Ld, N), V), 0.0), 40.0);
    // crisp read: dark tinted body, saturated lines, thin coloured rim, small tinted highlight
    vec3 col = uBase * l + uRim * 0.07 * l + line * pat * 0.95 + uRim * fr * 0.85 + mix(vec3(1.0), uRim, 0.55) * spec * 0.32;
    col += uHot * vec3(1.6, 0.6, 0.15) * (0.4 + fr);
    float d = length(vViewPos); float f = 1.0 - exp(-uFogDensity * uFogDensity * d * d);
    col = mix(col, uFogColor + uFlash * 0.35, clamp(f, 0.0, 1.0));
    gl_FragColor = vec4(col, uAlpha);
  }`;

const _f = newFrame();
const _p = new THREE.Vector3(), _a = new THREE.Vector3(), _q = new THREE.Quaternion(), _u = new THREE.Vector3(), _v = new THREE.Vector3();
const TRAIL_N = 34;

export class BallView {
  constructor(scene, { skin = 'core', color = RACER_COLORS[0], ghost = false } = {}) {
    this.scene = scene;
    this.group = new THREE.Group();
    scene.add(this.group);
    this.color = new THREE.Color(color);
    this.ghost = ghost;
    this.u = {
      uBase: { value: new THREE.Color() }, uLine: { value: new THREE.Color() }, uRim: { value: new THREE.Color() },
      uPattern: { value: 0 }, uTime: G.uTime, uAlpha: { value: ghost ? 0.45 : 1 }, uHot: { value: 0 },
      uFogColor: G.uFogColor, uFogDensity: G.uFogDensity, uFlash: G.uFlash,
    };
    this.mat = new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: ballVS, fragmentShader: ballFS, transparent: ghost, depthWrite: !ghost });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(BALL_R, 40, 28), this.mat);
    this.group.add(this.mesh);
    this.setSkin(skin);

    // shield bubble
    this.shieldMat = new THREE.ShaderMaterial({
      uniforms: { uTime: G.uTime, uA: { value: 0 } },
      vertexShader: 'varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vP = position; vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.0); vV = -mv.xyz; gl_Position = projectionMatrix*mv; }',
      fragmentShader: /* glsl */`uniform float uTime; uniform float uA; varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){ float fr = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.0);
          float hex = smoothstep(0.85, 1.0, abs(sin(vP.x * 14.0 + uTime * 2.0) * sin(vP.y * 14.0) * sin(vP.z * 14.0 - uTime)));
          gl_FragColor = vec4(vec3(0.25, 0.9, 1.0) * (fr * 1.8 + hex * 0.6) * uA, 1.0); }`,
      blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
    });
    this.shield = new THREE.Mesh(new THREE.IcosahedronGeometry(BALL_R * 1.55, 3), this.shieldMat);
    this.shield.visible = false;
    this.group.add(this.shield);
    // overdrive aura
    this.auraMat = new THREE.ShaderMaterial({
      uniforms: { uTime: G.uTime, uA: { value: 0 } },
      vertexShader: 'varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vP = position; vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.0); vV = -mv.xyz; gl_Position = projectionMatrix*mv; }',
      fragmentShader: /* glsl */`uniform float uTime; uniform float uA; varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){ float fr = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 1.5);
          float fl = 0.5 + 0.5 * sin(vP.y * 9.0 - uTime * 18.0 + sin(vP.x * 7.0) * 2.0);
          gl_FragColor = vec4(vec3(1.0, 0.45, 0.08) * fr * (0.8 + fl) * 1.6 * uA, 1.0); }`,
      blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
    });
    this.aura = new THREE.Mesh(new THREE.IcosahedronGeometry(BALL_R * 1.35, 3), this.auraMat);
    this.aura.visible = false;
    this.group.add(this.aura);

    // ground glow spot
    this.spotMat = new THREE.ShaderMaterial({
      uniforms: { uColor: { value: this.color.clone() }, uA: { value: 1 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: 'uniform vec3 uColor; uniform float uA; varying vec2 vUv; void main(){ float d = length(vUv-0.5)*2.0; float a = pow(max(1.0-d,0.0), 2.2); gl_FragColor = vec4(uColor*a*uA*1.4, 1.0); }',
      blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
    });
    this.spot = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), this.spotMat);
    this.spot.frustumCulled = false;
    scene.add(this.spot);

    // trail: two perpendicular ribbons
    const N = TRAIL_N;
    this.hist = []; for (let i = 0; i < N; i++) this.hist.push({ p: new THREE.Vector3(), r: new THREE.Vector3(), u: new THREE.Vector3() });
    this.histN = 0; this.histT = 0;
    const g = new THREE.BufferGeometry();
    this.tPos = new Float32Array(N * 4 * 3); this.tA = new Float32Array(N * 4);
    g.setAttribute('position', new THREE.BufferAttribute(this.tPos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aA', new THREE.BufferAttribute(this.tA, 1).setUsage(THREE.DynamicDrawUsage));
    const idx = [];
    for (let r = 0; r < 2; r++) for (let i = 0; i < N - 1; i++) { const a = r * N * 2 + i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    g.setIndex(idx);
    this.trailMat = new THREE.ShaderMaterial({
      uniforms: { uColor: { value: this.color.clone() }, uI: { value: 1 } },
      vertexShader: 'attribute float aA; varying float vA; void main(){ vA = aA; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: 'uniform vec3 uColor; uniform float uI; varying float vA; void main(){ gl_FragColor = vec4(uColor * vA * uI, 1.0); }',
      blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    });
    this.trail = new THREE.Mesh(g, this.trailMat);
    this.trail.frustumCulled = false;
    scene.add(this.trail);
    this.rollQ = new THREE.Quaternion();
    this.lastPos = new THREE.Vector3(); this.hasLast = false;
    this.visible = true;
    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
  }
  setSkin(id, zoneAccent) {
    const sk = skinById(id);
    this.skin = sk;
    this.u.uBase.value.set(sk.base);
    this.u.uPattern.value = sk.pattern;
    if (sk.line) this.u.uLine.value.set(sk.line).multiplyScalar(1.3); else this.u.uLine.value.copy(zoneAccent || this.color).multiplyScalar(1.3);
    if (sk.rim) this.u.uRim.value.set(sk.rim); else this.u.uRim.value.copy(zoneAccent || this.color);
  }
  setZoneAccent(c) {
    if (this.skin.line) return;
    this.u.uLine.value.copy(c).multiplyScalar(1.3);
    this.u.uRim.value.copy(c);
  }
  setVisible(v) { this.visible = v; this.group.visible = v; this.spot.visible = v; this.trail.visible = v; }
  resetTrail() { this.histN = 0; this.hasLast = false; }

  // body: BallBody; track for frames
  update(dt, body, track) {
    const vis = this.visible && body.state !== 'dead';
    this.group.visible = vis;
    if (!vis) { this.spot.visible = false; this.trail.visible = false; return; }
    body.worldPos(_p);
    this.pos.copy(_p);
    if (this.hasLast && dt > 0) this.vel.subVectors(_p, this.lastPos).divideScalar(dt);
    this.group.position.copy(_p);
    // rolling rotation: omega = up x v / r
    const f = track.frame(Math.max(0, body.s), _f);
    _u.set(f.ux, f.uy, f.uz);
    if (this.hasLast) {
      _v.subVectors(_p, this.lastPos);
      _a.crossVectors(_u, _v);
      const ang = _a.length() / BALL_R;
      if (ang > 1e-5 && ang < 3) { _a.normalize(); _q.setFromAxisAngle(_a, ang); this.rollQ.premultiply(_q); this.rollQ.normalize(); }
    }
    this.mesh.quaternion.copy(this.rollQ);
    this.lastPos.copy(_p); this.hasLast = true;
    // shield / overdrive
    this.shield.visible = body.shield > 0 || body.ghostT > 0;
    this.shieldMat.uniforms.uA.value = body.ghostT > 0 ? (Math.sin(performance.now() * 0.05) > 0 ? 1 : 0.2) : 0.9;
    this.aura.visible = body.overdrive > 0;
    this.auraMat.uniforms.uA.value = Math.min(1, body.overdrive * 2);
    this.u.uHot.value = body.overdrive > 0 ? 0.6 : body.boostT > 0 ? 0.35 : 0;
    // ground glow
    if (body.state === 'roll') {
      const g = track.groundAt(body.s, body.x);
      if (g) {
        const above = Math.max(0, body.h - g.h);
        const k = 1 / (1 + above * 0.45);
        track.point(body.s, body.x, g.h + 0.03, _v);
        this.spot.position.copy(_v);
        _a.set(f.tx, f.ty, f.tz);
        const m = new THREE.Matrix4().makeBasis(new THREE.Vector3(f.rx, f.ry, f.rz), _a.negate(), _u);
        this.spot.quaternion.setFromRotationMatrix(m);
        this.spot.scale.setScalar(0.7 + k * 0.5);
        this.spotMat.uniforms.uA.value = k * (this.ghost ? 0.4 : 1);
        this.spot.visible = true;
      } else this.spot.visible = false;
    } else this.spot.visible = false;
    // trail
    this.trail.visible = true;
    this.histT += dt;
    const H = this.hist;
    if (this.histN === 0 || this.histT > 0.008) {
      this.histT = 0;
      const last = H.pop();
      H.unshift(last);
      last.p.copy(_p); last.r.set(f.rx, f.ry, f.rz); last.u.copy(_u);
      this.histN = Math.min(TRAIL_N, this.histN + 1);
    } else {
      H[0].p.copy(_p);
    }
    const n = this.histN, N = TRAIL_N;
    const speed = this.vel.length();
    const inten = Math.min(1, Math.max(0, (speed - 12) / 40)) * (this.ghost ? 0.5 : 1);
    this.trailMat.uniforms.uI.value = 0.08 + inten * 0.6 + (body.boostT > 0 || body.overdrive > 0 ? 0.7 : 0) + (body.grounded ? 0 : 0.25);
    const r0w = 0.2 + inten * 0.18;
    for (let i = 0; i < N; i++) {
      const h = H[Math.min(i, n - 1)];
      const k = 1 - i / (N - 1);
      const w = BALL_R * r0w * k;
      const a = i < n ? k * k * k : 0;
      for (let r = 0; r < 2; r++) {
        const ax = r === 0 ? h.r : h.u;
        const b = (r * N * 2 + i * 2);
        this.tPos[b * 3] = h.p.x - ax.x * w; this.tPos[b * 3 + 1] = h.p.y - ax.y * w; this.tPos[b * 3 + 2] = h.p.z - ax.z * w;
        this.tPos[b * 3 + 3] = h.p.x + ax.x * w; this.tPos[b * 3 + 4] = h.p.y + ax.y * w; this.tPos[b * 3 + 5] = h.p.z + ax.z * w;
        const ra = r === 0 ? a * 0.45 : a;
        this.tA[b] = ra; this.tA[b + 1] = ra;
      }
    }
    this.trail.geometry.attributes.position.needsUpdate = true;
    this.trail.geometry.attributes.aA.needsUpdate = true;
  }
  dispose() {
    this.scene.remove(this.group, this.spot, this.trail);
    this.mesh.geometry.dispose(); this.mat.dispose();
    this.shield.geometry.dispose(); this.shieldMat.dispose();
    this.aura.geometry.dispose(); this.auraMat.dispose();
    this.spot.geometry.dispose(); this.spotMat.dispose();
    this.trail.geometry.dispose(); this.trailMat.dispose();
  }
}
