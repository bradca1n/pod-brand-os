// POD brand guidelines: hash router, side nav, colour mode, page templates.
// Layout and copy follow the Figma "Brand Guidelines" file, Light and Dark frames at 1440px.
import { mountParticleLogo, PALETTES } from './particles/particle-logo.js';
import { ARROWS_ICON_PRESET } from './particles/presets/arrows.preset.js';
import { COIN_FLIP_PRESET } from './particles/presets/coin-flip.preset.js';
import { UNDER_REVIEW_PRESET } from './particles/presets/under-review.preset.js';
import { PASSKEY_PRESET } from './particles/presets/passkey.preset.js';
import { VERIFIED_COMPLETE_PRESET } from './particles/presets/verified-complete.preset.js';
import { FUNDS_LANDED_PRESET } from './particles/presets/funds-landed.preset.js';
import { INVITATION_SENT_PRESET } from './particles/presets/invitation-sent.preset.js';

const F = 'assets/figma/';
const I = 'assets/img/';

// Join the last two words so no paragraph ends on a single word.
const nb = (t) => t.replace(/ (\S+)$/, ' $1');

/* ---------- Building blocks ---------- */
const hero = (eyebrow, title, lead) => `
  <header class="hero"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p class="lead">${nb(lead)}</p></header>`;
const text = (h, p) => `<div class="text"><h3>${h}</h3><p>${nb(p)}</p></div>`;
const principles = (items) => `<div class="row">${items.map(([h, p]) =>
  `<div class="principle"><h3>${h}</h3><p>${nb(p)}</p></div>`).join('')}</div>`;
const fig = (inner, cap) => `<figure>${inner}<figcaption>${nb(cap)}</figcaption></figure>`;
// An image that has a Light and a Dark export in Figma.
const themed = (light, dark, cls = 'fill') => `
  <img class="${cls} only-light" src="${F}${light}" alt="">
  <img class="${cls} only-dark" src="${F}${dark}" alt="">`;
const playIcon = `<svg class="play" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="28"/><path d="M38 28L26 35.7942V20.2058L38 28Z"/></svg>`;
const slot = (ratio, cap, id) => fig(
  `<div class="card slot ${ratio}" ${id ? `data-slot="${id}"` : ''}>${playIcon}<span>Add video</span></div>`, cap);
const particle = (name) => `<canvas data-particle="${name}" aria-hidden="true"></canvas>`;

/* ---------- Pages ---------- */
const PAGES = {
  'logo': {
    section: 'Logo', sub: 'Overview', html: () => `
      ${hero('Logo', 'Overview', 'The POD symbol is a soft four-point shape around an open centre. It works on its own or with the wordmark.')}
      <section class="block">
        <div class="row two">
          ${fig(`<div class="card r-452x400">${themed('logo-symbol-card.svg', 'logo-symbol-card-dark.svg')}</div>`, '↓ Symbol')}
          ${fig(`<div class="card surface center r-452x400 lockup-card">${themed('pod-lockup.svg', 'pod-lockup-dark.svg', '')}</div>`, '↓ Lockup with wordmark')}
        </div>
        <div class="row">
          ${fig(`<div class="card r-296x240"><img class="fill" src="${F}logo-on-ink.svg" alt="POD symbol in Paper on Ink"></div>`, '↓ Paper on Ink')}
          ${fig(`<div class="card r-296x240"><img class="fill" src="${F}logo-on-forest.svg" alt="POD symbol in Paper on Forest"></div>`, '↓ Paper on Forest')}
          ${fig(`<div class="card r-296x240"><img class="fill" src="${F}logo-on-sprout.svg" alt="POD symbol in Ink on Sprout"></div>`, '↓ Ink on Sprout')}
        </div>
        ${text('Symbol first', 'Use the symbol on its own where space is tight, like app icons and avatars. Use the lockup where people meet POD for the first time.')}
      </section>`,
  },
  'logo-clear-space': {
    section: 'Logo', sub: 'Clear space', html: () => `
      ${hero('Logo', 'Clear space', 'Give the symbol room to breathe, and keep it big enough that the open centre stays clear.')}
      <section class="block">
        ${fig(`<div class="card surface r-920x480"><div class="zone">
            <img src="${F}symbol-ink.svg" alt="POD symbol inside its clear space">
            <b style="left:48.25%;top:5%">x</b><b style="left:6.99%;top:46.67%">x</b>
          </div></div>`, '↓ Clear space of x on every side, where x is a quarter of the symbol height')}
        <div class="row">
          ${fig(`<div class="card r-296x240">${themed('min-symbol.svg', 'min-symbol-dark.svg')}</div>`, '↓ Symbol: 24px tall on screen')}
          ${fig(`<div class="card surface center r-296x240 lockup-min">${themed('min-lockup.svg', 'min-lockup-dark.svg', '')}</div>`, '↓ Lockup: 80px wide on screen')}
          ${fig(`<div class="card r-296x240">${themed('min-print.svg', 'min-print-dark.svg')}</div>`, '↓ Print: 8mm tall')}
        </div>
        ${text('Give it room', 'Keep other text and graphics out of the clear space. Below the minimum sizes the open centre starts to close up, so use a bigger layout instead.')}
      </section>`,
  },
  'logo-misuse': {
    section: 'Logo', sub: 'Misuse', html: () => `
      ${hero('Logo', 'Misuse', 'The symbol only works when it keeps its shape and contrast. These are the common ways it goes wrong.')}
      <section class="block">
        <div class="row">
          ${fig(`<div class="card r-296x240">${themed('misuse-stretched.svg', 'misuse-stretched-dark.svg')}</div>`, '✕ Don’t stretch it')}
          ${fig(`<div class="card r-296x240">${themed('misuse-rotated.svg', 'misuse-rotated-dark.svg')}</div>`, '✕ Don’t rotate it')}
          ${fig(`<div class="card r-296x240"><img class="fill" src="${F}misuse-lowcontrast.svg" alt=""></div>`, '✕ Don’t use low-contrast colours')}
        </div>
        <div class="row">
          ${fig(`<div class="card r-296x240">${themed('misuse-outlined.svg', 'misuse-outlined-dark.svg')}</div>`, '✕ Don’t outline it')}
          ${fig(`<div class="card r-296x240">${themed('misuse-effects.svg', 'misuse-effects-dark.svg')}</div>`, '✕ Don’t add shadows or effects')}
          ${fig(`<div class="card busy r-296x240"><img class="bg" src="${I}busy-image.jpg" alt=""><img class="mark" src="${F}symbol-paper.svg" alt=""></div>`, '✕ Don’t place it on busy images')}
        </div>
        ${text('Keep it as supplied', 'Use the symbol in Ink or Paper, at its true shape. If it doesn’t stand out, change the background, not the logo.')}
      </section>`,
  },
  'colour': {
    section: 'Colour', sub: 'Palette', html: () => `
      ${hero('Colour', 'Palette', 'Paper and Ink do most of the work. Three greens give the brand its voice, with Moss as the hero.')}
      <section class="block tight">
        <div class="swatches">
          ${[['Paper', 'bg-paper edge', '#F3F4F1', '243 244 241'], ['Ink', 'bg-ink', '#1D1D1F', '29 29 31'],
             ['Sprout', 'bg-sprout', '#D7EDA0', '215 237 160'], ['Moss', 'bg-moss', '#7D9D1E', '125 157 30'],
             ['Forest', 'bg-forest', '#3E4E0F', '62 78 15']].map(([n, c, hex, rgb]) =>
            `<div class="swatch ${c}"><div><b>${n}</b><span>${hex}\nRGB ${rgb}</span></div></div>`).join('')}
        </div>
        ${text('Five colours', 'Lean on Paper and Ink for most surfaces and text. Bring in Sprout, Moss and Forest for moments that should feel like POD.')}
      </section>`,
  },
  'colour-combinations': {
    section: 'Colour', sub: 'Combinations', html: () => `
      ${hero('Colour', 'Combinations', 'These pairings all pass accessible contrast. Stick to them and text stays easy to read.')}
      <section class="block tight">
        <div style="display:flex;flex-direction:column;gap:16px">
          ${[[['bg-paper edge', '', 'Ink on Paper', '15.2'], ['bg-paper edge fg-forest', '', 'Forest on Paper', '8.3'], ['bg-ink', '', 'Paper on Ink', '15.2']],
             [['bg-ink fg-sprout', '', 'Sprout on Ink', '13.2'], ['bg-sprout', '', 'Ink on Sprout', '13.2'], ['bg-sprout fg-forest', '', 'Forest on Sprout', '7.2']],
             [['bg-moss', '', 'Ink on Moss', '5.4'], ['bg-forest', '', 'Paper on Forest', '8.3'], ['bg-forest fg-sprout', '', 'Sprout on Forest', '7.2']]]
            .map((row) => `<div class="row">${row.map(([c, , label, ratio]) =>
              `<div class="combo ${c}"><p class="aa">Aa</p><span>${label}\n${ratio} : 1</span></div>`).join('')}</div>`).join('')}
        </div>
        ${text('Pairing Moss', 'White and Paper text don’t pass on Moss, so always pair it with Ink.')}
      </section>`,
  },
  'colour-usage': {
    section: 'Colour', sub: 'Usage', html: () => `
      ${hero('Colour', 'Usage', 'Give each layout one main colour. Let it fill the space, and keep text to the pairings that pass.')}
      <section class="block tight">
        <div class="row">
          ${fig(`<div class="usage bg-sprout"><p>Structure, safety and space.</p></div>`, '↓ Ink text on Sprout background')}
          ${fig(`<div class="usage bg-forest"><p>Structure, safety and space.</p></div>`, '↓ Paper text on Forest background')}
          ${fig(`<div class="usage bg-paper edge"><p>Structure, safety and space.</p></div>`, '↓ Ink text on Paper background')}
        </div>
        ${text('One colour at a time', 'Pick a single background per layout and use the pairing for its text. Save Moss for accents and big moments.')}
      </section>`,
  },
  'typography': {
    section: 'Typography', sub: 'Overview', html: () => `
      ${hero('Typography', 'Overview', 'Two typefaces do all the work. A serif for headlines and big moments, and Inter for everything people read.')}
      <section class="block tight">
        <div class="specimen serif"><p class="big">Aa</p><p class="glyphs">ABCDEFGHIJKLM<br>NOPQRSTUVWXYZ<br>abcdefghijklm<br>nopqrstuvwxyz<br>0123456789</p></div>
        ${text('STK Bureau Serif', 'Our display face. Use it for headlines, page titles, big figures and moments that need a voice. Keep it large, and never set body copy in it.')}
      </section>
      <section class="block tight">
        <div class="specimen sans"><p class="big">Aa</p><p class="glyphs">ABCDEFGHIJKLM<br>NOPQRSTUVWXYZ<br>abcdefghijklm<br>nopqrstuvwxyz<br>0123456789</p></div>
        ${text('Inter', 'Our text face. Use it for body copy, labels, buttons and navigation. Regular for reading, Medium for emphasis.')}
      </section>`,
  },
  'typography-hierarchy': {
    section: 'Typography', sub: 'Hierarchy', html: () => `
      ${hero('Typography', 'Hierarchy', 'Each step down gets smaller and quieter, so the most important thing is always read first.')}
      <section class="block tight">
        <div class="scale">
          ${[['Eyebrow · Inter 18', 't-eyebrow', 'POD Invest'],
             ['Display · Bureau 70', 't-display', 'Fund investing, without the paperwork'],
             ['Title · Bureau 28', 't-title', 'How your capital is protected'],
             ['Lead · Inter 20', 't-lead', 'Onboard once, subscribe in fiat or stablecoin, and follow every holding with daily NAVs.'],
             ['Heading · Inter Medium 16', 't-heading', 'Independent administration'],
             ['Body · Inter 16', 't-body', 'NAV is struck by POD’s regulated fund administrator, not the manager.'],
             ['Caption · Inter 13', 't-caption', 'Illustrative figures for example funds only.']]
            .map(([l, c, t]) => `<div><small>${l}</small><p class="${c}">${t}</p></div>`).join('')}
        </div>
        ${text('Follow the website', 'Open with a small Inter eyebrow, then one serif headline, then a lead paragraph in grey. Use one display headline per page.')}
      </section>`,
  },
  'typography-numerals': {
    section: 'Typography', sub: 'Numerals', html: () => `
      ${hero('Typography', 'Numerals', 'Set key figures in the serif. They carry the big numbers on covers, slides and social posts.')}
      <section class="block tight">
        <div class="numeral bg-forest"><p class="fg-sprout">1234</p></div>
        <div class="row two">
          <div class="figure bg-sprout fg-forest"><p>$150,000</p><span>Minimum investment</span></div>
          <div class="figure bg-ink"><p>T+1</p><span>Onboarding SLA</span></div>
        </div>
        ${text('Big figures', 'Use the serif for headline numbers only. Figures in tables and in the product stay in Inter so they line up.')}
      </section>`,
  },
  'imagery': {
    section: 'Imagery', sub: 'Overview', html: () => `
      ${hero('Imagery', 'Overview', 'Three kinds of image tell the POD story: people, product and graphic.')}
      <section class="block">
        <div class="row">
          ${fig(`<div class="card photo r-296x440"><img src="${I}photo.jpg" alt="A person in a plain black T-shirt against a pale wall"></div>`, '↓ Photography')}
          ${fig(`<div class="card bg-ink r-296x440"><img class="inset" style="left:5.41%;top:26.82%;width:89.19%;height:46.59%" src="${I}app-screens-sm.webp" alt="The POD Manager app on its home screen"></div>`, '↓ Product')}
          ${fig(`<div class="card surface r-296x440"><img class="inset" style="left:9.46%;top:20.45%;width:81.08%;height:59.09%" src="${I}halftone.webp" alt="The POD symbol as a halftone graphic"></div>`, '↓ Halftone graphic')}
        </div>
        ${text('Three kinds of image', 'Photography shows people, product shots show the app, and halftone graphics carry the big brand moments.')}
      </section>`,
  },
  'imagery-photography': {
    section: 'Imagery', sub: 'Photography', html: () => `
      ${hero('Imagery', 'Photography', 'Photos of real people in calm, natural settings. Honest, warm and never corporate.')}
      <section class="block">
        ${fig(`<div class="card photo pin-top r-920x560"><img src="${I}photo.jpg" alt="A person in a plain black T-shirt against a pale wall"></div>`, '↓ Real people in plain, natural settings')}
        ${principles([['Real people', 'Show people as they are. Skip posed models in suits and stock handshakes.'],
                      ['Natural light', 'Soft daylight and plain backdrops. Avoid heavy filters and glossy retouching.'],
                      ['Quiet colour', 'Keep colours muted and neutral so the POD greens lead.']])}
      </section>`,
  },
  'imagery-product': {
    section: 'Imagery', sub: 'Product', html: () => `
      ${hero('Imagery', 'Product', 'Show the app the way people really see it: clear screens, sample data and plenty of space.')}
      <section class="block">
        ${fig(`<div class="card bg-ink r-920x560"><img class="inset" style="left:15.22%;top:5.71%;width:69.57%;height:88.57%" src="${I}app-screens.webp" alt="The POD Manager app on its home screen"></div>`, '↓ App screens sit on Ink')}
        <div class="row two">
          ${fig(`<div class="card bg-forest r-452x300"><img class="inset" style="left:12.39%;top:6%;width:75.22%;height:88%" src="${I}app-screens.webp" alt=""></div>`, '↓ On Forest for brand moments')}
          ${fig(`<div class="card bg-paper r-452x300"><img class="inset" style="left:12.39%;top:6%;width:75.22%;height:88%" src="${I}app-screens.webp" alt=""></div>`, '↓ On Paper for documents and print')}
        </div>
        ${principles([['Real screens', 'Use screens from the live app, not mock-ups that drift from it.'],
                      ['Sample data', 'Use sample fund names and round figures. Never show real investor data.'],
                      ['Crop with care', 'Crop to the part that tells the story, and keep the rounded corners.']])}
      </section>`,
  },
  'illustration': {
    section: 'Illustration', sub: 'Overview', html: () => `
      ${hero('Illustration', 'Overview', 'Particle icons: a cloud of grains gathers into one clear shape. Each one marks a moment in the product.')}
      <section class="block">
        ${fig(`<div class="card stage bordered r-920x480"><div class="set">
            ${particle('arrows')}${particle('coin-flip')}${particle('under-review')}${particle('passkey')}
          </div></div>`, '↓ The particle set: Arrows, Coin flip, Under review and Passkey, from the POD Design System')}
        <div class="row">
          ${fig(`<div class="card stage bordered use r-296x240">${particle('verified-complete')}</div>`, '↓ Verified')}
          ${fig(`<div class="card stage bordered use r-296x240">${particle('funds-landed')}</div>`, '↓ Funds landed')}
          ${fig(`<div class="card stage bordered use r-296x240">${particle('invitation-sent')}</div>`, '↓ Invitation sent')}
        </div>
        ${principles([['One object, one idea', 'Each icon stands for one step: a check to verify, coins to show funds have landed, an envelope to invite.'],
                      ['Light and dark', 'The grains take their colours from the theme, so one icon works on light and dark screens.'],
                      ['Give it space', 'Centre the icon above a short title, as on success, pending and error sheets.']])}
      </section>`,
  },
  'motion': {
    section: 'Motion', sub: 'Web', html: () => `
      ${hero('Motion', 'Web', 'Motion in the product is quiet and useful. It shows that something is happening, then gets out of the way.')}
      <section class="block">
        ${fig(`<div class="card demo r-920x520"><img class="bg" src="${I}hero-gradient.webp" alt=""><div class="pod-hero-ui"><div class="pm-root" data-pod-manager role="img" aria-label="Manager OS demo: a fund view builds itself step by step"></div></div></div>`, '↓ Manager OS on podlabs.xyz: the fund view builds itself, one step at a time')}
        <div class="row">
          ${slot('r-296x240', '↓ Top up: the coin spins while cash arrives')}
          ${slot('r-296x240', '↓ Loading: a skeleton holds the shape of the chart')}
          ${slot('r-296x240', '↓ Typing: the caret blinks in the amount field')}
        </div>
        ${principles([['Show progress', 'Use motion to show that something is happening, like a payment going through.'],
                      ['Stay calm', 'Move slowly and smoothly. Nothing bounces, flashes or spins just for show.'],
                      ['Keep the shape', 'Loading states take the same space as the content they replace, so the page never jumps.']])}
      </section>`,
  },
  'motion-social': {
    section: 'Motion', sub: 'Social', html: () => `
      ${hero('Motion', 'Social', 'On social, motion carries the story: one clear message, a slow reveal and the POD logo to close.')}
      <section class="block">
        ${slot('r-920x518', '↓ Launch video, 16:9 for YouTube, LinkedIn and X', 'launch')}
        <div class="row">
          ${slot('r-296x526', '↓ Stories and Reels, 9:16', 'story')}
          ${slot('r-296x296', '↓ Feed post, 1:1', 'feed')}
          ${slot('r-296x166', '↓ Logo end card', 'end-card')}
        </div>
        ${principles([['Lead with the message', 'Say the one thing in the first few seconds, before people scroll past.'],
                      ['Works with sound off', 'Put the words on screen, since most people watch with the sound off.'],
                      ['End on the logo', 'Close every video on the POD logo end card.']])}
      </section>`,
  },
  'resources': {
    section: 'Resources', html: () => {
      const list = (title, rows) => `<section class="res"><h2>${title}</h2><ul>${rows.map(([label, href, action = 'Download ↓', ext]) =>
        `<li><a href="${href}" ${ext ? 'target="_blank" rel="noopener"' : 'download'}><b>${label}</b><span>${action}</span></a></li>`).join('')}</ul></section>`;
      return `
      ${hero('Brand guidelines', 'Resources', 'Logos, colours and fonts, ready to download and use.')}
      ${list('For screen', [['Logo suite (SVG)', 'downloads/POD-logo-suite-SVG.zip'], ['Logo suite (PNG)', 'downloads/POD-logo-suite-PNG.zip'], ['POD icon (SVG)', 'downloads/POD-icon.svg']])}
      ${list('For print', [['Colour values (PDF)', 'downloads/POD-colour-values.pdf']])}
      ${list('Fonts', [['STK Bureau Serif (OTF)', 'downloads/STK-Bureau-Serif-OTF.zip'], ['Inter (Google Fonts)', 'https://fonts.google.com/specimen/Inter', 'Open ↗', true]])}
      <nav class="foot" aria-label="Guidelines sections"><a href="#logo">Logo</a><a href="#colour">Colour</a><a href="#typography">Typography</a><a href="#imagery">Imagery</a></nav>`;
    },
  },
};

/* ---------- Side nav (the newest Figma nav, from the Motion frames) ---------- */
const NAV = [
  ['Logo', [['Overview', 'logo'], ['Clear space', 'logo-clear-space'], ['Misuse', 'logo-misuse']]],
  ['Colour', [['Palette', 'colour'], ['Combinations', 'colour-combinations'], ['Usage', 'colour-usage']]],
  ['Typography', [['Overview', 'typography'], ['Hierarchy', 'typography-hierarchy'], ['Numerals', 'typography-numerals']]],
  ['Imagery', [['Overview', 'imagery'], ['Photography', 'imagery-photography'], ['Product', 'imagery-product']]],
  ['Textures', null],
  ['Illustration', [['Overview', 'illustration']]],
  ['Motion', [['Web', 'motion'], ['Social', 'motion-social']]],
  ['Social assets', null],
  ['Website styles', null],
  ['Documents', null],
  ['Email signatures', null],
  ['gap'],
  ['Resources', 'resources'],
];

let navSection = null;
function renderNav(route) {
  const page = PAGES[route];
  const opened = navSection !== null && navSection !== page.section;
  navSection = page.section;
  document.getElementById('nav').innerHTML = NAV.map(([label, subs]) => {
    if (label === 'gap') return '<span class="gap" aria-hidden="true"></span>';
    if (subs === null) return `<span class="off" aria-disabled="true">${label}</span>`;
    const first = typeof subs === 'string' ? subs : subs[0][1];
    const on = page.section === label;
    let out = `<a href="#${first}" class="${on ? 'on' : ''}" ${on && !Array.isArray(subs) ? 'aria-current="page"' : ''}>${label}</a>`;
    if (on && Array.isArray(subs)) {
      out += subs.map(([s, r], i) => `<a href="#${r}" class="sub ${r === route ? 'on' : ''}${opened ? ' enter' : ''}" style="--d:${i * 50}ms" ${r === route ? 'aria-current="page"' : ''}>${s}</a>`).join('');
    }
    return out;
  }).join('');
}

/* ---------- Particle icons ---------- */
const PRESETS = {
  'arrows': ARROWS_ICON_PRESET, 'coin-flip': COIN_FLIP_PRESET, 'under-review': UNDER_REVIEW_PRESET,
  'passkey': PASSKEY_PRESET, 'verified-complete': VERIFIED_COMPLETE_PRESET,
  'funds-landed': FUNDS_LANDED_PRESET, 'invitation-sent': INVITATION_SENT_PRESET,
};
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let anims = [];
let seen = null;

function mountParticles() {
  anims.forEach((a) => a.destroy());
  anims = [];
  seen?.disconnect();
  const dark = document.documentElement.dataset.theme === 'dark';
  seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    const a = e.target._anim;
    if (!a || reduced.matches) return;
    e.isIntersecting ? a.play() : a.pause();
  }));
  document.querySelectorAll('canvas[data-particle]').forEach((c) => {
    const preset = PRESETS[c.dataset.particle];
    if (!preset) return;
    const a = mountParticleLogo(c, { preset, end: 'loop', colors: dark ? PALETTES.dark : PALETTES.light });
    c._anim = a;
    anims.push(a);
    if (reduced.matches) { a.pause(); a.seek(a.holdAt); } else seen.observe(c);
  });
}

/* ---------- Manager OS demo from podlabs.xyz ---------- */
function mountDemo() {
  if (!document.querySelector('[data-pod-manager]')) return;
  // The script mounts every [data-pod-manager] it finds when it runs, so load it again for each visit.
  document.querySelectorAll('script[data-demo]').forEach((s) => s.remove());
  const s = document.createElement('script');
  s.src = 'assets/js/pod-manager-ui.js';
  s.dataset.demo = '';
  document.body.appendChild(s);
}

/* ---------- Router ---------- */
/* ---------- Content load-in: rises in order, each piece as it scrolls into view ---------- */
let reveal = null;
function revealContent(main) {
  reveal?.disconnect();
  if (reduced.matches) return;
  const items = main.querySelectorAll('.hero > *, .block > :not(.row), .row > *');
  items.forEach((el) => el.classList.add('rv'));
  reveal = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
      .forEach((e, i) => {
        e.target.style.setProperty('--d', `${Math.min(i, 8) * 70}ms`);
        e.target.classList.add('in');
        reveal.unobserve(e.target);
      });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach((el) => reveal.observe(el));
}

function route() {
  const name = location.hash.slice(1);
  const key = PAGES[name] ? name : 'logo';
  const page = PAGES[key];
  const main = document.getElementById('page');
  main.innerHTML = page.html();
  document.title = `${page.sub && page.sub !== 'Overview' ? page.sub : page.section} · POD brand guidelines`;
  renderNav(key);
  closeMenu();
  mountParticles();
  mountDemo();
  revealContent(main);
  if (name && PAGES[name]) { window.scrollTo(0, 0); main.focus({ preventScroll: true }); }
}

/* ---------- Colour mode ---------- */
const modeBtn = document.querySelector('.mode');
function syncModeLabel() {
  const dark = document.documentElement.dataset.theme === 'dark';
  modeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
}
modeBtn.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  modeBtn.style.setProperty('--turn', `${(parseFloat(modeBtn.style.getPropertyValue('--turn')) || 0) + 180}deg`);
  try { localStorage.setItem('pod-guide-theme', next); } catch (e) { /* private mode */ }
  syncModeLabel();
  mountParticles();
});

/* ---------- Narrow screens: nav as a sheet ---------- */
const menuBtn = document.querySelector('.menu-btn');
function closeMenu() { document.body.classList.remove('menu'); menuBtn.setAttribute('aria-expanded', 'false'); }
menuBtn.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu');
  menuBtn.setAttribute('aria-expanded', String(open));
});
addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

addEventListener('hashchange', route);
syncModeLabel();
route();
