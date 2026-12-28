import { Hall } from './hall.js';
import { personSVG, PEOPLE } from './people.js';
import { CONTACT, VENUES, GUESTS, COLORS, MANDAPS, FLOWERS, LIGHTS, MENUS, EXTRAS, PACKAGES, DEFAULT, LINKS, bn, inr, lakh, quote, encode, decode } from './data.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const wait = ms => new Promise(r => setTimeout(r, ms));
const body = document.body, KEY = 'onusthaan-hall', phone = () => innerWidth <= 820, planning = () => body.classList.contains('plan');
history.scrollRestoration = 'manual';

// ---------------------------------------------------------------- state
const shared = decode(location.hash.slice(1));
let cfg = { ...DEFAULT, extras: [...DEFAULT.extras] };
if (shared) cfg = { ...cfg, ...shared };
else try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && VENUES[s.venue] && MENUS[s.menu] && MANDAPS[s.mandap] && LIGHTS[s.light] && COLORS[s.color] && Array.isArray(s.extras)) cfg = { ...cfg, ...s, extras: s.extras.filter(k => EXTRAS[k]), mode: 'asor' }; } catch { /* first visit */ }

// Bengali lettering is painted on 3D signs, so the fonts must be ready first
await Promise.race([Promise.all(['150px Galada', "800 40px 'Noto Serif Bengali'", '40px Marcellus'].map(f => document.fonts.load(f, 'শুভ বিবাহ DJ'))), wait(3500)]).catch(() => {});
let hall;
try { hall = new Hall($('#hall'), $('#view')); hall.apply(cfg); hall.view('hero', 0); }
catch (e) { $('#boot').innerHTML = '<p>এই ব্রাউজারে 3D চলছে না। Chrome বা Safari-তে খুলুন।</p>'; throw e; }
$('#boot').classList.add('off'); setTimeout(() => $('#boot').remove(), 700);

let shown = quote(cfg).total, tid = 0;
function money(to) {
  cancelAnimationFrame(tid); const a = shown, t0 = performance.now();
  const f = n => { const p = Math.min(1, Math.max(0, (n - t0) / 600)), e = 1 - Math.pow(1 - p, 3); shown = a + (to - a) * e; $('#tot').textContent = inr(p < 1 ? Math.round(shown / 100) * 100 : to); if (p < 1) tid = requestAnimationFrame(f); };
  f(t0);
}
let toastT;
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200); };
function set(patch, { focus, say } = {}) {
  const old = quote(cfg).total; cfg = { ...cfg, ...patch }; hall.apply(cfg); const d = quote(cfg).total - old;
  if (say) toast(d ? `${say}: ${d > 0 ? '+' : '−'}${inr(Math.abs(d))}` : say);
  if (focus && planning()) { hall.idle = false; hall.view(focus); }
  sync(); try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch { /* private window */ }
}
function sync() {
  const q = quote(cfg), v = VENUES[cfg.venue];
  $('#place span').textContent = `${v.n}, ${v.area}`; $('#place').href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.area)}`;
  money(q.total); $('#per').textContent = `অতিথি পিছু ${inr(q.per)}`;
  $$('[data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === cfg.mode));
  $$('[data-time]').forEach(b => b.setAttribute('aria-pressed', b.dataset.time === cfg.time));
  $$('[data-batch]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.batch === cfg.batch));
  $$('.rng').forEach(r => { r.value = cfg.guests; r.style.setProperty('--p', (cfg.guests - GUESTS.min) / (GUESTS.max - GUESTS.min) * 100 + '%'); r.setAttribute('aria-valuetext', `${bn(cfg.guests)} জন`); });
  $$('#qgo,#go').forEach(o => { o.textContent = `${bn(cfg.guests)} জন`; });
  $('#gh').textContent = `${bn(q.tables)}টি টেবিল, প্রতি টেবিলে ${bn(GUESTS.perTable)} জন`;
  $('#mv').hidden = cfg.mode !== 'bhoj'; $('#rst').hidden = cfg.mode !== 'bhoj' || !Object.keys(hall.moved).length;
  $$('#groups input[type=radio]').forEach(i => { i.checked = String(cfg[i.name]) === i.value; });
  $$('#groups input[type=checkbox]').forEach(i => { i.checked = cfg.extras.includes(i.value); });
  $('#mtot').textContent = lakh(q.total);
  $('#mlist').innerHTML = q.lines.slice(0, 7).map(l => `<li><span>${l.n}</span><span>${l.qty}</span></li>`).join('') + (q.lines.length > 7 ? `<li><span>আরও ${bn(q.lines.length - 7)}টি জিনিস</span></li>` : '');
}

// ---------------------------------------------------------------- panel
const radios = (name, set, price, pic) => `<div class="opts">${Object.entries(set).map(([k, o]) => `<label class="opt ${pic ? '' : 'np'}"><input type="radio" name="${name}" value="${k}">${pic ? `<span class="pic" data-pic="${name}:${k}"></span>` : ''}<b>${o.n}</b><i>${price(o)}</i><small>${o.d}</small></label>`).join('')}</div>`;
const G = [
  ['venue', 'ভেন্যু', () => radios('venue', VENUES, o => inr(o.price), 1)],
  ['guests', 'অতিথি', () => `<div class="gnum"><button type="button" data-step="-10" aria-label="দশ জন কমান">−</button><output id="go"></output><button type="button" data-step="10" aria-label="দশ জন বাড়ান">+</button></div><input class="rng" type="range" aria-label="অতিথির সংখ্যা"><p class="hint" id="gh"></p><div class="batch"><p class="hint">কত ব্যাচে খাওয়া?</p><div class="seg" role="group" aria-label="খাওয়ার ব্যাচ">${[1, 2, 3].map(i => `<button type="button" data-batch="${i}">${bn(i)} ব্যাচ</button>`).join('')}</div></div>`],
  ['mandap', 'মণ্ডপ', () => radios('mandap', MANDAPS, o => inr(o.price), 1)],
  ['color', 'সাজের রং', () => `<div class="opts duo">${Object.entries(COLORS).map(([k, o]) => `<label class="opt sw"><input type="radio" name="color" value="${k}"><span class="dots">${o.fl.slice(0, 3).map(c => `<span style="background:${c}"></span>`).join('')}</span><b>${o.n}</b></label>`).join('')}</div>`],
  ['flowers', 'ফুল', () => radios('flowers', FLOWERS, o => inr(o.price))],
  ['light', 'আলো', () => radios('light', LIGHTS, o => inr(o.price))],
  ['menu', 'মেনু', () => radios('menu', MENUS, o => `${inr(o.plate)} / প্লেট`)],
  ['extras', 'আরও আয়োজন', () => `<div class="opts">${Object.entries(EXTRAS).map(([k, o]) => `<label class="opt ck"><input type="checkbox" name="extras" value="${k}"><b>${o.n}</b><i>${inr(o.price)}</i><small>${o.d}</small></label>`).join('')}</div>`],
  ['you', 'আপনাদের কথা', () => `<div class="fld"><label>কনের নাম<input name="bride" maxlength="30" autocomplete="off" value="${esc(cfg.bride)}"></label><label>বরের নাম<input name="groom" maxlength="30" autocomplete="off" value="${esc(cfg.groom)}"></label><label>বিয়ের তারিখ<input name="date" type="date" value="${esc(cfg.date)}"></label></div><p class="hint" style="margin-top:10px">“পরিবারকে দেখান” চাপলে নাম আর তারিখ এখান থেকেই উঠে আসবে।</p>`],
];
$('#tabs').innerHTML = G.map(([k, n], i) => `<button type="button" role="tab" id="t-${k}" aria-controls="g-${k}" aria-selected="${!i}" data-tab="${k}">${n}</button>`).join('');
$('#groups').innerHTML = G.map(([k, n, f], i) => `<fieldset class="grp ${i ? '' : 'on'}" id="g-${k}"><legend>${n}</legend>${f()}</fieldset>`).join('');
$$('.rng').forEach(r => {
  r.min = GUESTS.min; r.max = GUESTS.max; r.step = GUESTS.step; let raf;
  r.addEventListener('input', () => { const v = +r.value; cancelAnimationFrame(raf); raf = requestAnimationFrame(() => set({ guests: v })); });
  r.addEventListener('change', () => { if (planning()) hall.view('all', .9); });
});
const FOC = { venue: 'all', mandap: 'mandap', color: 'aisle', flowers: 'aisle', light: 'light', menu: 'menu' }, SETS = { venue: VENUES, mandap: MANDAPS, color: COLORS, flowers: FLOWERS, light: LIGHTS, menu: MENUS };
$('#groups').addEventListener('change', e => {
  const i = e.target;
  if (i.type === 'radio') { const v = i.name === 'flowers' ? +i.value : i.value; set({ [i.name]: v, ...(i.name === 'menu' ? { mode: 'bhoj' } : i.name === 'mandap' ? { mode: 'asor' } : {}) }, { focus: FOC[i.name], say: SETS[i.name][v].n }); }
  else if (i.type === 'checkbox') { const on = i.checked; set({ extras: Object.keys(EXTRAS).filter(k => k === i.value ? on : cfg.extras.includes(k)) }, { focus: on ? EXTRAS[i.value].at : null, say: on ? EXTRAS[i.value].n : `${EXTRAS[i.value].n} বাদ` }); }
  else if (['bride', 'groom', 'date'].includes(i.name)) set({ [i.name]: i.value.trim() });
});
$('#groups').addEventListener('submit', e => e.preventDefault());
$('#groups').addEventListener('click', e => {
  const s = e.target.closest('[data-step]'), b = e.target.closest('[data-batch]');
  if (s) set({ guests: Math.min(GUESTS.max, Math.max(GUESTS.min, cfg.guests + +s.dataset.step)) });
  if (b) { hall.moved = {}; set({ batch: +b.dataset.batch, mode: 'bhoj' }, { focus: 'all', say: `${bn(b.dataset.batch)} ব্যাচ` }); }
});
const tab = k => { $$('#tabs button').forEach(b => { const on = b.dataset.tab === k; b.setAttribute('aria-selected', on); if (on) $('#tabs').scrollTo({ left: b.offsetLeft - 60, behavior: 'smooth' }); }); $$('.grp').forEach(g => g.classList.toggle('on', g.id === 'g-' + k)); };
let jump = 0;
const toGroup = k => { tab(k); jump = Date.now(); $('#groups').scrollTo({ top: phone() ? 0 : $('#g-' + k).offsetTop }); };
$('#tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) toGroup(b.dataset.tab); });
$('#groups').addEventListener('scroll', () => { if (phone() || Date.now() - jump < 800) return; const w = $('#groups'), end = w.scrollTop + w.clientHeight > w.scrollHeight - 4, all = $$('.grp'), g = end ? all[all.length - 1] : all.filter(x => x.offsetTop <= w.scrollTop + 60).pop(); if (g && !g.classList.contains('on')) tab(g.id.slice(2)); }, { passive: true });

// ---------------------------------------------------------------- toolbar
document.addEventListener('click', e => {
  const m = e.target.closest('[data-mode]'), t = e.target.closest('[data-time]'), v = e.target.closest('[data-view]'), p = e.target.closest('[data-plan]');
  if (m) set({ mode: m.dataset.mode }, { focus: 'all' });
  if (t) set({ time: t.dataset.time });
  if (v) { hall.idle = false; if (v.dataset.view === 'table' && cfg.mode !== 'bhoj') set({ mode: 'bhoj' }); hall.view(v.dataset.view); }
  if (p) plan(true);
});
const people = on => { $('#ppl').setAttribute('aria-pressed', on); hall.guests(on); };
$('#ppl').addEventListener('click', () => people($('#ppl').getAttribute('aria-pressed') !== 'true'));
$('#mv').addEventListener('click', () => { hall.move = !hall.move; $('#mv').setAttribute('aria-pressed', hall.move); if (hall.move) { hall.view('top', 1); toast('টেবিল ধরে টেনে সরান, চেয়ারও সঙ্গে যাবে'); } });
$('#rst').addEventListener('click', () => { hall.resetTables(); sync(); });
hall.onmove = () => { $('#rst').hidden = false; toast('টেবিল সরানো হয়েছে'); };

// ---------------------------------------------------------------- planner open / close
let opener, savedY = 0;
const behind = on => $$('main > section:not(.stage), body > header, body > footer').forEach(x => { x.inert = on; });
function plan(on) {
  if (on === planning()) return;
  if (on) { opener = document.activeElement; savedY = scrollY; }
  body.classList.toggle('plan', on); behind(on); hall.ctl.enabled = on; hall.idle = !on;
  if (on) { history.pushState({ plan: 1 }, ''); setTimeout(() => { hall.size(); hall.view('all', 1.2); }, 60); $('#closeplan').focus({ preventScroll: true }); }
  else { scrollTo({ top: savedY, behavior: 'instant' }); hall.move = false; $('#mv').setAttribute('aria-pressed', false); setTimeout(() => { hall.size(); hall.view('hero', 1); }, 60); opener?.focus?.({ preventScroll: true }); mine(); }
}
const leave = () => { if (history.state?.plan) { history.back(); setTimeout(() => { if (planning() && !S) plan(false); }, 450); } else plan(false); };
$('#closeplan').addEventListener('click', leave);
addEventListener('popstate', () => { if (S) stopStory(true); if (planning()) plan(false); });

// ---------------------------------------------------------------- pictures taken inside the hall, one at a time so the page stays smooth
const Q = []; let run = false;
async function pump() {
  if (run) return; run = true;
  while (Q.length) { const [el, c, v, w, h] = Q.shift(); if (!el.isConnected) continue; while (S || (hall.visible && (hall.busy || hall.fly))) await wait(150); el.replaceChildren(hall.snap({ mode: 'asor', time: 'godhuli', ...c }, v, w, h)); await wait(120); }
  run = false;
}
const pic = (el, c, v, w, h) => { Q.push([el, c, v, w, h]); pump(); };
// the fixed pictures are shipped as files (npm run pics takes them again); a missing one is photographed live
const SHOTS = {};
const still = (el, id, c, v, w, h) => { SHOTS[id] = [c, v, w, h]; const i = new Image(); i.alt = ''; i.loading = 'lazy'; i.decoding = 'async'; i.onerror = () => pic(el, c, v, w, h); i.src = `./pics/${id}.webp`; el.replaceChildren(i); };
$$('[data-pic]').forEach(el => { const [k, v] = el.dataset.pic.split(':'); still(el, `${k}-${v}`, { [k]: v, extras: [], guests: 120, flowers: 2 }, k === 'mandap' ? 'mandap' : 'all', 300, 228); });
const near = (el, f) => new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting)) { o.disconnect(); f(); } }, { rootMargin: '500px' }).observe(el);

// ---------------------------------------------------------------- packages, gallery, days
$('#packs').innerHTML = Object.entries(PACKAGES).map(([k, p]) => {
  const c = { ...DEFAULT, ...p.cfg }, q = quote(c);
  return `<article class="pack"><div class="pic" id="pk-${k}"></div><h3>${p.n}</h3><p>${p.d}</p><p class="pr">${lakh(q.total)} <small>আনুমানিক, ${bn(c.guests)} অতিথি</small></p><ul>${[`${VENUES[c.venue].n}, ${VENUES[c.venue].area}`, MANDAPS[c.mandap].n, `${FLOWERS[c.flowers].n} ফুল, ${LIGHTS[c.light].n}`, `${MENUS[c.menu].n} মেনু, ${inr(MENUS[c.menu].plate)} প্লেট`, c.extras.map(x => EXTRAS[x].n).join(', ')].map(x => `<li>${x}</li>`).join('')}</ul><button class="btn red" type="button" data-pack="${k}">3D-তে খুলুন</button></article>`;
}).join('');
$('#packs').addEventListener('click', e => { const b = e.target.closest('[data-pack]'); if (!b) return; const p = PACKAGES[b.dataset.pack].cfg; hall.moved = {}; set({ ...p, extras: [...p.extras], mode: 'asor' }); plan(true); });
Object.entries(PACKAGES).forEach(([k, p], i) => still($('#pk-' + k), `pack-${k}`, { ...p.cfg, time: i === 2 ? 'raat' : 'godhuli' }, 'all', 760, 570));

const GAL = [
  ['mandap', 'মণ্ডপ ও বর-কনের আসন', 'শোলা, ফুল বা কলাগাছ, যেমন চান।', { mandap: 'shola', color: 'lal', flowers: 2 }, 'mandap'],
  ['menu', 'ভোজ', 'মেনু বদলালে টেবিলের থালাও বদলায়।', { menu: 'raj', mode: 'bhoj', color: 'ganda' }, 'menu'],
  ['extras', 'সানাই ও ঢাক', 'আলাদা মঞ্চে, বিয়ের শুরু থেকে শেষ।', { extras: ['sanai'], color: 'ganda' }, 'sanai'],
  ['light', 'আলো', 'জোনাকি, ঝাড়বাতি বা রঙিন।', { light: 'jhar', time: 'raat', flowers: 3, color: 'lal' }, 'light'],
  ['extras', 'ফুচকা ও মিষ্টি', 'সারা সন্ধ্যা খোলা স্টল।', { extras: ['phuchka', 'mishti'], color: 'lal' }, 'phuchka'],
  ['extras', 'ডান্স ফ্লোর', 'ডিজে আর আলো জ্বলা মেঝে।', { extras: ['dj'], time: 'raat', light: 'rong', color: 'padma' }, 'dj'],
  ['extras', 'বরের গাড়ি', 'ফুলে সাজানো হলুদ অ্যাম্বাসাডর।', { extras: ['gate', 'car'], color: 'lal' }, 'car'],
  ['venue', 'গঙ্গাপারের লন', 'গোধূলি লগ্নে নদীর ধারে।', { venue: 'lawn', color: 'sada', mandap: 'phul', extras: ['gate'] }, 'aisle'],
];
$('#gal').innerHTML = GAL.map((g, i) => `<button type="button" class="gi" data-g="${i}"><span class="pic" id="gl-${i}"></span><b>${g[1]}</b><span>${g[2]}</span></button>`).join('');
GAL.forEach((g, i) => still($('#gl-' + i), `scene-${i + 1}`, { ...DEFAULT, extras: [], ...g[3] }, g[4], 640, 512));
$('#gal').addEventListener('click', e => {
  const b = e.target.closest('[data-g]'); if (!b) return; const g = GAL[b.dataset.g], x = g[3];
  set({ ...x, extras: Object.keys(EXTRAS).filter(k => cfg.extras.includes(k) || x.extras?.includes(k)) }); plan(true); toGroup(g[0]); setTimeout(() => { if (planning() && !S) hall.view(g[4], 1.6); }, 1350);
});
$$('[data-gal]').forEach(b => b.addEventListener('click', () => { const g = $('#gal'); g.scrollBy({ left: b.dataset.gal * (g.firstElementChild.offsetWidth + 18), behavior: 'smooth' }); }));
$('#march').innerHTML = ['kidB', 'uncle', 'plate', 'dhaki', 'sanai', 'aunt', 'shankh', 'purohit', 'ulu', 'dadu', 'thakuma', 'friend', 'friendF', 'kidG'].map(k => personSVG(k).replace('<svg ', PEOPLE[k].kid ? '<svg class="kid" ' : '<svg ')).join('');
$('#days').innerHTML = [['আইবুড়ো ভাত', 'মাছের মুড়ো থেকে পায়েস, কাঁসার থালায় সাজিয়ে পরিবেশন।'], ['আশীর্বাদ', 'ধান-দূর্বা, বরণডালা, দুই বাড়ির বসার আয়োজন।'], ['গায়ে হলুদ', 'তত্ত্বের ডালা, সাজানো মাছ, গাঁদার তোরণ।'], ['বিয়ে', 'ছাদনাতলা, পুরোহিত, সানাই, আলো আর ভোজ।'], ['বৌভাত', 'রিসেপশনের মঞ্চ, ফুলের সাজ, মেনু আর ছবি।']].map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('');
$('#lcat').href = LINKS.catalogue; $('#lraj').href = LINKS.rajbari; $('#lpop').href = LINKS.popup;

// ---------------------------------------------------------------- itemised list, link, enquiry
const list = $('#list');
$('#listbtn').addEventListener('click', () => {
  const q = quote(cfg), g = [...new Set(q.lines.map(l => l.g))];
  $('#lbody').innerHTML = g.map(k => `<h4>${k}</h4><ul>${q.lines.filter(l => l.g === k).map(l => `<li><span>${l.n}</span><small>${l.qty}</small><b>${inr(l.amt)}</b></li>`).join('')}</ul>`).join('') + `<p class="ltot"><span>আনুমানিক মোট</span><span>${inr(q.total)}</span></p>`;
  $('#ldone').hidden = true; list.showModal();
});
$('#lclose').addEventListener('click', () => list.close()); list.addEventListener('click', e => { if (e.target === list) list.close(); });
async function copy(t) {
  try { await navigator.clipboard.writeText(t); return true; }
  catch { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; (list.open ? list : body).append(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch { /* refused */ } a.remove(); return ok; }
}
const base = $('meta[name="site-address"]')?.content; // only set where the page runs inside another site's frame
const link = () => (base || location.href.split('#')[0]) + '#' + encode(cfg);
async function shareLink(out) { const u = link(), ok = await copy(u); out.hidden = false; out.textContent = ok ? 'লিংক কপি হয়েছে। যাকে পাঠাবেন, তিনি ঠিক এই হলটাই দেখবেন।' : u; }
$('#copylink').addEventListener('click', () => shareLink($('#ldone')));
$('#toenq').addEventListener('click', () => { list.close(); if (planning()) leave(); setTimeout(() => { $('#katha').scrollIntoView(); $('#en').focus({ preventScroll: true }); }, 350); });
const fmt = d => new Intl.DateTimeFormat('bn-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(d + 'T12:00:00'));
function message(f) {
  const q = quote(cfg), v = VENUES[cfg.venue];
  return ['নমস্কার অনুষ্ঠান! আমার বিয়ের হল সাজিয়েছি।', `নাম: ${f.n}`, `ফোন: ${f.p}`, cfg.date ? `তারিখ: ${fmt(cfg.date)}` : null, `ভেন্যু: ${v.n}, ${v.area}`, `অতিথি: ${bn(cfg.guests)} জন`, '', ...q.lines.map(l => `• ${l.n}${l.qty ? ` (${l.qty})` : ''}`), '', `আনুমানিক মোট: ${inr(q.total)}`, f.m ? `আরও: ${f.m}` : null, `হলের লিংক: ${link()}`].filter(x => x !== null).join('\n');
}
const DRAFT = 'onusthaan-enquiry', fields = $$('#enq input, #enq textarea'); // a half-filled form survives a reload in this tab
try { const d = JSON.parse(sessionStorage.getItem(DRAFT)) || {}; fields.forEach(f => { f.value = d[f.name] || ''; }); } catch { /* private window */ }
$('#enq').addEventListener('input', () => { try { sessionStorage.setItem(DRAFT, JSON.stringify(Object.fromEntries(fields.map(f => [f.name, f.value])))); } catch { /* private window */ } });
$('#enq').addEventListener('submit', async e => {
  e.preventDefault(); const m = message(Object.fromEntries(new FormData(e.target))), ok = await copy(m), d = $('#done'), w = $('#wa'); d.hidden = false;
  d.textContent = ok ? 'মেসেজ কপি হয়েছে। আমাদের ইনবক্সে পেস্ট করে পাঠিয়ে দিন।' : 'কপি করা গেল না। আবার চেষ্টা করুন।';
  if (CONTACT.whatsapp) { w.href = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(m)}`; w.hidden = false; d.textContent = 'মেসেজ তৈরি। এবার WhatsApp বোতামে চাপুন।'; }
});
$('#fcon').textContent = [CONTACT.phone, CONTACT.email, CONTACT.instagram && '@' + CONTACT.instagram].filter(Boolean).join(', ') || 'onusthaan.com';
let mdone = '', mseen = false;
function mine() { const k = encode(cfg) + cfg.mode; if (!mseen || k === mdone) return; mdone = k; pic($('#mshot'), { ...cfg }, 'all', 760, 570); }
near($('#katha'), () => { mseen = true; mine(); });

// ---------------------------------------------------------------- family presentation
var S = null; const story = $('#story');
function steps() {
  const v = VENUES[cfg.venue], q = quote(cfg), nm = [cfg.bride, cfg.groom].filter(Boolean).map(esc).join(' ও '), A = [];
  A.push({ v: 'gate', m: 'asor', h: `<p class="nm">${nm || 'শুভ বিবাহ'}</p><p>${v.n}, ${v.area}</p>` });
  if (cfg.date) {
    const d = new Date(cfg.date + 'T12:00:00'), f = o => new Intl.DateTimeFormat('bn-IN', o).format(d);
    A.push({ v: 'aisle', m: 'asor', d: 7000, tiles: 1, h: `<div class="tiles">${[[f({ day: 'numeric' }), ''], [f({ month: 'long' }), 'sm'], [f({ year: 'numeric' }), '']].map(([t, c]) => `<div class="tile"><div class="f">?</div><div class="b ${c}">${t}</div></div>`).join('')}</div><h3>${f({ weekday: 'long' })}</h3><p>${v.n}, ${v.area}</p>` });
  }
  A.push({ v: 'all', m: 'asor', h: `<h3>${bn(cfg.guests)} জন অতিথির আসর</h3><p>${v.d}</p>` },
    { v: 'mandap', m: 'asor', h: `<h3>${MANDAPS[cfg.mandap].n}</h3><p>${MANDAPS[cfg.mandap].d} রং ${COLORS[cfg.color].n}।</p>` },
    { v: 'light', m: 'asor', h: `<h3>${FLOWERS[cfg.flowers].n} ফুল, ${LIGHTS[cfg.light].n}</h3><p>${FLOWERS[cfg.flowers].d} ${LIGHTS[cfg.light].d}</p>` },
    { v: 'menu', m: 'bhoj', h: `<h3>${MENUS[cfg.menu].n} মেনু</h3><p>${MENUS[cfg.menu].d}</p>` });
  cfg.extras.forEach(k => { const e = EXTRAS[k]; A.push({ v: e.at, m: 'asor', h: `<h3>${e.n}</h3><p>${e.d}</p>` }); });
  A.push({ v: 'all', m: 'bhoj', end: 1, h: `<h3>সব মিলিয়ে ${lakh(q.total)}</h3><ul class="fin">${q.lines.map(l => `<li><span>${l.n}</span><b>${lakh(l.amt)}</b></li>`).join('')}</ul><div class="cbtn"><button class="btn gold" type="button" data-s="link">এই হলের লিংক কপি করুন</button><button class="btn line" type="button" data-s="edit">নিজের মতো বদলান</button><button class="btn line" type="button" data-s="again">আবার দেখুন</button></div><p id="sdone" hidden></p>` });
  return A;
}
const paused = on => { S.pause = on; $('#spause').textContent = on ? 'চালান' : 'থামান'; };
function startStory(byLink) {
  S = { a: steps(), i: -1, back: { mode: cfg.mode }, t: 0, pause: false }; body.classList.add('plan', 'show'); behind(true); story.hidden = false; hall.ctl.enabled = false; people(true); paused(false);
  $('#bars').innerHTML = S.a.map(() => '<i></i>').join(''); setTimeout(() => { hall.size(); go(0); if (byLink !== true) $('#spause').focus({ preventScroll: true }); }, 80);
  let l = performance.now(); const me = S;
  const tick = n => { if (S !== me) return; const dt = Math.min(200, n - l), s = S.a[S.i]; l = n; if (s && !S.pause && !s.end) { const D = s.d || 5200; S.t += dt; $('#bars').children[S.i].style.setProperty('--w', Math.min(100, S.t / D * 100) + '%'); if (S.t >= D) go(S.i + 1); } requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
function go(i) {
  if (!S || i < 0 || i >= S.a.length) return; S.i = i; S.t = 0; const s = S.a[i];
  [...$('#bars').children].forEach((b, k) => b.style.setProperty('--w', k < i || (s.end && k <= i) ? '100%' : '0%'));
  if (cfg.mode !== s.m) { cfg = { ...cfg, mode: s.m }; hall.apply(cfg); }
  hall.idle = true; hall.view(s.v, 2); body.classList.toggle('fin', !!s.end);
  const c = $('#cap'), n = c.cloneNode(false); n.innerHTML = s.h; c.replaceWith(n); $('#snext').hidden = $('#spause').hidden = !!s.end;
  if (s.tiles) n.querySelectorAll('.tile').forEach((t, k) => setTimeout(() => t.classList.add('on'), 1500 + k * 650));
}
function stopStory(leaving) {
  if (!S) return; const b = S.back; S = null; story.hidden = true; body.classList.remove('show', 'fin'); hall.ctl.enabled = true; hall.idle = false; set(b);
  if (leaving) return; if (!history.state?.plan) history.pushState({ plan: 1 }, ''); setTimeout(() => { hall.size(); hall.view('all', 1.2); }, 60); $('#showbtn').focus({ preventScroll: true });
}
$('#showbtn').addEventListener('click', () => startStory()); $('#sclose').addEventListener('click', () => stopStory());
$('#sprev').addEventListener('click', () => go(S.i - 1)); $('#snext').addEventListener('click', () => go(S.i + 1)); $('#spause').addEventListener('click', () => paused(!S.pause));
story.addEventListener('click', e => { const b = e.target.closest('[data-s]')?.dataset.s; if (b === 'link') shareLink($('#sdone')); if (b === 'edit') stopStory(); if (b === 'again') { paused(false); go(0); } });
addEventListener('keydown', e => {
  if (S) { if (e.key === 'ArrowRight') go(S.i + 1); if (e.key === 'ArrowLeft') go(S.i - 1); if (e.key === 'Escape') stopStory(); }
  else if (e.key === 'Escape' && planning() && !list.open) leave();
});
addEventListener('scroll', () => $('#nav').classList.toggle('solid', scrollY > innerHeight * .6), { passive: true });
sync(); if (shared) startStory(true); // a shared link opens straight into the presentation
window.__site = { hall, go, shots: SHOTS, get cfg() { return cfg; }, get story() { return S; }, get queue() { return Q.length + (run ? 1 : 0); } };
