// Capture still frames for review:  node still.mjs <page or reel id> <outdir> t1 t2 ...
import puppeteer from 'puppeteer-core';
import path from 'path';
import fs from 'fs';
const CHROME = 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe';
const [, , target, outdir, ...times] = process.argv;
fs.mkdirSync(outdir, { recursive: true });
const src = path.resolve('src').replace(/\\/g, '/');
const url = target.endsWith('.html') ? `file:///${src}/${target}` : `file:///${src}/index.html?reel=${target}`;
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--allow-file-access-from-files', '--force-color-profile=srgb', '--hide-scrollbars'] });
const page = await browser.newPage();
page.on('console', m => console.log('[page]', m.text()));
page.on('pageerror', e => console.log('[pageerror]', e.message));
await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 90000 });
await page.waitForFunction('window.__ready===true', { timeout: 90000 });
const ts = times.length ? times : ['0'];
for (const t of ts) {
  await page.evaluate(tt => window.seek && window.seek(tt), +t);
  const f = path.join(outdir, `${target.replace('.html', '')}_${String(t).replace('.', '_')}.jpg`);
  await page.screenshot({ path: f, type: 'jpeg', quality: 85 });
  console.log(f);
}
await browser.close();
