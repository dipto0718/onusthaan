// Renders reels to Instagram-ready MP4 (1080x1920, 30fps, H.264 + AAC).
// Usage: node render.mjs [t2000 t5000 t10000 t20000 compare]
import puppeteer from 'puppeteer-core';
import { spawn, spawnSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const CHROME = 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe';
const FPS = 30, PARALLEL = 3;
const FF = process.env.FFMPEG || 'ffmpeg', PY = process.env.PYTHON || 'python';
const NAMES = { t2000: '01_budget_2000', t5000: '02_budget_5000', t10000: '03_budget_10000', t20000: '04_budget_20000', compare: '05_compare_2000_vs_20000' };
const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(NAMES);
const OUT = path.resolve('out'), WORK = path.join(OUT, '_work');
fs.mkdirSync(WORK, { recursive: true });
const src = path.resolve('src').replace(/\\/g, '/');

async function renderOne(id) {
  const t0 = Date.now();
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--allow-file-access-from-files', '--force-color-profile=srgb', '--hide-scrollbars', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  const page = await browser.newPage();
  page.on('pageerror', e => console.log(`[${id}] pageerror`, e.message));
  await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
  await page.goto(`file:///${src}/index.html?reel=${id}`, { waitUntil: 'networkidle0', timeout: 120000 });
  await page.waitForFunction('window.__ready===true', { timeout: 120000 });
  const meta = await page.evaluate(() => ({ duration: window.DURATION, cues: window.CUES, music: window.MUSIC }));
  const cuePath = path.join(WORK, `${id}.cues.json`);
  fs.writeFileSync(cuePath, JSON.stringify(meta, null, 1));
  const N = Math.round(meta.duration * FPS);
  const vid = path.join(WORK, `${id}.video.mp4`);
  const ff = spawn(FF, ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', String(FPS), vid]);
  ff.stderr.on('data', d => process.stderr.write(`[${id} ffmpeg] ${d}`));
  for (let f = 0; f < N; f++) {
    await page.evaluate(t => window.seek(t), f / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 95, optimizeForSpeed: true });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (f % 150 === 0) console.log(`[${id}] frame ${f}/${N}`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close();
  const wav = path.join(WORK, `${id}.wav`);
  const py = spawnSync(PY, ['audio.py', cuePath, wav], { encoding: 'utf8' });
  if (py.status !== 0) throw new Error(`[${id}] audio failed: ${py.stderr}`);
  const final = path.join(OUT, `${NAMES[id]}.mp4`);
  spawnSync(FF, ['-y', '-loglevel', 'error', '-i', vid, '-i', wav, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', final], { stdio: 'inherit' });
  spawnSync(FF, ['-y', '-loglevel', 'error', '-i', vid, '-c:v', 'copy', '-an', '-movflags', '+faststart', path.join(OUT, `${NAMES[id]}_no-music.mp4`)], { stdio: 'inherit' });
  // cover / thumbnail frame for the Reel grid
  spawnSync(FF, ['-y', '-loglevel', 'error', '-ss', '2.2', '-i', vid, '-frames:v', '1', '-q:v', '2', path.join(OUT, `${NAMES[id]}_cover.jpg`)]);
  console.log(`[${id}] DONE ${final} (${meta.duration.toFixed(1)}s, ${N} frames, ${((Date.now() - t0) / 1000).toFixed(0)}s)`);
}

const queue = [...ids];
await Promise.all(Array.from({ length: Math.min(PARALLEL, queue.length) }, async () => {
  while (queue.length) { const id = queue.shift(); try { await renderOne(id); } catch (e) { console.error(`[${id}] FAILED`, e); } }
}));
console.log('ALL DONE');
