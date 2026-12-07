// Online rooms (2-4 players + bots). Star topology: the host relays everyone's state and
// simulates the bots. Every client simulates its own ball; rivals are interpolated proxies.
// Transport: PeerJS (WebRTC data channels, public signalling) or BroadcastChannel (?net=local,
// same-browser testing).
import { Peer } from 'peerjs';
import { NET_PREFIX, VERSION, BALL_R } from '../config.js';
import { RACER_COLORS } from '../world/ball.js';

const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const roomCode = () => Array.from({ length: 5 }, () => ALPHA[Math.floor(Math.random() * ALPHA.length)]).join('');

// ---------- transports ----------
class Emitter {
  constructor() { this.h = {}; }
  on(ev, fn) { (this.h[ev] = this.h[ev] || []).push(fn); return this; }
  emit(ev, ...a) { for (const f of this.h[ev] || []) f(...a); }
}

function netError(e) {
  if (e === 'network' || e === 'server-error' || e === 'socket-error' || e === 'socket-closed') return 'Cannot reach the matchmaking server.';
  if (e === 'browser-incompatible' || e === 'webrtc') return 'Online play is blocked in this browser or page.';
  return 'Network error: ' + e;
}

class PeerTransport extends Emitter {
  make(id) {
    try { return new Peer(id, { debug: 0 }); }
    catch (e) { setTimeout(() => this.emit('error', 'browser-incompatible'), 0); return null; }
  }
  host(code) {
    this.peer = this.make(NET_PREFIX + code);
    if (!this.peer) return;
    this.peer.on('open', () => this.emit('open'));
    this.peer.on('error', e => this.emit('error', e && e.type ? e.type : String(e)));
    this.peer.on('connection', c => {
      const conn = new Emitter();
      conn.send = d => { try { c.send(d); } catch (e) { /* closed */ } };
      conn.close = () => c.close();
      c.on('open', () => this.emit('conn', conn));
      c.on('data', d => conn.emit('data', d));
      c.on('close', () => conn.emit('close'));
      c.on('error', () => conn.emit('close'));
    });
  }
  join(code) {
    this.peer = this.make(undefined);
    if (!this.peer) return;
    this.peer.on('error', e => this.emit('error', e && e.type ? e.type : String(e)));
    this.peer.on('open', () => {
      const c = this.peer.connect(NET_PREFIX + code, { reliable: true, serialization: 'json' });
      const conn = new Emitter();
      conn.send = d => { try { c.send(d); } catch (e) { /* closed */ } };
      conn.close = () => c.close();
      c.on('open', () => this.emit('conn', conn));
      c.on('data', d => conn.emit('data', d));
      c.on('close', () => conn.emit('close'));
      c.on('error', () => conn.emit('close'));
    });
  }
  close() { try { this.peer && this.peer.destroy(); } catch (e) { /* ignore */ } }
}

class LocalTransport extends Emitter {
  host(code) {
    this.me = 'host'; this.ch = new BroadcastChannel('orbfall-room-' + code); this.conns = new Map();
    this.ch.onmessage = ({ data: m }) => {
      if (m.to !== 'host') return;
      if (m.k === 'connect') {
        const conn = new Emitter(); const id = m.from;
        conn.send = d => this.ch.postMessage({ k: 'msg', from: 'host', to: id, d });
        conn.close = () => this.ch.postMessage({ k: 'close', from: 'host', to: id });
        this.conns.set(id, conn);
        this.ch.postMessage({ k: 'accept', from: 'host', to: id });
        this.emit('conn', conn);
      } else if (m.k === 'msg') { const c = this.conns.get(m.from); if (c) c.emit('data', m.d); }
      else if (m.k === 'close') { const c = this.conns.get(m.from); if (c) { c.emit('close'); this.conns.delete(m.from); } }
    };
    setTimeout(() => this.emit('open'), 30);
  }
  join(code) {
    this.me = 'c' + Math.random().toString(36).slice(2, 8); this.ch = new BroadcastChannel('orbfall-room-' + code);
    const conn = new Emitter();
    conn.send = d => this.ch.postMessage({ k: 'msg', from: this.me, to: 'host', d });
    conn.close = () => this.ch.postMessage({ k: 'close', from: this.me, to: 'host' });
    this.ch.onmessage = ({ data: m }) => {
      if (m.to !== this.me) return;
      if (m.k === 'accept') this.emit('conn', conn);
      else if (m.k === 'msg') conn.emit('data', m.d);
      else if (m.k === 'close') conn.emit('close');
    };
    this.ch.postMessage({ k: 'connect', from: this.me, to: 'host' });
    this.timer = setTimeout(() => this.emit('error', 'peer-unavailable'), 3000);
    this.on('conn', () => clearTimeout(this.timer));
  }
  close() { try { this.ch && this.ch.close(); } catch (e) { /* ignore */ } }
}

// ---------- room ----------
// events: 'lobby' (state), 'start' (startCfg), 'error' (msg), 'closed', 'state' (id, st), 'chat'
export class Room extends Emitter {
  constructor({ name, skin, local = false }) {
    super();
    this.name = name; this.skin = skin;
    this.T = local ? new LocalTransport() : new PeerTransport();
    this.isHost = false; this.code = null; this.myId = null;
    this.players = []; // {id, name, skin, color, ready, host, conn}
    this.cfg = { ruleset: 'arcade', length: 3000, bots: 0, botSkill: 'pro' };
    this.inRace = false; this.remote = new Map(); // id -> last state
    this.sendT = 0;
  }
  host() {
    this.isHost = true; this.code = roomCode(); this.myId = 'p0';
    this.players = [{ id: 'p0', name: this.name, skin: this.skin, color: RACER_COLORS[0], ready: true, host: true, slot: 0 }];
    this.T.on('open', () => { this.ready(); this.emit('lobby', this.lobbyState()); });
    this.T.on('error', e => this.fail(e === 'unavailable-id' ? 'Room code taken, try again.' : netError(e)));
    this.watchdog();
    this.T.on('conn', conn => {
      conn.on('data', m => this.hostMsg(conn, m));
      conn.on('close', () => this.dropConn(conn));
    });
    this.T.host(this.code);
  }
  join(code) {
    this.isHost = false; this.code = code.toUpperCase().trim();
    this.T.on('error', e => this.fail(e === 'peer-unavailable' ? 'Room not found. Check the code.' : netError(e)));
    this.watchdog();
    this.T.on('conn', conn => {
      this.ready();
      this.conn = conn;
      conn.on('data', m => this.clientMsg(m));
      conn.on('close', () => { this.emit('closed'); });
      conn.send({ t: 'hello', name: this.name, skin: this.skin, v: VERSION });
    });
    this.T.join(this.code);
  }
  // no answer from the signalling server or the host within 15 s: give up with a clear message
  watchdog() { clearTimeout(this.wd); this.wd = setTimeout(() => this.fail('Cannot reach the matchmaking server.'), 15000); }
  ready() { clearTimeout(this.wd); this.wd = 0; }
  fail(msg) { if (this.failed) return; this.failed = true; this.ready(); this.emit('error', msg); }
  lobbyState() { return { code: this.code, isHost: this.isHost, myId: this.myId, players: this.players.map(p => ({ id: p.id, name: p.name, skin: p.skin, color: p.color, ready: p.ready, host: !!p.host })), cfg: this.cfg }; }
  broadcast(m, except) { for (const p of this.players) if (p.conn && p.conn !== except) p.conn.send(m); }
  pushLobby() { const st = this.lobbyState(); for (const p of this.players) if (p.conn) p.conn.send({ t: 'lobby', st: Object.assign({}, st, { myId: p.id, isHost: false }) }); this.emit('lobby', st); }

  hostMsg(conn, m) {
    if (!m || typeof m !== 'object') return;
    let p = this.players.find(x => x.conn === conn);
    if (m.t === 'hello') {
      if (this.inRace) return conn.send({ t: 'reject', reason: 'Race in progress. Try again in a moment.' });
      if (this.players.length >= 4 - this.cfg.bots && this.cfg.bots > 0) this.cfg.bots = Math.max(0, 4 - this.players.length - 1);
      if (this.players.length >= 4) return conn.send({ t: 'reject', reason: 'Room is full.' });
      if (m.v !== VERSION) return conn.send({ t: 'reject', reason: 'Version mismatch. Refresh the page.' });
      const used = new Set(this.players.map(x => x.slot));
      let slot = 0; while (used.has(slot)) slot++;
      p = { id: 'p' + slot + Math.random().toString(36).slice(2, 5), name: String(m.name || 'PLAYER').slice(0, 14).toUpperCase(), skin: String(m.skin || 'core'), color: RACER_COLORS[slot], ready: false, slot, conn };
      this.players.push(p);
      conn.send({ t: 'welcome', id: p.id });
      this.pushLobby();
      return;
    }
    if (!p) return;
    if (m.t === 'ready') { p.ready = !!m.ready; this.pushLobby(); }
    else if (m.t === 'skin') { p.skin = String(m.skin); this.pushLobby(); }
    else if (m.t === 'st') { this.remote.set(p.id, Object.assign(m, { at: performance.now() })); m.id = p.id; this.broadcast(m, conn); }
    else if (m.t === 'chat') { const c = { t: 'chat', name: p.name, color: p.color, text: String(m.text).slice(0, 40) }; this.broadcast(c); this.emit('chat', c); }
  }
  clientMsg(m) {
    if (!m || typeof m !== 'object') return;
    if (m.t === 'welcome') this.myId = m.id;
    else if (m.t === 'reject') this.emit('error', m.reason);
    else if (m.t === 'lobby') { this.players = m.st.players; this.cfg = m.st.cfg; this.emit('lobby', Object.assign(m.st, { myId: this.myId, isHost: false })); }
    else if (m.t === 'start') { this.inRace = true; this.remote.clear(); this.emit('start', m.cfg); }
    else if (m.t === 'st') this.remote.set(m.id, Object.assign(m, { at: performance.now() }));
    else if (m.t === 'abort') { this.inRace = false; this.emit('abort'); }
    else if (m.t === 'chat') this.emit('chat', m);
  }
  dropConn(conn) {
    const p = this.players.find(x => x.conn === conn);
    if (!p) return;
    this.players = this.players.filter(x => x !== p);
    const st = this.remote.get(p.id) || {};
    this.remote.set(p.id, Object.assign(st, { left: true }));
    this.pushLobby();
    this.emit('left', p);
  }
  setReady(r) { if (this.conn) this.conn.send({ t: 'ready', ready: r }); }
  setSkin(s) { this.skin = s; if (this.isHost) { this.players[0].skin = s; this.pushLobby(); } else if (this.conn) this.conn.send({ t: 'skin', skin: s }); }
  setCfg(c) { if (!this.isHost) return; Object.assign(this.cfg, c); this.cfg.bots = Math.max(0, Math.min(4 - this.players.length, this.cfg.bots)); this.pushLobby(); }
  chat(text) { if (this.isHost) { const c = { t: 'chat', name: this.players[0].name, color: this.players[0].color, text: String(text).slice(0, 40) }; this.broadcast(c); this.emit('chat', c); } else if (this.conn) this.conn.send({ t: 'chat', text }); }
  canStart() { return this.isHost && this.players.length >= 1 && this.players.every(p => p.ready) && (this.players.length + this.cfg.bots) >= 2; }
  start(seed) {
    if (!this.isHost) return;
    const roster = this.players.map(p => ({ id: p.id, name: p.name, skin: p.skin, color: p.color, kind: 'human', slot: p.slot }));
    const skins = ['volt', 'magma', 'toxin', 'void', 'aurum'];
    for (let i = 0; i < this.cfg.bots; i++) {
      const slot = roster.length;
      roster.push({ id: 'bot' + i, name: ['NOVA', 'RAZE', 'KITE', 'ONYX'][i], skin: skins[i % skins.length], color: RACER_COLORS[slot % 4], kind: 'ai', skill: this.cfg.botSkill, slot });
    }
    const cfg = { seed, ruleset: this.cfg.ruleset, length: this.cfg.length, roster };
    this.inRace = true; this.remote.clear();
    this.broadcast({ t: 'start', cfg });
    this.emit('start', cfg);
  }
  endRace() { this.inRace = false; if (this.isHost) for (const p of this.players) p.ready = !!p.host; if (this.isHost) this.pushLobby(); }
  close() { this.ready(); this.failed = true; try { if (this.isHost) this.broadcast({ t: 'abort' }); } catch (e) { /* ignore */ } this.T.close(); }

  // ----- race-time hooks used by Session (cfg.net) -----
  packState(r) {
    const b = r.body;
    return { t: 'st', id: r.id, s: +b.s.toFixed(2), x: +b.x.toFixed(3), h: +b.h.toFixed(3), vs: +b.vs.toFixed(2), vx: +b.vx.toFixed(2), vh: +b.vh.toFixed(2), st: r.dead ? 2 : b.state === 'fall' ? 1 : 0, sh: b.shield, od: b.overdrive > 0 ? 1 : 0, bo: b.boostT > 0 ? 1 : 0, fin: r.finished ? 1 : 0, ft: +r.finishT.toFixed(3), al: r.alive ? 1 : 0, ms: +r.maxS.toFixed(1) };
  }
  update(ses, dt) {
    this.sendT -= dt;
    if (this.sendT > 0) return;
    this.sendT = 1 / 15;
    for (const r of ses.racers) {
      if (!(r.local || (this.isHost && r.kind === 'ai'))) continue;
      const m = this.packState(r);
      if (this.isHost) this.broadcast(m); else if (this.conn) this.conn.send(m);
    }
  }
  applyRemote(ses, r) {
    const m = this.remote.get(r.id);
    const b = r.body;
    if (!m) return;
    if (m.left) { if (!r.leftShown) { r.leftShown = true; r.alive = false; r.dead = true; r.view.setVisible(false); ses.push({ type: 'elim', name: r.name + ' LEFT', color: r.color }); } return; }
    const age = Math.min(0.25, (performance.now() - m.at) / 1000);
    const wasDead = r.dead;
    if (m.st === 0) {
      if (b.state !== 'roll') { b.state = 'roll'; r.view.resetTrail(); }
      const ts = m.s + m.vs * age, tx = m.x + (m.vx || 0) * age * 0.5;
      // smooth towards the extrapolated target
      if (Math.abs(ts - b.s) > 8) { b.s = ts; b.x = tx; } else { b.s += (ts - b.s) * 0.35; b.x += (tx - b.x) * 0.35; }
      b.h += (m.h - b.h) * 0.5; b.vs = m.vs; b.grounded = m.h < 0.05;
      r.dead = false;
    } else if (m.st === 1 && b.state === 'roll') {
      const f = ses.track.frame(b.s);
      b.wp.x = f.px + f.rx * b.x + f.ux * (b.h + BALL_R); b.wp.y = f.py + f.ry * b.x + f.uy * (b.h + BALL_R); b.wp.z = f.pz + f.rz * b.x + f.uz * (b.h + BALL_R);
      b.wv.x = f.tx * m.vs; b.wv.y = f.ty * m.vs; b.wv.z = f.tz * m.vs;
      b.state = 'fall'; b.fallT = 0;
    } else if (m.st === 2 && !wasDead) {
      r.dead = true;
      if (b.state === 'roll') { const p = b.worldPos({ x: 0, y: 0, z: 0 }); ses.world.fx.explode(p, r.view.color.clone().multiplyScalar(1.6), null, null); }
      b.state = 'dead';
    }
    if (b.state === 'fall') { b.fallT += 1 / 60; b.wv.y -= 34 / 60; b.wp.x += b.wv.x / 60; b.wp.y += b.wv.y / 60; b.wp.z += b.wv.z / 60; }
    b.shield = m.sh; b.overdrive = m.od ? 1 : 0; b.boostT = m.bo ? 0.1 : 0;
    r.maxS = Math.max(r.maxS, m.ms || 0);
    r.alive = !!m.al;
    if (m.fin && !r.finished) { r.finished = true; r.finishT = m.ft; ses.finishCount++; if (ses.firstFinishT < 0) ses.firstFinishT = ses.t; ses.push({ type: 'rivalFinish', name: r.name, color: r.color }); }
  }
}
