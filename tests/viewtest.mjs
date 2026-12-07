// Builds the dev harness and screenshots it at several track positions.
import * as esbuild from 'esbuild';
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'fs';
import path from 'path';
const out = process.argv[2] || '/tmp/orbfall-shots';
fs.mkdirSync(out, { recursive: true });
await esbuild.build({ entryPoints: ['src/dev/viewtest.js'], bundle: true, format: 'iife', outfile: 'dist/viewtest.js', target: 'es2020', logLevel: 'error' });
fs.writeFileSync('dist/viewtest.html', '<!doctype html><html><body><script src="viewtest.js"></script></body></html>');
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.text()); });
page.on('pageerror', e => errors.push('PAGEERROR ' + e.message));
const shots = (process.argv[3] || '35,1030,2030,3030,4040,5030').split(',');
const extra = process.argv[4] || '';
for (const s of shots) {
  await page.goto('file://' + path.resolve('dist/viewtest.html') + `?s=${s}&q=${process.env.Q || "medium"}${extra}`);
  await page.waitForTimeout(+(process.env.WAIT || 2500));
  const st = await page.evaluate(() => window.__stats);
  await page.screenshot({ path: `${out}/s${s}.png` });
  console.log('shot', s, JSON.stringify(st));
}
console.log(errors.slice(0, 20).join('\n'));
await browser.close();
