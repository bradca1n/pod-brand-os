// Motion > Web: the NAV, fees and track record cards, rebuilt live from the UI Animator stills (Dec 17)
// so the figures can be set in STK Bureau Serif and the cards sit inside their tile with a margin.
// Each card plays while it is in view and loops every 7.5s, as the MP4s did. Reduced motion shows the final state.

const LOOP = 7500;
const ease = (x) => 1 - Math.pow(1 - x, 3);
const fmt = (n, dp = 0) => n.toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp });

/* ---------- Markup ---------- */
// NAV: an odometer, one column of 0-9 per digit, rolling from the prior NAV to the new one.
const NAV_FROM = '45,114,000', NAV_TO = '47,460,000';
const odometer = (to) => [...to].map((ch) => /\d/.test(ch)
  ? `<span class="odo"><span class="odo-strip">${'0123456789'.split('').map((d) => `<span>${d}</span>`).join('')}</span></span>`
  : `<span class="odo-sep">${ch}</span>`).join('');

const CARDS = {
  nav: () => `
    <div class="mc mc-nav">
      <div class="mc-card"><p class="mc-label">NAV</p>
        <p class="mc-fig" aria-label="$${NAV_TO}.00">$${odometer(NAV_TO)}<span class="mc-cents">.00</span></p>
        <p class="mc-sub"><span class="mc-up">+5.2%</span> vs prior NAV</p></div>
      <div class="mc-card mc-status"><span class="mc-dot"></span><span>Updated just now, 14:02 UTC</span></div>
    </div>`,
  fees: () => `
    <div class="mc mc-fees">
      <div class="mc-card"><p class="mc-label">Mgt fees</p>
        <p class="mc-row"><span class="mc-fig" data-count="611450" data-prefix="$">$611,450</span><span class="mc-up mc-pop">+9.2%</span></p>
        <p class="mc-sub">71% of fees vs prior YTD</p>
        <div class="mc-bars">${[['J', .25], ['A', .5], ['S', .75], ['O', .56], ['N', 1, 'on'], ['D', .875]].map(([m, h, on], i) =>
          `<div class="mc-bar ${on || ''}" style="--h:${h};--i:${i}"><i></i><span>${m}</span></div>`).join('')}</div>
      </div>
    </div>`,
  track: () => `
    <div class="mc mc-track">
      <div class="mc-card"><p class="mc-label">Gross subscriptions</p>
        <p class="mc-fig" data-count="7.82" data-dp="2" data-prefix="$" data-suffix="M">$7.82M</p>
        <p class="mc-sub"><span data-count="6" data-suffix=" orders">6 orders</span></p></div>
      <div class="mc-card"><p class="mc-label">Net flow (strike)</p>
        <p class="mc-fig mc-green" data-count="6.71" data-dp="2" data-prefix="+$" data-suffix="M">+$6.71M</p>
        <p class="mc-sub"><span data-count="6.1" data-dp="1" data-prefix="+" data-suffix="% AUM">+6.1% AUM</span></p></div>
    </div>`,
};
export const motionCard = (kind) => CARDS[kind]();

/* ---------- Behaviour ---------- */
function setOdometer(root, value, instant) {
  const digits = [...value].filter((c) => /\d/.test(c));
  root.querySelectorAll('.odo-strip').forEach((s, i) => {
    s.style.transition = instant ? 'none' : '';
    s.style.transitionDelay = instant ? '' : `${(digits.length - 1 - i) * 60}ms`;
    s.style.transform = `translateY(${-Number(digits[i]) * 10}%)`;
  });
}

function countUp(root, done) {
  const els = [...root.querySelectorAll('[data-count]')];
  const start = performance.now(), dur = 1600;
  let raf = 0;
  const tick = (now) => {
    const p = done ? 1 : ease(Math.min((now - start) / dur, 1));
    els.forEach((el) => {
      const d = el.dataset, dp = Number(d.dp || 0);
      el.textContent = `${d.prefix || ''}${fmt(Number(d.count) * p, dp)}${d.suffix || ''}`;
    });
    if (p < 1) raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
}

function play(card, reduced) {
  const kind = card.dataset.card;
  card.classList.remove('run');
  if (kind === 'nav') {
    setOdometer(card, NAV_FROM, true);
    void card.offsetWidth;                    // commit the reset before rolling
    if (reduced) { setOdometer(card, NAV_TO, true); card.classList.add('run'); return () => {}; }
    const t = setTimeout(() => { card.classList.add('run'); setOdometer(card, NAV_TO, false); }, 500);
    return () => clearTimeout(t);
  }
  // Snap the bars and badges back without a transition, then start the run on the next frame.
  card.classList.add('reset');
  void card.offsetWidth;
  card.classList.remove('reset');
  if (reduced) { card.classList.add('run'); return countUp(card, true); }
  let stopCount = () => {};
  const f = requestAnimationFrame(() => { card.classList.add('run'); stopCount = countUp(card, false); });
  return () => { cancelAnimationFrame(f); stopCount(); };
}

let watcher = null, timers = [];
export function mountMotionCards(reduced) {
  watcher?.disconnect();
  timers.forEach((t) => t());
  timers = [];
  const cards = document.querySelectorAll('[data-card]');
  if (reduced) { cards.forEach((c) => play(c, true)); return; }
  watcher = new IntersectionObserver((es) => es.forEach((e) => {
    const c = e.target;
    clearInterval(c._loop); c._stop?.();
    if (!e.isIntersecting) return;
    c._stop = play(c, false);
    c._loop = setInterval(() => { c._stop?.(); c._stop = play(c, false); }, LOOP);
  }), { threshold: 0.35 });
  cards.forEach((c) => { watcher.observe(c); timers.push(() => { clearInterval(c._loop); c._stop?.(); }); });
}
