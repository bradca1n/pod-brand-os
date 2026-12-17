// Brand guidelines: hash router, side nav, particle icons, logo load-ins and motion videos.
// Page content lives in guide-pages.js; the header, theme and search in shell.js.
import { mountParticleLogo, PALETTES } from './particles/particle-logo.js';
import { ARROWS_ICON_PRESET } from './particles/presets/arrows.preset.js';
import { COIN_FLIP_PRESET } from './particles/presets/coin-flip.preset.js';
import { UNDER_REVIEW_PRESET } from './particles/presets/under-review.preset.js';
import { PASSKEY_PRESET } from './particles/presets/passkey.preset.js';
import { VERIFIED_COMPLETE_PRESET } from './particles/presets/verified-complete.preset.js';
import { FUNDS_LANDED_PRESET } from './particles/presets/funds-landed.preset.js';
import { INVITATION_SENT_PRESET } from './particles/presets/invitation-sent.preset.js';

import { PAGES, NAV } from './guide-pages.js';
import { mountMotionCards } from './motion-cards.js';
import { mountHeader, closeMenu, revealContent, onTheme, reduced } from './shell.js';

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
    const href = first.endsWith('.html') ? first : `#${first}`;
    let out = `<a href="${href}" class="${on ? 'on' : ''}" ${on && !Array.isArray(subs) ? 'aria-current="page"' : ''}>${label}</a>`;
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

/* ---------- Logo load-in tiles (vendor/pod-logo-loadin.js, a copy of the asset in guidelines-assets) ---------- */
// Each tile plays once when it is 40% in view, holds on the mark, then shows the replay button.
let loadIns = [];
function mountLoadIns() {
  loadIns.forEach((l) => l.stop());
  loadIns = [];
  // The vendor script is a classic script: its functions and consts live in the shared global scope.
  if (typeof symbolFrame !== 'function') return; // eslint-disable-line no-undef
  document.querySelectorAll('.loadin').forEach((tile) => {
    const symbol = tile.dataset.kind === 'symbol';
    const frame = symbol ? symbolFrame : lockupFrame; // eslint-disable-line no-undef
    const end = (symbol ? SYMBOL_T : LOCKUP_T).end; // eslint-disable-line no-undef
    const stage = tile.querySelector('.loadin-stage');
    const btn = tile.querySelector('.replay');
    let raf = 0, start = null, played = false, t = 0;
    const theme = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
    const draw = (at) => { t = at; stage.innerHTML = frame(at, theme()); };
    const done = () => { tile.classList.add('done'); btn.tabIndex = 0; };
    const tick = (now) => {
      if (start === null) start = now;
      const at = Math.min((now - start) / 1000, end);
      draw(at);
      if (at < end) raf = requestAnimationFrame(tick); else done();
    };
    const play = () => {
      cancelAnimationFrame(raf); start = null; played = true;
      tile.classList.remove('done'); btn.tabIndex = -1;
      if (reduced.matches) { draw(end); done(); return; }
      raf = requestAnimationFrame(tick);
    };
    btn.addEventListener('click', play);
    draw(reduced.matches ? end : 0);
    if (reduced.matches) { played = true; done(); }
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting && !played) { play(); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(tile);
    loadIns.push({ stop: () => { cancelAnimationFrame(raf); io.disconnect(); }, redraw: () => draw(t) });
  });
}

/* ---------- Motion videos: play while in view, paused otherwise ---------- */
let videoSeen = null;
function mountVideos() {
  videoSeen?.disconnect();
  const vids = document.querySelectorAll('.media video');
  if (reduced.matches) { vids.forEach((v) => { v.controls = true; v.loop = false; }); return; }
  videoSeen = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => { v.controls = true; }); } else v.pause();
  }), { threshold: 0.35 });
  vids.forEach((v) => videoSeen.observe(v));
}

/* ---------- Copy buttons on the example prompts ---------- */
document.addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-copy]');
  if (!btn) return;
  const text = btn.closest('.prompt').querySelector('p').textContent.trim();
  try { await navigator.clipboard.writeText(text); btn.textContent = 'Copied'; }
  catch { btn.textContent = 'Press ⌘C to copy'; getSelection().selectAllChildren(btn.closest('.prompt').querySelector('p')); }
  clearTimeout(btn._t); btn._t = setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
});

/* ---------- Router ---------- */
function route() {
  const name = location.hash.slice(1);
  if (name === 'resources') { location.replace('resources.html'); return; }
  const key = PAGES[name] ? name : 'strategy';
  const page = PAGES[key];
  const main = document.getElementById('page');
  main.innerHTML = page.html();
  main.dataset.layout = page.layout || '';
  document.title = `${page.sub && page.sub !== 'Overview' ? page.sub : page.section} · Brand Guidelines · POD Brand OS`;
  renderNav(key);
  closeMenu();
  mountParticles();
  mountLoadIns();
  mountVideos();
  mountMotionCards(reduced.matches);
  revealContent(main);
  if (name && PAGES[name]) { window.scrollTo(0, 0); main.focus({ preventScroll: true }); }
}

mountHeader({ section: 'Brand Guidelines', menu: true });
onTheme(mountParticles);
onTheme(() => loadIns.forEach((l) => l.redraw()));
addEventListener('hashchange', route);
route();
