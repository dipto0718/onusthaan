// 11 — Kolkata tram journey
function P11(vp){
  const r=rng(61), cols=['#e9b08a','#d99a7a','#c98470','#e3a593','#d8b27c','#cfa0a8'];
  let bld='', x=0;
  while(x<540){const w=44+r()*40,h=78+r()*80,c=cols[Math.floor(r()*cols.length)],top=330-h;
    bld+=`<rect x="${x.toFixed(1)}" y="${(top-5).toFixed(1)}" width="${(w+4).toFixed(1)}" height="6" fill="#a8665a"/><rect x="${(x+2).toFixed(1)}" y="${top.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${c}"/>`;
    for(let yy=top+12;yy<318;yy+=22)for(let xx=x+9;xx<x+w-8;xx+=14)bld+=`<rect x="${xx.toFixed(1)}" y="${yy.toFixed(1)}" width="7" height="12" rx="1.5" fill="#5d7d5a"/>`;
    bld+=`<rect x="${(x+4).toFixed(1)}" y="${(top+h*.45).toFixed(1)}" width="${(w-4).toFixed(1)}" height="3" fill="#6b3b2e" opacity=".55"/>`;
    x+=w+3;}
  const far=`<path d="M40,250 L90,206 L140,246 L170,246 L220,206 L270,250" fill="none" stroke="#c98a8a" stroke-width="4"/><rect x="86" y="200" width="7" height="52" fill="#c98a8a"/><rect x="216" y="200" width="7" height="52" fill="#c98a8a"/><rect x="30" y="246" width="250" height="5" fill="#c98a8a"/><path d="M360,252 L360,232 Q362,214 380,210 Q388,186 404,184 L404,176 L406,176 L406,184 Q422,186 430,210 Q448,214 450,232 L450,252 Z" fill="#c98a8a"/><circle cx="485" cy="240" r="10" fill="#c98a8a"/><rect x="478" y="240" width="14" height="12" fill="#c98a8a"/>`;
  const stops=[['১','গায়ে হলুদ','বৃহস্পতিবার, ১৮ ফেব্রুয়ারি'],['২','শুভ বিবাহ','শুক্রবার, ১৯ ফেব্রুয়ারি'],['৩','বৌভাত','রবিবার, ২১ ফেব্রুয়ারি']];
  let near='';for(let lx=60;lx<1700;lx+=270)near+=`<rect x="${lx}" y="214" width="4" height="118" fill="#3a3036"/><path d="M${lx+2},214 q10,-6 20,0" stroke="#3a3036" stroke-width="3" fill="none"/><circle cx="${lx+22}" cy="218" r="5" fill="#ffe7a8"/>`;
  stops.forEach(([n,name,date],i)=>{const sx=135+400*(i+1);near+=`<g class="sg" data-i="${i}"><rect x="${sx-3}" y="150" width="6" height="182" fill="#3a3036"/><rect x="${sx-64}" y="134" width="128" height="62" rx="10" fill="#fbf3e6" stroke="#7a1426" stroke-width="3"/><text x="${sx}" y="150" text-anchor="middle" font-family="'Hind Siliguri',sans-serif" font-weight="700" font-size="9" fill="#a3122a">স্টপ ${n}</text><text x="${sx}" y="172" text-anchor="middle" font-family="Galada,serif" font-size="19" fill="#7a1426">${name}</text><text x="${sx}" y="188" text-anchor="middle" font-family="'Hind Siliguri',sans-serif" font-weight="500" font-size="8.5" fill="#4a1410">${date}</text></g>`;});
  const swag=(x0,x1)=>Array.from({length:7},(_,k)=>{const t=k/6,xx=x0+(x1-x0)*t,yy=66+9*Math.sin(Math.PI*t);return `<circle cx="${xx.toFixed(1)}" cy="${yy.toFixed(1)}" r="3.4" fill="${k%2?'#ffb703':'#f77f00'}"/>`}).join('');
  const tram=`<svg viewBox="0 0 220 120" width="220" height="120" style="overflow:visible"><defs><clipPath id="p11w"><rect x="86" y="26" width="48" height="34" rx="4"/></clipPath></defs>
    <path d="M110,9 L146,-46" stroke="#3a3036" stroke-width="2.5"/><circle cx="146" cy="-46" r="3" fill="#3a3036"/>
    <rect x="10" y="7" width="200" height="12" rx="6" fill="#d9cfb4" stroke="#2a2430" stroke-width="2"/>
    <rect x="72" y="-6" width="76" height="14" rx="3" fill="#1d1a22"/><text x="110" y="4.5" text-anchor="middle" font-family="'Hind Siliguri',sans-serif" font-weight="700" font-size="8.5" fill="#ffd166">বিয়েবাড়ি</text>
    <rect x="4" y="16" width="212" height="82" rx="14" fill="#f3ead2" stroke="#2a2430" stroke-width="3"/>
    <rect x="4" y="72" width="212" height="13" fill="#2d5fa3"/>
    ${[[14,30],[50,30],[140,30],[176,30]].map(([wx,ww])=>`<rect x="${wx}" y="26" width="${ww}" height="34" rx="4" fill="#ffe7a8" stroke="#2a2430" stroke-width="2"/>`).join('')}
    <rect x="86" y="26" width="48" height="34" rx="4" fill="#ffe7a8"/>
    <g clip-path="url(#p11w)">${coupleSVG('wedding',0,'x="81" y="24" width="58" height="67"')}</g>
    <rect x="86" y="26" width="48" height="34" rx="4" fill="none" stroke="#2a2430" stroke-width="2"/>
    ${swag(10,80)}${swag(80,140)}${swag(140,210)}
    <circle cx="40" cy="101" r="9" fill="#2a2430"/><circle cx="68" cy="101" r="9" fill="#2a2430"/><circle cx="152" cy="101" r="9" fill="#2a2430"/><circle cx="180" cy="101" r="9" fill="#2a2430"/></svg>`;
  vp.innerHTML=`<div style="position:absolute;inset:0;background:linear-gradient(180deg,#ffe3bd 0%,#f9bf94 55%,#f3a585 100%);overflow:hidden">
    <div class="far" style="position:absolute;left:0;top:0;width:1080px;height:340px"><svg viewBox="0 0 1080 340" width="1080" height="340">${far}<g transform="translate(540 0)">${far}</g></svg></div>
    <div class="mid" style="position:absolute;left:0;top:0;width:1080px;height:340px"><svg viewBox="0 0 1080 340" width="1080" height="340">${bld}<g transform="translate(540 0)">${bld}</g></svg></div>
    <div style="position:absolute;left:0;right:0;top:330px;height:42px;background:#cdb8a0"></div>
    <div class="road" style="position:absolute;left:0;right:0;top:372px;height:108px;background:repeating-linear-gradient(90deg,#3f3439 0 10px,#4b3f45 10px 26px)"></div>
    <div style="position:absolute;left:0;right:0;top:388px;height:3px;background:#b9b0b6"></div><div style="position:absolute;left:0;right:0;top:400px;height:3px;background:#b9b0b6"></div>
    <div style="position:absolute;left:0;right:0;top:232px;height:2px;background:#3a3036;opacity:.7"></div>
    <div class="near" style="position:absolute;left:0;top:0;width:1700px;height:340px"><svg viewBox="0 0 1700 340" width="1700" height="340">${near}</svg></div>
    <div class="tram" style="position:absolute;left:25px;top:279px;width:220px;height:120px">${tram}</div>
    <div class="bell" style="position:absolute;left:198px;top:262px;font:700 13px 'Hind Siliguri',sans-serif;color:#7a1426;opacity:0">ঠং ঠং!</div>
    <div style="position:absolute;left:0;right:0;top:34px;text-align:center">
      <div style="font:36px Galada,serif;color:#7a1426;line-height:1.3">শুভ বিবাহ</div>
      <div style="font:800 15px 'Noto Serif Bengali',serif;color:#4a1410">${COUPLE.bride} ও ${COUPLE.groom}</div>
      <div style="font:500 10.5px 'Hind Siliguri',sans-serif;color:#6a2a20;margin-top:2px">কলকাতার ট্রামে চড়ে নিমন্ত্রণ</div></div>
    <div class="fd" style="position:absolute;inset:0;background:#2a1215;pointer-events:none"></div></div>`;
  const far_=$(vp,'.far'),mid=$(vp,'.mid'),nearEl=$(vp,'.near'),road=$(vp,'.road'),tr=$(vp,'.tram'),bell=$(vp,'.bell'),fd=$(vp,'.fd'),sgs=$$(vp,'.sg');
  const segs=[[0,2.2,60,400],[3.8,6.0,400,800],[7.6,9.8,800,1200]];
  return {loop:12,hero:6.8,update(t){
    let p=60,moving=0;for(const [a,b,p0,p1] of segs){if(t>=a){p=t<b?lerp(p0,p1,E.io(prog(t,a,b))):p1;if(t<b)moving=1;}}
    far_.style.transform=`translateX(${(-(p*.15)%540).toFixed(1)}px)`;mid.style.transform=`translateX(${(-(p*.45)%540).toFixed(1)}px)`;nearEl.style.transform=`translateX(${(-p).toFixed(1)}px)`;
    road.style.backgroundPosition=`${(-p).toFixed(1)}px 0`;
    tr.style.transform=`translateY(${(moving?Math.sin(t*20)*.9:0).toFixed(2)}px)`;
    const bt=[.1,3.8,7.6].map(b=>pulse(t,b,b+.9));bell.style.opacity=Math.max(...bt).toFixed(3);bell.style.transform=`translateY(${(-10*Math.max(...[.1,3.8,7.6].map(b=>prog(t,b,b+.9)*(t<b+.9?1:0)))).toFixed(1)}px)`;
    sgs.forEach((g,i)=>{const hold=[[2.2,3.8],[6.0,7.6],[9.8,11.4]][i],k=pulse(t,hold[0]-.1,hold[1]+.1);g.setAttribute('transform',`translate(${135+400*(i+1)} 196) scale(${(1+.06*k).toFixed(3)}) translate(${-(135+400*(i+1))} -196)`);});
    fd.style.opacity=Math.max(1-prog(t,0,.5),prog(t,11.4,12)).toFixed(3);}};
}

// ------------------------------------------------------------------ catalogue (set your WhatsApp / Instagram here before sharing)
const CONTACT={ whatsapp:'', instagram:'' }; // e.g. whatsapp:'9198XXXXXXXX' (country code, no +), instagram:'onusthaan'
const CATS={ cine:'3D সিনেমাটিক', paper:'কাগজের শিল্প', folk:'বাংলার ঐতিহ্য', quick:'ঝটপট ও মজার' };
const FNS={1:P1,2:P2,3:P3,4:P4,5:P5,6:P6,7:P7,8:P8,9:P9,10:P10,11:P11};
const bnN=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const code=id=>'ON-'+String(id).padStart(2,'0');
const grid=document.getElementById('grid');
grid.innerHTML=OPTS.map(o=>`<article class="opt" id="${code(o.id).toLowerCase()}" data-id="${o.id}" data-cat="${o.cat}">
  <div class="stage"><div class="vp"></div><a class="code" href="#${code(o.id).toLowerCase()}" aria-label="স্টাইল কোড ${code(o.id)}">${code(o.id)}</a></div>
  <div class="body">
    <div class="cat">${CATS[o.cat]}</div>
    <h3><span class="bn">${o.bn}</span><span class="en">${o.en}</span></h3>
    <p class="d">${o.d}</p>
    <p class="d en">${o.de}</p>
    <ul class="best">${o.best.map(b=>`<li>${b}</li>`).join('')}</ul>
    ${o.demo?`<a class="demo" href="${o.demo}" target="_blank" rel="noopener"><span><b>পুরো ওয়েবসাইট ডেমো দেখুন</b><small>₹40,000 সিগনেচার সংস্করণ · মিউজিক, RSVP, ম্যাপ সহ</small></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg></a>`:''}
    <div class="buy"><div class="price">শুরু<b>${o.from}</b>${o.pkg}</div>
      <button class="pick" type="button" id="pick-${o.id}" aria-pressed="false">তালিকায় রাখুন</button></div>
  </div></article>`).join('');

// type filter
const fw=document.getElementById('filters');
fw.innerHTML=[['all','সব'],...Object.entries(CATS)].map(([k,l])=>`<button type="button" id="f-${k}" data-k="${k}" aria-pressed="${k==='all'}">${l}<span class="n">${bnN(k==='all'?OPTS.length:OPTS.filter(o=>o.cat===k).length)}</span></button>`).join('');
fw.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;$$(fw,'button').forEach(x=>x.setAttribute('aria-pressed',x===b));$$(grid,'.opt').forEach(c=>{c.hidden=!(k==='all'||c.dataset.cat===k);});});

// shortlist → enquiry message
const picks=new Set();try{JSON.parse(localStorage.getItem('onusthaan-shortlist')||'[]').forEach(i=>{if(OPTS[i-1])picks.add(i);});}catch(e){}
const sel=document.getElementById('sel'),copyBtn=document.getElementById('copy'),wa=document.getElementById('wa'),ig=document.getElementById('ig');
const message=list=>`নমস্কার অনুষ্ঠান! এই নিমন্ত্রণ স্টাইলগুলো নিয়ে জানতে চাই:\n${list.map(i=>`• ${code(i)} ${OPTS[i-1].bn} (${OPTS[i-1].en})`).join('\n')}\nবিয়ের তারিখ: \nনাম: `;
function renderPicks(){
  $$(grid,'.opt').forEach(c=>{const id=+c.dataset.id,on=picks.has(id);c.classList.toggle('picked',on);const b=$(c,'.pick');b.setAttribute('aria-pressed',on);b.textContent=on?'তালিকায় আছে ✓':'তালিকায় রাখুন';});
  const list=[...picks].sort((a,b)=>a-b);
  sel.innerHTML=list.length?`আপনার তালিকা: <b>${list.map(code).join(', ')}</b>. মেসেজটা কপি করে আমাদের পাঠান।`:'পছন্দের স্টাইলে <b>তালিকায় রাখুন</b> চাপুন, তারপর মেসেজটা কপি করে আমাদের পাঠান।';
  copyBtn.disabled=!list.length;
  if(CONTACT.whatsapp){wa.href=`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message(list.length?list:[]))}`;wa.hidden=false;}
  if(CONTACT.instagram){ig.href=`https://ig.me/m/${CONTACT.instagram}`;ig.hidden=false;}
  try{localStorage.setItem('onusthaan-shortlist',JSON.stringify(list));}catch(e){}
}
grid.addEventListener('click',e=>{const b=e.target.closest('.pick');if(!b)return;const id=+b.closest('.opt').dataset.id;picks.has(id)?picks.delete(id):picks.add(id);renderPicks();});
copyBtn.addEventListener('click',async()=>{const txt=message([...picks].sort((a,b)=>a-b));
  try{await navigator.clipboard.writeText(txt);copyBtn.textContent='কপি হয়েছে';}catch(e){const ta=document.createElement('textarea');ta.value=txt;ta.style.cssText='position:fixed;left:-9999px';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');copyBtn.textContent='কপি হয়েছে';}catch(_){copyBtn.textContent='কপি হয়নি';}ta.remove();}
  setTimeout(()=>copyBtn.textContent='মেসেজ কপি করুন',1800);});
renderPicks();

// open a shared style link (#on-07) on that style
const goHash=()=>{const h=location.hash.slice(1);const c=/^on-\d\d$/.test(h)&&document.getElementById(h);if(!c)return;$$(fw,'button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.k==='all'));$$(grid,'.opt').forEach(x=>x.hidden=false);$$(grid,'.opt.flash').forEach(x=>x.classList.remove('flash'));c.classList.add('flash');setTimeout(()=>c.scrollIntoView({block:'start',behavior:REDUCED?'auto':'smooth'}),250);};
addEventListener('hashchange',goHash);goHash();

