// Shared shader materials. All world materials share fog / time / flash uniforms so one update per
// view (split-screen) re-themes the whole scene. Colours are linear; OutputPass does tone mapping.
import { ShaderMaterial, Color, AdditiveBlending, DoubleSide, Vector3 } from 'three';

export const G = {
  uTime: { value: 0 },
  uFogColor: { value: new Color(0x04170e) },
  uFogDensity: { value: 0.0045 },
  uFlash: { value: 0 },
  uPulse: { value: 0 },          // music-synced beat pulse 0..1
};

const FOG_V = /* glsl */`
varying vec3 vViewPos;
`;
const FOG_F = /* glsl */`
uniform vec3 uFogColor; uniform float uFogDensity; uniform float uFlash;
varying vec3 vViewPos;
vec3 applyFog(vec3 col) {
  float d = length(vViewPos);
  float f = 1.0 - exp(-uFogDensity * uFogDensity * d * d);
  return mix(col, uFogColor + uFlash * 0.35, clamp(f, 0.0, 1.0));
}
`;

// ---------- track floor (top faces, sides, pads) ----------
export function floorMaterial() {
  return new ShaderMaterial({
    uniforms: { uTime: G.uTime, uFogColor: G.uFogColor, uFogDensity: G.uFogDensity, uFlash: G.uFlash, uPulse: G.uPulse },
    vertexShader: /* glsl */`
      attribute vec2 aUV; attribute vec3 aBase; attribute vec3 aLine; attribute float aKind;
      varying vec2 vUV; varying vec3 vBase; varying vec3 vLine; varying float vKind;
      ${FOG_V}
      void main() {
        vUV = aUV; vBase = aBase; vLine = aLine; vKind = aKind;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewPos = mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      uniform float uTime; uniform float uPulse;
      varying vec2 vUV; varying vec3 vBase; varying vec3 vLine; varying float vKind;
      ${FOG_F}
      float gridLine(vec2 p, float w) {
        vec2 fw = max(fwidth(p), vec2(1e-4));
        vec2 g = abs(fract(p - 0.5) - 0.5) / fw;
        float l = min(g.x, g.y);
        float fade = 1.0 - smoothstep(0.25, 0.6, max(fw.x, fw.y));
        return (1.0 - min(l / w, 1.0)) * fade;
      }
      void main() {
        vec3 col = vBase;
        if (vKind < 0.5) {
          vec2 p = vUV / 2.0;
          float major = gridLine(p, 1.3);
          float minor = gridLine(vUV / 0.5, 0.8) * 0.18;
          vec2 cell = floor(p);
          float checker = mod(cell.x + cell.y, 2.0);
          col *= 1.0 + checker * 0.35;
          col += vLine * (major * (0.9 + uPulse * 0.35) + minor);
          // travelling scan glow
          float scan = smoothstep(0.0, 1.0, 1.0 - abs(fract(vUV.y * 0.02 - uTime * 0.15) - 0.5) * 8.0);
          col += vLine * scan * 0.08;
        } else if (vKind < 1.5) {
          float k = clamp(vUV.x, 0.0, 1.0);
          col = vBase * (0.9 - k * 0.6) + vLine * (0.22 * (1.0 - k));
        } else if (vKind < 2.5) {
          // boost pad: forward-running chevrons
          float c = fract((vUV.y + abs(vUV.x) * 0.9) * 0.6 - uTime * 2.4);
          float chev = smoothstep(0.45, 0.5, c) * (1.0 - smoothstep(0.75, 0.8, c));
          col = vBase * 0.5 + vec3(1.0, 0.55, 0.1) * (0.35 + chev * 2.6);
        } else if (vKind < 3.5) {
          // jump pad: concentric pulses
          float r = length(vUV * vec2(1.0, 0.7));
          float ring = smoothstep(0.35, 0.5, fract(r * 0.8 - uTime * 1.8)) * (1.0 - smoothstep(0.6, 0.75, fract(r * 0.8 - uTime * 1.8)));
          col = vBase * 0.6 + vec3(0.2, 0.9, 1.0) * (0.4 + ring * 2.4);
        } else if (vKind < 4.5) {
          // ramp: brighter grid + rising stripes
          float st = smoothstep(0.4, 0.5, fract(vUV.y * 0.8 - uTime * 1.2));
          col += vLine * (gridLine(vUV / 2.0, 1.4) + st * 0.5);
        } else {
          // finish line: checkers
          vec2 c = floor(vUV / 0.8);
          float ch = mod(c.x + c.y, 2.0);
          col = mix(vec3(0.02), vec3(2.2), ch);
        }
        col += uFlash * vLine * 0.6;
        gl_FragColor = vec4(applyFog(col), 1.0);
      }`,
  });
}

// ---------- emissive strips (edges, frames, tunnel rings) ----------
export function glowMaterial({ additive = false, intensity = 2.4 } = {}) {
  const extra = additive ? { blending: AdditiveBlending, transparent: true, depthWrite: false } : {};
  return new ShaderMaterial({
    ...extra,
    uniforms: { uFogColor: G.uFogColor, uFogDensity: G.uFogDensity, uFlash: G.uFlash, uPulse: G.uPulse, uIntensity: { value: intensity } },
    vertexShader: /* glsl */`
      attribute vec3 aCol; varying vec3 vCol;
      ${FOG_V}
      void main() { vCol = aCol; vec4 mv = modelViewMatrix * vec4(position, 1.0); vViewPos = mv.xyz; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: /* glsl */`
      uniform float uIntensity; uniform float uPulse; varying vec3 vCol;
      ${FOG_F}
      void main() { vec3 c = vCol * (uIntensity + uPulse * 0.6); gl_FragColor = vec4(applyFog(c), 1.0); }`,
  });
}

// ---------- hazards: dark cores, hot edges, warning stripes ----------
export function hazardMaterial() {
  return new ShaderMaterial({
    uniforms: { uTime: G.uTime, uFogColor: G.uFogColor, uFogDensity: G.uFogDensity, uFlash: G.uFlash, uPulse: G.uPulse, uAlpha: { value: 1 } },
    vertexShader: /* glsl */`
      attribute vec2 aFUV; attribute vec2 aFSize; attribute vec3 aCore; attribute vec3 aEdge;
      varying vec2 vFUV; varying vec2 vFSize; varying vec3 vCore; varying vec3 vEdge;
      ${FOG_V}
      void main() {
        vFUV = aFUV; vFSize = aFSize; vCore = aCore; vEdge = aEdge;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewPos = mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      uniform float uTime; uniform float uPulse; uniform float uAlpha;
      varying vec2 vFUV; varying vec2 vFSize; varying vec3 vCore; varying vec3 vEdge;
      ${FOG_F}
      void main() {
        vec2 d2 = min(vFUV, vFSize - vFUV);
        float d = min(d2.x, d2.y);
        float edge = 1.0 - smoothstep(0.05, 0.12, d);
        float inner = 1.0 - smoothstep(0.0, 0.5, d);
        float stripes = step(0.5, fract((vFUV.x + vFUV.y) * 1.3 - uTime * 0.6));
        vec3 col = vCore * (0.42 + stripes * 0.2 + inner * 0.38) * (0.93 + 0.1 * sin(uTime * 6.0));
        col += vEdge * edge * (2.2 + uPulse * 0.8);
        gl_FragColor = vec4(applyFog(col), uAlpha);
      }`,
  });
}

// ---------- decor solids (dark bodies with soft gradient) ----------
export function solidMaterial() {
  return new ShaderMaterial({
    uniforms: { uFogColor: G.uFogColor, uFogDensity: G.uFogDensity, uFlash: G.uFlash },
    vertexShader: /* glsl */`
      attribute vec3 aCol; varying vec3 vCol; varying vec3 vN;
      ${FOG_V}
      void main() { vCol = aCol; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vViewPos = mv.xyz; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: /* glsl */`
      varying vec3 vCol; varying vec3 vN;
      ${FOG_F}
      void main() {
        float l = 0.55 + 0.45 * max(dot(vN, normalize(vec3(0.3, 0.8, 0.5))), 0.0);
        float rim = pow(1.0 - abs(dot(vN, normalize(-vViewPos))), 3.0);
        vec3 c = vCol * l + vCol * rim * 1.5;
        gl_FragColor = vec4(applyFog(c), 1.0);
      }`,
  });
}

export function lineMaterial(intensity = 1.6) {
  return new ShaderMaterial({
    uniforms: { uFogColor: G.uFogColor, uFogDensity: G.uFogDensity, uFlash: G.uFlash, uPulse: G.uPulse, uIntensity: { value: intensity } },
    vertexShader: /* glsl */`
      attribute vec3 aCol; varying vec3 vCol;
      ${FOG_V}
      void main() { vCol = aCol; vec4 mv = modelViewMatrix * vec4(position, 1.0); vViewPos = mv.xyz; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: /* glsl */`
      uniform float uIntensity; uniform float uPulse; varying vec3 vCol;
      ${FOG_F}
      void main() { gl_FragColor = vec4(applyFog(vCol * (uIntensity + uPulse * 0.4)), 1.0); }`,
  });
}

// translucent animated membrane for zone portals / shields
export function membraneMaterial(color) {
  return new ShaderMaterial({
    uniforms: { uTime: G.uTime, uColor: { value: new Color(color) }, uAlpha: { value: 0.5 }, uFogColor: G.uFogColor, uFogDensity: G.uFogDensity, uFlash: G.uFlash },
    vertexShader: /* glsl */`
      varying vec2 vUv; ${FOG_V}
      void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vViewPos = mv.xyz; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: /* glsl */`
      uniform float uTime; uniform vec3 uColor; uniform float uAlpha; varying vec2 vUv;
      ${FOG_F}
      void main() {
        vec2 p = vUv - 0.5;
        float hex = abs(sin((p.x * 26.0 + sin(p.y * 20.0 + uTime) * 0.6)) * sin(p.y * 26.0 - uTime * 2.0));
        float edge = smoothstep(0.32, 0.5, max(abs(p.x), abs(p.y)));
        float scan = smoothstep(0.96, 1.0, sin(p.y * 40.0 - uTime * 6.0));
        float a = (0.035 + hex * 0.07 + edge * 0.45 + scan * 0.2) * uAlpha;
        gl_FragColor = vec4(applyFog(uColor * 1.4), a);
      }`,
    transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
  });
}

export const tmpV = new Vector3();
