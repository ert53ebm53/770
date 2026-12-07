// Offline render of music + SFX to check levels and catch exceptions.
import { AudioEngine } from '../audio/audio.js';

async function renderSong(kind, secs, setup) {
  const sr = 44100;
  const ctx = new OfflineAudioContext(2, sr * secs, sr);
  const e = new AudioEngine();
  e.init(ctx);
  e.offline = true;
  let fake = 0;
  Object.defineProperty(e, 'now', { get: () => fake });
  const drive = kind === 'race';
  if (drive) kind = 'game';
  if (kind) {
    e.music.play(kind, { seed: 9, free: !drive });
    if (setup) setup(e);
  }
  const sfxAt = [];
  if (!kind) {
    const names = ['jump', 'pad', 'land', 'boost', 'bump', 'crash', 'smash', 'shield', 'near', 'shard', 'power', 'overdrive', 'slowmo', 'fall', 'gate', 'checkpoint', 'riser', 'count', 'thunder', 'combo', 'finish', 'ui_hover', 'ui_select', 'ui_back', 'unlock'];
    names.forEach((n, i) => sfxAt.push([0.1 + i * 0.75, n]));
  }
  const BPS = 140 / 60;
  let zoneSent = 0, fillSent = false;
  for (fake = 0; fake < secs - 0.3; fake += 0.025) {
    if (drive) {
      // race clock: 6-beat count-in, a gate with a pre-gate fill every 9 s
      const t = fake - 6 / BPS;
      e.music.setClock(t * BPS, BPS);
      const gate = 9 * (zoneSent + 1);
      if (!fillSent && t > gate - 1.9) { e.music.fill(); fillSent = true; }
      if (t > gate) { zoneSent++; e.music.zone(zoneSent); e.music.setIntensity(Math.min(3, 1 + Math.floor((zoneSent + 1) / 2))); fillSent = false; }
    }
    if (kind) e.music.tick();
    for (const [at, n] of sfxAt) if (at >= fake && at < fake + 0.025) e.play(n, { impact: 14, v: 15, type: 'overdrive', side: 1, combo: 3, dur: 0.6, n: 0, level: 3 });
  }
  const buf = await ctx.startRendering();
  const d = buf.getChannelData(0);
  let peak = 0, sum = 0; const seg = [];
  const segLen = sr;
  for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); peak = Math.max(peak, a); sum += d[i] * d[i]; }
  for (let s = 0; s < secs; s++) { let ss = 0, pk = 0; for (let i = s * segLen; i < (s + 1) * segLen && i < d.length; i++) { ss += d[i] * d[i]; pk = Math.max(pk, Math.abs(d[i])); } seg.push((20 * Math.log10(Math.sqrt(ss / segLen) + 1e-9)).toFixed(1) + '/' + pk.toFixed(2)); }
  return { kind: (drive ? 'race:' : '') + (kind || 'sfx'), peak: peak.toFixed(3), rmsDb: (20 * Math.log10(Math.sqrt(sum / d.length))).toFixed(1), seg: seg.join(' ') };
}
// drive every step of the in-game song directly (Music.tick swallows exceptions)
function stepCheck() {
  const ctx = new OfflineAudioContext(2, 44100, 44100);
  const e = new AudioEngine(); e.init(ctx);
  e.music.play('game', { seed: 3, free: true });
  const song = e.music.song, n = { notes: 0 };
  const errs = [];
  for (const it of [1, 2, 3]) {
    song.intensity = it;
    for (let k = -24; k < 24 * 16 * 2; k++) {
      try {
        if (k === 200) song.fill();
        if (k === 230) song.setZone(it + 4, false);
        song.step(k, 0.05, 140 / 60); n.notes++;
      } catch (err) { errs.push(`it${it} k${k}: ${err.message}`); if (errs.length > 5) break; }
    }
  }
  return { kind: 'stepcheck', steps: n.notes, errors: errs.join(' | ') || 'none' };
}
window.__run = async () => {
  const out = [stepCheck()];
  out.push(await renderSong('race', 40));
  out.push(await renderSong('game', 44, e => { e.music.song.intensity = 2; }));
  out.push(await renderSong('game', 14, e => { e.music.song.intensity = 3; }));
  out.push(await renderSong('game', 8, e => { e.music.song.intensity = 1; }));
  out.push(await renderSong('menu', 24));
  out.push(await renderSong('zen', 10));
  out.push(await renderSong(null, 20));
  return out;
};
