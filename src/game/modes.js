// Game mode rule sets. The generator, physics and HUD all read from these.
// speed: target speed in m/s at distance d past the start line:
//   v0 + (vMax - v0) * (1 - e^(-d / ramp)) + lin * d, capped at cap  -> the ball never stops speeding up
export const MODES = {
  endless: {
    id: 'endless', name: 'ENDLESS', short: 'Classic. Steer only.', tag: 'CLASSIC', icon: 'endless',
    desc: 'The pure descent. Steer, survive, push deeper through the zones. No jumping, no second chances.',
    jump: false, pads: false, pickups: false, powerups: false, respawn: false,
    speed: { v0: 27, vMax: 70, ramp: 3800, lin: 0.0018, cap: 100 }, density: 1, widthMul: 1, zoneShift: 0, diffOffset: 0, scoreMul: 1, music: 'game',
  },
  rush: {
    id: 'rush', name: 'RUSH', short: 'Jump, boost, combos.', tag: 'ARCADE', icon: 'rush',
    desc: 'Jump, boost, grab shards and chain combos. Shields, magnets, overdrive and slow-mo on the track.',
    jump: true, pads: true, pickups: true, powerups: true, respawn: false, combo: true,
    speed: { v0: 28, vMax: 72, ramp: 3600, lin: 0.0018, cap: 100 }, density: 1.05, widthMul: 1, zoneShift: 0, diffOffset: 0, scoreMul: 1, music: 'game',
  },
  hardcore: {
    id: 'hardcore', name: 'HARDCORE', short: 'Faster. Double score.', tag: 'ONE HIT · x2 SCORE', icon: 'hardcore',
    desc: 'Faster, narrower, meaner. Every hazard type unlocks two zones early. Score counts double.',
    jump: false, pads: false, pickups: false, powerups: false, respawn: false,
    speed: { v0: 33, vMax: 80, ramp: 3000, lin: 0.0022, cap: 108 }, density: 1.35, widthMul: 0.86, zoneShift: 2, diffOffset: 0.25, scoreMul: 2, music: 'game',
  },
  timeattack: {
    id: 'timeattack', name: 'TIME ATTACK', short: 'Race the clock.', tag: 'BEAT THE CLOCK', icon: 'time',
    desc: 'The clock is your enemy. Gates every 500 m add time, crystals add seconds, crashes cost 4 s.',
    jump: true, pads: true, pickups: true, powerups: false, respawn: true, timer: 30, checkpointEvery: 500,
    speed: { v0: 28, vMax: 70, ramp: 3600, lin: 0.0016, cap: 96 }, density: 1, widthMul: 1, zoneShift: 0, diffOffset: 0.05, scoreMul: 1, music: 'game',
  },
  zen: {
    id: 'zen', name: 'ZEN', short: 'No death. Just ride.', tag: 'NO DEATH', icon: 'zen',
    desc: 'No pressure. Calm music, endless scenery, instant respawns. Explore every zone at your pace.',
    jump: true, pads: false, pickups: false, powerups: false, respawn: true, zen: true,
    speed: { v0: 20, vMax: 40, ramp: 6000, lin: 0.0006, cap: 52 }, density: 0.6, widthMul: 1.08, zoneShift: 0, diffOffset: 0, diffBase: 0, scoreMul: 1, music: 'zen',
  },
  daily: {
    id: 'daily', name: 'DAILY RUN', short: 'One track a day.', tag: 'SEEDED · GHOST', icon: 'daily',
    desc: 'One track per day, identical for everyone. Race the ghost of your best attempt.',
    jump: false, pads: false, pickups: false, powerups: false, respawn: false, daily: true,
    speed: { v0: 27, vMax: 70, ramp: 3800, lin: 0.0018, cap: 100 }, density: 1.05, widthMul: 1, zoneShift: 0, diffOffset: 0.05, scoreMul: 1, music: 'game',
  },
};

// Race rule sets (VS AI, local split-screen and online rooms).
// length > 0: first to the finish line (respawns). length 0: SURVIVAL, one life, last ball rolling wins.
export function raceMode(ruleset = 'arcade', length = 3000) {
  const arcade = ruleset === 'arcade';
  const survival = !length;
  return {
    id: survival ? 'survival' : 'race', name: survival ? 'SURVIVAL' : 'RACE', tag: (arcade ? 'ARCADE' : 'CLASSIC') + (survival ? ' · ONE LIFE' : ` · ${length / 1000} KM`),
    icon: 'race', race: true, survival, ruleset, length,
    desc: survival ? 'One life each. Last ball rolling wins.' : 'First across the finish line wins. Crashes respawn you.',
    jump: arcade, pads: arcade, pickups: false, powerups: false, respawn: !survival, finish: survival ? 0 : length,
    speed: { v0: 27, vMax: 68, ramp: 3200, lin: 0.0015, cap: 90 }, density: 1, widthMul: 1.05, zoneShift: 0, diffOffset: 0.05, scoreMul: 1, music: 'game',
  };
}

export const MODE_ORDER = ['endless', 'rush', 'hardcore', 'timeattack', 'zen', 'daily'];
