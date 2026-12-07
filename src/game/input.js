// Input: keyboard schemes, gamepads, touch zones/buttons and device tilt.
// Each local player gets an InputSource; menus use the global nav events.
const SCHEMES = {
  solo: { left: ['ArrowLeft', 'KeyA'], right: ['ArrowRight', 'KeyD'], jump: ['Space', 'ArrowUp', 'KeyW'], label: 'ARROWS / A D · SPACE' },
  wasd: { left: ['KeyA'], right: ['KeyD'], jump: ['KeyW'], label: 'A D · W' },
  arrows: { left: ['ArrowLeft'], right: ['ArrowRight'], jump: ['ArrowUp'], label: '← → · ↑' },
  ijkl: { left: ['KeyJ'], right: ['KeyL'], jump: ['KeyI'], label: 'J L · I' },
  numpad: { left: ['Numpad4'], right: ['Numpad6'], jump: ['Numpad8'], label: 'NUM 4 6 · 8' },
};
export const KEY_SCHEMES = SCHEMES;

// getGamepads throws inside frames that are not allowed to use gamepads
function getPads() { try { return (navigator.getGamepads && navigator.getGamepads()) || []; } catch (e) { return []; } }

export class Input {
  constructor() {
    this.down = new Set();
    this.pressedQ = [];
    this.listeners = [];
    this.touch = { left: false, right: false, jump: false, active: false, x: 0 };
    this.tilt = { enabled: false, gamma: 0, zero: 0 };
    this.lastDevice = 'keyboard';
    this.padPrev = new Map();
    addEventListener('keydown', e => {
      if (e.repeat) { if (this.isGameKey(e.code)) e.preventDefault(); return; }
      this.down.add(e.code);
      this.lastDevice = 'keyboard';
      this.emit({ type: 'key', code: e.code, device: 'kb', e });
      if (this.isGameKey(e.code)) e.preventDefault();
    });
    addEventListener('keyup', e => { this.down.delete(e.code); });
    addEventListener('blur', () => { this.down.clear(); this.emit({ type: 'blur' }); });
  }
  isGameKey(c) { return c.startsWith('Arrow') || c === 'Space'; }
  on(fn) { this.listeners.push(fn); return () => { this.listeners = this.listeners.filter(f => f !== fn); }; }
  emit(ev) { for (const f of [...this.listeners]) f(ev); }
  key(codes) { for (const c of codes) if (this.down.has(c)) return true; return false; }

  // poll gamepads once per frame: emits nav events for menus and 'padjoin' presses
  poll() {
    const pads = getPads();
    for (const gp of pads) {
      if (!gp) continue;
      const prev = this.padPrev.get(gp.index) || {};
      const st = {
        a: !!(gp.buttons[0] && gp.buttons[0].pressed), b: !!(gp.buttons[1] && gp.buttons[1].pressed),
        start: !!(gp.buttons[9] && gp.buttons[9].pressed), up: (gp.buttons[12] && gp.buttons[12].pressed) || gp.axes[1] < -0.6,
        down: (gp.buttons[13] && gp.buttons[13].pressed) || gp.axes[1] > 0.6, left: (gp.buttons[14] && gp.buttons[14].pressed) || gp.axes[0] < -0.6,
        right: (gp.buttons[15] && gp.buttons[15].pressed) || gp.axes[0] > 0.6,
      };
      for (const k in st) if (st[k] && !prev[k]) { this.lastDevice = 'pad'; this.emit({ type: 'pad', button: k, pad: gp.index }); }
      this.padPrev.set(gp.index, st);
    }
  }
  padState(i) {
    const gp = getPads()[i] || null;
    if (!gp) return null;
    let x = gp.axes[0] || 0;
    if (Math.abs(x) < 0.15) x = 0; else x = Math.sign(x) * (Math.abs(x) - 0.15) / 0.85;
    if (gp.buttons[14] && gp.buttons[14].pressed) x = -1;
    if (gp.buttons[15] && gp.buttons[15].pressed) x = 1;
    const trig = (gp.buttons[7] ? gp.buttons[7].value : 0) - (gp.buttons[6] ? gp.buttons[6].value : 0);
    if (Math.abs(trig) > Math.abs(x)) x = trig;
    const jump = !!((gp.buttons[0] && gp.buttons[0].pressed) || (gp.buttons[5] && gp.buttons[5].pressed) || (gp.buttons[4] && gp.buttons[4].pressed));
    return { steer: Math.max(-1, Math.min(1, x)), jump };
  }
  // device: { type:'kb', scheme } | { type:'pad', index } | { type:'touch' } | { type:'any' }
  source(device) { return new InputSource(this, device); }

  // touch controls: left/right halves steer, the jump button (or swipe up) jumps
  bindTouch(el, jumpBtn) {
    // the jump button is rebuilt with every HUD; the steering listeners are attached once
    if (jumpBtn) {
      jumpBtn.addEventListener('touchstart', e => { e.preventDefault(); this.touch.jump = true; }, { passive: false });
      jumpBtn.addEventListener('touchend', () => { this.touch.jump = false; });
      jumpBtn.addEventListener('touchcancel', () => { this.touch.jump = false; });
    }
    this.touch.jump = false;
    if (this._touchEl === el) return;
    this._touchEl = el;
    const ids = new Map();
    const update = () => {
      let l = false, r = false;
      for (const v of ids.values()) { if (v.side < 0) l = true; else r = true; }
      this.touch.left = l; this.touch.right = r;
    };
    el.addEventListener('touchstart', e => {
      this.touch.active = true; this.lastDevice = 'touch';
      for (const t of e.changedTouches) {
        ids.set(t.identifier, { side: t.clientX < innerWidth / 2 ? -1 : 1, y: t.clientY });
      }
      update();
    }, { passive: true });
    el.addEventListener('touchmove', e => {
      for (const t of e.changedTouches) {
        const v = ids.get(t.identifier);
        if (v && v.y - t.clientY > 60) { this.touch.jumpPulse = performance.now(); v.y = t.clientY; }
      }
    }, { passive: true });
    const end = e => { for (const t of e.changedTouches) ids.delete(t.identifier); update(); };
    el.addEventListener('touchend', end); el.addEventListener('touchcancel', end);
  }
  async enableTilt() {
    try {
      if (typeof DeviceOrientationEvent !== 'undefined' && DeviceOrientationEvent.requestPermission) {
        const r = await DeviceOrientationEvent.requestPermission();
        if (r !== 'granted') return false;
      }
      // listen only once tilt is wanted: frames without motion access log a policy error otherwise
      if (!this.tiltBound) {
        this.tiltBound = true;
        window.addEventListener('deviceorientation', e => {
          if (e.gamma == null) return;
          this.tilt.gamma = e.gamma;
          if (this.tilt.calib) { this.tilt.zero = e.gamma; this.tilt.calib = false; }
        });
      }
      this.tilt.enabled = true; this.tilt.calib = true;
      return true;
    } catch (e) { return false; }
  }
  disableTilt() { this.tilt.enabled = false; }
  // the way the device is held when a run starts counts as straight ahead
  recenterTilt() { if (this.tilt.enabled) this.tilt.calib = true; }
}

export class InputSource {
  constructor(input, device) { this.input = input; this.device = device; this.smooth = 0; this.out = { steer: 0, jump: false }; this.lastT = performance.now(); }
  read() {
    const I = this.input, d = this.device, o = this.out;
    let steer = 0, jump = false, analog = false;
    if (d.type === 'kb' || d.type === 'any') {
      const sc = SCHEMES[d.scheme || 'solo'];
      if (I.key(sc.left)) steer -= 1;
      if (I.key(sc.right)) steer += 1;
      if (I.key(sc.jump)) jump = true;
    }
    if (d.type === 'pad' || d.type === 'any') {
      const idxs = d.type === 'pad' ? [d.index] : [0, 1, 2, 3];
      for (const i of idxs) { const p = I.padState(i); if (p) { if (p.steer) { steer = p.steer; analog = true; } jump = jump || p.jump; } }
    }
    if (d.type === 'touch' || d.type === 'any') {
      if (I.touch.left) steer -= 1;
      if (I.touch.right) steer += 1;
      if (I.touch.jump || (I.touch.jumpPulse && performance.now() - I.touch.jumpPulse < 120)) jump = true;
      if (I.tilt.enabled) { const g = (I.tilt.gamma - I.tilt.zero) / 22; if (Math.abs(g) > 0.08) { steer = Math.max(-1, Math.min(1, g)); analog = true; } }
    }
    steer = Math.max(-1, Math.min(1, steer));
    // digital input gets a very short ramp for smoother lines (still crisp)
    const now = performance.now(), dt = Math.min(0.05, (now - this.lastT) / 1000); this.lastT = now;
    if (analog) this.smooth = steer;
    else { const k = steer === 0 ? 30 : 22; this.smooth += (steer - this.smooth) * Math.min(1, dt * k); if (Math.abs(this.smooth) < 0.02 && steer === 0) this.smooth = 0; }
    o.steer = this.smooth; o.jump = jump;
    return o;
  }
}
