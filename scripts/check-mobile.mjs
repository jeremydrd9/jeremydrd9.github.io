// Contrôle mobile avant mise en ligne : ouvre chaque page de dist/ à 375 px dans Chrome et bloque si elle casse.
// Vérifie : pas de débordement en largeur, un seul titre principal, pas d'image cassée, bouton de menu visible à l'écran.
// Aucune dépendance : Chrome du poste ou du serveur (CHROME=chemin pour en choisir un autre).
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

const DIST = path.resolve('dist');
const chrome = [process.env.CHROME, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find((p) => p && fs.existsSync(p));
if (!chrome) {
  console.error('Contrôle mobile : Chrome introuvable.');
  process.exit(process.env.CI ? 1 : 0);
}
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []);
const pages = walk(DIST).map((f) => '/' + path.relative(DIST, f).split(path.sep).join('/').replace(/index\.html$/, '')).filter((p) => !/^\/(get\/|google)/.test(p));

const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json' };
const server = http.createServer((q, r) => {
  let f = path.join(DIST, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (!f.startsWith(DIST)) { r.writeHead(403).end(); return; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { r.writeHead(404).end(); return; }
  r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] ?? 'application/octet-stream' });
  fs.createReadStream(f).pipe(r);
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${server.address().port}`;

// Chrome met parfois trop longtemps à démarrer sur le serveur : trois essais, chacun avec un profil neuf.
let proc, profile, ws;
function launch() {
  profile = fs.mkdtempSync(path.join(os.tmpdir(), 'check-mobile-'));
  proc = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--lang=en-US', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  return new Promise((ok) => {
    let buf = '';
    const t = setTimeout(() => ok(null), 20000);
    proc.stderr.on('data', (d) => { buf += d; const m = buf.match(/ws:\/\/\S+/); if (m) { clearTimeout(t); ok(m[0]); } });
    proc.on('error', () => { clearTimeout(t); ok(null); });
    proc.on('exit', () => { clearTimeout(t); ok(null); });
  });
}
const end = (code) => { proc.kill(); server.close(); setTimeout(() => { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 3 }); process.exit(code); }, 300); };
for (let n = 1; n <= 3 && !ws; n++) {
  ws = await launch();
  if (!ws) { console.error(`Contrôle mobile : Chrome ne démarre pas (essai ${n} sur 3).`); proc.kill('SIGKILL'); }
}
if (!ws) process.exit(1);
const sock = new WebSocket(ws);
await new Promise((ok) => sock.addEventListener('open', ok));
let id = 0; const wait = new Map(), loaded = new Map();
sock.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.id) { wait.get(m.id)?.(m.result ?? { error: m.error }); wait.delete(m.id); }
  else if (m.method === 'Page.loadEventFired') loaded.get(m.sessionId)?.();
});
const send = (method, params = {}, sessionId) => new Promise((ok) => { const n = ++id; wait.set(n, ok); sock.send(JSON.stringify({ id: n, method, params, sessionId })); });

const PROBE = `(() => { const w = document.documentElement.clientWidth, burger = document.getElementById('navBtn')?.getBoundingClientRect();
  const wide = [...document.querySelectorAll('main *')].filter((e) => e.getBoundingClientRect().right > w + 2).slice(0, 1).map((e) => e.tagName.toLowerCase() + '.' + (e.getAttribute('class') ?? ''));
  return JSON.stringify({ sw: document.documentElement.scrollWidth, w, h1: document.querySelectorAll('h1').length, wide: wide[0],
    burger: !burger || (burger.right <= w + 1 && burger.width > 0), img: [...document.images].filter((i) => i.complete && !i.naturalWidth && i.getAttribute('src')).map((i) => i.getAttribute('src')).slice(0, 3) }); })()`;
const errors = [], queue = [...pages];
async function worker() {
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId: s } = await send('Target.attachToTarget', { targetId, flatten: true });
  await send('Page.enable', {}, s);
  await send('Network.enable', {}, s);
  await send('Network.setBlockedURLs', { urls: ['*posthog*'] }, s);
  await send('Emulation.setDeviceMetricsOverride', { width: 375, height: 812, deviceScaleFactor: 2, mobile: true }, s);
  while (queue.length) {
    const p = queue.shift();
    const done = new Promise((ok) => { loaded.set(s, ok); setTimeout(ok, 10000); });
    await send('Page.navigate', { url: base + p }, s);
    await done;
    const r = await send('Runtime.evaluate', { expression: PROBE }, s);
    if (!r.result?.value) { errors.push(`${p} : page illisible`); continue; }
    const v = JSON.parse(r.result.value);
    if (v.w < 375 || v.sw > v.w + 1 || (v.w > 376)) errors.push(`${p} : déborde, ${Math.max(v.sw, v.w)} px au lieu de 375${v.wide ? ` (${v.wide})` : ''}`);
    if (v.h1 !== 1) errors.push(`${p} : ${v.h1} titre(s) h1`);
    if (!v.burger) errors.push(`${p} : menu hors de l'écran`);
    if (v.img.length) errors.push(`${p} : image cassée ${v.img.join(', ')}`);
  }
}
await Promise.all(Array.from({ length: 6 }, worker));
if (errors.length) { console.error(`Contrôle mobile : ${errors.length} problème(s)\n` + errors.slice(0, 40).map((e) => '  ✗ ' + e).join('\n')); end(1); }
else { console.log(`Contrôle mobile : ${pages.length} pages à 375 px, rien à signaler.`); end(0); }
