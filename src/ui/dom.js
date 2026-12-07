// Tiny DOM helpers.
export function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  if (attrs) for (const k in attrs) {
    const v = attrs[k];
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k.startsWith('--')) el.style.setProperty(k, v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat(Infinity)) if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(String(c)));
  return el;
}
export const fmt = n => Math.floor(n).toLocaleString('en-US');
export const ord = n => n + (n % 10 === 1 && n % 100 !== 11 ? 'ST' : n % 10 === 2 && n % 100 !== 12 ? 'ND' : n % 10 === 3 && n % 100 !== 13 ? 'RD' : 'TH');
export const ftime = s => { s = Math.max(0, s); const m = Math.floor(s / 60), r = s - m * 60; return `${m}:${r < 10 ? '0' : ''}${r.toFixed(2)}`; };
// set text only when changed
export function txt(el, v) { v = String(v); if (el._t !== v) { el._t = v; el.textContent = v; } }

// inline icons (stroke style)
const P = {
  endless: '<path d="M4 12c0-3 2-5 4.5-5S13 12 15.5 12 20 9 20 12s-2 5-4.5 5S11 12 8.5 12 4 15 4 12z"/>',
  rush: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  hardcore: '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="M9 10l6 6M15 10l-6 6"/>',
  time: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
  zen: '<path d="M12 21c5-3 8-7 8-11a8 8 0 0 0-16 0c0 4 3 8 8 11z"/><circle cx="12" cy="10" r="2"/>',
  daily: '<rect x="3" y="5" width="18" height="16"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  race: '<path d="M5 21V4h11l-2 4 2 4H5"/>',
  play: '<path d="M7 4l13 8-13 8z"/>',
  versus: '<path d="M4 5l6 14M10 5 4 19M14 5h6l-6 14h6"/>',
  garage: '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c3 3 3 13 0 16"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01"/>',
  online: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  split: '<rect x="3" y="4" width="18" height="16"/><path d="M12 4v16M3 12h18"/>',
  bot: '<rect x="5" y="8" width="14" height="11"/><path d="M12 4v4M9 13h.01M15 13h.01"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  exit: '<path d="M10 4H4v16h6M14 8l4 4-4 4M18 12H9"/>',
  retry: '<path d="M4 4v6h6"/><path d="M5 15a8 8 0 1 0 2-8L4 10"/>',
};
export function icon(name) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'ic'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor');
  s.setAttribute('stroke-width', '1.8'); s.setAttribute('stroke-linejoin', 'round'); s.setAttribute('stroke-linecap', 'round');
  s.innerHTML = P[name] || '';
  return s;
}
