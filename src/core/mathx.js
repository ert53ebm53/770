export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const invLerp = (a, b, v) => (b === a ? 0 : (v - a) / (b - a));
export const saturate = v => (v < 0 ? 0 : v > 1 ? 1 : v);
export const smoothstep = (a, b, v) => { const t = saturate((v - a) / (b - a)); return t * t * (3 - 2 * t); };
// frame-rate independent exponential smoothing
export const damp = (cur, target, lambda, dt) => cur + (target - cur) * (1 - Math.exp(-lambda * dt));
export const approach = (cur, target, step) => (cur < target ? Math.min(target, cur + step) : Math.max(target, cur - step));
export const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
export const easeInOut = t => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
export const TAU = Math.PI * 2;
export function fmtInt(n) { return Math.floor(n).toLocaleString('en-US'); }
export function fmtTime(sec, decimals = 2) {
  if (!isFinite(sec)) return '--:--';
  const neg = sec < 0; sec = Math.abs(sec);
  const m = Math.floor(sec / 60);
  const s = sec - m * 60;
  const ss = s.toFixed(decimals).padStart(decimals ? 3 + decimals : 2, '0');
  return (neg ? '-' : '') + m + ':' + ss;
}
// value noise 1D (smooth), deterministic
export function noise1(x, seed = 0) {
  const i = Math.floor(x), f = x - i;
  const h = n => { let t = Math.imul((n + seed * 374761393) | 0, 668265263); t = Math.imul(t ^ (t >>> 13), 1274126177); return ((t ^ (t >>> 16)) >>> 0) / 4294967296; };
  const u = f * f * (3 - 2 * f);
  return lerp(h(i), h(i + 1), u);
}
