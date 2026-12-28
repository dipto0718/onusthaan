// Shared scenes: price hook, budget card, call-to-action
(() => {
const THEME = {
  t2000: { hookBg: 'radial-gradient(90% 60% at 50% 40%, #5c1a22 0%, #2a0a10 55%, #12060a 100%)', accent: '#ffd9a0', accent2: '#f2b9a2', gold: '#e2b45c', check: '#c81d2c',
    chipBg: 'rgba(255,255,255,.08)', chipFg: '#ffe6c7', chipBorder: 'rgba(255,214,160,.5)', bokeh: ['rgba(255,140,110,.5)', 'rgba(255,210,140,.45)'],
    budgetBg: 'radial-gradient(100% 70% at 50% 30%, #4a1219 0%, #1d070b 70%, #0f0406 100%)', cardBg: 'linear-gradient(165deg, rgba(255,235,210,.15), rgba(255,235,210,.04))', cardBorder: 'rgba(233,196,106,.55)' },
  t5000: { hookBg: 'radial-gradient(90% 60% at 50% 40%, #a3101e 0%, #570812 55%, #22040a 100%)', accent: '#ffd166', accent2: '#ffc9a3', gold: '#f1c66a', check: '#e09a1a',
    chipBg: 'rgba(255,209,102,.12)', chipFg: '#ffe6a8', chipBorder: 'rgba(255,209,102,.6)', bokeh: ['rgba(255,180,80,.5)', 'rgba(255,90,90,.45)'],
    budgetBg: 'radial-gradient(100% 70% at 50% 30%, #8c0f1c 0%, #3d0610 70%, #1a0307 100%)', cardBg: 'linear-gradient(165deg, rgba(255,225,170,.16), rgba(255,225,170,.05))', cardBorder: 'rgba(246,207,120,.65)' },
  t10000: { hookBg: 'radial-gradient(90% 60% at 50% 40%, #4b1230 0%, #24081a 55%, #0c030a 100%)', accent: '#f3c98b', accent2: '#e8b4d0', gold: '#e9c46a', check: '#b8862b',
    chipBg: 'rgba(233,196,106,.1)', chipFg: '#f7e2b5', chipBorder: 'rgba(233,196,106,.6)', bokeh: ['rgba(255,170,90,.45)', 'rgba(200,90,160,.4)'],
    budgetBg: 'radial-gradient(100% 70% at 50% 30%, #3e0f24 0%, #1a0510 70%, #0a0207 100%)', cardBg: 'linear-gradient(165deg, rgba(255,220,180,.13), rgba(255,220,180,.04))', cardBorder: 'rgba(233,196,106,.7)' },
  t20000: { hookBg: 'radial-gradient(90% 60% at 50% 40%, #2b2010 0%, #130d06 55%, #050403 100%)', accent: '#f3d98b', accent2: '#e0c48a', gold: '#d9b45a', check: '#b08a2e',
    chipBg: 'rgba(217,180,90,.1)', chipFg: '#f6e3b0', chipBorder: 'rgba(217,180,90,.7)', bokeh: ['rgba(255,210,120,.45)', 'rgba(255,240,200,.3)'],
    budgetBg: 'radial-gradient(100% 70% at 50% 30%, #2a1f0f 0%, #110c06 70%, #050403 100%)', cardBg: 'linear-gradient(165deg, rgba(255,236,190,.12), rgba(255,236,190,.03))', cardBorder: 'rgba(217,180,90,.8)' },
  compare: null,
};
THEME.compare = THEME.t20000;

const COMP = {};

COMP.Hook = (T, cue, o = {}) => {
  const th = THEME[T.key];
  const big = o.bigHtml || `<span class="foil f-baloo" style="font-size:${T.price.length > 6 ? 214 : 250}px;font-weight:800;line-height:1.05">${T.price}</span>`;
  const root = el(`<div class="scene">
    <div class="layer" style="background:${th.hookBg}"></div>
    <canvas class="fx"></canvas>
    <div class="layer hk-in">
      <div class="abs hk-chip" style="top:400px"><span class="chip" style="background:${th.chipBg};color:${th.chipFg};border:2px solid ${th.chipBorder}">${o.chip || 'বাজেট সিরিজ • পর্ব ' + T.series}</span></div>
      <div class="abs hk-l1 f-baloo" style="top:515px;font-size:80px;font-weight:700;color:#fff">${o.l1 || 'বিয়ের কার্ডের বাজেট'}</div>
      <div class="abs hk-price foil-wrap" style="top:${o.priceTop || 625}px">${big}</div>
      <div class="abs hk-l2 f-baloo" style="top:${o.l2Top || 965}px;font-size:66px;font-weight:700;color:${th.accent}">${o.l2 || T.hookLine}</div>
      <div class="abs hk-arr" style="top:${(o.l2Top || 965) + 125}px">${ART.chev(th.accent)}</div>
    </div>
    <div class="vig"></div>
  </div>`);
  const fx = new FX($(root, 'canvas.fx'), [
    { type: 'bokeh', colors: th.bokeh, count: 12, size: 240, alpha: .85, start: -1 },
    { type: 'dust', count: 70, size: 16, alpha: .9, start: -1 },
    { type: 'burst', t0: .62, x: 540, y: 790, count: 46, v: 1100, life: 1.3, size: 30, spreadAng: Math.PI * 2, color: 'rgba(255,220,150,1)', start: .6 },
  ]);
  const [chip, l1, pr, l2, arr, inn] = ['.hk-chip', '.hk-l1', '.hk-price', '.hk-l2', '.hk-arr', '.hk-in'].map(s => $(root, s));
  const foils = $$(root, '.foil'), l2w = words(l2);
  cue(0, 'riser', { dur: .62 }); cue(.62, 'impact'); cue(1.0, 'whoosh', { dur: .5 });
  return {
    root, dur: o.dur || 2.6,
    render(t) {
      fx.draw(t);
      show(chip, t, .05, Infinity, { enter: 'pop', din: .5 });
      show(l1, t, .18, Infinity, { enter: 'up', din: .5 });
      show(pr, t, .5, Infinity, { enter: 'slam', din: .4, extra: (p, tt) => { p.s *= 1 + .018 * Math.sin(tt * 3.2); } });
      foil(foils, t, .5);
      stagger(l2w, t, 1.0, .08, Infinity, { enter: 'up', din: .45, dist: 40 });
      show(arr, t, 1.6, Infinity, { enter: 'fade', din: .3, extra: (p, tt) => { p.y += Math.abs(Math.sin(tt * 5)) * 18; } });
      const sh = shake(t, .62, .45, 18); setT(inn, { x: sh.x, y: sh.y });
    },
  };
};

COMP.Budget = (T, cue) => {
  const th = THEME[T.key];
  const root = el(`<div class="scene">
    <div class="layer" style="background:${th.budgetBg}"></div>
    <canvas class="fx"></canvas>
    <div class="abs bd-top f-hind" style="top:222px;font-size:38px;font-weight:600;letter-spacing:.02em;color:${th.accent}">এই বাজেটে যা যা পাবেন</div>
    <div class="card bd-card" style="left:80px;right:80px;top:300px;height:1110px;background:${th.cardBg};border:2px solid ${th.cardBorder};box-shadow:0 40px 120px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.18)">
      <div class="abs bd-sub f-hind" style="top:48px;font-size:36px;font-weight:600;letter-spacing:.04em;color:${th.accent2}">${T.pkgSub}</div>
      <div class="abs bd-pkg foil-wrap" style="top:90px"><span class="foil f-gal" style="font-size:112px">${T.pkg}</span></div>
      <div class="abs bd-price f-baloo" style="top:268px;font-size:150px;font-weight:800;color:#fff;line-height:1">${T.price}</div>
      <div class="abs bd-div" style="top:440px">${ART.divider(560, th.gold, th.gold)}</div>
      ${T.features.map((f, i) => `<div class="bd-f" style="position:absolute;left:62px;right:30px;top:${512 + i * 94}px;display:flex;align-items:center;gap:26px"><span style="flex:0 0 58px;height:58px">${ART.check(th.check)}</span><span class="f-hind" style="font-size:43px;font-weight:500;color:#fff;white-space:nowrap">${f}</span></div>`).join('')}
    </div>
    <div class="abs bd-rib" style="top:1445px"><span class="ribbon f-gal" style="font-size:58px">${DATA.tagline}</span></div>
    <div class="vig"></div>
  </div>`);
  const fx = new FX($(root, 'canvas.fx'), [
    { type: 'bokeh', colors: th.bokeh, count: 10, size: 220, alpha: .6, start: -1 },
    { type: 'dust', count: 50, size: 14, alpha: .8, start: -1 },
    { type: 'burst', t0: 3.3, x: 540, y: 1490, count: 36, v: 900, life: 1.2, size: 26, spreadAng: Math.PI * 1.6, color: 'rgba(255,220,150,1)', start: 3.2 },
  ]);
  const q = s => $(root, s);
  const top = q('.bd-top'), card = q('.bd-card'), sub = q('.bd-sub'), pkg = q('.bd-pkg'), price = q('.bd-price'), dv = q('.bd-div'), rib = q('.bd-rib');
  const feats = $$(root, '.bd-f'), foils = $$(root, '.foil');
  cue(.7, 'pop'); feats.forEach((_, i) => cue(1.25 + i * .3, 'tick', { i })); cue(3.3, 'stamp');
  return {
    root, dur: 5.6,
    render(t) {
      fx.draw(t);
      show(top, t, .05, Infinity, { enter: 'down', din: .5, dist: 30 });
      show(card, t, 0, Infinity, { enter: 'zoomin', din: .6 });
      show(sub, t, .3, Infinity, { enter: 'up', din: .5, dist: 30 });
      show(pkg, t, .45, Infinity, { enter: 'zoom', din: .8 });
      show(price, t, .7, Infinity, { enter: 'pop', din: .6 });
      show(dv, t, .95, Infinity, { enter: 'wipe', din: .7 });
      feats.forEach((f, i) => show(f, t, 1.2 + i * .3, Infinity, { enter: 'left', din: .5, dist: 70 }));
      show(rib, t, 3.25, Infinity, { enter: 'pop', din: .6, extra: (p, tt) => { p.r += Math.sin((tt - 3.25) * 2.2) * 1.2 * (tt > 3.25 ? 1 : 0); } });
      foil(foils, t, .4);
    },
  };
};

COMP.CTA = (T, cue, o = {}) => {
  const th = THEME[T.key] || THEME.t20000;
  const root = el(`<div class="scene">
    <div class="layer" style="background:radial-gradient(100% 70% at 50% 35%, #2b1f10 0%, #120c06 60%, #050403 100%)"></div>
    <canvas class="fx"></canvas>
    <div class="ct-bf" style="position:absolute;left:0;top:0;width:200px;height:174px;margin:-87px 0 0 -100px"></div>
    <div class="abs ct-brand foil-wrap" style="top:540px"><span class="foil f-gal" style="font-size:176px">${DATA.brand.bn}</span></div>
    <div class="abs ct-site f-cinzel" style="top:800px;font-size:50px;letter-spacing:.2em;color:#fff6dc;font-weight:700">ONUSTHAAN.COM</div>
    <div class="abs ct-soon" style="top:880px"><span class="chip" style="font-size:30px;background:rgba(255,255,255,.07);color:${th.accent};border:1.5px solid ${th.cardBorder}">${DATA.brand.soon}</span></div>
    ${o.body || `<div class="abs ct-l1 f-hind" style="top:1010px;font-size:52px;font-weight:600;color:#fff">অর্ডার করতে কমেন্টে লিখুন</div>
    <div class="abs ct-pill" style="top:1095px"><span class="btn f-baloo" style="padding:14px 76px 2px;font-size:100px;font-weight:800;background:linear-gradient(180deg,#ffe7a8,#dfa63a);color:#4a1208;box-shadow:0 18px 44px rgba(0,0,0,.45)">${DATA.commentWord}</span></div>
    <div class="abs ct-l2 f-hind" style="top:1265px;font-size:40px;color:#ffe9c4">বিস্তারিত পাঠিয়ে দেব আপনার DM-এ</div>
    <div class="abs ct-l3 f-hind" style="top:1345px;font-size:40px;font-weight:600;color:${th.accent}">ফলো করুন • ${T.next}</div>`}
    <div class="vig"></div>
  </div>`);
  const bf = ART.butterfly({ c1: '#f6d77e', c2: '#b07d24', gold: '#fff3c4', body: '#4a2a08' });
  $(root, '.ct-bf').appendChild(bf.el);
  const fx = new FX($(root, 'canvas.fx'), [
    { type: 'bokeh', colors: ['rgba(255,200,120,.4)', 'rgba(255,240,200,.25)'], count: 10, size: 220, alpha: .6, start: -1 },
    { type: 'dust', count: 70, size: 15, alpha: .9, start: -1 },
  ]);
  const parts = $$(root, '.abs'), foils = $$(root, '.foil'), bfw = $(root, '.ct-bf');
  const pill = $(root, '.ct-pill');
  cue(.55, 'chime'); cue(1.5, 'pop');
  return {
    root, dur: o.dur || 3.8,
    render(t) {
      fx.draw(t);
      const p = E.outCubic(prog(t, 0, 1.0));
      const x = lerp(-120, 540, p) + Math.sin(t * 1.3) * 6, y = lerp(1500, 420, p) + Math.sin(t * 2.2) * 8;
      setT(bfw, { x, y, r: lerp(35, 0, p) + Math.sin(t * 1.4) * 4, s: .95 });
      bf.flap(t, p < 1 ? 22 : 8);
      parts.forEach((n, i) => {
        if (n === pill) show(n, t, .25 + i * .22, Infinity, { enter: 'pop', din: .55, extra: (pp, tt) => { pp.s *= 1 + .035 * Math.max(0, Math.sin((tt - 2) * 5)); } });
        else show(n, t, .25 + i * .22, Infinity, { enter: i === 0 ? 'zoom' : 'up', din: i === 0 ? 1 : .55, dist: 36 });
      });
      foil(foils, t, .45);
    },
  };
};

window.THEME = THEME; window.COMP = COMP;
})();
