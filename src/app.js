// App: wires renderer, world, audio, input, UI, persistence and networking; runs the frame loop
// and the flow between title, menus (with a live attract-mode run behind them) and sessions.
import { Renderer, layoutViews } from './game/render.js';
import { World } from './world/world.js';
import { Session } from './game/session.js';
import { MODES, raceMode } from './game/modes.js';
import { Input } from './game/input.js';
import { Save } from './game/save.js';
import { AudioEngine } from './audio/audio.js';
import { UI } from './ui/ui.js';
import { Room } from './net/net.js';
import { G } from './world/shaders.js';
import { randomSeed, dailySeed } from './core/rng.js';
import { zoneDef, zoneStart, zoneIndexAt } from './world/zones.js';
import { SKINS } from './world/ball.js';
import { clamp } from './core/mathx.js';

const BOT_NAMES = ['NOVA', 'RAZE', 'KITE', 'ONYX', 'VEGA', 'HEX'];
const BOT_SKINS = ['volt', 'magma', 'toxin', 'void', 'aurum', 'glitch', 'nebula'];

export class App {
  constructor() {
    const params = new URLSearchParams(location.search);
    this.params = params;
    this.netLocal = params.get('net') === 'local';
    this.save = new Save();
    this.input = new Input();
    this.audio = new AudioEngine();
    this.canvas = document.createElement('canvas');
    this.canvas.id = 'of-canvas'; this.canvas.tabIndex = -1;
    document.body.prepend(this.canvas);
    this.renderer = new Renderer(this.canvas);
    this.world = new World();
    this.world.onThunder = (delay, vol) => setTimeout(() => this.audio.play('thunder', { vol }), delay * 1000);
    this.ui = new UI(this);
    this.session = null; this.attract = null; this.room = null;
    this.qApplied = null;
    this.applySettings();
    this.startAttract();
    this.ui.show('title', { noFocus: true });
    this.last = performance.now();
    this.loopFn = t => this.loop(t);
    requestAnimationFrame(this.loopFn);
    addEventListener('resize', () => this.renderer.resize());
    document.addEventListener('visibilitychange', () => { if (document.hidden && this.session && !this.session.over) this.pause(true); });
    if (params.get('autostart')) setTimeout(() => this.autostart(params), 100);
  }
  // testing hook: ?autostart=rush&seed=..
  autostart(p) {
    this.enter(true);
    const m = p.get('autostart');
    if (m === 'race') this.startVsAI({ rules: 'arcade', format: 2000, bots: 3, botSkill: 'pro' });
    else if (m === 'split') this.startLocal([{ type: 'kb', scheme: 'wasd', label: 'A D W' }, { type: 'kb', scheme: 'arrows', label: 'ARROWS' }], { rules: 'arcade', format: 3000, fill: +(p.get('fill') || 0), botSkill: 'pro' });
    else if (MODES[m]) this.startSolo(m, { rivals: +(p.get('rivals') || 0), skill: 'pro' });
  }

  // ---------------- flow ----------------
  enter(silent) {
    if (this.entered) return;
    this.entered = true;
    if (this.save.s.tilt) this.input.enableTilt();
    this.audio.init();
    this.audio.setVolumes(this.volumes());
    this.audio.music.play('menu');
    if (!silent) this.ui.show('menu');
  }
  volumes() { const s = this.save.s; return { master: s.master, music: s.music, sfx: s.sfx }; }
  applySettings() {
    const s = this.save.s;
    if (this.audio.ready) this.audio.setVolumes(this.volumes());
    const q = s.quality === 'auto' ? 'high' : s.quality;
    if (this.qApplied !== s.quality) {
      this.qApplied = s.quality;
      this.renderer.setQuality(q);
      this.renderer.auto = s.quality === 'auto';
      this.world.fx.scale = this.renderer.q.fx;
    }
    this.world.weather.reducedFlash = !s.flashes;
    if (this.session) for (const r of this.session.humans) { r.cam.setPreset(s.camera); r.cam.shakeScale = s.shake ? 1 : 0; r.sens = s.sens; }
  }
  startAttract() {
    if (this.attract) { this.attract.dispose(); this.attract = null; }
    const zi = Math.floor(Math.random() * 5);
    const startS = zi === 0 ? 40 : zoneStart(zi) - 160;
    const skins = this.save.data.unlocked;
    this.attract = new Session(this, {
      mode: MODES.rush, seed: randomSeed(), attract: true, startS,
      bots: [{ name: 'CINE', skill: 'cine', skin: skins[Math.floor(Math.random() * skins.length)] }, { name: BOT_NAMES[0], skill: 'elite', skin: 'volt' }, { name: BOT_NAMES[1], skill: 'elite', skin: 'magma' }],
    });
    this.attractStart = startS;
  }
  endSession() {
    if (this.session) { this.session.dispose(); this.session = null; }
    this.ui.clearHud();
    this.paused = false;
  }
  begin(cfg) {
    this.endSession();
    if (this.attract) { this.attract.dispose(); this.attract = null; }
    const s = this.save.s;
    this.input.recenterTilt();
    cfg.camPreset = s.camera; cfg.shake = s.shake;
    for (const p of cfg.players || []) p.sens = s.sens;
    this.lastCfg = cfg;
    this.session = new Session(this, cfg);
    this.ui.hideScreens();
    this.ui.buildHud(this.session.views().length, this.session);
    const m = this.audio.music;
    if (m) { m.play(cfg.mode.music === 'zen' ? 'zen' : 'game', { seed: cfg.seed }); m.setIntensity(1); }
    this.canvas.focus({ preventScroll: true });
  }
  playerName() { return (this.save.s.name || 'YOU').toUpperCase(); }
  makeBots(n, skill, offset = 0) {
    const out = [];
    for (let i = 0; i < n; i++) out.push({ name: BOT_NAMES[(i + offset) % BOT_NAMES.length], skill, skin: BOT_SKINS[(i + offset) % BOT_SKINS.length] });
    return out;
  }
  startSolo(modeId, { rivals = 0, skill = 'pro' } = {}) {
    const mode = MODES[modeId];
    let seed = randomSeed(), ghost = null;
    if (mode.daily) {
      const d = dailySeed(new Date());
      seed = d.seed; this.dailyKey = d.key;
      const g = this.save.dailyGhost(d.key);
      if (g && g.ghost) ghost = Object.assign({}, g.ghost, { name: 'YOUR BEST' });
    }
    this.begin({ mode, seed, players: [{ name: this.playerName(), input: this.input.source({ type: 'any' }), skin: this.save.data.skin }], bots: this.makeBots(rivals, skill), ghost });
    this.soloArgs = [modeId, { rivals, skill }];
  }
  startVsAI(sel) {
    const mode = raceMode(sel.rules, sel.format);
    this.begin({ mode, seed: randomSeed(), players: [{ name: this.playerName(), input: this.input.source({ type: 'any' }), skin: this.save.data.skin }], bots: this.makeBots(sel.bots, sel.botSkill) });
    this.soloArgs = null; this.vsArgs = sel;
  }
  startLocal(devices, sel) {
    const mode = raceMode(sel.rules, sel.format);
    const skins = this.save.data.unlocked;
    const players = devices.map((d, i) => ({ name: `P${i + 1}`, input: this.input.source(d), skin: i === 0 ? this.save.data.skin : skins[(i * 3) % skins.length], slot: i }));
    this.begin({ mode, seed: randomSeed(), players, bots: this.makeBots(Math.min(sel.fill || 0, 4 - players.length), sel.botSkill, players.length) });
    this.soloArgs = null; this.vsArgs = null;
  }
  retry() {
    if (this.room) return;
    const c = this.lastCfg;
    if (!c) return;
    if (this.soloArgs) return this.startSolo(...this.soloArgs);
    const cfg = Object.assign({}, c, { seed: randomSeed() });
    for (const p of cfg.players) p.input = p.input; // sources are reusable
    this.begin(cfg);
  }
  toMenu() {
    if (this.room) { this.room.close(); this.room = null; }
    this.endSession();
    this.startAttract();
    if (this.audio.music) this.audio.music.play('menu');
    this.ui.stack = [];
    this.ui.show('menu');
  }
  pause(p) {
    const s = this.session;
    if (!s || s.over) return;
    if (this.room && p) { // online: no real pause, just the menu
      this.ui.show('pause');
      return;
    }
    s.setPaused(p);
    this.paused = p;
    if (p) { this.ui.stack = []; this.ui.show('pause'); }
    else { this.ui.hideScreens(); this.canvas.focus({ preventScroll: true }); }
  }
  onOver(result) {
    const s = this.session;
    const me = result.racers.find(r => r.local);
    let info = { newBest: false, unlocked: [] };
    if (me) {
      const mode = result.mode;
      const key = mode.race ? null : mode.id;
      const solo = s.humans.length === 1;
      if (solo) {
        info = this.save.record(key, me, { win: mode.race && me.place === 1 && (me.finished || me.winner), race: !!mode.race });
        info.best = key ? this.save.best(key) : null;
        if (mode.daily && me.ghost) this.save.setDailyGhost(this.dailyKey, me.ghost, me.score);
      }
      info.timeUp = !!mode.timer;
      if (info.unlocked && info.unlocked.length) setTimeout(() => this.audio.play('unlock'), 600);
    }
    if (this.room) this.room.endRace();
    setTimeout(() => { if (this.audio.music && this.session === s) this.audio.music.play('menu'); }, 900);
    this.ui.stack = [];
    this.ui.show('results', { result, info });
  }

  // ---------------- online ----------------
  wireRoom(room) {
    room.on('lobby', st => { if (!this.session || this.session.over) this.ui.lobby(st); });
    room.on('error', msg => { const r = this.room; this.room = null; if (r) r.close(); this.ui.stack = ['menu', 'versus']; this.ui.show('online', { error: String(msg).toUpperCase() }); });
    room.on('start', cfg => this.startOnline(cfg));
    room.on('closed', () => { this.ui.toast('DISCONNECTED FROM HOST', '#ff3b6b'); this.room = null; this.toMenu(); });
    room.on('abort', () => { this.ui.toast('HOST CLOSED THE ROOM', '#ff3b6b'); this.room = null; this.toMenu(); });
    room.on('chat', c => this.ui.toast(`${c.name}: ${c.text}`, c.color));
    room.on('left', p => this.ui.toast(`${p.name} LEFT`, p.color));
  }
  createRoom(name) {
    if (this.room) this.room.close();
    this.room = new Room({ name, skin: this.save.data.skin, local: this.netLocal });
    this.wireRoom(this.room);
    this.room.host();
  }
  joinRoom(name, code) {
    if (this.room) this.room.close();
    this.room = new Room({ name, skin: this.save.data.skin, local: this.netLocal });
    this.wireRoom(this.room);
    this.room.join(code);
  }
  leaveRoom() { if (this.room) { this.room.close(); this.room = null; } this.ui.stack = ['menu']; this.ui.show('versus'); }
  hostStart() { if (this.room && this.room.canStart()) this.room.start(randomSeed()); }
  startOnline(cfg) {
    const mode = raceMode(cfg.ruleset, cfg.length);
    const players = [], remotes = [], bots = [];
    cfg.roster.forEach((p, i) => {
      const base = { id: p.id, name: p.name, skin: p.skin, color: p.color, lane: i, slot: p.slot };
      if (p.id === this.room.myId) players.push(Object.assign(base, { input: this.input.source({ type: 'any' }) }));
      else if (p.kind === 'ai' && this.room.isHost) bots.push(Object.assign(base, { skill: p.skill }));
      else remotes.push(base);
    });
    this.begin({ mode, seed: cfg.seed, players, remotes, bots, net: this.room });
  }
  backToLobby() {
    this.endSession();
    this.startAttract();
    if (this.audio.music) this.audio.music.play('menu');
    if (this.room) { this.ui.stack = ['menu', 'versus']; this.ui.show('lobby', { state: this.room.lobbyState() }); this.room.pushLobby && this.room.isHost && this.room.pushLobby(); }
    else this.toMenu();
  }

  // ---------------- frame ----------------
  viewFx(ses, v) {
    const s = this.save.s, r = v.racer, b = r.body;
    const sp = s.speedFx && !ses.paused ? clamp((b.vs - 32) / 45, 0, 1) : 0;
    const fl = s.flashes ? 1 : 0.3;
    const menuDim = this.session ? (this.ui.cur ? 0.45 : 0) : this.ui.curName && this.ui.curName !== 'title' ? 0.12 : 0;
    return {
      speed: sp, damage: r.local && r.dead && !ses.mode.respawn ? clamp(0.75 - r.deadT * 0.25, 0, 0.75) : r.local && r.dead ? 0.35 : 0,
      flash: ses.flash * 0.16 * fl, aberr: 0.15 + sp * 0.6 + (b.boostT > 0 || b.overdrive > 0 ? 0.6 : 0),
      tint: zoneDef(zoneIndexAt(Math.max(0, b.s)), ses.seed).c.accent,
      slow: r.slowT > 0 ? Math.min(1, r.slowT) : 0, boost: b.overdrive > 0 ? 0.8 : b.boostT > 0 ? 0.45 : 0, dim: menuDim,
    };
  }
  loop(now) {
    requestAnimationFrame(this.loopFn);
    let dt = (now - this.last) / 1000; this.last = now;
    dt = clamp(dt, 0, 0.1);
    this.input.poll();
    // attract mode: restart after a few zones
    if (!this.session && this.attract && this.attract.leader().body.s > this.attractStart + 3400) this.startAttract();
    const ses = this.session || this.attract;
    if (!ses) return;
    ses.update(dt);
    if (ses.feed.length) {
      const list = ses.feed.splice(0);
      for (const e of list) { if (e.type === 'over') this.onOver(e.result); else if (ses === this.session) this.ui.onFeed(e, ses); }
    }
    const focus = ses.focus();
    this.world.stream(focus, 2);
    const simDt = ses.paused ? 0 : dt * ses.timeScale;
    this.world.update(simDt, ses.t, focus);
    const vl = ses.views();
    const rects = layoutViews(vl.length, innerWidth / Math.max(1, innerHeight));
    const env0 = this.world.envAt(vl[0].s, this.world.envs[0]);
    this.world.applyShared(env0, vl[0].cam.vel, simDt, ses.t);
    G.uTime.value += simDt;
    G.uPulse.value = this.audio.updatePulse() * (this.save.s.flashes ? 1 : 0.4);
    this.world.flash = ses.flash * (this.save.s.flashes ? 0.45 : 0.15);
    this.ui.setAccent(zoneDef(env0.zone, ses.seed).accent);
    for (const r of ses.racers) if (!r.skinFixed) { const sk = r.view.skin; if (!sk.line) r.view.setZoneAccent(env0.accent); }
    const views = vl.map((v, i) => ({
      rect: rects[i], camera: v.cam.cam, fx: this.viewFx(ses, v),
      before: () => this.world.applyView(i === 0 ? env0 : this.world.envAt(v.s, this.world.envs[i]), v.cam.cam),
    }));
    this.renderer.render(this.world.scene, views, dt, env0.bloom);
    this.renderer.adapt(dt);
    this.ui.frame(this.session, vl, rects, dt);
  }
}
