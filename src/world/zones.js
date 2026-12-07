// Zone themes: palettes, sky, weather, scenery and the gameplay modifier each zone introduces.
// Zones 1-11 are hand-designed; beyond that zones are generated forever from the run seed.
import { Color } from 'three';
import { RNG, hashString } from '../core/rng.js';
import { S0, ZONE_LEN } from '../config.js';
import { smoothstep, clamp } from '../core/mathx.js';

const P = [
  {
    name: 'GENESIS GRID', feature: null,
    floor: '#03110a', grid: '#14b863', edge: '#3dff96', side: '#020a06', hazard: '#ff2424', hazardEdge: '#ff5a3a', accent: '#39ff88',
    sky: { top: '#000302', mid: '#010e08', horizon: '#08391f', bottom: '#000100' }, fog: '#020d07', fogDensity: 0.004,
    sun: { color: '#4dff97', elev: 0.16, azim: 0.5, size: 0.045, glow: 0.5, stripes: 0 },
    stars: 1, aurora: 0, clouds: 0.16, cloudColor: '#0a2c1a', nebula: 0,
    mountains: ['#01120a', '#032414'], mStyle: 'jagged', decor: ['pylon', 'cube', 'frame'],
    weather: [['clear', 3], ['drizzle', 2], ['data', 2]], bloom: 1, mods: {},
  },
  {
    name: 'CYAN ABYSS', feature: 'RAMPS · GAP JUMPS',
    floor: '#021018', grid: '#0f9fc0', edge: '#3ee8ff', side: '#010a10', hazard: '#ff2d6f', hazardEdge: '#ffa3c2', accent: '#3ee8ff',
    sky: { top: '#00030a', mid: '#021a33', horizon: '#0b5a7a', bottom: '#000308' }, fog: '#05243c', fogDensity: 0.0048,
    sun: { color: '#5ae9ff', elev: 0.32, azim: -0.6, size: 0.04, glow: 0.4, stripes: 0 },
    stars: 0.6, aurora: 0, clouds: 0.55, cloudColor: '#0a3550', nebula: 0,
    mountains: ['#03182a', '#082e46'], mStyle: 'smooth', decor: ['ring', 'orb', 'frame'],
    weather: [['rain', 3], ['drizzle', 2], ['clear', 1]], bloom: 1, mods: {},
  },
  {
    name: 'SYNTH SUNSET', feature: 'MOVING BLOCKS · TUNNELS',
    floor: '#11041a', grid: '#c41f99', edge: '#ff4fd8', side: '#0a0210', hazard: '#ffc400', hazardEdge: '#fff2a8', accent: '#ff4fd8',
    sky: { top: '#0a0220', mid: '#3a0a4f', horizon: '#ff6a3d', bottom: '#12031c' }, fog: '#3a0f3f', fogDensity: 0.0036,
    sun: { color: '#ffb347', elev: 0.07, azim: 0, size: 0.17, glow: 1, stripes: 1 },
    stars: 0.5, aurora: 0, clouds: 0.15, cloudColor: '#5a1a5a', nebula: 0,
    mountains: ['#1a0526', '#2c0b3c'], mStyle: 'jagged', decor: ['pyramid', 'frame', 'pylon'],
    weather: [['clear', 3], ['meteors', 1]], bloom: 1.1, mods: {},
  },
  {
    name: 'DUNE STORM', feature: 'ROTATING SWEEPERS',
    floor: '#140b03', grid: '#c27612', edge: '#ffb03b', side: '#0c0602', hazard: '#ff2b2b', hazardEdge: '#ffb0a0', accent: '#ffb03b',
    sky: { top: '#2a1405', mid: '#6b3a12', horizon: '#d98a3c', bottom: '#1a0c03' }, fog: '#6b4220', fogDensity: 0.0056,
    sun: { color: '#ffbb4a', elev: 0.26, azim: 0.9, size: 0.07, glow: 0.8, stripes: 0 },
    stars: 0, aurora: 0, clouds: 0.4, cloudColor: '#8a5a2a', nebula: 0,
    mountains: ['#3a1e08', '#5a2f0e'], mStyle: 'mesa', decor: ['mesa', 'obelisk', 'frame'],
    weather: [['sand', 3], ['clear', 1]], bloom: 0.9, mods: {},
  },
  {
    name: 'CRYO PEAK', feature: 'LASER GATES',
    floor: '#081420', grid: '#6aa8ff', edge: '#d0ecff', side: '#050c14', hazard: '#ff3355', hazardEdge: '#ffb3c0', accent: '#9fd8ff',
    sky: { top: '#01030d', mid: '#0a1a3a', horizon: '#3a6a9a', bottom: '#02040a' }, fog: '#0e1d33', fogDensity: 0.0045,
    sun: { color: '#8ccaff', elev: 0.36, azim: -0.3, size: 0.035, glow: 0.4, stripes: 0 },
    stars: 1, aurora: 1, clouds: 0.2, cloudColor: '#2a4060', nebula: 0,
    mountains: ['#0d1d33', '#1f3a58'], mStyle: 'peaks', decor: ['crystal', 'spike', 'frame'],
    weather: [['snow', 3], ['blizzard', 1], ['clear', 1]], bloom: 1, mods: {},
  },
  {
    name: 'MAGMA CORE', feature: 'CRUSHERS · PILLAR FIELDS',
    floor: '#130403', grid: '#c42a0f', edge: '#ff5a1f', side: '#0b0202', hazard: '#ffd000', hazardEdge: '#fff3a0', accent: '#ff6a2a',
    sky: { top: '#050000', mid: '#2a0603', horizon: '#8a1f05', bottom: '#0a0100' }, fog: '#3a0c04', fogDensity: 0.005,
    sun: { color: '#ff7a2d', elev: 0.05, azim: 0.3, size: 0.12, glow: 1.2, stripes: 0 },
    stars: 0.2, aurora: 0, clouds: 0.6, cloudColor: '#2a0a05', nebula: 0,
    mountains: ['#1a0402', '#2e0903'], mStyle: 'jagged', decor: ['rock', 'pylon', 'spike'],
    weather: [['embers', 3], ['ash', 2]], bloom: 1.15, mods: {},
  },
  {
    name: 'TOXIC BLOOM', feature: 'ZIGZAG BRIDGES',
    floor: '#0a0614', grid: '#7b2bd9', edge: '#b8ff1f', side: '#06030c', hazard: '#ff2bd0', hazardEdge: '#ffaef0', accent: '#b8ff1f',
    sky: { top: '#020a02', mid: '#0d2a0a', horizon: '#5a8a12', bottom: '#020602' }, fog: '#1d3a0c', fogDensity: 0.006,
    sun: { color: '#d4ff5a', elev: 0.2, azim: -0.9, size: 0.05, glow: 0.6, stripes: 0 },
    stars: 0.3, aurora: 0.35, clouds: 0.5, cloudColor: '#2a4a10', nebula: 0,
    mountains: ['#0a1a05', '#163410'], mStyle: 'smooth', decor: ['stalk', 'orb', 'ring'],
    weather: [['spores', 3], ['drizzle', 1]], bloom: 1.05, mods: {},
  },
  {
    name: 'STORMFRONT', feature: 'LOW VISIBILITY',
    floor: '#04070d', grid: '#2e5fe8', edge: '#8fd0ff', side: '#02040a', hazard: '#ff3a3a', hazardEdge: '#ffb0b0', accent: '#8fd0ff',
    sky: { top: '#020308', mid: '#0b1020', horizon: '#2a3550', bottom: '#010205' }, fog: '#141b2c', fogDensity: 0.0068,
    sun: { color: '#ffffff', elev: 0.3, azim: 0, size: 0, glow: 0, stripes: 0 },
    stars: 0, aurora: 0, clouds: 1, cloudColor: '#1c2436', nebula: 0,
    mountains: ['#080b14', '#12182c'], mStyle: 'peaks', decor: ['tower', 'pylon', 'frame'],
    weather: [['storm', 4], ['rain', 1]], bloom: 1, mods: { fogMul: 1.5 },
  },
  {
    name: 'SOLAR CROWN', feature: 'OVERCLOCK · +10% SPEED',
    floor: '#120d05', grid: '#c99a1a', edge: '#ffe08a', side: '#0a0703', hazard: '#ff2f6d', hazardEdge: '#ffb3cc', accent: '#ffd65a',
    sky: { top: '#1d3f78', mid: '#5a86bd', horizon: '#f2c98e', bottom: '#2a1a08' }, fog: '#a88f6a', fogDensity: 0.0034,
    sun: { color: '#ffcf4a', elev: 0.42, azim: 0.4, size: 0.06, glow: 1, stripes: 0 },
    stars: 0, aurora: 0, clouds: 0.75, cloudColor: '#fff4e0', nebula: 0,
    mountains: ['#4a3a2c', '#6e5640'], mStyle: 'mesa', decor: ['obelisk', 'ring', 'frame'],
    weather: [['clear', 3], ['drizzle', 1]], bloom: 0.8, mods: { speedMul: 1.1 },
  },
  {
    name: 'NEBULA DRIFT', feature: 'LOW GRAVITY',
    floor: '#07041a', grid: '#6a35ff', edge: '#ff6bf0', side: '#04020f', hazard: '#ff4040', hazardEdge: '#ffb0b0', accent: '#c08bff',
    sky: { top: '#02010a', mid: '#120830', horizon: '#3a1a5a', bottom: '#010005' }, fog: '#120a2a', fogDensity: 0.003,
    sun: { color: '#ff9ad5', elev: 0.28, azim: -0.5, size: 0.2, glow: 0.35, stripes: 0, planet: 1 },
    stars: 1, aurora: 0, clouds: 0, cloudColor: '#000000', nebula: 1,
    mountains: ['#000000', '#000000'], mStyle: 'none', decor: ['asteroid', 'ring', 'crystal'],
    weather: [['meteors', 3], ['clear', 1]], bloom: 1.1, mods: { gravityMul: 0.62 },
  },
  {
    name: 'CHROME NOIR', feature: 'NARROW WORLD',
    floor: '#08090c', grid: '#4f5a78', edge: '#b9c8ff', side: '#040507', hazard: '#ff1c3c', hazardEdge: '#ff9aa8', accent: '#a9bcff',
    sky: { top: '#000000', mid: '#0a0a0a', horizon: '#3a3a3a', bottom: '#000000' }, fog: '#161616', fogDensity: 0.0045,
    sun: { color: '#9fb2ff', elev: 0.12, azim: 0.7, size: 0.03, glow: 0.3, stripes: 0 },
    stars: 0.4, aurora: 0, clouds: 0.3, cloudColor: '#2a2a2a', nebula: 0,
    mountains: ['#0a0a0a', '#151515'], mStyle: 'peaks', decor: ['monolith', 'cube', 'frame'],
    weather: [['ash', 2], ['rain', 2], ['clear', 1]], bloom: 0.95, mods: { widthMul: 0.84 },
  },
];

export const PRESET_COUNT = P.length;
const ADJ = ['CRIMSON', 'SILENT', 'FERAL', 'HOLLOW', 'PRISM', 'IRON', 'ASTRAL', 'VIOLET', 'OBSIDIAN', 'ELECTRIC', 'SHATTERED', 'RADIANT', 'PHANTOM', 'SOLAR', 'FROZEN', 'BURNING', 'QUANTUM', 'SUNKEN', 'SAVAGE', 'ETERNAL'];
const NOUN = ['RIFT', 'EXPANSE', 'SPIRE', 'CANYON', 'CIRCUIT', 'VERGE', 'MAELSTROM', 'DOMINION', 'CASCADE', 'HORIZON', 'ABYSS', 'CITADEL', 'TEMPEST', 'FRONTIER', 'LABYRINTH', 'MERIDIAN', 'VORTEX', 'SANCTUM'];
const MODS = [
  [{ speedMul: 1.08 }, 'OVERCLOCK · +8% SPEED'],
  [{ gravityMul: 0.7 }, 'LOW GRAVITY'],
  [{ widthMul: 0.86 }, 'NARROW WORLD'],
  [{ fogMul: 1.45 }, 'LOW VISIBILITY'],
  [{}, 'FULL HAZARD MIX'],
];
const ALL_WEATHER = ['clear', 'drizzle', 'rain', 'storm', 'snow', 'blizzard', 'sand', 'embers', 'spores', 'ash', 'data', 'meteors'];

function shiftHue(hex, dh, satMul = 1) {
  const c = new Color(hex); const hsl = {};
  c.getHSL(hsl);
  c.setHSL((hsl.h + dh + 1) % 1, clamp(hsl.s * satMul, 0, 1), hsl.l);
  return '#' + c.getHexString();
}

function hotEdge(hex) {
  const c = new Color(hex); const hsl = {};
  c.getHSL(hsl);
  const warm = hsl.h > 0.75 || hsl.h < 0.1 ? 0.018 : 0.012;
  c.setHSL((hsl.h + warm + 1) % 1, 1, clamp(hsl.l + 0.06, 0.5, 0.6));
  return '#' + c.getHexString();
}

function proceduralZone(i, seed) {
  const r = new RNG(hashString(`zone:${seed}:${i}`));
  const base = P[r.int(0, P.length - 1)];
  const dh = r.range(0.12, 0.88);
  const z = JSON.parse(JSON.stringify(base));
  for (const k of ['floor', 'grid', 'edge', 'side', 'accent', 'fog', 'cloudColor']) z[k] = shiftHue(z[k], dh);
  for (const k of ['top', 'mid', 'horizon', 'bottom']) z.sky[k] = shiftHue(z.sky[k], dh);
  z.mountains = z.mountains.map(m => shiftHue(m, dh));
  z.sun.color = shiftHue(z.sun.color, dh);
  // hazards keep a hot contrasting tone
  z.hazard = shiftHue(z.edge, 0.5, 1.2); z.hazardEdge = shiftHue(z.hazardEdge, dh);
  const m = r.pick(MODS);
  z.mods = Object.assign({}, m[0]);
  z.feature = m[1];
  z.name = `${r.pick(ADJ)} ${r.pick(NOUN)}`;
  const w1 = r.pick(ALL_WEATHER), w2 = r.pick(base.weather)[0];
  z.weather = [[w1, 2], [w2, 2], ['clear', 1]];
  if (base.mStyle === 'none' && r.chance(0.5)) { z.mStyle = 'jagged'; z.mountains = [shiftHue('#05061a', dh), shiftHue('#0b0d2a', dh)]; }
  z.sun.azim = r.range(-1, 1);
  z.procedural = true;
  return z;
}

const cache = new Map();
export function zoneDef(i, seed = 0) {
  const key = i < P.length ? i : `${i}:${seed}`;
  let z = cache.get(key);
  if (z) return z;
  z = i < P.length ? JSON.parse(JSON.stringify(P[i])) : proceduralZone(i, seed);
  z.index = i;
  z.tag = 'ZONE ' + String(i + 1).padStart(2, '0');
  z.mods = z.mods || {};
  // pre-converted colours (linear space)
  const C = h => new Color(h);
  // hot hazard edge: same hue as the hazard, fully saturated and a touch warmer (never pastel/white)
  z.hazardEdge = hotEdge(z.hazard);
  z.c = {
    floor: C(z.floor), grid: C(z.grid), edge: C(z.edge), side: C(z.side), hazard: C(z.hazard), hazardEdge: C(z.hazardEdge), accent: C(z.accent),
    top: C(z.sky.top), mid: C(z.sky.mid), horizon: C(z.sky.horizon), bottom: C(z.sky.bottom), fog: C(z.fog), sun: C(z.sun.color),
    cloud: C(z.cloudColor), m0: C(z.mountains[0]), m1: C(z.mountains[1]),
  };
  // per-visit weather: first and second half of the zone
  const r = new RNG(hashString(`weather:${seed}:${i}`));
  z.weatherA = r.weighted(z.weather);
  z.weatherB = r.chance(0.55) ? r.weighted(z.weather) : z.weatherA;
  cache.set(key, z);
  if (cache.size > 64) cache.delete(cache.keys().next().value);
  return z;
}

export function zoneIndexAt(s) { return Math.max(0, Math.floor((s - S0) / ZONE_LEN)); }
export function zoneStart(i) { return S0 + i * ZONE_LEN; }
export function zoneProgress(s) { return clamp((s - S0) / ZONE_LEN - zoneIndexAt(s), 0, 1); }

// blend factor towards the next zone near a boundary (window before the gate)
export function zoneBlend(s, before = 40, after = 15) {
  const i = zoneIndexAt(s);
  const next = zoneStart(i + 1);
  const t = smoothstep(next - before, next + after, s);
  if (t > 0) return { a: i, b: i + 1, t };
  const prev = zoneStart(i);
  if (i > 0 && s < prev + after) return { a: i - 1, b: i, t: smoothstep(prev - before, prev + after, s) };
  return { a: i, b: i, t: 0 };
}

const _ca = new Color(), _cb = new Color();
export function lerpZoneColor(key, s, seed, out, before, after) {
  const bl = zoneBlend(s, before, after);
  const A = zoneDef(bl.a, seed).c[key];
  if (bl.t <= 0 || bl.a === bl.b) return out.copy(A);
  const B = zoneDef(bl.b, seed).c[key];
  _ca.copy(A); _cb.copy(B);
  return out.copy(_ca).lerp(_cb, bl.t);
}
