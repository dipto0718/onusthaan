// Takes the fixed pictures (packages, gallery, option thumbnails) inside the 3D hall and saves them to public/pics.
// Run again after changing packages, colours or the hall:  npm run dev  (one window),  npm run pics  (another).
// Only some of them:  npm run pics -- pack scene-3
import fs from 'node:fs';
import puppeteer from '../../reels/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js';

const only = process.argv.slice(2), out = new URL('../public/pics/', import.meta.url), t0 = Date.now();
fs.mkdirSync(out, { recursive: true });
const b = await puppeteer.launch({ executablePath: 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
try {
  const g = await b.newPage(); await g.setViewport({ width: 700, height: 460 });
  await g.goto('http://localhost:5180/', { waitUntil: 'domcontentloaded' }); await g.waitForFunction('window.__site', { timeout: 40000 });
  const all = await g.evaluate(() => { __site.hall.visible = false; return Object.keys(__site.shots); });
  for (const id of all.filter(i => !only.length || only.some(o => i.startsWith(o)))) {
    const u = await g.evaluate(i => { const [c, v, w, h] = __site.shots[i]; return __site.hall.snap({ mode: 'asor', time: 'godhuli', ...c }, v, w, h).toDataURL('image/webp', .84); }, id);
    fs.writeFileSync(new URL(id + '.webp', out), Buffer.from(u.split(',')[1], 'base64')); console.log(((Date.now() - t0) / 1000).toFixed(1) + 's', id);
  }
} finally { await Promise.race([b.close(), new Promise(r => setTimeout(r, 3000))]); process.exit(); }
