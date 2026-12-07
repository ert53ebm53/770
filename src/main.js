// ORBFALL entry point.
import { App } from './app.js';

function webgl() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
}
function boot() {
  if (!webgl()) {
    const d = document.createElement('div');
    d.className = 'nogl';
    d.innerHTML = '<div><div style="font-family:Orbitron;font-weight:900;font-size:28px;letter-spacing:.2em;margin-bottom:12px">ORBFALL</div>This game needs WebGL. Enable hardware acceleration or try another browser.</div>';
    document.body.append(d);
    return;
  }
  try { window.ORBFALL = new App(); }
  catch (e) {
    console.error(e);
    const d = document.createElement('div');
    d.className = 'nogl';
    d.textContent = 'ORBFALL failed to start: ' + (e && e.message ? e.message : e);
    document.body.append(d);
  }
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
