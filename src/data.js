export const THEMES = {
  earth: {
    bg: '#F4EFE8', surface: '#FBF8F3', ink: '#211C16', ink2: '#6B6258',
    line: 'rgba(33,28,22,0.10)',
    accent: 'oklch(0.56 0.06 45)', accentBright: 'oklch(0.75 0.085 60)',
    gallery: ['assets/earth.png'], backdrops: ['assets/bg-earth.jpg'], alt: 'assets/alpine.png',
    glass: 'rgba(58,38,26,0.34)', edge: 'rgba(255,246,236,0.22)',
    on: 'rgba(255,250,244,0.97)', on2: 'rgba(255,247,238,0.66)',
    scrim: 'linear-gradient(to bottom, rgba(22,13,7,0.46) 0%, rgba(22,13,7,0.26) 40%, rgba(22,13,7,0.54) 100%)',
    blurb: 'Warm & earthy — sandstone, dusk light, an intellectual stillness. The most meditative of the three.',
  },
  alpine: {
    bg: '#EAEEF1', surface: '#F7FAFB', ink: '#151A1D', ink2: '#586068',
    line: 'rgba(21,26,29,0.10)',
    accent: 'oklch(0.57 0.06 235)', accentBright: 'oklch(0.77 0.085 232)',
    gallery: ['assets/alpine.png'], backdrops: ['assets/bg-alpine.jpg'], alt: 'assets/mist.png',
    glass: 'rgba(26,44,64,0.36)', edge: 'rgba(238,247,255,0.26)',
    on: 'rgba(248,251,255,0.98)', on2: 'rgba(236,244,252,0.68)',
    scrim: 'linear-gradient(to bottom, rgba(14,22,34,0.52) 0%, rgba(14,22,34,0.34) 42%, rgba(14,22,34,0.6) 100%)',
    blurb: 'Cool & clean — alpine air, glacial blue, a clinical clarity. Reads sharp, modern, instrument-like.',
  },
  mist: {
    bg: '#F0EFED', surface: '#FAF9F8', ink: '#201F1C', ink2: '#67655E',
    line: 'rgba(32,31,28,0.10)',
    accent: 'oklch(0.57 0.05 165)', accentBright: 'oklch(0.76 0.07 168)',
    gallery: ['assets/mist.png'], backdrops: ['assets/bg-mist.jpg'], alt: 'assets/earth.png',
    glass: 'rgba(32,38,46,0.38)', edge: 'rgba(244,247,250,0.22)',
    on: 'rgba(250,250,250,0.97)', on2: 'rgba(245,246,248,0.66)',
    scrim: 'linear-gradient(to bottom, rgba(12,14,18,0.42) 0%, rgba(12,14,18,0.24) 42%, rgba(12,14,18,0.54) 100%)',
    blurb: 'Soft & meditative — muted, airy, weightless. Quiet enough to disappear behind the writing.',
  },
};

export const FONTS = {
  Grotesk:   { main: "'Schibsted Grotesk',system-ui,sans-serif", note: 'Clean modern grotesque — neutral, precise, the baseline.' },
  Humanist:  { main: "'Hanken Grotesk',system-ui,sans-serif",    note: 'Warm humanist sans — softer and more human than a pure grotesque.' },
  Literary:  { main: "'Newsreader',Georgia,serif",                note: 'Newsreader — an essayistic serif. Reads like a thoughtful publication; invites reflection.' },
  Editorial: { main: "'Spectral',Georgia,serif",                  note: 'Spectral — a refined contemporary serif. Editorial, considered, a little cinematic.' },
  Scholarly: { main: "'EB Garamond',Georgia,serif",               note: 'EB Garamond — classical old-style. Bookish, timeless, the feel of philosophy on the page.' },
};

export const QUESTIONS = [
  { domain: 'ENERGY',                 type: 'scale', prompt: 'Where is your energy, right now?', lo: 'Depleted', hi: 'Charged' },
  { domain: 'STRESS REGULATION',      type: 'open',  prompt: 'What is occupying the most space in your mind today?', ph: 'Speak freely, or write a sentence…', sample: "A deadline I keep circling but haven't actually started." },
  { domain: 'AGENCY',                 type: 'open',  prompt: 'Name one thing today that is entirely within your control.', ph: 'One thing…', sample: 'How I spend the first hour after I wake up.' },
  { domain: 'CREATIVITY',             type: 'open',  prompt: "What idea have you met recently that you can't stop turning over?", ph: 'An idea, a question, a line…', sample: 'That attention, not time, is the real scarce resource.' },
  { domain: 'EMOTIONAL INTELLIGENCE', type: 'scale', prompt: 'How clearly can you name what you are feeling?', lo: 'Murky', hi: 'Precise' },
  { domain: 'INTENTION',              type: 'open',  prompt: 'If today goes exactly right, what is true by tonight?', ph: 'By tonight…', sample: 'I shipped the hard thing before noon and felt light after.' },
];

export const DOMAINS_RAW = [
  { name: 'Energy',                 val: 74, delta: 3,  spark: [60,64,59,66,69,72,74] },
  { name: 'Stress Regulation',      val: 68, delta: -2, spark: [73,71,70,67,68,69,68] },
  { name: 'Creativity',             val: 81, delta: 5,  spark: [69,72,74,73,77,79,81] },
  { name: 'Agency',                 val: 77, delta: 1,  spark: [74,75,76,75,77,76,77] },
  { name: 'Emotional Intelligence', val: 72, delta: 2,  spark: [67,68,70,71,70,72,72] },
];

export const MANAGE = [
  { tag: 'Protect', title: 'Guard your peak window, 9–11am', body: 'Your sharpest two hours, three weeks running. Block them — no meetings, no inputs, one hard thing.' },
  { tag: 'Recover', title: "You're carrying recovery debt", body: 'Two high-strain days back to back. Schedule a low-input afternoon before stress regulation slips further.' },
];

export const SESSIONS_RAW = [
  { date: 'JUN 20 · TODAY', idx: 78, delta: 3,  photo: 'assets/earth.png',  tags: ['Energy','Agency'],        quote: 'Protecting the morning block changed everything.' },
  { date: 'JUN 19 · THU',   idx: 75, delta: 2,  photo: 'assets/alpine.png', tags: ['Creativity'],             quote: 'The essay on attention is still with me.' },
  { date: 'JUN 18 · WED',   idx: 73, delta: -1, photo: 'assets/mist.png',   tags: ['Stress','EQ'],            quote: 'Named the anxiety out loud. It got smaller.' },
  { date: 'JUN 17 · TUE',   idx: 74, delta: 4,  photo: 'assets/earth.png',  tags: ['Agency','Intention'],     quote: 'Said no to one thing. Bought back an hour.' },
  { date: 'JUN 16 · MON',   idx: 70, delta: -2, photo: 'assets/alpine.png', tags: ['Energy'],                 quote: 'Started flat. The walk reset me.' },
  { date: 'JUN 15 · SUN',   idx: 72, delta: 1,  photo: 'assets/mist.png',   tags: ['Creativity','EQ'],        quote: 'Let myself be bored. The idea showed up.' },
];

export const TREND = [64,66,65,67,69,68,70,69,71,70,72,71,70,73,72,74,73,75,74,73,76,75,77,76,78,77,79,78,80,78];

export function spark(arr, w, h) {
  const mn = Math.min(...arr) - 3;
  const mx = Math.max(...arr) + 3;
  const r = (mx - mn) || 1;
  return arr.map((v, i) =>
    `${(i / (arr.length - 1) * w).toFixed(1)},${(h - (v - mn) / r * h).toFixed(1)}`
  ).join(' ');
}

export function rot(arr) {
  if (!arr || !arr.length) return '';
  const d = new Date();
  const seed = d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate();
  return arr[seed % arr.length];
}
