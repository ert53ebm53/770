// Sky dome (gradient, sun/moon/planet, stars, aurora, nebula, clouds, lightning flash) and
// a two-layer mountain ring with glowing ridgelines that morphs between zone styles.
import * as THREE from 'three';
import { G } from './shaders.js';
import { noise1 } from '../core/mathx.js';

const NOISE = /* glsl */`
float hash(vec3 p) { p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13)); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vnoise(vec3 x) {
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * vnoise(p); p *= 2.03; a *= 0.5; } return v; }
`;

export class Sky {
  constructor(scene) {
    const u = this.u = {
      uTop: { value: new THREE.Color() }, uMid: { value: new THREE.Color() }, uHorizon: { value: new THREE.Color() }, uBottom: { value: new THREE.Color() },
      uSunColor: { value: new THREE.Color() }, uSunDir: { value: new THREE.Vector3(0, 0.2, -1) }, uCloudColor: { value: new THREE.Color() },
      uSunSize: { value: 0.05 }, uSunGlow: { value: 0.5 }, uStripes: { value: 0 }, uPlanet: { value: 0 },
      uStars: { value: 1 }, uAurora: { value: 0 }, uClouds: { value: 0 }, uNebula: { value: 0 }, uFlash: G.uFlash, uTime: G.uTime,
    };
    this.mat = new THREE.ShaderMaterial({
      uniforms: u, side: THREE.BackSide, depthWrite: false, depthTest: false,
      vertexShader: /* glsl */`varying vec3 vDir; void main() { vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,
      fragmentShader: /* glsl */`
        uniform vec3 uTop, uMid, uHorizon, uBottom, uSunColor, uSunDir, uCloudColor;
        uniform float uSunSize, uSunGlow, uStripes, uPlanet, uStars, uAurora, uClouds, uNebula, uFlash, uTime;
        varying vec3 vDir;
        ${NOISE}
        void main() {
          vec3 d = normalize(vDir);
          float y = d.y;
          vec3 col = y > 0.0 ? mix(mix(uHorizon, uMid, smoothstep(0.0, 0.22, y)), uTop, smoothstep(0.2, 0.85, y)) : mix(uHorizon, uBottom, smoothstep(0.0, -0.25, y));
          col += uHorizon * 0.35 * exp(-abs(y) * 16.0);
          if (uStars > 0.01 && y > -0.05) {
            vec3 p = d * 230.0; vec3 i = floor(p); vec3 f = fract(p) - 0.5;
            float h = hash(i);
            if (h > 0.962) {
              vec3 o = vec3(hash(i + 1.3), hash(i + 2.7), hash(i + 4.1)) - 0.5;
              float dist = length(f - o * 0.6);
              float tw = 0.55 + 0.45 * sin(uTime * (1.5 + h * 7.0) + h * 40.0);
              col += vec3(0.85, 0.9, 1.0) * smoothstep(0.14, 0.0, dist) * tw * uStars * smoothstep(-0.05, 0.25, y) * (h - 0.962) * 30.0;
            }
          }
          if (uNebula > 0.01) {
            float n = fbm(d * 2.6 + vec3(0.0, uTime * 0.006, 0.0));
            float n2 = fbm(d * 5.5 + 7.0);
            col += mix(vec3(0.75, 0.1, 0.9), vec3(0.05, 0.45, 1.0), n2) * pow(n, 3.0) * 3.0 * uNebula * smoothstep(-0.3, 0.3, y);
          }
          if (uAurora > 0.01 && y > 0.0) {
            float a = 0.0;
            for (int k = 0; k < 3; k++) {
              float fk = float(k);
              vec2 q = d.xz / (y + 0.25) * (0.55 + fk * 0.17);
              float band = sin(q.x * 2.0 + fbm(vec3(q * 1.4, uTime * 0.04 + fk)) * 6.5 + uTime * 0.12);
              a += smoothstep(0.82, 1.0, band) * (1.0 - fk * 0.25);
            }
            a *= smoothstep(0.04, 0.3, y) * (1.0 - smoothstep(0.55, 0.95, y));
            col += mix(vec3(0.1, 1.0, 0.55), vec3(0.65, 0.2, 1.0), smoothstep(0.15, 0.6, y)) * a * uAurora;
          }
          vec3 sdir = normalize(uSunDir);
          float sd = dot(d, sdir);
          if (uSunSize > 0.001) {
            float ang = acos(clamp(sd, -1.0, 1.0));
            float disc = 1.0 - smoothstep(uSunSize * 0.96, uSunSize, ang);
            if (uStripes > 0.5) {
              float yy = (d.y - sdir.y) / uSunSize;
              float stripe = step(0.0, sin(yy * 24.0 + uTime * 1.2));
              disc *= mix(1.0, stripe, smoothstep(0.15, -0.7, yy));
              vec3 sc = mix(uSunColor * 1.15, vec3(1.1, 0.12, 0.5), smoothstep(0.7, -0.9, yy));
              col = mix(col, sc, disc);
            } else if (uPlanet > 0.5) {
              vec3 n = normalize(d - sdir * sd);
              float band = fbm(vec3((d.y - sdir.y) / uSunSize * 3.0, 0.0, 1.0) + d * 4.0);
              float light = clamp(0.25 + dot(n, normalize(vec3(-0.6, 0.6, 0.3))) * 0.9, 0.05, 1.0);
              col = mix(col, uSunColor * (0.35 + band * 0.9) * light, disc);
              float ringD = abs(ang - uSunSize * 1.55) / uSunSize;
              float ringMask = step(abs(d.y - sdir.y) / uSunSize, 0.28) * (1.0 - step(ang, uSunSize));
              col += uSunColor * smoothstep(0.12, 0.0, ringD) * 0.6 * ringMask;
            } else {
              col = mix(col, uSunColor * 1.2, disc);
            }
            col += uSunColor * pow(max(sd, 0.0), 26.0 / max(uSunGlow, 0.05)) * uSunGlow * 0.3;
          }
          if (uClouds > 0.01) {
            vec2 q = d.xz / (abs(y) + 0.12);
            float c = fbm(vec3(q * 0.55 + vec2(uTime * 0.008, 0.0), uTime * 0.015));
            float cov = smoothstep(1.0 - uClouds * 0.7, 1.0 - uClouds * 0.7 + 0.32, c);
            float fade = smoothstep(-0.02, 0.1, y) * (1.0 - smoothstep(0.6, 0.95, y));
            col = mix(col, uCloudColor * (0.65 + 0.7 * c) + uFlash * 0.7, cov * fade * 0.85);
          }
          col += uFlash * vec3(0.35, 0.42, 0.6) * (0.4 + 0.6 * smoothstep(-0.1, 0.5, y));
          gl_FragColor = vec4(col, 1.0);
        }`,
    });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(1900, 48, 24), this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = -1000;
    scene.add(this.mesh);
    this.mountains = new Mountains(scene);
  }
  apply(env) {
    const u = this.u;
    u.uTop.value.copy(env.top); u.uMid.value.copy(env.mid); u.uHorizon.value.copy(env.horizon); u.uBottom.value.copy(env.bottom);
    u.uSunColor.value.copy(env.sun); u.uSunDir.value.copy(env.sunDir); u.uCloudColor.value.copy(env.cloud);
    u.uSunSize.value = env.sunSize; u.uSunGlow.value = env.sunGlow; u.uStripes.value = env.stripes; u.uPlanet.value = env.planet;
    u.uStars.value = env.stars; u.uAurora.value = env.aurora; u.uClouds.value = env.clouds; u.uNebula.value = env.nebula;
    this.mountains.apply(env);
  }
  follow(cam) { this.mesh.position.copy(cam.position); this.mountains.follow(cam); }
}

const STYLES = {
  jagged: i => Math.pow(noise1(i * 0.09, 3), 1.6) * 210 + noise1(i * 0.5, 9) * 40 + 20,
  smooth: i => noise1(i * 0.04, 5) * 150 + noise1(i * 0.15, 2) * 30 + 15,
  mesa: i => Math.round((noise1(i * 0.05, 7) * 150 + 10) / 45) * 45 + noise1(i * 0.6, 4) * 6,
  peaks: i => Math.pow(noise1(i * 0.12, 11), 3) * 330 + noise1(i * 0.7, 1) * 25 + 10,
  none: () => -80,
};

class Mountains {
  constructor(scene) {
    this.layers = [];
    this.style = null;
    for (const [R, scale, dark] of [[1700, 1.0, 0], [1250, 0.55, 1]]) {
      const N = 240;
      const pos = [], aV = [], idx = [];
      for (let i = 0; i <= N; i++) {
        const a = (i / N) * Math.PI * 2;
        const x = Math.cos(a) * R, z = Math.sin(a) * R;
        pos.push(x, 0, z, x, 0, z); aV.push(0, 1);
        if (i < N) { const b = i * 2; idx.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('aV', new THREE.Float32BufferAttribute(aV, 1));
      g.setAttribute('aH0', new THREE.Float32BufferAttribute(new Float32Array(aV.length), 1));
      g.setAttribute('aH1', new THREE.Float32BufferAttribute(new Float32Array(aV.length), 1));
      g.setIndex(idx);
      const u = { uMorph: { value: 1 }, uTopCol: { value: new THREE.Color() }, uBotCol: { value: new THREE.Color() }, uRim: { value: new THREE.Color() }, uScale: { value: scale }, uFlash: G.uFlash, uAlpha: { value: 1 } };
      const mat = new THREE.ShaderMaterial({
        uniforms: u, depthWrite: false, transparent: true, side: THREE.DoubleSide,
        vertexShader: /* glsl */`
          attribute float aV; attribute float aH0; attribute float aH1; uniform float uMorph; uniform float uScale;
          varying float vV; varying float vTop; varying float vY;
          void main() {
            float h = mix(aH0, aH1, uMorph) * uScale;
            vec3 p = position; p.y = aV > 0.5 ? h - 60.0 : -700.0;
            vV = aV; vY = p.y; vTop = h - 60.0;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
          }`,
        fragmentShader: /* glsl */`
          uniform vec3 uTopCol; uniform vec3 uBotCol; uniform vec3 uRim; uniform float uFlash; uniform float uAlpha;
          varying float vV; varying float vTop; varying float vY;
          void main() {
            float k = smoothstep(0.0, 1.0, vV);
            vec3 c = mix(uBotCol, uTopCol, pow(k, 3.0));
            float rim = exp(-(1.0 - vV) * 90.0);
            c += uRim * rim * 1.6 + uFlash * 0.2;
            gl_FragColor = vec4(c, uAlpha);
          }`,
      });
      const mesh = new THREE.Mesh(g, mat);
      mesh.frustumCulled = false;
      mesh.renderOrder = -900 + dark;
      scene.add(mesh);
      this.layers.push({ mesh, g, u, R });
    }
    this.morphT = 1;
  }
  setStyle(style, instant) {
    if (style === this.style) return;
    this.style = style;
    const fn = STYLES[style] || STYLES.jagged;
    for (const L of this.layers) {
      const h0 = L.g.attributes.aH0, h1 = L.g.attributes.aH1;
      const m = L.u.uMorph.value;
      for (let i = 0; i < h0.count; i++) h0.array[i] = h0.array[i] + (h1.array[i] - h0.array[i]) * m;
      const off = L.R * 0.01;
      for (let i = 0; i < h1.count; i += 2) {
        const seg = i / 2;
        const v = fn(seg + off * 7);
        h1.array[i] = v; h1.array[i + 1] = v;
      }
      h0.needsUpdate = true; h1.needsUpdate = true;
      L.u.uMorph.value = instant ? 1 : 0;
    }
  }
  apply(env) {
    if (!this.style) this.setStyle(env.mStyle, true);
    const [near, far] = [this.layers[1], this.layers[0]];
    far.u.uTopCol.value.copy(env.m1); far.u.uBotCol.value.copy(env.horizon).lerp(env.m0, 0.5);
    near.u.uTopCol.value.copy(env.m0); near.u.uBotCol.value.copy(env.m0).lerp(env.fog, 0.3);
    far.u.uRim.value.copy(env.grid).multiplyScalar(0.55);
    near.u.uRim.value.copy(env.edge).multiplyScalar(0.35);
    for (const L of this.layers) L.u.uAlpha.value = env.mAlpha;
  }
  update(dt) { for (const L of this.layers) if (L.u.uMorph.value < 1) L.u.uMorph.value = Math.min(1, L.u.uMorph.value + dt * 0.4); }
  follow(cam) { for (const L of this.layers) L.mesh.position.set(cam.position.x, cam.position.y, cam.position.z); }
}
