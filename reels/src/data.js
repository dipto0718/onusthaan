// ===== EDIT THIS FILE to change names, dates, venues, prices and package features =====
// All couples / venues below are fictional demo content.
window.DATA = {
  brand: { bn: 'অনুষ্ঠান', en: 'Onusthaan', site: 'onusthaan.com', soon: 'ওয়েবসাইট শীঘ্রই আসছে' },
  tagline: 'যেমন খাজনা, তেমন বাজনা!',
  commentWord: 'CARD',
  // Optional: drop an AI-generated couple PNG (transparent background) in /assets and set e.g. 'assets/couple.png'
  // to replace the illustrated avatar in every reel.
  avatarImage: null,
  tiers: {
    t2000: {
      key: 't2000', level: 1, price: '₹2,000', series: '১/৪',
      pkg: 'শুভারম্ভ', pkgSub: 'বেসিক প্যাকেজ',
      hookLine: 'কম বাজেটেও কতটা সুন্দর? দেখুন',
      features: ['১৫ সেকেন্ডের অ্যানিমেটেড ভিডিও কার্ড', 'বাংলা বা ইংরেজি — যেটা চান', '১টি এলিগ্যান্ট থিম', 'WhatsApp ও Instagram রেডি', '১ বার সংশোধন', '৪৮ ঘণ্টায় ডেলিভারি'],
      next: 'পরের পর্বে ₹5,000-এর কার্ড',
      bride: 'অনন্যা', groom: 'অর্ক',
      date: '2027-01-22', time: 'সন্ধ্যা ৭টা', venue: 'শুভমিলন ব্যাঙ্কোয়েট হল', area: 'বেহালা, কলকাতা',
    },
    t5000: {
      key: 't5000', level: 2, price: '₹5,000', series: '২/৪',
      pkg: 'মঙ্গলদীপ', pkgSub: 'অবতার প্যাকেজ',
      hookLine: 'কার্ডেই আপনাদের কার্টুন অবতার!',
      features: ['৩০ সেকেন্ডের ভিডিও কার্ড', 'বর-কনের কার্টুন অবতার', '৩টি অনুষ্ঠানের আলাদা বিবরণ', 'মিষ্টি ব্যাকগ্রাউন্ড মিউজিক', 'প্রিন্টেবল PDF কার্ড ফ্রি', '২ বার সংশোধন'],
      next: 'পরের পর্বে ₹10,000-এর কার্ড',
      bride: 'মৌমিতা', groom: 'সৌম্য',
      events: [
        { n: 'গায়ে হলুদ', d: '2027-02-04', time: 'সকাল ৯টা', c: '#f7c325' },
        { n: 'শুভ বিবাহ', d: '2027-02-05', time: 'সন্ধ্যা ৭টা', c: '#ff5a6a' },
        { n: 'বৌভাত', d: '2027-02-07', time: 'রাত ৮টা', c: '#ffa3c8' },
      ],
      venue: 'আনন্দধারা অনুষ্ঠান বাড়ি', area: 'সল্টলেক, কলকাতা',
    },
    t10000: {
      key: 't10000', level: 3, price: '₹10,000', series: '৩/৪',
      pkg: 'রাজকীয়', pkgSub: 'সিনেমাটিক প্যাকেজ',
      hookLine: 'একদম সিনেমার ট্রেলারের মতো!',
      features: ['৪৫ সেকেন্ডের সিনেমাটিক ট্রেলার', 'আপনাদের ছবি থেকে AI অবতার', 'রাজবাড়ি থিম + 3D ক্যামেরা মুভ', 'লাইভ কাউন্টডাউন', 'গুগল ম্যাপ ও RSVP লিংক', '৩ বার সংশোধন'],
      next: 'পরের পর্বে ₹20,000-এর কার্ড',
      bride: 'ঐন্দ্রিলা', groom: 'ঋষভ',
      date: '2027-02-12', time: 'গোধূলি লগ্ন • সন্ধ্যা ৬:৩০', venue: 'রায়চৌধুরী রাজবাড়ি', area: 'শ্রীরামপুর, হুগলি',
      countdown: { d: 78, h: 6, m: 42, s: 15 },
    },
    t20000: {
      key: 't20000', level: 4, price: '₹20,000', series: '৪/৪',
      pkg: 'মহারাজ', pkgSub: 'সিগনেচার প্যাকেজ',
      hookLine: 'রাজকীয় বিয়ের রাজকীয় নিমন্ত্রণ',
      features: ['৬০ সেকেন্ডের ফুল সিনেমাটিক স্টোরি', 'AI অবতারে আপনাদের প্রেমের গল্প', 'নিজস্ব বিয়ের ওয়েবসাইট + RSVP', 'প্রতিটা অনুষ্ঠানের আলাদা কার্ড', 'রিল, স্ট্যাটাস ও প্রিন্ট — সব ফরম্যাট', 'আনলিমিটেড সংশোধন'],
      next: 'পুরো সিরিজ দেখুন প্রোফাইলে',
      bride: 'শ্রেয়সী', groom: 'অনির্বাণ',
      date: '2027-02-19', time: 'সন্ধ্যা ৭টা', venue: 'গঙ্গাতীর হেরিটেজ ভিলা', area: 'চন্দননগর',
      site: 'shreyoshi-anirban.onusthaan.com',
    },
  },
};
