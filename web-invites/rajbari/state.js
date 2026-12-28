// ------------------------------------------------------------ state, camera, transitions
let spread=0,busy=false,NOW=0;const TW_=[];
const tween=(dur,fn,ease=E.io)=>new Promise(res=>{TW_.push({t0:NOW,dur:REDUCED?dur*.35:dur,fn,ease,res});});
const wait=s=>new Promise(r=>setTimeout(r,s*1000*(REDUCED?.35:1)));
const camPos=new THREE.Vector3(),camTgt=new THREE.Vector3(),wantPos=new THREE.Vector3(),wantTgt=new THREE.Vector3();let par=0,camLock=false;
function view(k){const h=innerHeight,vf=THREE.MathUtils.degToRad(cam.fov),hf=2*Math.atan(Math.tan(vf/2)*cam.aspect),ui=h/Math.max(240,h-210);
  if(k===0){const d=Math.max(5.6*ui/2/Math.tan(vf/2),1.6/Math.tan(hf/2));return [new THREE.Vector3(Math.sin(par)*.8,1.7,d),new THREE.Vector3(0,2.5,0)];}
  const z=ZK(k),d=Math.max(3.45*ui/2/Math.tan(vf/2),.84/Math.tan(hf/2));return [new THREE.Vector3(Math.sin(par)*.6,1.6,z+d),new THREE.Vector3(0,1.8,z)];}
function fitCam(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();R.setSize(innerWidth,innerHeight,false);const [p,t]=view(spread);wantPos.copy(p);wantTgt.copy(t);}
let doorOpen=0,burstT0=-99,knockT0=-99,lit=0;
function setDoors(p){doorOpen=p;dL.rotation.y=p*1.9;dR.rotation.y=-p*1.9;}
function swapTo(t){const c=ROOMS[5].couple;c.material.map=t;c.customDepthMaterial.map=t;c.material.needsUpdate=true;}
function arrive(k){ROOMS[k].enter=NOW;sfx('pop');
  if(k===5)setTimeout(()=>{if(spread!==5||busy)return;swapTo(ATEX.wed0);heartT0=NOW;sfx('chime');maybeReveal();},900);}
async function go(dir){
  if(busy)return;const to=spread+dir;if(to<0||to>NSP)return;busy=true;ui();
  if(spread===0){knockT0=NOW;sfxKnock();await wait(.8);sfxCreak();burstT0=NOW;tween(1.6,setDoors);await wait(.75);}
  if(spread===5)swapTo(ATEX.wed1);
  const [p1,t1]=view(to),p0=camPos.clone(),t0=camTgt.clone();camLock=true;
  if(to===0)wait(1.7).then(()=>tween(1.3,p=>setDoors(1-p))).then(()=>sfxKnock(true));
  const dur=(spread===0||to===0)?3.0:2.1;
  await tween(dur,p=>{camPos.lerpVectors(p0,p1,p);camTgt.lerpVectors(t0,t1,p);camPos.y+=Math.sin(p*Math.PI*5)*.025*Math.sin(p*Math.PI);});
  camLock=false;spread=to;fitCam();if(to>=1)arrive(to);busy=false;ui();
}

