// Headless session logic test: one simulated "human" (driven by an AI) + bots, several modes.
import { Session } from '../src/game/session.js';
import { World } from '../src/world/world.js';
import { MODES, raceMode } from '../src/game/modes.js';
import { AIController, SKILLS } from '../src/game/ai.js';
import { RNG } from '../src/core/rng.js';

const world = new World();
const app = { world, audio: null };
function run(mode, { bots = [], secs = 60, skill = 'elite', seed = 42 } = {}) {
  let ctrl = null;
  const input = { read() { return ctrl ? ctrl.update(1 / 120, ses.t, mode.jump) : { steer: 0, jump: false }; } };
  const ses = new Session(app, { mode, seed, players: [{ name: 'P1', input }], bots });
  ctrl = new AIController(ses.humans[0].body, SKILLS[skill], new RNG(3), { racing: !!mode.race });
  const feedTypes = {};
  let frames = 0;
  for (let i = 0; i < secs * 60 && !ses.over; i++) {
    ses.update(1 / 60);
    for (const e of ses.feed) feedTypes[e.type] = (feedTypes[e.type] || 0) + 1;
    ses.feed.length = 0;
    world.stream(ses.focus(), 2);
    frames++;
  }
  const h = ses.hud(0);
  console.log(mode.id.padEnd(10), 'over:', ses.over, 't:', ses.t.toFixed(1), 'dist:', h.dist, 'score:', h.score, 'zone:', h.zone.name, 'place:', `${h.place}/${h.of}`, 'feed:', JSON.stringify(feedTypes));
  if (ses.result) console.log('   result:', ses.result.racers.map(r => `${r.name}#${r.place} ${r.dist}m${r.finished ? ' FIN ' + r.finishT.toFixed(1) : ''}`).join(' | '));
  ses.dispose();
}
run(MODES.endless, { secs: 90 });
run(MODES.rush, { secs: 90 });
run(MODES.timeattack, { secs: 90 });
run(MODES.hardcore, { secs: 60 });
run(raceMode('arcade', 2000), { bots: [{ name: 'BOT-A', skill: 'pro' }, { name: 'BOT-B', skill: 'elite' }, { name: 'BOT-C', skill: 'rookie' }], secs: 150 });
run(raceMode('classic', 0), { bots: [{ name: 'BOT-A', skill: 'pro' }, { name: 'BOT-B', skill: 'rookie' }], secs: 150, skill: 'pro' });
run(MODES.endless, { bots: [{ name: 'BOT-A', skill: 'pro' }], secs: 60 });
