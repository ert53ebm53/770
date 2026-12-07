// Renderer: multi-view (split-screen) scene pass -> bloom -> per-view post (speed lines,
// chromatic aberration, vignette, damage, flash) -> hue-preserving tone mapping. Adaptive resolution.
// Tone mapping scales each pixel by its brightest channel instead of rolling highlights off to
// white, so over-bright neon stays fully saturated (green stays green, never milky white).
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

export const QUALITY = {
  low: { pr: 0.7, bloom: false, samples: 0, bloomScale: 0.5, fx: 0.5, label: 'LOW' },
  medium: { pr: 1.0, bloom: true, samples: 0, bloomScale: 0.5, fx: 0.8, label: 'MEDIUM' },
  high: { pr: 1.5, bloom: true, samples: 4, bloomScale: 0.75, fx: 1, label: 'HIGH' },
  ultra: { pr: 2.0, bloom: true, samples: 4, bloomScale: 1, fx: 1, label: 'ULTRA' },
};

class MultiViewPass extends Pass {
  constructor(owner) { super(); this.owner = owner; this.needsSwap = false; }
  render(renderer, writeBuffer, readBuffer) {
    const o = this.owner, rt = readBuffer;
    const W = rt.width, H = rt.height;
    renderer.setRenderTarget(rt);
    renderer.setClearColor(0x000000, 1);
    rt.scissorTest = false; rt.viewport.set(0, 0, W, H);
    renderer.setRenderTarget(rt);
    renderer.clear(true, true, false);
    for (const v of o.views) {
      const x = Math.round(v.rect[0] * W), y = Math.round(v.rect[1] * H), w = Math.round(v.rect[2] * W), h = Math.round(v.rect[3] * H);
      rt.viewport.set(x, y, w, h); rt.scissor.set(x, y, w, h); rt.scissorTest = true;
      renderer.setRenderTarget(rt);
      v.camera.aspect = w / Math.max(1, h);
      v.camera.updateProjectionMatrix();
      if (v.before) v.before();
      renderer.render(o.scene, v.camera);
    }
    rt.scissorTest = false; rt.viewport.set(0, 0, W, H); rt.scissor.set(0, 0, W, H);
    renderer.setRenderTarget(rt);
  }
}

const finalShader = {
  uniforms: {
    tDiffuse: { value: null }, uCount: { value: 1 }, uTime: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) },
    uRect: { value: [new THREE.Vector4(0, 0, 1, 1), new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] },
    uFx: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] },   // speed, damage, flash, aberration
    uFx2: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] },  // slowmo, boost, dim, -
    uTint: { value: [new THREE.Vector3(0.2, 1, 0.5), new THREE.Vector3(0.2, 1, 0.5), new THREE.Vector3(0.2, 1, 0.5), new THREE.Vector3(0.2, 1, 0.5)] },
    uGrain: { value: 1 }, uSat: { value: 1.18 },
  },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse; uniform int uCount; uniform float uTime; uniform vec2 uRes; uniform float uGrain; uniform float uSat;
    uniform vec4 uRect[4]; uniform vec4 uFx[4]; uniform vec4 uFx2[4]; uniform vec3 uTint[4];
    varying vec2 vUv;
    float h1(float n) { return fract(sin(n) * 43758.5453); }
    float h2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    // soft-clip the brightest channel and scale the others with it: keeps hue and saturation
    vec3 toneMap(vec3 c) {
      float m = max(max(c.r, c.g), c.b);
      if (m <= 0.7) return c;
      float t = 0.7 + 0.3 * (1.0 - exp(-(m - 0.7) / 0.3));
      return c * (t / m);
    }
    void main() {
      vec4 r = uRect[0]; vec4 fx = uFx[0]; vec4 fx2 = uFx2[0]; vec3 tint = uTint[0];
      for (int i = 1; i < 4; i++) {
        if (i < uCount) {
          vec4 q = uRect[i];
          if (vUv.x >= q.x && vUv.x <= q.x + q.z && vUv.y >= q.y && vUv.y <= q.y + q.w) { r = q; fx = uFx[i]; fx2 = uFx2[i]; tint = uTint[i]; }
        }
      }
      vec2 luv = (vUv - r.xy) / r.zw;
      vec2 c = luv - 0.5;
      float asp = (r.z * uRes.x) / max(1.0, r.w * uRes.y);
      vec2 ca = c * vec2(asp, 1.0);
      float dist = length(ca);
      // chromatic aberration (radial)
      float ab = fx.w * 0.006 * dist * dist * 4.0;
      vec2 dir = c * ab;
      vec2 lo = r.xy + vec2(0.5) / uRes, hi = r.xy + r.zw - vec2(0.5) / uRes;
      vec3 col;
      col.r = texture2D(tDiffuse, clamp(vUv + dir, lo, hi)).r;
      col.g = texture2D(tDiffuse, vUv).g;
      col.b = texture2D(tDiffuse, clamp(vUv - dir, lo, hi)).b;
      // speed lines
      if (fx.x > 0.01) {
        float ang = atan(ca.y, ca.x);
        float bins = 170.0;
        float id = floor(ang * bins / 6.2831853);
        float rnd = h1(id * 13.7 + 1.0);
        float streak = step(0.82, rnd) * smoothstep(0.38, 0.85, dist);
        float travel = fract(dist * 1.3 - uTime * (2.0 + rnd * 2.5) + rnd * 7.0);
        float seg = smoothstep(0.0, 0.05, travel) * (1.0 - smoothstep(0.1, 0.22, travel));
        float across = 1.0 - smoothstep(0.0, 0.2, abs(fract(ang * bins / 6.2831853) - 0.5));
        col += tint * streak * seg * across * fx.x * 0.45;
      }
      // slow motion: desaturate + violet
      if (fx2.x > 0.01) {
        float l = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(l) * vec3(0.85, 0.75, 1.25), fx2.x * 0.55);
      }
      // boost: warm edge glow
      col += vec3(1.0, 0.45, 0.08) * fx2.y * smoothstep(0.45, 0.95, dist) * 0.5;
      // vignette
      col *= mix(1.0, smoothstep(1.05, 0.3, dist), 0.6);
      // damage: red edges + desat
      if (fx.y > 0.01) {
        float l = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(l * 1.2, l * 0.25, l * 0.3), fx.y * 0.6);
        col += vec3(0.8, 0.0, 0.06) * fx.y * smoothstep(0.25, 0.85, dist);
      }
      col += (tint * 0.75 + 0.25) * fx.z;
      col *= 1.0 - fx2.z;
      col = toneMap(col);
      // a little extra saturation keeps the neon punchy
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = clamp(mix(vec3(lum), col, uSat), 0.0, 1.0);
      // grain
      col *= 1.0 + (h2(vUv * uRes + fract(uTime * 7.0) * 100.0) - 0.5) * 0.06 * uGrain;
      // separators
      if (uCount > 1) {
        vec2 px = luv * r.zw * uRes;
        vec2 sz = r.zw * uRes;
        float e = min(min(px.x, sz.x - px.x), min(px.y, sz.y - px.y));
        col = mix(vec3(0.0), col, smoothstep(1.0, 2.5, e));
      }
      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }`,
};

class FinalPass extends Pass {
  constructor() {
    super();
    this.uniforms = THREE.UniformsUtils.clone(finalShader.uniforms);
    this.material = new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: finalShader.vertexShader, fragmentShader: finalShader.fragmentShader, depthTest: false, depthWrite: false });
    this.fsQuad = new FullScreenQuad(this.material);
  }
  render(renderer, writeBuffer, readBuffer) {
    this.uniforms.tDiffuse.value = readBuffer.texture;
    this.uniforms.uRes.value.set(readBuffer.width, readBuffer.height);
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
    this.fsQuad.render(renderer);
  }
}

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false, alpha: false });
    this.r.toneMapping = THREE.NoToneMapping;
    this.r.toneMappingExposure = 1.0;
    this.r.outputColorSpace = THREE.SRGBColorSpace;
    this.r.autoClear = false;
    this.scene = null;
    this.views = [];
    this.qualityName = 'high';
    this.q = QUALITY.high;
    this.prScale = 1; this.slowT = 0; this.fastT = 0;
    this.auto = true;
    this.time = 0;
    this.bloomStrength = 0.55;
    this.setup();
    this.resize();
  }
  setup() {
    if (this.composer) { this.composer.renderTarget1.dispose(); this.composer.renderTarget2.dispose(); }
    const q = this.q;
    const pr = this.pixelRatio();
    this.r.setPixelRatio(pr);
    const w = this.canvas.clientWidth || window.innerWidth, h = this.canvas.clientHeight || window.innerHeight;
    const rt = new THREE.WebGLRenderTarget(Math.max(1, Math.floor(w * pr)), Math.max(1, Math.floor(h * pr)), { type: THREE.HalfFloatType, samples: q.samples });
    this.composer = new EffectComposer(this.r, rt);
    this.mvPass = new MultiViewPass(this);
    this.composer.addPass(this.mvPass);
    this.bloom = null;
    if (q.bloom) {
      this.bloom = new UnrealBloomPass(new THREE.Vector2(w * pr, h * pr), this.bloomStrength, 0, 1.0);
      // keep the glow tight around the neon (small mips); the wide mips only fog the picture
      this.bloom.compositeMaterial.uniforms.bloomFactors.value = [1.0, 0.8, 0.42, 0.12, 0.03];
      const orig = this.bloom.setSize.bind(this.bloom), sc = q.bloomScale;
      this.bloom.setSize = (a, b) => orig(Math.max(64, Math.round(a * sc)), Math.max(64, Math.round(b * sc)));
      this.composer.addPass(this.bloom);
    }
    this.finalPass = new FinalPass();
    this.composer.addPass(this.finalPass);
    this.composer.addPass(new OutputPass());
    this.composer.setPixelRatio(pr);
    this.composer.setSize(w, h);
  }
  pixelRatio() { return Math.max(0.5, Math.min(window.devicePixelRatio || 1, this.q.pr) * this.prScale); }
  setQuality(name) {
    if (!QUALITY[name]) name = 'high';
    this.qualityName = name; this.q = QUALITY[name]; this.prScale = 1;
    this.setup();
  }
  resize() {
    const w = this.canvas.clientWidth || window.innerWidth, h = this.canvas.clientHeight || window.innerHeight;
    if (w === this.w && h === this.h) return;
    this.w = w; this.h = h;
    this.r.setSize(w, h, false);
    this.composer.setPixelRatio(this.pixelRatio());
    this.composer.setSize(w, h);
  }
  // adaptive resolution: drop pixel ratio when frames are slow for a while, raise when fast
  adapt(frameDt) {
    if (!this.auto) return;
    if (frameDt > 1 / 45) { this.slowT += frameDt; this.fastT = 0; } else if (frameDt < 1 / 58) { this.fastT += frameDt; this.slowT = Math.max(0, this.slowT - frameDt * 0.5); }
    if (this.slowT > 2.5 && this.prScale > 0.55) {
      this.prScale = Math.max(0.55, this.prScale - 0.15); this.slowT = 0;
      this.composer.setPixelRatio(this.pixelRatio()); this.r.setPixelRatio(this.pixelRatio()); this.composer.setSize(this.w, this.h);
    } else if (this.fastT > 8 && this.prScale < 1) {
      this.prScale = Math.min(1, this.prScale + 0.1); this.fastT = 0;
      this.composer.setPixelRatio(this.pixelRatio()); this.r.setPixelRatio(this.pixelRatio()); this.composer.setSize(this.w, this.h);
    }
  }
  // views: [{ rect:[x,y,w,h] (0..1, origin bottom-left), camera, before(), fx:{speed,damage,flash,aberr,slow,boost,dim} }]
  render(scene, views, dt, bloom = 1) {
    this.resize();
    this.time += dt;
    this.scene = scene;
    this.views = views;
    const u = this.finalPass.uniforms;
    u.uCount.value = views.length;
    u.uTime.value = this.time;
    u.uGrain.value = this.q.fx;
    views.forEach((v, i) => {
      u.uRect.value[i].set(v.rect[0], v.rect[1], v.rect[2], v.rect[3]);
      const f = v.fx || {};
      u.uFx.value[i].set(f.speed || 0, f.damage || 0, f.flash || 0, f.aberr || 0);
      u.uFx2.value[i].set(f.slow || 0, f.boost || 0, f.dim || 0, 0);
      if (f.tint) u.uTint.value[i].set(f.tint.r, f.tint.g, f.tint.b);
    });
    if (this.bloom) this.bloom.strength = this.bloomStrength * bloom;
    this.composer.render(dt);
  }
}

// split-screen layouts (rect origin bottom-left)
export function layoutViews(n, aspect) {
  if (n <= 1) return [[0, 0, 1, 1]];
  if (n === 2) return aspect < 1.1 ? [[0, 0.5, 1, 0.5], [0, 0, 1, 0.5]] : [[0, 0.5, 1, 0.5], [0, 0, 1, 0.5]];
  return [[0, 0.5, 0.5, 0.5], [0.5, 0.5, 0.5, 0.5], [0, 0, 0.5, 0.5], [0.5, 0, 0.5, 0.5]];
}
