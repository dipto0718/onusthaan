// Small geometry + texture toolkit for the 3D hall.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, p) => a + (b - a) * p;
export const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const back = t => 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2);
export function rng(s) { let a = s >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const E = new THREE.Euler(), Q = new THREE.Quaternion();
export const at = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => new THREE.Matrix4().compose(V(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)).clone(), V(sx, sy, sz));
// one coloured part: geometry + colour + placement
export function part(g, color, m) {
  g = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
  if (m) g.applyMatrix4(m);
  const c = new THREE.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g;
}
export const bake = parts => { const g = mergeGeometries(parts.flat(Infinity).filter(Boolean)); g.computeBoundingSphere(); return g; };
export const box = (w, h, d, c, x = 0, y = 0, z = 0, ry = 0) => part(new THREE.BoxGeometry(w, h, d), c, at(x, y, z, 0, ry));
export const cyl = (r1, r2, h, c, x = 0, y = 0, z = 0, s = 14, m) => part(new THREE.CylinderGeometry(r1, r2, h, s), c, m || at(x, y, z));
export const ball = (r, c, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx, w = 10, h = 8) => part(new THREE.SphereGeometry(r, w, h), c, at(x, y, z, 0, 0, 0, sx, sy, sz));
export const lathe = (pts, c, s = 18, m) => part(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), s), c, m);
export const cone = (r, h, c, x, y, z, s = 14) => part(new THREE.ConeGeometry(r, h, s), c, at(x, y, z));
export function canvasTex(w, h, draw, rep) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t;
}
export const glowTex = () => canvasTex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.22, 'rgba(255,255,255,.6)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
export function label(text, w = 1024, h = 256, { bg = '#8c1626', fg = '#ffe9b8', font = "150px Galada", border = '#e9b94f' } = {}) {
  return canvasTex(w, h, g => { g.fillStyle = bg; g.fillRect(0, 0, w, h); if (border) { g.strokeStyle = border; g.lineWidth = 12; g.strokeRect(12, 12, w - 24, h - 24); } g.fillStyle = fg; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 8, w - 80); });
}
// cusped (multifoil) arch outline, y up
export function cusped(p, hw, sp, lobes = 5) {
  const R = hw * 1.25, cx = hw * .25, th = Math.PI + Math.acos(.2), L = [];
  for (let k = 0; k <= lobes; k++) { const a = Math.PI + k / lobes * (th - Math.PI); L.push([cx + R * Math.cos(a), sp - R * Math.sin(a)]); }
  const all = [...L, ...L.slice(0, -1).reverse().map(([x, y]) => [-x, y])];
  p.moveTo(-hw, 0); p.lineTo(-hw, sp);
  for (let i = 1; i < all.length; i++) { const [a, b] = all[i - 1], [c, d] = all[i], mx = (a + c) / 2, my = (b + d) / 2; let nx = mx, ny = my - (sp - hw * .2); const l = Math.hypot(nx, ny) || 1, ch = Math.hypot(c - a, d - b) * .38; p.quadraticCurveTo(mx + nx / l * ch, my + ny / l * ch, c, d); }
  p.lineTo(hw, 0); p.closePath(); return p;
}
export function wallWithArch(w, h, hw, sp, depth, c, lobes) {
  const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(-w / 2, h); s.closePath(); s.holes.push(cusped(new THREE.Path(), hw, sp, lobes));
  return part(new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 4 }), c);
}
// hanging cloth with folds
export function drape(w, h, folds, amp, c, m) {
  const g = new THREE.PlaneGeometry(w, h, folds * 6, 6), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const u = p.getX(i) / w + .5, v = .5 - p.getY(i) / h; p.setZ(i, Math.sin(u * folds * Math.PI * 2) * amp * (.4 + .6 * v)); }
  g.computeVertexNormals(); return part(g, c, m);
}
// swag of cloth between two points (x span w, sag s)
export function swag(w, s, t, c, m) {
  const g = new THREE.PlaneGeometry(w, t, 20, 5), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const u = p.getX(i) / w + .5, v = p.getY(i) / t + .5, k = Math.sin(u * Math.PI); p.setY(i, -k * s * (1.25 - v * .75) + (v - 1) * t * .35 * (.5 + k * .5)); p.setZ(i, Math.sin(v * Math.PI * 3) * .05 * k); }
  g.computeVertexNormals(); return part(g, c, m);
}
// a layered blossom (small quads folded into petals) and a spray of leaves
export function bloom(simple) {
  const P = []; for (const [n, r, h, t] of simple ? [[6, .1, 0, .25], [4, .06, .03, .8]] : [[7, .12, 0, .2], [6, .09, .025, .6], [4, .055, .045, 1.05]]) for (let i = 0; i < n; i++) { const g = new THREE.BufferGeometry(); const w = r * .52, c = Math.cos(t), s = Math.sin(t); g.setAttribute('position', new THREE.Float32BufferAttribute([0, h, 0, -w, h + s * r * .6, c * r * .62, 0, h + s * r, c * r * 1.05, w, h + s * r * .6, c * r * .62], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals(); P.push(part(g, simple ? '#ffffff' : ['#d8d0d0', '#f2ecec', '#ffffff'][P.length < 7 ? 0 : P.length < 13 ? 1 : 2], at(0, 0, 0, 0, i / n * 6.283 + h * 20, 0))); }
  return bake(P);
}
export function foliage() { const P = []; for (let i = 0; i < 7; i++) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, -.07, .06, .16, 0, .05, .36, .07, .06, .16], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals(); P.push(part(g, i % 2 ? '#3f7d3a' : '#5c9a4c', at(0, 0, 0, -.35 + (i % 3) * .3, i * .9, 0))); } return bake(P); }
export function alpana() {
  return canvasTex(1024, 1024, g => { g.translate(512, 512); g.strokeStyle = g.fillStyle = '#fffaf0'; g.lineCap = 'round'; g.fillStyle = 'rgba(140,28,40,.92)'; g.beginPath(); g.arc(0, 0, 500, 0, 7); g.fill(); g.fillStyle = '#fffaf0'; g.lineWidth = 8;
    const pet = (n, a, b, w, o = 0, fill) => { for (let k = 0; k < n; k++) { g.save(); g.rotate(k * 6.283 / n + o); g.beginPath(); g.moveTo(0, -a); g.bezierCurveTo(w, -(a + (b - a) * .35), w * .55, -(b - (b - a) * .08), 0, -b); g.bezierCurveTo(-w * .55, -(b - (b - a) * .08), -w, -(a + (b - a) * .35), 0, -a); fill ? g.fill() : g.stroke(); g.restore(); } }, ring = (r, w = 8) => { g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); g.lineWidth = 8; }, dot = (n, r, s) => { for (let k = 0; k < n; k++) { const a = k * 6.283 / n; g.beginPath(); g.arc(Math.cos(a) * r, Math.sin(a) * r, s, 0, 7); g.fill(); } };
    pet(8, 14, 78, 30, 0, 1); ring(96); pet(16, 112, 214, 36); pet(16, 132, 190, 14, 0, 1); dot(32, 236, 8); ring(256, 6); pet(24, 270, 372, 24, .13); ring(392); dot(48, 412, 6); pet(12, 424, 488, 60, .26); dot(12, 462, 9); ring(496, 6); });
}
export function person({ seated = false, sari = true } = {}) { // returns {body, head, hair}; body is white so instance colour tints it
  const w = '#ffffff', y = '#ffe08a';
  if (seated) return {
    body: bake([lathe([[0, .44], [.19, .44], [.17, .7], [.185, .92], [.08, 1.02], [0, 1.03]], w, 9), ball(.2, w, 0, .52, -.17, .95, .52, 1.35, 8, 5), lathe([[0, 0], [.2, 0], [.17, .3], [.17, .5], [0, .52]], w, 8, at(0, 0, -.32)), cyl(.205, .205, .05, y, 0, .05, -.32, 10),
      part(new THREE.CapsuleGeometry(.05, .3, 1, 5), w, at(-.2, .76, -.1, .7, 0, -.15)), part(new THREE.CapsuleGeometry(.05, .3, 1, 5), w, at(.2, .76, -.1, .7, 0, .15))]),
    head: bake([ball(.125, w, 0, 1.17, 0, 1, 1.12, 1), cyl(.05, .06, .1, w, 0, 1.04, 0, 8), ball(.017, '#3a2520', -.043, 1.18, -.118, 1, 1.3, .6, 5, 4), ball(.017, '#3a2520', .043, 1.18, -.118, 1, 1.3, .6, 5, 4), sari ? ball(.011, '#c8102e', 0, 1.222, -.121, 1, 1, .6, 5, 3) : null]),
    hair: bake([ball(.135, w, 0, 1.2, .03, 1, 1.05, 1), sari ? ball(.07, w, 0, 1.17, .15, 1, 1, 1, 7, 5) : null]),
  };
  return {
    body: bake([lathe(sari ? [[0, 0], [.27, 0], [.23, .3], [.17, .8], [.19, 1.12], [.185, 1.26], [.08, 1.37], [0, 1.38]] : [[0, .0], [.17, 0], [.18, .5], [.2, .62], [.185, 1.0], [.205, 1.26], [.08, 1.37], [0, 1.38]], w, 14), sari ? cyl(.262, .272, .07, y, 0, .05, 0, 14) : cyl(.203, .203, .03, y, 0, .6, 0, 12),
      part(new THREE.CapsuleGeometry(.05, .46, 1, 5), w, at(-.235, 1.02, -.02, .15, 0, -.16)), part(new THREE.CapsuleGeometry(.05, .46, 1, 5), w, at(.235, 1.02, -.02, .15, 0, .16)), sari ? part(new THREE.TorusGeometry(.2, .035, 5, 16), y, at(0, 1.08, 0, 1.1, .5, 0)) : null]),
    head: bake([ball(.125, w, 0, 1.53, 0, 1, 1.12, 1), cyl(.05, .06, .12, w, 0, 1.4, 0, 8), ball(.017, '#3a2520', -.043, 1.54, -.118, 1, 1.3, .6, 5, 4), ball(.017, '#3a2520', .043, 1.54, -.118, 1, 1.3, .6, 5, 4), sari ? ball(.011, '#c8102e', 0, 1.582, -.121, 1, 1, .6, 5, 3) : null]),
    hair: bake([ball(.135, w, 0, 1.56, .03, 1, 1.05, 1), sari ? ball(.075, w, 0, 1.53, .15, 1, 1, 1, 7, 5) : null]),
  };
}
