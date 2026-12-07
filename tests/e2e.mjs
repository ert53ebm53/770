// Browser smoke test: boots the real build, walks menus, starts runs, screenshots, reports errors.
import { createRequire } from 'module';
import path from 'path';
import fs from 'fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2] || '/tmp/orbfall-e2e';
const only = process.argv[3] || 'all';
fs.mkdirSync(out, { recursive: true });
const url = 'file://' + path.resolve('index.html');
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const errors = [];
async function page(q = '', vp = { width: 1280, height: 720 }) {
  const p = await browser.newPage({ viewport: vp, deviceScaleFactor: 1 });
  p.on('console', m => { if (m.type() === 'error') errors.push(`[${q}] ` + m.text()); });
  p.on('pageerror', e => errors.push(`[${q}] PAGEERROR ` + e.message + '\n' + (e.stack || '').split('\n').slice(0, 4).join('\n')));
  await p.goto(url + q);
  return p;
}
const shot = (p, n) => p.screenshot({ path: `${out}/${n}.png` });
if (only === 'all' || only === 'menu') {
  const p = await page('');
  await p.waitForTimeout(2500); await shot(p, '01-title');
  await p.keyboard.press('Enter'); await p.waitForTimeout(1200); await shot(p, '02-menu');
  await p.keyboard.press('Enter'); await p.waitForTimeout(1000); await shot(p, '03-modes');
  await p.keyboard.press('Escape'); await p.waitForTimeout(600);
  const go = async (n, name) => { for (let i = 0; i < n; i++) await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await p.waitForTimeout(900); await shot(p, name); await p.keyboard.press('Escape'); await p.waitForTimeout(700); };
  await go(1, '04-versus'); await go(2, '05-garage'); await go(3, '06-settings'); await go(4, '07-help');
  // versus -> vs ai setup and join screens
  await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await p.waitForTimeout(800);
  await p.keyboard.press('Enter'); await p.waitForTimeout(800); await shot(p, '08-vsai'); await p.keyboard.press('Escape'); await p.waitForTimeout(700);
  await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter'); await p.waitForTimeout(800);
  await p.keyboard.press('KeyW'); await p.keyboard.press('ArrowUp'); await p.waitForTimeout(300); await shot(p, '09-join'); await p.keyboard.press('Escape'); await p.waitForTimeout(700);
  await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter'); await p.waitForTimeout(800); await shot(p, '09b-online');
  await p.close();
}
if (only === 'all' || only === 'run') {
  const p = await page('?autostart=rush');
  await p.waitForTimeout(1800); await shot(p, '10-countdown');
  await p.waitForTimeout(3500); await shot(p, '11-run');
  // steer a little
  await p.keyboard.down('ArrowLeft'); await p.waitForTimeout(400); await p.keyboard.up('ArrowLeft');
  await p.waitForTimeout(6000); await shot(p, '12-run-later');
  const st = await p.evaluate(() => { const s = window.ORBFALL.session; return s ? { t: s.t, over: s.over, hud: s.hud(0) && { score: s.hud(0).score, dist: s.hud(0).dist, speed: s.hud(0).speed } } : null; });
  console.log('run state', JSON.stringify(st));
  await p.keyboard.press('Escape'); await p.waitForTimeout(700); await shot(p, '13-pause');
  await p.close();
}
if (only === 'all' || only === 'race') {
  const p = await page('?autostart=race');
  await p.waitForTimeout(9000); await shot(p, '20-race');
  await p.close();
  const q = await page('?autostart=split&fill=2');
  await q.waitForTimeout(8000); await shot(q, '21-split');
  await q.close();
}
if (only === 'all' || only === 'over') {
  const p = await page('?autostart=endless');
  // don't steer: should crash or fall eventually
  for (let i = 0; i < 40; i++) { await p.waitForTimeout(1000); const o = await p.evaluate(() => !window.ORBFALL.session || window.ORBFALL.session.over); if (o) break; }
  await p.waitForTimeout(1500); await shot(p, '30-results');
  await p.close();
}
console.log('ERRORS:\n' + errors.slice(0, 30).join('\n'));
await browser.close();
