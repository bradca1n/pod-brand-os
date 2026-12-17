// Site search across the guides: brand guidelines (with Strategy), Research Centre cards,
// Resources downloads and the Marketing Guidelines. Opens as a dialog.
import { PAGES } from './guide-pages.js';
import { RESEARCH, meta } from './research-data.js';

// Extra words people search for that a page's copy may not use.
const KEYWORDS = {
  'strategy': 'purpose positioning audience message value proposition mission',
  'logo': 'logos lockup symbol wordmark mark icon load-in animation construction replay',
  'logo-clear-space': 'logo spacing margin minimum size co-brand cobrand partner counter',
  'logo-misuse': 'logo do dont wrong mistakes',
  'colour': 'colours color colors palette hex rgb cmyk swatches brand colours paper ink sprout moss forest',
  'colour-combinations': 'colours color pairings contrast accessibility',
  'colour-usage': 'colours color ratio proportion',
  'typography': 'fonts font type typeface serif sans inter bureau',
  'typography-hierarchy': 'fonts type scale sizes headings',
  'typography-numerals': 'numbers figures fonts',
  'imagery': 'images photos pictures',
  'imagery-photography': 'photos pictures people prompt ai generate human device abstract',
  'imagery-product': 'screenshots app screens ui',
  'illustration': 'icons particles particle icons',
  'motion': 'animation video web fund creation nav fees discover track record',
  'motion-social': 'animation video social reels stories launch end card',
};

const RESOURCES = [
  ['Logo suite (SVG)', 'logos logo files vector download'],
  ['Logo suite (PNG)', 'logos logo files download'],
  ['POD icon (SVG)', 'logo icon favicon symbol download'],
  ['Colour values (PDF)', 'colours colors hex rgb cmyk print download'],
  ['STK Bureau Serif (OTF)', 'fonts font serif download'],
  ['Inter (Google Fonts)', 'fonts font sans'],
];

const textOf = (html) => {
  const d = new DOMParser().parseFromString(`<body>${html}</body>`, 'text/html');
  d.querySelectorAll('h1, .eyebrow').forEach((n) => n.remove());
  return d.body.textContent.replace(/\s+/g, ' ').trim();
};

let index = null;
async function build() {
  const entries = [];
  for (const [route, p] of Object.entries(PAGES)) {
    if (route === 'resources') continue;
    entries.push({
      title: p.sub && p.sub !== 'Overview' ? `${p.section}: ${p.sub}` : p.section,
      where: 'Brand Guidelines',
      url: `brand-guidelines.html#${route}`,
      kw: KEYWORDS[route] || '',
      text: textOf(p.html()),
    });
  }
  RESOURCES.forEach(([title, kw]) => entries.push({ title, where: 'Resources', url: 'resources.html', kw, text: 'Download from Resources.' }));
  RESEARCH.forEach((c) => entries.push({
    title: c.title, where: 'Research Centre', url: `research-centre.html#${c.type === 'concept' ? 'concepts' : 'references'}`,
    kw: `${c.tag} ${c.status || ''} research`, text: meta(c),
  }));
  // Marketing Guidelines: every page that's ready, from the guide's own templates.
  const mk = await import('./marketing-pages.js');
  for (const [route, p] of Object.entries(mk.PAGES)) {
    if (mk.isOff(route)) continue;
    entries.push({
      title: route === 'marketing' ? 'Marketing guidelines' : p.sub && p.sub !== 'Overview' ? `${p.section}: ${p.sub}` : p.section,
      where: 'Marketing Guidelines',
      url: `marketing-guidelines.html#${route}`,
      kw: `marketing ${p.cat && p.cat !== 'home' ? p.cat : 'social'}`,
      text: textOf(p.html()),
    });
  }
  return entries;
}

// "colours" finds "colour", "color" finds "colour".
const stem = (w) => w.replace(/color/g, 'colour').replace(/(?<=\w{3})(es|s)$/, '');
// Hyphenated words count as one (co-brand, load-in), so 'co' does not match colour.
const words = (s) => s.toLowerCase().replace(/([a-z])-(?=[a-z])/g, '$1').split(/[^a-z0-9#]+/).filter(Boolean).map(stem);
const hits = (list, t) => list.some((w) => w.startsWith(t));

function search(q) {
  const terms = words(q);
  if (!terms.length) return [];
  return index.map((e) => {
    const tw = words(e.title), kw = words(e.kw), ww = words(e.where), xw = words(e.text);
    let score = 0;
    for (const t of terms) {
      const s = (hits(tw, t) ? 6 : 0) + (hits(kw, t) ? 4 : 0) + (hits(ww, t) ? 2 : 0) + (hits(xw, t) ? 1 : 0);
      if (!s) return null;
      score += s;
    }
    return { ...e, score, len: tw.length };
  }).filter(Boolean).sort((a, b) => b.score - a.score || a.len - b.len).slice(0, 8);
}

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
function snippet(text, q) {
  const terms = q.toLowerCase().split(/\s+/).filter((t) => t.length > 1).map((t) => t.replace(/s$/, ''));
  const lower = text.toLowerCase();
  const at = Math.min(...terms.map((t) => lower.indexOf(t)).filter((i) => i >= 0), Infinity);
  const start = at === Infinity ? 0 : Math.max(0, at - 40);
  let s = esc((start ? '…' : '') + text.slice(start, start + 120).trim() + (text.length > start + 120 ? '…' : ''));
  terms.forEach((t) => { s = s.replace(new RegExp(`(${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\w*)`, 'gi'), '<mark>$1</mark>'); });
  return s;
}

const POPULAR = ['brand-guidelines.html#colour', 'brand-guidelines.html#logo', 'brand-guidelines.html#typography', 'resources.html'];

let dlg, input, list, active = 0;
function render() {
  const q = input.value.trim();
  const results = q ? search(q) : POPULAR.map((u) => index.find((e) => e.url === u)).filter(Boolean);
  active = 0;
  list.innerHTML = results.length
    ? (q ? '' : '<li class="hint" aria-hidden="true">People often look for</li>') + results.map((r, i) => `
      <li><a href="${r.url}" id="sr-${i}" class="${i === 0 ? 'on' : ''}">
        <span class="sr-where">${r.where}</span><b>${esc(r.title)}</b>
        ${q ? `<span class="sr-snip">${snippet(r.text || r.kw, q)}</span>` : ''}</a></li>`).join('')
    : `<li class="none">Nothing matches “${esc(q)}”. Try colour, logo or fonts.</li>`;
  input.setAttribute('aria-activedescendant', results.length ? 'sr-0' : '');
}
function move(by) {
  const links = [...list.querySelectorAll('a')];
  if (!links.length) return;
  links[active]?.classList.remove('on');
  active = (active + by + links.length) % links.length;
  links[active].classList.add('on');
  links[active].scrollIntoView({ block: 'nearest' });
  input.setAttribute('aria-activedescendant', links[active].id);
}

export async function open(query = '') {
  if (!dlg) {
    dlg = document.createElement('dialog');
    dlg.className = 'search';
    dlg.setAttribute('aria-label', 'Search POD Design');
    dlg.innerHTML = `
      <form method="dialog" class="search-box" role="search">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M17.5 17.5L13.875 13.875M15.8333 9.16667C15.8333 12.8486 12.8486 15.8333 9.16667 15.8333C5.48477 15.8333 2.5 12.8486 2.5 9.16667C2.5 5.48477 5.48477 2.5 9.16667 2.5C12.8486 2.5 15.8333 5.48477 15.8333 9.16667Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <input type="search" placeholder="Search the guides" aria-label="Search the guides" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="search-results">
        <kbd>esc</kbd>
      </form>
      <ul class="search-results" id="search-results" role="listbox"></ul>`;
    document.body.append(dlg);
    input = dlg.querySelector('input');
    list = dlg.querySelector('ul');
    input.addEventListener('input', render);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      if (e.key === 'Enter') { e.preventDefault(); list.querySelectorAll('a')[active]?.click(); }
    });
    // Same-page links only change the hash, so close the dialog ourselves.
    list.addEventListener('click', (e) => { if (e.target.closest('a')) dlg.close(); });
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => document.body.classList.remove('searching'));
  }
  index ||= await build();
  input.value = query;
  document.body.classList.add('searching');
  dlg.showModal();
  render();
  input.focus();
  input.select();
}
