// Builds catalogue.html from the live previews in style-board.html plus the catalogue parts in this folder.
// Usage: node catalogue/build.mjs   (run from D:\onusthaan.com\web-invites)
import fs from 'fs';
const src = fs.readFileSync('style-board.html', 'utf8');
const part = f => fs.readFileSync(`catalogue/${f}`, 'utf8');
const cut = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i + a.length); if (i < 0 || j < 0) throw new Error(`marker missing: ${a} … ${b}`); return [i, j]; };
let out = src;
// 1. head + styles
{ const j = out.indexOf('</style>') + '</style>'.length; out = part('head.html') + out.slice(j); }
// 2. page markup (everything between the styles and the import map)
{ const [i, j] = cut(out, '<div class="wrap">', '<script type="importmap">'); out = out.slice(0, i) + part('body.html') + out.slice(j); }
// 3. catalogue entries
{ const [i, j] = cut(out, 'const OPTS = [', 'const COUPLE'); out = out.slice(0, i) + part('opts.js') + out.slice(j); }
// 4. tram preview + catalogue grid, filters, shortlist
{ const [i, j] = cut(out, '// ------------------------------------------------------------------ mount', '// fonts first'); out = out.slice(0, i) + part('mount.js') + out.slice(j); }
// 11 previews: tram is 2D, keep the 3D list as is
fs.writeFileSync('catalogue.html', out);
console.log('catalogue.html', (out.length / 1024).toFixed(1) + ' KB');
