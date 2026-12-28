// Illustrated guests, shared with the invitation websites
export const PEOPLE={
  shankh:{f:1,skin:'#f2c6a1',cloth:'#fbf7ee',border:'#c8102e',prop:'shankh',married:1},
  ulu:{f:1,skin:'#e7b088',cloth:'#c8102e',border:'#e8b94f',prop:'ulu',married:1},
  plate:{f:1,skin:'#dba077',cloth:'#e25a84',border:'#e8b94f',prop:'plate',married:1},
  aunt:{f:1,skin:'#c98a5e',cloth:'#2f7d4f',border:'#c8102e',prop:'clap',married:1},
  friendF:{f:1,skin:'#f2c6a1',cloth:'#e0a030',border:'#8c1626',prop:'wave'},
  thakuma:{f:1,skin:'#e7b088',cloth:'#fbf7ee',border:'#8c1626',prop:'bless',old:1},
  dadu:{f:0,skin:'#dba077',cloth:'#f3e6c8',prop:'bless',old:1,mus:1},
  uncle:{f:0,skin:'#c98a5e',cloth:'#7a1e3a',prop:'clap',mus:1},
  friend:{f:0,skin:'#e7b088',cloth:'#1f6f78',prop:'phone'},
  dhaki:{f:0,skin:'#b97a50',cloth:'#fbf7ee',prop:'dhak',gamchha:1},
  sanai:{f:0,skin:'#c98a5e',cloth:'#e88a1a',prop:'shehnai'},
  purohit:{f:0,skin:'#dba077',cloth:'#f6c94c',prop:'bless',old:1,tiki:1},
  kidG:{f:1,kid:1,skin:'#f2c6a1',cloth:'#ff8fab',prop:'wave'},
  kidB:{f:0,kid:1,skin:'#dba077',cloth:'#f6b900',prop:'clap'},
};
export function personSVG(k){
  const o=PEOPLE[k],ln='#4a2216',S=`stroke="${ln}" stroke-width="3" stroke-linejoin="round"`,hair=o.old?'#d9d4cc':'#1d1210',sk=o.skin,skD='#b97a50';
  const sl=[96,262],sr=[204,262];
  const H={shankh:[[134,206],[168,212]],ulu:[[78,378],[178,206]],plate:[[104,300],[196,300]],dhak:[[96,316],[204,316]],shehnai:[[140,222],[180,268]],phone:[[128,272],[172,272]],bless:[[78,378],[238,176]],wave:[[78,378],[246,128]],clap:[[142,300],[158,300]]}[o.prop]||[[78,378],[222,378]];
  const arm=(s,h)=>`<line x1="${s[0]}" y1="${s[1]}" x2="${h[0]}" y2="${h[1]}" stroke="${ln}" stroke-width="28" stroke-linecap="round"/><line x1="${s[0]}" y1="${s[1]}" x2="${h[0]}" y2="${h[1]}" stroke="${o.f?sk:o.cloth}" stroke-width="21" stroke-linecap="round"/><circle cx="${h[0]}" cy="${h[1]}" r="13" fill="${sk}" ${S}/>`;
  let body;
  if(o.kid&&o.f)body=`<path d="M104,250 Q150,240 196,250 L232,450 Q150,466 68,450 Z" fill="${o.cloth}" ${S}/><path d="M72,436 Q150,452 228,436" stroke="#fff" stroke-width="6" fill="none" opacity=".75"/><rect x="120" y="452" width="18" height="74" rx="8" fill="${sk}" ${S}/><rect x="162" y="452" width="18" height="74" rx="8" fill="${sk}" ${S}/>`;
  else if(o.f)body=`<path d="M78,330 Q150,346 222,330 L246,532 Q150,552 54,532 Z" fill="${o.cloth}" ${S}/><path d="M58,520 Q150,540 242,520" stroke="${o.border}" stroke-width="14" fill="none"/><path d="M90,250 Q150,238 210,250 L222,344 Q150,356 78,344 Z" fill="${o.cloth}" ${S}/><path d="M92,252 C120,244 138,250 146,262 L226,430 C220,442 210,448 198,450 L100,290 Z" fill="${o.cloth}" ${S}/><path d="M146,262 L226,430" stroke="${o.border}" stroke-width="10"/>`;
  else body=`<path d="M84,250 Q150,236 216,250 L228,424 Q150,436 72,424 Z" fill="${o.cloth}" ${S}/><path d="M150,256 L150,360" stroke="rgba(0,0,0,.2)" stroke-width="3"/><circle cx="150" cy="282" r="3.5" fill="#e8b94f"/><circle cx="150" cy="306" r="3.5" fill="#e8b94f"/><path d="M80,420 Q150,432 220,420 L228,532 Q150,546 72,532 Z" fill="#fbf8f0" ${S}/>${o.gamchha?`<path d="M90,258 L212,302 L206,320 L86,278 Z" fill="#c8102e" stroke="${ln}" stroke-width="2"/>`:''}`;
  const feet=o.kid?`<ellipse cx="128" cy="530" rx="16" ry="8" fill="#5a2e1b"/><ellipse cx="172" cy="530" rx="16" ry="8" fill="#5a2e1b"/>`:`<ellipse cx="124" cy="542" rx="20" ry="9" fill="#5a2e1b"/><ellipse cx="176" cy="542" rx="20" ry="9" fill="#5a2e1b"/>`;
  const drum=o.prop==='dhak'?`<g>${[0,1,2,3,4].map(i=>`<path d="M96,296 C86,${240-i*6} ${70+i*14},${196-i*4} ${58+i*22},${150-i*2}" stroke="#fffdf7" stroke-width="11" stroke-linecap="round" fill="none"/>`).join('')}<path d="M70,300 L230,300 L218,424 L82,424 Z" fill="#c8102e" ${S}/><ellipse cx="150" cy="300" rx="80" ry="20" fill="#f3e6c8" ${S}/><path d="M80,334 L220,334 M78,366 L222,366 M80,398 L220,398" stroke="#fbf7ee" stroke-width="5"/></g>`:'';
  const head=`<path d="M136,200 L136,242 Q150,250 164,242 L164,200 Z" fill="${skD}"/>
    ${o.f&&!o.kid&&!o.old?`<circle cx="150" cy="84" r="34" fill="${hair}" ${S}/>`:''}
    ${o.f&&o.kid?`<circle cx="84" cy="138" r="22" fill="${hair}" ${S}/><circle cx="216" cy="138" r="22" fill="${hair}" ${S}/>`:''}
    ${!o.f?`<circle cx="82" cy="152" r="13" fill="${sk}" ${S}/><circle cx="218" cy="152" r="13" fill="${sk}" ${S}/>`:''}
    <circle cx="150" cy="148" r="70" fill="${sk}" ${S}/>
    ${o.f?`<path d="M82,162 C76,96 112,72 150,72 C188,72 224,96 218,162 C212,124 192,106 170,102 L150,110 L130,102 C108,106 88,124 82,162 Z" fill="${hair}"/>${o.married?'<path d="M150,76 L150,106" stroke="#e01e2b" stroke-width="5"/>':''}`
      :o.tiki?`<path d="M80,150 C76,120 88,104 102,98 L104,128 Z M220,150 C224,120 212,104 198,98 L196,128 Z" fill="${hair}"/><path d="M150,80 q10,-20 2,-34" stroke="#1d1210" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M128,106 L172,106 M126,114 L174,114" stroke="#fffaf0" stroke-width="3"/><circle cx="150" cy="122" r="5" fill="#c8102e"/>`
      :`<path d="M80,152 C72,90 110,70 150,70 C190,70 228,90 220,152 C214,120 196,104 172,100 C160,112 130,114 116,104 C98,112 86,128 80,152 Z" fill="${hair}"/>`}
    ${o.old&&o.f?`<path d="M70,176 C64,86 108,56 150,56 C192,56 236,86 230,176 C224,122 198,92 150,90 C102,92 76,122 70,176 Z" fill="${o.cloth}" ${S}/><path d="M74,170 C74,110 108,88 150,86 C192,88 226,110 226,170" stroke="${o.border}" stroke-width="6" fill="none"/>`:''}
    <ellipse cx="110" cy="170" rx="12" ry="7" fill="#ff6f6f" opacity=".3"/><ellipse cx="190" cy="170" rx="12" ry="7" fill="#ff6f6f" opacity=".3"/>
    ${[126,174].map(x=>`<ellipse cx="${x}" cy="150" rx="8" ry="10.5" fill="#2a1712"/><circle cx="${x+3}" cy="146" r="3" fill="#fff"/>`).join('')}
    <path d="M114,130 Q126,124 138,130 M162,130 Q174,124 186,130" stroke="${o.old?'#8a8580':'#2a1712'}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${o.old?`<circle cx="126" cy="150" r="16" fill="none" stroke="#3a2a20" stroke-width="3"/><circle cx="174" cy="150" r="16" fill="none" stroke="#3a2a20" stroke-width="3"/><path d="M142,148 L158,148" stroke="#3a2a20" stroke-width="3"/>`:''}
    ${o.f&&!o.kid?'<circle cx="150" cy="120" r="5" fill="#d62839"/>':''}
    ${o.mus?`<path d="M132,174 Q150,166 168,174 Q150,180 132,174 Z" fill="${hair}"/>`:''}
    ${o.prop==='ulu'?'<circle cx="150" cy="184" r="7" fill="#7a1f1a"/>':(o.prop==='shankh'||o.prop==='shehnai')?'':`<path d="M137,180 Q150,192 163,180" stroke="#7a1f1a" stroke-width="3.5" fill="none" stroke-linecap="round"/>`}`;
  const props={
    shankh:`<g transform="translate(152 196) rotate(-16)"><path d="M0,0 C20,-16 70,-18 96,-4 C80,6 70,20 60,22 C40,26 14,18 0,0Z" fill="#fffaf0" ${S}/><path d="M60,22 C70,14 84,8 96,-4" stroke="#e8a090" stroke-width="3" fill="none"/><path d="M20,-6 q16,-6 30,-4 M30,4 q14,-4 26,0" stroke="#d9c9b0" stroke-width="2" fill="none"/></g>`,
    ulu:`<path d="M204,176 q10,8 0,18 M216,168 q16,14 0,32" stroke="#c8102e" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
    plate:`<ellipse cx="150" cy="300" rx="64" ry="16" fill="#e8b94f" ${S}/><path d="M150,286 c7,-9 5,-18 0,-26 c-5,8 -7,17 0,26z" fill="#ffb703"/><path d="M114,296 l-6,-14 M122,294 l-2,-16 M182,294 l4,-15 M188,296 l8,-12" stroke="#3f9142" stroke-width="3"/>`,
    dhak:`<path d="M96,316 L130,288 M204,316 L172,288" stroke="#8a5a2a" stroke-width="6" stroke-linecap="round"/>`,
    shehnai:`<path d="M150,208 L196,290" stroke="#8a5a2a" stroke-width="10" stroke-linecap="round"/><path d="M188,278 L214,316 L178,302 Z" fill="#e8b94f" ${S}/>`,
    phone:`<rect x="132" y="248" width="36" height="50" rx="6" fill="#1d1a22" ${S}/><circle cx="150" cy="262" r="6" fill="#9fd8ff"/><path d="M150,226 l4,10 l10,4 l-10,4 l-4,10 l-4,-10 l-10,-4 l10,-4z" fill="#fff6c4"/>`,
  };
  const armsTop=['shankh','ulu','shehnai','bless','wave','phone'].includes(o.prop);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 560" width="300" height="560"><ellipse cx="150" cy="548" rx="96" ry="12" fill="#000" opacity=".16"/>${feet}${body}${drum}${armsTop?'':arm(sl,H[0])+arm(sr,H[1])}${head}${armsTop?arm(sl,H[0])+arm(sr,H[1]):''}${props[o.prop]||''}</svg>`;
}
