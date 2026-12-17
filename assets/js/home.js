// POD Design home: four guides as serif titles. Hovering one fades the others and brings in that
// guide's assets, which drift slowly while it stays hovered. Geometry is the Figma 1440×977 frame
// "POD Design, Home" (section V2 - Quick Resources), scaled to fit the window.
import { mountHeader, openSearch, reduced } from './shell.js';
import { PAGES } from './guide-pages.js';

// Old shared links to the brand guide (index.html#logo and so on) now live on their own page.
const legacy = location.hash.slice(1);
if (legacy && PAGES[legacy]) location.replace(`brand-guidelines.html#${legacy}`);

mountHeader();

const I = 'assets/img/home/';
const F = 'assets/figma/';
const M = 'assets/marketing/img/';

// [group, x, y, w, h, html, layer]. Low sits under the titles, high over them, as in Figma.
const slot = (label) => `<div class="slot-box"><span>${label}</span></div>`;
const swatch = (name, hex, rgb, cls) => `<div class="sw ${cls}"><b>${name}</b><i>${hex}<br>RGB ${rgb}</i></div>`;
const ASSETS = [
  ['brand', 860, 551, 306, 119.74, `<div class="mini-swatches">${swatch('Paper', '#F3F4F1', '243 244 241', 'paper')}${swatch('Ink', '#1D1D1F', '29 29 31', 'ink')}${swatch('Sprout', '#D7EDA0', '215 237 160', 'sprout')}${swatch('Moss', '#7D9D1E', '125 157 30', 'moss')}${swatch('Forest', '#3E4E0F', '62 78 15', 'forest')}</div>`, 'low'],
  ['brand', 236, 562, 255, 319, `<img src="${I}person.jpg" alt="">`, 'low'],
  ['brand', 202, 168, 141.23, 151.56, `<img class="only-light" src="${I}halftone-light.webp" alt=""><img class="only-dark" src="${I}halftone-dark.webp" alt="">`],
  // Typography card (replaces the fund-card post): the two typefaces, drawn live in the real fonts.
  ['brand', 1118.22, 227.29, 180.78, 241.04, `<div class="type-mini"><p class="tm-aa">Aa</p><div class="tm-faces"><p class="tm-serif">STK Bureau Serif</p><p class="tm-glyphs">ABC abc 0123</p><p class="tm-sans">Inter</p><p class="tm-glyphs sans">ABC abc 0123</p></div></div>`],
  ['brand', 879, 191, 130, 115.04, `<div class="lockup-mini"><img class="only-light" src="${F}pod-lockup.svg" alt=""><img class="only-dark" src="${F}pod-lockup-dark.svg" alt=""></div>`],
  ['brand', 159, 486, 100, 100, `<img src="${I}texture.jpg" alt="">`],
  // Marketing: images from the Marketing Guidelines, in the Figma slots (labels were Texture, Email header,
  // Social post, Event photo, Ad crop, Referral card). The two that cross the titles sit under them.
  ...[['styles/blog-collage', 1097, 168, 141, 152, '50% 45%'], ['styles/blog-dither', 432, 191, 130, 115, '50% 30%'], ['styles/typographic', 141, 227, 181, 241],
    ['styles/product-ui', 949, 562, 255, 319, '50% 50%', 'low'], ['gradient/crop-4', 1154, 821, 100, 100, '50% 50%'], ['styles/charts', 274, 551, 306, 120, '50% 28%', 'low']]
    .map(([f, x, y, w, h, pos = '50% 50%', layer]) => ['marketing', x, y, w, h, `<img src="${M}${f}.webp" alt="" style="object-position:${pos}">`, layer]),
  ...[['Reference', 202, 108, 141, 152], ['Concept sketch', 879, 131, 130, 115], ['Moodboard', 1118, 167, 181, 241],
    ['Reference photo', 236, 502, 255, 319], ['Colour study', 259, 526, 100, 100], ['Concept post', 1000, 676, 306, 120]]
    .map(([l, x, y, w, h]) => ['research', x, y, w, h, slot(l)]),
  // Toolshed: placeholders for the tools to come, either side of its title.
  ...[['Marketing management tool', 180, 610, 306, 120], ['Deck builder', 970, 560, 255, 200]]
    .map(([l, x, y, w, h]) => ['toolshed', x, y, w, h, slot(l)]),
  ...[['Template', 1097, 78, 141, 152], ['Logo file', 432, 101, 130, 115], ['Document', 141, 137, 181, 241],
    ['Post template', 949, 472, 255, 319], ['Icon', 1081, 496, 100, 100], ['Font specimen', 274, 461, 306, 120]]
    .map(([l, x, y, w, h]) => ['resources', x, y, w, h, slot(l)]),
];

// Each asset drifts on its own slow loop so the group never moves in step.
const counts = {};
const asset = ([g, x, y, w, h, html]) => {
  const i = (counts[g] = (counts[g] ?? -1) + 1);
  const dx = ((i * 37) % 13) - 6, dy = ((i * 53) % 11) - 5, dur = 9 + ((i * 7) % 6), r = (((i * 17) % 5) - 2) * 0.4;
  return `<div class="asset" data-g="${g}" aria-hidden="true" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;--i:${i};--dx:${dx}px;--dy:${dy}px;--r:${r}deg;--dur:${dur}s"><div class="drift">${html}</div></div>`;
};

const GUIDES = [
  ['brand', 'Brand Guidelines', 'brand-guidelines.html'],
  ['marketing', 'Marketing Guidelines', 'marketing-guidelines.html'],
  ['research', 'Research Centre', 'research-centre.html'],
  ['toolshed', 'Toolshed', 'toolshed.html'],
  ['resources', 'Resources', 'resources.html'],
];

const main = document.getElementById('page');
main.innerHTML = `
  <div class="home-stage">
    <div class="layer">${ASSETS.filter((a) => a[6] === 'low').map(asset).join('')}</div>
    <button class="search-pill" type="button">
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M17.5 17.5L13.875 13.875M15.8333 9.16667C15.8333 12.8486 12.8486 15.8333 9.16667 15.8333C5.48477 15.8333 2.5 12.8486 2.5 9.16667C2.5 5.48477 5.48477 2.5 9.16667 2.5C12.8486 2.5 15.8333 5.48477 15.8333 9.16667Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span class="q"><span class="q-lead">I’m looking for</span> <span class="q-sug">brand colours</span></span>
      <span class="sr">. Search the guides</span>
    </button>
    <nav class="guides" aria-label="POD Design guides">
      ${GUIDES.map(([k, t, href]) => `<div class="guide"><a href="${href}" data-g="${k}">${t}</a></div>`).join('')}
    </nav>
    <div class="layer high">${ASSETS.filter((a) => a[6] !== 'low').map(asset).join('')}</div>
  </div>`;

/* ---------- Hover: one guide in focus, its assets in ---------- */
const stage = main.querySelector('.home-stage');
let clearTimer;
const show = (g) => {
  clearTimeout(clearTimer);
  if (stage.dataset.on === g) return;
  stage.dataset.on = g;
  stage.querySelectorAll('.guides a').forEach((a) => a.classList.toggle('on', a.dataset.g === g));
};
// A short grace period, so moving from one title to the next doesn't flash back to the default.
const clear = () => { clearTimer = setTimeout(() => { delete stage.dataset.on; stage.querySelectorAll('.guides a.on').forEach((a) => a.classList.remove('on')); }, 140); };
stage.querySelectorAll('.guides a').forEach((a) => {
  a.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') show(a.dataset.g); });
  a.addEventListener('pointerleave', clear);
  a.addEventListener('focus', () => show(a.dataset.g));
  a.addEventListener('blur', clear);
});

/* ---------- Search pill: rotates through what people look for most ---------- */
const SUGGESTIONS = ['brand colours', 'logos', 'fonts', 'clear space', 'photography', 'colour values', 'particle icons'];
const sug = main.querySelector('.q-sug');
let n = 0;
setInterval(() => {
  if (document.hidden || document.body.classList.contains('searching')) return;
  n = (n + 1) % SUGGESTIONS.length;
  if (reduced.matches) { sug.textContent = SUGGESTIONS[n]; return; }
  sug.classList.add('out');
  setTimeout(() => { sug.textContent = SUGGESTIONS[n]; sug.classList.remove('out'); sug.classList.add('in'); requestAnimationFrame(() => requestAnimationFrame(() => sug.classList.remove('in'))); }, 220);
}, 2800);
main.querySelector('.search-pill').addEventListener('click', () => openSearch(SUGGESTIONS[n]));

/* ---------- Fit the 1440×977 frame to the window ---------- */
function fit() {
  const s = Math.min(1, innerWidth / 1440, Math.max(innerHeight / 977, 0.72));
  stage.style.zoom = innerWidth > 760 ? s : '';
}
addEventListener('resize', fit);
fit();
