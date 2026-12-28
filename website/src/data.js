// ============================================================================
//  এই ফাইলটাই বদলান: ভেন্যু, দাম, মেনু, প্যাকেজ, ফোন নম্বর।  Edit this file only.
//  All prices are placeholders until you put in your real rates.
// ============================================================================
export const CONTACT = { whatsapp: '', phone: '', instagram: '', email: '' }; // whatsapp: '9198XXXXXXXX' (no +)

export const VENUES = {
  raj:     { n: 'রাজবাড়ির উঠোন', area: 'উত্তর কলকাতা', price: 180000, d: 'সাদা থাম, খিলান আর সবুজ খড়খড়ির মাঝে খোলা আকাশের নিচে বিয়ে।' },
  banquet: { n: 'ব্যাঙ্কোয়েট হল', area: 'সল্টলেক', price: 150000, d: 'শীতাতপ নিয়ন্ত্রিত বড় হল। গরম বা বৃষ্টি, কোনোটারই চিন্তা নেই।' },
  lawn:    { n: 'গঙ্গাপারের লন', area: 'চন্দননগর', price: 110000, d: 'সবুজ লন, পাশে নদী আর ঘাট। গোধূলি লগ্নের জন্য সেরা।' },
};
export const GUESTS = { min: 50, max: 400, step: 10, chair: 45, table: 900, perTable: 10 };
export const COLORS = {
  lal:   { n: 'লাল সোনালি', cloth: '#a3121f', cloth2: '#f3e2bd', fl: ['#c8102e', '#e2384f', '#f2b134', '#fff4dc'], led: '#ff5a3c' },
  sada:  { n: 'রজনীগন্ধা সাদা', cloth: '#efe7d6', cloth2: '#cfe0c4', fl: ['#fffdf5', '#f6efdc', '#dfeccb', '#ffe9ef'], led: '#ffe2a8' },
  ganda: { n: 'গাঁদা হলুদ', cloth: '#e08a12', cloth2: '#fff0c2', fl: ['#f77f00', '#ffb703', '#ffd23f', '#d64a10'], led: '#ffb020' },
  padma: { n: 'পদ্ম গোলাপি', cloth: '#b83a6b', cloth2: '#ffe3ec', fl: ['#e86a94', '#f7a8c0', '#ffd9e4', '#b02a5b'], led: '#ff5fa8' },
};
export const MANDAPS = {
  kola:  { n: 'কলাগাছের ছাদনাতলা', price: 35000, d: 'চার কলাগাছ, লাল-সাদা চাঁদোয়া, গাঁদার মালা।' },
  phul:  { n: 'ফুলের মণ্ডপ', price: 65000, d: 'গোল খিলান জুড়ে টাটকা ফুল আর নরম পর্দা।' },
  shola: { n: 'শোলার রাজমণ্ডপ', price: 120000, d: 'শোলার কারুকাজে সাদা-সোনালি চূড়াওয়ালা মণ্ডপ।' },
};
export const FLOWERS = {
  1: { n: 'হালকা', price: 25000, d: 'মণ্ডপ আর মাঝের পথে ফুল।' },
  2: { n: 'ভরপুর', price: 60000, d: 'সঙ্গে থাম, টেবিল আর গেট জুড়ে মালা।' },
  3: { n: 'রাজকীয়', price: 130000, d: 'সঙ্গে মাথার ওপর ফুলের ছাউনি।' },
};
export const LIGHTS = {
  jonaki: { n: 'জোনাকি আলো', price: 30000, d: 'মাথার ওপর হাজার ছোট বাতির মালা।' },
  jhar:   { n: 'ঝাড়বাতি', price: 70000, d: 'সোনালি ঝাড়বাতি, উষ্ণ আলো।' },
  rong:   { n: 'রঙিন আলো', price: 55000, d: 'থামে থামে সাজের রঙের আলো আর বিম।' },
};
export const MENUS = {
  ghor:   { n: 'ঘরোয়া', plate: 650, d: 'লুচি-ছোলার ডাল, বেগুনি, মাছের কালিয়া, মুরগি কষা, চাটনি-পাঁপড়, রসগোল্লা।' },
  bonedi: { n: 'বনেদি', plate: 950, d: 'রাধাবল্লভী, ফিশ ফ্রাই, চিংড়ি মালাইকারি, পোলাও, কষা মাংস, নলেন গুড়ের সন্দেশ।' },
  raj:    { n: 'রাজভোজ', plate: 1450, d: 'ভেটকি পাতুরি, গলদা মালাইকারি, মাটন বিরিয়ানি, ইলিশ ভাপা, পাঁচ রকম মিষ্টি, পান।' },
};
export const EXTRAS = {
  gate:    { n: 'ফুলের তোরণ', price: 22000, d: 'ঢোকার মুখে “শুভ বিবাহ” লেখা তোরণ।', at: 'gate' },
  sanai:   { n: 'সানাই ও ঢাক', price: 28000, d: 'সানাইবাদক আর ঢাকি, আলাদা মঞ্চে।', at: 'sanai' },
  photo:   { n: 'ছবি ও ভিডিও', price: 75000, d: 'দুজন ফটোগ্রাফার, একজন ভিডিওগ্রাফার, অ্যালবাম।', at: 'photo' },
  dj:      { n: 'ডিজে ও ডান্স ফ্লোর', price: 45000, d: 'আলো জ্বলা ডান্স ফ্লোর, সাউন্ড সিস্টেম।', at: 'dj' },
  phuchka: { n: 'ফুচকার স্টল', price: 12000, d: 'টক-ঝাল ফুচকা, সারা সন্ধ্যা।', at: 'phuchka' },
  mishti:  { n: 'মিষ্টির কাউন্টার', price: 18000, d: 'গরম জিলিপি, রসমালাই, নলেন গুড়।', at: 'mishti' },
  mehendi: { n: 'মেহেন্দি কর্নার', price: 15000, d: 'দুজন মেহেন্দি শিল্পী, বসার জায়গা সহ।', at: 'mehendi' },
  car:     { n: 'বরের গাড়ি', price: 16000, d: 'ফুলে সাজানো হলুদ অ্যাম্বাসাডর।', at: 'car' },
  card:    { n: 'ওয়েবসাইট নিমন্ত্রণ', price: 10000, d: 'এক লিংকে নিমন্ত্রণ, ম্যাপ আর RSVP।', at: 'gate' },
};
export const PLANNING = 0.08; // পরিকল্পনা ও তদারকি

export const PACKAGES = {
  atpoure: { n: 'আটপৌরে', d: 'কাছের মানুষদের নিয়ে ছিমছাম বিয়ে।',
    cfg: { venue: 'lawn', guests: 100, color: 'ganda', mandap: 'kola', flowers: 1, light: 'jonaki', menu: 'ghor', batch: 1, extras: ['sanai'] } },
  bonedi: { n: 'বনেদি', d: 'পুরোনো কলকাতার মেজাজে ভরপুর আয়োজন।',
    cfg: { venue: 'raj', guests: 200, color: 'lal', mandap: 'phul', flowers: 2, light: 'jonaki', menu: 'bonedi', batch: 1, extras: ['gate', 'sanai', 'photo', 'mishti'] } },
  mohotsab: { n: 'মহোৎসব', d: 'গোটা পাড়া যে বিয়ের গল্প করবে।',
    cfg: { venue: 'raj', guests: 360, color: 'padma', mandap: 'shola', flowers: 3, light: 'jhar', menu: 'raj', batch: 1, extras: ['gate', 'sanai', 'photo', 'dj', 'phuchka', 'mishti', 'mehendi', 'car', 'card'] } },
};

export const DEFAULT = { ...PACKAGES.bonedi.cfg, mode: 'asor', time: 'godhuli', bride: '', groom: '', date: '' };

export const LINKS = {
  catalogue: 'https://claude.ai/artifact/HzSLQsWtFzAx7Q37zFHaGi',
  rajbari: 'https://claude.ai/artifact/MXF4TyBH3Gb94jtx51vTba',
  popup: 'https://claude.ai/artifact/DGo3hJW2vx9ZWTh659sWi8',
};

// ---------------------------------------------------------------- হিসেব
const BN = '০১২৩৪৫৬৭৮৯';
export const bn = v => String(v).replace(/\d/g, d => BN[d]);
export const inr = v => '₹' + bn(Math.round(v).toLocaleString('en-IN'));
export const lakh = v => v >= 1e5 ? bn((v / 1e5).toFixed(2).replace(/\.?0+$/, '')) + ' লাখ' : inr(v);
export const tablesFor = c => Math.ceil(c.guests / c.batch / GUESTS.perTable);

export function quote(c) {
  const t = tablesFor(c), L = [];
  const add = (g, n, qty, amt) => L.push({ g, n, qty, amt });
  add('জায়গা', VENUES[c.venue].n, VENUES[c.venue].area, VENUES[c.venue].price);
  add('জায়গা', 'চেয়ার ও সাজ', `${bn(c.guests)}টি`, c.guests * GUESTS.chair);
  add('জায়গা', 'খাবার টেবিল', `${bn(t)}টি, ${c.batch > 1 ? bn(c.batch) + ' ব্যাচে' : 'এক ব্যাচে'}`, t * GUESTS.table);
  add('সাজ', MANDAPS[c.mandap].n, COLORS[c.color].n, MANDAPS[c.mandap].price);
  add('সাজ', 'ফুলের সাজ', FLOWERS[c.flowers].n, FLOWERS[c.flowers].price);
  add('সাজ', LIGHTS[c.light].n, 'পুরো প্রাঙ্গণ', LIGHTS[c.light].price);
  add('খাওয়াদাওয়া', `${MENUS[c.menu].n} মেনু`, `${bn(c.guests)} × ${inr(MENUS[c.menu].plate)}`, c.guests * MENUS[c.menu].plate);
  c.extras.forEach(k => add('আরও যা থাকছে', EXTRAS[k].n, '', EXTRAS[k].price));
  const sub = L.reduce((s, l) => s + l.amt, 0);
  add('পরিকল্পনা', 'পরিকল্পনা ও তদারকি', `${bn(PLANNING * 100)}%`, Math.round(sub * PLANNING / 100) * 100);
  const total = L.reduce((s, l) => s + l.amt, 0);
  return { lines: L, total, per: total / c.guests, tables: t };
}

// ---------------------------------------------------------------- শেয়ার লিংক (letters, digits, hyphens only)
const K = { venue: Object.keys(VENUES), color: Object.keys(COLORS), mandap: Object.keys(MANDAPS), light: Object.keys(LIGHTS), menu: Object.keys(MENUS), extras: Object.keys(EXTRAS) };
const hex = s => [...new TextEncoder().encode(s)].map(b => b.toString(16).padStart(2, '0')).join('');
const unhex = h => new TextDecoder().decode(new Uint8Array((h.match(/../g) || []).map(x => parseInt(x, 16))));
export function encode(c) {
  const ex = K.extras.reduce((m, k, i) => m | (c.extras.includes(k) ? 1 << i : 0), 0);
  return ['biye', K.venue.indexOf(c.venue), c.guests, K.color.indexOf(c.color), K.mandap.indexOf(c.mandap), c.flowers, K.light.indexOf(c.light), K.menu.indexOf(c.menu), c.batch, ex.toString(36),
    c.time === 'raat' ? 1 : 0, (c.date || '').replace(/-/g, '') || 0, hex(c.bride) || 0, hex(c.groom) || 0].join('-');
}
export function decode(h) {
  const p = String(h).split('-'); if (p[0] !== 'biye' || p.length < 11) return null;
  const pick = (k, i) => K[k][+i] || K[k][0], ex = parseInt(p[9], 36) || 0, g = Math.min(GUESTS.max, Math.max(GUESTS.min, Math.round((+p[2] || 200) / 10) * 10));
  const d = /^\d{8}$/.test(p[11] || '') ? `${p[11].slice(0, 4)}-${p[11].slice(4, 6)}-${p[11].slice(6)}` : '';
  const name = x => (x && x !== '0' && /^[0-9a-f]+$/.test(x)) ? unhex(x).slice(0, 40) : '';
  return { venue: pick('venue', p[1]), guests: g, color: pick('color', p[3]), mandap: pick('mandap', p[4]), flowers: Math.min(3, Math.max(1, +p[5] || 1)), light: pick('light', p[6]), menu: pick('menu', p[7]),
    batch: Math.min(3, Math.max(1, +p[8] || 1)), extras: K.extras.filter((_, i) => ex & (1 << i)), time: p[10] === '1' ? 'raat' : 'godhuli', mode: 'asor', date: d, bride: name(p[12]), groom: name(p[13]) };
}
