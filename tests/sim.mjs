// Headless simulation: AI drivers run generated tracks with real physics. Reports how far they get.
import { Track } from '../src/track/track.js';
import { BallBody } from '../src/game/physics.js';
import { AIController, SKILLS } from '../src/game/ai.js';
import { MODES, raceMode } from '../src/game/modes.js';
import { RNG } from '../src/core/rng.js';
import { S0 } from '../src/config.js';

const target = +(process.argv[2] || 6000);
const skills = (process.argv[3] || 'cine,elite,pro,rookie').split(',');
const modes = [MODES.endless, MODES.rush, MODES.hardcore, MODES.zen, raceMode('arcade', 4000)];
for (const sk of skills) {
  for (const mode of modes) {
    const res = [];
    for (let seed = 1; seed <= 5; seed++) {
      const tr = new Track(seed * 104729, mode);
      const body = new BallBody(tr);
      body.reset(S0, 0, tr.vExp(S0));
      const ai = new AIController(body, SKILLS[sk], new RNG(seed), { racing: !!mode.race });
      let t = 0; const dt = 1 / 120; let cause = 'ok', events = { jump: 0, land: 0, near: 0, pad: 0, boost: 0, bump: 0 };
      while (t < 600 && body.s < S0 + target) {
        tr.ensure(body.s + 200);
        const inp = ai.update(dt, t, mode.jump);
        body.step(dt, inp, t, { canJump: mode.jump, collect: false });
        for (const e of body.events) if (e.type in events) events[e.type]++;
        const crash = body.events.find(e => e.type === 'crash' || e.type === 'fall');
        body.events.length = 0;
        if (crash) { cause = crash.type + ':' + (crash.hz ? crash.hz.type : tr.sectionAt(body.s).name); break; }
        t += dt;
      }
      res.push(`${Math.round(body.s - S0)}m ${cause}`);
    }
    console.log(sk.padEnd(7), (mode.id + (mode.ruleset ? '/' + mode.ruleset : '')).padEnd(14), res.join(' | '));
  }
}
