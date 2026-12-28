// Builds rajbari-40k.html from popup-40k.html (shared UI, content, art, audio) + the rajbari scene in this folder.
// Usage (from D:\onusthaan.com\web-invites): node rajbari/build.mjs
import fs from 'fs';
let s = fs.readFileSync('popup-40k.html', 'utf8');
const part = f => fs.readFileSync(`rajbari/${f}`, 'utf8');
const rep = (a, b) => { if (!s.includes(a)) throw new Error('missing: ' + a.slice(0, 60)); s = s.replace(a, b); };
const M = ['// ------------------------------------------------------------ fonts, then build everything', '// ------------------------------------------------------------ audio (synthesised, starts on first tap)',
  '// ------------------------------------------------------------ state, camera, transitions', '// ------------------------------------------------------------ UI', '// ------------------------------------------------------------ loop'];
const at = M.map(m => { const i = s.indexOf(m); if (i < 0) throw new Error('marker ' + m); return i; });
const head = s.slice(0, at[0]), audio = s.slice(at[1], at[2]);
let ui = s.slice(at[3], at[4]);
s = head;
rep('<title>Onusthaan Pop-up Storybook</title>', '<title>Onusthaan Rajbari Invitation</title>');
rep('aria-label="৩ডি পপ-আপ বইয়ে বিয়ের নিমন্ত্রণ"', 'aria-label="৩ডি রাজবাড়িতে বিয়ের নিমন্ত্রণ"');
rep('<div class="sub">আপনার জন্য একটা গল্পের বই</div>', '<div class="sub">রাজবাড়ির দরজা খুলে ভিতরে আসুন</div>');
rep('type="button">বইটি খুলুন</button>', 'type="button">দরজায় টোকা দিন</button>');
rep('aria-label="পাতা"', 'aria-label="ঘর"'); rep('aria-label="আগের পাতা"', 'aria-label="আগের ঘর"'); rep('aria-label="পরের পাতা"', 'aria-label="পরের ঘর"');
rep('<h2 id="info-h">সিগনেচার পপ-আপ বই</h2>', '<h2 id="info-h">সিগনেচার রাজবাড়ি</h2>');
rep('মলাট আর প্রথম পাতা বদলে যাবে।', 'স্বাগত লেখা আর প্রথম বোর্ড বদলে যাবে।');
rep('<div class="t">বইটি সাজানো হচ্ছে…</div>', '<div class="t">রাজবাড়ি সাজানো হচ্ছে…</div>');
rep('align-items:center;justify-content:space-between;text-align:center;pointer-events:none;', 'align-items:center;justify-content:flex-end;gap:18px;text-align:center;pointer-events:none;');
rep('</style>', '.intro .hi,.intro .sub,.intro .snd{text-shadow:0 2px 14px rgba(0,0,0,.9),0 0 3px rgba(0,0,0,.8)}\n</style>');
s = s.replace(/<ul class="feat">[\s\S]*?<\/ul>/, `<ul class="feat">
      <li>খোদাই করা রাজবাড়ির দরজা: টোকা দিলেই খুলে যায়</li>
      <li>3D রাজবাড়ির ভিতরে হেঁটে হেঁটে, প্রতিটা অনুষ্ঠানের আলাদা ঘর</li>
      <li>আপনাদের ছবি থেকে বানানো অবতার, চারটে সাজে</li>
      <li>দরজার মাথায় আপনাদের বাড়ির নাম</li>
      <li>প্রতিটা অতিথির নামে আলাদা লিংক: স্বাগত লেখায় তাঁর নাম</li>
      <li>নিজস্ব মিউজিক, দরজায় টোকা আর ক্যাঁচ-ক্যাঁচ শব্দ</li>
      <li>লাইভ কাউন্টডাউন, গুগল ম্যাপ, ক্যালেন্ডারে যোগ</li>
      <li>RSVP আর অতিথি তালিকা এক জায়গায়</li>
      <li>বাংলা ও ইংরেজি দুই সংস্করণ, আনলিমিটেড সংশোধন</li>
    </ul>`);
const before = ui;
ui = ui.replace('পাতা ${BN(spread)} / ${BN(NSP)}', 'ঘর ${BN(spread)} / ${BN(NSP)}');
ui = ui.replace(/function greet\(\)\{[\s\S]*?\n\s*const n=\$\('#rsvp-name'\);[^\n]*\n/, "function greet(){$('#hi').textContent=`প্রিয় ${guestName()},`;drawBoard(1);\n  const n=$('#rsvp-name');if(GUESTS[location.hash.slice(1)]&&!n.value)n.value=GUESTS[location.hash.slice(1)];}\n");
if (ui === before || !ui.includes('drawBoard(1)') || !ui.includes('ঘর ${BN(spread)}')) throw new Error('UI patch failed');
s = s + part('scene.js') + audio + part('state.js') + ui + part('loop.js');
fs.writeFileSync('rajbari-40k.html', s);
console.log('rajbari-40k.html', (s.length / 1024).toFixed(1) + ' KB');
