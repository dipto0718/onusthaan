// The live marriage hall. hall.apply(cfg) shows any combination of options; everything on screen is driven by cfg.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { alpana, bloom, foliage, V, clamp, lerp, ease, back, rng, at, part, bake, box, cyl, ball, lathe, cone, canvasTex, glowTex, label, wallWithArch, drape, swag, person } from './kit.js';
import { COLORS, GUESTS, tablesFor } from './data.js';

const HX = 17, HZ0 = -17, HZ1 = 19, MZ = -11.5, SEATS = GUESTS.max, GOLD = '#d9a441';
const O = new THREE.Object3D(), C = new THREE.Color(), ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
const SKIN = ['#e7b088', '#f2c6a1', '#c98a5e', '#dba077', '#b97a50'], SARI = ['#c8102e', '#f7f0e2', '#e25a84', '#2f7d4f', '#e0a030', '#5b3a8c', '#1f6f78', '#d9531e', '#f3c6d4'], PANJ = ['#f3e6c8', '#ffffff', '#7a1e3a', '#1f4f78', '#e88a1a', '#d8c49a', '#3d6b4f'];

export class Hall {
  constructor(canvas, box) {
    this.canvas = canvas; this.box = box; this.lite = Math.min(innerWidth, innerHeight) < 620; this.still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const R = this.R = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.pr = Math.min(this.lite ? 1.6 : 1.75, devicePixelRatio || 1); R.setPixelRatio(this.pr); R.shadowMap.enabled = true; R.shadowMap.autoUpdate = false; this.dirty = 1; this.q = 1; this.slow = 0; this.nf = 0; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
    const S = this.S = new THREE.Scene(); S.environment = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), .04).texture; S.environmentIntensity = .2; S.fog = new THREE.Fog('#3a2030', 45, 150);
    this.cam = new THREE.PerspectiveCamera(42, 1, .1, 400);
    const ctl = this.ctl = new OrbitControls(this.cam, canvas); ctl.enableDamping = true; ctl.dampingFactor = .08; ctl.minDistance = 3; ctl.maxDistance = 46; ctl.maxPolarAngle = 1.5; ctl.minPolarAngle = .12; ctl.minAzimuthAngle = -1.25; ctl.maxAzimuthAngle = 1.25; ctl.enablePan = false; ctl.enabled = false;
    // vertex-coloured material shared by almost everything
    this.mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }); this.gold = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .32, metalness: .75, side: THREE.DoubleSide }); this.soft = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.glow = glowTex(); this.t = 0; this.pop = -9; this.tables = []; this.moved = {}; this.cur = []; this.from = []; this.to = []; this.prev = {}; this.showGuests = true; this.idle = true; this.tick = []; this.day = 0; this.dayTo = 0;
    this.lights(); this.sky(); this.venues(); this.fixed(); this.pointer();
    new ResizeObserver(() => this.size()).observe(box); this.size(); this.view('all', 0);
    this.visible = true; new IntersectionObserver(e => { this.visible = e[0].isIntersecting; }).observe(canvas);
    let last = performance.now(); const loop = now => { requestAnimationFrame(loop); if (!this.visible || document.hidden) { last = now; return; } const ms = now - last, dt = Math.min(.05, ms / 1000); last = now; this.pace(ms); this.t += dt; this.frame(dt); }; requestAnimationFrame(loop);
  }
  pace(ms) { if (this.skip > 0) { this.skip--; return; } this.seen = (this.seen || 0) + 1; if (ms > 38) this.slow++; if (this.seen < 40) return; if (this.slow > 24 && this.pr * this.q > .8) { this.q = Math.max(.8 / this.pr, this.q * .82); this.R.setPixelRatio(this.pr * this.q); } this.seen = this.slow = 0; }
  size() { const w = this.box.clientWidth, h = this.box.clientHeight; if (!w || !h) return; this.R.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); if (this.vname && !this.fly) this.view(this.vname, 0); }
  mesh(g, m = this.mat, cast = true, recv = true) { const x = new THREE.Mesh(g, m); x.castShadow = cast; x.receiveShadow = recv; return x; }
  inst(g, m, n, cast = true) { const x = new THREE.InstancedMesh(g, m, n); x.castShadow = cast; x.receiveShadow = true; x.frustumCulled = false; x.count = 0; return x; }
  group(name, parent = this.S) { this[name] && this.dispose(this[name]); const g = new THREE.Group(); parent.add(g); return this[name] = g; }
  dispose(g) { g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.userData.own) { o.material.map?.dispose(); o.material.dispose(); } }); g.removeFromParent(); }
  sprite(c, s, x, y, z, o = 1) { const p = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glow, color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); p.scale.setScalar(s); p.position.set(x, y, z); return p; }
  points(P, c, size, o = 1) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); if (Array.isArray(c)) g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ size, map: this.glow, color: Array.isArray(c) ? '#fff' : c, vertexColors: Array.isArray(c), transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); p.userData.own = 1; p.frustumCulled = false; return p; }
  sign(text, w, h, x, y, z, opt) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: label(text, 1024, Math.round(1024 * h / w), opt), roughness: .6, emissive: '#fff', emissiveIntensity: .25 })); m.material.emissiveMap = m.material.map; m.position.set(x, y, z); m.userData.own = 1; return m; }

  // ---------------------------------------------------------------- light, sky
  lights() {
    this.hemi = new THREE.HemisphereLight('#ffd9b8', '#6a4632', 1); this.sun = new THREE.DirectionalLight('#ffb877', 2.4); const s = this.sun; s.position.set(-16, 20, 16); s.castShadow = true; s.shadow.mapSize.setScalar(this.lite ? 1536 : 2560); Object.assign(s.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 1, far: 70 }); s.shadow.bias = -.0005; s.shadow.normalBias = .04;
    this.lm = new THREE.PointLight('#ffd09a', 60, 16, 1.6); this.lm.position.set(0, 5.2, MZ + 3.4); this.la = new THREE.PointLight('#ffc98a', 40, 24, 1.5); this.la.position.set(0, 6.5, 3); this.lb = new THREE.PointLight('#ffc98a', 30, 18, 1.5); this.lb.position.set(0, 5, 16);
    this.S.add(this.hemi, s, this.lm, this.la, this.lb);
  }
  sky() {
    const u = this.su = { d: { value: 0 } };
    this.S.add(new THREE.Mesh(new THREE.SphereGeometry(190, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: u, vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform float d;varying vec3 p;vec3 g(vec3 a,vec3 b,vec3 c,float h){return h<.22?mix(a,b,h/.22):mix(b,c,clamp((h-.22)/.6,0.,1.));}
      float hash(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5);}
      void main(){float h=clamp(p.y+.03,0.,1.);vec3 du=g(vec3(1.,.62,.36),vec3(.86,.42,.42),vec3(.25,.22,.44),h);vec3 ni=g(vec3(.2,.13,.27),vec3(.07,.07,.19),vec3(.015,.02,.075),h);
      float s=pow(max(dot(p,normalize(vec3(-.35,.1,-1.))),0.),40.);du+=vec3(1.,.7,.35)*s*.7;vec3 c=mix(du,ni,d);vec2 q=floor(p.xy*170.+p.z*60.);float st=step(.9965,hash(q))*smoothstep(.08,.35,h);c+=st*d*.8;gl_FragColor=vec4(c,1.);
      }` })));
    this.moon = this.sprite('#fff1d0', 26, -48, 62, -150, 0); this.S.add(this.moon);
  }
  // ---------------------------------------------------------------- venues
  venues() { this.ven = { raj: this.raj(), banquet: this.banquet(), lawn: this.lawn() }; for (const k in this.ven) { this.S.add(this.ven[k]); this.ven[k].visible = false; } }
  raj() {
    const G = new THREE.Group(), W = '#f0e6d2', w = 3.4;
    const marble = canvasTex(512, 512, g => { const r = rng(4); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#3a2d2c' : '#efe7da'; g.fillRect(i * 128, j * 128, 128, 128); } for (let k = 0; k < 90; k++) { g.strokeStyle = `rgba(150,130,120,${.1 + r() * .16})`; const x = r() * 512, y = r() * 512; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 40, y + r() * 60, x - 30, y + 60, x + r() * 100, y + 90); g.stroke(); } g.strokeStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i <= 4; i++) { g.strokeRect(i * 128, -2, 128, 516); g.strokeRect(-2, i * 128, 516, 128); } }, [6, 6]);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(HX * 2, HZ1 - HZ0), new THREE.MeshStandardMaterial({ map: marble, roughness: .38 })); f.rotation.x = -Math.PI / 2; f.position.z = (HZ0 + HZ1) / 2; f.receiveShadow = true; G.add(f);
    const out = new THREE.Mesh(new THREE.CircleGeometry(120, 40), new THREE.MeshLambertMaterial({ color: '#8a6248' })); out.rotation.x = -Math.PI / 2; out.position.y = -.06; out.receiveShadow = true; G.add(out);
    // one arcade bay, ground and upper floor
    const low = bake([wallWithArch(w, 4.7, 1.2, 2.3, .5, W), cyl(.2, .23, 3.2, '#fffaf0', -w / 2, 1.75, .62), cyl(.2, .23, 3.2, '#fffaf0', w / 2, 1.75, .62), box(.62, .3, .62, '#fffaf0', -w / 2, .15, .62), box(.62, .3, .62, '#fffaf0', w / 2, .15, .62), box(.58, .22, .58, GOLD, -w / 2, 3.42, .62), box(.58, .22, .58, GOLD, w / 2, 3.42, .62), box(w, .3, .8, '#fffaf0', 0, 4.72, .45), box(w, .12, 1, '#a8442f', 0, 4.93, .5)]);
    const rail = []; for (let i = 0; i < 9; i++) rail.push(cyl(.045, .045, .78, '#fffaf0', -w / 2 + .19 + i * .38, .45, .72, 6)); rail.push(box(w, .1, .16, '#2f5d3a', 0, .88, .72));
    const shut = [-.62, .62].map(x => { const p = [box(1.06, 2.5, .07, '#2f6b45', x, 1.55, -.05)]; for (let i = 0; i < 12; i++) p.push(box(.94, .06, .04, '#24543a', x, .5 + i * .18, .01)); return p; });
    const up = bake([wallWithArch(w, 3.9, 1.12, 1.9, .4, W), rail, shut, box(w, .28, .7, '#fffaf0', 0, 3.98, .35), box(w, .16, .95, '#a8442f', 0, 4.2, .4), cyl(.15, .17, 3, '#fffaf0', -w / 2, 1.5, .5), cyl(.15, .17, 3, '#fffaf0', w / 2, 1.5, .5)]);
    this.rajSide = [];
    const side = (n, place) => { const g = new THREE.Group(); [[low, 0], [up, 5]].forEach(([geo, y]) => { const m = this.inst(geo, this.mat, n); m.count = n; for (let i = 0; i < n; i++) { place(O, i); O.position.y = y; O.updateMatrix(); m.setMatrixAt(i, O.matrix); } g.add(m); }); G.add(g); return g; };
    side(10, (o, i) => { o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); o.position.set(-HX + w / 2 + i * w, 0, HZ0 - .4); });
    for (const s of [-1, 1]) this.rajSide.push([s, side(10, (o, i) => { o.rotation.set(0, -s * Math.PI / 2, 0); o.scale.set(3.6 / w, 1, 1); o.position.set(s * (HX + .4), 0, HZ0 + 1.8 + i * 3.6); })]);
    // lit corridor behind the arches
    const lit = canvasTex(64, 256, g => { const r = g.createLinearGradient(0, 0, 0, 256); r.addColorStop(0, '#5a2a18'); r.addColorStop(.45, '#b5652c'); r.addColorStop(1, '#4a1f14'); g.fillStyle = r; g.fillRect(0, 0, 64, 256); }), lm = new THREE.MeshBasicMaterial({ map: lit });
    const bw = new THREE.Mesh(new THREE.PlaneGeometry(HX * 2 + 6, 9.2), lm); bw.position.set(0, 4.6, HZ0 - 2.6); G.add(bw);
    this.rajSide.forEach(([s, g]) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(HZ1 - HZ0 + 4, 9.2), lm); p.rotation.y = -s * Math.PI / 2; p.position.set(s * (HX + 2.6), 4.6, 1); g.add(p); });
    const roof = [box(HX * 2 + 6, .3, 2.2, '#8f3b2a', 0, 9.3, HZ0 - 1.7)]; G.add(this.mesh(bake(roof)));
    return G;
  }
  banquet() {
    const G = new THREE.Group(), H = 8.4;
    const car = canvasTex(512, 512, g => { g.fillStyle = '#5c1622'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * 128 + 64, y = j * 128 + 64; g.strokeStyle = '#c99a4a'; g.lineWidth = 3; for (let k = 0; k < 8; k++) { g.save(); g.translate(x, y); g.rotate(k * Math.PI / 4); g.beginPath(); g.ellipse(0, -24, 8, 20, 0, 0, 7); g.stroke(); g.restore(); } g.fillStyle = '#c99a4a'; g.beginPath(); g.arc(x - 64, y - 64, 7, 0, 7); g.fill(); g.strokeRect(x - 64, y - 64, 128, 128); } }, [7, 7]);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(HX * 2, HZ1 - HZ0), new THREE.MeshLambertMaterial({ map: car })); f.rotation.x = -Math.PI / 2; f.position.z = 1; f.receiveShadow = true; G.add(f);
    const out = new THREE.Mesh(new THREE.CircleGeometry(120, 40), new THREE.MeshLambertMaterial({ color: '#4b3a35' })); out.rotation.x = -Math.PI / 2; out.position.y = -.06; G.add(out);
    const wt = canvasTex(512, 512, g => { const r = g.createLinearGradient(0, 0, 0, 512); r.addColorStop(0, '#e9d8b8'); r.addColorStop(1, '#d8bd92'); g.fillStyle = r; g.fillRect(0, 0, 512, 512); g.strokeStyle = '#b98a42'; g.lineWidth = 6; g.strokeRect(40, 40, 432, 330); g.lineWidth = 2; g.strokeRect(56, 56, 400, 298); g.fillStyle = '#7a2a2c'; g.fillRect(0, 400, 512, 112); g.fillStyle = '#c99a4a'; g.fillRect(0, 394, 512, 9); const l = g.createRadialGradient(256, 210, 4, 256, 210, 150); l.addColorStop(0, 'rgba(255,240,200,.95)'); l.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = l; g.fillRect(60, 60, 392, 290); g.fillStyle = '#c99a4a'; g.beginPath(); g.ellipse(256, 214, 12, 34, 0, 0, 7); g.fill(); });
    const wall = (w, x, z, ry) => { const t = wt.clone(); t.wrapS = THREE.RepeatWrapping; t.repeat.set(Math.round(w / 4.2), 1); t.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, H), new THREE.MeshLambertMaterial({ map: t, emissiveMap: t, emissive: '#fff', emissiveIntensity: .12 })); m.position.set(x, H / 2, z); m.rotation.y = ry; m.receiveShadow = true; G.add(m); };
    wall(HX * 2, 0, HZ0, 0); wall(HZ1 - HZ0, -HX, 1, Math.PI / 2); wall(HZ1 - HZ0, HX, 1, -Math.PI / 2);
    const ct = canvasTex(256, 256, g => { g.fillStyle = '#f0e4cc'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#c7a467'; g.lineWidth = 10; g.strokeRect(14, 14, 228, 228); const l = g.createRadialGradient(128, 128, 5, 128, 128, 110); l.addColorStop(0, '#fff6dc'); l.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = l; g.fillRect(20, 20, 216, 216); }, [7, 7]);
    const c = new THREE.Mesh(new THREE.PlaneGeometry(HX * 2, HZ1 - HZ0), new THREE.MeshStandardMaterial({ map: ct, emissiveMap: ct, emissive: '#fff', emissiveIntensity: .35 })); c.rotation.x = Math.PI / 2; c.position.set(0, H, 1); G.add(c);
    const P = []; for (const s of [-1, 1]) for (let i = 0; i < 6; i++) P.push(box(.7, H, .5, '#f6ecd8', s * (HX - .3), H / 2, HZ0 + 3 + i * 6), box(.9, .4, .7, GOLD, s * (HX - .3), H - .4, HZ0 + 3 + i * 6), box(.9, .5, .7, '#c7a467', s * (HX - .3), .25, HZ0 + 3 + i * 6)); const pm = this.mesh(bake(P)); G.add(pm); this.banqP = pm;
    return G;
  }
  lawn() {
    const G = new THREE.Group(), r = rng(12);
    const gt = canvasTex(512, 512, g => { g.fillStyle = '#4c7a37'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${r() < .5 ? '30,60,20' : '140,180,80'},${.12 + r() * .2})`; g.fillRect(r() * 512, r() * 512, 1.5, 3 + r() * 5); } }, [22, 22]);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(150, 74), new THREE.MeshLambertMaterial({ map: gt })); f.rotation.x = -Math.PI / 2; f.position.set(0, -.01, 15); f.receiveShadow = true; G.add(f);
    // river with moving light
    this.wu = { t: { value: 0 }, d: this.su.d }; const wa = new THREE.Mesh(new THREE.PlaneGeometry(320, 120), new THREE.ShaderMaterial({ uniforms: this.wu, vertexShader: 'varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}', fragmentShader: `uniform float t,d;varying vec3 w;void main(){float f=clamp((-w.z-24.)/90.,0.,1.);vec3 a=mix(vec3(.34,.24,.26),vec3(.95,.56,.36),f),b=mix(vec3(.03,.05,.12),vec3(.16,.12,.24),f);float s=sin(w.x*1.3+t*.8+sin(w.z*.7))*sin(w.z*2.6-t*1.4);float g=exp(-pow((w.x+34.)*.05,2.));vec3 c=mix(a,b,d)+smoothstep(.72,1.,s)*(.12+g*.5)*vec3(1.,.8,.55);gl_FragColor=vec4(c,1.);}` })); wa.rotation.x = -Math.PI / 2; wa.position.set(0, -1.1, -83); G.add(wa);
    const st = []; for (let i = 0; i < 6; i++) st.push(box(60, .2, .8, i % 2 ? '#a8553c' : '#b9654a', 0, -.1 - i * .19, -22.4 - i * .8)); for (const s of [-1, 1]) st.push(box(1.4, 3.2, 1.4, '#e9dcc4', s * 15, 1.4, -21.6), cone(1.2, 1.6, '#a8442f', s * 15, 3.8, -21.6, 4)); G.add(this.mesh(bake(st)));
    // far bank and Howrah Bridge
    const bank = canvasTex(2048, 256, g => { const q = rng(9); g.clearRect(0, 0, 2048, 256); g.fillStyle = '#2b1c30'; for (let x = 0; x < 2048;) { const w = 24 + q() * 60, h = 24 + q() * 46; g.fillRect(x, 226 - h, w, h + 30); if (q() < .22) { g.beginPath(); g.moveTo(x, 226 - h); g.quadraticCurveTo(x + w / 2, 226 - h - 90, x + w, 226 - h); g.fill(); } g.save(); g.fillStyle = 'rgba(255,205,120,.85)'; for (let k = 0; k < 4; k++) if (q() < .5) g.fillRect(x + q() * w, 232 - h + q() * h * .8, 3, 4); g.restore(); x += w; }
      g.strokeStyle = '#3a2438'; g.lineWidth = 6; const X = 1240, P = [[0, 196], [90, 160], [190, 44], [290, 128], [350, 134], [410, 128], [510, 44], [610, 160], [700, 196]]; g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(X + x, y) : g.moveTo(X + x, y)); g.stroke(); g.lineWidth = 2; for (let i = 0; i < 70; i++) { const x = i * 10, k = P.findIndex(p => p[0] >= x) || 1, [a, b] = P[Math.max(0, k - 1)], [c, d] = P[k]; const y = b + (d - b) * (x - a) / ((c - a) || 1); g.beginPath(); g.moveTo(X + x, y); g.lineTo(X + x + 6, 208); g.stroke(); } g.fillRect(X - 20, 206, 740, 7); g.lineWidth = 9; for (const x of [190, 510]) { g.beginPath(); g.moveTo(X + x, 40); g.lineTo(X + x, 240); g.stroke(); } });
    const bk = new THREE.Mesh(new THREE.PlaneGeometry(230, 28), new THREE.MeshBasicMaterial({ map: bank, transparent: true, fog: false })); bk.position.set(0, 9.6, -100); G.add(bk);
    const tr = bake([cyl(.2, .34, 3.4, '#5a3d28', 0, 1.7, 0, 8), ball(1.7, '#3f6d33', 0, 4.4, 0, 1, .85, 1, 9, 7), ball(1.3, '#4c8040', 1.2, 3.8, .4, 1, .8, 1, 8, 6), ball(1.35, '#35602c', -1.1, 3.9, -.3, 1, .8, 1, 8, 6), ball(1.1, '#5a9048', .2, 5.4, .3, 1, .8, 1, 8, 6)]), T = this.inst(tr, this.soft, 26); let n = 0;
    for (const s of [-1, 1]) for (let i = 0; i < 13; i++) { O.position.set(s * (20 + r() * 10), 0, -18 + i * 3.6 + r() * 2); O.rotation.set(0, r() * 6, 0); O.scale.setScalar(.9 + r() * .8); O.updateMatrix(); T.setMatrixAt(n++, O.matrix); } T.count = n; G.add(T);
    const bp = []; for (const s of [-1, 1]) for (let i = 0; i < 7; i++) bp.push(cyl(.06, .07, 6.6, '#b98a4a', s * (HX - .4), 3.3, HZ0 + 1 + i * 5.6, 7)); G.add(this.mesh(bake(bp)));
    const pave = new THREE.Mesh(new THREE.PlaneGeometry(HX * 2 - 3, HZ1 - HZ0 - 3), new THREE.MeshLambertMaterial({ color: '#cdb892', transparent: true, opacity: .35 })); pave.rotation.x = -Math.PI / 2; pave.position.set(0, .012, 1); pave.receiveShadow = true; G.add(pave);
    return G;
  }
  // ---------------------------------------------------------------- reusable furniture and people
  fixed() {
    const g = GOLD, c = [box(.42, .05, .42, g, 0, .45, 0), box(.38, .06, .38, '#fff4dd', 0, .5, 0)]; for (const x of [-.18, .18]) { c.push(cyl(.018, .015, .45, g, x, .225, -.18, 6), cyl(.018, .015, .98, g, x, .49, .19, 6)); } for (let i = 0; i < 3; i++) c.push(cyl(.011, .011, .42, g, -.09 + i * .09, .72, .19, 5)); c.push(box(.4, .05, .035, g, 0, .96, .19), box(.38, .03, .03, g, 0, .6, .19));
    this.chair = this.inst(bake(c), this.gold, SEATS, !this.lite); this.sash = this.inst(bake([box(.43, .3, .03, '#ffffff', 0, .8, .225), ball(.055, '#ffffff', 0, .8, .26, 1.3, .8, .6)]), this.soft, SEATS, false); this.S.add(this.chair, this.sash);
    const add = (p, n) => { const G = person(p); const b = this.inst(G.body, this.soft, n), h = this.inst(G.head, this.soft, n, false), r = this.inst(G.hair, this.soft, n, false); this.S.add(b, h, r); return { b, h, r }; };
    this.sit = [add({ seated: true, sari: true }, SEATS), add({ seated: true, sari: false }, SEATS)]; this.stand = [add({ sari: true }, 70), add({ sari: false }, 70)];
    const r = rng(77); this.who = Array.from({ length: SEATS }, () => ({ f: r() < .52 ? 0 : 1, skin: SKIN[r() * 5 | 0], c: r(), old: r() < .16, k: .92 + r() * .12, on: r() < .9 })); this.upto = [[0], [0]]; const seen = [0, 0]; this.who.forEach(w => { if (w.on) w.j = seen[w.f]++; this.upto[0].push(seen[0]); this.upto[1].push(seen[1]); });
    this.sit.forEach(p => { p.b.instanceColor = null; });
    this.bl = this.inst(bloom(), new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), this.lite ? 3400 : 7000, false); this.S.add(this.bl);
    this.leaf = this.inst(foliage(), this.mat, this.lite ? 700 : 1500, false); this.S.add(this.leaf); const ring = new THREE.Mesh(new THREE.RingGeometry(1.75, 1.95, 48), new THREE.MeshBasicMaterial({ color: '#ffd166', transparent: true, opacity: 0, depthWrite: false })); ring.rotation.x = -Math.PI / 2; ring.position.y = .03; this.S.add(ring); this.ring = ring;
    const N = 260, p = []; const q = rng(3); for (let i = 0; i < N; i++) p.push(q() * 34 - 17, q() * 9, q() * 36 - 17); this.dust = this.points(p, '#ffdca0', .09, .5); this.S.add(this.dust);
  }
  // ---------------------------------------------------------------- apply a configuration
  apply(cfg) {
    const p = this.prev, c = this.cfg = { ...cfg, extras: [...cfg.extras] }, ch = k => p[k] !== c[k], col = this.col = COLORS[c.color], ex = c.extras.join();
    if (ch('venue')) { for (const k in this.ven) this.ven[k].visible = k === c.venue; this.ctl.maxDistance = 46; }
    const recol = ch('color'); this.dayTo = c.time === 'raat' ? 1 : 0; if (p.time === undefined) this.day = this.dayTo;
    if (recol || ch('mandap')) this.buildMandap(c.mandap);
    if (recol || ch('menu')) this.buildTables(c.menu);
    if (recol || ch('light') || ch('venue')) this.buildLights(c.light);
    if (recol || p.ex !== ex || ch('mode') || ch('venue')) this.buildExtras(c);
    if (recol || ch('venue')) this.buildCloth();
    if (ch('guests') || ch('mode') || ch('batch') || recol) this.seats(p.mode === undefined || this.instant);
    if (recol || ch('mandap') || ch('flowers') || ch('mode') || ch('venue') || p.ex !== ex || ch('guests') || ch('batch')) this.flowers();
    if (p.ex !== ex || ch('mode') || ch('guests') || ch('venue') || p.mode === undefined) this.crowd();
    this.prev = { ...c, ex }; this.dirty = 1;
  }
  // chairs glide between the ceremony rows and the dining tables
  targets() {
    const c = this.cfg, T = []; this.tables = [];
    if (c.mode === 'asor') {
      const n = c.guests, rows = Math.min(16, Math.max(5, Math.ceil(Math.sqrt(n / 2.2)))), per = Math.ceil(n / rows / 2);
      for (let i = 0; i < n; i++) { const row = Math.floor(i / (per * 2)), k = i % (per * 2), s = k % 2 ? 1 : -1, q = k >> 1; T.push({ x: s * (1.75 + q * .66), z: -5.4 + row * 1.12, r: -s * q * .012, s: 1 }); }
    } else {
      const n = tablesFor(c), cols = n <= 8 ? 1 : n <= 24 ? 2 : 3, X = [3.3, 7.1, 10.9];
      for (let i = 0; i < n; i++) { const row = Math.floor(i / (cols * 2)), k = i % (cols * 2), s = k % 2 ? 1 : -1, q = k >> 1, m = this.moved[i]; this.tables.push(m ? { ...m } : { x: s * X[q], z: -5.6 + row * 3.5 }); }
      const seats = Math.min(c.guests, n * GUESTS.perTable); for (let i = 0; i < seats; i++) { const t = this.tables[Math.floor(i / 10)], a = (i % 10) / 10 * Math.PI * 2 + .3; T.push({ x: t.x + Math.sin(a) * 1.36, z: t.z + Math.cos(a) * 1.36, r: a, s: 1 }); }
    }
    return T;
  }
  seats(now) {
    this.to = this.targets(); this.from = this.cur.map(o => ({ ...o })); this.pop = now || this.still ? -9 : this.t; if (now || this.still) this.cur = this.to.map(o => ({ ...o }));
    const sc = this.col.cloth; for (let i = 0; i < SEATS; i++) this.sash.setColorAt(i, C.set(sc)); this.sash.instanceColor.needsUpdate = true; this.paintSit(); this.writeSeats();
  }
  paintSit() { this.who.forEach(w => { if (!w.on) return; const i = w.j, p = this.sit[w.f], L = w.f ? PANJ : SARI; p.b.setColorAt(i, C.set(L[w.c * L.length | 0])); p.h.setColorAt(i, C.set(w.skin)); p.r.setColorAt(i, C.set(w.old ? '#cfcac2' : '#1d1210')); }); this.sit.forEach(p => { for (const k of ['b', 'h', 'r']) p[k].instanceColor.needsUpdate = true; }); }
  writeSeats() {
    const n = Math.max(this.to.length, this.from.length), k = (this.t - this.pop) / 1.15, all = [this.chair, this.sash]; let busy = false;
    for (let i = 0; i < n; i++) {
      const a = this.from[i], b = this.to[i], p = this.pop < 0 ? 1 : clamp((k * 1.6 - i / n * .6)), e = ease(p); if (p < 1) busy = true;
      let o; if (a && b) { const dr = Math.atan2(Math.sin(b.r - a.r), Math.cos(b.r - a.r)); o = { x: lerp(a.x, b.x, e), z: lerp(a.z, b.z, e), r: a.r + dr * e, s: lerp(a.s, 1, e), y: Math.sin(e * Math.PI) * .5 }; } else if (b) o = { x: b.x, z: b.z, r: b.r, s: Math.max(0, back(p)), y: 0 }; else o = { x: a.x, z: a.z, r: a.r, s: a.s * (1 - e), y: 0 };
      if (o.s < .01) o.s = 0; this.cur[i] = o; O.position.set(o.x, o.y || 0, o.z); O.rotation.set(0, o.r, 0); O.scale.setScalar(o.s); O.updateMatrix(); this.chair.setMatrixAt(i, O.matrix); this.sash.setMatrixAt(i, O.matrix);
      const w = this.who[i]; if (w.on) { O.scale.multiplyScalar(b ? w.k : 0); O.updateMatrix(); const q = this.sit[w.f]; q.b.setMatrixAt(w.j, O.matrix); q.h.setMatrixAt(w.j, O.matrix); q.r.setMatrixAt(w.j, O.matrix); }
    }
    if (!busy) { this.cur.length = this.to.length; this.from = []; }
    all.forEach(m => { m.count = busy ? n : this.to.length; m.instanceMatrix.needsUpdate = true; }); const shownTo = busy ? n : this.to.length; this.sit.forEach((q, f) => [q.b, q.h, q.r].forEach(m => { m.count = this.showGuests ? this.upto[f][shownTo] : 0; m.instanceMatrix.needsUpdate = true; })); this.writeTables(); this.busy = busy; this.dirty = 1;
  }
  writeTables() { if (!this.tb) return; const k = this.pop < 0 ? 1 : clamp((this.t - this.pop) / .9), n = this.tables.length; this.tables.forEach((t, i) => { const s = Math.max(0, back(clamp(k * 1.7 - i / n * .7))); O.position.set(t.x, 0, t.z); O.rotation.set(0, i * .7, 0); O.scale.setScalar(s); O.updateMatrix(); this.tb.forEach(m => m.setMatrixAt(i, O.matrix)); }); this.tb.forEach(m => { m.count = n; m.instanceMatrix.needsUpdate = true; }); }
  buildTables(menu) {
    const G = this.group('gTab'), c = this.col, cl = new THREE.LatheGeometry([[0, .76], [.93, .76], [.95, .74], [.98, .4], [1.02, .02]].map(p => new THREE.Vector2(...p)), 56), P = cl.attributes.position;
    for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = Math.atan2(z, x), k = 1 + Math.sin(a * 14) * .055 * clamp((.74 - y) / .7); P.setX(i, x * k); P.setZ(i, z * k); } cl.computeVertexNormals();
    const cloth = bake([part(cl, c.cloth), cyl(.72, .72, .012, c.cloth2, 0, .768, 0, 8), cyl(.95, .95, .01, c.cloth2, 0, .763, 0, 40)]), it = [], br = [];
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + .3, x = Math.sin(a) * .7, z = Math.cos(a) * .7, x2 = Math.sin(a + .2) * .52, z2 = Math.cos(a + .2) * .52;
      if (menu === 'ghor') it.push(part(new THREE.SphereGeometry(1, 10, 6), '#3f8f3c', at(x, .776, z, 0, a, 0, .2, .008, .15)), ball(.055, '#fffdf4', x, .785, z, 1, .6, 1, 7, 5), ball(.032, '#c9571e', x + .06, .785, z, 1, .6, 1, 6, 4), cyl(.034, .026, .08, '#b5603a', x2, .81, z2, 8));
      else if (menu === 'bonedi') { br.push(cyl(.155, .14, .022, '#e2b04a', x, .785, z, 20), cyl(.036, .03, .1, '#e2b04a', x2, .82, z2, 10)); for (let k = 0; k < 3; k++) br.push(cyl(.034, .026, .03, '#d29c35', x + Math.sin(k * 2.1) * .09, .805, z + Math.cos(k * 2.1) * .09, 8)); it.push(ball(.05, '#fff6dc', x, .8, z, 1, .6, 1, 7, 5)); }
      else { br.push(cyl(.17, .17, .012, '#e2b04a', x, .779, z, 24), cyl(.005, .03, .1, '#fff0c8', x2, .83, z2, 8)); it.push(cyl(.135, .11, .02, '#fffdf8', x, .792, z, 20), ball(.05, '#b5603a', x, .808, z, 1.1, .5, .8, 7, 5), ball(.03, '#4f9a3f', x + .05, .808, z + .02, 1, .5, 1, 6, 4), cyl(.034, .02, .1, '#dff0f5', x2, .87, z2, 8), box(.05, .03, .12, c.cloth, x * 1.17, .785, z * 1.17, a)); }
    }
    const r = rng(8); br.push(lathe([[0, .77], [.11, .77], [.05, .86], [.13, 1.0], [.1, 1.08], [0, 1.08]], '#d9a441', 16)); for (let i = 0; i < 26; i++) { const a = r() * 6.28, h = r(), q = Math.cos(h * 1.45) * .24; it.push(part(bloom(1), c.fl[r() * 4 | 0], at(Math.cos(a) * q, 1.1 + Math.sin(h * 1.45) * .2, Math.sin(a) * q, Math.sin(a) * (1.3 - h), 0, -Math.cos(a) * (1.3 - h), .95))); }
    for (let i = 0; i < 4; i++) { const a = i * 1.57; it.push(cyl(.022, .022, .1, '#fff6df', Math.cos(a) * .34, .82, Math.sin(a) * .34, 8), part(new THREE.SphereGeometry(.02, 6, 5), '#ffd27a', at(Math.cos(a) * .34, .895, Math.sin(a) * .34, 0, 0, 0, 1, 1.7, 1))); }
    this.tb = [this.inst(cloth, this.soft, 40), this.inst(bake(it), this.soft, 40, false), this.inst(bake(br), this.gold, 40, false)]; this.tb.forEach(m => G.add(m)); this.writeTables();
  }
  // ---------------------------------------------------------------- mandap
  buildMandap(kind) {
    const G = this.group('gMan'), c = this.col, W = kind === 'shola' ? '#e9e0cd' : '#fffaf0', P = [], A = []; G.position.z = MZ;
    P.push(box(9.2, .3, 6.4, '#8c2030', 0, .15, 0), box(8.6, .14, 5.8, c.cloth2, 0, .37, 0), box(9.24, .05, 6.44, GOLD, 0, .3, 0), box(3.2, .16, .7, '#8c2030', 0, .08, 3.5)); const top = .44;
    this.spots = [];
    if (kind === 'kola') {
      for (const x of [-3.2, 3.2]) for (const z of [-2.1, 2.1]) { P.push(cyl(.15, .2, 3.6, '#a3b85a', x, top + 1.8, z, 12), cyl(.21, .21, .08, '#c8102e', x, top + 1.4, z, 12), cyl(.21, .21, .08, '#c8102e', x, top + 1.6, z, 12)); for (let i = 0; i < 8; i++) { const a = i * .785 + x; const g = new THREE.PlaneGeometry(.62, 2.3, 2, 8), q = g.attributes.position; for (let j = 0; j < q.count; j++) { const v = q.getY(j) / 2.3 + .5; q.setZ(j, v * v * 1.15 + Math.abs(q.getX(j)) * .3); q.setX(j, q.getX(j) * Math.sin(Math.min(1, v * 1.15) * Math.PI * .92 + .16)); q.setY(j, v * 1.7 - v * v * .75); } g.computeVertexNormals(); P.push(part(g, i % 2 ? '#3f9142' : '#58a94e', at(x, top + 3.4, z, 0, a, 0))); } }
      P.push(box(7, .08, 4.9, '#fff7ea', 0, top + 3.5, 0)); for (const z of [-2.45, 2.45]) for (let i = 0; i < 10; i++) P.push(part(new THREE.CircleGeometry(.35, 12, Math.PI, Math.PI), i % 2 ? W : '#c8102e', at(-3.15 + i * .7, top + 3.5, z))); for (const x of [-3.5, 3.5]) for (let i = 0; i < 7; i++) P.push(part(new THREE.CircleGeometry(.35, 12, Math.PI, Math.PI), i % 2 ? W : '#c8102e', at(x, top + 3.5, -2.1 + i * .7, 0, Math.PI / 2)));
      for (const x of [-1.9, 1.9]) A.push(lathe([[0, 0], [.2, 0], [.27, .16], [.14, .36], [.2, .44]], '#c9852e', 18, at(x, top, 2.3))), P.push(ball(.15, '#4f8f3c', x, top + .62, 2.3), cone(.12, .3, '#3f7d3a', x, top + .5, 2.3, 5));
      this.line = [[V(-3.2, 3.9, 2.45), V(0, 3.9, 2.45), .7], [V(0, 3.9, 2.45), V(3.2, 3.9, 2.45), .7], [V(-3.4, 3.9, -2.2), V(-3.4, 3.9, 2.4), .8], [V(3.4, 3.9, -2.2), V(3.4, 3.9, 2.4), .8]]; this.back = 'drape';
    } else if (kind === 'phul') {
      A.push(part(new THREE.TorusGeometry(3.3, .09, 8, 60, Math.PI * 1.24), GOLD, at(0, 3.05, 1.7, 0, 0, -.377)), part(new THREE.TorusGeometry(3.3, .09, 8, 60, Math.PI * 1.24), GOLD, at(0, 3.05, -2.2, 0, 0, -.377))); for (const x of [-3.05, 3.05]) A.push(cyl(.05, .05, 4, GOLD, x, 4.2, -.25, 8, at(x, 4.2, -.25, Math.PI / 2)));
      P.push(drape(3, 5.4, 7, .11, '#fffaf2', at(-2.75, 3.1, -2.35)), drape(3, 5.4, 7, .11, '#fffaf2', at(2.75, 3.1, -2.35)), drape(2.7, 5.4, 6, .1, c.cloth2, at(0, 3.1, -2.45)), swag(3.3, .8, 1.3, c.cloth, at(-1.65, 5.9, 1.55)), swag(3.3, .8, 1.3, c.cloth, at(1.65, 5.9, 1.55)));
      for (const x of [-3.35, 3.35]) P.push(drape(1.1, 4.8, 4, .1, c.cloth, at(x, 2.8, 1.62)));
      this.line = []; for (let i = 0; i < 24; i++) { const a = -.377 + i / 23 * Math.PI * 1.24; for (const z of [1.7, -2.2]) this.spots.push([Math.cos(a) * 3.3, 3.05 + Math.sin(a) * 3.3, z, i % 3 ? 7 : 11, .34]); } this.back = 'wall';
    } else {
      const col = (x, z, h) => [lathe([[0, 0], [.34, 0], [.34, .22], [.2, .32], [.24, .5], [.17, .7], [.17, h - .5], [.25, h - .3], [.32, h - .1], [.32, h], [0, h]], W, 16, at(x, top, z))];
      for (const x of [-3.3, -1.45, 1.45, 3.3]) P.push(col(x, 1.9, 3.7)); for (const x of [-3.3, 3.3]) P.push(col(x, -2.1, 3.7)); for (const x of [-3.3, -1.45, 1.45, 3.3]) A.push(cyl(.2, .2, .08, GOLD, x, top + 2.9, 1.9), cyl(.26, .26, .07, GOLD, x, top + .36, 1.9));
      const f = (w, x, hw) => { const g = wallWithArch(w, 1.7, hw, .3, .16, W, 5); g.applyMatrix4(at(x, top + 2.7, 1.84)); return g; }; P.push(f(2.9, 0, 1.12), f(1.85, -2.37, .68), f(1.85, 2.37, .68), box(7.6, .3, 4.9, W, 0, top + 4.5, -.1), box(7.9, .1, 5.2, GOLD, 0, top + 4.7, -.1));
      const dome = (x, z, s) => [lathe([[0, 0], [.95, 0], [1.05, .1], [.92, .2], [1.12, .55], [1.0, 1.0], [.6, 1.45], [.16, 1.75], [.1, 1.95], [0, 2]], W, 24, at(x, top + 4.7, z, 0, 0, 0, s))], fin = (x, z, s) => [lathe([[0, 0], [.13, 0], [.2, .13], [.05, .3], [.12, .42], [0, .75]], GOLD, 12, at(x, top + 4.7 + 1.95 * s, z, 0, 0, 0, s))];
      P.push(dome(0, -.1, 1.35), dome(-2.9, 1.4, .55), dome(2.9, 1.4, .55), dome(-2.9, -1.7, .55), dome(2.9, -1.7, .55)); A.push(fin(0, -.1, 1.35), fin(-2.9, 1.4, .6), fin(2.9, 1.4, .6), fin(-2.9, -1.7, .6), fin(2.9, -1.7, .6));
      for (let i = 0; i < 24; i++) A.push(cone(.09, .3, GOLD, -3.7 + i * .322, top + 4.9, 2.4, 6)); P.push(drape(6.4, 4, 12, .1, c.cloth, at(0, top + 2, -2.4))); for (let i = 0; i < 8; i++) A.push(part(new THREE.TorusGeometry(.32 + i * .13, .022, 6, 48), i % 2 ? GOLD : '#fff3d0', at(0, top + 2.4, -2.24)));
      this.line = [[V(-3.3, 3.5, 2.2), V(-1.45, 3.5, 2.2), .35], [V(-1.45, 3.5, 2.2), V(1.45, 3.5, 2.2), .5], [V(1.45, 3.5, 2.2), V(3.3, 3.5, 2.2), .35]]; this.back = 'none';
    }
    // sofa, sacred fire, couple, priest
    P.push(box(2.5, .42, .85, c.cloth, 0, top + .27, -1.35), box(2.5, .95, .18, c.cloth, 0, top + .8, -1.72)); A.push(box(2.7, .09, .95, GOLD, 0, top + .05, -1.35), box(2.64, .08, .24, GOLD, 0, top + 1.3, -1.72), ball(.17, GOLD, -1.3, top + .62, -1.2, 1, 1, 2.2), ball(.17, GOLD, 1.3, top + .62, -1.2, 1, 1, 2.2));
    P.push(box(.8, .2, .8, '#a8553c', 0, top + .1, .62), box(.58, .05, .58, '#2a1510', 0, top + .2, .62)); for (let i = 0; i < 5; i++) P.push(cyl(.035, .035, .55, '#5a3420', 0, 0, 0, 6, at(0, top + .23, .62, Math.PI / 2, 0, i * .63)));
    const F = m => at(m[0], m[1], m[2], 0, Math.PI, 0, 1.12), sari = person({ sari: true, seated: true }), pan = person({ sari: false, seated: true }); const tint = (g, col, m) => { const k = g.clone(); const a = k.attributes.color, q = new THREE.Color(col); for (let i = 0; i < a.count; i++) a.setXYZ(i, a.getX(i) * q.r, a.getY(i) * q.g, a.getZ(i) * q.b); return k.applyMatrix4(m); };
    const gm = F([-.48, top - .02, -1.2]), bm = F([.48, top - .02, -1.2]);
    P.push(tint(pan.body, '#f6ead0', gm), tint(pan.head, '#e7b088', gm), tint(pan.hair, '#1d1210', gm), tint(sari.body, '#c8102e', bm), tint(sari.head, '#f2c6a1', bm), tint(sari.hair, '#1d1210', bm), cone(.16, .62, '#fffaf0', -.48, top + 1.78, -1.2, 14), ball(.03, GOLD, -.48, top + 2.1, -1.2), part(new THREE.TorusGeometry(.15, .05, 6, 18), '#c8102e', at(-.48, top + .98, -1.0, .5)), part(new THREE.CylinderGeometry(.18, .15, .16, 14, 1, true), '#fffaf0', at(.48, top + 1.5, -1.2)), cone(.09, .26, '#fffaf0', .48, top + 1.68, -1.1, 8), part(new THREE.SphereGeometry(.19, 14, 10, 0, 6.3, 0, 1.9), '#c8102e', at(.48, top + 1.33, -1.27)), part(new THREE.TorusGeometry(.15, .045, 6, 18), '#fffaf0', at(.48, top + .98, -1.0, .5)));
    const pm = at(1.6, top - .36, .5, 0, Math.PI / 2, 0, 1); P.push(tint(pan.body, '#f6c94c', pm), tint(pan.head, '#dba077', pm), tint(pan.hair, '#d9d4cc', pm));
    G.add(this.mesh(bake(P)), this.mesh(bake(A), this.gold));
    this.fire = [this.sprite('#ff7a1a', .95, 0, top + .42, .62, .6), this.sprite('#ffd27a', .42, 0, top + .34, .62, .85)]; G.add(...this.fire);
  }
  buildCloth() { // aisle runner, venue drapes, buffet
    const G = this.group('gClo'), c = this.col, v = this.cfg.venue, P = [box(2, .02, 23.5, c.cloth, 0, .02, 4.2), box(2.2, .015, 23.5, GOLD, 0, .012, 4.2)];
    if (v === 'raj') for (let i = 0; i < 10; i++) P.push(swag(3.2, .7, .9, i % 2 ? c.cloth : c.cloth2, at(-15.3 + i * 3.4, 9.0, HZ0 + .45)));
    if (v === 'raj') this.rajCl = [-1, 1].map(s => { const m = this.mesh(bake(Array.from({ length: 10 }, (_, i) => swag(3.4, .7, .9, i % 2 ? c.cloth : c.cloth2, at(s * (HX - .45), 9.0, HZ0 + 1.8 + i * 3.6, 0, -s * Math.PI / 2)))), this.soft, false); G.add(m); return [s, m]; }); else this.rajCl = [];
    this.ceil = null; if (v === 'banquet') { const T = []; for (let i = 0; i < 7; i++) T.push(swag(HX * 2 - 1, 1.6, 1.5, i % 2 ? c.cloth2 : '#fffaf2', at(0, 8.3, -13 + i * 4.6))); this.ceil = this.mesh(bake(T), this.mat, false); G.add(this.ceil); for (let i = 0; i < 8; i++) P.push(drape(1.5, 7.4, 4, .12, i % 2 ? c.cloth : c.cloth2, at(-14.7 + i * 4.2, 4.2, HZ0 + .3))); }
    if (v === 'lawn') for (const s of [-1, 1]) for (let i = 0; i < 6; i++) P.push(swag(5.6, .8, .7, i % 2 ? c.cloth : c.cloth2, at(s * (HX - .4), 6.3, HZ0 + 3.8 + i * 5.6, 0, -s * Math.PI / 2)));
    const m = this.mesh(bake(P), this.soft); G.add(m);
    const al = new THREE.Mesh(new THREE.CircleGeometry(3.7, 64), new THREE.MeshLambertMaterial({ map: alpana(), transparent: true })); al.rotation.x = -Math.PI / 2; al.position.set(0, .045, 13.2); al.receiveShadow = true; al.userData.own = 1; G.add(al);
  }
  // ---------------------------------------------------------------- flowers
  flowers() {
    const c = this.cfg, col = this.col, r = rng(31), L = [], lv = c.flowers; this.lf = []; const dens = this.lite ? .55 : 1;
    const cl = (x, y, z, n, s, k = 1) => { n = Math.max(4, Math.round(n * 2.6 * dens)); const gr = Math.max(2, n >> 3); for (let i = 0; i < gr; i++) { const a = r() * 6.28; this.lf.push(x + Math.cos(a) * s * .7, y - s * .15 + r() * s * .3, z + Math.sin(a) * s * .7, s * 1.5); } for (let i = 0; i < n; i++) { const a = r() * 6.28, b = Math.acos(2 * r() - 1), q = s * (.7 + r() * .4); L.push(x + Math.sin(b) * Math.cos(a) * q, y + Math.cos(b) * q * .8, z + Math.sin(b) * Math.sin(a) * q, k * (.75 + r() * .6)); } };
    const gar = (a, b, sag, step = .2, k = .8) => { const n = Math.ceil(a.distanceTo(b) / (step / dens)); for (let i = 0; i <= n; i++) { const t = i / n; L.push(lerp(a.x, b.x, t), lerp(a.y, b.y, t) - Math.sin(t * Math.PI) * sag, lerp(a.z, b.z, t), k); } };
    const M = p => V(p.x, p.y, p.z + MZ); this.line.forEach(([a, b, s]) => gar(M(a), M(b), s)); this.spots.forEach(([x, y, z, n, s]) => cl(x, y, z + MZ, n, s, .95));
    if (this.back === 'wall') for (let i = 0; i < 22; i++) cl(-2.6 + r() * 5.2, 1 + r() * 4.6, MZ - 2.2, 6, .4, .9); if (this.back === 'drape') for (let i = 0; i < 11; i++) gar(V(-3 + i * .6, 3.9, MZ - 2.4), V(-3 + i * .6, 1.2 + (i % 3) * .3, MZ - 2.4), 0, .19);
    for (const s of [-1, 1]) { for (let i = 0; i < 7; i++) cl(s * 1.25, .78, -5.8 + i * 3.4, 8, .26); cl(s * 4.2, .8, MZ + 3.3, 26, .5); cl(s * 2.6, .7, MZ + 3.4, 18, .42); }
    if (lv >= 2) { const xs = HX - .55; for (const s of [-1, 1]) for (let i = 0; i < 10; i++) { const z = HZ0 + 1.8 + i * 3.6; if (c.venue === 'raj') gar(V(s * xs, 4.6, z - 1.8), V(s * xs, 4.6, z + 1.8), .7, .3, 1); else if (c.venue === 'banquet') cl(s * (xs - .2), 5.6, z, 8, .4, 1.1); else gar(V(s * xs, 6.2, z - 1.8), V(s * xs, 6.2, z + 1.8), .8, .34, 1); } for (let i = 0; i < 10; i++) { const x = -15.3 + i * 3.4; if (c.venue !== 'lawn') gar(V(x - 1.7, 4.6, HZ0 + .5), V(x + 1.7, 4.6, HZ0 + .5), .7, .3, 1); } for (const s of [-1, 1]) for (let i = 0; i < 3; i++) cl(s * 5.8, .7 + i * .5, MZ + 1.6 - i * .4, 22, .5 - i * .1); }
    if (lv >= 3) { const h = c.venue === 'banquet' ? 7.6 : 8.4; for (let i = 0; i < 7; i++) { const z = -6 + i * 3.4; gar(V(-HX + 1, h, z), V(0, h - .4, z), 1.5, .32, 1.15); gar(V(0, h - .4, z), V(HX - 1, h, z), 1.5, .32, 1.15); } for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28; const q = i < 8 ? -9.4 : 9.4; gar(V(q + Math.cos(a * 2) * 1.2, h - .6, 7 + Math.sin(a * 2) * 1.2), V(q + Math.cos(a * 2) * 1.2, h - 2.4 - (i % 2) * .6, 7 + Math.sin(a * 2) * 1.2), 0, .24, .9); } }
    if (c.extras.includes('gate')) { for (let i = 0; i < 30; i++) { const a = i / 29 * Math.PI; cl(Math.cos(a) * 2.7, 3.3 + Math.sin(a) * 1.7, 17.6, 7, .32, 1); } for (const s of [-1, 1]) for (let i = 0; i < 7; i++) cl(s * 2.7, .5 + i * .42, 17.6, 6, .3); }
    if (c.extras.includes('car')) { for (const e of [-1, 1]) { gar(V(5.95, 1.05, 23.5 + e * .42), V(7.05, 1.36, 23.5 + e * .12), .04, .11, .62); gar(V(7.5, 1.7, 23.5 + e * .56), V(8.9, 1.7, 23.5 + e * .56), .06, .13, .62); } cl(6.55, 1.36, 23.5, 12, .2, .8); }
    const n = Math.min(this.bl.instanceMatrix.count, L.length / 4); for (let i = 0; i < n; i++) { O.position.set(L[i * 4], L[i * 4 + 1], L[i * 4 + 2]); O.rotation.set(.25 + r() * 1.2, r() * 6.28, r() * .7 - .35); O.scale.setScalar(L[i * 4 + 3]); O.updateMatrix(); this.bl.setMatrixAt(i, O.matrix); this.bl.setColorAt(i, C.set(col.fl[r() * 4 | 0])); }
    const F = this.lf, m2 = Math.min(this.leaf.instanceMatrix.count, F.length / 4); for (let i = 0; i < m2; i++) { O.position.set(F[i * 4], F[i * 4 + 1], F[i * 4 + 2]); O.rotation.set(r() * 1.2 - .6, r() * 6, r() * 1.2 - .6); O.scale.setScalar(F[i * 4 + 3]); O.updateMatrix(); this.leaf.setMatrixAt(i, O.matrix); } this.leaf.count = m2; this.leaf.instanceMatrix.needsUpdate = true; this.bl.count = n; this.bl.instanceMatrix.needsUpdate = true; this.bl.instanceColor.needsUpdate = true;
    const U = this.group('gUrn'), u = []; for (const s of [-1, 1]) for (let i = 0; i < 7; i++) u.push(lathe([[0, 0], [.13, 0], [.06, .12], [.14, .36], [.1, .58], [.13, .62], [0, .62]], GOLD, 14, at(s * 1.25, 0, -5.8 + i * 3.4))); U.add(this.mesh(bake(u), this.gold));
  }
  // ---------------------------------------------------------------- lighting designs
  buildLights(kind) {
    const G = this.group('gLit'), c = this.col, v = this.cfg.venue, h = v === 'banquet' ? 7.4 : v === 'raj' ? 8.6 : 6.6, A = [], B = []; this.twk = []; this.beams = [];
    const str = (a, b, sag, step) => { const n = Math.ceil(a.distanceTo(b) / step); for (let i = 0; i <= n; i++) { const t = i / n; (i % 2 ? A : B).push(lerp(a.x, b.x, t), lerp(a.y, b.y, t) - Math.sin(t * Math.PI) * sag, lerp(a.z, b.z, t)); } };
    const x = HX - .6, many = kind === 'jonaki';
    for (let i = 0; i < (many ? 10 : 4); i++) { const z = -9 + i * (many ? 3 : 8); str(V(-x, h, z), V(x, h, z), 1.4, many ? .42 : .8); if (many) str(V(-x, h, z), V(x, h, z + 3), 1.9, .5); }
    if (many) for (const s of [-1, 1]) for (let i = 0; i < 12; i++) str(V(s * x, h, HZ0 + 1 + i * 3), V(s * x, 1.2, HZ0 + 1 + i * 3), 0, .4);
    for (const P of [A, B]) { const p = this.points(P, '#ffd48a', many ? .42 : .36, 1); G.add(p); this.twk.push(p); }
    if (kind === 'jhar') { const pts = []; for (const [cx, cz, s] of [[-5.6, -1.5, 1.25], [5.6, -1.5, 1.25], [-6.4, 6.5, 1.25], [6.4, 6.5, 1.25], [-12, 2.5, .9], [12, 2.5, .9]]) { const y = h - 1.9, P = [cyl(.02, .02, 2.2, GOLD, cx, y + 1.5, cz, 6), ball(.16 * s, GOLD, cx, y + .35, cz)]; for (const [r, yy, n] of [[1.15, 0, 12], [.68, .42, 8]]) { P.push(part(new THREE.TorusGeometry(r * s, .035, 8, 40), GOLD, at(cx, y + yy, cz, Math.PI / 2))); for (let i = 0; i < n; i++) { const a = i / n * 6.28, px = cx + Math.cos(a) * r * s, pz = cz + Math.sin(a) * r * s; P.push(cyl(.025, .025, .2, '#fff3d6', px, y + yy + .13, pz, 6), cyl(.014, .014, r * s, GOLD, 0, 0, 0, 5, at((cx + px) / 2, y + yy + .02, (cz + pz) / 2, 0, -a, Math.PI / 2)), cone(.04, .2, '#fff6dc', px, y + yy - .16, pz, 5)); pts.push(px, y + yy + .3, pz); } } G.add(this.mesh(bake(P), this.gold, false), this.sprite('#ffcf8a', 5.5 * s, cx, y + .2, cz, .32)); } const p = this.points(pts, '#ffe2ae', .75, 1); G.add(p); this.twk.push(p); }
    if (kind === 'rong') { const P = [], bm = new THREE.MeshBasicMaterial({ color: c.led, transparent: true, opacity: .13, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }); for (const s of [-1, 1]) for (let i = 0; i < 8; i++) { const z = HZ0 + 2.2 + i * 4.4; const m = new THREE.Mesh(new THREE.CylinderGeometry(1.1, .12, 5.6, 16, 1, true), bm); m.position.set(s * (HX - 1), 2.8, z); m.rotation.z = s * .1; G.add(m); P.push(s * (HX - 1.1), .15, z); } for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(.06, 1.5, 11, 18, 1, true).translate(0, -5.5, 0), bm); m.position.set(-7.5 + i * 3, h, MZ - 1.5); G.add(m); this.beams.push(m); } const p = this.points(P, c.led, 2.6, .9); G.add(p); }
    const L = { jonaki: ['#ffd09a', 1], jhar: ['#ffdca8', 1.55], rong: [c.led, 1.15] }[kind]; this.la.color.set(L[0]); this.lb.color.set(L[0]); this.lk = L[1];
  }
  // ---------------------------------------------------------------- everything else in the package
  buildExtras(c) {
    const G = this.group('gExt'), col = this.col, has = k => c.extras.includes(k), P = [], A = []; this.dance = null; this.flash = null; this.drum = null;
    const stall = (x, z, ry, name, bg, items) => { const m = at(x, 0, z, 0, ry), q = [box(3.2, .95, 1, bg, 0, .48, 0), box(3.3, .07, 1.15, '#fff4dc', 0, .98, 0), cyl(.05, .05, 2.9, '#b98a4a', -1.6, 1.45, -.55, 7), cyl(.05, .05, 2.9, '#b98a4a', 1.6, 1.45, -.55, 7), cyl(.05, .05, 2.5, '#b98a4a', -1.6, 1.25, .6, 7), cyl(.05, .05, 2.5, '#b98a4a', 1.6, 1.25, .6, 7)]; for (let i = 0; i < 9; i++) q.push(part(new THREE.PlaneGeometry(.39, 1.55), i % 2 ? '#fffaf0' : bg, at(-1.56 + i * .39, 2.68, .05, -Math.PI / 2 + .28))); q.push(...items); q.forEach(g => g.applyMatrix4(m)); P.push(...q); const s = this.sign(name, 2.5, .56, 0, 0, 0, { bg }); s.position.copy(V(0, 2.32, .92).applyMatrix4(m)); s.rotation.y = ry; G.add(s); };
    // dining counter is part of every booking
    if (c.mode === 'bhoj') { const it = []; for (let i = 0; i < 6; i++) { A.push(part(new THREE.CylinderGeometry(.3, .26, .2, 20), '#e2b04a', at(15.2, 1.1, -7.6 + i * 1.05)), part(new THREE.SphereGeometry(.3, 18, 8, 0, 6.3, 0, 1.57), '#f0cf86', at(15.35, 1.2, -7.6 + i * 1.05, 0, 0, -.55, 1, .7, 1))); it.push(cyl(.25, .25, .03, ['#fff3cf', '#b5491e', '#e0a030', '#7a2c14', '#f7e9c0', '#5a9048'][i], 15.2, 1.2, -7.6 + i * 1.05, 16)); } P.push(box(1.1, .95, 7, col.cloth, 15.2, .48, -5), box(1.2, .07, 7.1, '#fff4dc', 15.2, .98, -5), ...it); const s = this.sign('ভোজ', 2.2, .7, 16.3, 3.1, -5, { bg: '#7a1426' }); s.rotation.y = -Math.PI / 2; G.add(s); }
    if (has('phuchka')) { const r = rng(5), it = [cyl(.34, .26, .55, '#c8102e', -.95, 1.3, 0, 16), cyl(.36, .36, .06, '#f2b134', -.95, 1.58, 0, 16), cyl(.28, .22, .4, '#b98a4a', .15, 1.2, .1, 14)]; for (let i = 0; i < 60; i++) { const h = r(), q = (1 - h) * .5; it.push(ball(.07, '#e3a24a', .95 + Math.cos(i * 2.4) * q * r(), 1.08 + h * .55, Math.sin(i * 2.4) * q * r(), 1, .85, 1, 7, 5)); } stall(-15, 4.5, Math.PI / 2, 'ফুচকা', '#c8402a', it); }
    if (has('mishti')) { const it = []; for (let t = 0; t < 3; t++) { A.push(cyl(.42, .42, .04, '#e2b04a', 0, 0, 0, 20, at(-15 + .1, 1.05, 9.6 - 1 + t))); for (let i = 0; i < 14; i++) { const a = i * 2.4, q = .33 * Math.sqrt(i / 14); it.push(t === 1 ? part(new THREE.TorusGeometry(.075, .024, 6, 12), '#f08a1a', at(-1 + t + Math.cos(a) * q, 1.12 + (i % 3) * .05, Math.sin(a) * q, 1.3, a, 0)) : ball(.075, t ? '#d9a066' : '#fffdf5', -1 + t + Math.cos(a) * q, 1.12 + (i < 5 ? .08 : 0), Math.sin(a) * q, 1, .9, 1, 8, 6)); } } stall(-15, 9.6, Math.PI / 2, 'মিষ্টিমুখ', '#8c5a1a', it); }
    if (has('mehendi')) { P.push(box(3, .16, 3, '#2f7d4f', -14.6, .08, -.4), box(2.8, .05, 2.8, '#e7c66a', -14.6, .18, -.4)); for (let i = 0; i < 6; i++) P.push(ball(.34, ['#e25a84', '#f2b134', '#c8102e', '#5b3a8c', '#e88a1a', '#2f7d8f'][i], -15.7 + (i % 3) * 1.05, .36, -1.5 + (i > 2 ? 2.2 : 0), 1, .5, 1)); P.push(cyl(.4, .4, .06, '#b98a4a', -14.6, .5, -.4, 20), cyl(.05, .05, .34, '#b98a4a', -14.6, .3, -.4, 8), box(.08, 2.6, 2.8, '#2f7d4f', -16.1, 1.4, -.4)); const s = this.sign('মেহেন্দি', 2.4, .7, -16.04, 2.1, -.4, { bg: '#2f7d4f' }); s.rotation.y = Math.PI / 2; G.add(s); }
    if (has('sanai')) { const x = -8.6, z = -10.2; P.push(box(4.4, .6, 3.2, '#7a1426', x, .3, z), box(4.3, .06, 3.1, '#e7c66a', x, .62, z), box(4.44, .06, 3.24, GOLD, x, .54, z)); const p = person({ seated: true, sari: false }), d = person({ sari: false }), tint = (g, k, m) => { const n = g.clone(), a = n.attributes.color, q = new THREE.Color(k); for (let i = 0; i < a.count; i++) a.setXYZ(i, a.getX(i) * q.r, a.getY(i) * q.g, a.getZ(i) * q.b); return n.applyMatrix4(m); };
      const m = at(x - 1.1, .38, z + .2, 0, Math.PI, 0, 1.05); P.push(tint(p.body, '#e88a1a', m), tint(p.head, '#c98a5e', m), tint(p.hair, '#1d1210', m), cyl(.02, .02, .5, '#5a3420', 0, 0, 0, 7, at(x - 1.1, 1.42, z + .58, -1.0)), part(new THREE.ConeGeometry(.09, .2, 12, 1, true), GOLD, at(x - 1.1, 1.24, z + .86, -1.0 + Math.PI)));
      const D = new THREE.Group(), n = at(0, 0, 0, 0, Math.PI, 0, 1.05), Q = [tint(d.body, '#fbf7ee', n), tint(d.head, '#b97a50', n), tint(d.hair, '#1d1210', n), cyl(.27, .27, .66, '#b5232f', 0, 0, 0, 20, at(0, 1.02, .42, 0, 0, Math.PI / 2)), cyl(.28, .28, .07, '#f3e6c8', 0, 0, 0, 20, at(-.34, 1.02, .42, 0, 0, Math.PI / 2)), cyl(.28, .28, .07, '#f3e6c8', 0, 0, 0, 20, at(.34, 1.02, .42, 0, 0, Math.PI / 2))]; for (let i = 0; i < 9; i++) Q.push(part(new THREE.CapsuleGeometry(.05, .8, 2, 6), '#fffdf7', at(-.42 - i * .035, 1.75 + Math.sin(i) * .06, .42 + (i - 4) * .05, (i - 4) * .1, 0, .32 + i * .03))); D.add(this.mesh(bake(Q))); D.position.set(x + 1.05, .65, z + .1); G.add(D); this.drum = D; }
    if (has('gate')) { for (const s of [-1, 1]) P.push(box(.5, 3.4, .5, col.cloth, s * 2.7, 1.7, 17.6), box(.62, .16, .62, GOLD, s * 2.7, 3.42, 17.6)); A.push(part(new THREE.TorusGeometry(2.7, .1, 8, 40, Math.PI), GOLD, at(0, 3.3, 17.6, 0, 0, 0, 1, .63, 1))); G.add(this.sign('শুভ বিবাহ', 3.3, .95, 0, 3.75, 17.86, { bg: col.cloth === '#efe7d6' ? '#8c1626' : col.cloth })); }
    if (has('card')) { P.push(box(.95, 1.9, .08, '#1d1418', 3.95, 1.25, 16.9, -.35), cyl(.3, .34, .06, GOLD, 3.95, .03, 16.9, 16)); const s = this.sign('নিমন্ত্রণ', .82, 1.7, 3.965, 1.25, 16.955, { bg: '#7a1426', font: '230px Galada' }); s.rotation.y = -.35; G.add(s); }
    if (has('photo')) { const b = (x, z, ry) => { const m = at(x, 0, z, 0, ry), q = [0, 2.1, 4.2].map(a => cyl(.018, .018, 1.4, '#222', 0, 0, 0, 5, at(Math.sin(a) * .22, .66, Math.cos(a) * .22, Math.cos(a) * -.32, 0, Math.sin(a) * .32))); q.push(box(.26, .18, .16, '#1b1b1f', 0, 1.45, 0), cyl(.07, .08, .2, '#101014', 0, 0, 0, 12, at(0, 1.45, -.17, Math.PI / 2))); q.forEach(g => g.applyMatrix4(m)); P.push(...q); }; b(-1.55, -7, .25); b(1.55, -6.7, -.25); for (const s of [-1, 1]) P.push(cyl(.03, .03, 2.6, '#222', s * 5.4, 1.3, -7.2, 6), box(.9, .9, .12, '#fffaf0', s * 5.4, 2.7, -7.25, -s * .4)); this.flash = this.sprite('#ffffff', 0, -1.55, 1.6, -7.2, 1); G.add(this.flash); }
    if (has('dj')) { const x = 13.6, z = 6.4; P.push(box(5.4, .12, 5.4, '#15121a', x, .06, z)); const T = this.inst(new THREE.BoxGeometry(.82, .05, .82), new THREE.MeshBasicMaterial({ toneMapped: false }), 36, false); T.userData.own = 1; T.count = 36; for (let i = 0; i < 36; i++) { O.position.set(x - 2.15 + (i % 6) * .86, .14, z - 2.15 + (i / 6 | 0) * .86); O.rotation.set(0, 0, 0); O.scale.setScalar(1); O.updateMatrix(); T.setMatrixAt(i, O.matrix); T.setColorAt(i, C.set(['#7a4dff', '#ffd166', '#ffffff', '#ff4d7d'][(i + (i / 6 | 0)) % 4]).multiplyScalar(.75)); } this.dk = -1; G.add(T); this.dance = T;
      P.push(box(1, 1.1, 2.4, '#1b1420', 16.2, .55, z), box(.7, .1, 2.2, '#2c2433', 16.15, 1.14, z)); for (const s of [-1, 1]) P.push(box(.8, 2.1, .8, '#17131b', 16.2, 1.05, z + s * 2.1), cyl(.28, .28, .04, '#3a3340', 0, 0, 0, 18, at(15.79, .65, z + s * 2.1, 0, 0, Math.PI / 2)), cyl(.22, .22, .04, '#3a3340', 0, 0, 0, 18, at(15.79, 1.4, z + s * 2.1, 0, 0, Math.PI / 2))); const s = this.sign('DJ', 1.9, .75, 15.68, .6, z, { bg: '#2a1036', fg: col.led, border: col.led, font: '300px Marcellus, serif' }); s.rotation.y = -Math.PI / 2; G.add(s); }
    if (has('car')) { const x = 8, z = 23.5, y = '#f2b20f', cr = '#e6e6e6', el = (c, dx, h, dz, sx, sy, sz) => part(new THREE.SphereGeometry(1, 22, 14), c, at(x + dx, h, z + dz, 0, 0, 0, sx, sy, sz));
      P.push(el(y, 0, .76, 0, 2.12, .4, .84), box(3.3, .42, 1.46, y, x, .72, z), el(y, -1.3, .98, 0, .92, .33, .6), el(y, 1.42, .96, 0, .74, .32, .62), );
      const poly = (pts, d, bev) => { const S = new THREE.Shape(); pts.forEach((p, i) => p.length > 2 ? S.quadraticCurveTo(...p) : i ? S.lineTo(...p) : S.moveTo(...p)); return new THREE.ExtrudeGeometry(S, { depth: d, bevelEnabled: bev > 0, bevelSize: bev, bevelThickness: bev, bevelSegments: 3, curveSegments: 8 }).translate(0, 0, -d / 2); };
      P.push(part(poly([[-1.02, .98], [-.72, 1.56, -.3, 1.62], [.2, 1.68, .66, 1.6], [1.08, 1.5, 1.28, .98]], 1.08, .1), y, at(x, 0, z)));
      for (const e of [-1, 1]) P.push(part(poly([[-.74, 1.1], [-.46, 1.47], [-.1, 1.53], [.06, 1.54], [.06, 1.1]], .03, 0), '#1f2b34', at(x, 0, z + e * .65)), part(poly([[.16, 1.1], [.16, 1.54], [.56, 1.5], [.8, 1.4], [.98, 1.1]], .03, 0), '#1f2b34', at(x, 0, z + e * .65)));
      P.push(part(new THREE.BoxGeometry(.04, .46, 1.0), '#1f2b34', at(x - .87, 1.33, z, 0, 0, -.62)), part(new THREE.BoxGeometry(.04, .42, .96), '#1f2b34', at(x + 1.17, 1.33, z, 0, 0, .42)));
      for (const e of [-1, 1]) { P.push(el(y, -1.26, .66, e * .68, .54, .38, .24), el(y, 1.26, .66, e * .68, .54, .38, .22), box(2.3, .04, .03, cr, x, .84, z + e * .845), ball(.15, cr, x - 1.92, .92, z + e * .6), ball(.125, '#fff6d8', x - 1.98, .92, z + e * .6), ball(.07, '#c8102e', x + 2.02, .86, z + e * .56)); for (const w of [-1.26, 1.26]) P.push(cyl(.33, .33, .22, '#17171a', 0, 0, 0, 22, at(x + w, .33, z + e * .76, Math.PI / 2)), cyl(.17, .17, .24, cr, 0, 0, 0, 16, at(x + w, .33, z + e * .76, Math.PI / 2))); }
      P.push(box(.12, .13, 1.7, cr, x - 2.14, .47, z), box(.12, .13, 1.7, cr, x + 2.14, .47, z), box(.1, .3, .72, cr, x - 2.05, .76, z)); for (let i = 0; i < 5; i++) P.push(box(.03, .03, .64, '#4a4a4a', x - 2.11, .66 + i * .05, z));
      G.add(this.sprite('#fff0c0', .8, x - 2.15, .92, z - .6, .7), this.sprite('#fff0c0', .8, x - 2.15, .92, z + .6, .7)); }
    if (P.length) G.add(this.mesh(bake(P))); if (A.length) G.add(this.mesh(bake(A), this.gold));
  }
  // ---------------------------------------------------------------- standing guests and staff
  crowd() {
    const c = this.cfg, r = rng(19), L = [], has = k => c.extras.includes(k), add = (x, z, face, f, d) => L.push({ x, z, r: face, f: f ?? (r() < .5 ? 0 : 1), d });
    const to = (x, z, tx, tz) => Math.atan2(x - tx, z - tz), near = (x, z, n, R) => { for (let i = 0; i < n; i++) { const a = r() * 6.28, q = R * (.6 + r() * .5), px = x + Math.cos(a) * q, pz = z + Math.sin(a) * q; add(px, pz, to(px, pz, x, z) + (r() - .5) * .8); } };
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) add(s * (4.7 + i * .75), MZ + .8 + i * .55, to(s * 5, MZ, 0, MZ), i % 2);
    near(-6, 14.6, 5, 1.2); near(6.4, 14, 5, 1.2); near(0, 21.5, 4, 1.5); add(-1.5, 19.2, 0, 1); add(1.6, 20, .2, 0); add(-13.6, 14.6, 1.2); add(12.8, 13.4, -1);
    if (c.guests > 180) { near(-11.5, 15.8, 6, 1.2); near(11.8, 16.4, 6, 1.2); } if (c.guests > 280) { near(-3.6, 16.2, 4, 1); near(3.6, 16.4, 4, 1); near(-14, -6, 5, 1.1); }
    if (c.mode === 'bhoj') for (let i = 0; i < 5; i++) { add(16.4, -7.4 + i * 1.3, Math.PI / 2, 1); if (i % 2) add(13.9, -7.4 + i * 1.3, -Math.PI / 2); }
    if (has('phuchka')) { add(-16.2, 4.5, -Math.PI / 2, 1); near(-13.2, 4.6, 4, .8); } if (has('mishti')) { add(-16.2, 9.6, -Math.PI / 2, 1); near(-13.2, 9.8, 3, .8); } if (has('mehendi')) near(-13.4, -.4, 3, .8);
    if (has('photo')) { add(-1.75, -6.55, 0, 1); add(1.75, -6.25, 0, 1); } if (has('dj')) { add(17, 6.4, Math.PI / 2, 1); for (let i = 0; i < 9; i++) add(12 + r() * 3.2, 4.8 + r() * 3.2, r() * 6, undefined, 1); }
    this.stood = L.map(o => ({ ...o, k: .93 + r() * .12, ph: r() * 6 })); const n = [0, 0]; this.stood.forEach(o => { const f = o.f, i = o.i = n[f]++; if (i >= 70) return; const p = this.stand[f], q = f ? PANJ : SARI; p.b.setColorAt(i, C.set(q[r() * q.length | 0])); p.h.setColorAt(i, C.set(SKIN[r() * 5 | 0])); p.r.setColorAt(i, C.set(r() < .15 ? '#cfcac2' : '#1d1210')); });
    this.stand.forEach((p, f) => ['b', 'h', 'r'].forEach(k => { p[k].count = Math.min(70, n[f]); p[k].instanceColor.needsUpdate = true; })); this.placeStand(true);
  }
  placeStand(all) { if (!this.stood) return; this.stood.forEach(o => { if (o.i >= 70 || (!all && !o.d)) return; const j = o.d ? Math.abs(Math.sin(this.t * 5 + o.ph)) * .14 : 0; O.position.set(o.x, j + (o.d ? .15 : 0), o.z); O.rotation.set(0, o.r + (o.d ? Math.sin(this.t * 2.2 + o.ph) * .7 : 0), o.d ? Math.sin(this.t * 5 + o.ph) * .08 : 0); O.scale.setScalar(this.showGuests ? o.k : 0); O.updateMatrix(); const p = this.stand[o.f]; p.b.setMatrixAt(o.i, O.matrix); p.h.setMatrixAt(o.i, O.matrix); p.r.setMatrixAt(o.i, O.matrix); }); this.stand.forEach(p => ['b', 'h', 'r'].forEach(k => { p[k].instanceMatrix.needsUpdate = true; })); if (all) this.dirty = 1; }
  guests(on) { this.showGuests = on; this.writeSeats(); this.placeStand(true); }

  // ---------------------------------------------------------------- camera
  shot(n) {
    const t = this.tables[Math.min(4, this.tables.length - 1)] || { x: 3.3, z: -5.6 };
    const g = clamp(((this.cfg?.guests || 200) - 50) / 350); return { all: [0, lerp(9.5, 13, g), lerp(18.5, 26, g), 0, 1, lerp(-4.4, -2.6, g)], hero: [-9, 7.2, 23, 0, 1.6, -3.5], aisle: [0, 2.2, 15.6, 0, 2.2, -10], mandap: [1.9, 2.9, -2.4, 0, 2.5, MZ], table: [t.x + 2.25, 2.7, t.z + 3.2, t.x, .85, t.z], menu: [t.x + 1.2, 2.5, t.z + 1.7, t.x, .82, t.z], top: [0, 40, 3.5, 0, 0, .6], gate: [0, 2.6, 25.5, 0, 2.9, 12], light: [7.5, 4.6, 14, -1.5, 3.7, -5], sanai: [-5.6, 2.2, -4.6, -8.6, 1.5, -10.2], photo: [4.2, 2.4, -3, -1, 1.5, -9], dj: [8.4, 3.2, 10.6, 14, .8, 6], phuchka: [-9.6, 2.3, 6.4, -15, 1.5, 4.5], mishti: [-9.8, 2.4, 11.6, -15, 1.4, 9.6], mehendi: [-9.6, 2.6, 2.4, -14.8, .9, -.5], car: [3.9, 1.85, 28.4, 7.5, 1.05, 23.2], buffet: [9.6, 2.7, -.8, 15.2, 1.2, -5.2] }[n] || [0, 13.5, 27, 0, .6, -2.4];
  }
  view(n, dur = 1.6) {
    const s = this.shot(n), T = V(s[3], s[4], s[5]), wide = n === 'all' || n === 'top' || n === 'hero', a = this.cam.aspect, k = wide ? clamp(1.45 / a, 1, 1.72) : n === 'aisle' ? 1 : clamp(1.05 / a, 1, 1.45), P = V(s[0], s[1], s[2]).sub(T).multiplyScalar(k).add(T); this.vname = n;
    if (!dur || this.still) { this.cam.position.copy(P); this.ctl.target.copy(T); this.ctl.update(); this.fly = null; return Promise.resolve(); }
    return new Promise(res => { this.fly?.res(); this.fly = { a: this.cam.position.clone(), b: P, c: this.ctl.target.clone(), d: T, t: 0, dur, res }; });
  }
  // a still picture of any design, taken with the same engine; the visible canvas is restored in the same tick
  snap(cfg, view, w = 640, h = 480) {
    const k = { cfg: this.cfg, mv: this.moved, p: this.cam.position.clone(), t: this.ctl.target.clone(), a: this.cam.aspect, day: this.day, pr: this.R.getPixelRatio(), fly: this.fly, vn: this.vname, still: this.still }, keep = document.createElement('canvas');
    this.fly = null; this.still = true; this.instant = true; this.moved = {}; this.apply({ ...this.cfg, ...cfg }); this.day = this.dayTo; this.R.setPixelRatio(1); this.R.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.view(view, 0); const run = f => { const o = this.idle; this.idle = false; this.dirty = 1; this.force = true; this.frame(f); this.force = false; this.idle = o; this.skip = 6; }; run(.016); keep.width = w; keep.height = h; keep.getContext('2d').drawImage(this.canvas, 0, 0);
    this.moved = k.mv; this.apply(k.cfg); this.instant = false; this.still = k.still; this.day = k.day; this.cam.position.copy(k.p); this.ctl.target.copy(k.t); this.vname = k.vn; this.fly = k.fly; this.R.setPixelRatio(k.pr); const b = this.box; this.R.setSize(b.clientWidth, b.clientHeight, false); this.cam.aspect = k.a; this.cam.updateProjectionMatrix(); run(0); return keep;
  }
  // ---------------------------------------------------------------- dragging tables
  pointer() {
    const ray = new THREE.Raycaster(), pl = new THREE.Plane(V(0, 1, 0), -.7), hit = V(0, 0, 0), el = this.canvas; let drag = null; this.move = false;
    const pos = e => { const b = el.getBoundingClientRect(); ray.setFromCamera({ x: (e.clientX - b.left) / b.width * 2 - 1, y: -(e.clientY - b.top) / b.height * 2 + 1 }, this.cam); return ray.ray.intersectPlane(pl, hit); };
    const find = e => { if (!this.ctl.enabled || this.cfg?.mode !== 'bhoj' || !pos(e)) return -1; let b = -1, d = 1.15; this.tables.forEach((t, i) => { const q = Math.hypot(t.x - hit.x, t.z - hit.z); if (q < d) { d = q; b = i; } }); return b; };
    el.addEventListener('pointerdown', e => { this.fly?.res(); this.fly = null; this.idle = false; if (e.pointerType !== 'mouse' && !this.move) return; const i = find(e); if (i < 0) return; const t = this.tables[i]; drag = { i, dx: t.x - hit.x, dz: t.z - hit.z, ok: { ...t }, id: e.pointerId }; this.ctl.enabled = false; el.setPointerCapture(e.pointerId); e.stopImmediatePropagation(); }, true);
    el.addEventListener('pointermove', e => { if (!drag) { if (e.pointerType === 'mouse') { const i = find(e); el.style.cursor = i >= 0 ? 'grab' : ''; this.hov = i; } return; } if (!pos(e)) return; el.style.cursor = 'grabbing'; const x = clamp(hit.x + drag.dx, -HX + 2.4, HX - 2.4), z = clamp(hit.z + drag.dz, -7, HZ1 - 2.4), t = this.tables[drag.i]; const free = Math.abs(x) > 2.75 && this.tables.every((o, j) => j === drag.i || Math.hypot(o.x - x, o.z - z) > 3.15); t.x = x; t.z = z; if (free) drag.ok = { x, z }; this.bad = !free; this.hov = drag.i; this.reseat(); });
    const up = () => { if (!drag) return; const t = this.tables[drag.i]; Object.assign(t, drag.ok); this.moved[drag.i] = { x: t.x, z: t.z }; this.bad = false; drag = null; this.ctl.enabled = true; el.style.cursor = ''; this.reseat(); this.onmove?.(); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  }
  reseat() { this.pop = -9; this.from = []; for (let i = 0; i < this.to.length; i++) { const t = this.tables[Math.floor(i / 10)], a = (i % 10) / 10 * Math.PI * 2 + .3; this.to[i] = { x: t.x + Math.sin(a) * 1.36, z: t.z + Math.cos(a) * 1.36, r: a, s: 1 }; } this.writeSeats(); }
  resetTables() { this.moved = {}; if (this.cfg.mode === 'bhoj') this.seats(); }
  // ---------------------------------------------------------------- every frame
  frame(dt) {
    const t = this.t, c = this.cfg; if (!c) return;
    if (this.fly) { const f = this.fly; f.t += dt / f.dur; const e = ease(clamp(f.t)); this.cam.position.lerpVectors(f.a, f.b, e); this.ctl.target.lerpVectors(f.c, f.d, e); this.cam.lookAt(this.ctl.target); if (f.t >= 1) { this.fly = null; f.res(); } }
    else if (this.idle && !this.still) { const p = this.cam.position, q = this.ctl.target, w = Math.cos(t * .16) * .0011; const x = p.x - q.x, z = p.z - q.z; p.x = q.x + x * Math.cos(w) - z * Math.sin(w); p.z = q.z + x * Math.sin(w) + z * Math.cos(w); this.cam.lookAt(q); } else this.ctl.update();
    if (this.busy) this.writeSeats();
    this.day = lerp(this.day, this.dayTo, 1 - Math.exp(-dt * 2.4)); const d = this.day, inn = c.venue === 'banquet'; this.su.d.value = d; this.moon.material.opacity = d * .8;
    this.hemi.color.set('#ffdcc0').lerp(C.set('#8390d8'), inn ? d * .3 : d); this.hemi.intensity = inn ? lerp(1.15, .85, d) : lerp(1.1, .42, d); this.S.environmentIntensity = inn ? .26 : lerp(.24, .1, d); this.sun.color.set('#ffb877').lerp(C.set('#b9c4ff'), d); this.sun.intensity = inn ? lerp(1.2, .6, d) : lerp(2.5, .42, d);
    this.S.fog.color.set('#c98a72').lerp(C.set('#171226'), d); const k = this.lk; this.lm.intensity = lerp(12, 24, d); this.la.intensity = lerp(18, 78, d) * k; this.lb.intensity = lerp(8, 34, d) * k; this.R.toneMappingExposure = lerp(.94, 1.12, d);
    this.twk.forEach((p, i) => { p.material.opacity = lerp(.4, 1, d) * (.8 + .2 * Math.sin(t * (2 + i) + i * 2)); }); this.beams.forEach((b, i) => { b.rotation.set(-.5 + Math.sin(t * .6 + i) * .22, 0, Math.sin(t * .5 + i * 1.3) * .35); });
    this.fire.forEach((f, i) => { const s = (i ? .42 : .95) * (1 + .12 * Math.sin(t * 13 + i) + .08 * Math.sin(t * 23)); f.scale.set(s, s * 1.25, 1); });
    if (this.drum) { this.drum.position.y = .65 + Math.abs(Math.sin(t * 4.2)) * .06; this.drum.rotation.y = Math.sin(t * 2.1) * .2; }
    if (this.dance && Math.floor(t * 3) !== this.dk) { this.dk = Math.floor(t * 3); const q = [this.col.led, '#7a4dff', '#ffd166', '#ffffff', '#ff4d7d']; for (let i = 0; i < 36; i++) this.dance.setColorAt(i, C.set(q[(i * 7 + this.dk * 3 + (i / 6 | 0)) % 5]).multiplyScalar(.75)); this.dance.instanceColor.needsUpdate = true; }
    if (c.extras.includes('dj')) this.placeStand(false);
    if (this.flash) { const q = t % 3.4; this.flash.scale.setScalar(q < .09 ? 1.7 : .001); }
    this.dust.position.y = Math.sin(t * .2) * .4; this.wu.t.value = t; const cx = this.cam.position.x; this.rajSide.forEach(([s, g]) => { const v = s * cx < HX - .6; if (g.visible !== v) { g.visible = v; this.dirty = 1; } }); if (this.ceil) this.ceil.visible = this.cam.position.y < 6.4; this.rajCl?.forEach(([s, m]) => { m.visible = s * cx < HX - .6; });
    const h = this.tables[this.hov]; this.ring.material.opacity = lerp(this.ring.material.opacity, h && c.mode === 'bhoj' ? .85 : 0, .2); this.ring.material.color.set(this.bad ? '#ff4d4d' : '#ffd166'); if (h) { this.ring.position.x = h.x; this.ring.position.z = h.z; }
    if (this.dirty && (!this.busy || this.force || ++this.nf % 3 === 0)) { this.R.shadowMap.needsUpdate = true; this.dirty = 0; }
    this.R.render(this.S, this.cam);
  }
}
