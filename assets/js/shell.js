// Shared chrome for every POD Design page: the header (logo, section pill, colour mode),
// the theme toggle, the content load-in and the shortcuts that open search.
// Header values follow the Figma components Guide / POD icon button, Guide / Section pill
// and Guide / Colour mode switch.

export const reduced = matchMedia('(prefers-reduced-motion: reduce)');

// Guide / Dot icon: grey 2x2 dots. On hover they go dark, collapse to one dot, then open into a diamond.
const DOTS = `<svg class="dots" viewBox="0 0 16 16" aria-hidden="true">
  <circle class="d1" cx="4" cy="4" r="3"/><circle class="d2" cx="12" cy="4" r="3"/>
  <circle class="d3" cx="4" cy="12" r="3"/><circle class="d4" cx="12" cy="12" r="3"/></svg>`;
const MENU = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7h14M3 13h14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;

const themeListeners = [];
export const onTheme = (fn) => themeListeners.push(fn);
export const isDark = () => document.documentElement.dataset.theme === 'dark';

/**
 * Fill the page's <header class="top">.
 * section: the pill label; leave it out on Home, where the pill just reads "Home".
 * menu: true on pages with a side nav, so narrow screens get a button that opens it.
 */
export function mountHeader({ section, menu = false } = {}) {
  const top = document.querySelector('.top');
  const pill = section
    ? `<a class="pill" href="index.html" aria-label="${section}: back to home">${DOTS}<span class="pill-label" aria-hidden="true"><span>${section}</span><span>Back to home</span></span></a>`
    : '<p class="pill plain">Home</p>';
  top.innerHTML = `
    <a class="chip home" href="index.html" aria-label="POD Design home">
      <img class="only-light" src="assets/figma/pod-icon-btn.svg" alt="">
      <img class="only-dark" src="assets/figma/pod-icon-btn-dark.svg" alt="">
    </a>
    ${pill}
    ${menu ? `<button class="chip menu-btn" type="button" aria-expanded="false" aria-controls="nav" aria-label="Open the page list">${MENU}</button>` : ''}
    <button class="chip mode" type="button">
      <img class="only-light" src="assets/figma/mode-switch.svg" alt="">
      <img class="only-dark" src="assets/figma/mode-switch-dark.svg" alt="">
    </button>`;

  const modeBtn = top.querySelector('.mode');
  const syncLabel = () => modeBtn.setAttribute('aria-label', isDark() ? 'Switch to light mode' : 'Switch to dark mode');
  syncLabel();
  modeBtn.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    modeBtn.style.setProperty('--turn', `${(parseFloat(modeBtn.style.getPropertyValue('--turn')) || 0) + 180}deg`);
    try { localStorage.setItem('pod-guide-theme', next); } catch (e) { /* private mode */ }
    syncLabel();
    themeListeners.forEach((fn) => fn(next));
  });

  if (menu) {
    const btn = top.querySelector('.menu-btn');
    btn.addEventListener('click', () => {
      const open = document.body.classList.toggle('menu');
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close the page list' : 'Open the page list');
    });
  }

  // "/" or Cmd/Ctrl+K opens search from any page.
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
    if ((e.key === '/' && !typing) || (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey))) {
      e.preventDefault();
      openSearch();
    }
  });
}

export function closeMenu() {
  if (!document.body.classList.contains('menu')) return;
  document.body.classList.remove('menu');
  const btn = document.querySelector('.menu-btn');
  btn?.setAttribute('aria-expanded', 'false');
  btn?.setAttribute('aria-label', 'Open the page list');
}

// Search loads on first use, so pages that never open it don't pay for the index.
export async function openSearch(query = '') {
  const { open } = await import('./search.js');
  open(query);
}

/* ---------- Content load-in: rises in order, each piece as it scrolls into view ---------- */
let reveal = null;
export function revealContent(root, selector = '.hero > *, .block > :not(.row):not(.st-cards), .row > *, .st-cards > *') {
  reveal?.disconnect();
  if (reduced.matches) return;
  const items = root.querySelectorAll(selector);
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

// Join the last two words so no line of copy ends on a single word.
export const nb = (t) => t.replace(/ (\S+)$/, ' $1');
