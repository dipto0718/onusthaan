// Assembles a reel from scenes and exposes window.seek(t), DURATION, CUES, MUSIC for the renderer.
(async () => {
const params = new URLSearchParams(location.search);
const id = params.get('reel') || 't2000';
const stage = document.getElementById('stage');
const cues = [], segs = [], music = [];
let T0 = 0;
const add = (dur, make, opt = {}) => {
  const start = T0;
  const cue = (lt, type, extra = {}) => cues.push({ t: +(start + lt).toFixed(3), type, ...extra });
  const sc = make(cue); const d = dur ?? sc.dur;
  stage.appendChild(sc.root);
  segs.push({ start, end: start + d, sc, ...opt });
  T0 += d;
  return { start, end: start + d, sc };
};

// ---------------------------------------------------------------- compare reel
COMP.CompareMain = (cue) => {
  const ids = ['t2000', 't5000', 't10000', 't20000'];
  const SEG = 4.6, GRID0 = SEG * 4, DUR = GRID0 + 5.2;
  const WIN = { t2000: 2.0, t5000: .8, t10000: 2.55, t20000: 8.6 };
  const FREEZE = { t2000: 7.0, t5000: 4.6, t10000: 5.0, t20000: 11.3 };
  const QUAD = [[0, 0], [540, 0], [0, 960], [540, 960]];
  const root = el(`<div class="scene" style="background:#050403">
    ${ids.map((_, i) => `<div class="cw" style="position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:0 0;overflow:hidden"></div>`).join('')}
    <div class="gridln" style="position:absolute;inset:0;pointer-events:none">
      <div style="position:absolute;left:537px;top:0;width:6px;height:1920px;background:linear-gradient(180deg,#8a6420,#f3d98b,#8a6420)"></div>
      <div style="position:absolute;left:0;top:957px;width:1080px;height:6px;background:linear-gradient(90deg,#8a6420,#f3d98b,#8a6420)"></div>
    </div>
    ${ids.map((tid, i) => `<div class="gl" style="position:absolute;left:${QUAD[i][0] + 24}px;top:${QUAD[i][1] + (i < 2 ? 232 : 78)}px"><span class="btn f-baloo" style="padding:8px 26px 0;font-size:46px;font-weight:800;background:rgba(10,6,3,.82);color:#ffe29a;border:2px solid #d9b45a">${DATA.tiers[tid].price}</span></div>`).join('')}
    <div class="flashC flash"></div>
    <div class="hud" style="position:absolute;left:0;top:0;width:1080px;height:600px;pointer-events:none">
      <div class="hp" style="position:absolute;left:54px;top:236px;text-align:left">
        <div class="f-hind" style="display:inline-block;padding:2px 16px 0;border-radius:12px;background:rgba(10,6,3,.82);font-size:30px;font-weight:600;color:#f3d98b;margin:0 0 8px 0">খাজনা</div>
        <span class="btn f-baloo hp-v" style="padding:10px 34px 0;font-size:66px;font-weight:800;background:rgba(10,6,3,.82);color:#fff;border:2px solid #d9b45a">₹2,000</span>
        <div class="f-hind hp-k" style="display:inline-block;padding:2px 16px 0;border-radius:12px;background:rgba(10,6,3,.82);font-size:32px;color:#ffe6a8;margin:10px 0 0 0;font-weight:500">শুভারম্ভ</div>
      </div>
      <div class="hm" style="position:absolute;right:54px;top:236px;text-align:right">
        <div><div class="f-hind" style="display:inline-block;padding:2px 16px 0;border-radius:12px;background:rgba(10,6,3,.82);font-size:30px;font-weight:600;color:#f3d98b;margin:0 0 8px 0">বাজনা</div></div>
        <div style="display:inline-flex;align-items:flex-end;gap:10px;height:104px;padding:12px 22px;border-radius:26px;background:rgba(10,6,3,.82);border:2px solid #d9b45a">
          ${[0, 1, 2, 3].map(i => `<div class="bar" style="width:22px;height:${24 + i * 18}px;border-radius:6px;background:#4a3a20"></div>`).join('')}
        </div>
      </div>
    </div>
    <div class="abs cmp-rib" style="top:890px"><span class="ribbon f-gal" style="font-size:62px">${DATA.tagline}</span></div>
  </div>`);
  const ws = $$(root, '.cw'), gls = $$(root, '.gl'), bars = $$(root, '.bar');
  const [gridln, flash, hud, hp, hpv, hpk, rib] = ['.gridln', '.flashC', '.hud', '.hp', '.hp-v', '.hp-k', '.cmp-rib'].map(s => $(root, s));
  const invs = ids.map((tid, i) => {
    const local = [];
    const inv = INV[tid](DATA.tiers[tid], (lt, type, extra = {}) => local.push({ lt, type, ...extra }));
    inv.root.style.visibility = 'inherit';
    ws[i].appendChild(inv.root);
    const w0 = WIN[tid];
    local.filter(c => c.lt >= w0 && c.lt < w0 + SEG).forEach(c => cue(i * SEG + (c.lt - w0), c.type, c));
    return inv;
  });
  ids.forEach((_, i) => { cue(i * SEG + .02, 'impact', { soft: i < 3 ? 1 : 0 }); });
  cue(GRID0 + .1, 'whoosh', { dur: .6 }); cue(GRID0 + 1.0, 'stamp');
  return {
    root, dur: DUR,
    render(t) {
      const seg = Math.min(3, Math.floor(t / SEG)), inGrid = t >= GRID0;
      const gp = E.inOutCubic(prog(t, GRID0, GRID0 + .8));
      ws.forEach((w, i) => {
        const tid = ids[i];
        if (!inGrid) {
          const on = i === seg; w.style.visibility = on ? '' : 'hidden';
          if (on) { invs[i].render(WIN[tid] + (t - i * SEG)); setT(w, {}); }
        } else {
          w.style.visibility = '';
          const ft = FREEZE[tid] + (t - GRID0) * .25;
          invs[i].render(i === 3 ? lerp(WIN[tid] + SEG, ft, gp) : ft);
          const appear = i === 3 ? 1 : E.outCubic(prog(t, GRID0 + .3 + i * .15, GRID0 + .9 + i * .15));
          const sc = i === 3 ? lerp(1, .5, gp) : lerp(.42, .5, appear);
          const [qx, qy] = QUAD[i];
          setT(w, { x: i === 3 ? qx * gp : qx + 270 * (1 - sc / .5) , y: i === 3 ? qy * gp : qy + 480 * (1 - sc / .5), s: sc, o: i === 3 ? 1 : appear });
        }
      });
      gridln.style.opacity = prog(t, GRID0 + .7, GRID0 + 1.1).toFixed(3);
      gls.forEach((g, i) => show(g, t, GRID0 + .9 + i * .12, Infinity, { enter: 'pop', din: .45 }));
      show(rib, t, GRID0 + 1.0, Infinity, { enter: 'pop', din: .6, extra: (p, tt) => { p.r += Math.sin((tt - GRID0) * 2.2) * 1.2; } });
      // HUD (price + bajna meter)
      hud.style.visibility = inGrid && t > GRID0 + .4 ? 'hidden' : '';
      const T = DATA.tiers[ids[seg]];
      if (hpv.textContent !== T.price) { hpv.textContent = T.price; hpk.textContent = T.pkg; }
      show(hp, t, seg * SEG + .05, Infinity, { enter: 'pop', din: .45 });
      bars.forEach((b, i) => {
        const lit = i <= seg;
        b.style.background = lit ? 'linear-gradient(180deg,#fff1b8,#e0a93a)' : '#4a3a20';
        const k = lit ? .55 + .45 * Math.abs(Math.sin(t * (6 + i * 1.7) + i)) : 1;
        b.style.height = ((24 + i * 18) * k).toFixed(1) + 'px';
      });
      flash.style.opacity = Math.max(...[1, 2, 3].map(i => .85 * pulse(t, i * SEG - .12, i * SEG + .18)), .6 * pulse(t, GRID0 - .1, GRID0 + .25)).toFixed(3);
    },
  };
};

// ---------------------------------------------------------------- build
if (id === 'compare') {
  const fake = { ...DATA.tiers.t20000, key: 'compare' };
  const h = add(null, cue => COMP.Hook(fake, cue, {
    chip: 'বাজেট তুলনা • কোনটা সেরা?', l1: 'বিয়ের ডিজিটাল কার্ড', priceTop: 615, l2Top: 1120, dur: 2.8, l2: 'পার্থক্যটা নিজেই দেখুন!',
    bigHtml: `<div style="line-height:1"><span class="f-baloo" style="font-size:150px;font-weight:800;color:#fff">₹2,000</span><div class="f-baloo" style="font-size:72px;font-weight:700;color:#e9c46a;margin:4px 0 0">vs</div><span class="foil f-baloo" style="font-size:186px;font-weight:800">₹20,000</span></div>`,
  }), { tout: 'zoom' });
  music.push({ start: h.start, end: h.end, level: 0 });
  const m = add(null, cue => COMP.CompareMain(cue), { tin: 'zoom', wm: '#f7e7c6', flashIn: true });
  [0, 1, 2, 3].forEach(i => music.push({ start: m.start + i * 4.6, end: m.start + (i + 1) * 4.6, level: i + 1 }));
  music.push({ start: m.start + 18.4, end: m.end, level: 4 });
  const c = add(null, cue => COMP.CTA({ ...DATA.tiers.t20000, key: 't20000' }, cue, {
    dur: 4.2,
    body: `<div class="abs ct-l1 f-hind" style="top:1000px;font-size:52px;font-weight:600;color:#fff">আপনার বাজেট কোনটা?</div>
      <div class="abs ct-pill" style="top:1088px">${['2000', '5000', '10000', '20000'].map(p => `<span class="btn f-baloo" style="margin:0 8px;padding:10px 26px 0;font-size:52px;font-weight:800;background:linear-gradient(180deg,#ffe7a8,#dfa63a);color:#4a1208">${p}</span>`).join('')}</div>
      <div class="abs ct-l2 f-hind" style="top:1220px;font-size:40px;color:#ffe9c4">কমেন্টে লিখুন — বিস্তারিত পাঠিয়ে দেব DM-এ</div>
      <div class="abs ct-l3 f-hind" style="top:1300px;font-size:40px;font-weight:600;color:#f3d98b">ফলো করুন আরও ডিজাইনের জন্য</div>`,
  }), { tin: 'fade' });
  music.push({ start: c.start, end: c.end, level: 4 });
} else {
  const T = DATA.tiers[id];
  const h = add(null, cue => COMP.Hook(T, cue), { tout: 'zoom' });
  music.push({ start: h.start, end: h.end, level: 0 });
  const i = add(null, cue => INV[id](T, cue), { tin: 'zoom', tout: 'zoom', wm: id === 't2000' ? '#7a2a20' : '#f7e7c6', flashIn: true });
  if (id === 't10000') { music.push({ start: i.start, end: i.start + 2.4, level: 0 }); music.push({ start: i.start + 2.4, end: i.end, level: 3 }); }
  else music.push({ start: i.start, end: i.end, level: T.level });
  const b = add(null, cue => COMP.Budget(T, cue), { tin: 'fade', tout: 'fade' });
  music.push({ start: b.start, end: b.end, level: T.level });
  const c = add(null, cue => COMP.CTA(T, cue), { tin: 'fade' });
  music.push({ start: c.start, end: c.end, level: T.level });
}

// ---------------------------------------------------------------- overlays
const ov = el(`<div class="layer" style="pointer-events:none">
  <div class="wm f-hind" style="position:absolute;left:0;right:0;top:190px;text-align:center;font-size:28px;font-weight:600;letter-spacing:.08em;opacity:0">অনুষ্ঠান • onusthaan.com</div>
  <canvas class="grain"></canvas><div class="flash gflash"></div>${params.get('safe') ? '<div class="safe"></div>' : ''}</div>`);
stage.appendChild(ov);
const grain = new Grain($(ov, 'canvas.grain')), wm = $(ov, '.wm'), gflash = $(ov, '.gflash');
const DURATION = T0;

window.seek = t => {
  t = Math.min(t, DURATION - 1e-3);
  let wmO = 0, wmC = '#fff', fl = 0;
  segs.forEach((s, k) => {
    const on = t >= s.start && t < s.end;
    s.sc.root.style.visibility = on ? 'visible' : 'hidden';
    if (s.flashIn) fl = Math.max(fl, pulse(t, s.start - .16, s.start + .26));
    if (!on) return;
    const lt = t - s.start, d = s.end - s.start;
    s.sc.render(lt);
    let sc = 1, bl = 0, o = 1;
    if (s.tin === 'zoom') { const k = 1 - E.outCubic(prog(lt, 0, .5)); sc *= 1 + .12 * k; bl += 14 * k; }
    if (s.tin === 'fade') o *= prog(lt, 0, .35);
    if (s.tout === 'zoom') { const k = E.inCubic(prog(lt, d - .35, d)); sc *= 1 + .1 * k; bl += 14 * k; o *= 1 - k; }
    if (s.tout === 'fade') o *= 1 - prog(lt, d - .3, d);
    applyP(s.sc.root, { o, s: sc, blur: bl, x: 0, y: 0, r: 0 });
    if (s.wm) { wmO = .72 * prog(lt, .6, 1.2) * (1 - prog(lt, d - .4, d)); wmC = s.wm; }
  });
  wm.style.opacity = wmO.toFixed(3); wm.style.color = wmC;
  gflash.style.opacity = fl.toFixed(3);
  grain.draw(t);
};

// ---------------------------------------------------------------- fonts & ready
const FONTS = [['Galada', 400], ['Noto Serif Bengali', 600], ['Noto Serif Bengali', 800], ['Hind Siliguri', 400], ['Hind Siliguri', 500], ['Hind Siliguri', 600], ['Hind Siliguri', 700], ['Baloo Da 2', 700], ['Baloo Da 2', 800], ['Cinzel', 700], ['Great Vibes', 400]];
const SAMPLE = 'অআইঈউঊঋএঐওঔকখগঘঙচছজঝঞটঠডঢণতথদধনপফবভমযরলশষসহড়ঢ়য়ৎংঃঁ্ািীুূৃেৈোৌ০১২৩৪৫৬৭৮৯ ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789₹&•—✓,.-:';
try { await Promise.all(FONTS.map(([f, w]) => document.fonts.load(`${w} 40px "${f}"`, SAMPLE))); } catch (e) { console.log('font load issue', e); }
await document.fonts.ready;
window.DURATION = DURATION; window.CUES = cues.sort((a, b) => a.t - b.t); window.MUSIC = music; window.REEL = id;
window.seek(0);
window.__ready = true;
if (params.get('play')) { const t0 = performance.now(); const loop = () => { window.seek(((performance.now() - t0) / 1000) % DURATION); requestAnimationFrame(loop); }; loop(); }
})();
