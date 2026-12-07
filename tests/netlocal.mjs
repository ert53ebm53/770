// Two-tab online test over BroadcastChannel (?net=local): host creates a room, guest joins,
// both race; checks that each side sees the other moving. Needs the build in dist/.
import { createRequire } from 'module';
import http from 'http';
import fs from 'fs';
import path from 'path';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2] || '/tmp/orbfall-net';
fs.mkdirSync(out, { recursive: true });
const root = path.resolve('dist');
const server = http.createServer((req, res) => {
  const f = path.join(root, decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || 'orbfall-standalone.html');
  if (!f.startsWith(root) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': f.endsWith('.html') ? 'text/html' : f.endsWith('.js') ? 'text/javascript' : 'text/css' });
  fs.createReadStream(f).pipe(res);
}).listen(0);
const port = server.address().port;
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await browser.newContext({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 1 });
const errors = [];
const open = async tag => {
  const p = await ctx.newPage();
  p.on('console', m => { if (m.type() === 'error') errors.push(`${tag}: ${m.text()}`); });
  p.on('pageerror', e => errors.push(`${tag} PAGEERROR ${e.message}`));
  await p.goto(`http://localhost:${port}/orbfall-standalone.html?net=local`);
  await p.waitForTimeout(2500);
  await p.keyboard.press('Enter'); await p.waitForTimeout(800);
  return p;
};
const A = await open('host'), B = await open('guest');
await A.evaluate(() => window.ORBFALL.createRoom('HOSTY'));
await A.waitForTimeout(800);
const code = await A.evaluate(() => window.ORBFALL.room.code);
console.log('room code', code);
await B.evaluate(c => window.ORBFALL.joinRoom('GUESTY', c), code);
await B.waitForTimeout(1500);
await A.screenshot({ path: `${out}/n1-host-lobby.png` });
await B.screenshot({ path: `${out}/n2-guest-lobby.png` });
console.log('host lobby', JSON.stringify(await A.evaluate(() => window.ORBFALL.room.lobbyState().players.map(p => [p.name, p.ready, p.host]))));
await B.evaluate(() => window.ORBFALL.room.setReady(true));
await A.waitForTimeout(800);
console.log('canStart', await A.evaluate(() => window.ORBFALL.room.canStart()));
await A.evaluate(() => window.ORBFALL.hostStart());
await A.waitForTimeout(9000);
const st = async p => p.evaluate(() => { const s = window.ORBFALL.session; return s && s.racers.map(r => [r.name, r.local ? 'L' : r.remote ? 'R' : 'B', Math.round(r.body.s), r.dead ? 'dead' : '']); });
console.log('host sees', JSON.stringify(await st(A)));
console.log('guest sees', JSON.stringify(await st(B)));
await A.screenshot({ path: `${out}/n3-host-race.png` });
await B.screenshot({ path: `${out}/n4-guest-race.png` });
await A.waitForTimeout(3000);
console.log('host sees later', JSON.stringify(await st(A)));
console.log('guest sees later', JSON.stringify(await st(B)));
console.log('ERRORS:\n' + errors.slice(0, 30).join('\n'));
await browser.close();
server.close();
