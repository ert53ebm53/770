// Local persistence: settings, personal bests, lifetime stats, skins, daily ghost.
import { SKINS } from '../world/ball.js';

const KEY = 'orbfall.v1';
const DEFAULTS = () => ({
  settings: { master: 0.8, music: 0.7, sfx: 0.9, quality: 'auto', camera: 'chase', shake: true, flashes: true, speedFx: true, sens: 1, name: '', tilt: false, showFps: false },
  best: {}, stats: { runs: 0, totalDist: 0, bestDist: 0, bestZone: 0, nearTotal: 0, wins: 0, dailies: 0, bestRush: 0, bestHardcore: 0, shards: 0, races: 0 },
  skin: 'core', unlocked: ['core'], daily: null, seenHelp: false,
});

export class Save {
  constructor() {
    this.data = DEFAULTS();
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const d = JSON.parse(raw), def = DEFAULTS();
        this.data = Object.assign(def, d);
        this.data.settings = Object.assign(def.settings, d.settings || {});
        this.data.stats = Object.assign(def.stats, d.stats || {});
      }
    } catch (e) { /* storage unavailable */ }
  }
  get s() { return this.data.settings; }
  write() { try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) { /* quota / private mode */ } }
  best(key) { return this.data.best[key] || null; }
  // record a finished run for the local player; returns { newBest, unlocked: [skins] }
  record(key, run, extra = {}) {
    const d = this.data, st = d.stats;
    st.runs++; st.totalDist += run.dist; st.bestDist = Math.max(st.bestDist, run.dist); st.bestZone = Math.max(st.bestZone, run.zone + 1);
    st.nearTotal += run.near || 0; st.shards += run.shards || 0;
    if (extra.win) st.wins++;
    if (extra.race) st.races++;
    if (key === 'rush') st.bestRush = Math.max(st.bestRush, run.score);
    if (key === 'hardcore') st.bestHardcore = Math.max(st.bestHardcore, run.dist);
    if (key === 'daily') st.dailies++;
    let newBest = false;
    if (key) {
      const b = d.best[key];
      if (!b || run.score > b.score) { d.best[key] = { score: run.score, dist: run.dist, zone: run.zone, date: Date.now() }; newBest = !!b || run.score > 0; }
    }
    const unlocked = [];
    for (const sk of SKINS) {
      if (!sk.unlock || d.unlocked.includes(sk.id)) continue;
      if ((st[sk.unlock.stat] || 0) >= sk.unlock.v) { d.unlocked.push(sk.id); unlocked.push(sk); }
    }
    this.write();
    return { newBest, unlocked };
  }
  dailyGhost(key) { const g = this.data.daily; return g && g.key === key ? g : null; }
  setDailyGhost(key, ghost, score) {
    const g = this.data.daily;
    if (g && g.key === key && g.score >= score) return false;
    this.data.daily = { key, score, ghost };
    this.write();
    return true;
  }
}
