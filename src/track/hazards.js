// Hazard shapes live in track space: s (along), x (lateral), y (height above the surface).
// Every function is a pure function of race time t so bots, ghosts and peers agree.
export const BEAT = 60 / 140;

export function boxDist(ds, dx, y, hl, hw, y0, y1) {
  const qx = Math.abs(ds) - hl, qy = Math.abs(dx) - hw;
  const yc = (y0 + y1) * 0.5, hh = (y1 - y0) * 0.5;
  const qz = Math.abs(y - yc) - hh;
  const ox = qx > 0 ? qx : 0, oy = qy > 0 ? qy : 0, oz = qz > 0 ? qz : 0;
  const outside = Math.sqrt(ox * ox + oy * oy + oz * oz);
  const m = Math.max(qx, qy, qz);
  return outside + (m < 0 ? m : 0);
}

const fract = v => v - Math.floor(v);

export function moverX(hz, t) { return hz.x + hz.ax * Math.sin(hz.om * t + hz.ph); }
export function sweeperAngle(hz, t) { return hz.ph + hz.om * t; }
export function laserPhase(hz, t) { return fract((t + hz.ph) / hz.period); }
export function laserOn(hz, t) { return laserPhase(hz, t) < hz.duty; }
// seconds until the laser switches on (0 if on)
export function laserWarn(hz, t) {
  const u = laserPhase(hz, t);
  if (u < hz.duty) return 0;
  return (1 - u) * hz.period;
}
export function crusherBottom(hz, t) {
  const u = fract(t * hz.f + hz.ph);
  if (u < 0.1) return hz.up * (1 - u / 0.1);
  if (u < 0.42) return 0;
  const k = (u - 0.42) / 0.58;
  return hz.up * k * k * (3 - 2 * k);
}

// signed distance from point (s, x, y) to hazard volume at time t (negative = inside)
export function hazardDist(hz, s, x, y, t) {
  if (hz.dead) return 1e9;
  switch (hz.type) {
    case 'block': case 'pillar': case 'hurdle':
      return boxDist(s - hz.s, x - hz.x, y, hz.l, hz.w, hz.y0, hz.y1);
    case 'mover':
      return boxDist(s - hz.s, x - moverX(hz, t), y, hz.l, hz.w, hz.y0, hz.y1);
    case 'sweeper': {
      const a = sweeperAngle(hz, t), ds = s - hz.s, dx = x - hz.x;
      const c = Math.cos(a), sn = Math.sin(a);
      const u = ds * c + dx * sn, v = -ds * sn + dx * c;
      const bar = boxDist(u, v, y, hz.L, hz.th, hz.y0, hz.y1);
      const hub = boxDist(ds, dx, y, 0.5, 0.5, 0, hz.y1 + 0.35);
      return bar < hub ? bar : hub;
    }
    case 'laser':
      if (!laserOn(hz, t)) return 1e9;
      return boxDist(s - hz.s, x - (hz.x0 + hz.x1) * 0.5, y, 0.12, (hz.x1 - hz.x0) * 0.5, hz.y0, hz.y1);
    case 'crusher': {
      const b = crusherBottom(hz, t);
      return boxDist(s - hz.s, x - hz.x, y, hz.l, hz.w, b, b + hz.hgt);
    }
  }
  return 1e9;
}

// can a ball clear this hazard with a jump?
export function jumpable(hz) {
  return (hz.type === 'hurdle' || hz.type === 'laser' || hz.type === 'sweeper' || hz.type === 'block') && hz.y1 <= 1.25;
}
