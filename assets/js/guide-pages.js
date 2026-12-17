// Brand guide page content and side nav. Shared by the guide router (app.js) and site search.
// Layout and copy follow the Figma "Brand Guidelines" file, Light and Dark frames at 1440px.

import { motionCard } from './motion-cards.js';

export const F = 'assets/figma/';
export const I = 'assets/img/';

// Join the last two words so no paragraph ends on a single word.
export const nb = (t) => t.replace(/ (\S+)$/, ' $1');

/* ---------- Building blocks ---------- */
export const hero = (eyebrow, title, lead) => `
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
const BADGE = `<span class="badge" aria-hidden="true"><img src="${F}misuse-x.svg" alt=""></span>`;
const particle = (name) => `<canvas data-particle="${name}" aria-hidden="true"></canvas>`;

/* ---------- Logo load-in tiles (Logo > Overview, Main versions) ---------- */
// The tile draws itself with assets/js/vendor/pod-logo-loadin.js; app.js plays it once in view.
const loadIn = (kind, label, cap) => fig(`
  <div class="card surface r-920x400 loadin" data-kind="${kind}" role="img" aria-label="${label}">
    <div class="loadin-stage" aria-hidden="true"></div>
    <button class="replay" type="button" aria-label="Replay the ${kind} animation" tabindex="-1">${themed('cs/replay.svg', 'cs/replay-dark.svg', '')}</button>
  </div>`, cap);

/* ---------- Clear space tiles (Logo > Clear space), placed in the 920 x 480 Figma frame ---------- */
const CW = 920, CH = 480;
const pc = (v, d) => `${+(v / d * 100).toFixed(4)}%`;
const box = (x, y, w, h) => `left:${pc(x, CW)};top:${pc(y, CH)};width:${pc(w, CW)};height:${pc(h, CH)}`;
const csImg = (src, x, y, w, h) => `<img src="${F}cs/${src}" alt="" style="${box(x, y, w, h)}">`;
// Arrows and rules are horizontal SVGs; vertical ones turn 90 degrees about their centre, as in Figma.
const hLine = (src, x, y, len, t = 4.33) => `<img src="${F}cs/${src}" alt="" style="${box(x, y - t / 2, len, t)}">`;
const vLine = (src, x, y, len, t = 4.33) => `<img class="turn" src="${F}cs/${src}" alt="" style="${box(x - len / 2, y + len / 2 - t / 2, len, t)}">`;
const xLabel = (x, y) => `<i style="left:${pc(x, CW)};top:${pc(y, CH)}">x</i>`;
const csTile = (build, label, mini = false) => ['', '-dark'].map((d) => `
  <div class="cs ${d ? 'only-dark' : 'only-light'}${mini ? ' mini' : ''}" role="img" aria-label="${label}">${build(d)}</div>`).join('');

const CS_LOCKUP = (d) => [
  csImg(`lk-grid${d}.svg`, 212.0026, 146.4786, 495.9948, 187.0428),
  csImg(`lk-lockup${d}.svg`, 250, 184.476, 420, 111.048),
  hLine(`lk-arrow-h${d}.svg`, 212.7526, 175.3566, 36.4974), xLabel(226.75, 150.75),
  vLine(`lk-arrow-v${d}.svg`, 584.6711, 147.2285, 36.4974), xLabel(594.25, 156),
  hLine(`lk-arrow-sp${d}.svg`, 352.684, 324.402, 39.142), xLabel(368.5, 300),
  vLine(`lk-tick${d}.svg`, 413.21, 217.84, 23.1845, 0.75),
  hLine(`lk-arrow-h${d}.svg`, 413.96, 229.43, 36.4974), xLabel(427.75, 204.75),
].join('');
const CS_ICON = (d) => [
  csImg(`ic-grid${d}.svg`, 326.7346, 101.0436, 266.5309, 277.9128),
  csImg(`ic-symbol${d}.svg`, 383.191, 157.5, 153.618, 165),
  hLine(`ic-arrow-h${d}.svg`, 327.4828, 143.9501, 54.9582), xLabel(350.5, 111.75),
  vLine(`ic-arrow-v${d}.svg`, 565.0381, 101.7919, 54.9582), xLabel(574.75, 119.25),
  hLine(`ic-arrow-h${d}.svg`, 537.559, 365.4083, 54.9582), xLabel(561.25, 334.5),
  vLine(`ic-arrow-v${d}.svg`, 354.9619, 323.2501, 54.9582), xLabel(364, 341.25),
].join('');
// The Dark frame sits the large co-brand group 29.73px lower than the Light frame; each follows its own frame.
const CS_COBRAND = (d) => { const y = d ? 29.733 : 0; return [
  csImg(`cb-grid${d}.svg`, 177.1779, 120.267 + y, 565.6442, 133.602),
  csImg(`cb-lockup${d}.svg`, 204.3189, 147.408 + y, 300, 79.32),
  vLine(`cb-divider${d}.svg`, 531.46, 147.408 + y, 79.32, 1.125),
  csImg(`cb-okx${d}.svg`, 558.6009, 163.748 + y, 157.0802, 47.12),
  csImg(`cb-lockup-sm${d}.svg`, 378, 371, 96.2136, 25.4389),
  vLine(`cb-divider-sm${d}.svg`, 482.918, 371, 25.4389, 1), // 0.36px in Figma; 1px so it still renders
  csImg(`cb-okx-sm${d}.svg`, 491.6225, 376.2403, 50.3775, 15.1119),
  hLine(`cb-arrow-h${d}.svg`, 177.928, 206.358 + y, 25.641), xLabel(186.6234, 181.6079 + y),
  vLine(`cb-arrow-v${d}.svg`, 697.6812, 121.017 + y, 25.641), xLabel(707.4312, 124.0873 + y),
  hLine(`cb-arrow-h${d}.svg`, 505.0689, 206.358 + y, 25.641), xLabel(513.7644, 181.6079 + y),
  hLine(`cb-arrow-h${d}.svg`, 532.2099, 206.358 + y, 25.641), xLabel(540.9054, 181.6079 + y),
  hLine(`cb-arrow-h${d}.svg`, 716.4312, 217.7278 + y, 25.641), xLabel(725.1266, 192.9778 + y),
  vLine(`cb-arrow-v${d}.svg`, 222.3189, 227.4778 + y, 25.641), xLabel(232.0689, 230.5485 + y),
].join(''); };
const CS_LABELS = {
  lockup: 'The POD lockup inside its clear space grid, with x marked on each side',
  icon: 'The POD symbol inside its clear space grid, with x marked on each side',
  cobrand: 'The POD lockup next to the OKX logo with a divider, with x marked on every side and either side of the divider',
};
export const csPreview = (which) => csTile({ lockup: CS_LOCKUP, icon: CS_ICON, cobrand: CS_COBRAND }[which], CS_LABELS[which], true);

/* ---------- Photography sets ---------- */
const M = 'assets/media/';
const prompt = (text) => `
  <div class="prompt"><div class="prompt-head"><span>Example prompt</span><button class="copy" type="button" data-copy>Copy</button></div><p>${text}</p></div>`;
const photoSet = (name, lead, photos, cap, promptText) => `
  <section class="pset">
    <header class="set-head"><h2>${name}</h2><p>${nb(lead)}</p></header>
    <div class="set-body">
      <div class="photos${photos.length === 4 ? ' four' : ''}">${photos.map(([file, alt]) =>
        `<img src="${I}photography/${file}.jpg" alt="${alt}" loading="lazy">`).join('')}</div>
      <p class="cap">${nb(cap)}</p>
      ${prompt(promptText)}
    </div>
  </section>`;

/* ---------- Motion examples: real videos in the Figma slots ---------- */
// Cards rebuilt live (motion-cards.js) so their figures use STK Bureau Serif; they sit inside the tile with a margin.
const liveCard = (kind, cap, label) => fig(`
  <div class="card surface r-452x339 mc-tile" data-card="${kind}" role="img" aria-label="${label}">${motionCard(kind)}</div>`, cap);
const video = (file, ratio, cap, label) => fig(`
  <div class="card media ${ratio}"><video src="${M}motion/${file}.mp4" poster="${M}motion/${file}.jpg" muted loop playsinline preload="none" aria-label="${label}"></video></div>`, cap);

/* ---------- Asset catalogue (Resources), after the Figma page Resources / Asset catalogue ---------- */
const D = 'downloads/';
const dl = (href, label) => `<a href="${href}" download>${label}</a>`;
const guideLink = (route, label) => `<a href="brand-guidelines.html#${route}">See it in the guide: ${label}</a>`;
const catRow = (preview, name, note, formats, links) => `
  <li class="cat-row"><div class="cat-preview">${preview}</div>
    <div class="cat-asset"><b>${name}</b><span>${nb(note)}</span></div>
    <p class="cat-formats">${formats}</p>
    <div class="cat-where">${links.join('')}</div></li>`;
const catTable = (title, rows) => `
  <section class="cat"><h3>${title}</h3>
    <ul><li class="cat-row cat-head" aria-hidden="true"><span>Preview</span><span>Asset</span><span>Formats</span><span>Where</span></li>${rows.join('')}</ul></section>`;
const playPreview = `<svg class="play" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="28"/><path d="M38 28L26 35.7942V20.2058L38 28Z"/></svg>`;
const catalogue = () => `
  <section class="catalogue">
    <h2>Asset catalogue</h2>
    <p class="cat-lead">${nb('Every file the brand guide uses, what format it comes in and where to get it.')}</p>
    ${catTable('Logo', [
      catRow(`<img class="mark only-light" src="${D}logo/pod-symbol-ink.svg" alt=""><img class="mark only-dark" src="${D}logo/pod-symbol-paper.svg" alt="">`,
        'POD symbol', 'Ink for light backgrounds, paper for dark.', 'SVG, PNG',
        [`<span>${dl(`${D}logo/pod-symbol-ink.svg`, 'Ink SVG')} · ${dl(`${D}logo/pod-symbol-paper.svg`, 'Paper SVG')} · ${dl(`${D}logo/pod-symbol-ink.png`, 'Ink PNG')} · ${dl(`${D}logo/pod-symbol-paper.png`, 'Paper PNG')}</span>`, guideLink('logo-clear-space', 'Logo › Clear space')]),
      catRow(`<img class="lockup only-light" src="${D}logo/pod-lockup-ink.svg" alt=""><img class="lockup only-dark" src="${D}logo/pod-lockup-paper.svg" alt="">`,
        'POD lockup', 'Symbol, ® and wordmark.', 'SVG, PNG',
        [`<span>${dl(`${D}logo/pod-lockup-ink.svg`, 'Ink SVG')} · ${dl(`${D}logo/pod-lockup-paper.svg`, 'Paper SVG')} · ${dl(`${D}logo/pod-lockup-ink.png`, 'Ink PNG')} · ${dl(`${D}logo/pod-lockup-paper.png`, 'Paper PNG')}</span>`, guideLink('logo', 'Logo › Overview')]),
      catRow(csPreview('lockup'), 'Lockup clear space', 'Clear space equals the width of the counter inside the P.', 'Guide page', [guideLink('logo-clear-space', 'Logo › Clear space')]),
      catRow(csPreview('icon'), 'Icon clear space', 'Clear space for the symbol alone, the same x as the lockup.', 'Guide page', [guideLink('logo-clear-space', 'Logo › Clear space')]),
      catRow(csPreview('cobrand'), 'Co-brand clear space', 'POD next to a partner logo: x either side of the divider.', 'Guide page', [guideLink('logo-clear-space', 'Logo › Clear space')]),
      catRow(`<img class="still only-light" src="${F}cs/ic-symbol.svg" alt=""><img class="still only-dark" src="${F}cs/ic-symbol-dark.svg" alt="">`,
        'Logo load-in animations', 'Symbol and lockup. Play once, hold on the mark, replay button. Light and dark.', 'MP4, HTML, JS',
        [`<span>${dl(`${D}logo/animation/pod-symbol-load-in-light.mp4`, 'Symbol MP4')} · ${dl(`${D}logo/animation/pod-lockup-load-in-light.mp4`, 'Lockup MP4')} · ${dl(`${D}logo/animation/pod-symbol-load-in-dark.mp4`, 'Symbol MP4, dark')} · ${dl(`${D}logo/animation/pod-lockup-load-in-dark.mp4`, 'Lockup MP4, dark')} · ${dl(`${D}logo/animation/logo-load-in.html`, 'HTML')} · ${dl(`${D}logo/animation/pod-logo-loadin.js`, 'JS')}</span>`, guideLink('logo', 'Logo › Overview')]),
    ])}
    ${catTable('Photography', [
      ['human', 'Human photos', '3 photos. People together in warm, natural light.', 3],
      ['device', 'Device photos', '3 photos. POD on a phone or laptop in everyday spaces.', 3],
      ['abstract', 'Abstract photos', '4 photos. Motion blur, grain and muted greens.', 4],
    ].map(([set, name, note, n]) => catRow(`<img class="photo" src="${I}photography/${set}-01.jpg" alt="" loading="lazy">`, name, note, 'JPG',
      [`<span>${Array.from({ length: n }, (_, i) => dl(`${I}photography/${set}-0${i + 1}.jpg`, `0${i + 1}`)).join(' · ')}</span>`, guideLink('imagery-photography', 'Imagery › Photography')])))}
    ${catTable('Motion', [
      catRow(playPreview, 'Web motion examples', 'Fund creation, POD Discover hero, NAV card, fees card and track record.', 'MP4',
        [`<span>${[['web-01-fund-creation', 'Fund creation'], ['web-02-discover-hero', 'Discover'], ['web-05-nav-card', 'NAV'], ['web-06-fees-card', 'Fees'], ['web-07-track-record', 'Track record']].map(([f, l]) => dl(`${M}motion/${f}.mp4`, l)).join(' · ')}</span>`, guideLink('motion', 'Motion › Web')]),
      catRow(playPreview, 'Social motion examples', 'The launch sequence in 16:9, 3:4 and 1:1, and its logo end card.', 'MP4, PNG',
        [`<span>${[['social-03-launch-sequence-16x9.mp4', '16:9'], ['social-01-launch-sequence.mp4', '3:4'], ['social-04-launch-sequence-1x1.mp4', '1:1'], ['social-02-end-card.png', 'End card']].map(([f, l]) => dl(`${M}motion/${f}`, l)).join(' · ')}</span>`, guideLink('motion-social', 'Motion › Social')]),
    ])}
  </section>`;

/* ---------- Pages ---------- */
export const PAGES = {
  'strategy': {
    section: 'Strategy', sub: 'Overview', layout: 'strategy', html: () => {
      const head = (h, p) => `<div class="st-head"><h2>${h}</h2><p>${nb(p)}</p></div>`;
      const card = (h, p, cls = '') => `<div class="st-card ${cls}">${h}<p>${nb(p)}</p></div>`;
      return `
      ${hero('Strategy', 'Overview', 'The thinking the brand is built on. Every other page in this guide follows from it.')}
      <section class="block st">
        ${head('Brand purpose', 'The long-term role POD plays for the people it serves. One sentence, then a short paragraph.')}
        <div class="st-statement big"><p class="st-display muted">${nb('Why POD exists, in one sentence.')}</p><p>${nb('A short paragraph on what that means in practice.')}</p></div>
      </section>
      <section class="block st">
        ${head('Core problem', 'The problem POD solves, and who has it.')}
        <div class="st-statement"><p class="st-title muted">${nb('The problem, stated plainly in one or two lines.')}</p></div>
      </section>
      <section class="block st">
        ${head('Audience', 'Who we serve and what they need from us.')}
        <div class="st-cards">
          ${card('<h3>Who they are</h3>', 'A short description of the people POD is for.')}
          ${card('<h3>What they need</h3>', 'What they are trying to do, and what gets in the way.')}
          ${card('<h3>How we help</h3>', 'How POD fits into that, in their words.')}
        </div>
      </section>
      <section class="block st">
        ${head('Positioning', 'The one thing POD does that nobody else does.')}
        <div class="st-statement big forest"><p class="st-display">${nb('POD is the … for … because …')}</p></div>
      </section>
      <section class="block st">
        ${head('Key message', 'The value proposition we lead with, and the reasons to believe it.')}
        <div class="st-statement"><p class="st-caption">Value proposition</p><p class="st-title">${nb('The value proposition, in a few words.')}</p><p>${nb('A sentence that expands on it.')}</p></div>
        <div class="st-cards reasons">
          ${card('<span class="st-num">01</span>', 'First reason to believe.')}
          ${card('<span class="st-num">02</span>', 'Second reason to believe.')}
          ${card('<span class="st-num">03</span>', 'Third reason to believe.')}
        </div>
      </section>
      <section class="block st">
        ${head('Emotional benefits', 'How people should feel after using POD. Three words, each with a line on what it means.')}
        <div class="st-cards">
          ${card('<h3 class="st-title">Feeling one</h3>', 'What this feeling means for POD.')}
          ${card('<h3 class="st-title">Feeling two</h3>', 'What this feeling means for POD.')}
          ${card('<h3 class="st-title">Feeling three</h3>', 'What this feeling means for POD.')}
        </div>
      </section>`;
    },
  },
  'logo': {
    section: 'Logo', sub: 'Overview', html: () => `
      ${hero('Logo', 'Overview', 'The POD symbol is a soft four-point shape around an open centre. It works on its own or with the wordmark.')}
      <section class="block">
        <div class="main-versions">
          ${loadIn('symbol', 'The POD symbol drawn from its guide lines and five circles, then filled in', '↓ Symbol: the four points are our four pillar services, Fund creation, Admin, Operating system and Scaler (POD Discover). The inner circle is the fund, housed in the POD umbrella fund.')}
          ${loadIn('lockup', 'The POD lockup drawn from its guide lines, circles and outlines, then filled in', '↓ Lockup with wordmark')}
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
        ${fig(`<div class="card surface r-920x480">${csTile(CS_LOCKUP, CS_LABELS.lockup)}</div>`, '↓ Lockup: clear space of x on every side, where x is the width of the counter inside the P')}
        ${fig(`<div class="card surface r-920x480">${csTile(CS_ICON, CS_LABELS.icon)}</div>`, '↓ Icon: clear space of x on every side, the same x as the lockup (the width of the counter inside the P, about a third of the symbol height)')}
        ${fig(`<div class="card surface r-920x480">${csTile(CS_COBRAND, CS_LABELS.cobrand)}</div>`, '↓ Co-brand: x on every side and x either side of the divider. The partner logo matches the cap height of the POD wordmark')}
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
          ${fig(`<div class="card r-296x240">${BADGE}${themed('misuse-stretched.svg', 'misuse-stretched-dark.svg')}</div>`, '✕ Don’t stretch it')}
          ${fig(`<div class="card r-296x240">${BADGE}${themed('misuse-rotated.svg', 'misuse-rotated-dark.svg')}</div>`, '✕ Don’t rotate it')}
          ${fig(`<div class="card r-296x240">${BADGE}<img class="fill" src="${F}misuse-lowcontrast.svg" alt=""></div>`, '✕ Don’t use low-contrast colours')}
        </div>
        <div class="row">
          ${fig(`<div class="card r-296x240">${BADGE}${themed('misuse-outlined.svg', 'misuse-outlined-dark.svg')}</div>`, '✕ Don’t outline it')}
          ${fig(`<div class="card r-296x240">${BADGE}${themed('misuse-effects.svg', 'misuse-effects-dark.svg')}</div>`, '✕ Don’t add shadows or effects')}
          ${fig(`<div class="card busy r-296x240">${BADGE}<img class="bg" src="${I}busy-image.jpg" alt=""><img class="mark" src="${F}symbol-paper.svg" alt=""></div>`, '✕ Don’t place it on busy images')}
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
          ${fig(`<div class="card photo r-296x440"><img src="${I}photography/human-01.jpg" alt="A man in glasses smiling as a colleague talks"></div>`, '↓ Photography')}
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
        ${principles([['Real people', 'Show people as they are. Skip posed models in suits and stock handshakes.'],
                      ['Natural light', 'Soft daylight and plain backdrops. Avoid heavy filters and glossy retouching.'],
                      ['Quiet colour', 'Keep colours muted and neutral so the POD greens lead.']])}
      </section>
      ${photoSet('Human', 'People talking, listening and working together, caught mid-moment in warm, natural light.', [
        ['human-01', 'A man in glasses smiling as a colleague talks'],
        ['human-02', 'A woman in glasses smiling during a conversation'],
        ['human-03', 'A man at a table listening, with glasses of water in front of him']],
        '↓ Use for team, community and investor stories',
        'Candid documentary photo of two colleagues mid-conversation in a calm, modern workspace, one listening while the other talks, warm natural window light, shallow depth of field, muted earthy tones with soft greens, unposed and relaxed, no suits or stock-photo smiles, 35mm lens, subtle film grain.')}
      ${photoSet('Device', 'POD on a phone or laptop, held and used by real people in calm, everyday spaces.', [
        ['device-01', 'A man working on a laptop on his knee'],
        ['device-02', 'A hand holding a phone with a placeholder screen'],
        ['device-03', 'A laptop on a table while a person walks past, blurred']],
        '↓ Use for product, app feature and how-to content',
        'Lifestyle photo of a hand holding a phone at a café table or home desk, the screen kept simple so the real POD app can be added later, soft natural daylight, shallow depth of field, muted neutral tones with soft greens, real and unstaged, 50mm lens, light film grain.')}
      ${photoSet('Abstract', 'Soft motion blur, grain and muted greens. Mood over detail, so the message leads.', [
        ['abstract-01', ''], ['abstract-02', ''], ['abstract-03', ''], ['abstract-04', '']],
        '↓ Use for backgrounds, campaign moods and section breaks',
        'Abstract photo of a figure walking past in soft motion blur, heavy film grain, muted greens and warm neutrals, low contrast, out-of-focus shapes, slow shutter, calm and dreamy, mood over detail.')}`,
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
        ${video('web-01-fund-creation', 'r-920x560', '↓ Fund creation: name the fund, generate its icon, set up share classes and watch the NAV grow', 'Fund creation in POD: the fund is named, its icon is generated, share classes are set up and the NAV grows')}
        <div class="row two grid">
          ${video('web-02-discover-hero', 'r-452x339 framed', '↓ POD Discover: the featured funds slide through the hero', 'The POD Discover hero, with featured funds sliding through')}
          ${liveCard('nav', '↓ NAV card: the digits roll to the new NAV when it updates', 'A NAV card whose digits roll to a new value')}
          ${liveCard('fees', '↓ Fees card: the figures count up and the monthly bars rise', 'A fees card whose figures count up while monthly bars rise')}
          ${liveCard('track', '↓ Track record: subscriptions and net flow count up', 'A track record card where subscriptions and net flow count up')}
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
        ${video('social-03-launch-sequence-16x9', 'r-920x518', '↓ Launch sequence, 16:9 for YouTube, LinkedIn and X', 'The POD launch sequence: forget SMAs, create and scale your own fund')}
        <div class="row">
          ${video('social-01-launch-sequence', 'r-296x395', '↓ Launch sequence, 3:4: create and scale your own fund', 'The POD launch sequence in 3:4')}
          ${video('social-04-launch-sequence-1x1', 'r-296x296', '↓ Launch sequence, 1:1 feed post', 'The POD launch sequence in 1:1')}
          ${fig(`<div class="card media r-296x166"><img src="${M}motion/social-02-end-card.png" alt="The POD logo end card"></div>`, '↓ Logo end card, from the launch sequence')}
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
      ${hero('POD Design', 'Resources', 'Logos, colours and fonts, ready to download and use.')}
      ${list('For screen', [['Logo suite (SVG)', 'downloads/POD-logo-suite-SVG.zip'], ['Logo suite (PNG)', 'downloads/POD-logo-suite-PNG.zip'], ['POD icon (SVG)', 'downloads/POD-icon.svg']])}
      ${list('For print', [['Colour values (PDF)', 'downloads/POD-colour-values.pdf']])}
      ${list('Fonts', [['STK Bureau Serif (OTF)', 'downloads/STK-Bureau-Serif-OTF.zip'], ['Inter (Google Fonts)', 'https://fonts.google.com/specimen/Inter', 'Open ↗', true]])}
      ${catalogue()}
      <nav class="foot" aria-label="Brand guidelines sections"><a href="brand-guidelines.html#logo">Logo</a><a href="brand-guidelines.html#colour">Colour</a><a href="brand-guidelines.html#typography">Typography</a><a href="brand-guidelines.html#imagery">Imagery</a></nav>`;
    },
  },
};

/* ---------- Side nav (the newest Figma nav, from the Motion frames) ---------- */
export const NAV = [
  ['Strategy', [['Overview', 'strategy']]],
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
  ['Resources', 'resources.html'],
];
