// Vector art: Bengali couple avatar, prajapati butterfly, alpana mandala, kolka corners, rajbari arches, etc.
(() => {
const ART = {};
let UID = 0; const uid = p => p + (++UID);
const GOLD = '#e6b84f';

// ---------- Prajapati butterfly ----------
ART.butterfly = (o = {}) => {
  const c1 = o.c1 || '#d01c2a', c2 = o.c2 || '#7a0b12', g = o.gold || '#f0c869', body = o.body || '#3b1208', id = uid('bf');
  const wing = s => {
    const m = v => v * s;
    return `<path d="M0,-8 C${m(25)},-78 ${m(104)},-90 ${m(100)},-38 C${m(97)},-4 ${m(56)},9 0,6 Z" fill="url(#${id})" stroke="${g}" stroke-width="3.5"/>
    <path d="M0,8 C${m(46)},10 ${m(88)},30 ${m(72)},68 C${m(56)},94 ${m(14)},70 0,18 Z" fill="url(#${id})" stroke="${g}" stroke-width="3.5"/>
    <path d="M${m(8)},-6 C${m(30)},-52 ${m(72)},-64 ${m(82)},-40" stroke="${g}" stroke-width="2" fill="none" opacity=".85"/>
    <path d="M${m(6)},14 C${m(30)},22 ${m(56)},40 ${m(52)},62" stroke="${g}" stroke-width="2" fill="none" opacity=".85"/>
    <circle cx="${m(64)}" cy="-38" r="13" fill="none" stroke="${g}" stroke-width="2.6"/><circle cx="${m(64)}" cy="-38" r="5.5" fill="${g}"/>
    <circle cx="${m(46)}" cy="46" r="8" fill="none" stroke="${g}" stroke-width="2.2"/><circle cx="${m(46)}" cy="46" r="3" fill="${g}"/>
    ${[0, 1, 2, 3].map(i => `<circle cx="${m(28 + i * 13)}" cy="${-12 - i * 4}" r="2.6" fill="#fff3d6"/>`).join('')}
    ${[0, 1, 2].map(i => `<circle cx="${m(22 + i * 10)}" cy="${26 + i * 7}" r="2.2" fill="#fff3d6"/>`).join('')}`;
  };
  const node = el(`<svg viewBox="-115 -100 230 200" width="100%" height="100%" style="overflow:visible">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
    <g class="wl">${wing(-1)}</g><g class="wr">${wing(1)}</g>
    <ellipse cx="0" cy="4" rx="6.5" ry="34" fill="${body}"/><circle cx="0" cy="-34" r="8.5" fill="${body}"/>
    <path d="M-3,-40 C-12,-62 -22,-72 -32,-78" stroke="${body}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-32" cy="-78" r="4.5" fill="${g}"/>
    <path d="M3,-40 C12,-62 22,-72 32,-78" stroke="${body}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="32" cy="-78" r="4.5" fill="${g}"/>
  </svg>`);
  const wl = $(node, '.wl'), wr = $(node, '.wr');
  return { el: node, flap(t, speed = 12, min = .2) { const k = min + (1 - min) * (0.5 + 0.5 * Math.cos(t * speed)); wl.setAttribute('transform', `scale(${k.toFixed(3)},1)`); wr.setAttribute('transform', `scale(${k.toFixed(3)},1)`); } };
};

// ---------- Alpana / mandala ----------
ART.mandala = (o = {}) => {
  const c = o.color || GOLD, sw = o.sw || 2.4;
  const petal = (r0, r1, w) => `M0,${-r0} C${w},${-(r0 + (r1 - r0) * .35)} ${w * .55},${-(r1 - (r1 - r0) * .08)} 0,${-r1} C${-w * .55},${-(r1 - (r1 - r0) * .08)} ${-w},${-(r0 + (r1 - r0) * .35)} 0,${-r0} Z`;
  const rot = (n, fn, off = 0) => Array.from({ length: n }, (_, k) => `<g transform="rotate(${k * 360 / n + off})">${fn(k)}</g>`).join('');
  const P = d => `<path d="${d}" pathLength="1" class="dr"/>`;
  const C = r => `<circle r="${r}" pathLength="1" class="dr"/>`;
  const D = (n, r, rr, off = 0) => rot(n, () => `<circle cy="${-r}" r="${rr}" class="fi" fill="${c}" stroke="none"/>`, off);
  const rings = [
    rot(8, () => P(petal(10, 54, 20))) + C(16) + `<circle r="6" class="fi" fill="${c}" stroke="none"/>`,
    C(62) + C(70),
    rot(16, () => P(petal(76, 142, 24)) + P(petal(88, 126, 10))),
    D(32, 154, 3.6) + C(164),
    rot(24, () => P(petal(168, 238, 15)), 7.5),
    C(248) + D(48, 258, 3),
    rot(36, () => `<circle cy="-276" r="10" pathLength="1" class="dr"/>`),
    rot(12, () => P(petal(292, 388, 48)) + P(petal(306, 368, 22)) + `<circle cy="-402" r="5.5" class="fi" fill="${c}" stroke="none"/>`, 15),
    C(414) + D(72, 424, 2.6) + C(434),
  ];
  return `<svg viewBox="-440 -440 880 880" width="100%" height="100%" style="overflow:visible"><g fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round">${rings.map((r, i) => `<g class="mr">${r}</g>`).join('')}</g></svg>`;
};
ART.mandalaCtl = root => {
  const rings = $$(root, '.mr').map(g => ({ dr: $$(g, '.dr'), fi: $$(g, '.fi') }));
  return p => rings.forEach((r, i) => { const n = rings.length, a = i / n * .7, q = prog(p, a, a + .3); draw(r.dr, q); fadeNodes(r.fi, q); });
};

// ---------- Kolka (paisley) & corners ----------
ART.kolka = (fill, stroke) => `<g>
  <path d="M0,60 C-40,60 -56,16 -36,-20 C-21,-46 9,-56 25,-82 C41,-60 51,-20 39,14 C31,42 18,60 0,60 Z" fill="${fill}" class="fi"/>
  <path d="M0,60 C-40,60 -56,16 -36,-20 C-21,-46 9,-56 25,-82 C41,-60 51,-20 39,14 C31,42 18,60 0,60 Z" fill="none" stroke="${stroke}" stroke-width="3" pathLength="1" class="dr"/>
  <path d="M2,44 C-24,44 -34,14 -20,-8 C-11,-24 6,-30 15,-46 C24,-32 29,-10 22,10 C17,28 10,44 2,44 Z" fill="none" stroke="${stroke}" stroke-width="2.4" pathLength="1" class="dr"/>
  <circle cx="0" cy="20" r="9" fill="${stroke}" class="fi"/>
</g>`;
ART.corner = (c, g) => {
  const q = t => { const a = [30, 230], b = [30, 30], d = [230, 30]; const u = 1 - t; return [u * u * a[0] + 2 * u * t * b[0] + t * t * d[0], u * u * a[1] + 2 * u * t * b[1] + t * t * d[1]]; };
  const dots = [.12, .24, .76, .88].map(t => { const [x, y] = q(t); return `<circle cx="${x}" cy="${y}" r="4.5" fill="${g}" class="fi"/>`; }).join('');
  return `<g fill="none" stroke-linecap="round">
    <path d="M30,250 Q30,30 250,30" stroke="${c}" stroke-width="3.5" pathLength="1" class="dr"/>
    <path d="M52,190 Q52,52 190,52" stroke="${g}" stroke-width="2" pathLength="1" class="dr"/>
    <g transform="translate(118,118) rotate(-45) scale(.62)">${ART.kolka(c, g)}</g>
    ${dots}
    <path d="M30,30 m0,0 c20,8 30,20 34,34 c-14,-4 -26,-14 -34,-34z" fill="${g}" class="fi"/>
  </g>`;
};
ART.frame = (o = {}) => {
  const w = o.w || 1080, h = o.h || 1920, i = o.inset ?? 56, c = o.c || '#b3121b', g = o.g || '#c9973f';
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;left:0;top:0">
    <g class="fr1" fill="none">
      <rect x="${i}" y="${i}" width="${w - 2 * i}" height="${h - 2 * i}" stroke="${c}" stroke-width="5" pathLength="1" class="dr"/>
      <rect x="${i + 16}" y="${i + 16}" width="${w - 2 * i - 32}" height="${h - 2 * i - 32}" stroke="${g}" stroke-width="2" pathLength="1" class="dr"/>
    </g>
    <g class="fr2">
      <g transform="translate(${i},${i})">${ART.corner(c, g)}</g>
      <g transform="translate(${w - i},${i}) scale(-1,1)">${ART.corner(c, g)}</g>
      <g transform="translate(${i},${h - i}) scale(1,-1)">${ART.corner(c, g)}</g>
      <g transform="translate(${w - i},${h - i}) scale(-1,-1)">${ART.corner(c, g)}</g>
    </g></svg>`;
};
ART.frameCtl = root => { const a = $$(root, '.fr1 .dr'), b = $$(root, '.fr2 .dr'), f = $$(root, '.fr2 .fi'); return (p1, p2) => { draw(a, p1); draw(b, p2); fadeNodes(f, prog(p2, .5, 1)); }; };
ART.divider = (w = 520, c = '#b3121b', g = '#c9973f') => `<svg width="${w}" height="44" viewBox="${-w / 2} -22 ${w} 44" style="overflow:visible">
  <path d="M${-w / 2},0 L-46,0" stroke="${c}" stroke-width="2.5"/><path d="M46,0 L${w / 2},0" stroke="${c}" stroke-width="2.5"/>
  <path d="M-28,0 L0,-16 L28,0 L0,16 Z" fill="${g}" stroke="${c}" stroke-width="2"/><circle r="5" fill="${c}"/>
  <circle cx="-40" r="4" fill="${g}"/><circle cx="40" r="4" fill="${g}"/><circle cx="${-w / 2}" r="4" fill="${c}"/><circle cx="${w / 2}" r="4" fill="${c}"/>
</svg>`;

// ---------- Bengali bride & groom avatar ----------
const OUTFITS = {
  wedding: { kurta: '#f4e4c1', kurtaD: '#d6bd8a', shawl: '#8c1c2b', shawlB: GOLD, dhoti: '#fbf8f0', dhotiB: '#c1121f', topor: true,
    saree: '#c4141f', sareeD: '#8f0d17', border: GOLD, veil: '#b3121c', mukut: true, garland: true, chandan: true, leaves: true },
  casual: { kurta: '#3a5a9e', kurtaD: '#273f73', shawl: null, dhoti: '#f3efe6', dhotiB: '#3a5a9e', topor: false,
    saree: '#e25a84', sareeD: '#b53c64', border: '#f6c453', veil: null, mukut: false, garland: false, chandan: false, leaves: false, flowers: true },
  holud: { kurta: '#f6b900', kurtaD: '#cf9600', shawl: null, dhoti: '#fff6dc', dhotiB: '#e0751b', topor: false,
    saree: '#f7c400', sareeD: '#d79c00', border: '#d62828', veil: null, mukut: false, garland: true, chandan: false, leaves: false, flowers: true },
};
ART.couple = (o = {}) => {
  const P = OUTFITS[o.outfit || 'wedding'];
  const skG = '#e7b088', skB = '#f2c6a1', skD = '#c7865e', ln = '#4a2216', hair = '#1d1210', gold = '#e8b94f';
  const S = `stroke="${ln}" stroke-width="3" stroke-linejoin="round"`;
  // garland flowers along a quadratic curve
  const garland = (p0, p1, p2, n, cols) => Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1), u = 1 - t, x = u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], y = u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1];
    const c = cols[i % cols.length];
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9.5" fill="${c}" stroke="${ln}" stroke-width="1.6"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="#f2c94c"/>`;
  }).join('');
  const eye = (cx, cy, cls, lashes) => `<g class="${cls}">
    <ellipse cx="${cx}" cy="${cy}" rx="10.5" ry="13.5" fill="#2a1712"/>
    <circle cx="${cx + 3.5}" cy="${cy - 5}" r="4.2" fill="#fff"/><circle cx="${cx - 3.5}" cy="${cy + 5}" r="2" fill="#fff"/>
    ${lashes ? `<path d="M${cx - 11},${cy - 6} Q${cx},${cy - 19} ${cx + 11},${cy - 6}" stroke="#1a0d0a" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <path d="M${cx + lashes * 10},${cy - 8} l${lashes * 8},-6 M${cx + lashes * 6},${cy - 12} l${lashes * 6},-8" stroke="#1a0d0a" stroke-width="2.6" stroke-linecap="round"/>` : ''}
  </g>`;
  const arcDots = (cx, cy, r, a0, a1, n, rr, col) => Array.from({ length: n }, (_, i) => {
    const a = (a0 + (a1 - a0) * i / (n - 1)) * Math.PI / 180;
    return `<circle cx="${(cx + r * Math.cos(a)).toFixed(1)}" cy="${(cy + r * Math.sin(a)).toFixed(1)}" r="${rr}" fill="${col}"/>`;
  }).join('');
  const leaf = cls => `<g class="${cls}"><path d="M0,-52 C26,-32 46,-6 39,20 C33,40 13,46 0,36 C-13,46 -33,40 -39,20 C-46,-6 -26,-32 0,-52 Z" fill="#3f9142" stroke="#1f5a24" stroke-width="3"/>
    <path d="M0,34 L0,-44 M0,-8 C10,-14 18,-12 26,-4 M0,-8 C-10,-14 -18,-12 -26,-4 M0,12 C10,6 20,8 28,16 M0,12 C-10,6 -20,8 -28,16 M0,-26 C7,-30 12,-29 16,-24 M0,-26 C-7,-30 -12,-29 -16,-24" stroke="#bfe3a0" stroke-width="2" fill="none" opacity=".75"/>
    <path d="M0,36 L0,50" stroke="#1f5a24" stroke-width="4" stroke-linecap="round"/></g>`;

  const groom = `<g class="G">
    <ellipse cx="200" cy="690" rx="110" ry="14" fill="#000" opacity=".18"/>
    <ellipse cx="174" cy="676" rx="25" ry="10" fill="#5a2e1b"/><ellipse cx="226" cy="676" rx="25" ry="10" fill="#5a2e1b"/>
    <path d="M126,552 Q200,566 274,552 L286,660 Q200,676 114,660 Z" fill="${P.dhoti}" ${S}/>
    <path d="M116,650 Q200,666 284,650" stroke="${P.dhotiB}" stroke-width="8" fill="none"/>
    <path d="M198,568 L193,664 M207,568 L212,664" stroke="#00000022" stroke-width="3"/>
    <path d="M146,398 Q108,432 110,512 Q110,532 128,532 Q144,532 146,512 L158,424 Z" fill="${P.kurta}" ${S}/>
    <path d="M254,398 Q292,432 290,512 Q290,532 272,532 Q256,532 254,512 L242,424 Z" fill="${P.kurta}" ${S}/>
    <circle cx="128" cy="536" r="15" fill="${skG}" ${S}/><circle cx="272" cy="536" r="15" fill="${skG}" ${S}/>
    <path d="M142,386 Q200,372 258,386 L276,560 Q200,574 124,560 Z" fill="${P.kurta}" ${S}/>
    <path d="M200,394 L200,520" stroke="${P.kurtaD}" stroke-width="3"/>
    <circle cx="200" cy="412" r="3.5" fill="${gold}"/><circle cx="200" cy="440" r="3.5" fill="${gold}"/><circle cx="200" cy="468" r="3.5" fill="${gold}"/>
    <path d="M128,548 Q200,562 272,548" stroke="${P.kurtaD}" stroke-width="3" fill="none"/>
    ${P.shawl ? `<path d="M140,392 C162,380 182,384 192,396 L278,526 C272,540 264,548 254,552 L148,432 Z" fill="${P.shawl}" ${S}/>
      <path d="M192,398 L276,524" stroke="${P.shawlB}" stroke-width="6"/><path d="M150,432 L252,550" stroke="${P.shawlB}" stroke-width="6"/>
      ${[0, 1, 2, 3, 4].map(i => `<circle cx="${178 + i * 19}" cy="${430 + i * 23}" r="3" fill="${P.shawlB}"/>`).join('')}` : ''}
    ${P.garland ? garland([156, 386], [200, 540], [244, 386], 15, o.outfit === 'holud' ? ['#ff9f1c', '#ffd166'] : ['#fffdf5', '#d62839']) : ''}
    <path d="M184,360 L184,388 Q200,396 216,388 L216,360 Z" fill="${skD}"/>
    <circle cx="117" cy="300" r="15" fill="${skG}" ${S}/><circle cx="283" cy="300" r="15" fill="${skG}" ${S}/>
    <circle cx="200" cy="290" r="84" fill="${skG}" ${S}/>
    ${P.topor
      ? `<path d="M117,302 C110,250 140,214 170,208 L230,208 C260,214 290,250 283,302 C278,276 266,258 248,252 L152,252 C134,258 122,276 117,302 Z" fill="${hair}"/>
         <g class="topor">
          <path d="M118,240 C128,182 166,108 192,40 Q200,22 208,40 C234,108 272,182 282,240 Q200,256 118,240 Z" fill="#fbf6ea" stroke="#b08a3a" stroke-width="3"/>
          <path d="M122,226 Q200,244 278,226" stroke="#c9a24a" stroke-width="5" fill="none"/>
          ${Array.from({ length: 9 }, (_, i) => { const x = 134 + i * 15; const y = 214 + 6 * (1 - Math.pow((x + 7 - 200) / 66, 2)); return `<path d="M${x},${y.toFixed(1)} q7.5,11 15,0" stroke="#c9a24a" stroke-width="2.2" fill="none"/>`; }).join('')}
          <path d="M141,186 Q200,200 259,186" stroke="#c9a24a" stroke-width="3" fill="none"/>
          <path d="M156,146 Q200,157 244,146" stroke="#c9a24a" stroke-width="3" fill="none"/>
          <path d="M171,104 Q200,111 229,104" stroke="#c9a24a" stroke-width="2.5" fill="none"/>
          ${[66, 88, 112, 136, 162, 188].map(y => `<path d="M200,${y - 9} L206,${y} L200,${y + 9} L194,${y} Z" fill="${gold}"/>`).join('')}
          ${[150, 165, 235, 250].map((x, i) => `<circle cx="${x}" cy="${i % 2 ? 168 : 170}" r="3.2" fill="#d62839"/>`).join('')}
          <circle cx="200" cy="30" r="7" fill="${gold}"/>
          <circle cx="200" cy="236" r="7.5" fill="#d62839" stroke="${gold}" stroke-width="2"/>
         </g>`
      : `<path d="M114,300 C102,230 146,194 200,194 C254,194 298,230 286,300 C282,268 266,244 240,238 C226,256 186,262 164,248 C144,254 124,270 114,300 Z" fill="${hair}"/>`}
    <ellipse cx="158" cy="330" rx="15" ry="9" fill="#ff6f6f" opacity=".32"/><ellipse cx="242" cy="330" rx="15" ry="9" fill="#ff6f6f" opacity=".32"/>
    ${eye(170, 304, 'eG1', 0)}${eye(230, 304, 'eG2', 0)}
    <path d="M154,280 Q170,271 186,279" stroke="#2a1712" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path d="M214,279 Q230,271 246,280" stroke="#2a1712" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path d="M198,316 Q203,323 197,326" stroke="${skD}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M182,338 Q200,354 218,338 Q200,346 182,338 Z" fill="#8a2b24" stroke="#6a1f1a" stroke-width="2" stroke-linejoin="round"/>
    ${P.chandan ? `<circle cx="200" cy="262" r="4.5" fill="#d62839"/>${arcDots(200, 262, 13, 200, 340, 5, 2.4, '#fffaf0')}` : ''}
  </g>`;

  const bride = `<g class="B">
    <ellipse cx="420" cy="692" rx="128" ry="14" fill="#000" opacity=".18"/>
    ${P.veil ? `<path d="M330,330 C316,226 360,180 420,180 C480,180 524,226 510,330 L532,454 Q420,482 308,454 Z" fill="${P.veil}" ${S}/>
      ${[[350, 260], [372, 220], [470, 222], [492, 262], [330, 400], [512, 402], [340, 440], [500, 440]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="${P.border}"/>`).join('')}
      <path d="M310,446 Q420,474 530,446" stroke="${P.border}" stroke-width="9" fill="none"/>`
      : `<circle cx="420" cy="212" r="42" fill="${hair}" ${S}/>${P.flowers ? Array.from({ length: 11 }, (_, i) => { const a = (200 + i * 14) * Math.PI / 180; return `<circle cx="${(420 + 44 * Math.cos(a)).toFixed(1)}" cy="${(212 + 44 * Math.sin(a)).toFixed(1)}" r="7" fill="#fffdf5" stroke="#d9d2bf" stroke-width="1.5"/>`; }).join('') : ''}`}
    <path d="M332,560 Q420,580 508,560 L540,662 Q420,688 300,662 Z" fill="${P.saree}" ${S}/>
    <path d="M304,650 Q420,676 536,650" stroke="${P.border}" stroke-width="13" fill="none"/>
    <path d="M400,576 L392,668 M420,580 L420,674 M440,576 L448,668" stroke="${P.sareeD}" stroke-width="3"/>
    ${[[350, 600], [372, 630], [470, 630], [492, 600], [360, 655], [482, 655]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="${P.border}"/>`).join('')}
    <path d="M352,388 Q420,374 488,388 L510,566 Q420,584 330,566 Z" fill="${P.saree}" ${S}/>
    <path d="M350,392 C372,380 394,384 404,396 L506,534 C500,548 492,556 482,560 L356,436 Z" fill="${P.sareeD}" ${S}/>
    <path d="M404,398 L504,532" stroke="${P.border}" stroke-width="7"/><path d="M358,436 L480,558" stroke="${P.border}" stroke-width="7"/>
    ${[0, 1, 2, 3].map(i => `<circle cx="${396 + i * 22}" cy="${440 + i * 26}" r="3" fill="${P.border}"/>`).join('')}
    <path d="M394,384 Q420,404 446,384" stroke="${gold}" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M382,388 Q420,472 458,388" stroke="${gold}" stroke-width="5" fill="none"/>
    <circle cx="420" cy="452" r="11" fill="${gold}" stroke="${ln}" stroke-width="2"/><circle cx="420" cy="452" r="5" fill="#d62839"/>
    <path d="M352,396 Q324,432 330,490" stroke="${ln}" stroke-width="40" stroke-linecap="round" fill="none"/>
    <path d="M352,396 Q324,432 330,490" stroke="${P.saree}" stroke-width="33" stroke-linecap="round" fill="none"/>
    <path d="M488,396 Q516,432 510,490" stroke="${ln}" stroke-width="40" stroke-linecap="round" fill="none"/>
    <path d="M488,396 Q516,432 510,490" stroke="${P.saree}" stroke-width="33" stroke-linecap="round" fill="none"/>
    <path d="M404,362 L404,388 Q420,396 436,388 L436,362 Z" fill="${skD}"/>
    <circle cx="340" cy="308" r="14" fill="${skB}" ${S}/><circle cx="500" cy="308" r="14" fill="${skB}" ${S}/>
    <path d="M333,324 Q340,314 347,324 L351,338 Q340,345 329,338 Z" fill="${gold}" stroke="${ln}" stroke-width="1.5"/><circle cx="340" cy="345" r="3" fill="${gold}"/>
    <path d="M493,324 Q500,314 507,324 L511,338 Q500,345 489,338 Z" fill="${gold}" stroke="${ln}" stroke-width="1.5"/><circle cx="500" cy="345" r="3" fill="${gold}"/>
    <circle cx="420" cy="296" r="82" fill="${skB}" ${S}/>
    <path d="M340,314 C334,240 374,212 420,212 C466,212 506,240 500,314 C494,276 474,256 446,250 L420,258 L394,250 C366,256 346,276 340,314 Z" fill="${hair}"/>
    ${P.veil ? `<path d="M336,352 C326,244 368,198 420,198 C472,198 514,244 504,352" stroke="${P.border}" stroke-width="10" fill="none" stroke-linecap="round"/>
      ${arcDots(420, 300, 98, 200, 340, 9, 2.6, '#d62839')}` : ''}
    ${P.mukut ? `<g class="mukut">
      <path d="M350,228 C346,198 362,172 378,168 C384,146 404,136 420,112 C436,136 456,146 462,168 C478,172 494,198 490,228 Q420,206 350,228 Z" fill="#fbf6ea" stroke="#b08a3a" stroke-width="3"/>
      <path d="M366,214 C366,196 376,184 388,182 C394,166 408,158 420,140 C432,158 446,166 452,182 C464,184 474,196 474,214" stroke="#c9a24a" stroke-width="2.4" fill="none"/>
      ${arcDots(420, 230, 58, 205, 335, 9, 3, gold)}
      <circle cx="420" cy="178" r="7.5" fill="#d62839" stroke="${gold}" stroke-width="2"/>
      <circle cx="420" cy="118" r="5" fill="${gold}"/>
    </g>` : ''}
    <ellipse cx="376" cy="338" rx="15" ry="9" fill="#ff6f6f" opacity=".34"/><ellipse cx="464" cy="338" rx="15" ry="9" fill="#ff6f6f" opacity=".34"/>
    ${eye(392, 314, 'eB1', -1)}${eye(448, 314, 'eB2', 1)}
    <path d="M377,289 Q392,282 406,288" stroke="#2a1712" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <path d="M434,288 Q448,282 463,289" stroke="#2a1712" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    ${P.chandan ? arcDots(392, 312, 31, 125, 325, 12, 3, '#fffaf0') + arcDots(448, 312, 31, 55, -145, 12, 3, '#fffaf0') + arcDots(392, 312, 38, 140, 300, 7, 2, '#d62839') + arcDots(448, 312, 38, 40, -120, 7, 2, '#d62839') : ''}
    <circle cx="420" cy="276" r="7" fill="#d62839"/>
    ${P.chandan ? `<circle cx="420" cy="262" r="3" fill="#fffaf0"/><circle cx="408" cy="270" r="2.6" fill="#fffaf0"/><circle cx="432" cy="270" r="2.6" fill="#fffaf0"/>` : ''}
    <path d="M418,326 Q423,332 417,335" stroke="${skD}" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${P.chandan ? `<circle cx="433" cy="339" r="12" fill="none" stroke="${gold}" stroke-width="3"/><circle cx="444" cy="347" r="3.4" fill="#fff"/><path d="M444,332 Q470,302 496,306" stroke="${gold}" stroke-width="1.6" fill="none"/>` : ''}
    <path d="M407,350 Q420,362 433,350 Q420,355 407,350 Z" fill="#c8102e" stroke="#8f0b20" stroke-width="1.5" stroke-linejoin="round"/>
    <g class="arms">
      <line class="faL0" stroke="${ln}" stroke-width="30" stroke-linecap="round"/><line class="faL" stroke="${skB}" stroke-width="23" stroke-linecap="round"/>
      <line class="faR0" stroke="${ln}" stroke-width="30" stroke-linecap="round"/><line class="faR" stroke="${skB}" stroke-width="23" stroke-linecap="round"/>
      ${P.leaves ? leaf('lfL') + leaf('lfR') : ''}
      <g class="bgL"><rect x="-15" y="-5" width="30" height="7" rx="3" fill="#fffaf0" stroke="${ln}" stroke-width="1.5"/><rect x="-15" y="3" width="30" height="7" rx="3" fill="#d62839" stroke="${ln}" stroke-width="1.5"/></g>
      <g class="bgR"><rect x="-15" y="-5" width="30" height="7" rx="3" fill="#fffaf0" stroke="${ln}" stroke-width="1.5"/><rect x="-15" y="3" width="30" height="7" rx="3" fill="#d62839" stroke="${ln}" stroke-width="1.5"/></g>
      <circle class="hL" r="14" fill="${skB}" ${S}/><circle class="hR" r="14" fill="${skB}" ${S}/>
    </g>
  </g>`;

  const node = el(`<svg viewBox="0 0 620 720" width="100%" height="100%" style="overflow:visible">${groom}${bride}</svg>`);
  const q = s => $(node, s);
  const G = q('.G'), B = q('.B'), eyes = { G1: q('.eG1'), G2: q('.eG2'), B1: q('.eB1'), B2: q('.eB2') };
  const lfL = q('.lfL'), lfR = q('.lfR'), hL = q('.hL'), hR = q('.hR'), bgL = q('.bgL'), bgR = q('.bgR');
  const fa = { L0: q('.faL0'), L: q('.faL'), R0: q('.faR0'), R: q('.faR') };
  const elbowL = [330, 492], elbowR = [510, 492];
  const setArm = (k, e, h) => { for (const n of [fa[k + '0'], fa[k]]) { n.setAttribute('x1', e[0]); n.setAttribute('y1', e[1]); n.setAttribute('x2', h[0].toFixed(1)); n.setAttribute('y2', h[1].toFixed(1)); } };
  const setEye = (n, cy, s) => n.setAttribute('transform', `translate(0,${cy}) scale(1,${s.toFixed(3)}) translate(0,${-cy})`);
  return {
    el: node,
    update(t, st = {}) {
      const bob = st.bob ?? 1;
      const wg = st.walkG || 0, wb = st.walkB || 0, wk = st.walking ? 1 : 0;
      const gy = Math.sin(t * 2.2) * 4 * bob - wk * Math.abs(Math.sin(t * 7)) * 12, by = Math.sin(t * 2.2 + 1.1) * 4 * bob - wk * Math.abs(Math.sin(t * 7 + 1.5)) * 12;
      const gr = wk * Math.sin(t * 7) * 2.5 + (st.leanG || 0), br = wk * Math.sin(t * 7 + 1.5) * 2.5 + (st.leanB || 0);
      G.setAttribute('transform', `translate(${wg.toFixed(1)},${gy.toFixed(2)}) rotate(${gr.toFixed(2)} 200 680)`);
      B.setAttribute('transform', `translate(${wb.toFixed(1)},${by.toFixed(2)}) rotate(${br.toFixed(2)} 420 680)`);
      const bg = st.blinkG ?? 1, bb = st.blinkB ?? 1;
      setEye(eyes.G1, 304, bg); setEye(eyes.G2, 304, bg); setEye(eyes.B1, 314, bb); setEye(eyes.B2, 314, bb);
      // hands / paan leaves
      let hl, hr;
      if (P.leaves) {
        const k = clamp(st.leaves ?? 1);
        const L = { x: lerp(350, 398, k), y: lerp(478, 300, k), r: lerp(-30, -10, k), s: lerp(.9, 1.26, k) };
        const R = { x: lerp(490, 442, k), y: lerp(478, 300, k), r: lerp(30, 10, k), s: lerp(.9, 1.26, k) };
        lfL.setAttribute('transform', `translate(${L.x.toFixed(1)},${L.y.toFixed(1)}) rotate(${L.r.toFixed(2)}) scale(${L.s.toFixed(3)})`);
        lfR.setAttribute('transform', `translate(${R.x.toFixed(1)},${R.y.toFixed(1)}) rotate(${R.r.toFixed(2)}) scale(${R.s.toFixed(3)})`);
        const stem = (o, sgn) => { const a = o.r * Math.PI / 180, d = 50 * o.s; return [o.x - Math.sin(a) * d, o.y + Math.cos(a) * d]; };
        hl = stem(L); hr = stem(R);
      } else { hl = [394, 526]; hr = [446, 526]; }
      setArm('L', elbowL, hl); setArm('R', elbowR, hr);
      hL.setAttribute('cx', hl[0].toFixed(1)); hL.setAttribute('cy', hl[1].toFixed(1));
      hR.setAttribute('cx', hr[0].toFixed(1)); hR.setAttribute('cy', hr[1].toFixed(1));
      const bang = (g, e, h) => { const dx = e[0] - h[0], dy = e[1] - h[1], d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d; const x = h[0] + ux * 24, y = h[1] + uy * 24; const ang = Math.atan2(uy, ux) * 180 / Math.PI + 90; g.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${ang.toFixed(1)})`); };
      bang(bgL, elbowL, hl); bang(bgR, elbowR, hr);
    },
  };
};
// Image avatar (AI-generated PNG) with the same interface
ART.coupleImage = src => {
  const node = el(`<div style="width:100%;height:100%;background:url('${src}') center bottom/contain no-repeat"></div>`);
  return { el: node, update(t) { node.style.transform = `translateY(${(Math.sin(t * 2.2) * 5).toFixed(2)}px)`; } };
};
ART.makeCouple = o => (window.DATA && DATA.avatarImage && (o.outfit || 'wedding') === 'wedding') ? ART.coupleImage(DATA.avatarImage) : ART.couple(o);

// ---------- Rajbari cusped arch wall ----------
ART.archWall = (o) => {
  const w = 1080, h = 1920, cx = o.cx ?? 540, hw = o.hw, sp = o.spring, fl = o.floor ?? h, n = o.lobes || 7;
  const R = hw * 1.25, ccx = cx + hw * .25, th1 = Math.PI + Math.acos(.2);
  const pts = []; for (let k = 0; k <= n; k++) { const th = Math.PI + (k / n) * (th1 - Math.PI); pts.push([ccx + R * Math.cos(th), sp + R * Math.sin(th)]); }
  const right = pts.slice(0, -1).reverse().map(([x, y]) => [2 * cx - x, y]);
  const all = [...pts, ...right];
  let d = `M${cx - hw},${fl} L${cx - hw},${sp.toFixed(1)}`;
  for (let i = 1; i < all.length; i++) { const [x0, y0] = all[i - 1], [x1, y1] = all[i]; const r = Math.hypot(x1 - x0, y1 - y0) * .6; d += ` A${r.toFixed(1)},${r.toFixed(1)} 0 0 1 ${x1.toFixed(1)},${y1.toFixed(1)}`; }
  const trim = d; d += ` L${cx + hw},${fl} Z`;
  const pil = (x) => `<rect x="${x}" y="${sp - 30}" width="46" height="${fl - sp + 30}" fill="${o.wall2 || '#00000033'}"/><rect x="${x - 8}" y="${sp - 46}" width="62" height="18" fill="${o.gold}" opacity=".9"/>
    <path d="M${x + 10},${sp} V${fl} M${x + 36},${sp} V${fl}" stroke="${o.gold}" stroke-width="2" opacity=".55"/>`;
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;left:0;top:0;overflow:visible">
    <defs><linearGradient id="${o.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.wallTop || o.wall}"/><stop offset="1" stop-color="${o.wall}"/></linearGradient></defs>
    <path d="M-600,-600 H${w + 600} V${h + 600} H-600 Z ${d}" fill="url(#${o.id})" fill-rule="evenodd"/>
    <path d="${trim}" stroke="${o.gold}" stroke-width="${o.trim || 6}" fill="none"/>
    ${o.pillars ? pil(cx - hw - 58) + pil(cx + hw + 12) : ''}
    ${o.dots ? Array.from({ length: 13 }, (_, i) => `<circle cx="${cx - 300 + i * 50}" cy="${(sp - hw * 1.2247 - 70).toFixed(0)}" r="5" fill="${o.gold}" opacity=".8"/>`).join('') : ''}
  </svg>`;
};

ART.chandelier = (gold = '#efc66a') => {
  const id = uid('cg');
  const candle = (x, y) => `<rect x="${x - 6}" y="${y - 32}" width="12" height="28" rx="2" fill="#fff3d6"/><circle class="cglow" cx="${x}" cy="${y - 44}" r="44" fill="url(#${id})"/><ellipse class="cfl" cx="${x}" cy="${y - 44}" rx="6" ry="12" fill="#ffd27a"/>`;
  const drops = (yb, amp, span, step, sz) => { let s = ''; for (let a = -span; a <= span; a += step) { const y = yb + (1 - Math.pow(a / (span + 10), 2)) * amp; s += `<path d="M${a},${y.toFixed(1)} q-${sz},${sz * 2} 0,${sz * 3.2} q${sz},-${sz * 1.2} 0,-${sz * 3.2}Z" fill="#fff8e1" opacity=".9"/>`; } return s; };
  return `<svg viewBox="-260 -700 520 820" width="520" height="820" style="overflow:visible">
    <defs><radialGradient id="${id}"><stop offset="0" stop-color="#ffd98a" stop-opacity=".85"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient></defs>
    <line x1="0" y1="-700" x2="0" y2="-40" stroke="${gold}" stroke-width="4"/>
    <circle cx="0" cy="-60" r="14" fill="${gold}"/><ellipse cx="0" cy="-30" rx="30" ry="12" fill="${gold}"/>
    <path d="M0,-28 C-70,-28 -130,10 -195,0 M0,-28 C70,-28 130,10 195,0 M0,-8 C-40,14 -80,44 -112,40 M0,-8 C40,14 80,44 112,40" stroke="${gold}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M-80,0 Q0,96 80,0 Z" fill="${gold}"/><path d="M-60,14 Q0,70 60,14" stroke="#fff3c4" stroke-width="2" fill="none" opacity=".7"/>
    ${drops(26, 52, 170, 20, 5)}${drops(70, 40, 100, 20, 4)}
    ${candle(-195, 0)}${candle(195, 0)}${candle(-112, 40)}${candle(112, 40)}${candle(0, 2)}
    <path d="M0,96 q-8,18 0,30 q8,-12 0,-30Z" fill="#fff8e1"/>
  </svg>`;
};
ART.diya = () => {
  const a = uid('dg'), b = uid('df');
  return `<svg viewBox="-70 -130 140 170" width="140" height="170" style="overflow:visible">
    <defs><radialGradient id="${a}"><stop offset="0" stop-color="#ffd27a" stop-opacity=".95"/><stop offset="1" stop-color="#ff8a2a" stop-opacity="0"/></radialGradient>
    <linearGradient id="${b}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff6a00"/><stop offset=".55" stop-color="#ffc93c"/><stop offset="1" stop-color="#fff7d6"/></linearGradient></defs>
    <circle class="dglow" cx="0" cy="-40" r="76" fill="url(#${a})"/>
    <path class="dfl" d="M0,-8 C12,-20 8,-42 0,-62 C-8,-42 -12,-20 0,-8Z" fill="url(#${b})"/>
    <path d="M-48,-6 Q0,42 48,-6 Q0,6 -48,-6Z" fill="#b5542a" stroke="#efc66a" stroke-width="3"/>
    <path d="M-32,6 Q0,24 32,6" stroke="#efc66a" stroke-width="2" fill="none"/>
  </svg>`;
};
ART.flicker = (root, t, seed = 0) => {
  $$(root, '.dfl,.cfl').forEach((f, i) => {
    const k = 1 + .09 * Math.sin(t * 13 + i * 1.7 + seed) + .06 * Math.sin(t * 23 + i * 2.3);
    const sx = 1 - .05 * Math.sin(t * 17 + i);
    const cx = +(f.getAttribute('cx') || 0), cy = f.classList.contains('cfl') ? +f.getAttribute('cy') : -8;
    f.setAttribute('transform', `translate(${cx},${cy}) scale(${sx.toFixed(3)},${k.toFixed(3)}) translate(${-cx},${-cy})`);
  });
  $$(root, '.dglow,.cglow').forEach((g, i) => g.setAttribute('opacity', (0.75 + .2 * Math.sin(t * 9 + i * 1.3 + seed)).toFixed(3)));
};

// ---------- Howrah bridge (gold line art) ----------
ART.bridge = (gold = '#e9c46a') => {
  const pts = [[-540, -60], [-430, -100], [-270, -330], [-140, -170], [-40, -128], [40, -128], [140, -170], [270, -330], [430, -100], [540, -60]];
  const topY = x => { for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1]; if (x >= x0 && x <= x1) return y0 + (y1 - y0) * (x - x0) / (x1 - x0); } return -60; };
  let s = `<path d="M-560,0 H560" stroke-width="5" pathLength="1" class="dr"/><path d="M-560,16 H560" stroke-width="2.5" pathLength="1" class="dr"/>`;
  s += `<path d="M${pts.map(p => p.join(',')).join(' L')}" stroke-width="5" pathLength="1" class="dr"/>`;
  for (const tx of [-270, 270]) s += `<path d="M${tx - 14},-336 V40 M${tx + 14},-336 V40" stroke-width="6" pathLength="1" class="dr"/><path d="M${tx - 14},-250 H${tx + 14} M${tx - 14},-170 H${tx + 14} M${tx - 14},-90 H${tx + 14}" stroke-width="3" pathLength="1" class="dr"/>`;
  for (let x = -520; x <= 520; x += 30) { const y = topY(x); s += `<path d="M${x},${y.toFixed(1)} V0" stroke-width="1.6" pathLength="1" class="dr"/>`; if (x + 30 <= 540) s += `<path d="M${x},${y.toFixed(1)} L${x + 30},0" stroke-width="1.4" pathLength="1" class="dr"/>`; }
  const lights = Array.from({ length: 28 }, (_, i) => `<circle cx="${-540 + i * 40}" cy="-4" r="3.5" fill="#fff1c1" class="fi"/>`).join('');
  return `<svg viewBox="-580 -360 1160 420" width="1160" height="420" style="overflow:visible"><g fill="none" stroke="${gold}" stroke-linecap="round">${s}</g>${lights}</svg>`;
};

// ---------- small icons ----------
ART.check = c => `<svg width="58" height="58" viewBox="0 0 58 58"><circle cx="29" cy="29" r="27" fill="${c}"/><circle cx="29" cy="29" r="27" fill="none" stroke="#fff6" stroke-width="2"/><path d="M17,30 L25,38 L42,20" stroke="#fff" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
ART.pin = (c = '#e63946') => `<svg width="120" height="150" viewBox="-60 -140 120 150" style="overflow:visible"><ellipse cx="0" cy="6" rx="26" ry="8" fill="#0005"/><path d="M0,0 C-10,-30 -52,-58 -52,-92 C-52,-122 -28,-140 0,-140 C28,-140 52,-122 52,-92 C52,-58 10,-30 0,0Z" fill="${c}" stroke="#fff" stroke-width="5"/><circle cx="0" cy="-92" r="20" fill="#fff"/></svg>`;
ART.chev = (c = '#fff') => `<svg width="80" height="90" viewBox="0 0 80 90"><path d="M12,14 L40,40 L68,14" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M12,48 L40,74 L68,48" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/></svg>`;
ART.heart = (c = '#ff4d6d') => `<svg width="70" height="64" viewBox="-35 -30 70 64"><path d="M0,28 C-44,0 -30,-36 0,-14 C30,-36 44,0 0,28Z" fill="${c}"/></svg>`;

window.ART = ART;
})();
