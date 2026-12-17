// POD marketing guidelines: page templates and the side-nav structure.
// From Luke's social guidelines as reworked (marketing-guidelines.html on Brad's desktop, 17 Dec).
// Only the image paths and the exports changed; marketing.js mounts it, search.js indexes it.

const IMG = 'assets/marketing/img/';
const SVG = 'assets/marketing/svg/';

// Join the last two words so no paragraph ends on a single word.
const nb = (t) => t.replace(/ (\S+)$/, ' $1');

/* ---------- Building blocks (as on the brand site) ---------- */
const hero = (eyebrow, title, lead) => `
  <header class="hero"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p class="lead">${nb(lead)}</p></header>`;
const text = (h, p) => `<div class="text"><h3>${h}</h3><p>${nb(p)}</p></div>`;
const principles = (items) => `<div class="row">${items.map(([h, p]) =>
  `<div class="principle"><h3>${h}</h3><p>${nb(p)}</p></div>`).join('')}</div>`;
const fig = (inner, cap) => `<figure>${inner}<figcaption>${nb(cap)}</figcaption></figure>`;
const specs = (rows) => `<ul class="specs">${rows.map(([k, v]) => `<li><b>${k}</b><span>${v}</span></li>`).join('')}</ul>`;
const sec = (t) => `<h2 class="sec">${t}</h2>`;
const src = (items) => `<p class="src">Sources: ${items.map(([l, u]) => `<a href="${u}" target="_blank" rel="noopener">${l}</a>`).join(' · ')}</p>`;
const TICK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg>';
const CROSS = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>';
const mk = (ok) => `<span class="mk">${ok ? TICK : CROSS}</span>`;
const verdict = (ok) => `<span class="verdict">${mk(ok)}${ok ? 'Do' : 'Don’t'}</span>`;
const dd = (ok, line, note) => `<div class="dd ${ok ? 'yes' : 'no'}">${verdict(ok)}<p>${line}</p><span>${nb(note)}</span></div>`;
const ddfigx = (inner, cap, ok) => ddfig(ok, inner, cap);
const ddfig = (ok, inner, cap) => `<figure class="ddf ${ok ? 'yes' : 'no'}"><div class="wrap">${inner}${mk(ok)}</div><figcaption>${verdict(ok)}<span>${nb(cap)}</span></figcaption></figure>`;

/* ---------- Post mock-ups, laid out on a 1080px artboard ---------- */
const u = (n) => `calc(var(--u) * ${n})`;
const RAW = ['line-height', 'opacity', 'z-index', 'font-weight', 'flex'];
const css = (o) => Object.entries(o).map(([k, v]) => `${k}:${typeof v === 'number' && !RAW.includes(k) ? u(v) : v}`).join(';');
const el = (o, inner = '', cls = 'x') => `<div class="${cls}" style="${css(o)}">${inner}</div>`;
const t = (str, o) => el(Object.assign({ 'white-space': 'nowrap' }, o), str);
const serif = (str, o) => el(Object.assign({ 'white-space': 'nowrap' }, o), str, 'x serif');
const post = (ratio, inner) => `<div class="post ${ratio}"><div class="a">${inner}</div></div>`;
// Backgrounds are POD gradient textures; examples of posts are real exports, not rebuilt
const grad = (n = 1) => `<img class="photo" src="${IMG}gradient/${typeof n === 'number' ? `crop-${n}` : n}.webp" alt="">`;
const photo = (n = 1) => grad(typeof n === 'boolean' ? 1 : n);
const real = (file, cap, alt = 'Example post') => fig(DRAWN[file] ? `<div class="drawn">${DRAWN[file]()}</div>` : `<img class="style-img" src="${IMG}${file}.webp" alt="${alt}" loading="lazy">`, cap);
const styleImg = (st, lazy) => DRAWN[`styles/${st.file}`] ? `<div class="drawn">${DRAWN[`styles/${st.file}`]()}</div>` : `<img class="style-img" src="${IMG}styles/${st.file}.webp" alt="${st.name} example post"${lazy ? ' loading="lazy"' : ''}>`;
const realIn = (file) => `<img class="photo" src="${IMG}${file}.webp" alt="" style="object-position:50% 50%">`;
const FOOT = 'Onboard once, fund your account with bank transfer or<br>stablecoin, and track your positions with daily NAVs.';
const foot = (top = 1222, txt = FOOT) => `<div class="foot" style="top:${u(top)}">${txt}</div>`;
const btn = (label, o, light) => el(Object.assign({
  height: 54, padding: `0 ${u(22)}`, 'border-radius': u(Math.round(54 * 0.3)),
  background: light ? '#fff' : 'rgba(255,255,255,.14)', color: light ? '#1d1d1f' : '#fff', 'font-size': u(22),
}, o), label, 'btn');

// Sample chart series (seeded, so every page draws the same lines)
function walk(n, end, vol, seed) {
  let s = seed; const r = () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296;
  const v = [0];
  for (let i = 1; i < n; i++) v.push(v[i - 1] + (r() - 0.5) * vol);
  const d = end - v[n - 1];
  return v.map((x, i) => (i ? x + d * i / (n - 1) : 0));
}
const S12 = walk(48, 28.2, 3.2, 7);
const S3 = walk(48, 8.2, 1.3, 11);
const SB = [0,-.3,-.46,-.59,-.61,-.36,-.08,.07,.17,.17,.19,.36,.53,.61,.69,.84,1.01,1.16,1.3,1.44,1.59,1.74,1.89,2.04,2.16,2.19,2.18,2.16,2.13,2.26,2.64,3.02,3.23,3.36,3.46,3.55,3.63,3.72,3.81,3.9,3.99,4.09,4.19,4.3,4.41,4.54,4.67,4.8];
function line(vals, w, h, min, max) {
  return vals.map((v, i) => `${(i / (vals.length - 1) * w).toFixed(1)},${(h - (v - min) / (max - min) * h).toFixed(1)}`).join(' ');
}
const chart = (o, series) => `<svg class="chart" style="${css(o)}" viewBox="0 0 ${o.width} ${o.height}" preserveAspectRatio="none">${series.map(([vals, min, max, color, w, dash]) =>
  `<polyline points="${line(vals, o.width, o.height, min, max)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${dash ? `stroke-dasharray="${dash}"` : ''} vector-effect="non-scaling-stroke"/>`).join('')}</svg>`;

const UP = '#a9d46f', DOWN = '#e5705c', GREY = 'rgba(255,255,255,.62)';
const glass = () => el({ left: 104, top: 240, width: 872, height: 850 }, '', 'glass');
const dot = (c, x, y, d = 36) => el({ left: x - d / 2, top: y - d / 2, width: d, height: d, 'border-radius': '50%', background: c });

const holdingsCard = () => `${glass()}
  ${el({ left: 152, top: 281, width: 48, height: 48, 'border-radius': '50%', overflow: 'hidden' }, `<img src="${IMG}gradient/orbs.webp" alt="" style="width:100%;height:100%;object-fit:cover">`)}
  ${t('Mark O.', { left: 214, top: 287, 'font-size': 34 })}
  ${t('Holdings', { right: 152, top: 287, 'font-size': 34 })}
  ${serif('$823,432', { left: 152, top: 370, 'font-size': 118, 'line-height': 1 })}
  ${t('+1.1% (+$8,675) 24H', { left: 152, top: 500, 'font-size': 30, color: UP })}
  ${el({ left: 152, top: 572, width: 776, height: 1.5, background: 'rgba(255,255,255,.22)' })}
  ${t('Fund', { left: 152, top: 600, 'font-size': 18, color: GREY })}${t('Value', { left: 560, top: 600, 'font-size': 18, color: GREY })}${t('Return (since invested)', { right: 152, top: 600, 'font-size': 18, color: GREY })}
  ${[['Alpha Fund', '$411,716', '↑ 28.2%', '#8fd98a'], ['Tech Innovation', '$164,686', '↑ 2.1%', '#d18cdc'], ['Fixed Income Fund', '$247,030', '↑ 1.4%', '#e88c80']].map(([n, v, r, c], i) =>
    `${dot(c, 172, 678 + i * 62)}${t(n, { left: 210, top: 660 + i * 62, 'font-size': 30 })}${t(v, { left: 560, top: 660 + i * 62, 'font-size': 30 })}${t(r, { right: 152, top: 660 + i * 62, 'font-size': 30, color: UP })}`).join('')}
  ${btn('Breakdown →', { right: 152, top: 932, 'font-weight': 500 }, true)}`;

function fundCard(view) {
  const lab = { pct: '% Change', bench: 'vs Benchmark', usd: '$ Performance' }[view];
  const sub = { pct: '+8.2% 3M', bench: '+8.2% 3M', usd: '+$90,566 (+28.2%) since Dec 2025' }[view];
  const series = view === 'usd'
    ? [[S12.map((v, i) => (i ? Math.max(.4, v) : 0)), 0, 30, UP, 3.5]]
    : view === 'bench' ? [[SB, -1.5, 9.5, 'rgba(255,255,255,.5)', 3], [S3, -1.5, 9.5, UP, 3.5]] : [[S3, -1.5, 9.5, UP, 3.5]];
  return `${glass()}
    ${dot('#8fd98a', 174, 305, 40)}${t('Alpha Fund', { left: 210, top: 287, 'font-size': 34 })}
    ${btn(`${lab} ⌄`, { right: 152, top: 278, 'font-size': 24 })}
    ${serif(view === 'usd' ? '$411,716<span style="font-size:.6em">.00</span>' : '$411,716', { left: 152, top: 352, 'font-size': 118, 'line-height': 1 })}
    ${t(sub, { left: 152, top: 482, 'font-size': 30, color: UP })}
    ${view === 'bench' ? t('Benchmark +4.8% 3M', { left: 152, top: 524, 'font-size': 26, color: GREY }) : ''}
    ${view === 'usd' ? chart({ left: 152, top: 620, width: 776, height: 260 }, series) + el({ left: 152, top: 880, width: 776, 'border-top': `${u(1.5)} dashed rgba(255,255,255,.45)` }) + btn('Invested $321,150', { left: 152, top: 912, height: 52, 'font-size': 20, background: 'rgba(255,255,255,.12)' })
      : chart({ left: 152, top: 640, width: 776, height: 190 }, series) +
        ['1M', '3M', '12M', 'All'].map((p, i) => btn(p, { left: [152, 238, 324, 428][i], top: 883, height: 44, width: [72, 72, 88, 64][i], padding: 0, 'font-size': 19, 'border-radius': u(13), background: p === '3M' ? 'rgba(255,255,255,.32)' : 'rgba(255,255,255,.10)' })).join('') +
        el({ left: 152, top: 960, width: 776, height: 1.5, background: 'rgba(255,255,255,.22)' }) + t('AUM', { left: 152, top: 982, 'font-size': 24, color: GREY }) + t('$10.8M', { left: 152, top: 1018, 'font-size': 28 })}`;
}

const INK = '#1d1d1f';
const footInk = (top = 1222, txt = FOOT) => `<div class="foot" style="top:${u(top)};color:rgba(29,29,31,.8)">${txt}</div>`;
const hookFrame = (txt) => post('r45', `${grad(2)}${serif(txt, { left: 0, right: 0, top: 600, 'text-align': 'center', 'font-size': 64, 'line-height': 1.1, 'white-space': 'normal', color: INK })}${footInk()}`);
const uiFrame = (inner) => post('r45', `${grad('flecks-1')}<div class="dim"></div>${inner}${foot()}`);
const closeFrame = (txt) => post('r45', `${grad(3)}${serif(txt, { left: 60, right: 60, top: 640, 'text-align': 'center', 'font-size': 58, 'line-height': 1.1, 'white-space': 'normal', color: INK })}${footInk()}`);
const endCard = () => post('r45', `${grad(1)}
  ${el({ left: 340, top: 560, width: 400 }, `<img src="${SVG}logo-black.svg" alt="POD">`)}
  ${serif('Funds built for the future.', { left: 0, right: 0, top: 712, 'text-align': 'center', 'font-size': 50, color: INK })}
  ${el({ left: 442, top: 1039, width: 196, height: 52, 'border-radius': u(16), border: `${u(1.5)} solid rgba(29,29,31,.55)`, display: 'grid', 'place-items': 'center', 'font-size': u(22), color: INK }, 'podlabs.xyz')}${footInk()}`);

// Carousel slides: Paper ground, green band, serif statement, product card, numbered label
const slide = (black, grey, ui, label) => post('r45', `<div class="paper"></div><div class="band" style="height:${u(26)}"></div>
  ${serif(`${black}<br><span style="color:#8a8b86">${grey}</span>`, { left: 50, top: 100, width: 760, 'font-size': 64, 'line-height': 1.12, 'white-space': 'normal', color: '#1d1d1f' })}
  ${ui}
  ${el({ left: 50, top: 1230, height: 58, padding: `0 ${u(26)}`, 'border-radius': u(17), border: `${u(2)} solid #1d1d1f`, display: 'flex', 'align-items': 'center', 'font-size': u(24), color: '#1d1d1f', 'white-space': 'nowrap' }, label)}`);
const miniHoldings = el({ left: 240, top: 520, width: 600, height: 560 }, `
  <div style="position:absolute;left:${u(36)};top:${u(36)};font-size:${u(26)}">Holdings</div>
  <div class="serif" style="position:absolute;left:${u(36)};top:${u(80)};font-size:${u(76)};font-family:var(--serif)">$823,432</div>
  <div style="position:absolute;left:${u(36)};top:${u(176)};font-size:${u(22)};color:#7d9d1e">+1.1% (+$8,675) 24H</div>
  ${['Alpha Fund|$411,716|28.2%', 'Tech Innovation|$164,686|2.1%', 'Fixed Income Fund|$247,030|1.4%'].map((r, i) => { const [n, v, p] = r.split('|');
    return `<div style="position:absolute;left:${u(36)};right:${u(36)};top:${u(260 + i * 76)};display:flex;justify-content:space-between;font-size:${u(22)};border-top:${u(1.5)} solid #ecedea;padding-top:${u(20)}"><span>${n}</span><span>${v}</span><span style="color:#7d9d1e">↑ ${p}</span></div>`; }).join('')}`, 'ui');
const coverSlide = () => post('r45', `${photo()}
  ${serif('<span style="text-decoration:underline;text-decoration-color:#a9d46f;text-decoration-thickness:.09em;text-underline-offset:.06em">Every fund</span> you hold,<br>in one view.', { left: 70, top: 330, width: 960, 'font-size': 100, 'line-height': 1.05, 'white-space': 'normal' })}
  ${t('How POD gives investors a daily view of every holding.', { left: 70, top: 1010, 'font-size': 30, color: 'rgba(255,255,255,.88)' })}
  ${el({ left: 70, top: 1210, width: 70 }, `<img src="${SVG}symbol-paper.svg" alt="">`)}`);
const carouselEnd = () => post('r45', `${grad(4)}
  ${el({ left: 320, top: 560, width: 440 }, `<img src="${SVG}logo-black.svg" alt="POD">`)}
  ${el({ left: 442, top: 740, width: 196, height: 52, 'border-radius': u(16), border: `${u(1.5)} solid #1d1d1f`, display: 'grid', 'place-items': 'center', 'font-size': u(22), color: '#1d1d1f' }, 'podlabs.xyz')}
  ${el({ left: 0, right: 0, top: 1215, 'text-align': 'center', 'font-size': u(24), 'line-height': 1.35, color: '#1d1d1f' }, FOOT)}`);

const split = (title, body, tag, later) => `<div class="split"><h2>${title}${tag ? `<small class="${later ? 'later' : ''}">${tag}</small>` : ''}</h2><div class="body">${body}</div></div>`;
const para = (...ps) => ps.map((x) => `<p>${nb(x)}</p>`).join('');
const plat = (tag, name, why, rows, href, later) => `<div class="plat"><small class="${later ? 'later' : ''}">${tag}</small><h3>${name}</h3><p>${nb(why)}</p>${specs(rows)}<a class="more" href="#${href}">${name} guidelines →</a></div>`;

/* ---------- Numerical and Charts examples: drawn in the current type (STK Bureau Serif, Inter) ---------- */
const DARK = '#191c1a';
const circle = (src, x, y, d, pos = '50% 50%') => el({ left: x, top: y, width: d, height: d, 'border-radius': '50%', overflow: 'hidden' }, `<img src="${src}" alt="" style="width:100%;height:100%;object-fit:cover;object-position:${pos}">`);
const symbol = () => el({ left: 948, top: 1318, width: 82 }, `<img src="${SVG}symbol-paper.svg" alt="">`);
const FOOT_MGR = 'Launching on POD costs a fraction of a traditional fund setup. There are no fixed platform fees and no monthly minimums.';
const footL = (txt = FOOT_MGR) => el({ left: 50, top: 1300, width: 640, 'font-size': 30, 'line-height': 1.35, color: 'rgba(255,255,255,.82)', 'white-space': 'normal' }, txt);
const numberPost = () => post('r34', `<div class="x" style="inset:0;background:${DARK}"></div>
  ${circle(`${IMG}gradient/crop-4.webp`, 600, 190, 560, '30% 40%')}
  ${circle(`${IMG}gradient/crop-2.webp`, -150, 790, 500, '60% 60%')}
  ${serif('Assets on the platform,<br>across POD funds', { left: 50, top: 58, 'font-size': 84, 'line-height': 1.06, color: 'rgba(255,255,255,.62)' })}
  ${serif('$250m+', { left: 40, top: 600, 'font-size': 300, 'line-height': 1, 'letter-spacing': '-.02em', color: '#fff', 'z-index': 2 })}
  ${t('Illustrative · as at Dec 2026', { left: 52, top: 252, 'font-size': 26, color: 'rgba(255,255,255,.5)' })}
  ${footL()}${symbol()}`);
const CHART_POD = [[0,1], [.24,.92], [.46,.62], [.79,.42], [1,0]];
const CHART_BM = [[0,1.08], [.27,.68], [.49,.5], [.72,.78], [1,.68]];
const pts = (arr, w, h) => arr.map(([x, y]) => `${(x * w).toFixed(1)},${(y * h).toFixed(1)}`).join(' ');
const chartPost = () => post('r34', `<div class="x" style="inset:0;background:${DARK}"></div>
  ${serif('POD vs S&amp;P 500', { left: 50, top: 58, 'font-size': 84, 'line-height': 1.06, color: 'rgba(255,255,255,.62)' })}
  ${t('12 months to Dec 2026 · Illustrative', { left: 52, top: 168, 'font-size': 26, color: 'rgba(255,255,255,.5)' })}
  <svg class="chart" style="${css({ left: 50, top: 330, width: 900, height: 360 })}" viewBox="0 0 900 360" preserveAspectRatio="none">
    <polyline points="${pts(CHART_BM, 900, 330)}" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
    <polyline points="${pts(CHART_POD, 900, 330)}" fill="none" stroke="${UP}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
  </svg>
  ${el({ left: 950, top: 330, width: 18, height: 18, 'border-radius': '50%', background: UP, transform: 'translate(-50%,-50%)', 'box-shadow': `0 0 0 ${u(10)} rgba(169,212,111,.22)` })}
  ${btn('POD', { left: 862, top: 250, height: 52, 'font-size': 26, 'font-weight': 500, background: UP, color: '#1d1d1f' })}
  ${btn('S&amp;P 500', { left: 808, top: 580, height: 52, 'font-size': 26, background: 'rgba(255,255,255,.16)' })}
  ${t('POD · 12-month return', { left: 52, top: 830, 'font-size': 30, color: 'rgba(255,255,255,.62)' })}
  ${serif('31.6%', { left: 40, top: 880, 'font-size': 300, 'line-height': 1, 'letter-spacing': '-.02em', color: '#fff' })}
  ${footL()}${symbol()}`);
const DRAWN = { 'styles/numerical': numberPost, 'styles/charts': chartPost };

/* ---------- Visual styles: one page each ---------- */
export const STYLES = [
  { id: 'style-ui', file: 'product-ui', name: 'Product UI', short: 'Videos that walk through the product in a glass card.',
    lead: 'Videos that show the product working. A walk through the real flow, redesigned for a phone screen, over a photo of the person using it.',
    use: [['When', 'Product benefit posts. The main style from launch until late January, alternating with Typographic.'],
          ['Why', 'The product is the proof. Seeing a few features connect, from finding a fund to subscribing, shows how the whole flow works.'],
          ['Format', 'Video. Longer than other posts, and it can cover a few connected features so the full flow is appreciated.'],
          ['Pillar', 'Product benefits'], ['Audience', 'Investors (holdings, NAV, subscribing) or trading teams (Manager OS). One per video.'],
          ['Platforms', 'LinkedIn first, then extended to 9:16 for Reels.']],
    rules: [['Sparse', 'Show only the details that matter to the step. Everything else on the real screen comes out.'],
            ['Redesigned, not screenshotted', 'Rebuild each screen for social: bigger type and fewer elements, so it fills the card and reads on a phone. Screenshots don’t use the space well enough.'],
            ['Light outline', 'The glass card has a thin, light outline. Keep the border the same width in every frame and every post, even when the card changes size.'],
            ['Show the flow', 'Move through features in the order people use them, so each screen leads to the next.']],
    dd: [['A fund card with the NAV, one chart and Subscribe', 'Only what the step needs, at a size that reads on a phone.'], ['A screenshot of the app', 'Small, crowded and full of detail nobody needs.']],
    see: [['Video structure', 'video'], ['Motion', 'motion'], ['UI in posts: Cards', 'ui'], ['Buttons and controls', 'ui-controls']] },

  { id: 'style-type', file: 'typographic', name: 'Typographic', short: 'One line in the serif, on a gradient or paper.',
    lead: 'One line, set big. A rest from the screens and the numbers.',
    use: [['When', 'A point of view, a feature in a phrase (“Daily NAVs as standard”), or a recurring segment of quotes and insights from talks, podcasts and conferences.'],
          ['Why', 'It breaks up the feed, it’s quick to make, and it puts POD in the conversation about on-chain finance.'],
          ['Pillar', 'Product benefits or Insights'], ['Audience', 'Either'], ['Platforms', 'LinkedIn, X and Telegram. The easiest style to adapt.']],
    rules: [['Short', 'Statements are eight words or fewer. Quotes can run longer, to about 20 words. Anything more belongs in a carousel or the caption.'],
            ['Quotes are attributed', 'For a quote, add the name and role in Inter under the line. Only quote people who agreed to it.']],
    dd: [['Daily NAVs as standard', 'A benefit in four words.'], ['POD offers a range of innovative fund solutions', 'Says nothing and runs long.']],
    see: [['Font sizes', 'type-sizes'], ['Hooks and closing lines', 'copy']] },

  { id: 'style-number', file: 'numerical', name: 'Numerical', short: 'One big figure, with POD gradient circles.',
    lead: 'When the number is the story, go big. One figure, read in a second.',
    use: [['When', 'Platform figures once there are enough people on POD: assets on the platform, funds launched, investors onboarded. Mostly from mid-2027.'],
          ['Why', 'A single large figure is the fastest proof there is, and it stands out in a feed of text.'],
          ['Pillar', 'Promotional'], ['Audience', 'Either, depending on the figure'], ['Platforms', 'LinkedIn, and Telegram first when the figure isn’t public yet.']],
    rules: [['Real and dated', 'Public figures are real, checked and dated. Before launch, use them only in tests and mark them as illustrative.'],
            ['One figure', 'One number per post, rounded (“$250m+”, not “$251,842,300”).'],
            ['Circles are funds', 'The gradient circles stand for funds. Use one or two, and let them crop off the edge or overlap the figure.']],
    dd: [['$250m+', 'Rounded, with the label above saying what it counts.'], ['Three figures in one post', 'None of them lands. Make it a carousel.']],
    see: [['Numbers', 'type-numbers'], ['Rules', 'copy-rules']] },

  { id: 'style-chart', file: 'charts', name: 'Charts / Data', short: 'A sober chart with a clear comparison.',
    lead: 'Functional and sober. The chart makes the point and nothing decorates it.',
    use: [['When', 'To prove a product benefit with data, or to join a news story with a POD-related figure.'],
          ['Why', 'Data shown plainly feels trustworthy. A comparison gives the number a meaning.'],
          ['Pillar', 'Insights or Promotional'], ['Audience', 'Mainly investors'], ['Platforms', 'LinkedIn; X when it’s tied to a news story.']],
    rules: [['Two lines at most', 'POD in Sprout green, the comparison in grey. Name each line with a tag at its end, not a legend.'],
            ['Say the period and source', 'Every chart states what it measures and over when. Performance figures carry the past-performance disclaimer.'],
            ['No decoration', 'No gridlines, shadows or 3D. Add an axis only when the chart can’t be read without it.']],
    dd: [['POD vs S&P 500, with the period stated', 'One comparison, clearly labelled.'], ['Five coloured lines and a legend', 'Nobody reads it on a phone.']],
    see: [['UI in posts: Data', 'ui-data'], ['Numbers', 'type-numbers']] },

  { id: 'style-image', file: 'image-based', name: 'Image-based', short: 'A photo with a short serif headline.',
    lead: 'Photography to break up the graphics, and to signpost events.',
    use: [['When', 'Carousel covers, conferences and events, and posts about people and culture.'],
          ['Why', 'A feed of only graphics gets flat. Photos add people and movement.'],
          ['Pillar', 'Any, most often Promotional and Community'], ['Audience', 'Either'], ['Platforms', 'All, and the best fit for Instagram.']],
    rules: [['Real, not staged', 'Candid, moving, slightly blurred is fine. No handshakes, no stock-photo smiles.'],
            ['One phrase underlined', 'Underline the key phrase in the headline with the grainy Sprout line. Only one.'],
            ['Keep it readable', 'Put the headline where the photo is calm, and darken it if the text loses contrast.']],
    dd: [['3 steps to get your capital working, faster.', 'A promise, with the number underlined.'], ['A UI card on top', 'That’s Product UI. Pick one style.']],
    see: [['Carousel structure', 'carousel'], ['Formats', 'formats']] },

  { id: 'style-carousel', file: 'carousel', name: 'Carousel', short: 'One statement and one product card per slide.',
    lead: 'A story told in steps. Paper ground, one statement and one product card on every slide.',
    use: [['When', 'Explaining a process or a set of features (“3 steps to…”), a fund spotlight series, or a monthly round-up of top performers.'],
          ['Why', 'Carousels hold attention for longer, and each swipe gets one idea across.'],
          ['Pillar', 'Product benefits, later Promotional'], ['Audience', 'Either, one per carousel'], ['Platforms', 'LinkedIn as a PDF; Instagram as a carousel post.']],
    rules: [['Same layout every slide', 'Only the statement, the card and the label change from slide to slide.'],
            ['Verb first', 'Each statement starts with a verb in Ink. The rest is in grey.'],
            ['Cover and end', 'The cover is Image-based. The last slide is the gradient end slide with the logo.']],
    dd: [['Follow live performance and every holding', 'A verb, then what the person gets.'], ['Live NAV feature overview', 'A feature name isn’t a benefit.']],
    see: [['Carousel structure', 'carousel'], ['Slide copy', 'carousel-copy']] },

  { id: 'style-collage', file: 'blog-collage', name: 'Blog: editorial collage', short: 'Bespoke artwork for each article.',
    lead: 'Considered artwork made for one article. The image tells the topic before anyone reads the title.',
    use: [['When', 'Sharing blog posts and longer pieces on LinkedIn and X.'],
          ['Why', 'Bespoke art makes an article feel worth reading and stands apart from the product posts.'],
          ['Pillar', 'Insights'], ['Audience', 'Either'], ['Platforms', 'LinkedIn and X, matching the image on the blog.']],
    rules: [['One central idea', 'Build around a single object that stands for the topic, like a vault for safekeeping.'],
            ['Halftone and green', 'Cut-outs in black-and-white halftone or tinted green, with flat Sprout shapes and hand-drawn pen lines.'],
            ['No headline in the art', 'The article title goes in the post copy and link preview, not on the image.']],
    dd: [['A vault, a phone and the people around them', 'One idea, a few supporting pieces.'], ['A collage of every topic in the article', 'Busy, and it reads as nothing.']],
    see: [['Captions', 'captions']] },

  { id: 'style-dither', file: 'blog-dither', name: 'Blog: dither', short: 'Quick to apply to any image.',
    lead: 'A fast, technical treatment that works on any image. Built in HTML, so it can move on the site.',
    use: [['When', 'Quick-turnaround articles, interviews and portraits for quotes.'],
          ['Why', 'It’s quick to apply, so posts can go out the same day, and it still looks unmistakably POD.'],
          ['Pillar', 'Insights or Community'], ['Audience', 'Either'], ['Platforms', 'LinkedIn and X, matching the image on the blog.']],
    rules: [['Two greens only', 'Forest pixels on a Sprout ground. No other colours.'],
            ['One subject, close crop', 'The dither loses detail, so the subject has to fill the frame.'],
            ['Animate where it lives', 'On the site the dither can move. On social, use it still or as a short loop.']],
    dd: [['A portrait filling the frame', 'Reads clearly even as pixels.'], ['A wide group shot', 'Faces turn into noise.']],
    see: [['Captions', 'captions']] },
];
const stylePage = (st) => `
    ${hero('Visual styles', st.name, st.lead)}
    <section class="block">
      <div class="style-top">
        ${styleImg(st)}
        ${specs(st.use)}
      </div>
    </section>
    <section class="block tight">
      ${sec('Rules')}
      ${st.rules.length % 2 === 0 ? principles(st.rules).replace('class="row"', 'class="row two"') : principles(st.rules)}
      <div class="row two">${dd(true, st.dd[0][0], st.dd[0][1])}${dd(false, st.dd[1][0], st.dd[1][1])}</div>
    </section>
      <p class="src">See also: ${st.see.map(([l, r]) => `<a href="#${r}">${l}</a>`).join(' · ')}</p>
    </section>`;

const allStyles = () => `
    ${hero('Visual styles', 'All styles', 'Eight ways a POD post can look. Every post uses one of them.')}
    <section class="block tight">
      <div class="row four styles">
        ${STYLES.map((st) => `<a class="style-link" href="#${st.id}">${fig(styleImg(st, true), `<b>${st.name}</b><br>${st.short}`)}</a>`).join('')}
      </div>
      ${text('One style per post', 'Pick the style from what the post needs to prove. Show the app for features, a number for results and type for a point of view. Through launch, alternate Product UI with Typographic. Open a style for its rules.')}
    </section>`;

/* ---------- Pages ---------- */
export const PAGES = {
  'overview': { section: 'Overview', sub: 'Who we are', html: () => `
    ${hero('Social', 'Who we are', 'POD gives emerging trading teams a regulated fund, with administration, custody and banking in one system. Social is how investors and trading teams find out.')}
    <section class="block tight">
      ${split('What POD is', para(
        'POD is a full-service platform that lets emerging managers launch, run and scale a tokenised, regulated fund in weeks rather than months.',
        'Each fund is a ring-fenced sub-fund inside a POD SPC in the BVI or Cayman, with daily NAVs, a tokenised share register, and apps for both managers and investors. POD is a licensed fund manager (BVI) with a fund administrator regulated by the Central Bank of Ireland.'))}
      ${split('What we need to say', para(
        'POD launches in <b>January 2027</b>. For the first three to six months, social is about <b>product benefits</b>: what POD does, shown in the app, one benefit at a time.',
        'Once there are enough people on the platform, we add <b>figures and data</b>: funds launched, assets on the platform and performance. They have to be real, accurate and dated.'))}
      <div class="tl">
        ${[['Pre-launch', 1.8, 3, '', 's'], ['Product benefits', 3, 9, 'Main pillar: one feature, one benefit', 's'], ['Figures and data', 7, 15, 'Once there are enough people on POD', 'g'], ['Community', 9, 15, 'Testimonials, wins and quotes', 'g'], ['Insights', 1.8, 15, 'Blog posts and POD’s view, throughout', '']].map(([l, a, b, x, c]) => `<div class="r"><span>${l}</span><div class="track"><div class="bar ${c}" style="left:${a / 15 * 100}%;width:${(b - a) / 15 * 100}%">${x}</div></div></div>`).join('')}
        <div class="axis"><span>Oct 2026</span><span>Jan 2027</span><span>Apr</span><span>Jul</span><span>Oct</span><span>Jan 2028</span></div>
      </div>
      ${split('Where we say it', para(
        '<b>LinkedIn</b> is home. Every post is designed for it first. <b>X</b> is kept active with adapted posts, so it’s ready if we decide to build there. <b>Telegram</b> is a closed group for investors and trading teams, where we can share more than in public. <b>Instagram and Facebook</b> reuse the same assets.',
        '<a href="#channels" style="color:var(--text-primary);text-decoration:underline;text-underline-offset:3px">Why each platform, and how often →</a>'))}
      ${split('Who we say it to', para(
        '<b>Investors:</b> high-net-worth individuals putting $100k–$999k into funds run by trading teams on POD.',
        '<b>Trading teams:</b> small teams who launch and run their fund on POD and trade with that capital.',
        '<a href="#audiences" style="color:var(--text-primary);text-decoration:underline;text-underline-offset:3px">More on each audience →</a>'))}
    </section>
    <section class="block tight">
      ${sec('In this guide')}
      ${specs([['Overview', 'Who we are, target audience, platforms, principles, pillars and styles'], ['Platforms', 'LinkedIn, X, Instagram and Facebook, Telegram'], ['Canvas', 'Formats and safe zones for every placement'], ['Typography', 'Font sizes on a 1080px artboard, and numbers'],
               ['UI in posts', 'Glass cards, buttons and data'], ['Carousels', 'Cover, steps and end slide'], ['Video', 'Structure and motion'], ['End frames', 'How every post and video closes'], ['Copy', 'Hooks, closing lines, captions and disclaimers']])}
    </section>` },

  'audiences': { section: 'Overview', sub: 'Target audience', html: () => `
    ${hero('Overview', 'Target audience', 'Two groups use POD: the people who put money in and the teams who trade it. Know which one a post is for before it’s designed.')}
    <section class="block tight">
      ${split('Allocators', para('Allocators put capital into funds. There are two kinds: <b>high-net-worth investors</b>, who we talk to now, and <b>institutions</b>, who come later. On social and in the post plan, “Investors” means the HNWIs.'))}
      ${split('Investors', specs([
        ['Who', 'High-net-worth individuals investing $100k–$999k. Their capital goes to trading teams, who run it in funds on POD.'],
        ['What they want', 'To know where their money is, how it’s doing and that it’s safe.'],
        ['What we show', 'Holdings in one view, daily NAVs, onboarding once, funding by bank transfer or stablecoin, and the regulated structure behind every fund.'],
        ['Where', 'LinkedIn first, then Telegram once they’re on the platform.'],
        ['Tone', 'Calm and clear, written from their side of the screen: their money, their returns, their view.']]), 'HNWI allocators · primary now')}
      ${split('Trading teams', specs([
        ['Who', 'Teams of 1 to 10 people with a proven strategy and no fund yet, or a small fund that costs too much to run. Typically launching with $3m–$10m.'],
        ['What they want', 'A regulated fund without months of set-up and high fixed costs, and the tools to run it.'],
        ['What we show', 'Launch in weeks, fixed costs limited to legal filing and audit, Manager OS, and administration, custody and banking in one system.'],
        ['Where', 'LinkedIn and Telegram.'],
        ['Tone', 'Practical and direct, peer to peer. Talk about launch, cost and operations. Keep investor figures out.']]), 'Primary now')}
      ${split('Institutions', specs([
        ['Who', 'Institutional allocators investing in emerging managers.'],
        ['When', 'Later. They’re less swayed by social, so don’t design for them yet.']]), 'Allocators · later', true)}
    </section>` },

  'channels': { section: 'Overview', sub: 'Platforms', html: () => `
    ${hero('Overview', 'Platforms', 'Why we’re on each platform and how often we post. LinkedIn comes first; everything else is adapted from it.')}
    <section class="block tight">
      <div class="row two">
        ${plat('Home channel', 'LinkedIn', 'Where both audiences already are, and where people expect to hear about funds and finance. Every post is designed here first.',
          [['Audience', 'Investors and trading teams'], ['How often', '1–2 posts a week'], ['When', 'Tuesday to Thursday, late morning to mid-afternoon'], ['Content', 'Every pillar: product benefits, insights, launches and, later, figures']], 'linkedin')}
        ${plat('Closed group', 'Telegram', 'A private room for investors and trading teams on POD. Because it isn’t public, we can share more: real figures, updates and early news.',
          [['Audience', 'Investors and trading teams on the platform'], ['How often', 'When there’s news to share'], ['When', 'As it happens, alongside public posts'], ['Content', 'Milestones, fund launches, dealing dates, product releases']], 'telegram')}
        ${plat('Not a focus yet', 'X', 'Kept active so the account is ready if we decide to build there. No X-only posts for now.',
          [['Audience', 'Investors and trading teams'], ['How often', 'Same posts as LinkedIn, adapted'], ['When', 'The same day as LinkedIn'], ['Content', 'The hook and one line, with the 4:5 artwork']], 'x', true)}
        ${plat('Supporting', 'Instagram and Facebook', 'Reaches investors in their personal time. Uses the same assets as LinkedIn, so there’s little extra work.',
          [['Audience', 'Mainly investors'], ['How often', 'Selected posts only, less often than LinkedIn'], ['When', 'After the LinkedIn post'], ['Content', 'Product videos as Reels, carousels and image posts']], 'meta', true)}
      </div>
      ${principles([['LinkedIn first', 'Design and write for LinkedIn, then adapt. Never the other way round.'],
                    ['Quality over volume', 'One or two strong posts a week beat a busy calendar. Don’t post to fill a slot.'],
                    ['Same rules everywhere', 'The disclaimer and the no-recommendation rule apply on every platform, Telegram included.']])}
    </section>` },

  'principles': { section: 'Overview', sub: 'Principles', html: () => `
    ${hero('Social', 'Principles', 'How POD shows up on social. The brand guidelines cover the logo, colour and type; this guide covers how they’re used in posts, carousels and video.')}
    <section class="block">
      <div class="row">
        ${real('styles/product-ui', 'Product UI: the real flow, redesigned for social')}
        ${real('styles/carousel', 'Carousel: one step per slide')}
        ${real('styles/typographic', 'Typographic: one line on the gradient')}
      </div>
      ${principles([['Clean and uncomplicated', 'One message per post. Use the space and the type to say it, not extra graphics.'],
                    ['Show the product', 'Lead with real screens from the investor app. The product is the proof.'],
                    ['Investor first', 'Write from the investor’s side of the screen: their money, their returns, their view.']])}
    </section>` },

  'pillars': { section: 'Overview', sub: 'Pillars and styles', html: () => `
    ${hero('Social', 'Pillars and styles', 'Every post has one pillar (what it’s about) and one visual style (how it looks).')}
    <section class="block tight">
      ${sec('Content pillars')}
      ${specs([['Product benefits', 'The main pillar for the first months after launch. One feature, one benefit, shown in the app.'],
               ['Insights', 'Mostly blog posts: how funds work, the market, POD’s view.'],
               ['Promotional', 'Launch dates, milestones and, once there are enough users, platform figures.'],
               ['Community', 'Testimonials, wins and quotes. From mid-2027, once there are real stories to tell.']])}
    </section>
    <section class="block tight">
      ${sec('Visual styles')}
      <div class="row four styles">
        ${STYLES.map((st) => `<a class="style-link" href="#${st.id}">${fig(styleImg(st, true), `<b>${st.name}</b><br>${st.short}`)}</a>`).join('')}
      </div>
      ${text('One style per post', 'Pick the style from what the post needs to prove. Show the app for features, a number for results and type for a point of view. Through launch, alternate Product UI with Typographic. Each style has its own page with the rules.')}
    </section>` },

  'photography': { section: 'Imagery', sub: 'Stock imagery', html: () => `
    ${hero('Imagery', 'Stock imagery', 'Real people in the middle of their work. Warm, natural and a little observed, never posed for the camera.')}
    <section class="block tight">
      <div class="row photos">
        ${['01', '02', '03'].map((n) => `<img class="photo-ex" src="assets/img/photography/human-${n}.jpg" alt="Example photo of people at work" loading="lazy">`).join('')}
      </div>
      <p class="cap">${nb('Examples from the human photography in the brand guidelines. Any stock image needs a licence before it goes into a post.')}</p>
    </section>
    <section class="block tight">
      ${sec('What to look for')}
      <div class="row">
        <div class="principle"><h3>Mid-conversation</h3><p>${nb('People talking, listening or working, looking off camera. It should feel like we walked into the meeting, not that they stopped for a photo.')}</p></div>
        <div class="principle"><h3>Smart, not corporate</h3><p>${nb('Open collars, knitwear, shirts and blazers. The people our audiences are: managers, investors and their teams.')}</p></div>
        <div class="principle"><h3>Warm, natural light</h3><p>${nb('Window light, warm wood and soft grey walls. Muted colour that sits well next to POD green.')}</p></div>
        <div class="principle"><h3>Soft foreground</h3><p>${nb('A shoulder or head out of focus at the edge of the frame, with a shallow depth of field. It puts the viewer in the room.')}</p></div>
        <div class="principle"><h3>Devices in hand</h3><p>${nb('A tablet, laptop or phone, held naturally. It gives a reason for the product to appear over the photo.')}</p></div>
        <div class="principle"><h3>Room for the card</h3><p>${nb('A calm area over the body or to one side, so a glass card can sit there without covering the face.')}</p></div>
      </div>
    </section>
    <section class="block tight">
      ${sec('Do and don’t')}
      <div class="row two">
        ${dd(true, 'A manager mid-sentence, tablet in hand', 'Candid, warm and specific to the work.')}
        ${dd(false, 'Handshakes, thumbs up and smiles to camera', 'Staged poses read as stock straight away.')}
        ${dd(true, 'Plain, real interiors', 'Offices, studios and meeting rooms with texture and daylight.')}
        ${dd(false, 'Crypto and finance clichés', 'Coins, bulls and bears, neon charts, trading floors and city skylines.')}
      </div>
    </section>
    <section class="block tight">
      ${sec('Choosing and using')}
      ${specs([['Crop', 'Portrait. Head and shoulders to waist, cropped to 4:5 with the face in the top half'],
               ['Colour', 'Natural, slightly warm. No filters or heavy grading; darken only where text or a card sits over it'],
               ['Variety', 'Mix ages, genders and backgrounds across each month of posts. Don’t reuse a face within a few weeks'],
               ['Licensing', 'Licensed stock or free libraries with a commercial licence. Watermarked previews are for drafts only'],
               ['Used in', 'Product UI videos, Image-based posts and carousel covers']])}
      <p class="src">See also: <a href="#style-ui">Product UI</a> · <a href="#style-image">Image-based</a></p>
    </section>` },

  'photography-abstract': { section: 'Imagery', sub: 'Abstract imagery', html: () => `
    ${hero('Imagery', 'Abstract imagery', 'Movement, blur and green light. Images that suggest speed and momentum without showing anything literal.')}
    <section class="block tight">
      <div class="row photos">
        ${['01', '02', '03', '04', '05', '06'].map((n) => `<img class="photo-ex" src="${IMG}photo/abstract-${n}.webp" alt="Example abstract photo" loading="lazy">`).join('')}
      </div>
      <p class="cap">Examples. Check the licence of every image before it goes into a post.</p>
    </section>
    <section class="block tight">
      ${sec('What to look for')}
      <div class="row">
        <div class="principle"><h3>Motion blur</h3><p>${nb('People moving through a still frame. It says speed and momentum without a word.')}</p></div>
        <div class="principle"><h3>No faces</h3><p>${nb('Faces blurred, turned away or in silhouette. The image is about a feeling, not a person.')}</p></div>
        <div class="principle"><h3>Olive and green</h3><p>${nb('Olive, moss and acid green that sit with POD’s greens, with warm, film-like colour around them.')}</p></div>
        <div class="principle"><h3>Grain and texture</h3><p>${nb('Film grain, ribbed walls, textured ceilings and soft light. Nothing glossy or digital.')}</p></div>
        <div class="principle"><h3>Simple spaces</h3><p>${nb('Crossings, platforms, corridors and empty rooms. One or two subjects and plenty of space.')}</p></div>
        <div class="principle"><h3>Room for type</h3><p>${nb('A calm, even area where a serif headline can sit and still be read.')}</p></div>
      </div>
    </section>
    <section class="block tight">
      ${sec('Do and don’t')}
      <div class="row two">
        ${dd(true, 'A figure blurred across a crossing', 'Movement that reads at a glance.')}
        ${dd(false, 'Sharp, literal photos', 'Those belong to Stock imagery. Abstract images suggest; they don’t describe.')}
        ${dd(true, 'Olive tints and film grain', 'Warm and analogue, close to the brand greens.')}
        ${dd(false, 'Neon, glitch and 3D renders', 'Data streaks, glowing networks and cold blue tech read as crypto cliché.')}
      </div>
    </section>
    <section class="block tight">
      ${sec('Choosing and using')}
      ${specs([['Used in', 'Image-based posts, carousel covers, blog headers and hooks in video'],
               ['Crop', '4:5 portrait, with the subject off-centre and space for the headline'],
               ['Colour', 'Keep the grain. Tint towards olive or Sprout when an image is close but not quite green'],
               ['Type on top', 'STK Bureau Serif, white on dark areas and Ink on light ones. Darken behind it only if it won’t read'],
               ['Licensing', 'Check the licence of every image, including free libraries, before it’s used']])}
      <p class="src">See also: <a href="#style-image">Image-based</a> · <a href="#photography">Stock imagery</a></p>
    </section>` },

  'gradient': { section: 'Gradient', sub: 'Textured gradient', html: () => `
    ${hero('Gradient', 'Textured gradient', 'A soft, grainy field of POD greens. It closes every post and video, and sometimes sits behind a text post.')}
    <section class="block tight">
      <div class="row">
        ${['orbs', 'flecks-1', 'flecks-2'].map((n) => `<img class="grad-ex wide" src="${IMG}gradient/${n}.webp" alt="POD gradient texture" loading="lazy">`).join('')}
      </div>
      <p class="cap">Source textures. Every gradient in a post is a close crop of one of these.</p>
    </section>
    <section class="block tight">
      ${split('What it is', para('Blurred shapes of Sprout, lime, mint and a deep forest green, with fine film grain over the top. It isn’t a flat CSS or two-stop gradient: the shapes and the grain are what make it POD’s.'))}
      ${split('Where it’s used', specs([
        ['End frames', 'Always. The logo, tagline and link sit on a crop of the gradient.'],
        ['Text posts', 'Sometimes. Typographic statements and quotes can sit on a light crop.'],
        ['Accents', 'The thin band at the top of carousel slides, and the circles that stand for funds in Numerical posts.']]))}
    </section>
    <section class="block tight">
      ${sec('Close crops')}
      <div class="row four">
        ${[1, 2, 3, 4].map((n) => `<img class="grad-ex" src="${IMG}gradient/crop-${n}.webp" alt="Close crop of the gradient" loading="lazy">`).join('')}
      </div>
      ${principles([
        ['Crop in, don’t scale down', 'Take a close 4:5 crop from a source texture rather than fitting the whole thing. Up close it reads as colour and light, not as a pattern.'],
        ['Keep the grain sharp', 'Crop at the texture’s full resolution or larger. Never scale a crop down so far that the grain disappears.'],
        ['Pick the area for the job', 'Light, even areas behind text. Darker pools of green for depth on end frames, away from the logo and words.'],
        ['Vary across a series', 'Use a different crop on each post so a run of posts doesn’t repeat. Rotating or flipping a crop is fine.'],
        ['Ink on top', 'Text and the logo on the gradient are Ink. Check small text sits on a light area.'],
        ['Nothing else in it', 'No added colours, shapes or effects. The gradient is the background, not a graphic.']])}
    </section>
    <section class="block">
      <div class="row two">
        ${dd(true, 'A close, light crop behind a quote', 'Soft colour, sharp grain and room for the words.')}
        ${dd(false, 'A smooth two-colour CSS gradient', 'It loses the grain and the shapes, and stops looking like POD.')}
      </div>
      <p class="src">See also: <a href="#style-type">Typographic</a></p>
    </section>` },

  'linkedin': { section: 'Platforms', sub: 'LinkedIn', html: () => `
    ${hero('Platforms', 'LinkedIn', 'Our home channel and the one every post is designed for first. Both audiences are here.')}
    <section class="block">
      <div class="row">
        ${real('styles/product-ui', 'Video post')}
        ${real('styles/carousel', 'Carousel page, uploaded as a PDF')}
        ${real('styles/image-based', 'Carousel cover: the first page sets the shape')}
      </div>
      ${specs([['Role', 'Main channel. Investors and trading teams.'], ['How often', '1–2 posts a week'], ['When', 'Tuesday to Thursday, late morning to mid-afternoon in the audience’s time zone'],
               ['Image and video', '1080 × 1350 (4:5)'], ['Carousel', 'A PDF document post, every page 1080 × 1350. LinkedIn uses the first page’s shape for the whole document.'],
               ['Caption', 'Up to 3,000 characters. About 140 show on mobile and 210 on desktop before “see more”, so the hook goes in the first line.'],
               ['Caption length', 'Video 1,000–1,500 characters · Carousel 500–1,000 · Single image under 500']])}
      ${principles([['Design here first', 'Every post starts as a LinkedIn post. Other platforms get an adapted version, not the other way round.'],
                    ['Hook above the fold', 'The first line has to work on its own on a phone. Put the benefit there, not the logo.'],
                    ['Carousels as PDFs', 'Export carousels as one PDF so they swipe in the feed. Keep every page the same size.']])}
      ${src([['Buffer, best time to post on LinkedIn (2026)', 'https://buffer.com/library/best-time-to-post-on-linkedin/'], ['Meet Edgar, LinkedIn size guide', 'https://meetedgar.com/blog/linkedin-size-guide'], ['AuthoredUp, LinkedIn character limit', 'https://authoredup.com/blog/linkedin-character-limit']])}
    </section>` },

  'x': { section: 'Platforms', sub: 'X', html: () => `
    ${hero('Platforms', 'X', 'Not a focus yet. Keep the account active with adapted LinkedIn posts, so it’s ready if we decide to build there.')}
    <section class="block">
      <div class="row two">
        ${fig(post('r169', `${grad('flecks-2')}<div class="lab" style="left:${u(40)};top:${u(40)}">1200 × 675</div>`), 'Landscape image, 16:9, 1200 × 675')}
        ${real('styles/charts', 'Portrait works too')}
      </div>
      ${specs([['Role', 'Secondary. Repurpose LinkedIn posts; no X-only campaigns yet.'], ['Image', '16:9 at 1200 × 675, or 4:5 at 1080 × 1350 for UI posts'], ['Video', '16:9 or 1:1, up to 2 minutes 20 seconds'],
               ['Text', '280 characters for standard accounts. Lead with the line, add one link.']])}
      ${principles([['Shorter', 'Cut the LinkedIn caption to the hook and one supporting line.'],
                    ['Same visuals', 'Reuse the 4:5 artwork. Only rebuild in 16:9 when the post is mostly type.'],
                    ['Ready to grow', 'Keep the profile, banner and pinned post current so the account can scale quickly.']])}
      ${src([['HeyOrca, X media specs 2026', 'https://www.heyorca.com/blog/x-twitter-media-specs-best-practices-2026'], ['Figma, X size guide', 'https://www.figma.com/resource-library/twitter-banner-size/']])}
    </section>` },

  'meta': { section: 'Platforms', sub: 'Instagram and Facebook', html: () => `
    ${hero('Platforms', 'Instagram and Facebook', 'Meta’s apps share one set of assets. Design for the Instagram grid crop and Reels safe zone, and Facebook follows.')}
    <section class="block">
      <div class="row">
        ${fig(post('r45', `${realIn('posts/product-ui-holding')}<div class="cover" style="left:0;top:0;bottom:0;width:${u(34)}"></div><div class="cover" style="right:0;top:0;bottom:0;width:${u(34)}"></div>`), 'Feed post, 4:5. The profile grid shows a centred 3:4 crop (shaded edges)')}
        ${fig(post('r916', `${grad(3)}<div class="cover" style="left:0;right:0;top:0;height:14%"></div><div class="cover" style="left:0;right:0;bottom:0;height:35%"></div><div class="cover" style="left:0;top:14%;bottom:35%;width:6%"></div><div class="cover" style="right:0;top:14%;bottom:35%;width:6%"></div>`), 'Reels and Stories, 9:16. Keep words out of the shaded app interface')}
        ${fig(carouselEnd(), 'Carousel end slide, same as LinkedIn')}
      </div>
      ${specs([['Role', 'Reach investors where they spend personal time. Reuse LinkedIn assets; post less often.'], ['Feed and carousel', '1080 × 1350 (4:5). Keep key content inside the centred 3:4 area, about 34px in from each side.'],
               ['Reels and Stories', '1080 × 1920 (9:16). Keep text and logos out of the top 14%, bottom 35% and 6% on each side.'], ['Reel cover', 'Design it for the 3:4 grid crop, or the profile shows a random frame.'],
               ['Facebook', 'Use the same 4:5 feed assets and 9:16 Reels.']])}
      ${principles([['Make it vertical', 'Build video in 4:5 for feeds. Extend the background to 1080 × 1920 for Reels and Stories rather than redesigning.'],
                    ['Mind the grid', 'Nothing important in the outer 34px of a 4:5 post, or it disappears from the profile grid.'],
                    ['Words on screen', 'Most people watch with sound off. Every message is on screen as type.']])}
      ${src([['Oktopost, Instagram grid size guide', 'https://www.oktopost.com/blog/instagram-grid-size-guide/'], ['Influencer Marketing Hub, Instagram crop cheat sheet', 'https://influencermarketinghub.com/wp-content/uploads/2026/09/8980534b-imh-instagram-image-sizes-crop-cheat-sheet.pdf'], ['Socialync, Reels safe zone (Meta’s figures)', 'https://www.socialync.io/tools/safe-zones/instagram-reels']])}
    </section>` },

  'telegram': { section: 'Platforms', sub: 'Telegram', html: () => `
    ${hero('Platforms', 'Telegram', 'A closed group for investors and trading teams. It isn’t public, so we can share more: real figures, updates and early news.')}
    <section class="block">
      <div class="row two">
        <div class="dd"><small>Share here</small><p>Updates people act on</p><span>Platform milestones, fund launches, dealing dates, product releases and figures that aren’t ready for a public post.</span></div>
        <div class="dd no"><small>Keep out</small><p>Anything that can’t be forwarded</p><span>Members can forward messages. Never post anything that would cause harm if it appeared in public, and no personal investor data.</span></div>
      </div>
      ${specs([['Role', 'Closed group for investors and trading teams'], ['Format', 'Text first. Add an image when it helps: reuse the 4:5 or 1:1 artwork.'],
               ['Length', 'Messages up to 4,096 characters. Captions on images and video are limited to 1,024, so post long updates as a message with the image separate.'],
               ['Tone', 'More direct and more detailed than LinkedIn. Still no recommendations or promises.'], ['Pin', 'Pin the welcome message and the latest key update.']])}
      ${principles([['Open, not loose', 'Share more than in public, but every figure still has to be right and dated.'],
                    ['Real figures', 'Use real platform figures here instead of sample data, and say when they were taken.'],
                    ['Same rules', 'The risk disclaimer and the no-recommendation rule apply here too.']])}
      ${src([['Telegram bug tracker, caption limit', 'https://bugs.telegram.org/c/1022/5'], ['Telegram bug tracker, message limit', 'https://bugs.telegram.org/c/1423/10']])}
    </section>` },

  'formats': { section: 'Canvas', sub: 'Formats', html: () => `
    ${hero('Canvas', 'Formats', 'Design once at 4:5, then extend. One artboard covers almost every placement.')}
    <section class="block">
      <div class="row">
        ${fig(post('r45', `${photo()}${el({ left: 0, top: 0, right: 0, bottom: 0, border: `${u(6)} solid #a9d46f` })}<div class="lab" style="left:${u(40)};top:${u(40)}">1080 × 1350 · design here</div>`), 'Master artboard, 4:5')}
        ${fig(post('r916', `${grad(2)}${el({ left: 0, right: 0, top: 285, height: 1350, border: `${u(6)} solid #a9d46f` })}<div class="lab" style="left:${u(40)};top:${u(40)}">1080 × 1920 · extend the background</div>`), '9:16, same artwork with the background extended')}
        ${fig(post('r11', `${photo(3)}<div class="lab" style="left:${u(40)};top:${u(40)}">1080 × 1080 · only when asked</div>`), '1:1, rarely needed')}
      </div>
      ${principles([['Fit within 1080 × 1350', 'All important content fits inside the 4:5 artboard.'],
                    ['Extend, don’t redesign', 'The background can run to 1080 × 1920 so the same file works for Reels and Stories.'],
                    ['Export at 1080 wide', 'Images as PNG or JPG; carousels as one PDF; video as MP4 (H.264, 30fps).']])}
    </section>` },

  'safe-zones': { section: 'Canvas', sub: 'Safe zones', html: () => `
    ${hero('Canvas', 'Safe zones', 'Each app puts its own buttons and crops over your post. Keep words, numbers and the logo where they’ll be seen.')}
    <section class="block">
      <div class="row">
        ${fig(post('r45', `${photo()}<div class="zone" style="left:${u(34)};right:${u(34)};top:0;bottom:0"></div><div class="lab" style="left:${u(60)};top:${u(60)}">Grid-safe 3:4</div>`), '4:5 post: keep 34px clear at each side for the Instagram grid')}
        ${fig(post('r916', `${grad(4)}<div class="cover" style="left:0;right:0;top:0;height:14%"></div><div class="cover" style="left:0;right:0;bottom:0;height:35%"></div><div class="zone" style="left:6%;right:6%;top:14%;bottom:35%"></div><div class="lab" style="left:8%;top:16%">Safe area</div>`), '9:16: top 14%, bottom 35% and 6% each side are covered')}
        ${fig(post('r45', `${realIn('posts/product-ui-holding')}<div class="zone" style="left:${u(104)};right:${u(104)};top:${u(240)};bottom:${u(160)}"></div><div class="lab" style="left:${u(120)};top:${u(256)}">UI card area</div>`), 'Our margin: 104px sides, card from 240px, footer from 1220px')}
      </div>
      ${specs([['4:5 feed', 'Everything important at least 34px from the left and right edges'], ['9:16 Reels and Stories', 'Clear of the top 270px, bottom 672px and 65px each side'], ['Our layout', 'Side margin 104px for cards, 152px for text inside cards; footer line from 1220px']])}
    </section>` },

  'type-sizes': { section: 'Typography', sub: 'Font sizes', html: () => `
    ${hero('Typography', 'Font sizes', 'Sizes for a 1080px-wide artboard. Big moments in STK Bureau Serif, everything people read in Inter.')}
    <section class="block tight">
      <div class="scale">
        ${[['Cover headline · Bureau 100', 'font:400 50px/1 var(--serif);letter-spacing:-.5px', 'Every fund you hold'],
           ['Big figure · Bureau 118, decimals at 60%', 'font:400 54px/1 var(--serif)', '$411,716<span style="font-size:.6em">.00</span>'],
           ['Hook and closing line · Bureau 58–64', 'font:400 32px/1.1 var(--serif)', 'Your returns, tracked live'],
           ['Slide statement · Bureau 64', 'font:400 32px/1.1 var(--serif)', 'See <span style="color:var(--text-muted)">every holding in one place.</span>'],
           ['End tagline · Bureau 50', 'font:400 26px/1.1 var(--serif)', 'Funds built for the future.'],
           ['Card title · Inter 34', 'font:400 18px/1.2 var(--sans)', 'Alpha Fund'],
           ['Data row and change · Inter 30', 'font:400 16px/1.2 var(--sans)', '+1.1% (+$8,675) 24H'],
           ['Buttons and labels · Inter 19–24', 'font:400 13px/1.2 var(--sans)', '% Change · 1M · 3M · 12M · All'],
           ['Footer · Inter 24, 80% white', 'font:400 13px/1.2 var(--sans);color:var(--text-secondary)', 'Onboard once, fund your account with bank transfer or stablecoin…'],
           ['Smallest · Inter 16–18', 'font:400 11px/1.2 var(--sans);color:var(--text-secondary)', 'Return (since invested) · Last update 11:00']]
          .map(([l, s, x]) => `<div><small>${l}</small><p style="${s}">${x}</p></div>`).join('')}
      </div>
      ${text('Nothing below 16px', 'Posts are seen on phones at about a third of their size. Below 16px on the 1080 artboard, text can’t be read. Specimens above are shown at half size.')}
    </section>
    <section class="block">
      <div class="row two">
        ${dd(true, 'Inter for small text', 'Labels, captions, data and footers are all Inter, at Regular or Medium.')}
        ${dd(false, 'Inter Tight for small text', 'Inter Tight is for headings only. No trial fonts in anything that’s published.')}
      </div>
    </section>` },

  'type-numbers': { section: 'Typography', sub: 'Numbers', html: () => `
    ${hero('Typography', 'Numbers', 'Sample figures carry a lot of trust. They have to add up, match across frames and be marked as illustrative.')}
    <section class="block">
      <div class="row two">
        ${real('posts/product-ui-holding', 'Alpha Fund: $10.8M AUM, +28.2% over 12 months')}
        ${real('styles/product-ui', 'The next frame shows the same fund with the same figures')}
      </div>
      ${principles([['Check the sums', 'Totals, percentages and gains are worked out, not typed. If one number changes, update the ones that depend on it.'],
                    ['One set per series', 'Use the same sample investor, funds and figures across a video, its carousel and its stills.'],
                    ['Say it’s sample data', 'Every post with figures carries “Data for illustrative purposes only”.']])}
    </section>` },

  'ui': { section: 'UI in posts', sub: 'Cards', html: () => `
    ${hero('UI in posts', 'Cards', 'Product screens sit in a glass card over the photo. The person stays visible; the card does the talking.')}
    <section class="block">
      <div class="row two">
        ${real('posts/product-ui-holding', 'Fund card with chart and period controls')}
        ${real('styles/product-ui', 'Fund card with holdings and Subscribe')}
      </div>
      ${specs([['Card', '872 × 850 at 104px from the sides, 240px from the top'], ['Fill', 'White at 6%, no blur: the photo stays sharp behind it'], ['Edge', '1.5px white at 28%'], ['Corners', '36px'], ['Inner margin', '48px (content from 152px)']])}
      ${principles([['Real screens', 'Rebuild screens from the live investor app. Don’t invent features it doesn’t have.'],
                    ['One card at a time', 'Change what’s inside the card between frames; keep the card itself still.'],
                    ['Sample data only', 'Sample names and figures. Never show a real investor.']])}
    </section>` },

  'ui-controls': { section: 'UI in posts', sub: 'Buttons and controls', html: () => `
    ${hero('UI in posts', 'Buttons and controls', 'POD buttons are rounded squares, not pills, and they’re always the size of what’s inside them.')}
    <section class="block">
      <div class="row two">
        ${ddfigx(post('r169', `<div class="x" style="inset:0;background:#2a2a2c"></div>${btn('Breakdown →', { left: 140, top: 180, 'font-size': 40, height: 96, padding: `0 ${u(40)}`, 'border-radius': u(29), 'font-weight': 500 }, true)}${btn('% Change ⌄', { left: 140, top: 340, 'font-size': 40, height: 96, padding: `0 ${u(36)}`, 'border-radius': u(29) })}${['1M', '3M', '12M'].map((p, i) => btn(p, { left: 600 + i * 140, top: 340, width: 120, height: 96, padding: 0, 'font-size': 36, 'border-radius': u(29), background: p === '3M' ? 'rgba(255,255,255,.32)' : 'rgba(255,255,255,.1)' })).join('')}`), 'Rounded squares: corner radius 30% of the height, width hugs the label', true)}
        ${ddfigx(post('r169', `<div class="x" style="inset:0;background:#2a2a2c"></div>${btn('Breakdown →', { left: 140, top: 180, 'font-size': 40, height: 96, padding: `0 ${u(40)}`, 'border-radius': u(48), 'font-weight': 500 }, true)}${btn('% Change ⌄', { left: 140, top: 340, width: 520, height: 96, 'font-size': 40, 'border-radius': u(48), 'justify-content': 'flex-end', padding: `0 ${u(36)}` })}`), 'Full pills, or a fixed width with empty space', false)}
      </div>
      ${specs([['Corner radius', '30% of the button’s height: 13px on a 44px button, 16px on 54px, 18px on 60px'], ['Width', 'Hugs the label: 20–22px padding each side. When the label changes, the button resizes.'],
               ['Primary', 'White, Ink label'], ['Secondary', 'White at 14%, white label'], ['Selected', 'White at 32%; others at 10%']])}
    </section>` },

  'ui-data': { section: 'UI in posts', sub: 'Data', html: () => `
    ${hero('UI in posts', 'Data', 'Charts and figures follow the app: green for gains, red for losses, grey for context.')}
    <section class="block">
      <div class="row">
        ${real('posts/product-ui-holding', 'Gains in green, with the period beside the figure')}
        ${real('styles/charts', 'POD in green, the comparison in grey')}
        ${real('styles/carousel', 'On Paper, the same line with a soft fill below')}
      </div>
      ${specs([['Gain', '#A9D46F'], ['Loss', '#E5705C'], ['Benchmark and labels', 'White at 45–62%'], ['Fund line', '3.5px, round ends, a dot with a soft halo at the latest point'], ['Benchmark line', '3px, solid, smooth, starts where the fund line starts'], ['Invested line', '1.5px dashed white at 45%']])}
      ${principles([['Looks like real data', 'Lines move like markets do. A perfectly straight line reads as a target, not a result.'],
                    ['Name the benchmark', 'Say what the fund is compared against. In the app it’s BTCUSD.'],
                    ['Periods as in the app', 'Use the app’s labels for periods and views, so the post matches what people will see.']])}
    </section>` },

  'carousel': { section: 'Carousels', sub: 'Structure', html: () => `
    ${hero('Carousels', 'Structure', 'A cover that makes the promise, one step per slide, and an end slide with the logo.')}
    <section class="block">
      <div class="row">
        ${real('styles/image-based', '1 · Cover: photo, serif headline, one underline')}
        ${real('styles/carousel', '2 · Step: black verb, grey continuation, the app')}
      </div>
      ${specs([['Length', '5–7 slides: cover, 3–5 steps, end'], ['Size', '1080 × 1350 every slide, exported as one PDF for LinkedIn'], ['Cover', 'Photo, STK Bureau Serif at about 100, one phrase underlined in Sprout, a short Inter sub-line, the symbol bottom left'],
               ['Step slide', 'Paper ground, a thin gradient band at the top, the statement at 64, the product card in the middle, a numbered label bottom left'], ['End slide', 'The full gradient, the Ink logo, the podlabs.xyz button and the footer line']])}
    </section>` },

  'carousel-copy': { section: 'Carousels', sub: 'Slide copy', html: () => `
    ${hero('Carousels', 'Slide copy', 'Each step is one sentence: a verb in Ink, the rest in grey. The label at the bottom names the feature.')}
    <section class="block">
      <div class="style-top">
        <img class="style-img" src="${IMG}styles/carousel.webp" alt="Carousel slide example">
        ${specs([['Follow', 'live performance and every holding, whenever you want.'], ['See', 'every holding in one place, valued daily.'], ['Compare', 'each fund against its benchmark, over any period.'], ['Track', 'what your investment has earned since day one.']])}
      </div>
      <div class="row two">
        ${dd(true, 'See every holding in one place.', 'One verb, one benefit, under 10 words after the verb.')}
        ${dd(false, 'Our holdings widget lets you view your portfolio.', 'Product names and long sentences. Say what the person gets.')}
      </div>
    </section>` },

  'video': { section: 'Video', sub: 'Structure', html: () => `
    ${hero('Video', 'Structure', 'Hook, product, closing line, end card. 20 to 35 seconds, built to work with the sound off.')}
    <section class="block">
      <div class="row">
        ${real('styles/product-ui', 'Product')}
      </div>
      <div class="tl">
        ${[['Hook', 0, 2.6, '0–2.6s', 's'], ['Product', 2.4, 18.6, 'Holdings → breakdown → fund views', ''], ['Closing line', 19.1, 21.8, 'Closing line', 'g'], ['End card', 22.1, 25.5, 'Logo', 's']]
          .map(([l, a, b, x, c]) => `<div class="r"><span>${l}</span><div class="track"><div class="bar ${c}" style="left:${a / 25.5 * 100}%;width:${(b - a) / 25.5 * 100}%">${x}</div></div></div>`).join('')}
        <div class="axis"><span>0s</span><span>5</span><span>10</span><span>15</span><span>20</span><span>25.5s</span></div>
      </div>
      ${principles([['Say it in the first second', 'The hook is on screen within 0.2 seconds and stays for about 2.5.'],
                    ['Show, then sum up', 'The product does the work. The closing line says what it all means.'],
                    ['End on the logo', 'Every video ends on the end card for at least 3 seconds.']])}
    </section>` },

  'motion': { section: 'Video', sub: 'Motion', html: () => `
    ${hero('Video', 'Motion', 'Calm and quick. Things ease in, change in place and never bounce.')}
    <section class="block">
      <div class="tl">
        ${[['Fade in', 0, .45, '0.35–0.45s, rises 14px', ''], ['Button change', 0, .25, '0.25s', 's'], ['Menu open', 0, .3, '0.2–0.3s', 's'], ['Tap ripple', 0, .45, '0.45s', 's'], ['Chart redraw', 0, .8, '0.6–0.8s', 'g'], ['Line draw-on', 0, 1, '1.0s', 'g'], ['Number count', 0, 1.1, '1.0–1.1s', ''], ['Hold a view', 0, 2, 'About 2s', '']]
          .map(([l, a, b, x, c]) => `<div class="r"><span>${l}</span><div class="track"><div class="bar ${c}" style="left:${a / 2 * 100}%;width:${(b - a) / 2 * 100}%">${x}</div></div></div>`).join('')}
        <div class="axis"><span>0s</span><span>0.5</span><span>1</span><span>1.5</span><span>2s</span></div>
      </div>
      ${specs([['Easing', 'Easy ease, 70% influence in and out'], ['Entrances', 'Fade from 0% and rise 14px. Cards scale from 96% to 100%.'], ['Changing views', 'Morph the chart and swap labels in place. Don’t cut to a new screen.'],
               ['Taps', 'A white circle, 45% to 0% opacity, growing from 40% to 140% over 0.45s. Pressed buttons dip to 93–96%.'], ['Numbers', 'Count up to the figure over about 1 second'], ['Frame rate', '30fps']])}
      ${principles([['Change in place', 'When the data changes, the card stays still and the contents move.'],
                    ['One thing at a time', 'Stagger entrances by 0.04–0.15s so the eye follows the order.'],
                    ['Nothing for show', 'No bounces, spins or flashes. Motion explains what’s happening.']])}
    </section>` },


  'end-frames': { section: 'End frames', sub: 'Overview', html: () => `
    ${hero('End frames', 'Overview', 'Every post and video closes the same way: a closing line, then the logo with the tagline and link.')}
    <section class="block">
      <div class="row">
        ${fig(closeFrame('Hedge fund strategies. ETF experience.'), 'Video: closing line on the gradient')}
        ${fig(endCard(), 'Video: end card')}
        ${fig(carouselEnd(), 'Carousel: end slide on the gradient')}
      </div>
      ${specs([['Closing line', 'STK Bureau Serif 58–64 in Ink, centred, on a close crop of the gradient'], ['Logo', 'Ink inline logo, 400px wide on 1080, centred at 615px, on the gradient'], ['Tagline', '“Funds built for the future.” STK Bureau Serif 50, below the logo'],
               ['Link', 'podlabs.xyz in an outlined Ink button, 1.5px at 55%'], ['Footer', 'Inter 24, Ink at 80%, the investor line: “Onboard once, fund your account with bank transfer or stablecoin, and track your positions with daily NAVs.”'], ['Timing', 'Closing line about 2.7s, end card at least 3s']])}
      ${principles([['Match the audience', 'Investor posts use the investor footer. Manager posts use the manager line about launch costs.'],
                    ['Circle back', 'The closing line answers the hook: “Your returns, tracked live” → “Hedge fund strategies. ETF experience.”'],
                    ['Same every time', 'Don’t restyle the end card per post. Its sameness is what makes it recognisable.']])}
    </section>` },

  'copy': { section: 'Copy', sub: 'Hooks and closing lines', html: () => `
    ${hero('Copy', 'Hooks and closing lines', 'The hook earns the next second. The closing line says what it all adds up to.')}
    <section class="block">
      <div class="row two">
        ${dd(true, 'Your returns, tracked live', 'Hook: about the investor and what they get, in five words or fewer.')}
        ${dd(false, 'Your entire fund, one platform', 'Reads as a message to managers. Investors don’t own a fund; they own a holding.')}
        ${dd(true, 'Hedge fund strategies. ETF experience.', 'Closing line: sums up the benefit, pairs with the hook.')}
        ${dd(false, 'Revolutionising fund investing forever', 'Big claims with nothing behind them. Say something the video shows.')}
      </div>
      ${principles([['Short', 'Hooks up to about 6 words, closing lines up to about 8.'],
                    ['Their side', 'Write about “your” returns and holdings, not about POD.'],
                    ['A pair', 'Write the hook and closing line together so one answers the other.']])}
    </section>` },

  'captions': { section: 'Copy', sub: 'Captions', html: () => `
    ${hero('Copy', 'Captions', 'Hook, what it does, why it matters, the link and the disclaimer. In that order.')}
    <section class="block">
      <div class="dd" style="gap:14px"><small>Example · carousel caption</small>
        <span style="font-size:16px;line-height:24px;color:var(--text-primary)">Most fund investors check in on their money once a month, through a PDF.<br><br>On POD, every fund you hold sits in one view, valued daily. See how your money is split, follow each fund’s NAV over any period, compare it against its benchmark, and see exactly what your own investment has earned.<br><br>Swipe through the investor app.<br><br>POD Invest is coming soon: podlabs.xyz<br><br>Data for illustrative purposes only. Investing involves risk, including the possible loss of capital.</span></div>
      ${specs([['Hook', 'The first line, under about 140 characters so it shows before “see more” on mobile'], ['Body', 'What the feature does and why it matters, in plain words'], ['Prompt', 'One line telling people what to do: swipe, watch, visit'],
               ['Link', 'podlabs.xyz'], ['Disclaimer', 'Any post with figures ends with the illustrative-data and capital-at-risk lines'], ['Length', 'Video 1,000–1,500 · Carousel 500–1,000 · Single image under 500 characters']])}
    </section>` },

  'copy-rules': { section: 'Copy', sub: 'Rules', html: () => `
    ${hero('Copy', 'Rules', 'Financial promotion rules apply to every post. These keep us clear of them.')}
    <section class="block">
      <div class="row two">
        ${dd(true, 'Valued daily', 'NAVs are struck once a day. Say “daily” for NAVs and valuations.')}
        ${dd(false, 'Real-time prices', 'Don’t suggest prices update second by second.')}
        ${dd(true, 'See how your funds are doing', 'Describe what the product does.')}
        ${dd(false, 'Earn 28% a year', 'No promised returns, no advice, no telling people what to invest in.')}
      </div>
      ${specs([['Sample figures', '“Data for illustrative purposes only” on every frame or caption with figures'], ['Risk', '“Investing involves risk, including the possible loss of capital.” in captions with figures'], ['No recommendations', 'Never suggest a fund, an amount or a time to invest'],
               ['Before launch', 'Say “coming soon” for anything not live yet'], ['Comparisons', 'Only compare with a named benchmark, and never with named competitors']])}
    </section>` },
};

/* ---------- Marketing: the home page and the other channels ---------- */
export const CHANNELS = [
  ['social', 'Social', 'Ready', 'LinkedIn, X, Instagram, Facebook and Telegram: styles, imagery, type, UI in posts, video and copy.', 'overview'],
  ['email', 'Email', 'Placeholder', 'Newsletters, product updates and onboarding mail.', 'email'],
  ['event', 'Events', 'Placeholder', 'Conferences, talks and anything printed or on a screen in a room.', 'event'],
  ['ad', 'Ads', 'Placeholder', 'Paid placements on LinkedIn, Meta and display networks.', 'ad'],
  ['referral', 'Referral', 'Placeholder', 'Invites, share images and the copy people send to each other.', 'referral'],
];
const tile = ([id, name, tag, why, href], leadTile) => `<a class="tile ${leadTile ? 'lead-tile' : ''}" href="#${href}"><small class="${tag === 'Ready' ? '' : 'later'}">${tag}</small><h3>${name}</h3><p>${nb(why)}</p><span class="more">Open ${name.toLowerCase()} →</span></a>`;
const placeholder = (id, name, lead, rows) => ({ cat: id, section: name, sub: 'Overview', html: () => `
    ${hero('Marketing', name, lead)}
    <section class="block tight">
      ${split('What this will cover', specs(rows), 'Placeholder · not written yet', true)}
      ${split('Until then', para('Start from the brand guidelines for logo, colour and type, and from <a href="#overview" style="color:var(--text-primary);text-decoration:underline;text-underline-offset:3px">Social</a> for imagery, the gradient, numbers and copy rules. They apply here too.'))}
    </section>` });
Object.assign(PAGES, {
  'marketing': { cat: 'home', section: 'Marketing', sub: 'Overview', html: () => `
    ${hero('POD Design', 'Marketing guidelines', 'How the POD brand is used wherever we market it. Social is written. Email, events, ads and referral follow, on the same foundations.')}
    <section class="block tight">
      <div class="tiles">${CHANNELS.map((c, i) => tile(c, i === 0)).join('')}</div>
    </section>
    <section class="block tight">
      ${split('How the guides fit', para(
        'The <b>brand guidelines</b> set the foundations: logo, colour, type and the gradient.',
        'The <b>marketing guidelines</b> show how those are used in each channel, with sizes, examples and copy.',
        'The <b>Research Centre</b> collects references and post concepts before they become rules here.'))}
      ${split('Rules for every channel', para(
        'Financial promotion rules apply everywhere: no promised returns, sample figures marked as illustrative, and capital-at-risk lines wherever there are figures. <a href="#copy-rules" style="color:var(--text-primary);text-decoration:underline;text-underline-offset:3px">Copy rules →</a>'))}
    </section>` },
  'email': placeholder('email', 'Email', 'Mail that reads like the product: calm, short and easy to act on.', [['Templates', 'Newsletter, product update, onboarding and transactional'], ['Header and footer', 'Logo, address, unsubscribe and disclaimers'], ['Type', 'STK Bureau Serif for headlines, Inter for body, sized for mail clients'], ['Images and buttons', 'Widths, retina exports and the button style'], ['Subject and preview', 'Length and tone for subject lines and preview text']]),
  'event': placeholder('event', 'Events', 'How POD looks in a room: on stage, on a stand and on a lanyard.', [['Slides', 'Talk and pitch templates'], ['Stand and banners', 'Pull-ups, backdrops and table cloths'], ['Print', 'Badges, cards and handouts'], ['Screens', 'Holding slides and loops'], ['Event social', 'Before, during and after, using the Image-based style']]),
  'ad': placeholder('ad', 'Ads', 'Paid placements that look like our organic posts, with stricter copy.', [['Formats', 'LinkedIn, Meta and display sizes'], ['Safe zones', 'Where platform UI covers the ad'], ['Copy', 'Headline and body lengths per network'], ['Calls to action', 'Button labels and landing pages'], ['Compliance', 'Financial promotion review before anything runs']]),
  'referral': placeholder('referral', 'Referral', 'What people share when they invite someone to POD.', [['Invite card', 'The image that goes with a referral link'], ['Share copy', 'Messages people can send as they are'], ['In the app', 'Where referral shows up in the product'], ['Terms', 'Eligibility and disclaimers, reviewed before launch']]),
});

PAGES['styles'] = { section: 'Visual styles', sub: 'All styles', html: allStyles };
STYLES.forEach((st) => { PAGES[st.id] = { section: 'Visual styles', sub: st.name, html: () => stylePage(st) }; });

/* ---------- Not ready yet: shown greyed out, not clickable ---------- */
export const OFF_SECTIONS = ['Canvas', 'Carousels', 'End frames'];
const OFF_PAGES = ['x', 'meta', 'telegram'];
export const isOff = (r) => !!PAGES[r] && (OFF_PAGES.includes(r) || OFF_SECTIONS.includes(PAGES[r].section));

/* ---------- Side nav ---------- */
export const NAV = [
  ['Overview', [['Who we are', 'overview'], ['Target audience', 'audiences'], ['Platforms', 'channels'], ['Principles', 'principles'], ['Pillars and styles', 'pillars']]],
  ['Visual styles', [['All styles', 'styles'], ...STYLES.map((st) => [st.name, st.id])]],
  ['Imagery', [['Stock imagery', 'photography'], ['Abstract imagery', 'photography-abstract']]],
  ['Gradient', [['Textured gradient', 'gradient']]],
  ['Platforms', [['LinkedIn', 'linkedin'], ['X', 'x'], ['Instagram and Facebook', 'meta'], ['Telegram', 'telegram']]],
  ['Canvas', [['Formats', 'formats'], ['Safe zones', 'safe-zones']]],
  ['Typography', [['Font sizes', 'type-sizes'], ['Numbers', 'type-numbers']]],
  ['UI in posts', [['Cards', 'ui'], ['Buttons and controls', 'ui-controls'], ['Data', 'ui-data']]],
  ['Carousels', [['Structure', 'carousel'], ['Slide copy', 'carousel-copy']]],
  ['Video', [['Structure', 'video'], ['Motion', 'motion']]],
  ['End frames', [['Overview', 'end-frames']]],
  ['Copy', [['Hooks and closing lines', 'copy'], ['Captions', 'captions'], ['Rules', 'copy-rules']]],
];
