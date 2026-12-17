// Marketing Guidelines page: the shared POD Design header, then Luke's guide (side nav and hash router).
// Page templates live in marketing-pages.js; this file keeps the guide's own nav and routing,
// with its header and menu button swapped for the site's and its nav built like the brand guide's.
import { mountHeader, closeMenu, revealContent } from './shell.js';
import { PAGES, CHANNELS, NAV, OFF_SECTIONS, isOff } from './marketing-pages.js';

mountHeader({ section: 'Marketing Guidelines', menu: true });

// Side nav built like the brand guide's: one list of sections, the open one showing its pages.
// Marketing overview first, then Social's sections (its own "Overview" listed as Social), then the other channels.
const ITEMS = [
  ['Overview', 'marketing', (p) => p.cat === 'home'],
  ['gap'],
  // End frames isn't needed (Brad, 17 Dec), so it's left out of the nav.
  ...NAV.filter(([label]) => label !== 'End frames').map(([label, subs], i) => [i === 0 ? 'Social' : label, subs, (p) => !p.cat && p.section === label, label]),
  ['gap'],
  ...CHANNELS.filter(([id]) => id !== 'social').map(([id, name]) => [name, id, (p) => p.cat === id]),
];
let navSection = null;
function renderNav(route) {
  const page = PAGES[route];
  const current = ITEMS.find(([, , is]) => is && is(page))?.[0];
  const opened = navSection !== null && navSection !== current;
  navSection = current;
  document.getElementById('nav').innerHTML = ITEMS.map(([label, subs, , section]) => {
    if (label === 'gap') return '<span class="gap" aria-hidden="true"></span>';
    if (OFF_SECTIONS.includes(section)) return `<span class="off" aria-disabled="true">${label}</span>`;
    const on = label === current;
    const first = Array.isArray(subs) ? subs[0][1] : subs;
    let out = `<a href="#${first}" class="${on ? 'on' : ''}" ${on && !Array.isArray(subs) ? 'aria-current="page"' : ''}>${label}</a>`;
    if (on && Array.isArray(subs) && subs.length > 1) {
      out += subs.map(([s, r], i) => isOff(r)
        ? `<span class="sub off" aria-disabled="true">${s}</span>`
        : `<a href="#${r}" class="sub ${r === route ? 'on' : ''}${opened ? ' enter' : ''}" style="--d:${i * 50}ms" ${r === route ? 'aria-current="page"' : ''}>${s}</a>`).join('');
    }
    return out;
  }).join('');
}

/* ---------- Router ---------- */
function route() {
  const name = location.hash.slice(1);
  const key = PAGES[name] && !isOff(name) ? name : 'marketing';
  const page = PAGES[key];
  const main = document.getElementById('page');
  main.innerHTML = page.html();
  main.querySelectorAll('a[href^="#"]').forEach((a) => {
    if (!isOff(a.getAttribute('href').slice(1))) return;
    const span = document.createElement('span');
    span.className = `${a.className} off`.trim(); span.setAttribute('aria-disabled', 'true'); span.innerHTML = a.innerHTML;
    a.replaceWith(span);
  });
  document.title = `${page.sub && page.sub !== 'Overview' ? page.sub : page.section} · Marketing Guidelines · POD Brand OS`;
  renderNav(key);
  // Same load-in as the brand guide. The channel tiles rise as one block, so their hover lift stays quick.
  revealContent(main);
  closeMenu();
  if (name && PAGES[name] && !isOff(name)) { window.scrollTo(0, 0); main.focus({ preventScroll: true }); }
}
addEventListener('hashchange', route);
route();
