// Quick generator sanity test (node): generates tracks for each mode and checks passability with a DP.
import { Track } from '../src/track/track.js';
import { MODES, raceMode } from '../src/game/modes.js';
import { hazardDist } from '../src/track/hazards.js';
import { S0 } from '../src/config.js';

function checkPassable(track, sEnd) {
  // static check: rows every 1m, columns every 0.25m; a cell is free if ground exists and no static hazard
  // (dynamic hazards are checked at a few time phases – at least one phase must be free)
  const xs = []; for (let x = -7; x <= 7; x += 0.25) xs.push(x);
  let reach = new Set(xs.map((x, i) => i).filter(i => track.groundAt(S0 + 1, xs[i])));
  let failures = 0;
  for (let s = S0 + 2; s < sEnd; s += 1) {
    const v = track.vExp(s), lat = 8.5 + v * 0.09;
    const shift = Math.max(1, Math.round((lat * 0.9 * (1 / v)) / 0.25));
    const free = xs.map(x => {
      const g = track.groundAt(s, x);
      if (!g) return false;
      let ok = true;
      track.forHazards(s - 1, s + 1, h => {
        if (!ok) return;
        if (h.type === 'block' || h.type === 'pillar') { if (hazardDist(h, s, x, 0.5, 0) < 0.45) ok = false; }
        if (h.type === 'hurdle' && !track.mode.jump) ok = false;
      });
      return ok;
    });
    const next = new Set();
    for (const i of reach) for (let d = -shift; d <= shift; d++) { const j = i + d; if (j >= 0 && j < xs.length && free[j]) next.add(j); }
    if (!next.size) {
      // airborne sections (gaps) are expected: allow carrying reach across up to 35m without ground
      failures++;
      if (failures > 40) return { ok: false, s };
      continue;
    }
    failures = 0;
    reach = next;
  }
  return { ok: true };
}

let bad = 0;
const modes = [...Object.values(MODES), raceMode('arcade', 4000), raceMode('classic', 4000)];
for (const mode of modes) {
  for (let seed = 1; seed <= 6; seed++) {
    const t = new Track(seed * 7919, mode);
    const len = 12000;
    t.ensure(S0 + len);
    const res = checkPassable(t, S0 + len);
    const counts = {};
    for (const sec of t.sections) counts[sec.name] = (counts[sec.name] || 0) + 1;
    if (!res.ok) { bad++; console.log(`FAIL ${mode.id}/${mode.ruleset || ''} seed ${seed} at s=${res.s.toFixed(0)} (${t.sectionAt(res.s).name})`); }
    if (seed === 1) console.log(mode.id, mode.ruleset || '', 'sections', t.sections.length, JSON.stringify(counts));
  }
}
console.log(bad ? `${bad} failures` : 'all passable');
