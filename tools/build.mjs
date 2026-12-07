// ORBFALL build: bundles src/ into dist/orbfall.js (classic IIFE script, works on file://),
// dist/orbfall.css (fonts inlined) and dist/orbfall-standalone.html (single self-contained file).
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, 'dist');
const watch = process.argv.includes('--watch');
fs.mkdirSync(dist, { recursive: true });

function buildCSS() {
  let css = fs.readFileSync(path.join(root, 'src/ui/style.css'), 'utf8');
  // url("font:<package>/<file>") -> base64 data URI from node_modules/@fontsource
  css = css.replace(/url\(["']?font:([\w-]+)\/([\w.-]+)["']?\)/g, (_, pkg, file) => {
    const p = path.join(root, 'node_modules/@fontsource', pkg, 'files', file);
    const b64 = fs.readFileSync(p).toString('base64');
    return `url(data:font/woff2;base64,${b64})`;
  });
  fs.writeFileSync(path.join(dist, 'orbfall.css'), css);
  return css;
}

function buildHTML(css, js) {
  const tpl = fs.readFileSync(path.join(root, 'src/page.html'), 'utf8');
  const safeJs = js.replace(/<\/script/gi, '<\\/script');
  const html = tpl
    .replace('<!--STYLE-->', () => `<style>${css}</style>`)
    .replace('<!--SCRIPT-->', () => `<script>${safeJs}</script>`);
  fs.writeFileSync(path.join(dist, 'orbfall-standalone.html'), html);
}

const options = {
  entryPoints: [path.join(root, 'src/main.js')],
  bundle: true,
  format: 'iife',
  target: ['es2020'],
  minify: !watch,
  sourcemap: watch ? 'inline' : false,
  legalComments: 'eof',
  outfile: path.join(dist, 'orbfall.js'),
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'info',
};

async function finish() {
  const css = buildCSS();
  const js = fs.readFileSync(path.join(dist, 'orbfall.js'), 'utf8');
  buildHTML(css, js);
  const kb = f => (fs.statSync(path.join(dist, f)).size / 1024).toFixed(0) + ' KB';
  console.log(`[orbfall] orbfall.js ${kb('orbfall.js')} | orbfall.css ${kb('orbfall.css')} | standalone ${kb('orbfall-standalone.html')}`);
}

if (watch) {
  const ctx = await esbuild.context({
    ...options,
    plugins: [{ name: 'post', setup(b) { b.onEnd(r => { if (!r.errors.length) finish(); }); } }],
  });
  await ctx.watch();
  fs.watch(path.join(root, 'src/ui/style.css'), () => { try { finish(); } catch (e) { console.error(e); } });
  console.log('[orbfall] watching...');
} else {
  await esbuild.build(options);
  await finish();
}
