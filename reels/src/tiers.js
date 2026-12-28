// The four invitation demos. Each returns { root, dur, render(t) } with t in local seconds.
(() => {
const INV = {};
const mount = (root, sel, o) => { const c = ART.makeCouple(o); $(root, sel).appendChild(c.el); return c; };
const bez = (p0, p1, p2, p3, t) => { const u = 1 - t; return [0, 1].map(k => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]); };
const win = (n, t, a, b) => { n.style.visibility = (t >= a && t < b) ? '' : 'hidden'; return t >= a && t < b; };

// =====================================================================
// ₹2,000 — Shubharambha: classic paper card, butterfly, clean typography
// =====================================================================
INV.t2000 = (T, cue) => {
  const root = el(`<div class="scene">
    <canvas class="layer paper"></canvas>
    <div class="layer push">
      <div class="layer frm">${ART.frame({ inset: 52, c: '#b3121b', g: '#c9973f' })}</div>
      <canvas class="fx"></canvas>
      <div class="bfw" style="position:absolute;left:0;top:0;width:210px;height:183px;margin:-91px 0 0 -105px"></div>
      <div class="abs i-nm f-serif" style="top:515px;font-size:38px;font-weight:600;color:#9b1b1b">শ্রী শ্রী প্রজাপতয়ে নমঃ</div>
      <div class="abs i-ti f-gal" style="top:568px;font-size:168px;color:#b3121b">শুভ বিবাহ</div>
      <div class="abs i-dv" style="top:815px">${ART.divider(540, '#b3121b', '#c9973f')}</div>
      <div class="abs i-b f-serif" style="top:858px;font-size:116px;font-weight:800;color:#4a1410">${T.bride}</div>
      <div class="abs i-amp f-vibes" style="top:1010px;font-size:100px;color:#b3121b;line-height:1">&amp;</div>
      <div class="abs i-g f-serif" style="top:1080px;font-size:116px;font-weight:800;color:#4a1410">${T.groom}</div>
      <div class="abs i-inv f-serif" style="top:1262px;font-size:40px;color:#6a2a20">আপনার সপরিবারে উপস্থিতি একান্ত কাম্য</div>
      <div class="abs i-dt f-hind" style="top:1335px;font-size:48px;font-weight:700;color:#b3121b">${fmtDate(T.date)}</div>
      <div class="abs i-tm f-hind" style="top:1405px;font-size:38px;font-weight:500;color:#5a2a20">${T.time} • ${T.venue}</div>
      <div class="abs i-ar f-hind" style="top:1456px;font-size:36px;color:#7a4a3a">${T.area}</div>
    </div>
  </div>`);
  paperTexture($(root, 'canvas.paper'));
  const bf = ART.butterfly(); $(root, '.bfw').appendChild(bf.el);
  const frame = ART.frameCtl(root);
  const fx = new FX($(root, 'canvas.fx'), [{ type: 'petals', start: 2.4, count: 20, speed: 105, spread: 3.5, size: 30, kinds: ['rose'], colors: ['#c8102e', '#e5384f', '#a50d22'], depth: true }]);
  const q = s => $(root, s);
  const [nm, ti, dv, b, amp, g, inv, dt, tm, ar, push, bfw] = ['.i-nm', '.i-ti', '.i-dv', '.i-b', '.i-amp', '.i-g', '.i-inv', '.i-dt', '.i-tm', '.i-ar', '.push', '.bfw'].map(q);
  const invW = words(inv);
  cue(2.3, 'bell');
  return {
    root, dur: 9,
    render(t) {
      frame(E.outCubic(prog(t, 0, 1.3)), E.outCubic(prog(t, .5, 1.9)));
      fx.draw(t);
      const fp = E.inOutSine(prog(t, .15, 2.1));
      const flying = t < 2.1;
      let [x, y] = bez([-140, 1450], [420, 1700], [1200, 760], [540, 420], fp);
      const [x2, y2] = bez([-140, 1450], [420, 1700], [1200, 760], [540, 420], Math.min(1, fp + .01));
      const ang = flying ? Math.atan2(y2 - y, x2 - x) * 180 / Math.PI + 90 : 0;
      y += flying ? 0 : Math.sin((t - 2.1) * 2.2) * 8;
      setT(bfw, { x, y, r: flying ? ang * .35 : Math.sin(t * 1.3) * 4, s: lerp(1.25, 1, fp), o: prog(t, .15, .4) });
      bf.flap(t, flying ? 24 : 7, flying ? .15 : .45);
      show(nm, t, 2.0, Infinity, { enter: 'up', din: .7, dist: 30 });
      show(ti, t, 2.25, Infinity, { enter: 'zoom', din: 1.1 });
      show(dv, t, 2.9, Infinity, { enter: 'wipe', din: .8 });
      show(b, t, 3.1, Infinity, { enter: 'up', din: .9 });
      show(amp, t, 3.45, Infinity, { enter: 'pop', din: .7 });
      show(g, t, 3.7, Infinity, { enter: 'up', din: .9 });
      stagger(invW, t, 4.4, .1, Infinity, { enter: 'up', din: .6, dist: 24 });
      show(dt, t, 5.3, Infinity, { enter: 'up', din: .7, dist: 30 });
      show(tm, t, 5.65, Infinity, { enter: 'up', din: .7, dist: 30 });
      show(ar, t, 5.9, Infinity, { enter: 'up', din: .7, dist: 30 });
      setT(push, { s: 1 + .035 * E.inOutSine(prog(t, 0, 9)) });
    },
  };
};

// =====================================================================
// ₹5,000 — Mangaldeep: red & gold, couple avatar, alpana, 3 events
// =====================================================================
INV.t5000 = (T, cue) => {
  const root = el(`<div class="scene">
    <div class="layer" style="background:radial-gradient(110% 75% at 50% 42%, #c8192b 0%, #93101d 45%, #4a0610 100%)"></div>
    <div class="mand" style="position:absolute;left:-60px;top:250px;width:1200px;height:1200px;opacity:.3">${ART.mandala({ color: '#f6cf78', sw: 2.2 })}</div>
    <canvas class="fx"></canvas>
    <div class="abs i-ti foil-wrap" style="top:205px"><span class="foil f-gal" style="font-size:140px">শুভ বিবাহ</span></div>
    <div class="cpw" style="position:absolute;left:170px;top:420px;width:740px;height:859px"><div class="cpi" style="width:100%;height:100%"></div></div>
    <div class="abs i-nm foil-wrap" style="top:1268px"><span class="foil f-serif" style="font-size:96px;font-weight:800">${T.bride} <span class="f-vibes" style="font-weight:400">&amp;</span> ${T.groom}</span></div>
    <div class="abs i-nm2 f-serif" style="top:780px;font-size:64px;font-weight:800;color:#ffe6a8">${T.bride} <span class="f-vibes" style="font-weight:400;color:#f6cf78">&amp;</span> ${T.groom}</div>
    ${T.events.map((e, i) => `<div class="ev" style="position:absolute;left:110px;right:110px;top:${885 + i * 156}px;height:138px;border-radius:30px;background:linear-gradient(90deg,rgba(255,240,210,.17),rgba(255,240,210,.05));border:2px solid rgba(246,207,120,.6);display:flex;align-items:center;padding:0 34px;gap:30px;box-shadow:0 14px 40px rgba(0,0,0,.25)">
        <div style="flex:0 0 70px;height:70px;border-radius:50%;background:${e.c};box-shadow:0 0 0 6px rgba(255,255,255,.14), 0 0 34px ${e.c}"></div>
        <div style="text-align:left"><div class="f-gal" style="font-size:56px;color:#fff3d6;line-height:1.15">${e.n}</div>
        <div class="f-hind" style="font-size:33px;color:#ffd9a0;font-weight:500;white-space:nowrap">${fmtDate(e.d, { weekday: 'long', day: 'numeric', month: 'long' })} • ${e.time}</div></div></div>`).join('')}
    <div class="abs i-vn f-hind" style="top:1370px;font-size:38px;font-weight:600;color:#ffe6a8">📍 ${T.venue}, ${T.area}</div>
    <div class="vig"></div>
  </div>`);
  const cp = mount(root, '.cpi', { outfit: 'wedding' });
  const mand = ART.mandalaCtl(root);
  const fx = new FX($(root, 'canvas.fx'), [
    { type: 'dust', count: 60, size: 15, alpha: .9, start: -1 },
    { type: 'petals', start: .8, count: 34, speed: 150, spread: 2.2, size: 30, kinds: ['marigold', 'rose'], colors: ['#ff9f1c', '#ffc300', '#e5384f'], depth: true },
    { type: 'burst', t0: 3.55, x: 540, y: 640, count: 26, v: 700, life: 2.2, size: 52, sprite: 'heart', colors: ['#ff4d6d', '#ff8fab', '#ffd166'], spreadAng: Math.PI * 1.3, grav: -60, start: 3.5 },
    { type: 'rise', start: 3.8, end: 6.2, x: 540, y: 780, w: 460, count: 8, colors: ['#ff6b8b', '#ffb3c6'] },
  ]);
  const q = s => $(root, s);
  const [ti, cpw, cpi, nm, nm2, vn, md] = ['.i-ti', '.cpw', '.cpi', '.i-nm', '.i-nm2', '.i-vn', '.mand'].map(q);
  const evs = $$(root, '.ev'), foils = $$(root, '.foil');
  cue(.95, 'pop'); cue(3.0, 'shimmer'); cue(3.6, 'bell'); [7.0, 7.35, 7.7].forEach(x => cue(x, 'whoosh', { dur: .35, soft: 1 }));
  return {
    root, dur: 12,
    render(t) {
      mand(E.outCubic(prog(t, 0, 2.6)));
      md.style.transform = `rotate(${(t * 3).toFixed(2)}deg)`;
      fx.draw(t);
      show(ti, t, .35, 6.0, { enter: 'zoom', din: 1, exit: 'up' });
      foil(foils, t, .35);
      show(cpi, t, .9, Infinity, { enter: 'pop', din: .9 });
      const s2 = E.inOutCubic(prog(t, 6.0, 6.9));
      setT(cpw, { s: lerp(1, .56, s2), y: lerp(0, -330, s2) });
      cp.update(t, { leaves: 1 - E.inOutCubic(prog(t, 2.9, 3.7)), blinkG: blink(t, [1.8, 4.8, 7.9, 10.6]), blinkB: blink(t, [5.4, 8.6, 11.2]) });
      show(nm, t, 4.1, 6.0, { enter: 'up', din: .8, exit: 'fade', dout: .3 });
      show(nm2, t, 6.7, Infinity, { enter: 'up', din: .6, dist: 30 });
      evs.forEach((e, i) => show(e, t, 7.0 + i * .35, Infinity, { enter: 'right', din: .6, dist: 180 }));
      show(vn, t, 8.3, Infinity, { enter: 'up', din: .6, dist: 30 });
    },
  };
};

// =====================================================================
// ₹10,000 — Rajkiyo: cinematic trailer, rajbari arches, countdown, RSVP
// =====================================================================
const MAP = `<svg width="860" height="520" viewBox="0 0 860 520">
  <rect width="860" height="520" fill="#2a1a1f"/>
  <rect x="70" y="60" width="170" height="120" rx="18" fill="#27412c"/><rect x="610" y="110" width="150" height="120" rx="18" fill="#27412c"/>
  <path d="M-20,390 C160,340 260,430 420,370 C580,310 680,390 880,340 L880,520 L-20,520Z" fill="#1d3a5a"/>
  <g stroke="#4a3237" stroke-width="6" fill="none"><path d="M0,160 H860"/><path d="M180,0 V380"/><path d="M700,0 V330"/><path d="M0,330 L860,290"/><path d="M420,0 L380,360"/></g>
  <g stroke="#6a4a50" stroke-width="15" fill="none" stroke-linecap="round"><path d="M0,240 H860"/><path d="M300,0 V350"/><path d="M570,0 L530,330"/><path d="M0,80 L860,50"/></g>
  <path class="route" d="M70,520 L70,240 L300,240 L300,180 L430,180 L430,215" stroke="#e9c46a" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/>
</svg>`;
INV.t10000 = (T, cue) => {
  const [yy, mm, dd] = T.date.split('-');
  const root = el(`<div class="scene" style="background:#000">
    <div class="layer sA">
      <canvas class="fx fxA"></canvas>
      <div class="abs a1 f-serif" style="top:860px;font-size:68px;font-weight:600;color:#f7e7c6">একটি ভালোবাসার গল্প</div>
      <div class="abs a2 f-hind" style="top:970px;font-size:38px;color:#c9a36a;letter-spacing:.03em">এক রাজকীয় সন্ধ্যায়…</div>
    </div>
    <div class="layer sB">
      <div class="layer" style="background:radial-gradient(70% 45% at 50% 55%, #ffb35c 0%, #b0501f 28%, #4a1310 60%, #1f0608 100%)"></div>
      <div class="layer bL3" style="transform-origin:540px 1080px">${ART.archWall({ id: 'w3', hw: 330, spring: 1080, floor: 1600, wall: '#3a0d12', wallTop: '#26070b', gold: '#d9a948', pillars: true, dots: true })}</div>
      <div class="layer bF" style="top:1560px;height:360px;background:linear-gradient(180deg,#3a1208,#140405);transform-origin:540px -480px"></div>
      <div class="rays" style="position:absolute;left:40px;top:560px;width:1000px;height:1000px;border-radius:50%;background:repeating-conic-gradient(from 0deg, rgba(255,214,140,.28) 0deg 5deg, rgba(255,214,140,0) 5deg 15deg);-webkit-mask:radial-gradient(circle, #000 0%, transparent 62%);mask:radial-gradient(circle,#000 0%,transparent 62%);mix-blend-mode:screen"></div>
      <div class="cpw" style="position:absolute;left:220px;top:870px;width:640px;height:743px;transform-origin:320px 743px"><div class="cpi" style="width:100%;height:100%"></div></div>
      <div class="chw" style="position:absolute;left:280px;top:-330px;width:520px;height:820px;transform-origin:540px 1080px"><div class="chd" style="width:520px;height:820px;transform-origin:260px 0">${ART.chandelier()}</div></div>
      <div class="layer bL2" style="transform-origin:540px 1080px">${ART.archWall({ id: 'w2', hw: 440, spring: 1000, floor: 1920, wall: '#2a080e', wallTop: '#1a0509', gold: '#c9973f', pillars: true })}
        <div style="position:absolute;left:60px;top:1470px">${ART.diya()}</div><div style="position:absolute;left:880px;top:1470px">${ART.diya()}</div></div>
      <div class="layer bL1" style="transform-origin:540px 1080px">${ART.archWall({ id: 'w1', hw: 540, spring: 900, floor: 1920, wall: '#14030a', wallTop: '#0b0205', gold: '#b8862b', trim: 8 })}</div>
      <canvas class="fx fxB"></canvas>
    </div>
    <div class="layer sC" style="background:radial-gradient(80% 50% at 50% 50%, #2e0b12, #070203)">
      <canvas class="fx fxC"></canvas>
      <div class="abs c-pre f-hind" style="top:540px;font-size:40px;letter-spacing:.04em;color:#c9a36a">শুভ পরিণয়</div>
      <div class="abs c-b foil-wrap" style="top:610px"><span class="foil f-serif" style="font-size:128px;font-weight:800">${T.bride}</span></div>
      <div class="abs c-x f-vibes" style="top:800px;font-size:100px;color:#e9c46a;line-height:1">&amp;</div>
      <div class="abs c-g foil-wrap" style="top:870px"><span class="foil f-serif" style="font-size:128px;font-weight:800">${T.groom}</span></div>
      <div class="abs c-dt foil-wrap" style="top:1100px"><span class="foil f-serif" style="font-size:100px;font-weight:800;letter-spacing:.04em">${bnNum(+dd)} . ${bnNum(mm)} . ${bnNum(yy)}</span></div>
      <div class="abs c-tm f-hind" style="top:1290px;font-size:40px;color:#f7e7c6;font-weight:500">${fmtDate(T.date, { weekday: 'long' })} • ${T.time}</div>
      <div class="flare" style="position:absolute;left:0;top:520px;width:260px;height:960px;background:linear-gradient(90deg,transparent,rgba(255,236,190,.5),transparent);mix-blend-mode:screen"></div>
    </div>
    <div class="layer sD" style="background:radial-gradient(90% 60% at 50% 45%, #3b0d1d, #12040a)">
      <canvas class="fx fxD"></canvas>
      <div class="abs d-t foil-wrap" style="top:540px"><span class="foil f-gal" style="font-size:84px">শুভ লগ্ন আসতে আর বাকি</span></div>
      <div style="position:absolute;left:66px;right:66px;top:760px;display:flex;justify-content:space-between">
        ${['দিন', 'ঘণ্টা', 'মিনিট', 'সেকেন্ড'].map(l => `<div class="d-b" style="width:218px;height:250px;border-radius:30px;background:linear-gradient(180deg,rgba(255,230,180,.15),rgba(255,230,180,.04));border:2px solid rgba(233,196,106,.65);text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.35)">
          <div class="d-n f-baloo" style="font-size:118px;font-weight:800;color:#fff3d6;line-height:1;margin-top:44px">০০</div>
          <div class="f-hind" style="font-size:36px;color:#e9c46a;font-weight:600;margin-top:10px">${l}</div></div>`).join('')}
      </div>
      <div class="abs d-dt f-hind" style="top:1080px;font-size:44px;font-weight:600;color:#f7e7c6">${fmtDate(T.date)}</div>
    </div>
    <div class="layer sE" style="background:radial-gradient(90% 60% at 50% 40%, #3b0d1d, #12040a)">
      <canvas class="fx fxE"></canvas>
      <div class="e-map" style="position:absolute;left:110px;top:330px;width:860px;height:520px;border-radius:40px;overflow:hidden;border:3px solid rgba(233,196,106,.75);box-shadow:0 30px 80px rgba(0,0,0,.5)">${MAP}</div>
      <div class="e-rip" style="position:absolute;left:540px;top:545px;width:0;height:0"></div>
      <div class="e-pin" style="position:absolute;left:480px;top:405px;width:120px;height:150px">${ART.pin()}</div>
      <div class="abs e-v foil-wrap" style="top:880px"><span class="foil f-serif" style="font-size:80px;font-weight:800">${T.venue}</span></div>
      <div class="abs e-a f-hind" style="top:1015px;font-size:40px;color:#f7e7c6">${T.area}</div>
      <div class="e-btns" style="position:absolute;left:90px;right:90px;top:1110px;display:flex;gap:30px">
        <div class="btn" style="flex:1;height:120px;font-size:42px;color:#f7e7c6;border:3px solid rgba(233,196,106,.8)">📍 লোকেশন</div>
        <div class="btn e-b2" style="flex:1;height:120px;position:relative;background:linear-gradient(180deg,#ffe29a,#e0a93a);color:#3a0d12;font-size:46px">
          <div class="e-rs" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">RSVP করুন</div>
          <div class="e-ok" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;border-radius:999px;background:linear-gradient(180deg,#7ee0a1,#2f9e5f);color:#fff">✓ আসছি!</div>
        </div>
      </div>
      <div class="e-tap" style="position:absolute;left:0;top:0;width:96px;height:96px;margin:-48px 0 0 -48px;border-radius:50%;background:rgba(255,255,255,.5);border:4px solid #fff;box-shadow:0 0 30px rgba(255,255,255,.6)"></div>
    </div>
    <div class="flashI flash"></div>
    <div class="lbT" style="position:absolute;left:0;right:0;top:0;height:250px;background:#000"></div>
    <div class="lbB" style="position:absolute;left:0;right:0;bottom:0;height:250px;background:#000"></div>
    <div class="vig"></div>
  </div>`);
  const q = s => $(root, s);
  const cp = mount(root, '.cpi', { outfit: 'wedding' });
  const fxA = new FX(q('.fxA'), [{ type: 'dust', count: 40, size: 12, alpha: .7, start: -1 }]);
  const fxB = new FX(q('.fxB'), [
    { type: 'dust', count: 90, size: 16, alpha: 1, start: -1, color: 'rgba(255,214,150,1)' },
    { type: 'burst', t0: 4.65, x: 540, y: 1120, count: 24, v: 650, life: 2.2, size: 48, sprite: 'heart', colors: ['#ff4d6d', '#ff8fab', '#ffd166'], spreadAng: Math.PI * 1.3, grav: -50, start: 4.6 },
    { type: 'burst', t0: 4.6, x: 540, y: 1150, count: 50, v: 1000, life: 1.6, size: 26, spreadAng: Math.PI * 2, color: 'rgba(255,230,170,1)', start: 4.55 },
  ]);
  const fxC = new FX(q('.fxC'), [{ type: 'dust', count: 80, size: 16, alpha: 1, start: -1 }, { type: 'leak', alpha: .5, start: -1, blobs: [{ x: .15, y: .3, r: .6, c: 'rgba(255,140,60,' }, { x: .9, y: .75, r: .55, c: 'rgba(190,60,120,' }] }]);
  const fxD = new FX(q('.fxD'), [{ type: 'dust', count: 60, size: 14, alpha: .9, start: -1 }, { type: 'bokeh', colors: ['rgba(255,170,90,.4)', 'rgba(200,90,160,.35)'], count: 10, size: 220, alpha: .6, start: -1 }]);
  const fxE = new FX(q('.fxE'), [{ type: 'dust', count: 50, size: 14, alpha: .8, start: -1 }, { type: 'burst', t0: 14.7, x: 772, y: 1170, count: 50, v: 900, life: 1.4, size: 28, spreadAng: Math.PI * 2, color: 'rgba(255,225,150,1)', start: 14.6 }]);
  const [A, B, C, D, Ev, a1, a2, L1, L2, L3, bF, rays, cpw, chw, chd, flash, lbT, lbB] = ['.sA', '.sB', '.sC', '.sD', '.sE', '.a1', '.a2', '.bL1', '.bL2', '.bL3', '.bF', '.rays', '.cpw', '.chw', '.chd', '.flashI', '.lbT', '.lbB'].map(q);
  const [cpre, cb, cx, cg, cdt, ctm, flare] = ['.c-pre', '.c-b', '.c-x', '.c-g', '.c-dt', '.c-tm', '.flare'].map(q);
  const [dt, ddt] = ['.d-t', '.d-dt'].map(q), dbs = $$(root, '.d-b'), dns = $$(root, '.d-n');
  const [emap, epin, erip, ev, ea, ebtn, eok, etap, route] = ['.e-map', '.e-pin', '.e-rip', '.e-v', '.e-a', '.e-btns', '.e-ok', '.e-tap', '.route'].map(q);
  const foils = $$(root, '.foil');
  const cd = T.countdown;
  cue(.25, 'boom'); cue(2.4, 'whoosh', { dur: .8 }); cue(4.0, 'shimmer'); cue(4.7, 'bell');
  cue(7.6, 'impact'); cue(8.35, 'impact', { soft: 1 }); cue(8.9, 'boom');
  cue(10.25, 'whoosh', { dur: .5 }); [11.4, 12.4].forEach(x => cue(x, 'tick', { i: 6 }));
  cue(12.6, 'whoosh', { dur: .5 }); cue(13.05, 'pop'); cue(14.6, 'tap'); cue(14.7, 'shimmer');
  return {
    root, dur: 15.5,
    render(t) {
      foil(foils, t, .4);
      // A — intro
      if (win(A, t, 0, 2.6)) {
        fxA.draw(t);
        show(a1, t, .3, 2.0, { enter: 'track', din: 1.1, dout: .5 });
        show(a2, t, 1.0, 2.0, { enter: 'fade', din: .8, dout: .5, extra: (p, tt) => { p.s = 1 + .02 * tt; } });
      }
      // B — rajbari dolly
      if (win(B, t, 2.4, 7.62)) {
        const lt = t - 2.4, p = E.inOutSine(prog(lt, 0, 5.2));
        B.style.opacity = prog(lt, 0, .5).toFixed(3);
        setT(L1, { s: 1 + 1.1 * p, o: 1 - prog(p, .55, .95) });
        setT(L2, { s: 1 + .42 * p }); setT(L3, { s: 1 + .17 * p }); setT(bF, { s: 1 + .17 * p });
        setT(chw, { s: 1 + .3 * p }); chd.style.transform = `rotate(${(Math.sin(t * .9) * 1.6).toFixed(2)}deg)`;
        setT(cpw, { s: .92 + .12 * p });
        cp.update(t, { leaves: 1 - E.inOutCubic(prog(t, 3.9, 4.7)), blinkG: blink(t, [3.2, 6.1]), blinkB: blink(t, [5.6, 7.2]) });
        setT(rays, { r: t * 6, o: .25 + .75 * E.outCubic(prog(t, 4.0, 4.9)), s: 1 + .1 * Math.sin(t) });
        ART.flicker(B, t);
        fxB.draw(t);
      }
      // C — title card
      if (win(C, t, 7.6, 10.22)) {
        fxC.draw(t);
        show(cpre, t, 7.7, Infinity, { enter: 'track', din: .8 });
        show(cb, t, 7.75, Infinity, { enter: 'slam', din: .45 });
        show(cx, t, 8.2, Infinity, { enter: 'pop', din: .5 });
        show(cg, t, 8.35, Infinity, { enter: 'slam', din: .45 });
        show(cdt, t, 8.9, Infinity, { enter: 'blur', din: .6 });
        show(ctm, t, 9.0, Infinity, { enter: 'up', din: .5, dist: 30 });
        setT(flare, { x: lerp(-300, 1200, E.inOutSine(prog(t, 7.9, 9.1))), r: 0, o: pulse(t, 7.9, 9.1) });
        setT(C, { s: 1 + .03 * prog(t, 7.6, 10.2) });
      }
      // D — countdown
      if (win(D, t, 10.2, 12.62)) {
        fxD.draw(t);
        show(dt, t, 10.3, Infinity, { enter: 'zoom', din: .8 });
        dbs.forEach((n, i) => show(n, t, 10.5 + i * .1, Infinity, { enter: 'up', din: .5 }));
        const r = E.outCubic(prog(t, 10.6, 11.4)), tick = Math.max(0, Math.floor(t - 11.4) + (t >= 11.4 ? 1 : 0));
        let s = cd.s - tick, m = cd.m; if (s < 0) { s += 60; m -= 1; }
        const vals = [Math.round(cd.d * r), Math.round(cd.h * r), Math.round(m * r), t < 11.4 ? Math.round(cd.s * r) : s];
        dns.forEach((n, i) => { n.textContent = bnNum(pad2(vals[i])); });
        show(ddt, t, 11.0, Infinity, { enter: 'up', din: .5, dist: 30 });
      }
      // E — venue, map, RSVP
      if (win(Ev, t, 12.6, 99)) {
        fxE.draw(t);
        Ev.style.opacity = prog(t, 12.6, 12.9).toFixed(3);
        show(emap, t, 12.65, Infinity, { enter: 'zoomin', din: .6 });
        draw([route], E.inOutCubic(prog(t, 12.9, 13.6)));
        const pd = prog(t, 12.95, 13.45);
        show(epin, t, 12.95, Infinity, { enter: 'fade', din: .1, extra: p => { p.y = -380 * (1 - E.outBack(pd)); } });
        const rp = ((t - 13.4) % 1.2 + 1.2) % 1.2;
        erip.innerHTML = t > 13.4 ? `<div style="position:absolute;left:${-60 * (1 + rp * 1.5)}px;top:${-18 * (1 + rp * 1.5)}px;width:${120 * (1 + rp * 1.5)}px;height:${36 * (1 + rp * 1.5)}px;border-radius:50%;border:3px solid rgba(233,196,106,${(1 - rp / 1.2).toFixed(2)})"></div>` : '';
        show(ev, t, 13.3, Infinity, { enter: 'up', din: .6 });
        show(ea, t, 13.5, Infinity, { enter: 'up', din: .6, dist: 30 });
        show(ebtn, t, 13.7, Infinity, { enter: 'up', din: .6 });
        eok.style.opacity = prog(t, 14.65, 14.8).toFixed(3);
        const tp = E.inOutCubic(prog(t, 14.0, 14.55));
        show(etap, t, 14.0, 15.0, { enter: 'fade', din: .2, dout: .3, extra: p => { p.x = lerp(940, 772, tp); p.y = lerp(1480, 1170, tp); p.s = 1 - .25 * pulse(t, 14.5, 14.75); } });
      }
      // global: cut flash + letterbox
      flash.style.opacity = Math.max(pulse(t, 7.45, 7.8), .6 * pulse(t, 10.05, 10.35)).toFixed(3);
      const lb = 250 * (1 - E.inOutCubic(prog(t, 10.0, 10.6)));
      lbT.style.height = lb + 'px'; lbB.style.height = lb + 'px';
    },
  };
};

// =====================================================================
// ₹20,000 — Maharaj: love-story chapters + grand card + wedding website
// =====================================================================
INV.t20000 = (T, cue) => {
  const chap = (n, title, cap, col, tcol, foilT) => `
    <div class="abs ch-l f-hind" style="top:330px;font-size:36px;font-weight:600;letter-spacing:.04em;color:${col}">— অধ্যায় ${n} —</div>
    <div class="abs ch-t ${foilT ? 'foil-wrap' : ''}" style="top:378px">${foilT ? `<span class="foil f-gal" style="font-size:118px">${title}</span>` : `<span class="f-gal" style="font-size:118px;color:${tcol};text-shadow:0 4px 0 rgba(255,255,255,.35)">${title}</span>`}</div>
    <div class="abs ch-c f-serif" style="top:575px;font-size:52px;font-weight:600;color:${col}">${cap}</div>`;
  const root = el(`<div class="scene" style="background:#050403">
    <div class="layer sO">
      <div class="abs o1 f-hind" style="top:880px;font-size:42px;letter-spacing:.02em;color:#d9b45a">${T.bride} ও ${T.groom}-এর</div>
      <div class="abs o2 foil-wrap" style="top:950px"><span class="foil f-gal" style="font-size:96px">ভালোবাসার গল্প</span></div>
    </div>
    <div class="layer sK">
      <div class="layer" style="background:linear-gradient(180deg,#070b26 0%,#1b1840 42%,#4a2347 66%,#2a0f22 100%)"></div>
      <canvas class="fx fxK"></canvas>
      <div class="moon" style="position:absolute;left:800px;top:640px;width:140px;height:140px;border-radius:50%;background:radial-gradient(circle at 40% 40%,#fffbea,#f3dca0 60%,#d9b96a);box-shadow:0 0 90px 34px rgba(255,236,180,.33)"></div>
      <div class="brg" style="position:absolute;left:-40px;top:835px;width:1160px;height:420px">${ART.bridge()}</div>
      <div class="layer" style="top:1196px;height:724px;background:linear-gradient(180deg,rgba(14,18,50,.65),#05060f)"></div>
      <canvas class="fx fxK2"></canvas>
      <div class="cpw" style="position:absolute;left:190px;top:900px;width:700px;height:813px"><div class="cpi cK" style="width:100%;height:100%"></div></div>
      ${chap('১', 'প্রথম দেখা', 'এক শহর, দুটো মন…', '#e9c46a', '', true)}
    </div>
    <div class="layer sY">
      <div class="layer" style="background:radial-gradient(90% 62% at 50% 48%, #ffe27a 0%, #f7b500 45%, #d77a00 100%)"></div>
      <canvas class="fx fxY"></canvas>
      <div class="cpw" style="position:absolute;left:190px;top:900px;width:700px;height:813px"><div class="cpi cY" style="width:100%;height:100%"></div></div>
      <canvas class="fx fxY2"></canvas>
      ${chap('২', 'গায়ে হলুদ', 'হলুদের রঙে রাঙা মন', '#8a1010', '#a5121c', false)}
    </div>
    <div class="layer sS">
      <div class="layer" style="background:radial-gradient(110% 75% at 50% 55%, #c8192b 0%, #8d0e1b 45%, #3d040c 100%)"></div>
      <div class="mand" style="position:absolute;left:-110px;top:420px;width:1300px;height:1300px;opacity:.3">${ART.mandala({ color: '#f6cf78', sw: 2 })}</div>
      <div class="rays" style="position:absolute;left:40px;top:620px;width:1000px;height:1000px;border-radius:50%;background:repeating-conic-gradient(from 0deg, rgba(255,224,160,.3) 0deg 5deg, rgba(255,224,160,0) 5deg 15deg);-webkit-mask:radial-gradient(circle,#000 0%,transparent 62%);mask:radial-gradient(circle,#000 0%,transparent 62%);mix-blend-mode:screen"></div>
      <div class="cpw" style="position:absolute;left:190px;top:900px;width:700px;height:813px"><div class="cpi cS" style="width:100%;height:100%"></div></div>
      <canvas class="fx fxS"></canvas>
      ${chap('৩', 'শুভদৃষ্টি', 'চার চোখের মিলন', '#ffe6a8', '', true)}
    </div>
    <div class="layer sG" style="background:radial-gradient(90% 60% at 50% 45%, #2a1f0f 0%, #0f0a05 65%, #050403 100%)">
      <canvas class="fx fxG"></canvas>
      <div class="layer gc">
        <div class="layer gfr">${ART.frame({ inset: 58, c: '#d9b45a', g: '#8a6420' })}</div>
        <div class="g-bf" style="position:absolute;left:0;top:0;width:190px;height:165px;margin:-82px 0 0 -95px"></div>
        <div class="abs g-ti foil-wrap" style="top:505px"><span class="foil f-gal" style="font-size:150px">শুভ বিবাহ</span></div>
        <div class="abs g-b foil-wrap" style="top:735px"><span class="foil f-serif" style="font-size:116px;font-weight:800">${T.bride}</span></div>
        <div class="abs g-x f-vibes" style="top:905px;font-size:96px;color:#e9c46a;line-height:1">&amp;</div>
        <div class="abs g-g foil-wrap" style="top:965px"><span class="foil f-serif" style="font-size:116px;font-weight:800">${T.groom}</span></div>
        <div class="abs g-dt f-hind" style="top:1170px;font-size:48px;font-weight:600;color:#f7e7c6">${fmtDate(T.date)}</div>
        <div class="abs g-vn f-hind" style="top:1240px;font-size:38px;color:#e9c46a">${T.time} • ${T.venue}, ${T.area}</div>
      </div>
      <div class="abs g-wc foil-wrap" style="top:300px"><span class="foil f-gal" style="font-size:74px">নিজস্ব বিয়ের ওয়েবসাইট</span></div>
      <div class="ph" style="position:absolute;left:285px;top:430px;width:510px;height:1040px;border-radius:72px;background:#0b0b0b;box-shadow:0 0 0 3px #6a5630,0 50px 120px rgba(0,0,0,.75);padding:18px">
        <div style="position:relative;width:100%;height:100%;border-radius:56px;overflow:hidden;background:linear-gradient(180deg,#3a0c14,#14040a)">
          <div style="position:absolute;left:50%;top:14px;width:120px;height:30px;margin-left:-60px;border-radius:20px;background:#000"></div>
          <div class="f-hind" style="position:absolute;left:24px;right:24px;top:60px;height:46px;border-radius:23px;background:rgba(255,255,255,.1);color:#e8dcc4;font-size:19px;display:flex;align-items:center;justify-content:center;gap:8px">🔒 ${T.site}</div>
          <div class="abs" style="top:120px"><span class="foil f-gal" style="font-size:58px">শুভ বিবাহ</span></div>
          <div class="ph-cp" style="position:absolute;left:92px;top:205px;width:290px;height:337px"></div>
          <div class="abs f-serif" style="top:555px;font-size:40px;font-weight:800;color:#ffe6a8">${T.bride} ও ${T.groom}</div>
          <div class="abs f-hind" style="top:615px;font-size:24px;color:#e9c46a">${fmtDate(T.date)}</div>
          <div class="abs" style="top:665px"><span class="chip" style="font-size:22px;padding:8px 22px;background:rgba(233,196,106,.15);color:#ffe6a8;border:1.5px solid rgba(233,196,106,.6)">⏳ আর ৮৫ দিন বাকি</span></div>
          <div class="ph-btns" style="position:absolute;left:40px;right:40px;top:760px">
            <div class="btn ph-yes" style="width:100%;height:84px;font-size:32px;background:linear-gradient(180deg,#ffe29a,#e0a93a);color:#3a0d12;position:relative">
              <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">✓ হ্যাঁ, আসছি!</div>
              <div class="ph-ok" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;border-radius:999px;background:linear-gradient(180deg,#7ee0a1,#2f9e5f);color:#fff;font-size:28px">ধন্যবাদ! দেখা হবে বিয়েতে</div>
            </div>
            <div class="btn" style="width:100%;height:76px;margin-top:18px;font-size:28px;color:#e8dcc4;border:2px solid rgba(233,196,106,.6)">আসতে পারছি না</div>
          </div>
        </div>
      </div>
      <div class="g-tap" style="position:absolute;left:0;top:0;width:90px;height:90px;margin:-45px 0 0 -45px;border-radius:50%;background:rgba(255,255,255,.5);border:4px solid #fff;box-shadow:0 0 30px rgba(255,255,255,.6)"></div>
    </div>
    <div class="flashI flash"></div>
    <div class="vig"></div>
  </div>`);
  const q = s => $(root, s);
  const cK = mount(root, '.cK', { outfit: 'casual' }), cY = mount(root, '.cY', { outfit: 'holud' }), cS = mount(root, '.cS', { outfit: 'wedding' });
  const cPh = mount(root, '.ph-cp', { outfit: 'wedding' });
  const bf = ART.butterfly({ c1: '#f6d77e', c2: '#b07d24', gold: '#fff3c4', body: '#4a2a08' }); q('.g-bf').appendChild(bf.el);
  const mand = ART.mandalaCtl(q('.sS')), frame = ART.frameCtl(q('.gfr'));
  const brDr = $$(q('.brg'), '.dr'), brLt = $$(q('.brg'), '.fi');
  const [O, K, Y, S, G, o1, o2, md, flash] = ['.sO', '.sK', '.sY', '.sS', '.sG', '.o1', '.o2', '.mand', '.flashI'].map(q);
  const chs = { K, Y, S };
  const fxK = new FX(q('.fxK'), [{ type: 'stars', count: 140, h: 900, start: -1 }]);
  const fxK2 = new FX(q('.fxK2'), [{ type: 'shimmer', y: 1210, h: 520, count: 80, start: .9, color: '#f3d27a' },
    { type: 'burst', t0: 3.25, x: 540, y: 1160, count: 18, v: 520, life: 2.2, size: 54, sprite: 'heart', colors: ['#ff4d6d', '#ff8fab'], spreadAng: Math.PI * .9, grav: -40, start: 3.2 }]);
  const yRng = rng(77);
  const toran = Array.from({ length: 9 }, (_, i) => ({ x: 60 + i * 120, L: 120 + Math.abs(i - 4) * 48, ph: yRng() * 6 }));
  const fxY = new FX(q('.fxY'), [{ type: 'petals', start: 5.0, count: 26, speed: 120, spread: 1.5, size: 30, kinds: ['marigold'], colors: ['#ff8c00', '#ffb703', '#e85d04'], prefill: true }]);
  const fxY2 = new FX(q('.fxY2'), [
    { type: 'burst', t0: 6.6, x: 540, y: 1150, count: 90, v: 1300, life: 1.6, size: 60, sprite: 'powder', colors: ['#ffd60a', '#ffc300', '#ffe066', '#f9a602'], spreadAng: Math.PI * 2, drag: 2.4, start: 6.55 },
    { type: 'petals', start: 5.0, count: 16, speed: 170, spread: 1.2, size: 36, kinds: ['marigold'], colors: ['#ff8c00', '#ffb703'], prefill: true },
  ]);
  const fxS = new FX(q('.fxS'), [
    { type: 'dust', count: 70, size: 16, alpha: 1, start: -1 },
    { type: 'petals', start: 10.5, count: 40, speed: 200, spread: 1.6, size: 32, kinds: ['rose', 'marigold'], colors: ['#e5384f', '#ff9f1c', '#ffd166'] },
    { type: 'burst', t0: 10.65, x: 540, y: 1180, count: 26, v: 700, life: 2.2, size: 52, sprite: 'heart', colors: ['#ff4d6d', '#ff8fab', '#ffd166'], spreadAng: Math.PI * 1.3, grav: -60, start: 10.6 },
    { type: 'burst', t0: 10.6, x: 540, y: 1200, count: 50, v: 1000, life: 1.5, size: 26, spreadAng: Math.PI * 2, color: 'rgba(255,230,170,1)', start: 10.55 },
  ]);
  const fxG = new FX(q('.fxG'), [{ type: 'dust', count: 90, size: 16, alpha: 1, start: -1 }, { type: 'burst', t0: 18.15, x: 540, y: 1235, count: 26, v: 650, life: 1.8, size: 46, sprite: 'heart', colors: ['#ff4d6d', '#ffd166', '#ff8fab'], spreadAng: Math.PI * 1.2, grav: -40, start: 18.1 }]);
  const gq = ['.g-ti', '.g-b', '.g-x', '.g-g', '.g-dt', '.g-vn'].map(q), gc = q('.gc'), gwc = q('.g-wc'), ph = q('.ph'), phok = q('.ph-ok'), gtap = q('.g-tap'), gbf = q('.g-bf');
  const foils = $$(root, '.foil');
  cue(.1, 'boom', { soft: 1 }); cue(1.0, 'whoosh', { dur: .6, soft: 1 }); cue(3.25, 'shimmer');
  cue(5.05, 'whoosh', { dur: .4 }); cue(6.6, 'impact', { soft: 1 }); cue(8.85, 'riser', { dur: .25 }); cue(9.0, 'impact');
  cue(9.9, 'shimmer'); cue(10.6, 'bell'); cue(12.9, 'whoosh', { dur: .6 }); cue(13.9, 'bell'); cue(14.4, 'impact', { soft: 1 }); cue(14.9, 'impact', { soft: 1 });
  cue(16.3, 'whoosh', { dur: .6 }); cue(18.1, 'tap'); cue(18.15, 'shimmer');
  const chapAnim = (L, t, a) => {
    const [l, ti, c] = $$(L, '.ch-l,.ch-t,.ch-c');
    show(l, t, a + .1, Infinity, { enter: 'track', din: .6 });
    show(ti, t, a + .25, Infinity, { enter: 'zoom', din: .8 });
    show(c, t, a + 2.2, Infinity, { enter: 'up', din: .7, dist: 30 });
  };
  return {
    root, dur: 19.5,
    render(t) {
      foil(foils, t, .4);
      if (win(O, t, 0, 1.05)) { show(o1, t, .05, .75, { enter: 'track', din: .5, dout: .25 }); show(o2, t, .2, .75, { enter: 'blur', din: .5, dout: .25 }); }
      // Chapter 1 — Kolkata night, Howrah bridge
      if (win(K, t, .9, 5.45)) {
        K.style.opacity = prog(t, .9, 1.2).toFixed(3);
        const wp = prog(t, 5.05, 5.45); setT(K, { x: -1080 * E.inCubic(wp), blur: 20 * wp, o: prog(t, .9, 1.2) });
        fxK.draw(t); fxK2.draw(t);
        draw(brDr, E.inOutCubic(prog(t, 1.0, 2.8))); fadeNodes(brLt, prog(t, 2.5, 3.0));
        const wk = E.outCubic(prog(t, 1.2, 3.0));
        cK.update(t, { walkG: lerp(-430, 0, wk), walkB: lerp(430, 0, wk), walking: t > 1.2 && t < 2.9, blinkG: blink(t, [3.5]), blinkB: blink(t, [4.2]), leanG: 3 * pulse(t, 3.0, 4.6), leanB: -3 * pulse(t, 3.0, 4.6) });
        chapAnim(K, t, .9);
      }
      // Chapter 2 — Gaye Holud
      if (win(Y, t, 5.05, 9.0)) {
        const wp = 1 - prog(t, 5.05, 5.45); setT(Y, { x: 1080 * E.outCubic(wp) * (wp > 0 ? 1 : 0), blur: 20 * wp });
        fxY.draw(t);
        const g = fxY.g; // marigold toran drawn on top of petals layer
        toran.forEach((s, i) => {
          const a = Math.sin(t * 1.6 + s.ph) * .05;
          for (let k = 0; k <= s.L; k += 22) {
            const x = s.x + Math.sin(a) * k, y = Math.cos(a) * k - 6;
            g.globalAlpha = 1; g.fillStyle = (k / 22) % 2 ? '#ffb703' : '#f77f00'; g.beginPath(); g.arc(x, y, 14, 0, 6.28); g.fill();
            g.fillStyle = 'rgba(120,40,0,.25)'; g.beginPath(); g.arc(x, y, 5, 0, 6.28); g.fill();
          }
          g.fillStyle = '#2d6a2e'; g.beginPath(); g.moveTo(s.x + 60, 0); g.quadraticCurveTo(s.x + 70, 46, s.x + 60, 70); g.quadraticCurveTo(s.x + 50, 46, s.x + 60, 0); g.fill();
        });
        fxY2.draw(t);
        cY.update(t, { blinkG: blink(t, [6.2, 8.1]), blinkB: blink(t, [7.0, 8.5]) });
        chapAnim(Y, t, 5.15);
      }
      // Chapter 3 — Shubho Drishti
      if (win(S, t, 9.0, 13.25)) {
        S.style.opacity = (1 - prog(t, 12.9, 13.25)).toFixed(3);
        mand(E.outCubic(prog(t, 9.0, 11.0))); md.style.transform = `rotate(${(t * 3).toFixed(2)}deg)`;
        setT(q('.sS .rays'), { r: t * 6, o: .2 + .8 * E.outCubic(prog(t, 10.1, 10.9)) });
        cS.update(t, { leaves: 1 - E.inOutCubic(prog(t, 9.95, 10.75)), blinkG: blink(t, [9.6, 11.9]), blinkB: blink(t, [11.4, 12.6]) });
        fxS.draw(t);
        chapAnim(S, t, 9.0);
        setT(q('.sS .cpw'), { s: 1 + .05 * E.inOutSine(prog(t, 9.0, 13.0)) });
      }
      // Grand card + wedding website
      if (win(G, t, 12.9, 99)) {
        G.style.opacity = prog(t, 12.95, 13.3).toFixed(3);
        fxG.draw(t);
        frame(E.outCubic(prog(t, 13.0, 14.3)), E.outCubic(prog(t, 13.4, 14.8)));
        const fp = E.inOutSine(prog(t, 13.2, 14.5));
        setT(gbf, { x: lerp(1180, 540, fp), y: lerp(1500, 395, fp) + (fp >= 1 ? Math.sin(t * 2.2) * 8 : 0), r: lerp(-30, 0, fp) + Math.sin(t * 1.3) * 3, o: prog(t, 13.2, 13.4) });
        bf.flap(t, fp < 1 ? 22 : 7, fp < 1 ? .15 : .45);
        const enters = [[13.9, 'zoom'], [14.4, 'slam'], [14.7, 'pop'], [14.9, 'slam'], [15.4, 'up'], [15.7, 'up']];
        gq.forEach((n, i) => show(n, t, enters[i][0], Infinity, { enter: enters[i][1], din: enters[i][1] === 'slam' ? .45 : .8, dist: 30 }));
        const wp = E.inOutCubic(prog(t, 16.3, 17.0));
        setT(gc, { s: lerp(1, .92, wp), o: lerp(1, .12, wp), blur: 10 * wp });
        show(gwc, t, 16.45, Infinity, { enter: 'zoom', din: .7 });
        show(ph, t, 16.3, Infinity, { enter: 'fade', din: .2, extra: p => { p.y = lerp(1500, 0, wp); } });
        cPh.update(t, { leaves: 0, blinkG: blink(t, [17.4]), blinkB: blink(t, [18.6]) });
        const tp = E.inOutCubic(prog(t, 17.5, 18.0));
        show(gtap, t, 17.5, 18.6, { enter: 'fade', din: .2, dout: .3, extra: p => { p.x = lerp(930, 540, tp); p.y = lerp(1620, 1250, tp); p.s = 1 - .25 * pulse(t, 17.95, 18.2); } });
        phok.style.opacity = prog(t, 18.1, 18.25).toFixed(3);
      }
      flash.style.opacity = Math.max(pulse(t, 8.85, 9.2), .5 * pulse(t, 10.5, 10.8)).toFixed(3);
    },
  };
};

window.INV = INV;
})();
