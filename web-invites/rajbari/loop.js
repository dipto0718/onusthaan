// ------------------------------------------------------------ loop
fitCam();camPos.copy(wantPos);camTgt.copy(wantTgt);let last=performance.now();
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;NOW=now/1000;
  for(let i=TW_.length-1;i>=0;i--){const w=TW_[i],p=clamp((NOW-w.t0)/w.dur);w.fn(w.ease(p));if(p>=1){TW_.splice(i,1);w.res();}}
  // door: knocker swing, hint glow, seam, burst
  const ka=NOW-knockT0,sw=ka<1.2?Math.sin(ka*18)*.5*Math.exp(-ka*3):0;
  dL.userData.ring.rotation.x=sw;dR.userData.ring.rotation.x=sw;
  const hint=spread===0&&!busy?(.35+.35*Math.sin(NOW*3.2)):0;knockGlow.forEach(g=>g.material.opacity=hint);
  seam.material.opacity=(1-doorOpen)*(.45+.3*Math.sin(NOW*4));
  const ba=NOW-burstT0;burst.material.opacity=ba<2.4?Math.sin(Math.PI*clamp(ba/2.4))*.95:0;const bs=2+7*clamp(ba/2.4);burst.scale.set(bs,bs,1);
  lit=Math.max(lit,doorOpen);
  // rooms: light, board swing, couple pop
  for(let k=1;k<=NSP;k++){const r=ROOMS[k],a=NOW-r.enter;r.light.intensity=(k===5?11:9)*lit*(1+.06*Math.sin(NOW*9+k));
    r.board.rotation.z=Math.sin(NOW*1.3+k)*.012+(a<4?Math.sin(a*5.5)*.09*Math.exp(-a*1.4):0);
    const s=a<1?lerp(.9,1,E.back(clamp(a/.7))):1;r.couple.scale.set(s,s,s);}
  crowd.forEach(c=>{c.m.position.y=c.base+Math.abs(Math.sin(NOW*2.4+c.ph))*c.amp;c.m.rotation.z=Math.sin(NOW*1.5+c.ph)*.02;});
  chands.forEach((c,i)=>c.fl.forEach((f,j)=>{const k=1+.12*Math.sin(NOW*13+i*3+j);f.scale.set(.22*k,.26*k,1);}));
  lanterns.forEach((l,i)=>{const k=1+.1*Math.sin(NOW*11+i*2)+.05*Math.sin(NOW*23+i);l.s.scale.set(.9*k,.9*k,1);l.l.intensity=4*k;});
  // spotlight follows the room in view
  spot.position.set(1.6,4.8,camTgt.z+3.2);spot.target.position.set(0,.8,camTgt.z);spot.intensity=60*lit+8;
  // dust motes
  for(let i=0;i<DN;i++){const d=dseed[i];dpos[i*3]=d[0]+Math.sin(NOW*.5+i)*.12;dpos[i*3+1]=((d[1]+NOW*d[3])%5);dpos[i*3+2]=d[2];}dustGeo.attributes.position.needsUpdate=true;
  // petals in the haldi and wedding rooms
  const pr=(spread===4||spread===5)&&!busy?ROOMS[spread].z:null;
  fall.forEach(p=>{if(pr===null){p.s.visible=false;return;}const a=((NOW*p.sp+p.off)%1),y=4.4-a*4.4;p.s.visible=true;p.s.position.set(p.x+Math.sin(NOW+p.ph)*.12,Math.max(.03,y),pr+p.dz);p.s.scale.set(.07,.07,1);p.s.material.opacity=y<.1?clamp(y/.1):1;p.s.material.rotation=NOW*2+p.ph;});
  const ha=NOW-heartT0;hearts.forEach((h,i)=>{if(ha>2.4||spread!==5){h.visible=false;return;}const a=i/hearts.length*6.283,v=.35+(i%4)*.08;h.visible=true;h.position.set(Math.cos(a)*v*ha,1.1+ha*.45+Math.sin(a)*.06,ROOMS[5].z+.2+Math.sin(a)*v*ha*.3);const s=.09*(1-ha/2.4)+.03;h.scale.set(s,s,1);h.material.opacity=1-ha/2.4;});
  fanush.forEach(f=>{const y=((NOW*f.sp+f.off)%24)-1;f.s.position.set(f.x+Math.sin(NOW*.4+f.off)*.6,y,f.z);f.s.scale.set(f.sz,f.sz*1.5,1);f.s.material.opacity=clamp((y+1)/2)*(1-clamp((y-18)/5));});
  if(!camLock){const k=1-Math.exp(-dt*3.2);camPos.lerp(wantPos,k);camTgt.lerp(wantTgt,k);}
  cam.position.copy(camPos);cam.lookAt(camTgt);R.render(S,cam);requestAnimationFrame(frame);}
requestAnimationFrame(frame);
greet();ui();clearTimeout(failTimer);
const ld=$('#loading');ld.style.opacity='0';setTimeout(()=>ld.hidden=true,650);
window.__ready=true;window.__go=go;window.__state=()=>({spread,busy});
</script>
