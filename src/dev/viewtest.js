// Dev harness: AI ball driving through the world, to verify rendering in a headless browser.
import { Track } from '../track/track.js';
import { MODES } from '../game/modes.js';
import { BallBody } from '../game/physics.js';
import { AIController, SKILLS } from '../game/ai.js';
import { RNG } from '../core/rng.js';
import { World } from '../world/world.js';
import { BallView } from '../world/ball.js';
import { ChaseCam } from '../game/camera.js';
import { Renderer, layoutViews } from '../game/render.js';
import { G } from '../world/shaders.js';
import { S0 } from '../config.js';

const params = new URLSearchParams(location.search);
const startS = +(params.get('s') || S0 + 5);
const modeId = params.get('mode') || 'rush';
const views = +(params.get('views') || 1);
const canvas = document.createElement('canvas');
canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%';
document.body.style.margin = '0';
document.body.appendChild(canvas);
const R = new Renderer(canvas);
R.auto = false;
if (params.get('q')) R.setQuality(params.get('q'));
const world = new World();
const track = new Track(+(params.get('seed') || 12345), MODES[modeId]);
world.setTrack(track);
const racers = [];
for (let i = 0; i < Math.max(views, +(params.get('bots') || 1)); i++) {
  const body = new BallBody(track);
  const sp = track.safeSpot(startS);
  body.reset(sp.s, sp.x + (i - 1) * 1.5, track.vExp(sp.s));
  const ai = new AIController(body, SKILLS.cine, new RNG(7 + i), { racing: true });
  const view = new BallView(world.scene, { skin: ['core', 'volt', 'magma', 'prism'][i % 4], color: ['#39ff88', '#ff3b6b', '#3ee8ff', '#ffb03b'][i % 4] });
  const cam = new ChaseCam();
  racers.push({ body, ai, view, cam });
}
let t = 0, last = performance.now();
window.__stats = { frames: 0, s: 0 };
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  const fixed = params.get('fixed') ? 1 / 60 : dt;
  t += fixed; G.uTime.value = t;
  for (const r of racers) {
    const n = params.get('freeze') ? 0 : Math.ceil(fixed / (1 / 120));
    for (let k = 0; k < n; k++) {
      const inp = r.ai.update(fixed / n, t, true);
      r.body.step(fixed / n, inp, t, { canJump: true, collect: true });
      if (r.body.state === 'dead' || r.body.state === 'fall' && r.body.fallT > 1.5) { const sp = track.safeSpot(r.body.s + 10); r.body.reset(sp.s, sp.x, track.vExp(sp.s)); r.view.resetTrail(); r.cam.snap(); }
    }
    r.view.update(fixed, r.body, track);
    r.cam.update(fixed, r.body, track, 0, 0);
  }
  world.stream(racers.map(r => r.body.s));
  world.update(fixed, t, racers.map(r => r.body.s));
  const env0 = world.envAt(racers[0].body.s, world.envs[0]);
  world.applyShared(env0, racers[0].cam.vel, fixed, t);
  const rects = layoutViews(views, innerWidth / innerHeight);
  const vs = rects.map((rect, i) => {
    const r = racers[i];
    return { rect, camera: r.cam.cam, fx: { speed: Math.min(1, Math.max(0, (r.body.vs - 30) / 40)), aberr: 1 }, before: () => { const e = world.envAt(r.body.s, world.envs[i]); world.applyView(e, r.cam.cam); } };
  });
  R.render(world.scene, vs, fixed, env0.bloom);
  window.__stats.frames++; window.__stats.s = racers[0].body.s; window.__stats.zone = env0.zone; window.__stats.built = world.built.size;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
