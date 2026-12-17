// Research Centre: side nav and filter chips over one board of references and concepts.
// Layout follows the Figma frames "Research Centre / All" (Light and Dark) and the Research / Card component.
import { mountHeader, closeMenu, revealContent, nb } from './shell.js';
import { RESEARCH, RESEARCH_NAV, meta } from './research-data.js';

mountHeader({ section: 'Research Centre', menu: true });

const main = document.getElementById('page');
const nav = document.getElementById('nav');
main.innerHTML = `
  <header class="hero"><p class="eyebrow">Research Centre</p><h1>References and concepts</h1>
    <p class="lead">${nb('A shared wall for what inspires the work and the ideas we are testing. Add a reference, or post a concept for feedback.')}</p></header>
  <div class="toolbar">
    <div class="filters" role="group" aria-label="Show">
      <a class="chip-btn" href="#all">All</a><a class="chip-btn" href="#references">References</a><a class="chip-btn" href="#concepts">Concepts</a>
    </div>
    <div class="actions">
      <button class="chip-btn" type="button" data-soon>Add a reference</button>
      <button class="chip-btn on" type="button" data-soon>Post a concept</button>
    </div>
  </div>
  <section class="board" aria-live="polite"></section>`;
document.body.insertAdjacentHTML('beforeend', '<p class="toast" role="status"></p>');

const card = (c) => `
  <article class="rc ${c.type}">
    <div class="rc-img ${c.tall ? 'tall' : ''}">${c.status ? `<span class="rc-status">${c.status}</span>` : ''}</div>
    <div class="rc-text"><h2>${nb(c.title)}</h2><p>${meta(c)}</p></div>
  </article>`;

// Three columns. The full board keeps the Figma layout; a filtered one puts each card in the shortest column.
function board(cards, all) {
  if (!cards.length) return '<p class="empty">Nothing here yet. Add a reference or post a concept to start this list.</p>';
  const cols = [[], [], []];
  const h = [0, 0, 0];
  cards.forEach((c) => {
    const i = all ? c.col : h.indexOf(Math.min(...h));
    cols[i].push(card(c));
    h[i] += (c.tall ? 360 : 200) + 88;
  });
  return cols.map((col) => `<div class="col">${col.join('')}</div>`).join('');
}

let first = true;
function route() {
  const hash = location.hash.slice(1);
  const item = RESEARCH_NAV.find((n) => n.hash === hash) || RESEARCH_NAV[0];
  const top = item.parent || item.hash;
  nav.innerHTML = RESEARCH_NAV.map((n) => {
    const on = n.hash === item.hash;
    return `<a href="#${n.hash}" class="${n.sub ? 'sub' : ''} ${on || (!n.sub && n.hash === top && item.sub) ? 'on' : ''}" ${on ? 'aria-current="page"' : ''}>${n.label}</a>`;
  }).join('') + '<span class="gap" aria-hidden="true"></span><a href="index.html">POD Design home</a>';
  main.querySelectorAll('.filters a').forEach((a) => {
    const on = a.getAttribute('href') === `#${top}`;
    a.classList.toggle('on', on);
    a.toggleAttribute('aria-current', on);
  });
  main.querySelector('.board').innerHTML = board(RESEARCH.filter(item.test), item.hash === 'all');
  document.title = `${item.hash === 'all' ? 'Research Centre' : `${item.label} · Research Centre`} · POD Brand OS`;
  closeMenu();
  revealContent(main, first ? '.hero > *, .toolbar, .rc' : '.rc');
  first = false;
}

// Posting needs somewhere to store submissions, which this static site doesn't have yet.
const toast = document.querySelector('.toast');
let toastTimer;
main.querySelectorAll('[data-soon]').forEach((b) => b.addEventListener('click', () => {
  toast.textContent = 'Posting isn’t switched on yet. For now, share references and concepts with the design team.';
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 4000);
}));

addEventListener('hashchange', route);
route();
