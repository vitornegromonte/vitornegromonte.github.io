// Draws the 1200x630 share images (public/og/*.png) with the site's own fonts and dither.
// It opens a headless Chrome, so it is run by hand when a title changes, not at build time:
//   bun scripts/og-images.mjs            (set CHROME=/path/to/chrome if it is not found)
// Needs network access once, for Google Fonts.
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';

const CHROME = process.env.CHROME ?? join(homedir(), '.cache/ms-playwright/chromium-1255/chrome-linux64/chrome');
const PORT = 9333;

const CARDS = [
  { name: 'default', title: 'Vitor Negromonte', text: 'Data Scientist & Machine Learning Researcher.' },
  { name: 'about', title: 'About', text: 'Machine learning engineer, Information Systems student, and president of Ligia UFPE.' },
  { name: 'projects', title: 'Projects', text: 'Research systems and tools, newest first.' },
  { name: 'publications', title: 'Publications', text: 'Research papers and publications.' },
  { name: 'notes', title: 'Field Notes', text: 'Study notes on deep learning, in English and Portuguese.' },
];

// The dither dots come from the same generated stylesheet the site uses.
const ramps = readFileSync('src/styles/dither-ramps.css', 'utf8');
const html = ({ title, text }) => `<!doctype html><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Lora:wght@400&family=JetBrains+Mono:wght@400&display=swap');
${ramps}
html, body { margin: 0; width: 1200px; height: 630px; background: #faf6ef; overflow: hidden; }
.card { position: relative; width: 1200px; height: 630px; box-sizing: border-box; padding: 72px 84px; }
.site { font: 400 24px 'JetBrains Mono', monospace; color: #6d6a62; }
h1 { font: 400 124px/1.02 'DM Serif Display', serif; color: #141413; margin: 64px 0 0; }
p { font: 400 38px/1.4 'Lora', serif; color: #3d3d3a; margin: 26px 0 0; max-width: 860px; }
.band { position: absolute; left: 0; right: 0; bottom: 0; height: 88px; background-image: var(--dither-ramp-fill); background-size: 100% 100%; }
</style><div class="card"><div class="site">vitornegromonte.github.io</div><h1>${title}</h1><p>${text}</p><div class="band"></div></div>`;

const profile = mkdtempSync(join(tmpdir(), 'og-chrome-'));
const chrome = spawn(CHROME, ['--headless=new', '--no-sandbox', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

try {
  for (let i = 0; i < 40; i += 1) {
    if (await fetch(`http://localhost:${PORT}/json/version`).then((r) => r.ok).catch(() => false)) break;
    await sleep(500);
  }
  const tab = await (await fetch(`http://localhost:${PORT}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((resolve) => (ws.onopen = resolve));
  let id = 0;
  const pending = new Map();
  ws.onmessage = (m) => {
    const msg = JSON.parse(m.data);
    if (msg.id && pending.has(msg.id)) pending.get(msg.id)(msg);
  };
  const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });

  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
  mkdirSync('public/og', { recursive: true });
  for (const card of CARDS) {
    await send('Page.navigate', { url: `data:text/html;charset=utf-8,${encodeURIComponent(html(card))}` });
    await sleep(1500);
    await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => true)', awaitPromise: true });
    await sleep(500);
    const shot = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 } });
    const png = await sharp(Buffer.from(shot.result.data, 'base64')).png({ palette: true, quality: 90 }).toBuffer();
    writeFileSync(`public/og/${card.name}.png`, png);
    console.log(`public/og/${card.name}.png`, png.length, 'bytes');
  }
  ws.close();
} finally {
  chrome.kill('SIGKILL');
  rmSync(profile, { recursive: true, force: true });
}
