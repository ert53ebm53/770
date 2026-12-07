// All DOM UI: title, menus, mode select, versus setups, online lobby, garage, settings, help,
// in-game HUD (per split-screen view), countdown, zone banners, pause and results.
import * as THREE from 'three';
import { h, fmt, ord, ftime, txt, icon } from './dom.js';
import { MODES, MODE_ORDER } from '../game/modes.js';
import { SKINS, skinById, RACER_COLORS } from '../world/ball.js';
import { KEY_SCHEMES } from '../game/input.js';
import { zoneDef, PRESET_COUNT } from '../world/zones.js';
import { VERSION } from '../config.js';

const _v = new THREE.Vector3();
const FOCUSABLE = '.btn:not([disabled]), .card, .skin, .seg button, input, .code';

export class UI {
  constructor(app) {
    this.app = app;
    this.root = h('div', { class: 'of-root' });
    this.bg = h('div', { class: 'of-layer' }, h('div', { class: 'of-vignette' }), h('div', { class: 'of-scan' }));
    this.hudLayer = h('div', { class: 'of-layer' });
    this.fxLayer = h('div', { class: 'of-layer' });
    this.scrLayer = h('div', { class: 'of-layer' });
    this.toasts = h('div', { class: 'toasts' });
    this.fps = h('div', { class: 'fps of-hidden' });
    this.root.append(this.bg, this.hudLayer, this.fxLayer, this.scrLayer, this.toasts, this.fps);
    document.body.append(this.root);
    this.cur = null; this.curName = null; this.stack = [];
    this.views = []; this.accent = '#39ff88';
    this.sel = { mode: 'endless', rivals: 0, skill: 'pro', rules: 'arcade', format: 3000, bots: 3, botSkill: 'pro', fill: 0 };
    this.joined = [];
    this.isTouch = matchMedia('(pointer: coarse)').matches;
    document.documentElement.classList.toggle('touchmode', this.isTouch);
    this.app.input.on(ev => this.onInput(ev));
    this.fpsT = 0; this.fpsN = 0;
  }
  get save() { return this.app.save; }
  sfx(n) { this.app.audio.play(n); }

  // ---------------- screen management ----------------
  show(name, opts = {}) {
    const build = this['scr_' + name];
    if (!build) return;
    if (this.cur && !opts.keep) { const old = this.cur; old.classList.remove('on'); setTimeout(() => old.remove(), 420); }
    if (opts.push && this.curName) this.stack.push(this.curName);
    const el = h('div', { class: `screen s-${name}` });
    build.call(this, el, opts);
    this.scrLayer.append(el);
    this.cur = el; this.curName = name;
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('on')));
    this.bg.classList.toggle('of-hidden', !!opts.noBg);
    setTimeout(() => { if (this.cur === el && !opts.noFocus) this.focusFirst(); }, 60);
    this.wireSounds(el);
    return el;
  }
  back() {
    if (this.curName === 'lobby') { this.app.leaveRoom(); return; }
    const prev = this.stack.pop();
    if (prev) { this.sfx('ui_back'); this.show(prev); }
  }
  hideScreens() { if (this.cur) { const old = this.cur; old.classList.remove('on'); setTimeout(() => old.remove(), 420); } this.cur = null; this.curName = null; this.bg.classList.add('of-hidden'); }
  wireSounds(el) {
    el.querySelectorAll('.btn, .card, .skin, .seg button').forEach(b => {
      b.addEventListener('mouseenter', () => { this.sfx('ui_hover'); });
      b.addEventListener('focus', () => { if (this.navFocus) this.sfx('ui_hover'); });
    });
  }
  focusFirst() {
    if (!this.cur) return;
    const f = this.cur.querySelector('[data-autofocus]') || this.cur.querySelector('.card.sel') || this.cur.querySelector('.btn.primary, .btn, .card');
    if (f && !this.isTouch) f.focus({ preventScroll: true });
  }
  btn(label, onclick, o = {}) {
    const b = h('button', { class: 'btn' + (o.primary ? ' primary' : '') + (o.small ? ' small' : '') + (o.ghost ? ' ghost' : ''), disabled: o.disabled, 'data-autofocus': o.autofocus },
      o.icon ? icon(o.icon) : null, h('span', null, label), o.key ? h('span', { class: 'k' }, o.key) : null);
    b.addEventListener('click', () => { if (b.disabled) return; this.sfx(o.back ? 'ui_back' : 'ui_select'); onclick(); });
    return b;
  }
  seg(label, options, value, onchange) {
    const box = h('div', { class: 'seg' });
    const render = () => {
      box.innerHTML = '';
      for (const [v, l] of options) {
        const b = h('button', { class: v === value ? 'on' : '' }, l);
        b.addEventListener('click', () => { value = v; this.sfx('ui_toggle'); onchange(v); render(); this.wireSounds(box); b.blur(); box.children[options.findIndex(o => o[0] === v)].focus({ preventScroll: true }); });
        box.append(b);
      }
    };
    render();
    return h('div', { class: 'opt' }, h('span', { class: 'lb' }, label), box);
  }
  slider(label, value, min, max, step, onchange) {
    const inp = h('input', { type: 'range', min, max, step, value });
    inp.addEventListener('input', () => onchange(+inp.value));
    return h('div', { class: 'opt' }, h('span', { class: 'lb' }, label), inp);
  }

  // ---------------- input / navigation ----------------
  onInput(ev) {
    if (ev.type === 'blur') { if (this.app.session && !this.app.session.over) this.app.pause(true); return; }
    // split-screen join screen consumes raw presses
    if (this.curName === 'join' && this.joinInput(ev)) return;
    const code = ev.type === 'key' ? ev.code : null, btn = ev.type === 'pad' ? ev.button : null;
    const typing = document.activeElement && document.activeElement.tagName === 'INPUT' && document.activeElement.type === 'text';
    if (this.curName === 'title') { if (code || btn) this.app.enter(); return; }
    // in game
    const ses = this.app.session;
    if (ses && !this.cur) {
      if (code === 'Escape' || code === 'KeyP' || btn === 'start') this.app.pause(true);
      return;
    }
    if (!this.cur) return;
    if (this.curName === 'results') {
      if (code === 'KeyR' || code === 'Enter' || code === 'Space' || btn === 'a' || btn === 'start') { if (code === 'Space' || code === 'KeyR') { ev.e && ev.e.preventDefault(); this.app.retry(); return; } }
      if (code === 'Escape' || btn === 'b') { this.app.toMenu(); return; }
    }
    if (this.curName === 'pause' && (code === 'Escape' || code === 'KeyP' || btn === 'start' || btn === 'b')) { this.app.pause(false); return; }
    if (typing) { if (code === 'Escape') document.activeElement.blur(); return; }
    const dir = code === 'ArrowUp' || btn === 'up' ? 'up' : code === 'ArrowDown' || btn === 'down' ? 'down' : code === 'ArrowLeft' || btn === 'left' ? 'left' : code === 'ArrowRight' || btn === 'right' ? 'right' : null;
    if (dir) { this.move(dir); ev.e && ev.e.preventDefault(); return; }
    if (btn === 'a' || btn === 'start') { const a = document.activeElement; if (a && this.cur.contains(a)) a.click(); else this.focusFirst(); return; }
    if (code === 'Escape' || code === 'Backspace' || btn === 'b') { this.back(); }
  }
  move(dir) {
    this.navFocus = true;
    const els = [...this.cur.querySelectorAll(FOCUSABLE)].filter(e => e.offsetParent !== null && !e.disabled);
    if (!els.length) return;
    const a = document.activeElement;
    if (!els.includes(a)) { els[0].focus(); return; }
    const r0 = a.getBoundingClientRect(), cx = r0.left + r0.width / 2, cy = r0.top + r0.height / 2;
    let best = null, bs = Infinity;
    for (const e of els) {
      if (e === a) continue;
      const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      const dx = x - cx, dy = y - cy;
      let ok = false, sc = 0;
      if (dir === 'down') { ok = dy > 4; sc = dy + Math.abs(dx) * 2.2; }
      if (dir === 'up') { ok = dy < -4; sc = -dy + Math.abs(dx) * 2.2; }
      if (dir === 'right') { ok = dx > 4; sc = dx + Math.abs(dy) * 2.2; }
      if (dir === 'left') { ok = dx < -4; sc = -dx + Math.abs(dy) * 2.2; }
      if (ok && sc < bs) { bs = sc; best = e; }
    }
    if (best) { best.focus(); best.scrollIntoView && best.scrollIntoView({ block: 'nearest' }); }
    setTimeout(() => { this.navFocus = false; }, 0);
  }

  // ---------------- screens ----------------
  scr_title(el) {
    el.append(h('div', { class: 'center' },
      h('h1', { class: 'logo glitch', html: 'ORB<span class="o"></span>FALL' }),
      h('div', { class: 'tagline' }, 'ENDLESS DESCENT'),
      h('div', { class: 'press' }, this.isTouch ? 'TAP TO START' : 'PRESS ANY KEY'),
      h('div', { class: 'hint', style: { marginTop: '40px' } }, 'HEADPHONES RECOMMENDED'),
    ));
    // click (not pointerdown): a touch must finish on the title, or its click lands on the menu that replaces it
    el.addEventListener('click', () => this.app.enter());
  }
  scr_menu(el) {
    const st = this.save.data.stats;
    el.append(h('div', { class: 'side' },
      h('h1', { class: 'logo', html: 'ORB<span class="o"></span>FALL', style: { fontSize: 'clamp(34px, 4.6vw, 62px)' } }),
      h('div', { class: 'tagline' }, 'ENDLESS DESCENT'),
      this.btn('PLAY', () => this.show('modes', { push: true }), { icon: 'play', primary: true, key: 'SOLO', autofocus: true }),
      this.btn('VERSUS', () => this.show('versus', { push: true }), { icon: 'versus', key: 'AI · LOCAL · ONLINE' }),
      this.btn('GARAGE', () => this.show('garage', { push: true }), { icon: 'garage', key: `${this.save.data.unlocked.length}/${SKINS.length} SKINS` }),
      this.btn('SETTINGS', () => this.show('settings', { push: true }), { icon: 'settings' }),
      this.btn('HOW TO PLAY', () => this.show('help', { push: true }), { icon: 'help' }),
    ), h('div', { class: 'foot' }, h('b', null, 'BEST '), fmt(st.bestDist), ' M  ·  ', h('b', null, 'ZONE '), String(Math.max(1, st.bestZone)).padStart(2, '0'), '  ·  ', h('b', null, 'RUNS '), fmt(st.runs), `  ·  V${VERSION}`));
  }
  scr_modes(el) {
    // one tap on a mode starts it; rivals are optional and the skill picker only shows when they are on
    const panel = h('div', { class: 'panel wide modes' });
    const cards = h('div', { class: 'cards' });
    const start = () => this.app.startSolo(this.sel.mode, { rivals: this.sel.rivals, skill: this.sel.skill });
    for (const id of MODE_ORDER) {
      const m = MODES[id], b = this.save.best(id);
      const c = h('button', { class: 'card', 'data-autofocus': this.sel.mode === id ? true : undefined },
        icon(m.icon), h('span', { class: 'nm' }, m.name), h('span', { class: 'ds' }, m.short),
        b ? h('span', { class: 'bs' }, 'BEST ', h('b', null, fmt(b.dist) + ' M')) : null);
      c.addEventListener('click', () => { this.sel.mode = id; this.sfx('ui_select'); start(); });
      cards.append(c);
    }
    const skill = this.seg('SKILL', [['rookie', 'ROOKIE'], ['pro', 'PRO'], ['elite', 'ELITE']], this.sel.skill, v => { this.sel.skill = v; });
    skill.classList.toggle('of-hidden', !this.sel.rivals);
    const rivals = this.seg('RIVALS', [[0, 'OFF'], [1, '1'], [2, '2'], [3, '3']], this.sel.rivals, v => { this.sel.rivals = v; skill.classList.toggle('of-hidden', !v); });
    panel.append(h('div', { class: 'eyebrow' }, 'SOLO'), h('h2', { class: 'title' }, 'Choose your descent'),
      cards,
      h('div', { class: 'opts' }, rivals, skill),
      h('div', { class: 'row foot-row' }, this.btn('BACK', () => this.back(), { icon: 'back', back: true, ghost: true }),
        h('span', { class: 'hint' }, this.isTouch ? 'TAP A MODE TO PLAY' : 'PICK A MODE TO PLAY')));
    el.append(panel);
  }
  scr_versus(el) {
    const panel = h('div', { class: 'panel wide', style: { width: 'min(900px, 94vw)' } });
    const cards = h('div', { class: 'cards' });
    const mk = (ic, name, tag, desc, fn) => { const c = h('button', { class: 'card' }, h('div', { class: 'row', style: { alignItems: 'center', gap: '10px' } }, icon(ic), h('span', { class: 'nm' }, name)), h('div', { class: 'tg' }, tag), h('div', { class: 'ds' }, desc)); c.addEventListener('click', () => { this.sfx('ui_select'); fn(); }); cards.append(c); };
    mk('bot', 'VS AI', '1-3 RIVALS', 'Race the machine. Three skill tiers, arcade or classic rules, sprint or survival.', () => this.show('vsai', { push: true }));
    mk('split', 'SPLIT-SCREEN', '2-4 PLAYERS · ONE SCREEN', 'Couch battles. Keyboard zones and gamepads. Fill empty seats with bots.', () => { this.joined = []; this.show('join', { push: true }); });
    mk('online', 'ONLINE ROOM', '2-4 PLAYERS · CODE', 'Create a private room, share the 5-letter code, race your friends anywhere.', () => this.show('online', { push: true }));
    panel.append(h('div', { class: 'eyebrow' }, 'VERSUS'), h('h2', { class: 'title' }, 'Race together'), h('p', { class: 'sub' }, 'Rivals ride the same track as ghosts: no collisions, pure line and nerve.'), cards,
      h('div', { class: 'row' }, this.btn('BACK', () => this.back(), { icon: 'back', back: true, ghost: true })));
    el.append(panel);
  }
  raceOpts(includeBots = true) {
    const s = this.sel;
    return h('div', { class: 'opts' },
      this.seg('RULES', [['arcade', 'ARCADE'], ['classic', 'CLASSIC']], s.rules, v => { s.rules = v; }),
      this.seg('FORMAT', [[2000, '2 KM'], [3000, '3 KM'], [5000, '5 KM'], [0, 'SURVIVAL']], s.format, v => { s.format = v; }),
      includeBots ? this.seg('RIVALS', [[1, '1'], [2, '2'], [3, '3']], s.bots, v => { s.bots = v; }) : null,
      this.seg('SKILL', [['rookie', 'ROOKIE'], ['pro', 'PRO'], ['elite', 'ELITE']], s.botSkill, v => { s.botSkill = v; }),
    );
  }
  scr_vsai(el) {
    const panel = h('div', { class: 'panel wide', style: { width: 'min(860px, 94vw)' } });
    panel.append(h('div', { class: 'eyebrow' }, 'VERSUS · AI'), h('h2', { class: 'title' }, 'Race setup'),
      h('p', { class: 'sub' }, 'ARCADE adds jumping and pads. CLASSIC is steering only. SURVIVAL: one life, last ball rolling wins.'),
      this.raceOpts(true),
      h('div', { class: 'row' }, this.btn('BACK', () => this.back(), { icon: 'back', back: true, ghost: true }), this.btn('START RACE', () => this.app.startVsAI({ ...this.sel }), { primary: true, key: 'ENTER', autofocus: true })));
    el.append(panel);
  }
  // ----- split-screen join -----
  scr_join(el) {
    const panel = h('div', { class: 'panel wide', style: { width: 'min(980px, 96vw)' } });
    const slots = h('div', { class: 'joins' });
    this.joinSlots = slots;
    const startBtn = this.btn('START', () => this.startLocal(), { primary: true, key: 'ENTER' });
    this.joinStart = startBtn;
    panel.append(h('div', { class: 'eyebrow' }, 'VERSUS · SPLIT-SCREEN'), h('h2', { class: 'title' }, 'Press jump to join'),
      h('p', { class: 'sub', html: 'Keyboard: <kbd>W</kbd> (A/D) · <kbd>↑</kbd> (←/→) · <kbd>I</kbd> (J/L) · <kbd>NUM 8</kbd> (4/6) — Gamepads: <kbd>A</kbd>. Press again to leave.' }),
      slots, this.raceOpts(false),
      this.seg('FILL WITH BOTS', [[0, 'NONE'], [1, '1'], [2, '2'], [3, '3']], this.sel.fill, v => { this.sel.fill = v; }),
      h('div', { class: 'row', style: { marginTop: '12px' } }, this.btn('BACK', () => this.back(), { icon: 'back', back: true, ghost: true }), startBtn));
    el.append(panel);
    this.renderJoin();
  }
  renderJoin() {
    if (!this.joinSlots) return;
    this.joinSlots.innerHTML = '';
    for (let i = 0; i < 4; i++) {
      const p = this.joined[i];
      this.joinSlots.append(p ? h('div', { class: 'join in', '--c': RACER_COLORS[i] }, h('div', { class: 'pn' }, `P${i + 1}`), h('div', null, p.label), h('div', { class: 'dv' }, 'READY'))
        : h('div', { class: 'join' }, h('div', { class: 'pn', style: { color: 'var(--dim)' } }, `P${i + 1}`), h('div', { class: 'dv' }, 'PRESS JUMP')));
    }
    if (this.joinStart) this.joinStart.disabled = this.joined.length < 1 || (this.joined.length + this.sel.fill) < 2;
  }
  joinInput(ev) {
    let dev = null;
    if (ev.type === 'key') {
      const map = { KeyW: 'wasd', ArrowUp: 'arrows', KeyI: 'ijkl', Numpad8: 'numpad' };
      if (map[ev.code]) dev = { type: 'kb', scheme: map[ev.code], label: KEY_SCHEMES[map[ev.code]].label, key: 'kb:' + map[ev.code] };
      if (ev.code === 'Enter') { this.startLocal(); return true; }
      if (ev.code === 'Escape') { this.back(); return true; }
    } else if (ev.type === 'pad') {
      if (ev.button === 'a') dev = { type: 'pad', index: ev.pad, label: `GAMEPAD ${ev.pad + 1}`, key: 'pad:' + ev.pad };
      else if (ev.button === 'start') { this.startLocal(); return true; }
      else if (ev.button === 'b') { this.back(); return true; }
      else return false;
    }
    if (!dev) return ev.type === 'pad';
    const i = this.joined.findIndex(j => j.key === dev.key);
    if (i >= 0) { this.joined.splice(i, 1); this.sfx('ui_back'); }
    else if (this.joined.length < 4) { this.joined.push(dev); this.sfx('ui_select'); }
    this.renderJoin();
    if (ev.e) ev.e.preventDefault();
    return true;
  }
  startLocal() { if (this.joined.length >= 1 && this.joined.length + this.sel.fill >= 2) this.app.startLocal(this.joined.slice(), { ...this.sel }); }
  // ----- online -----
  scr_online(el, o = {}) {
    const panel = h('div', { class: 'panel wide', style: { width: 'min(720px, 94vw)' } });
    const name = h('input', { class: 'txt', maxlength: 12, value: this.save.s.name || '', placeholder: 'YOUR NAME' });
    const code = h('input', { class: 'txt', maxlength: 5, placeholder: 'ROOM CODE', style: { letterSpacing: '.5em' } });
    const err = h('div', { class: 'err' }, o.error || '');
    const saveName = () => { this.save.s.name = name.value.trim().toUpperCase().slice(0, 12); this.save.write(); return this.save.s.name || 'PLAYER'; };
    panel.append(h('div', { class: 'eyebrow' }, 'VERSUS · ONLINE'), h('h2', { class: 'title' }, 'Online room'),
      h('p', { class: 'sub' }, 'Peer-to-peer. The host runs the bots and relays the race. Up to 4 players.'),
      h('div', { class: 'opt', style: { marginBottom: '8px' } }, h('span', { class: 'lb' }, 'NAME'), h('div', { style: { width: '60%' } }, name)),
      h('div', { class: 'row', style: { marginBottom: '14px' } }, this.btn('CREATE ROOM', () => { err.textContent = ''; this.app.createRoom(saveName()); }, { primary: true, icon: 'online' })),
      h('div', { class: 'opt' }, h('span', { class: 'lb' }, 'JOIN'), h('div', { class: 'row', style: { width: '70%' } }, code, this.btn('JOIN', () => { const c = code.value.trim().toUpperCase(); if (c.length !== 5) { err.textContent = 'ENTER THE 5-LETTER CODE'; return; } err.textContent = ''; this.app.joinRoom(saveName(), c); }, { small: true }))),
      err,
      h('div', { class: 'row' }, this.btn('BACK', () => this.back(), { icon: 'back', back: true, ghost: true })));
    code.addEventListener('keydown', e => { if (e.code === 'Enter') panel.querySelectorAll('.btn')[1].click(); });
    el.append(panel);
    this.onlineErr = err;
  }
  scr_lobby(el, o = {}) {
    const st = o.state;
    this.lobbyEl = el;
    const panel = h('div', { class: 'panel wide', style: { width: 'min(900px, 96vw)' } });
    el.append(panel);
    this.renderLobby(panel, st);
  }
  renderLobby(panel, st) {
    if (!st) return;
    panel.innerHTML = '';
    const me = st.players.find(p => p.id === st.myId);
    const slots = h('div', { class: 'slots' });
    for (let i = 0; i < 4; i++) {
      const p = st.players[i];
      if (p) slots.append(h('div', { class: 'slot', '--c': p.color }, h('div', { class: 'n', style: { color: p.color } }, p.name), h('div', { class: 's' }, skinById(p.skin).name + (p.host ? ' · HOST' : '')), h('div', { class: 's' + (p.ready ? ' ok' : '') }, p.ready ? 'READY' : 'NOT READY')));
      else if (i < st.players.length + st.cfg.bots) slots.append(h('div', { class: 'slot', '--c': RACER_COLORS[i] }, h('div', { class: 'n', style: { color: RACER_COLORS[i] } }, 'BOT'), h('div', { class: 's' }, st.cfg.botSkill.toUpperCase()), h('div', { class: 's ok' }, 'READY')));
      else slots.append(h('div', { class: 'slot empty' }, 'OPEN'));
    }
    const codeEl = h('div', { class: 'code', tabindex: 0, title: 'Click to copy' }, st.code || '·····');
    codeEl.addEventListener('click', () => {
      const fail = () => this.toast('COPY BLOCKED: SHARE THE CODE BY HAND', '#ffb03b');
      try { navigator.clipboard.writeText(st.code).then(() => this.toast('CODE COPIED'), fail); } catch (e) { fail(); }
    });
    panel.append(h('div', { class: 'eyebrow' }, st.isHost ? 'ONLINE · YOU ARE HOST' : 'ONLINE · ROOM'), h('h2', { class: 'title' }, 'Lobby'),
      h('p', { class: 'sub' }, 'Share this code with your friends:'), codeEl, slots);
    if (st.isHost) {
      const c = st.cfg, room = this.app.room;
      panel.append(h('div', { class: 'opts' },
        this.seg('RULES', [['arcade', 'ARCADE'], ['classic', 'CLASSIC']], c.ruleset, v => room.setCfg({ ruleset: v })),
        this.seg('FORMAT', [[2000, '2 KM'], [3000, '3 KM'], [5000, '5 KM'], [0, 'SURVIVAL']], c.length, v => room.setCfg({ length: v })),
        this.seg('BOTS', [[0, '0'], [1, '1'], [2, '2'], [3, '3']], c.bots, v => room.setCfg({ bots: v })),
        this.seg('BOT SKILL', [['rookie', 'ROOKIE'], ['pro', 'PRO'], ['elite', 'ELITE']], c.botSkill, v => room.setCfg({ botSkill: v }))));
      const can = this.app.room && this.app.room.canStart();
      panel.append(h('div', { class: 'row' }, this.btn('LEAVE', () => this.app.leaveRoom(), { icon: 'exit', back: true, ghost: true }),
        this.btn(can ? 'START RACE' : 'WAITING FOR PLAYERS', () => this.app.hostStart(), { primary: true, disabled: !can, autofocus: true })));
    } else {
      const c = st.cfg;
      panel.append(h('p', { class: 'sub' }, `${c.ruleset.toUpperCase()} RULES · ${c.length ? c.length / 1000 + ' KM' : 'SURVIVAL'} · ${c.bots} BOTS`));
      panel.append(h('div', { class: 'row' }, this.btn('LEAVE', () => this.app.leaveRoom(), { icon: 'exit', back: true, ghost: true }),
        this.btn(me && me.ready ? 'NOT READY' : 'READY', () => this.app.room.setReady(!(me && me.ready)), { primary: !(me && me.ready), autofocus: true })));
    }
    this.wireSounds(panel);
  }
  lobby(st) {
    if (this.curName === 'lobby' && this.lobbyEl) { const p = this.lobbyEl.querySelector('.panel'); const f = document.activeElement && document.activeElement.textContent; this.renderLobby(p, st); const again = [...p.querySelectorAll('.btn, .seg button')].find(b => b.textContent === f); if (again) again.focus({ preventScroll: true }); else this.focusFirst(); }
    else this.show('lobby', { state: st });
  }
  // ----- garage -----
  scr_garage(el) {
    const d = this.save.data, st = d.stats;
    const panel = h('div', { class: 'panel wide' });
    const grid = h('div', { class: 'skins' });
    for (const sk of SKINS) {
      const owned = d.unlocked.includes(sk.id);
      const c = sk.line || this.accent;
      const b = h('button', { class: 'skin' + (owned ? '' : ' locked') + (d.skin === sk.id ? ' sel' : ''), '--c': c, '--b': sk.base },
        h('div', { class: 'orb', style: sk.pattern === 3 ? { background: 'conic-gradient(from 30deg, #ff3b6b, #ffb03b, #39ff88, #3ee8ff, #b07bff, #ff3b6b)' } : null }),
        h('div', { class: 'nm' }, sk.name), h('div', { class: 'rq' }, owned ? sk.desc || 'Unlocked.' : sk.unlock.label));
      b.addEventListener('click', () => {
        if (!owned) { this.sfx('ui_back'); return; }
        d.skin = sk.id; this.save.write(); this.sfx('ui_select');
        grid.querySelectorAll('.skin').forEach(x => x.classList.remove('sel')); b.classList.add('sel');
      });
      grid.append(b);
    }
    const stat = (l, v) => h('div', { class: 'stat' }, h('div', { class: 'l' }, l), h('div', { class: 'v' }, v));
    panel.append(h('div', { class: 'eyebrow' }, 'GARAGE'), h('h2', { class: 'title' }, 'Skins'), h('p', { class: 'sub' }, 'Unlock skins by pushing your limits. Rivals see what you ride.'), grid,
      h('div', { class: 'stats' }, stat('RUNS', fmt(st.runs)), stat('TOTAL DISTANCE', fmt(st.totalDist) + ' M'), stat('BEST DISTANCE', fmt(st.bestDist) + ' M'), stat('BEST ZONE', String(Math.max(1, st.bestZone)).padStart(2, '0')),
        stat('NEAR MISSES', fmt(st.nearTotal)), stat('RACE WINS', fmt(st.wins)), stat('SHARDS', fmt(st.shards)), stat('DAILY RUNS', fmt(st.dailies))),
      h('div', { class: 'row' }, this.btn('BACK', () => this.back(), { icon: 'back', back: true, ghost: true })));
    el.append(panel);
  }
  // ----- settings -----
  scr_settings(el) {
    const s = this.save.s, A = this.app;
    const set = (k, v, fn) => { s[k] = v; this.save.write(); if (fn) fn(); A.applySettings(); };
    const panel = h('div', { class: 'panel wide', style: { width: 'min(940px, 96vw)' } });
    const name = h('input', { class: 'txt', maxlength: 12, value: s.name || '', placeholder: 'PLAYER' });
    name.addEventListener('change', () => set('name', name.value.trim().toUpperCase().slice(0, 12)));
    panel.append(h('div', { class: 'eyebrow' }, 'SYSTEM'), h('h2', { class: 'title' }, 'Settings'),
      h('div', { class: 'opts' },
        this.slider('MASTER', s.master, 0, 1, 0.05, v => set('master', v)),
        this.slider('MUSIC', s.music, 0, 1, 0.05, v => set('music', v)),
        this.slider('EFFECTS', s.sfx, 0, 1, 0.05, v => set('sfx', v)),
        this.slider('STEERING SENSITIVITY', s.sens, 0.7, 1.3, 0.05, v => set('sens', v)),
        this.seg('GRAPHICS', [['auto', 'AUTO'], ['low', 'LOW'], ['medium', 'MED'], ['high', 'HIGH'], ['ultra', 'ULTRA']], s.quality, v => set('quality', v)),
        this.seg('CAMERA', [['chase', 'CHASE'], ['close', 'CLOSE'], ['far', 'FAR']], s.camera, v => set('camera', v)),
        this.seg('SCREEN SHAKE', [[true, 'ON'], [false, 'OFF']], s.shake, v => set('shake', v)),
        this.seg('FLASHING FX', [[true, 'FULL'], [false, 'REDUCED']], s.flashes, v => set('flashes', v)),
        this.seg('SPEED FX', [[true, 'ON'], [false, 'OFF']], s.speedFx, v => set('speedFx', v)),
        this.seg('TILT STEERING', [[true, 'ON'], [false, 'OFF']], s.tilt, v => { set('tilt', v); if (v) A.input.enableTilt(); else A.input.disableTilt(); }),
        this.seg('SHOW FPS', [[true, 'ON'], [false, 'OFF']], s.showFps, v => set('showFps', v)),
        h('div', { class: 'opt' }, h('span', { class: 'lb' }, 'NAME'), h('div', { style: { width: '60%' } }, name))),
      h('div', { class: 'row' }, this.btn('BACK', () => this.back(), { icon: 'back', back: true, ghost: true, autofocus: true })));
    el.append(panel);
  }
  // ----- help -----
  scr_help(el) {
    const best = this.save.data.stats.bestZone;
    const panel = h('div', { class: 'panel wide' });
    const zl = h('div', { class: 'zlist' });
    for (let i = 0; i < PRESET_COUNT; i++) {
      const z = zoneDef(i, 0), seen = i < Math.max(1, best);
      zl.append(h('div', { class: seen ? '' : 'lock', '--c': z.accent }, `${String(i + 1).padStart(2, '0')}  ${seen ? z.name : '??????'}`, h('span', null, seen ? (z.feature || 'THE CLASSIC GRID') : 'REACH IT TO REVEAL')));
    }
    zl.append(h('div', { '--c': '#ffffff' }, '12+  ∞', h('span', null, 'PROCEDURAL ZONES · FOREVER')));
    panel.append(h('div', { class: 'eyebrow' }, 'FIELD MANUAL'), h('h2', { class: 'title' }, 'How to play'),
      h('div', { class: 'help' },
        h('div', { class: 'h', html: '<b>STEER</b><kbd>←</kbd><kbd>→</kbd> or <kbd>A</kbd><kbd>D</kbd>, left stick / triggers, or hold the left / right half of the screen. Tilt steering is in Settings.' }),
        h('div', { class: 'h', html: '<b>JUMP</b><kbd>SPACE</kbd> <kbd>↑</kbd> <kbd>W</kbd>, gamepad <kbd>A</kbd>, the touch button or swipe up. Only in modes with jumping (Rush, Time Attack, Zen, Arcade races).' }),
        h('div', { class: 'h', html: '<b>SURVIVE</b>Red is death. Gaps swallow you. Turns throw you outward, banking pulls you back. The inside line of a curve is faster.' }),
        h('div', { class: 'h', html: '<b>SCORE</b>Distance is score. Near misses, airtime, shards and smashes add bonus points; in Rush they chain into a multiplier up to x8.' }),
        h('div', { class: 'h', html: '<b>BEAT-SYNCED</b>Laser gates pulse on the beat of the soundtrack. Listen: they flicker one beat before they fire.' }),
        h('div', { class: 'h', html: '<b>POWER-UPS (RUSH)</b><span style="color:#3ee8ff">SHIELD</span> absorbs a hit · <span style="color:#ff3b6b">MAGNET</span> pulls shards · <span style="color:#ff9a1f">OVERDRIVE</span> smashes through hazards · <span style="color:#b07bff">SLOW-MO</span> bends time.' })),
      h('h2', { class: 'title', style: { fontSize: '18px', marginTop: '18px' } }, 'Zones'), h('p', { class: 'sub' }, 'Every 1,000 m: new palette, sky, weather, scenery and a new threat. After zone 11 the world keeps reinventing itself.'), zl,
      h('div', { class: 'row', style: { marginTop: '16px' } }, this.btn('BACK', () => this.back(), { icon: 'back', back: true, ghost: true, autofocus: true })));
    el.append(panel);
  }
  // ----- pause -----
  scr_pause(el) {
    const online = !!this.app.room;
    el.append(h('div', { class: 'side' },
      h('div', { class: 'eyebrow' }, 'PAUSED'), h('h2', { class: 'title', style: { fontSize: '40px' } }, 'Hold up'),
      this.btn('RESUME', () => this.app.pause(false), { primary: true, key: 'ESC', autofocus: true }),
      online ? null : this.btn('RESTART', () => this.app.retry(), { icon: 'retry', key: 'R' }),
      this.btn('SETTINGS', () => this.show('settings', { push: true }), { icon: 'settings' }),
      this.btn(online ? 'LEAVE RACE' : 'QUIT TO MENU', () => this.app.toMenu(), { icon: 'exit' })));
  }
  // ----- results -----
  scr_results(el, o) {
    const r = o.result, info = o.info || {};
    const me = r.racers.find(x => x.local) || r.racers[0];
    const race = !!r.mode.race;
    const panel = h('div', { class: 'panel res' });
    let head, big;
    if (race) {
      const won = me.place === 1;
      head = r.mode.survival ? (me.winner ? 'LAST BALL ROLLING' : 'ELIMINATED') : me.finished ? 'FINISHED' : 'DID NOT FINISH';
      big = won && (me.finished || me.winner) ? 'VICTORY' : ord(me.place);
    } else {
      head = info.timeUp ? 'TIME UP' : r.mode.zen ? 'SESSION COMPLETE' : 'RUN OVER';
      big = fmt(me.score);
    }
    panel.append(h('div', { class: 'eyebrow' }, `${r.mode.name}${r.mode.tag ? ' · ' + r.mode.tag : ''}`), h('h2', { class: 'title' }, head),
      h('div', null, h('span', { class: 'big', style: { color: race && me.place === 1 ? 'var(--acc)' : '#fff' } }, big), info.newBest ? h('span', { class: 'badge' }, 'NEW BEST') : null));
    for (const sk of info.unlocked || []) panel.append(h('div', { class: 'unlock' }, h('span', { style: { color: sk.line || '#fff' } }, '◆'), `SKIN UNLOCKED: ${sk.name}`));
    const stat = (l, v) => h('div', { class: 'stat' }, h('div', { class: 'l' }, l), h('div', { class: 'v' }, v));
    const z = zoneDef(me.zone, r.seed);
    if (race) {
      const tb = h('table', { class: 'table' });
      [...r.racers].sort((a, b) => a.place - b.place).forEach(x => {
        tb.append(h('tr', { class: x.local ? 'me' : '' }, h('td', { class: 'p' }, x.place), h('td', { class: 'c', '--c': x.color }, h('i')), h('td', null, x.name + (x.kind === 'ai' ? ' · BOT' : '')),
          h('td', { class: 'r' }, x.finished ? ftime(x.finishT) : r.mode.survival ? (x.alive || x.winner ? 'SURVIVED' : fmt(x.dist) + ' M') : x.alive === false ? 'OUT' : 'DNF · ' + fmt(x.dist) + ' M')));
      });
      panel.append(tb);
      panel.append(h('div', { class: 'stats' }, stat('DISTANCE', fmt(me.dist) + ' M'), stat('TOP SPEED', Math.round(me.maxV * 3.6) + ' KM/H'), stat('CRASHES', me.deaths), stat('ZONE', String(me.zone + 1).padStart(2, '0'))));
    } else {
      panel.append(h('div', { class: 'stats' }, stat('DISTANCE', fmt(me.dist) + ' M'), stat('ZONE', `${String(me.zone + 1).padStart(2, '0')} ${z.name}`), stat('TOP SPEED', Math.round(me.maxV * 3.6) + ' KM/H'),
        stat('NEAR MISSES', me.near), me.shards ? stat('SHARDS', me.shards) : null, me.smash ? stat('SMASHED', me.smash) : null, me.air > 0.5 ? stat('BEST AIR', me.air.toFixed(1) + ' S') : null,
        info.best ? stat('PERSONAL BEST', fmt(info.best.score)) : null));
      if (r.racers.length > 1) {
        const tb = h('table', { class: 'table' });
        [...r.racers].sort((a, b) => b.dist - a.dist).forEach((x, i) => tb.append(h('tr', { class: x.local ? 'me' : '' }, h('td', { class: 'p' }, i + 1), h('td', { class: 'c', '--c': x.color }, h('i')), h('td', null, x.name), h('td', { class: 'r' }, fmt(x.dist) + ' M'))));
        panel.append(tb);
      }
    }
    const online = !!this.app.room;
    panel.append(h('div', { class: 'row' },
      this.btn(online ? 'LEAVE ROOM' : 'MENU', () => this.app.toMenu(), { icon: 'exit', ghost: true, key: 'ESC' }),
      online ? this.btn('BACK TO LOBBY', () => this.app.backToLobby(), { primary: true, autofocus: true }) : this.btn('RETRY', () => this.app.retry(), { primary: true, icon: 'retry', key: 'SPACE', autofocus: true })));
    el.append(panel);
  }

  // ---------------- HUD ----------------
  buildHud(n, ses) {
    this.hudLayer.innerHTML = '';
    this.views = [];
    for (let i = 0; i < n; i++) {
      const v = {};
      v.el = h('div', { class: 'hudview' });
      v.zt = h('div', { class: 'zt' }); v.zn = h('div', { class: 'zn' }); v.zbar = h('i');
      v.tl = h('div', { class: 'hud-tl' }, v.zt, v.zn, h('div', { class: 'zbar' }, v.zbar));
      v.score = h('div', { class: 'score' }); v.scorel = h('div', { class: 'scorel' }, 'SCORE'); v.mult = h('div', { class: 'mult of-hidden' }); v.cbar = h('i'); v.cb = h('div', { class: 'combobar of-hidden' }, v.cbar);
      v.timer = h('div', { class: 'timer of-hidden' });
      v.tc = h('div', { class: 'hud-tc' }, v.timer, v.score, v.scorel, v.mult, v.cb);
      v.spd = h('div', { class: 'spd' }); v.dst = h('div', { class: 'dst' }); v.place = h('div', { class: 'place of-hidden' }); v.board = h('div', { class: 'board' });
      v.tr = h('div', { class: 'hud-tr' }, v.place, v.spd, v.dst, v.board);
      v.bl = h('div', { class: 'hud-bl' });
      v.pops = h('div', { class: 'pops' });
      v.status = h('div', { class: 'vstatus of-hidden' }, h('div', { class: 'a' }), h('div', { class: 'b' }));
      v.strip = h('div', { class: 'strip of-hidden' }, h('div', { class: 'fin' }));
      v.dots = [];
      v.tags = [];
      v.el.append(v.tl, v.tc, v.tr, v.bl, v.pops, v.status, v.strip);
      this.hudLayer.append(v.el);
      this.views.push(v);
    }
    this.count = h('div', { class: 'count' });
    this.banner = h('div', { class: 'banner' });
    this.hudLayer.append(this.count, this.banner);
    if (this.isTouch && ses && ses.humans.length === 1) {
      const jb = ses.mode.jump ? h('div', { class: 'jb' }, 'JUMP') : null;
      const pb = h('div', { class: 'pausebtn' }, 'II');
      pb.addEventListener('click', () => this.app.pause(true));
      this.touchEl = h('div', { class: 'touch' }, h('div', { class: 'tz' }, '◀'), h('div', { class: 'tz r' }, '▶'), jb, pb);
      this.hudLayer.append(this.touchEl);
      this.app.input.bindTouch(this.app.canvas, jb);
    }
  }
  clearHud() { this.hudLayer.innerHTML = ''; this.views = []; }

  onFeed(e, ses) {
    if (e.type === 'count') {
      this.count.innerHTML = '';
      this.count.append(h('div', { class: e.n === 0 ? 'go' : '' }, e.n === 0 ? 'GO' : String(e.n)));
    } else if (e.type === 'zone') {
      const z = e.zone;
      const w = { clear: 'CLEAR', drizzle: 'DRIZZLE', rain: 'RAIN', storm: 'THUNDERSTORM', snow: 'SNOW', blizzard: 'BLIZZARD', sand: 'SANDSTORM', embers: 'EMBER FALL', spores: 'SPORE DRIFT', ash: 'ASH FALL', data: 'DATA RAIN', meteors: 'METEOR SHOWER' };
      const views = ses.humans.length > 1 ? null : true;
      if (!views && e.view > 0) return; // split-screen: only show banners for P1's zone changes
      this.banner.innerHTML = '';
      this.banner.append(h('div', { class: 'in' }, h('div', { class: 'z1' }, z.tag), h('div', { class: 'z2' }, z.name),
        z.feature ? h('div', { class: 'z3' }, (e.first ? '' : 'NEW · ') + z.feature) : null, h('div', { class: 'z4' }, `WEATHER · ${w[z.weatherA] || 'CLEAR'}`)));
    } else if (e.type === 'pop') {
      const v = this.views[Math.max(0, e.view)];
      if (!v) return;
      const p = h('div', { class: 'pop' + (e.big ? ' big' : '') + (e.small ? ' small' : ''), style: { color: e.color || '#fff' } }, e.text, e.pts ? h('span', null, '+' + fmt(e.pts)) : null);
      v.pops.prepend(p);
      while (v.pops.children.length > 3) v.pops.lastChild.remove();
      setTimeout(() => p.remove(), 1150);
    } else if (e.type === 'elim') this.toast(`${e.name} ELIMINATED`, e.color);
    else if (e.type === 'rivalFinish') this.toast(`${e.name} FINISHED`, e.color);
    else if (e.type === 'finish') {
      const v = this.views[e.view];
      if (v) { const p = h('div', { class: 'pop big', style: { color: 'var(--acc)' } }, `FINISHED ${ord(e.place)}`); v.pops.prepend(p); setTimeout(() => p.remove(), 1200); }
    }
  }
  toast(text, color) {
    const t = h('div', { class: 'toast', '--c': color || 'var(--acc)' }, text);
    this.toasts.append(t);
    setTimeout(() => t.remove(), 3300);
  }
  setAccent(hex) { if (hex && hex !== this.accent) { this.accent = hex; document.documentElement.style.setProperty('--acc', hex); } }

  // per-frame HUD update. views: session views; rects: [x,y,w,h] normalized (origin bottom-left)
  frame(ses, vlist, rects, dt) {
    if (this.save.s.showFps) {
      this.fps.classList.remove('of-hidden');
      this.fpsT += dt; this.fpsN++;
      if (this.fpsT > 0.5) { txt(this.fps, `${Math.round(this.fpsN / this.fpsT)} FPS · ${this.app.renderer.prScale.toFixed(2)}x`); this.fpsT = 0; this.fpsN = 0; }
    } else this.fps.classList.add('of-hidden');
    if (!ses || ses.cfg.attract) return;
    if (this.views.length !== vlist.length) this.buildHud(vlist.length, ses);
    const W = innerWidth, H = innerHeight;
    const st = ses.standings();
    vlist.forEach((vw, i) => {
      const v = this.views[i], R = rects[i];
      const left = R[0] * W, top = (1 - R[1] - R[3]) * H, w = R[2] * W, hh = R[3] * H;
      const key = `${left}|${top}|${w}|${hh}`;
      if (v.key !== key) { v.key = key; Object.assign(v.el.style, { left: left + 'px', top: top + 'px', width: w + 'px', height: hh + 'px', fontSize: Math.min(1, Math.sqrt((w * hh) / (W * H)) * 1.15) * 100 + '%' }); }
      if (vw.spectator) { v.tl.style.display = v.tc.style.display = v.tr.style.display = 'none'; txt(v.status.firstChild, 'LEADER CAM'); v.status.classList.remove('of-hidden'); v.status.style.color = '#fff'; this.tags(ses, v, vw, R); return; }
      const d = ses.hud(i);
      if (!d) return;
      v.el.style.setProperty('--acc', d.zone.accent);
      txt(v.zt, d.zone.tag); txt(v.zn, d.zone.name);
      v.zbar.style.width = (d.zoneP * 100).toFixed(1) + '%';
      const race = !!ses.mode.race;
      txt(v.score, race ? (d.finished ? ftime(d.finishT) : ftime(d.raceT)) : fmt(d.score));
      txt(v.scorel, race ? (d.finished ? 'FINISH TIME' : 'TIME') : 'SCORE');
      if (ses.mode.combo && d.mult > 1) { v.mult.classList.remove('of-hidden'); const m = 'x' + d.mult; if (v.mult._t !== m) { v.mult.classList.add('bump'); setTimeout(() => v.mult.classList.remove('bump'), 150); } txt(v.mult, m); v.cb.classList.remove('of-hidden'); v.cbar.style.width = Math.min(100, (d.comboT / 2.6) * 100) + '%'; }
      else { v.mult.classList.add('of-hidden'); v.cb.classList.add('of-hidden'); }
      if (d.time != null) { v.timer.classList.remove('of-hidden'); txt(v.timer, d.time.toFixed(1)); v.timer.classList.toggle('low', d.time < 5); } else v.timer.classList.add('of-hidden');
      if (v.spd._v !== d.speed) {
        v.spd._v = d.speed; v.spd.innerHTML = `${d.speed}<small>KM/H</small>`;
        // every +25 km/h the readout kicks, so the constant acceleration is felt
        const tier = Math.floor(d.speed / 25);
        if (v.spd._tier != null && tier > v.spd._tier && !race) { v.spd.classList.remove('up'); void v.spd.offsetWidth; v.spd.classList.add('up'); }
        if (v.spd._tier == null || tier > v.spd._tier || tier < v.spd._tier - 1) v.spd._tier = tier;
      }
      txt(v.dst, race && d.progress != null ? `${fmt(d.dist)} / ${fmt(ses.mode.finish)} M` : `${fmt(d.dist)} M`);
      if (d.of > 1) {
        v.place.classList.remove('of-hidden');
        const pk = `${d.place}/${d.of}`;
        if (v.place._k !== pk) { v.place._k = pk; v.place.innerHTML = `${d.place}<sup>${ord(d.place).slice(-2)}</sup><small> / ${d.of}</small>`; }
      } else v.place.classList.add('of-hidden');
      // power-ups
      const pus = [];
      if (d.shield) pus.push(['SHIELD', d.shield > 1 ? 'x2' : '', '#3ee8ff']);
      if (d.magnet > 0) pus.push(['MAGNET', d.magnet.toFixed(1), '#ff3b6b']);
      if (d.overdrive > 0) pus.push(['OVERDRIVE', d.overdrive.toFixed(1), '#ff9a1f']);
      if (d.slow > 0) pus.push(['SLOW-MO', d.slow.toFixed(1), '#b07bff']);
      const pk = pus.map(p => p.join()).join('|');
      if (v.bl._k !== pk) { v.bl._k = pk; v.bl.innerHTML = ''; for (const [n, t, c] of pus) v.bl.append(h('div', { class: 'pu', '--c': c }, h('b', null, n), t)); }
      // status
      let sa = '', sb = '', sc = '#fff';
      if (d.finished && ses.humans.length > 1) { sa = `FINISHED ${ord(d.place)}`; sb = 'WAITING FOR OTHERS'; sc = 'var(--acc)'; }
      else if (d.dead && d.respawn > 0) { sa = 'RESPAWNING'; sb = d.respawn.toFixed(1) + ' S'; }
      else if (!d.alive && ses.humans.length > 1) { sa = 'ELIMINATED'; sb = 'SPECTATING THE LEADER'; sc = 'var(--hot)'; }
      v.status.classList.toggle('of-hidden', !sa);
      if (sa) { txt(v.status.firstChild, sa); txt(v.status.lastChild, sb); v.status.style.color = sc; }
      // race strip + board
      if (race && ses.mode.finish) {
        v.strip.classList.remove('of-hidden');
        while (v.dots.length < st.length) { const dd = h('div', { class: 'dot' }); v.strip.append(dd); v.dots.push(dd); }
        st.forEach((r, k) => { const dd = v.dots[k]; dd.style.setProperty('--c', r.color); dd.style.left = (r.p * 100).toFixed(2) + '%'; dd.classList.toggle('me', r.name === d.name && r.local); });
      } else v.strip.classList.add('of-hidden');
      if (st.length > 1 && i === 0) {
        const sorted = [...st].sort((a, b) => (b.finished - a.finished) || (a.finished && b.finished ? a.finishT - b.finishT : 0) || (b.alive - a.alive) || (b.s - a.s));
        const bk = sorted.map(r => r.name + r.alive + r.finished).join();
        if (v.board._k !== bk) {
          v.board._k = bk; v.board.innerHTML = '';
          sorted.forEach((r, k) => v.board.append(h('div', { class: (r.local ? 'me ' : '') }, h('span', null, k + 1), h('i', { '--c': r.color }), h('span', { class: r.alive ? '' : 'out' }, r.name))));
        }
      } else if (v.board.children.length && st.length <= 1) v.board.innerHTML = '';
      this.tags(ses, v, vw, R);
    });
  }
  tags(ses, v, vw, R) {
    const cam = vw.cam.cam;
    const others = ses.racers.filter(r => r !== vw.racer && (r.kind !== 'ghost' || !r.dead) && r.body.state !== 'dead');
    while (v.tags.length < others.length) { const t = h('div', { class: 'tag of-hidden' }); v.el.append(t); v.tags.push(t); }
    const W = R[2] * innerWidth, Hh = R[3] * innerHeight;
    v.tags.forEach((t, k) => {
      const r = others[k];
      if (!r) { t.classList.add('of-hidden'); return; }
      r.body.worldPos(_v);
      const dist = _v.distanceTo(cam.position);
      _v.y += 1.0;
      _v.project(cam);
      const vis = _v.z < 1 && Math.abs(_v.x) < 1.05 && Math.abs(_v.y) < 1.05 && dist < 160;
      t.classList.toggle('of-hidden', !vis);
      if (!vis) return;
      txt(t, r.name);
      t.style.setProperty('--c', r.color);
      t.style.left = ((_v.x * 0.5 + 0.5) * W).toFixed(1) + 'px';
      t.style.top = ((1 - (_v.y * 0.5 + 0.5)) * Hh).toFixed(1) + 'px';
      t.style.opacity = Math.max(0.35, 1 - dist / 160).toFixed(2);
    });
  }
}
