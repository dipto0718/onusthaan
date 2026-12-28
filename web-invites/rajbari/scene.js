// ------------------------------------------------------------ fonts, then build everything
lmsg.textContent='ফন্ট লোড হচ্ছে…';
try{await Promise.race([Promise.all(["92px Galada","800 46px 'Noto Serif Bengali'","600 34px 'Noto Serif Bengali'","700 40px 'Hind Siliguri'","600 36px 'Hind Siliguri'","500 30px 'Hind Siliguri'"].map(f=>document.fonts.load(f,'শুভ বিবাহ শ্রেয়সী অনির্বাণ ১৯ আশীর্বাদ বসু বাড়ি'))),new Promise(r=>setTimeout(r,5000))]);}catch(e){}

const canvas=$('#gl');
let R;try{R=new THREE.WebGLRenderer({canvas,antialias:true});}catch(e){lmsg.textContent='এই ফোনে 3D চলছে না। Chrome বা Safari-তে খুলে দেখুন।';throw e;}
R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.15;
const ANI=R.capabilities.getMaxAnisotropy();
const tex=(c,srgb=true)=>{const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANI;return t;};
const S=new THREE.Scene();S.fog=new THREE.FogExp2('#160907',.042);
{const c=mk(8,512),g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#04051a');gr.addColorStop(.45,'#171236');gr.addColorStop(.75,'#3a1c3a');gr.addColorStop(1,'#160907');g.fillStyle=gr;g.fillRect(0,0,8,512);S.background=tex(c);}
const pm=new THREE.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.28;
const cam=new THREE.PerspectiveCamera(50,1,.05,140);
S.add(new THREE.HemisphereLight('#9aa6ff','#2a120a',.32));
const moonL=new THREE.DirectionalLight('#b4c0ff',.55);moonL.position.set(-4,9,7);S.add(moonL);
const spot=new THREE.SpotLight('#ffe2b8',60,16,.62,.7,1.6);spot.castShadow=true;spot.shadow.mapSize.set(1024,1024);spot.shadow.bias=-.0008;spot.shadow.normalBias=.02;S.add(spot,spot.target);
spot.position.set(1.6,4.8,4);spot.target.position.set(0,.8,0);

// ---------- materials & textures
function plaster(base,seed,rust){const c=mk(512,512),g=c.getContext('2d');g.fillStyle=base;g.fillRect(0,0,512,512);const r=rng(seed);
  for(let i=0;i<2600;i++){const x=r()*512,y=r()*512,s=4+r()*26;g.fillStyle=`rgba(${r()<.5?'0,0,0':'255,240,220'},${(.02+r()*.05).toFixed(3)})`;g.beginPath();g.arc(x,y,s,0,7);g.fill();}
  if(rust){g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=3;for(let y=0;y<=512;y+=64){g.beginPath();g.moveTo(0,y);g.lineTo(512,y);g.stroke();for(let x=((y/64)%2)*64;x<512;x+=128){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+64);g.stroke();}}}
  return c;}
const rep=(t,x,y)=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(x,y);return t;};
const wallMat=new THREE.MeshStandardMaterial({map:rep(tex(plaster('#cfa77a',3)),.28,.28),roughness:.9});
const sideMat=new THREE.MeshStandardMaterial({color:'#8a6a48',roughness:.9});
const facadeMat=new THREE.MeshStandardMaterial({map:rep(tex(plaster('#8c2520',5,true)),.3,.3),roughness:.85});
const trimMat=new THREE.MeshStandardMaterial({color:'#ead6a8',metalness:.35,roughness:.4});
const pillarMat=new THREE.MeshStandardMaterial({color:'#efe6d6',roughness:.55});
const goldMat=new THREE.MeshStandardMaterial({color:'#d9a443',metalness:.85,roughness:.3});
const marbleC=mk(1024,1024);{const g=marbleC.getContext('2d'),T=128,r=rng(8);for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=(i+j)%2?'#1b1614':'#ede6da';g.fillRect(i*T,j*T,T,T);}
  for(let k=0;k<160;k++){const x=r()*1024,y=r()*1024;g.strokeStyle=`rgba(${r()<.5?'130,120,110,.28':'255,255,255,.07'})`;g.lineWidth=.6+r()*1.6;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+r()*80-40,y+r()*80-40,x+r()*120-60,y+r()*120-60,x+r()*160-80,y+r()*160-80);g.stroke();}
  g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*T,0);g.lineTo(i*T,1024);g.stroke();g.beginPath();g.moveTo(0,i*T);g.lineTo(1024,i*T);g.stroke();}}
const floorMat=new THREE.MeshStandardMaterial({map:rep(tex(marbleC),1.45,7.2),roughness:.2,metalness:0});
const courtC=mk(256,256);{const g=courtC.getContext('2d');g.fillStyle='#6a2a1c';g.fillRect(0,0,256,256);g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=3;for(let y=0;y<=256;y+=32){g.beginPath();g.moveTo(0,y);g.lineTo(256,y);g.stroke();for(let x=((y/32)%2)*32;x<256;x+=64){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+32);g.stroke();}}}

// ---------- geometry helpers
const DW=1.1,DSP=2.55,DAP=3.9;
const doorArch=(p,w,ap)=>{p.moveTo(-w,0);p.lineTo(-w,DSP);p.quadraticCurveTo(-w,DSP+(ap-DSP)*.95,0,ap);p.quadraticCurveTo(w,DSP+(ap-DSP)*.95,w,DSP);p.lineTo(w,0);p.closePath();return p;};
function cusped(hw,sp,lobes=7){const Rr=hw*1.25,ccx=hw*.25,th1=Math.PI+Math.acos(.2),L=[];
  for(let k=0;k<=lobes;k++){const th=Math.PI+(k/lobes)*(th1-Math.PI);L.push([ccx+Rr*Math.cos(th),sp-Rr*Math.sin(th)]);}
  const all=[...L,...L.slice(0,-1).reverse().map(([x,y])=>[-x,y])];
  return p=>{p.moveTo(-hw,0);p.lineTo(-hw,sp);for(let i=1;i<all.length;i++){const [x0,y0]=all[i-1],[x1,y1]=all[i],mx=(x0+x1)/2,my=(y0+y1)/2;let nx=mx,ny=my-(sp-hw*.2);const nl=Math.hypot(nx,ny)||1;nx/=nl;ny/=nl;const ch=Math.hypot(x1-x0,y1-y0);p.quadraticCurveTo(mx+nx*ch*.38,my+ny*ch*.38,x1,y1);}p.lineTo(hw,0);p.closePath();return p;};}
const box=(w,h,d,mat,x,y,z,shadow=true)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=shadow;m.receiveShadow=true;S.add(m);return m;};
function stand(c,t,w,x,y,z,{shadow=true,ry=0}={}){const h=w*c.height/c.width,geo=new THREE.PlaneGeometry(w,h);geo.translate(0,h/2,0);
  const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:t,alphaTest:.45,side:THREE.DoubleSide,roughness:.85}));m.position.set(x,y,z);m.rotation.y=ry;
  if(shadow){m.castShadow=true;m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:t,alphaTest:.45});}m.receiveShadow=true;S.add(m);return m;}
const ZK=k=>-5-(k-1)*8, AZ=k=>ZK(k)+2.6;

lmsg.textContent='রাজবাড়ি সাজানো হচ্ছে…';
// ---------- art
const coupleC=async(o,lv)=>{const im=await svgImg(coupleSVG(o,lv));const c=mk(620,720);c.getContext('2d').drawImage(im,0,0);return dieCut(c,12);};
const tramC=async()=>{const im=await svgImg(tramSVG());const c=mk(440,344);c.getContext('2d').drawImage(im,0,0);return dieCut(c,8);};
function doorCanvas(mirror){const c=mk(512,1024),g=c.getContext('2d'),W=512,H=1024;
  const gr=g.createLinearGradient(0,0,W,0);gr.addColorStop(0,'#3d0f0b');gr.addColorStop(.5,'#5e1b12');gr.addColorStop(1,'#3d0f0b');g.fillStyle=gr;g.fillRect(0,0,W,H);
  const r=rng(mirror?7:5);for(let i=0;i<200;i++){g.strokeStyle=`rgba(${r()<.5?'0,0,0':'255,200,150'},${(.04+r()*.05).toFixed(3)})`;g.lineWidth=1+r()*2;const x=r()*W;g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+10,H*.3,x-10,H*.6,x+5,H);g.stroke();}
  const gc='#d6a446';
  [[64,330,384,190],[64,570,384,190],[64,810,384,150]].forEach(([x,y,pw,ph])=>{g.strokeStyle=gc;g.lineWidth=10;g.strokeRect(x,y,pw,ph);g.lineWidth=3;g.strokeRect(x+18,y+18,pw-36,ph-36);
    const cx=x+pw/2,cy=y+ph/2;for(let i=0;i<12;i++){g.save();g.translate(cx,cy);g.rotate(i*Math.PI/6);g.fillStyle=gc;g.beginPath();g.ellipse(0,-30,8,24,0,0,7);g.fill();g.restore();}
    g.fillStyle='#8a1c1c';g.beginPath();g.arc(cx,cy,14,0,7);g.fill();g.strokeStyle=gc;g.lineWidth=4;g.stroke();
    for(let i=0;i<=6;i++)for(const yy of [y-15,y+ph+15]){g.fillStyle=gc;g.beginPath();g.arc(x+i*pw/6,yy,6,0,7);g.fill();}});
  g.strokeStyle=gc;g.lineWidth=5;for(let i=0;i<6;i++){g.beginPath();g.arc(mirror?0:W,300,70+i*42,mirror?Math.PI*1.5:Math.PI,mirror?Math.PI*2:Math.PI*1.5);g.stroke();}
  return c;}
function plaqueCanvas(){const c=mk(920,224),g=c.getContext('2d');g.fillStyle='#5a0f1b';g.fillRect(0,0,920,224);g.strokeStyle='#e3b04b';g.lineWidth=8;g.strokeRect(10,10,900,204);g.lineWidth=2;g.strokeRect(24,24,872,176);
  txt(g,'বসু বাড়ি',460,100,'96px Galada','#f0c869');txt(g,'স্থাপিত ১৮৯২',460,176,"600 30px 'Hind Siliguri'",'#e8c98a');return c;}
function shutterCanvas(){const c=mk(200,360),g=c.getContext('2d');g.fillStyle='#efe2c8';g.fillRect(0,40,200,320);g.beginPath();g.moveTo(0,60);g.quadraticCurveTo(100,-20,200,60);g.fill();
  g.fillStyle='#2f5d3a';g.fillRect(18,70,78,270);g.fillRect(104,70,78,270);g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=3;for(let y=80;y<336;y+=12){g.beginPath();g.moveTo(22,y);g.lineTo(92,y);g.moveTo(108,y);g.lineTo(178,y);g.stroke();}
  g.fillStyle='#ffd98a';g.globalAlpha=.55;g.fillRect(96,70,8,270);g.globalAlpha=1;return c;}
function garlandCanvas(){const c=mk(900,300),g=c.getContext('2d');g.strokeStyle='#6b4a2a';g.lineWidth=4;g.beginPath();g.moveTo(10,24);g.lineTo(890,24);g.stroke();
  for(let i=0;i<30;i++){g.save();g.translate(20+i*29.5,24);g.rotate(.3*(i%2?1:-1));g.fillStyle='#2f7d32';g.beginPath();g.ellipse(0,14,7,17,0,0,7);g.fill();g.restore();}
  for(let s=0;s<3;s++){const x0=20+s*290;for(let k=0;k<=14;k++){const t=k/14,x=x0+290*t,y=30+120*Math.sin(Math.PI*t);g.fillStyle=k%2?'#ffb703':'#f77f00';g.beginPath();g.arc(x,y,13,0,7);g.fill();}}
  for(const x of [20,310,600,890])for(let k=0;k<6;k++){g.fillStyle=k%2?'#fffaf0':'#d62839';g.beginPath();g.arc(x,46+k*26,11,0,7);g.fill();}
  return c;}
function ballCanvas(col){const c=mk(64,64),g=c.getContext('2d');g.translate(32,32);for(let i=0;i<14;i++){g.rotate(Math.PI/7);g.fillStyle=col;g.beginPath();g.ellipse(0,-14,7,14,0,0,7);g.fill();}g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.arc(0,0,8,0,7);g.fill();return c;}
function lanternCanvas(){const c=mk(64,96),g=c.getContext('2d');const gl=g.createRadialGradient(32,60,4,32,52,40);gl.addColorStop(0,'rgba(255,220,150,.9)');gl.addColorStop(1,'rgba(255,140,60,0)');g.fillStyle=gl;g.fillRect(0,0,64,96);
  const lg=g.createLinearGradient(0,30,0,76);lg.addColorStop(0,'#ff9b3d');lg.addColorStop(1,'#ffe39c');g.fillStyle=lg;g.beginPath();g.moveTo(20,32);g.lineTo(44,32);g.lineTo(48,74);g.lineTo(16,74);g.closePath();g.fill();return c;}
const BW=1024,BH=720,boardC=[],boardT=[];
function boardBase(g,seed){g.fillStyle='#4a140f';g.fillRect(0,0,BW,BH);const r=rng(seed);for(let i=0;i<300;i++){g.strokeStyle=`rgba(${r()<.5?'0,0,0':'255,190,140'},${(.05+r()*.08).toFixed(3)})`;g.lineWidth=1+r()*2;const y=r()*BH;g.beginPath();g.moveTo(0,y);g.lineTo(BW,y+r()*20-10);g.stroke();}
  g.strokeStyle='#d9a443';g.lineWidth=12;g.strokeRect(16,16,BW-32,BH-32);
  g.fillStyle='#fbf1e0';g.fillRect(46,46,BW-92,BH-92);for(let i=0;i<2600;i++){g.fillStyle=`rgba(${r()<.5?'120,80,40':'255,255,255'},${(.02+r()*.05).toFixed(3)})`;g.fillRect(46+r()*(BW-92),46+r()*(BH-92),2,2);}
  g.strokeStyle='#c9973f';g.lineWidth=3;g.strokeRect(62,62,BW-124,BH-124);g.fillStyle='#d9a443';for(const [x,y] of [[31,31],[BW-31,31],[31,BH-31],[BW-31,BH-31]]){g.beginPath();g.arc(x,y,13,0,7);g.fill();}}
const EXTRA={3:'দুই বাড়িতেই আশীর্বাদ, ধান-দূর্বা আর মিষ্টিমুখ',4:'হলুদ কোটা, শঙ্খ আর উলুধ্বনি',5:'শুভদৃষ্টি · মালাবদল · সাতপাক · সিঁদুরদান',6:'প্রীতিভোজ ও নতুন বউয়ের প্রথম ভাত'};
function drawBoard(k){const g=boardC[k].getContext('2d');boardBase(g,40+k);
  const M=BW-150;
  if(k===1){txt(g,'শ্রী শ্রী প্রজাপতয়ে নমঃ',BW/2,124,"600 36px 'Noto Serif Bengali'",'#8c1626');txt(g,`প্রিয় ${guestName()},`,BW/2,196,"800 54px 'Noto Serif Bengali'",'#4a1410',undefined,M);
    txt(g,`আমাদের কন্যা শ্রীমতী ${C.bride}-র সহিত`,BW/2,276,"600 40px 'Noto Serif Bengali'",'#4a1410',undefined,M);txt(g,`শ্রীমান ${C.groom}-এর শুভ বিবাহে`,BW/2,334,"600 40px 'Noto Serif Bengali'",'#4a1410',undefined,M);
    txt(g,'আপনার সপরিবারে উপস্থিতি একান্ত কাম্য।',BW/2,392,"600 40px 'Noto Serif Bengali'",'#4a1410',undefined,M);txt(g,`— ${C.parents}`,BW/2,468,"500 32px 'Hind Siliguri'",'#8c5a3a',undefined,M);
    divider(g,BW/2,530,360);txt(g,`${C.bride} ও ${C.groom}`,BW/2,604,'76px Galada','#a3122a');}
  else if(k===2){txt(g,'আমাদের গল্প',BW/2,140,'96px Galada','#a3122a');txt(g,'কলেজ স্ট্রিটের বইপাড়ায় প্রথম দেখা,',BW/2,240,"600 40px 'Noto Serif Bengali'",'#4a1410',undefined,M);txt(g,'এক ভাঁড় চায়ে শুরু হওয়া গল্প…',BW/2,298,"600 40px 'Noto Serif Bengali'",'#4a1410',undefined,M);
    g.strokeStyle='#c9973f';g.lineWidth=3;g.beginPath();g.moveTo(230,404);g.lineTo(794,404);g.stroke();[[230,'২০১৯','প্রথম দেখা'],[512,'২০২৪','প্রস্তাব'],[794,'২০২৭','শুভ বিবাহ']].forEach(([x,y,l])=>{g.fillStyle='#c8102e';g.beginPath();g.arc(x,404,14,0,7);g.fill();txt(g,y,x,468,"800 40px 'Noto Serif Bengali'",'#8c1626');txt(g,l,x,522,"500 32px 'Hind Siliguri'",'#5a3a2a');});}
  else if(EV[k]){const ev=EV[k];txt(g,ev.name,BW/2,146,'100px Galada','#a3122a');divider(g,BW/2,226,360);txt(g,ev.when,BW/2,300,"700 48px 'Hind Siliguri'",'#4a1410',undefined,M);txt(g,ev.time,BW/2,368,"600 44px 'Hind Siliguri'",'#8c1626',undefined,M);txt(g,ev.where,BW/2,434,"600 40px 'Hind Siliguri'",'#5a3a2a',undefined,M);txt(g,EXTRA[k],BW/2,508,"500 32px 'Hind Siliguri'",'#8a6a4a',undefined,M);txt(g,'ম্যাপ আর ক্যালেন্ডার নিচের বোতামে',BW/2,592,"600 26px 'Hind Siliguri'",'#b08a3a');}
  else if(k===7){txt(g,'আসছেন তো?',BW/2,168,'108px Galada','#a3122a');divider(g,BW/2,256,360);txt(g,'আপনার উপস্থিতিই আমাদের আশীর্বাদ',BW/2,330,"600 44px 'Noto Serif Bengali'",'#4a1410',undefined,M);txt(g,'নিচে RSVP করে জানিয়ে দিন',BW/2,400,"500 36px 'Hind Siliguri'",'#7a4a32');txt(g,`— ${C.fam}`,BW/2,486,"600 36px 'Hind Siliguri'",'#8c5a3a');}
  if(boardT[k])boardT[k].needsUpdate=true;}
for(let k=1;k<=NSP;k++){boardC[k]=mk(BW,BH);drawBoard(k);boardT[k]=tex(boardC[k]);}
const ART={banana:bananaCanvas(),diyas:diyasCanvas(),bridge:bridgeCanvas(),alpana:alpanaCanvas(),kula:kulaCanvas(),fishL:fishCanvas(-1),fishR:fishCanvas(1),bowl:bowlCanvas(),canopy:canopyCanvas(),lights:lightsCanvas(),welcome:archCanvas('স্বাগতম'),
  wed0:await coupleC('wedding',0),wed1:await coupleC('wedding',1),casual:await coupleC('casual',0),holud:await coupleC('holud',0),tram:await tramC(),garland:garlandCanvas(),plaque:plaqueCanvas(),shutter:shutterCanvas()};
const ATEX={};for(const k in ART)ATEX[k]=tex(ART[k]);
const glowT=tex(glowCanvas('255,178,80')),coreT=tex(glowCanvas('255,244,214',64)),whiteGlow=tex(glowCanvas('255,236,200'));
const glowSprite=(t,s,x,y,z,o=1)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:o}));sp.scale.set(s,s,1);sp.position.set(x,y,z);S.add(sp);return sp;};

// ---------- exterior: forecourt, facade, doors
const court=new THREE.Mesh(new THREE.PlaneGeometry(16,14),new THREE.MeshStandardMaterial({map:rep(tex(courtC),5,4),roughness:.9}));court.rotation.x=-Math.PI/2;court.position.set(0,-.24,7);court.receiveShadow=true;S.add(court);
box(3.3,.12,.5,pillarMat,0,-.06,.25);box(3.9,.12,.5,pillarMat,0,-.18,.75);
{const a=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.MeshStandardMaterial({map:ATEX.alpana,alphaTest:.4,roughness:.9}));a.rotation.x=-Math.PI/2;a.position.set(0,-.232,2.3);a.receiveShadow=true;S.add(a);}
{const fs=new THREE.Shape();fs.moveTo(-7,-.3);fs.lineTo(7,-.3);fs.lineTo(7,8.5);fs.lineTo(-7,8.5);fs.closePath();fs.holes.push(doorArch(new THREE.Path(),DW,DAP));
  const f=new THREE.Mesh(new THREE.ExtrudeGeometry(fs,{depth:.6,bevelEnabled:false}),[facadeMat,sideMat]);f.position.z=-.6;f.receiveShadow=true;S.add(f);
  const ts=doorArch(new THREE.Shape(),DW+.2,DAP+.26);ts.holes.push(doorArch(new THREE.Path(),DW,DAP));const t=new THREE.Mesh(new THREE.ExtrudeGeometry(ts,{depth:.7,bevelEnabled:false}),trimMat);t.position.z=-.62;S.add(t);}
box(14,.2,.3,trimMat,0,4.15,.08,false);box(14,.24,.34,trimMat,0,7.0,.08,false);box(14,.16,.26,trimMat,0,.0,.06,false);
{const p=new THREE.Mesh(new THREE.BoxGeometry(2.3,.56,.1),[sideMat,sideMat,sideMat,sideMat,new THREE.MeshStandardMaterial({map:ATEX.plaque,roughness:.5,metalness:.2}),sideMat]);p.position.set(0,4.62,.08);S.add(p);}
for(const x of [-3.2,3.2])for(const y of [1.0,4.95])stand(ART.shutter,ATEX.shutter,1.0,x,y,.02,{shadow:false});
stand(ART.garland,ATEX.garland,2.7,0,3.02,.68,{shadow:false});
for(const x of [-1.68,1.68])stand(ART.banana,ATEX.banana,.75,x,-.24,.5);
stand(ART.diyas,ATEX.diyas,1.7,0,-.12,1.0,{shadow:false});
const lanterns=[-1.78,1.78].map(x=>{box(.2,.3,.2,goldMat,x,2.85,.25,false);const s=glowSprite(glowT,.9,x,2.85,.4);const l=new THREE.PointLight('#ffb05a',4,7,1.6);l.position.set(x,2.85,.6);S.add(l);return {s,l};});
const doorMat=side=>{const t=tex(doorCanvas(side>0));t.repeat.set(1/DW,1/DAP);t.offset.set(side<0?1:0,0);return [new THREE.MeshStandardMaterial({map:t,roughness:.55,metalness:.1}),new THREE.MeshStandardMaterial({color:'#2a0c08',roughness:.8})];};
function door(side){const s=new THREE.Shape();
  if(side<0){s.moveTo(-DW,0);s.lineTo(-DW,DSP);s.quadraticCurveTo(-DW,DSP+(DAP-DSP)*.95,0,DAP);s.lineTo(0,0);s.closePath();}
  else{s.moveTo(0,0);s.lineTo(0,DAP);s.quadraticCurveTo(DW,DSP+(DAP-DSP)*.95,DW,DSP);s.lineTo(DW,0);s.closePath();}
  const geo=new THREE.ExtrudeGeometry(s,{depth:.12,bevelEnabled:false});geo.translate(side<0?DW:-DW,0,0);
  const m=new THREE.Mesh(geo,doorMat(side));m.castShadow=m.receiveShadow=true;const grp=new THREE.Group();grp.add(m);grp.position.set(side<0?-DW:DW,0,-.34);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.085,.017,10,28),goldMat);ring.position.set(side<0?DW-.17:-DW+.17,1.32,.15);grp.add(ring);
  const boss=new THREE.Mesh(new THREE.SphereGeometry(.04,12,8),goldMat);boss.position.set(ring.position.x,1.42,.14);grp.add(boss);
  S.add(grp);grp.userData.ring=ring;return grp;}
const dL=door(-1),dR=door(1);
const knockGlow=[dL,dR].map(d=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:whiteGlow,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0}));s.scale.set(.5,.5,1);s.position.copy(d.userData.ring.position);s.position.z+=.05;d.add(s);return s;});
const seam=new THREE.Mesh(new THREE.PlaneGeometry(.05,3.6),new THREE.MeshBasicMaterial({color:'#ffd08a',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));seam.position.set(0,1.8,-.2);S.add(seam);
const burst=glowSprite(whiteGlow,2,0,1.9,-1.4,0);

// ---------- interior hall
const hallLen=64;
const floor=new THREE.Mesh(new THREE.PlaneGeometry(10.4,hallLen),floorMat);floor.rotation.x=-Math.PI/2;floor.position.set(0,0,-hallLen/2);floor.receiveShadow=true;S.add(floor);
const beamC=mk(256,256);{const g=beamC.getContext('2d');g.fillStyle='#24100a';g.fillRect(0,0,256,256);g.fillStyle='#3a1c10';for(let y=0;y<256;y+=64)g.fillRect(0,y,256,22);}
const ceilEnd=AZ(7)-.6;
const ceil=new THREE.Mesh(new THREE.PlaneGeometry(10.4,-ceilEnd),new THREE.MeshStandardMaterial({map:rep(tex(beamC),3,10),roughness:.9}));ceil.rotation.x=Math.PI/2;ceil.position.set(0,5.4,ceilEnd/2);S.add(ceil);
for(const sx of [-1,1]){const w=new THREE.Mesh(new THREE.PlaneGeometry(-ceilEnd,5.4),wallMat);w.rotation.y=-sx*Math.PI/2;w.position.set(sx*5.2,2.7,ceilEnd/2);w.receiveShadow=true;S.add(w);}
const AHW=1.55,ASP=2.9;
function archWall(zf){const s=new THREE.Shape();s.moveTo(-5.2,0);s.lineTo(5.2,0);s.lineTo(5.2,6.4);s.lineTo(-5.2,6.4);s.closePath();s.holes.push(cusped(AHW,ASP)(new THREE.Path()));
  const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.6,bevelEnabled:false,curveSegments:5}),[wallMat,sideMat]);m.position.z=zf-.6;m.receiveShadow=true;m.castShadow=true;S.add(m);
  const ts=cusped(AHW+.16,ASP)(new THREE.Shape());ts.holes.push(cusped(AHW,ASP)(new THREE.Path()));const t=new THREE.Mesh(new THREE.ExtrudeGeometry(ts,{depth:.68,bevelEnabled:false,curveSegments:5}),trimMat);t.position.z=zf-.64;S.add(t);
  for(const sx of [-1,1]){const x=sx*(AHW+.45);const c=new THREE.Mesh(new THREE.CylinderGeometry(.16,.19,2.9,20),pillarMat);c.position.set(x,1.45,zf+.14);c.castShadow=c.receiveShadow=true;S.add(c);
    box(.52,.2,.52,pillarMat,x,3.0,zf+.14);box(.48,.18,.48,pillarMat,x,.09,zf+.14);box(.36,.04,.36,goldMat,x,2.88,zf+.14,false);}
  for(let i=0;i<9;i++){const a=Math.PI*(.12+i*.095);glowSprite(coreT,.09,Math.cos(a)*(AHW+.08)*-1,ASP+Math.sin(a)*1.75,zf+.06,.9);}}
const ballTs=['#f77f00','#ffb703','#fffaf0','#d62839'].map(c=>tex(ballCanvas(c)));
function strands(zc,cols){[-2.4,-1.9,-1.45,1.45,1.9,2.4].forEach((x,i)=>{const n=7+((i*3)%5);for(let k=0;k<n;k++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:ballTs[cols[k%cols.length]],alphaTest:.4}));s.position.set(x,5.3-k*.17,zc+((i%3)-1)*.45);s.scale.set(.17,.17,1);S.add(s);}});}
function chandelier(x,y,z){const g=new THREE.Group();const r1=new THREE.Mesh(new THREE.TorusGeometry(.42,.02,8,40),goldMat);r1.rotation.x=Math.PI/2;const r2=new THREE.Mesh(new THREE.TorusGeometry(.22,.018,8,30),goldMat);r2.rotation.x=Math.PI/2;r2.position.y=-.18;
  const rod=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,1.2,6),goldMat);rod.position.y=.6;g.add(r1,r2,rod);const fl=[];
  for(let i=0;i<8;i++){const a=i/8*6.283;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));s.position.set(Math.cos(a)*.42,.08,Math.sin(a)*.42);s.scale.set(.22,.26,1);g.add(s);fl.push(s);}
  const c=new THREE.Sprite(new THREE.SpriteMaterial({map:whiteGlow,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.5}));c.scale.set(1.1,1.1,1);c.position.y=-.1;g.add(c);
  g.position.set(x,y,z);S.add(g);return {g,fl};}
const LIGHT={1:'#ffc58a',2:'#ffb978',3:'#ffd09a',4:'#ffd23f',5:'#ff9a66',6:'#ffc070',7:'#ffd6a0'};
const DECOR={
  1:[['banana',.62,-1.12,0,.25],['banana',.62,1.12,0,.25],['diyas',1.6,0,0,1.0]],
  2:[['bridge',3.4,0,0,-1.7],['tram',1.05,-1.25,0,.4]],
  3:[['alpana',1.7,0,.62,-1.3],['kula',.46,1.02,0,.4]],
  4:[['fishL',.46,-.98,0,.6],['fishR',.46,.98,0,.6],['bowl',.32,.6,0,.85]],
  5:[['canopy',2.9,0,0,-.85],['banana',.62,-1.32,0,-.55],['banana',.62,1.32,0,-.55],['diyas',1.6,0,0,1.0]],
  6:[['lights',3.0,0,.1,-.95],['diyas',1.6,0,0,1.0]],
  7:[['welcome',2.5,0,0,-.95]],
};
const COUPLE={1:'wed0',2:'casual',3:'casual',4:'holud',5:'wed1',6:'wed0',7:'wed0'};
const ROOMS=[null],chands=[];
for(let k=1;k<=NSP;k++){const z=ZK(k);archWall(AZ(k));
  DECOR[k].forEach(([key,w,x,y,dz])=>stand(ART[key],ATEX[key],w,x,y,z+dz));
  const cp=stand(ART[COUPLE[k]],ATEX[COUPLE[k]],1.25,0,0,z);
  const bg=new THREE.Group();bg.position.set(0,3.32,z-.12);
  const bm=new THREE.Mesh(new THREE.BoxGeometry(2.0,1.4,.06),[sideMat,sideMat,sideMat,sideMat,new THREE.MeshStandardMaterial({map:boardT[k],roughness:.7}),sideMat]);bm.position.y=-.72;bm.castShadow=true;bg.add(bm);
  for(const x of [-.8,.8]){const ch=new THREE.Mesh(new THREE.CylinderGeometry(.009,.009,2.1,6),goldMat);ch.position.set(x,1.05,0);bg.add(ch);}S.add(bg);
  if(k<7)chands.push(chandelier(0,4.35,z+.8));
  const l=new THREE.PointLight(LIGHT[k],0,9,1.8);l.position.set(0,3.7,z+1.4);S.add(l);
  ROOMS.push({z,couple:cp,board:bg,light:l,enter:-99});}
strands(ZK(1)+.3,[2,3]);strands(ZK(4)+.2,[0,1]);strands(ZK(5)+.2,[1,0,2]);
// guests and relatives: outside the door (0) and in every room
lmsg.textContent='অতিথিরা আসছেন…';
const CROWD={
  0:[['dhaki',-2.35,1.0],['sanai',2.35,1.0],['plate',-3.1,1.9],['shankh',3.1,1.9],['kidG',-1.9,2.6],['friend',3.7,3.1],['uncle',-3.8,3.2],['thakuma',4.6,2.2]],
  1:[['plate',-1.55,-.2],['shankh',1.55,-.2],['dadu',-.95,-1.25],['thakuma',.95,-1.25],['kidG',-2.25,.3],['uncle',2.3,-.45]],
  2:[['friend',-1.5,-.3],['friendF',1.5,-.3],['uncle',-.95,-1.3],['aunt',.95,-1.3],['kidB',2.25,.3]],
  3:[['thakuma',-1.5,-.3],['dadu',1.5,-.3],['purohit',-.95,-1.3],['plate',.95,-1.3],['aunt',-2.3,-.6]],
  4:[['shankh',-1.5,-.2],['ulu',1.5,-.2],['plate',-.95,-1.3],['aunt',.95,-1.3],['kidG',2.25,.3],['friendF',-2.3,-.55]],
  5:[['dhaki',-1.6,-.1],['sanai',1.6,-.1],['shankh',-.98,-1.35],['ulu',.98,-1.35],['purohit',2.35,-.6],['dadu',-2.35,-.6]],
  6:[['friend',-1.5,-.3],['friendF',1.5,-.3],['uncle',-.95,-1.3],['aunt',.95,-1.3],['kidB',-2.25,.3],['kidG',2.25,.3]],
  7:[['friendF',-1.5,-.2],['uncle',1.5,-.2],['kidG',-.85,-1.2],['kidB',.85,-1.2],['thakuma',-2.25,-.6],['dadu',2.25,-.6]],
};
const PT={};for(const k in PEOPLE)PT[k]=tex(await personC(k));
const crowd=[];
for(const r in CROWD){const k=+r,z0=k?ZK(k):0,y0=k?0:-.24;
  CROWD[r].forEach(([t,x,dz],i)=>{const c=PCACHE[t],h=PEOPLE[t].kid?.82:1.18,w=h*c.width/c.height;const m=stand(c,PT[t],w,x,y0,z0+dz,{ry:-x*.08});
    crowd.push({m,ph:i*1.7+k,amp:PEOPLE[t].kid?.04:t==='dhaki'?.035:.012,base:y0});});}
// festoon lights: across every room and on the facade (one Points object)
{const P=[],Cl=[],cols=[[1,.85,.45],[1,.6,.25],[1,.45,.55],[1,.95,.8]];let n=0;
  const bulb=(x,y,z)=>{P.push(x,y,z);Cl.push(...cols[n++%4]);};
  for(let k=1;k<7;k++)for(const dz of [1.8,.2,-1.6])for(let x=-4.6;x<=4.6;x+=.34)bulb(x,5.12-.6*(1-(x/4.6)**2),ZK(k)+dz);
  for(let x=-6.8;x<=6.8;x+=.3)bulb(x,4.05-.18*Math.abs(Math.sin(x*1.1)),.18);
  for(let x=-6.8;x<=6.8;x+=.3)bulb(x,6.9-.2*Math.abs(Math.sin(x*.9)),.2);
  for(const x of [-6.7,-4.6,4.6,6.7])for(let y=.6;y<6.9;y+=.3)bulb(x,y,.18);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(Cl,3));
  S.add(new THREE.Points(g,new THREE.PointsMaterial({size:.16,map:tex(glowCanvas('255,255,255',64)),vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false})));}
// ancestor portraits on the side walls
function portraitCanvas(f){const c=mk(300,380),g=c.getContext('2d');g.fillStyle='#b8862b';g.fillRect(0,0,300,380);g.fillStyle='#e9c46a';g.fillRect(10,10,280,360);g.fillStyle='#8a6420';g.fillRect(22,22,256,336);
  const bg=g.createRadialGradient(150,170,20,150,190,190);bg.addColorStop(0,'#6a4a2e');bg.addColorStop(1,'#1e120a');g.fillStyle=bg;g.fillRect(30,30,240,320);
  g.fillStyle='#d9b48a';g.beginPath();g.ellipse(150,150,46,56,0,0,7);g.fill();g.fillStyle=f?'#8c1626':'#f3e6c8';g.beginPath();g.moveTo(60,350);g.quadraticCurveTo(70,230,150,220);g.quadraticCurveTo(230,230,240,350);g.closePath();g.fill();
  g.fillStyle='#1d1210';if(f){g.beginPath();g.ellipse(150,120,52,40,0,Math.PI,0);g.fill();g.fillStyle='#8c1626';g.beginPath();g.ellipse(150,118,60,48,0,Math.PI*1.05,-.05*Math.PI);g.fill();}else{g.beginPath();g.ellipse(150,104,48,22,0,Math.PI,0);g.fill();g.fillStyle='#f3e6c8';g.fillRect(104,86,92,24);}
  g.fillStyle='#2a1712';g.fillRect(126,146,10,6);g.fillRect(164,146,10,6);if(!f){g.fillRect(132,172,36,6);}return c;}
{const pc=[portraitCanvas(0),portraitCanvas(1)],pt=pc.map(c=>tex(c));for(let k=1;k<7;k++)for(const sx of [-1,1]){const i=(k+(sx>0?1:0))%2;const m=new THREE.Mesh(new THREE.PlaneGeometry(.9,1.14),new THREE.MeshStandardMaterial({map:pt[i],roughness:.5,metalness:.1}));m.rotation.y=-sx*Math.PI/2;m.position.set(sx*5.17,2.75,ZK(k)+.6);S.add(m);}}
// neighbouring houses beside the rajbari
{const c=mk(256,384),g=c.getContext('2d');g.fillStyle='#2a1a22';g.fillRect(0,0,256,384);const r=rng(17);for(let y=24;y<370;y+=44)for(let x=18;x<240;x+=46){g.fillStyle=r()<.45?'#ffcf7a':'#1a1016';g.fillRect(x,y,24,30);}
  const t=tex(c);for(const sx of [-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(6,10,4),new THREE.MeshStandardMaterial({map:t,emissive:'#3a2010',emissiveMap:t,emissiveIntensity:.9,roughness:.9}));b.position.set(sx*10.3,4.8,-2.2);S.add(b);}}
// night sky, moon, rising fanush lanterns
{const N=360,p=new Float32Array(N*3),r=rng(8);for(let i=0;i<N;i++){p[i*3]=r()*160-80;p[i*3+1]=9+r()*60;p[i*3+2]=-70-r()*10;}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));S.add(new THREE.Points(g,new THREE.PointsMaterial({size:.35,color:'#fff6e0',fog:false})));
  const N2=120,p2=new Float32Array(N2*3);for(let i=0;i<N2;i++){p2[i*3]=r()*40-20;p2[i*3+1]=9+r()*25;p2[i*3+2]=r()*20-10;}const g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.BufferAttribute(p2,3));S.add(new THREE.Points(g2,new THREE.PointsMaterial({size:.12,color:'#fff6e0',fog:false})));}
{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:whiteGlow,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));m.position.set(-9,20,-70);m.scale.set(20,20,1);S.add(m);
  const c=mk(64,64),g=c.getContext('2d');g.fillStyle='#fff3d4';g.beginPath();g.arc(32,32,30,0,7);g.fill();const d=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(c),fog:false}));d.position.set(-9,20,-69.8);d.scale.set(3.6,3.6,1);S.add(d);}
const lanT=tex(lanternCanvas()),fanush=Array.from({length:22},(_,i)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:lanT,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));S.add(s);const r=rng(60+i);return {s,x:r()*16-8,z:ZK(7)-3-r()*22,off:r()*20,sp:.4+r()*.4,sz:.45+r()*.4};});
// dust motes, falling petals, hearts
const DN=420,dpos=new Float32Array(DN*3),dseed=[];{const r=rng(12);for(let i=0;i<DN;i++)dseed.push([r()*8-4,r()*5,-1-r()*56,.05+r()*.18]);}
{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(dpos,3));S.add(new THREE.Points(g,new THREE.PointsMaterial({size:.045,map:tex(glowCanvas('255,214,150',64)),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false})));var dustGeo=g;}
const petalTs=[tex(petalCanvas('#c8102e')),tex(petalCanvas('#f77f00')),tex(petalCanvas('#ffb703'))];
const fall=Array.from({length:46},(_,i)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:petalTs[i%3],transparent:true,depthWrite:false}));s.visible=false;S.add(s);const r=rng(100+i);return {s,x:r()*3-1.5,dz:r()*2.6-1,ph:r()*6.28,sp:.14+r()*.16,off:r()*2};});
const heartTex=tex(heartCanvas()),hearts=Array.from({length:14},()=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:heartTex,transparent:true,depthWrite:false}));s.visible=false;S.add(s);return s;});
let heartT0=-99;

// ---------- door sounds (play once audio is unlocked)
function sfxKnock(soft){if(typeof AC==='undefined'||!AC)return;const t=AC.currentTime;for(const dt of soft?[0]:[0,.26,.48]){const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.setValueAtTime(soft?90:150,t+dt);o.frequency.exponentialRampToValueAtTime(55,t+dt+.13);
  g.gain.setValueAtTime(soft?.5:.7,t+dt);g.gain.exponentialRampToValueAtTime(.001,t+dt+.18);o.connect(g);g.connect(sfxBus);o.start(t+dt);o.stop(t+dt+.2);
  const n=AC.createBufferSource(),b=AC.createBuffer(1,AC.sampleRate*.05|0,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);n.buffer=b;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;const ng=AC.createGain();ng.gain.value=.55;n.connect(lp);lp.connect(ng);ng.connect(sfxBus);n.start(t+dt);}}
function sfxCreak(){if(typeof AC==='undefined'||!AC)return;const t=AC.currentTime,o=AC.createOscillator(),bp=AC.createBiquadFilter(),g=AC.createGain(),lfo=AC.createOscillator(),lg=AC.createGain();
  o.type='sawtooth';o.frequency.setValueAtTime(85,t);o.frequency.linearRampToValueAtTime(140,t+.6);o.frequency.linearRampToValueAtTime(70,t+1.5);bp.type='bandpass';bp.frequency.value=750;bp.Q.value=7;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.09,t+.15);g.gain.linearRampToValueAtTime(.05,t+1.1);g.gain.exponentialRampToValueAtTime(.001,t+1.6);lfo.frequency.value=21;lg.gain.value=.04;lfo.connect(lg);lg.connect(g.gain);
  o.connect(bp);bp.connect(g);g.connect(sfxBus);o.start(t);o.stop(t+1.7);lfo.start(t);lfo.stop(t+1.7);sfx('flip');setTimeout(()=>sfx('chime'),900);}

