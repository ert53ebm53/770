// Chase camera in track space: sits behind the ball along the path, banks with the track,
// widens FOV with speed and shakes on impacts. Also a cinematic orbit cam for menus/spectating.
import * as THREE from 'three';
import { newFrame } from '../track/path.js';
import { damp, clamp, lerp } from '../core/mathx.js';

const _f = newFrame(), _f2 = newFrame();
const _p = new THREE.Vector3(), _l = new THREE.Vector3(), _u = new THREE.Vector3(), _b = new THREE.Vector3();

export const CAM_PRESETS = {
  chase: { back: 6.4, up: 2.55, look: 9, fov: 70 },
  close: { back: 4.6, up: 1.75, look: 7, fov: 76 },
  far: { back: 9.0, up: 3.8, look: 12, fov: 66 },
};

export class ChaseCam {
  constructor() {
    this.cam = new THREE.PerspectiveCamera(70, 16 / 9, 0.1, 3000);
    this.preset = CAM_PRESETS.chase;
    this.pos = new THREE.Vector3(); this.look = new THREE.Vector3(); this.up = new THREE.Vector3(0, 1, 0);
    this.vel = new THREE.Vector3();
    this.h = 0; this.x = 0; this.fov = 70; this.shake = 0; this.kick = 0; this.roll = 0;
    this.init = false; this.mode = 'follow';
    this.fallLook = new THREE.Vector3();
    this.cine = false; this.cineT = 0;
  }
  setPreset(name) { this.preset = CAM_PRESETS[name] || CAM_PRESETS.chase; }
  addShake(a) { this.shake = Math.min(1.6, this.shake + a * (this.shakeScale ?? 1)); }
  addKick(a) { this.kick = Math.min(14, this.kick + a); }
  snap() { this.init = false; }

  update(dt, body, track, steer = 0, slowmo = 0) {
    const P = this.preset;
    const prev = _b.copy(this.cam.position);
    const v = Math.max(0, body.vs);
    if (body.state === 'fall' || body.state === 'dead') {
      // hold position, watch the ball drop
      const wp = body.wp;
      _l.set(wp.x, wp.y, wp.z);
      if (!this.init) { this.look.copy(_l); this.init = true; }
      this.look.x = damp(this.look.x, _l.x, 6, dt); this.look.y = damp(this.look.y, _l.y, 6, dt); this.look.z = damp(this.look.z, _l.z, 6, dt);
      this.pos.y += dt * 1.5;
    } else {
      const s = body.s;
      const back = P.back + v * 0.028, upH = P.up + v * 0.011;
      const g = track.groundAt(s, body.x);
      const gh = g ? g.h : this.h;
      // camera height follows ground strongly, jumps softly
      const targetH = Math.max(gh, body.h * 0.55 + gh * 0.45);
      if (!this.init) { this.h = targetH; this.x = body.x; }
      this.h = damp(this.h, targetH, body.grounded ? 9 : 3.2, dt);
      this.x = damp(this.x, body.x * 0.82, 7, dt);
      const sc = Math.max(0, s - back);
      track.frame(sc, _f);
      // use height relative to the track at the camera's s
      track.point(sc, this.x, this.h + upH, _p);
      track.point(s + P.look + v * 0.06, body.x * 0.55, body.h * 0.6 + 0.4, _l);
      if (!this.init) { this.pos.copy(_p); this.look.copy(_l); this.init = true; }
      const k = 18;
      this.pos.x = damp(this.pos.x, _p.x, k, dt); this.pos.y = damp(this.pos.y, _p.y, k * 0.7, dt); this.pos.z = damp(this.pos.z, _p.z, k, dt);
      this.look.x = damp(this.look.x, _l.x, 14, dt); this.look.y = damp(this.look.y, _l.y, 10, dt); this.look.z = damp(this.look.z, _l.z, 14, dt);
      // up: blend world up with banked track up, plus a little lean into steering
      track.frame(s, _f2);
      _u.set(_f2.ux, _f2.uy, _f2.uz).lerp(new THREE.Vector3(0, 1, 0), 0.45).normalize();
      this.up.lerp(_u, Math.min(1, dt * 6));
      this.roll = damp(this.roll, -steer * 0.035, 5, dt);
    }
    // fov from speed
    const fovT = P.fov + clamp((v - 20) * 0.32, 0, 28) + this.kick - slowmo * 6;
    this.fov = damp(this.fov, fovT, 4, dt);
    this.kick = damp(this.kick, 0, 3, dt);
    this.cam.fov = this.fov;
    this.cam.position.copy(this.pos);
    if (this.shake > 0.001) {
      const a = this.shake * this.shake * 0.35;
      this.cam.position.x += (Math.random() - 0.5) * a; this.cam.position.y += (Math.random() - 0.5) * a; this.cam.position.z += (Math.random() - 0.5) * a;
      this.shake = damp(this.shake, 0, 5, dt);
    }
    this.cam.up.copy(this.up);
    this.cam.lookAt(this.look);
    if (this.roll) this.cam.rotateZ(this.roll);
    this.cam.updateProjectionMatrix();
    if (dt > 0) this.vel.subVectors(this.cam.position, prev).divideScalar(dt);
    if (this.vel.lengthSq() > 1e5) this.vel.set(0, 0, 0);
  }
}

// Wide, slow cinematic camera for the attract mode / leader spectator.
export class CineCam {
  constructor() {
    this.cam = new THREE.PerspectiveCamera(58, 16 / 9, 0.1, 3000);
    this.t = 0; this.shot = 0; this.shotT = 0;
    this.vel = new THREE.Vector3();
    this.pos = new THREE.Vector3();
  }
  update(dt, body, track) {
    this.t += dt; this.shotT += dt;
    if (this.shotT > 7) { this.shotT = 0; this.shot = (this.shot + 1) % 4; }
    const s = body.s, v = Math.max(10, body.vs);
    const prev = _b.copy(this.cam.position);
    let side, back, up, look;
    switch (this.shot) {
      case 0: side = 7 * Math.sin(this.t * 0.3); back = 10; up = 4.5; look = 14; break;
      case 1: side = -13; back = -2; up = 3.2; look = 4; break;
      case 2: side = 3; back = 4; up = 13; look = 22; break;
      default: side = 0; back = -16 - this.shotT * 0.4; up = 2.2; look = -2; break;
    }
    track.point(Math.max(0, s - back), body.x + side, body.h + up, _p);
    track.point(s + look, body.x * 0.5, body.h + 0.5, _l);
    if (this.shotT < dt * 1.5 || this.pos.lengthSq() === 0) this.pos.copy(_p);
    this.pos.lerp(_p, Math.min(1, dt * 3));
    this.cam.position.copy(this.pos);
    this.cam.up.set(0, 1, 0);
    this.cam.lookAt(_l);
    this.cam.fov = 58 + Math.min(14, v * 0.12);
    this.cam.updateProjectionMatrix();
    if (dt > 0) this.vel.subVectors(this.cam.position, prev).divideScalar(dt);
    if (this.vel.lengthSq() > 1e5) this.vel.set(0, 0, 0);
  }
}
