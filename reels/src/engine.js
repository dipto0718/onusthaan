// Onusthaan reel engine: every frame is a pure function of time t (seconds).
(() => {
const W = 1080, H = 1920;

const E = {
  linear: t => t,
  inQuad: t => t * t,
  outQuad: t => 1 - (1 - t) * (1 - t),
  inOutQuad: t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
  inCubic: t => t * t * t,
  outCubic: t => 1 - Math.pow(1 - t, 3),
  inOutCubic: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  outQuart: t => 1 - Math.pow(1 - t, 4),
  inOutSine: t => -(Math.cos(Math.PI * t) - 1) / 2,
  outExpo: t => t === 1 ? 1 : 1 - Math.pow(2, -10 * t),
  inExpo: t => t === 0 ? 0 : Math.pow(2, 10 * t - 10),
  inOutExpo: t => t === 0 ? 0 : t === 1 ? 1 : t < .5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2,
  outBack: t => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
  outBackSoft: t => { const c1 = 1.0, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
  outElastic: t => t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - .75) * (2 * Math.PI) / 3) + 1,
};
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const prog = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, p) => a + (b - a) * p;
const pulse = (t, a, b) => { const p = prog(t, a, b); return Math.sin(Math.PI * p); };

function rng(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function el(html) { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; }
const $ = (r, s) => r.querySelector(s);
const $$ = (r, s) => [...r.querySelectorAll(s)];

// ---------- property animation ----------
const DEF = { o: 1, x: 0, y: 0, s: 1, sx: 1, sy: 1, r: 0, blur: 0 };
function applyP(e, p) {
  const s = e.style;
  const sx = (p.s ?? 1) * (p.sx ?? 1), sy = (p.s ?? 1) * (p.sy ?? 1);
  s.transform = `translate(${(p.x || 0).toFixed(2)}px,${(p.y || 0).toFixed(2)}px) rotate(${(p.r || 0).toFixed(3)}deg) scale(${sx.toFixed(4)},${sy.toFixed(4)})`;
  s.opacity = clamp(p.o ?? 1).toFixed(4);
  s.filter = (p.blur || 0) > 0.05 ? `blur(${p.blur.toFixed(2)}px)` : 'none';
  if (p.clip !== undefined) { const c = (100 - p.clip) / 2; s.clipPath = `inset(-30% ${c.toFixed(2)}% -30% ${c.toFixed(2)}%)`; }
  if (p.clipl !== undefined) s.clipPath = `inset(-30% ${(100 - p.clipl).toFixed(2)}% -30% -2%)`;
  if (p.clipb !== undefined) s.clipPath = `inset(${(100 - p.clipb).toFixed(2)}% -5% -5% -5%)`;
}
const PRE = {
  up: d => ({ o: 0, y: d, blur: 10 }),
  down: d => ({ o: 0, y: -d, blur: 10 }),
  left: d => ({ o: 0, x: -d, blur: 6 }),
  right: d => ({ o: 0, x: d, blur: 6 }),
  zoom: () => ({ o: 0, s: 1.35, blur: 18 }),
  zoomin: () => ({ o: 0, s: .82, blur: 8 }),
  pop: () => ({ o: 0, s: .3 }),
  blur: () => ({ o: 0, blur: 26 }),
  fade: () => ({ o: 0 }),
  wipe: () => ({ clip: 0 }),
  wipel: () => ({ clipl: 0 }),
  wipeup: () => ({ clipb: 0 }),
  slam: () => ({ o: 0, s: 2.4, blur: 30 }),
  track: () => ({ o: 0, blur: 14, s: 1.08 }),
  none: () => ({}),
};
const BASE = k => (k === 'clip' || k === 'clipl' || k === 'clipb') ? 100 : DEF[k];
function show(e, t, a, b = Infinity, opt = {}) {
  const { enter = 'up', exit = 'fade', din = .8, dout = .45, dist = 50, ease, exitEase = 'inCubic' } = opt;
  if (t < a || t > b + dout) { e.style.visibility = 'hidden'; return 0; }
  e.style.visibility = '';
  const p = { ...DEF };
  const f = PRE[enter](dist);
  const ez = E[ease || (enter === 'pop' ? 'outBack' : (enter === 'slam' || enter === 'zoom') ? 'outExpo' : 'outCubic')];
  const pi = ez(prog(t, a, a + din));
  for (const k in f) p[k] = lerp(f[k], BASE(k), pi);
  if (t > b) {
    const g = PRE[exit](dist * .6), po = E[exitEase](prog(t, b, b + dout));
    for (const k in g) p[k] = lerp(p[k] ?? BASE(k), g[k], po);
  }
  if (opt.extra) opt.extra(p, t);
  applyP(e, p);
  return pi;
}
function setT(e, p) { applyP(e, { ...DEF, ...p }); }
function hide(e) { e.style.visibility = 'hidden'; }

// split text into word spans (keeps Bengali conjuncts intact)
function words(e) {
  const txt = e.textContent; e.textContent = '';
  const out = [];
  txt.split(/(\s+)/).forEach(w => {
    if (!w) return;
    if (/^\s+$/.test(w)) { e.appendChild(document.createTextNode(w)); return; }
    const sp = document.createElement('span'); sp.className = 'w'; sp.textContent = w; e.appendChild(sp); out.push(sp);
  });
  return out;
}
function stagger(arr, t, a, step, b, opt) { arr.forEach((w, i) => show(w, t, a + i * step, b, opt)); }

// SVG stroke draw-on for elements with pathLength=1
function draw(nodes, p) { for (const n of nodes) { n.style.strokeDasharray = '1 1'; n.style.strokeDashoffset = (1 - clamp(p)).toFixed(4); } }
function fadeNodes(nodes, p) { for (const n of nodes) n.style.opacity = clamp(p).toFixed(3); }
function foil(nodes, t, speed = .32, off = 0) {
  const v = ((t * speed + off) % 1.6);
  for (const n of nodes) n.style.backgroundPosition = `${(120 - v * 100).toFixed(2)}% 0`;
}
function blink(t, times, d = .16) {
  for (const b of times) { const k = Math.abs(t - b); if (k < d / 2) return lerp(.08, 1, k / (d / 2)); }
  return 1;
}
function shake(t, t0, dur = .5, amp = 14) {
  if (t < t0 || t > t0 + dur) return { x: 0, y: 0 };
  const k = 1 - (t - t0) / dur, a = amp * k * k;
  return { x: Math.sin(t * 91) * a, y: Math.cos(t * 77) * a };
}
const BN = '০১২৩৪৫৬৭৮৯';
const bnNum = n => String(n).replace(/\d/g, d => BN[d]);
const pad2 = n => String(n).padStart(2, '0');
function fmtDate(iso, opts = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) {
  return new Intl.DateTimeFormat('bn-IN', opts).format(new Date(iso + 'T12:00:00'));
}
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const r = clamp(((n >> 16) & 255) + amt, 0, 255), g = clamp(((n >> 8) & 255) + amt, 0, 255), b = clamp((n & 255) + amt, 0, 255);
  return `rgb(${r | 0},${g | 0},${b | 0})`;
}

// ---------- particle FX (stateless, deterministic) ----------
const sprites = {};
function spr(key, make) { if (!sprites[key]) sprites[key] = make(); return sprites[key]; }
function cnv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function petalSprite(color, kind) {
  return spr('p' + kind + color, () => {
    const c = cnv(64, 64), g = c.getContext('2d'); g.translate(32, 32);
    const grd = g.createLinearGradient(0, -28, 0, 28); grd.addColorStop(0, shade(color, 40)); grd.addColorStop(1, shade(color, -35));
    g.fillStyle = grd; g.beginPath();
    if (kind === 'rose') { g.moveTo(0, 26); g.bezierCurveTo(-28, 12, -24, -22, -6, -26); g.quadraticCurveTo(0, -19, 6, -26); g.bezierCurveTo(24, -22, 28, 12, 0, 26); }
    else if (kind === 'leaf') { g.moveTo(0, 28); g.bezierCurveTo(-20, 10, -16, -18, 0, -28); g.bezierCurveTo(16, -18, 20, 10, 0, 28); }
    else { g.moveTo(0, 24); g.bezierCurveTo(-17, 18, -19, -12, -11, -22); g.lineTo(-6, -16); g.lineTo(0, -24); g.lineTo(6, -16); g.lineTo(11, -22); g.bezierCurveTo(19, -12, 17, 18, 0, 24); }
    g.fill();
    g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, 20); g.lineTo(0, -15); g.stroke();
    return c;
  });
}
function glowSprite(color) {
  return spr('g' + color, () => {
    const c = cnv(64, 64), g = c.getContext('2d');
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, color); grd.addColorStop(.25, color.replace(/,\s*[\d.]+\)$/, ',.55)')); grd.addColorStop(1, color.replace(/,\s*[\d.]+\)$/, ',0)'));
    g.fillStyle = grd; g.fillRect(0, 0, 64, 64); return c;
  });
}
function heartSprite(color) {
  return spr('h' + color, () => {
    const c = cnv(64, 64), g = c.getContext('2d'); g.translate(32, 34);
    g.fillStyle = color; g.beginPath(); g.moveTo(0, 20);
    g.bezierCurveTo(-30, 0, -22, -26, 0, -12); g.bezierCurveTo(22, -26, 30, 0, 0, 20); g.fill();
    g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.ellipse(-9, -8, 5, 3.5, -.6, 0, Math.PI * 2); g.fill();
    return c;
  });
}
function bokehSprite(color) {
  return spr('b' + color, () => {
    const c = cnv(128, 128), g = c.getContext('2d');
    const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, color); grd.addColorStop(.7, color); grd.addColorStop(.86, color.replace(/,\s*[\d.]+\)$/, ',.6)')); grd.addColorStop(1, color.replace(/,\s*[\d.]+\)$/, ',0)'));
    g.fillStyle = grd; g.beginPath(); g.arc(64, 64, 64, 0, Math.PI * 2); g.fill(); return c;
  });
}

class FX {
  constructor(canvas, layers = []) { this.c = canvas; canvas.width = W; canvas.height = H; this.g = canvas.getContext('2d'); this.layers = layers; }
  add(l) { this.layers.push(l); return this; }
  draw(t) {
    const g = this.g; g.clearRect(0, 0, W, H);
    for (const L of this.layers) {
      const a0 = L.start ?? -1e9, a1 = L.end ?? 1e9;
      if (t < a0 || t > a1 + (L.fadeOut ?? .6)) continue;
      let A = (L.alpha ?? 1) * prog(t, a0, a0 + (L.fadeIn ?? .6)) * (1 - prog(t, a1, a1 + (L.fadeOut ?? .6)));
      if (L.alphaFn) A *= L.alphaFn(t);
      if (A <= 0.001) continue;
      g.save(); FX[L.type](g, t, L, A); g.restore();
    }
  }
  static petals(g, t, L, A) {
    const r = rng(L.seed || 7), kinds = L.kinds || ['rose'], cols = L.colors || ['#d7263d'];
    const n = L.count || 40, tt = t - (L.start ?? 0);
    for (let i = 0; i < n; i++) {
      const x0 = r() * (W + 200) - 100, spd = (L.speed || 140) * (0.6 + 0.8 * r()), amp = 20 + 60 * r(), fq = .4 + .8 * r(), ph = r() * 6.28;
      const rs = (r() - .5) * 3, sz = (L.size || 26) * (0.6 + 0.8 * r()), flip = 1 + 2.5 * r();
      const dl = L.prefill ? -r() * (H + 200) / spd : r() * (L.spread ?? 2.5);
      const k = kinds[i % kinds.length], col = cols[(i * 7 + 3) % cols.length];
      const ty = (tt - dl) * spd; if (ty < 0) continue;
      const y = -100 + (ty % (H + 200)), x = x0 + Math.sin(tt * fq + ph) * amp + (L.wind || 0) * tt;
      g.globalAlpha = A * (L.depth ? (0.55 + 0.45 * (sz / ((L.size || 26) * 1.4))) : 1);
      g.save(); g.translate(x, y); g.rotate(ph + tt * rs); g.scale(1, 0.25 + 0.75 * Math.abs(Math.cos(tt * flip + ph)));
      g.drawImage(petalSprite(col, k), -sz / 2, -sz / 2, sz, sz); g.restore();
    }
  }
  static dust(g, t, L, A) {
    const r = rng(L.seed || 11), n = L.count || 60, ar = L.area || { x: 0, y: 0, w: W, h: H };
    const sp = glowSprite(L.color || 'rgba(255,226,160,1)');
    g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < n; i++) {
      const x = ar.x + r() * ar.w, y0 = r() * ar.h, vy = -(L.rise ?? 1) * (8 + 30 * r()), tw = 1 + 3 * r(), ph = r() * 6.28, sz = (L.size || 14) * (0.35 + r());
      const vx = Math.sin(ph) * 6;
      const y = ar.y + (((y0 + vy * t) % ar.h) + ar.h) % ar.h;
      g.globalAlpha = A * (0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * tw + ph)));
      g.drawImage(sp, x + vx * t - sz / 2, y - sz / 2, sz, sz);
    }
  }
  static bokeh(g, t, L, A) {
    const r = rng(L.seed || 5), n = L.count || 14, cols = L.colors || ['rgba(255,190,120,.5)'];
    g.globalCompositeOperation = 'screen';
    for (let i = 0; i < n; i++) {
      const x0 = r() * W, y0 = r() * H, sz = (L.size || 160) * (0.5 + r()), vx = (r() - .5) * 26, vy = (r() - .5) * 20, ph = r() * 6.28;
      const col = cols[i % cols.length];
      g.globalAlpha = A * (0.35 + 0.35 * Math.sin(t * .7 + ph));
      g.drawImage(bokehSprite(col), x0 + vx * t - sz / 2, y0 + vy * t - sz / 2, sz, sz);
    }
  }
  static burst(g, t, L, A) {
    const r = rng(L.seed || 3), n = L.count || 24, age0 = t - L.t0;
    if (age0 < 0) return;
    const sp = L.sprite === 'heart' ? null : glowSprite(L.color || 'rgba(255,220,140,1)');
    if (L.sprite !== 'heart') g.globalCompositeOperation = L.comp || 'lighter';
    for (let i = 0; i < n; i++) {
      const ang = (L.dir ?? -Math.PI / 2) + (r() - .5) * (L.spreadAng ?? Math.PI * 1.2), v = (L.v || 600) * (0.35 + r()), life = (L.life || 1.8) * (0.6 + 0.6 * r());
      const dl = r() * (L.stagger || 0), sz = (L.size || 40) * (0.6 + 0.8 * r()), wob = r() * 6.28, col = (L.colors || ['#ff4d6d'])[i % (L.colors || ['#ff4d6d']).length];
      const age = age0 - dl; if (age < 0 || age > life) continue;
      const drag = Math.exp(-age * (L.drag ?? 1.6));
      const dist = v * (1 - drag) / (L.drag ?? 1.6);
      const x = L.x + Math.cos(ang) * dist + Math.sin(age * 3 + wob) * 14;
      const y = L.y + Math.sin(ang) * dist + 0.5 * (L.grav ?? 0) * age * age;
      const a = A * prog(age, 0, .12) * (1 - prog(age, life * .55, life));
      g.globalAlpha = a;
      const s = sz * (0.6 + 0.4 * prog(age, 0, .4));
      if (L.sprite === 'heart') { g.save(); g.translate(x, y); g.rotate(Math.sin(age * 2 + wob) * .35); g.drawImage(heartSprite(col), -s / 2, -s / 2, s, s); g.restore(); }
      else if (L.sprite === 'powder') { g.globalCompositeOperation = 'source-over'; g.fillStyle = col; g.beginPath(); g.arc(x, y, s * .22, 0, 6.28); g.fill(); }
      else g.drawImage(sp, x - s / 2, y - s / 2, s, s);
    }
  }
  static rise(g, t, L, A) { // floating hearts rising from a region
    const r = rng(L.seed || 21), n = L.count || 10, tt = t - (L.start ?? 0);
    for (let i = 0; i < n; i++) {
      const x0 = L.x + (r() - .5) * (L.w || 400), spd = 70 + 90 * r(), ph = r() * 6.28, sz = (L.size || 34) * (0.6 + 0.8 * r()), dl = r() * (L.period || 3);
      const age = ((tt - dl) % (L.period || 3) + (L.period || 3)) % (L.period || 3);
      if (tt - dl < 0) continue;
      const y = L.y - age * spd, x = x0 + Math.sin(age * 2 + ph) * 20;
      g.globalAlpha = A * prog(age, 0, .3) * (1 - prog(age, (L.period || 3) * .6, (L.period || 3)));
      g.drawImage(heartSprite((L.colors || ['#ff5d8f'])[i % (L.colors || ['#ff5d8f']).length]), x - sz / 2, y - sz / 2, sz, sz);
    }
  }
  static leak(g, t, L, A) {
    g.globalCompositeOperation = 'screen';
    const blobs = L.blobs || [{ x: .2, y: .2, r: .7, c: 'rgba(255,140,60,' }, { x: .85, y: .7, r: .6, c: 'rgba(255,80,120,' }];
    blobs.forEach((b, i) => {
      const x = (b.x + Math.sin(t * .23 + i * 2) * .08) * W, y = (b.y + Math.cos(t * .19 + i) * .06) * H, rr = b.r * W;
      const grd = g.createRadialGradient(x, y, 0, x, y, rr);
      grd.addColorStop(0, b.c + (0.55 * A) + ')'); grd.addColorStop(1, b.c + '0)');
      g.fillStyle = grd; g.fillRect(0, 0, W, H);
    });
  }
  static stars(g, t, L, A) {
    const r = rng(L.seed || 99), n = L.count || 120, hh = L.h || H * .6;
    for (let i = 0; i < n; i++) {
      const x = r() * W, y = r() * hh, s = .6 + r() * 2.2, tw = 1 + r() * 3, ph = r() * 6.28;
      g.globalAlpha = A * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * tw + ph)));
      g.fillStyle = '#fff8e7'; g.beginPath(); g.arc(x, y, s, 0, 6.28); g.fill();
    }
  }
  static shimmer(g, t, L, A) { // water reflections
    const r = rng(L.seed || 41), n = L.count || 70;
    for (let i = 0; i < n; i++) {
      const x = r() * W, y = L.y + r() * (L.h || 500), w = 20 + r() * 90, ph = r() * 6.28, sp = .8 + r() * 2;
      const a = 0.5 + 0.5 * Math.sin(t * sp + ph);
      g.globalAlpha = A * a * (1 - (y - L.y) / (L.h || 500)) * .8;
      g.fillStyle = L.color || '#e9c46a'; g.fillRect(x + Math.sin(t + ph) * 10, y, w * a, 2.5);
    }
  }
}

// film grain overlay (pre-generated frames)
class Grain {
  constructor(canvas, amount = 26) {
    this.c = canvas; canvas.width = 540; canvas.height = 960; this.g = canvas.getContext('2d'); this.frames = [];
    const r = rng(1234);
    for (let f = 0; f < 6; f++) {
      const im = this.g.createImageData(540, 960), d = im.data;
      for (let i = 0; i < d.length; i += 4) { const v = 128 + (r() - .5) * 2 * amount * 2.2; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
      this.frames.push(im);
    }
  }
  draw(t) { this.g.putImageData(this.frames[Math.floor(t * 24) % this.frames.length], 0, 0); }
}

function paperTexture(canvas, base = [246, 236, 216], seed = 3) {
  canvas.width = W; canvas.height = H; const g = canvas.getContext('2d'); const r = rng(seed);
  g.fillStyle = `rgb(${base})`; g.fillRect(0, 0, W, H);
  const im = g.getImageData(0, 0, W, H), d = im.data;
  for (let i = 0; i < d.length; i += 4) { const n = (r() - .5) * 14; d[i] += n; d[i + 1] += n; d[i + 2] += n * .9; }
  g.putImageData(im, 0, 0);
  for (let i = 0; i < 2600; i++) {
    const x = r() * W, y = r() * H, l = 6 + r() * 26, a = r() * 6.28;
    g.strokeStyle = r() < .5 ? 'rgba(120,80,40,.06)' : 'rgba(255,255,255,.18)'; g.lineWidth = .6 + r();
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * .5 + 3, y + Math.sin(a) * l * .5, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  const v = g.createRadialGradient(W / 2, H * .45, H * .25, W / 2, H * .5, H * .75);
  v.addColorStop(0, 'rgba(255,248,230,0)'); v.addColorStop(1, 'rgba(150,90,40,.28)');
  g.fillStyle = v; g.fillRect(0, 0, W, H);
}

Object.assign(window, { W, H, E, clamp, prog, lerp, pulse, rng, el, $, $$, applyP, show, setT, hide, words, stagger, draw, fadeNodes, foil, blink, shake, bnNum, pad2, fmtDate, shade, FX, Grain, paperTexture });
})();
