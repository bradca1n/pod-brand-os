// POD logo load-in animations for the Logo > Overview tiles: symbol and lockup.
// One timeline each, shared by the HTML pages and the MP4 renderer. Each plays once and holds on the finished mark.
// symbolFrame(t, theme, w, h) and lockupFrame(t, theme, w, h) return an SVG string for time t (seconds).
// Colours match the Overview tiles: tile = surface, mark = text/primary, construction lines = the clear space grey.

const SYMBOL_D = "M64.5632 118.666C40.6585 118.666 21.2805 99.2751 21.2805 75.3546C21.2805 51.434 40.6585 32.0431 64.5632 32.0431C88.4678 32.0431 107.846 51.434 107.846 75.3546C107.846 99.2751 88.4678 118.666 64.5632 118.666ZM132.158 94.5864C121.602 81.4099 121.069 62.8184 130.857 49.0574H130.849C134.469 43.9776 136.608 37.7632 136.608 31.0503C136.608 13.9028 122.719 0 105.578 0C96.2499 0 87.8923 4.12572 82.2017 10.6452V10.6323C70.6875 23.8303 51.6144 27.3716 36.1361 19.1889C32.6917 17.3495 28.7577 16.3009 24.5789 16.3009C11.0075 16.3052 0 27.3157 0 40.9048C0 47.0117 2.22898 52.5943 5.91389 56.8963H5.9053C17.2091 70.1157 18.0251 89.3562 7.87659 103.483H7.88089C5.44576 106.865 4.01131 111.012 4.01131 115.494C4.01131 126.866 13.2236 136.084 24.5875 136.084C28.3712 136.084 31.9144 135.057 34.9637 133.274C49.9696 124.506 69.0211 127.124 81.1109 139.621V139.608C87.3039 146.012 95.975 150 105.587 150C124.402 150 139.653 134.739 139.653 115.911C139.653 107.84 136.844 100.427 132.158 94.5864Z";
const LOCK_SYMBOL_D = "M69.0483 50.1915H69.0528C63.6341 43.1619 63.5184 33.376 68.767 26.221C70.7744 23.4898 71.9629 20.114 71.9629 16.4602C71.9629 7.36904 64.6253 0 55.5752 0C50.6737 0 46.2779 2.16402 43.2748 5.58772V5.58316C37.2278 12.483 27.2637 14.3167 19.1753 10.0319C17.3335 9.02736 15.2241 8.45561 12.9831 8.45561C5.81337 8.45561 0 14.2939 0 21.4966C0 24.8383 1.25204 27.8839 3.30929 30.1914H3.30702C9.65569 37.3167 10.0572 47.9683 4.26193 55.556C3.10062 57.0731 2.40882 58.9728 2.40882 61.0343C2.40882 66.007 6.42352 70.0367 11.3727 70.0367C13.0444 70.0367 14.6094 69.5742 15.9499 68.7747C24.2424 63.8293 34.8757 65.6016 41.1314 72.9729V72.966C44.4316 76.8522 49.3377 79.3191 54.8222 79.3191C64.7591 79.3191 72.8135 71.2303 72.8135 61.2508C72.8135 57.0822 71.4049 53.2462 69.0437 50.1892L69.0483 50.1915ZM35.3498 62.5606C22.6366 62.5606 12.3322 52.212 12.3322 39.4443C12.3322 26.6766 22.6366 16.3281 35.3498 16.3281C48.063 16.3281 58.3674 26.6766 58.3674 39.4443C58.3674 52.212 48.063 62.5606 35.3498 62.5606Z";
const LOCK_REG_D = "M76.6305 5.87524V2.29743H78.3467C78.5277 2.29743 78.7022 2.34106 78.8703 2.42833C79.0416 2.51236 79.1821 2.63841 79.292 2.80647C79.4052 2.9713 79.4617 3.17492 79.4617 3.41731C79.4617 3.65971 79.4035 3.86979 79.2872 4.04755C79.1741 4.22208 79.0286 4.35621 78.8509 4.44993C78.6763 4.54366 78.4954 4.59053 78.3079 4.59053H76.9796V4.10088H78.1431C78.3079 4.10088 78.455 4.0427 78.5842 3.92635C78.7167 3.80677 78.783 3.63709 78.783 3.41731C78.783 3.19108 78.7167 3.02948 78.5842 2.93252C78.455 2.83556 78.3127 2.78708 78.1576 2.78708H77.2559V5.87524H76.6305ZM78.7151 4.21238L79.6072 5.87524H78.909L78.0413 4.21238H78.7151ZM77.9443 8.00835C77.4078 8.00835 76.9052 7.90816 76.4366 7.70777C75.9679 7.50739 75.5559 7.22944 75.2003 6.87392C74.8448 6.5184 74.5669 6.10633 74.3665 5.63769C74.1661 5.16905 74.0659 4.66648 74.0659 4.12997C74.0659 3.59346 74.1661 3.09088 74.3665 2.62225C74.5669 2.15361 74.8448 1.74153 75.2003 1.38601C75.5559 1.0305 75.9679 0.752545 76.4366 0.552162C76.9052 0.351778 77.4078 0.251587 77.9443 0.251587C78.4808 0.251587 78.9834 0.351778 79.452 0.552162C79.9207 0.752545 80.3327 1.0305 80.6883 1.38601C81.0438 1.74153 81.3217 2.15361 81.5221 2.62225C81.7225 3.09088 81.8227 3.59346 81.8227 4.12997C81.8227 4.66648 81.7225 5.16905 81.5221 5.63769C81.3217 6.10633 81.0438 6.5184 80.6883 6.87392C80.3327 7.22944 79.9207 7.50739 79.452 7.70777C78.9834 7.90816 78.4808 8.00835 77.9443 8.00835ZM77.9443 7.286C78.5261 7.286 79.0545 7.14379 79.5296 6.85938C80.0079 6.57496 80.3893 6.19521 80.6737 5.7201C80.9581 5.24177 81.1003 4.71172 81.1003 4.12997C81.1003 3.54821 80.9581 3.01978 80.6737 2.54468C80.3893 2.06635 80.0079 1.68497 79.5296 1.40056C79.0545 1.11614 78.5261 0.973935 77.9443 0.973935C77.3625 0.973935 76.8325 1.11614 76.3542 1.40056C75.8791 1.68497 75.4993 2.06635 75.2149 2.54468C74.9305 3.01978 74.7883 3.54821 74.7883 4.12997C74.7883 4.71172 74.9305 5.24177 75.2149 5.7201C75.4993 6.19521 75.8791 6.57496 76.3542 6.85938C76.8325 7.14379 77.3625 7.286 77.9443 7.286Z";
const LOCK_WORD_D = "M118.538 47.751C117.456 47.751 116.579 48.628 116.579 49.7098V61.4966C116.579 62.5784 115.702 63.4554 114.62 63.4554H103.797C102.715 63.4554 101.838 62.5784 101.838 61.4966V18.3011C101.838 17.2193 102.715 16.3423 103.797 16.3423H137.146C154.038 16.3423 159.1 23.0547 159.1 31.6667V32.3C159.1 40.7221 153.975 47.751 137.146 47.751H118.538ZM116.579 35.2172C116.579 36.299 117.456 37.1759 118.538 37.1759H136.888C141.506 37.1759 143.72 35.4029 143.72 32.2367V32.0467C143.72 28.8805 141.569 27.0441 136.888 27.0441H118.538C117.456 27.0441 116.579 27.9211 116.579 29.0028V35.2172ZM230.654 38.8224V40.7221C230.654 49.0175 227.238 64.2786 197.56 64.2786H194.839C165.035 64.2786 161.682 49.0175 161.682 40.7221V38.8224C161.682 30.4003 165.035 15.5134 194.839 15.5134H197.56C227.174 15.5134 230.654 30.3945 230.654 38.8224ZM177.125 39.2656V40.0255C177.125 45.4081 180.288 52.817 196.168 52.817C212.048 52.817 215.211 45.598 215.211 40.1522V39.2656C215.211 33.8198 212.048 26.9174 196.168 26.9174C180.288 26.9174 177.125 33.8198 177.125 39.2656ZM266.779 16.3423C294.053 16.3423 300 28.0573 300 38.6381V40.5379C300 50.6697 294.369 63.5245 266.842 63.4612H237.542C236.46 63.4612 235.583 62.5842 235.583 61.5024V18.3011C235.583 17.2193 236.46 16.3423 237.542 16.3423H266.779ZM265.64 52.1233C265.64 52.1217 265.642 52.1204 265.643 52.1204C282.343 52.1195 284.557 44.7745 284.557 39.9622V39.5822C284.557 34.7696 282.532 27.4874 265.64 27.4874H252.289C251.207 27.4874 250.33 28.3643 250.33 29.4461V50.1674C250.33 51.2492 251.207 52.1262 252.289 52.1262H265.637C265.639 52.1262 265.64 52.1249 265.64 52.1233Z";

const W = 139.653, H = 150;          // symbol box
const LW = 300, LH = 79.32;          // lockup box
const TILE_W = 920, TILE_H = 400;    // Overview tile in Figma

// Construction circles measured from the symbol path.
const CIRCLES = [
  { cx: 64.5632, cy: 75.3546, r: 43.283 },
  { cx: 24.5789, cy: 40.9048, r: 24.579 },
  { cx: 105.578, cy: 31.0503, r: 31.03 },
  { cx: 105.587, cy: 115.911, r: 34.066 },
  { cx: 24.5875, cy: 115.494, r: 20.59 },
];

const THEMES = {
  light: { bg: "#F3F4F1", guide: "#DCDED9", ink: "#1D1D1F" },
  dark: { bg: "#1D1D1F", guide: "#3A3A3C", ink: "#F3F4F1" },
};

const clamp = (x) => Math.max(0, Math.min(1, x));
const prog = (t, [a, b]) => clamp((t - a) / (b - a));
const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const easeOut = (x) => 1 - Math.pow(1 - x, 3);
function f(n) { return Math.round(n * 1000) / 1000; }

// --- path parsing and length (absolute M, L, H, V, C, Z only) ---
function parsePath(d) {
  const toks = d.match(/[MLHVCZ]|-?\d*\.?\d+(?:e-?\d+)?/gi);
  const subs = [];
  let i = 0, cmd = null, cur = [0, 0], start = [0, 0], sub = null;
  const num = () => parseFloat(toks[i++]);
  while (i < toks.length) {
    if (/[A-Za-z]/.test(toks[i])) cmd = toks[i++];
    if (cmd === "M") { cur = [num(), num()]; start = cur; sub = { segs: [], start: cur }; subs.push(sub); cmd = "L"; continue; }
    if (cmd === "L") { const p = [num(), num()]; sub.segs.push({ type: "L", p0: cur, p1: p }); cur = p; continue; }
    if (cmd === "H") { const p = [num(), cur[1]]; sub.segs.push({ type: "L", p0: cur, p1: p }); cur = p; continue; }
    if (cmd === "V") { const p = [cur[0], num()]; sub.segs.push({ type: "L", p0: cur, p1: p }); cur = p; continue; }
    if (cmd === "C") { const c1 = [num(), num()], c2 = [num(), num()], p = [num(), num()]; sub.segs.push({ type: "C", p0: cur, c1, c2, p1: p }); cur = p; continue; }
    if (cmd === "Z" || cmd === "z") { if (cur[0] !== start[0] || cur[1] !== start[1]) sub.segs.push({ type: "L", p0: cur, p1: start }); cur = start; cmd = null; continue; }
    throw new Error("Unsupported path command " + cmd);
  }
  return subs;
}
function bez(s, u) {
  const m = 1 - u;
  return [0, 1].map((k) => m * m * m * s.p0[k] + 3 * m * m * u * s.c1[k] + 3 * m * u * u * s.c2[k] + u * u * u * s.p1[k]);
}
function segLen(s) {
  if (s.type === "L") return Math.hypot(s.p1[0] - s.p0[0], s.p1[1] - s.p0[1]);
  let L = 0, prev = s.p0;
  for (let k = 1; k <= 48; k++) { const p = bez(s, k / 48); L += Math.hypot(p[0] - prev[0], p[1] - prev[1]); prev = p; }
  return L;
}
const SUBPATHS = parsePath(SYMBOL_D).map((sp) => {
  let acc = 0;
  const anchors = [{ p: sp.start, at: 0 }];
  for (const s of sp.segs) { acc += segLen(s); anchors.push({ p: s.p1, at: acc }); }
  const d = "M" + sp.start.join(" ") + sp.segs.map((s) => (s.type === "C" ? `C${s.c1.join(" ")} ${s.c2.join(" ")} ${s.p1.join(" ")}` : `L${s.p1.join(" ")}`)).join("") + "Z";
  return { d, len: acc, anchors: anchors.slice(0, -1).map((a) => ({ ...a, f: a.at / acc })) };
});


function subpaths(d) {
  return parsePath(d).map((sp) => {
    let acc = 0;
    const anchors = [{ p: sp.start, at: 0 }];
    for (const s of sp.segs) { acc += segLen(s); anchors.push({ p: s.p1, at: acc }); }
    const dd = "M" + sp.start.join(" ") + sp.segs.map((s) => (s.type === "C" ? `C${s.c1.join(" ")} ${s.c2.join(" ")} ${s.p1.join(" ")}` : `L${s.p1.join(" ")}`)).join("") + "Z";
    return { d: dd, len: acc, anchors: anchors.slice(0, -1).map((a) => ({ ...a, f: a.at / acc })) };
  });
}
function bbox(d) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const sp of parsePath(d)) for (const s of sp.segs) {
    const pts = s.type === "C" ? Array.from({ length: 17 }, (_, k) => bez(s, k / 16)) : [s.p0, s.p1];
    for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  }
  return { x0, y0, x1, y1 };
}

const SYM_SUB = subpaths(SYMBOL_D);
const LOCK_SUB = [...subpaths(LOCK_SYMBOL_D), ...subpaths(LOCK_WORD_D)];
const LB = bbox(LOCK_SYMBOL_D);
const LSX = (LB.x1 - LB.x0) / W, LSY = (LB.y1 - LB.y0) / H;
const LOCK_CIRCLES = CIRCLES.map((c) => ({ cx: LB.x0 + c.cx * LSX, cy: LB.y0 + c.cy * LSY, r: c.r * (LSX + LSY) / 2 }));
const WB = bbox(LOCK_WORD_D);

// Shared drawing helpers. k = px per unit, so hairlines stay 1px.
function guideLines(out, lines, g, fade, c, k) {
  if (g <= 0 || fade <= 0) return;
  out.push(`<g stroke="${c.guide}" stroke-width="${f(1 / k)}" opacity="${f(fade)}">`);
  for (const [x1, y1, x2, y2] of lines) {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    out.push(`<line x1="${f(mx + (x1 - mx) * g)}" y1="${f(my + (y1 - my) * g)}" x2="${f(mx + (x2 - mx) * g)}" y2="${f(my + (y2 - my) * g)}"/>`);
  }
  out.push(`</g>`);
}
function circles(out, list, t, [start, stagger, dur], fade, c, k) {
  list.forEach((ci, i) => {
    const st = start + i * stagger;
    const p = easeInOut(prog(t, [st, st + dur]));
    if (p <= 0 || fade <= 0) return;
    const circ = 2 * Math.PI * ci.r;
    out.push(`<circle cx="${f(ci.cx)}" cy="${f(ci.cy)}" r="${f(ci.r)}" fill="none" stroke="${c.guide}" stroke-width="${f(1.5 / k)}" stroke-dasharray="${f(circ * p)} ${f(circ)}" transform="rotate(-90 ${f(ci.cx)} ${f(ci.cy)})" opacity="${f(fade)}"/>`);
    const dp = easeOut(clamp(p * 3));
    out.push(`<circle cx="${f(ci.cx)}" cy="${f(ci.cy)}" r="${f((3 / k) * dp)}" fill="${c.guide}" opacity="${f(fade)}"/>`);
  });
}
function outline(out, subs, o, fade, c, k) {
  if (o <= 0 || fade <= 0) return;
  for (const sp of subs) {
    out.push(`<path d="${sp.d}" fill="none" stroke="${c.ink}" stroke-width="${f(1.5 / k)}" stroke-linejoin="round" stroke-dasharray="${f(sp.len * o)} ${f(sp.len)}" opacity="${f(fade)}"/>`);
    for (const a of sp.anchors) {
      if (a.f > o) continue;
      const hs = (3 / k) * easeOut(clamp((o - a.f) * 12));
      out.push(`<rect x="${f(a.p[0] - hs)}" y="${f(a.p[1] - hs)}" width="${f(2 * hs)}" height="${f(2 * hs)}" fill="${c.bg}" stroke="${c.ink}" stroke-width="${f(1 / k)}" opacity="${f(fade)}"/>`);
    }
  }
}

// ---------- Symbol ----------
const SYMBOL_T = {
  guides: [0.15, 1.0],
  box: [0.4, 1.0],
  circles: [0.7, 0.16, 0.8],
  outline: [1.7, 3.1],
  fill: [3.0, 3.7],
  fade: [3.3, 3.9],
  settle: [3.6, 4.2],
  end: 4.4,
};

function symbolFrame(t, theme = "light", w = TILE_W, h = TILE_H) {
  const c = THEMES[theme] || THEMES.light;
  const k = h / TILE_H; // symbol is 150px tall in a 400px tile, as in Figma
  const ox = (w - W * k) / 2, oy = (h - H * k) / 2;
  const T = SYMBOL_T;
  const out = [`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">`, `<rect width="${w}" height="${h}" fill="${c.bg}"/>`];
  const fade = 1 - easeInOut(prog(t, T.fade));
  const fillP = easeInOut(prog(t, T.fill));
  const sc = fillP > 0 ? 0.965 + 0.035 * easeOut(prog(t, T.settle)) : 0.965;
  out.push(`<g transform="translate(${f(ox)} ${f(oy)}) scale(${f(k)}) translate(${f(W / 2)} ${f(H / 2)}) scale(${f(sc)}) translate(${f(-W / 2)} ${f(-H / 2)})">`);
  // Guides reach the tile edges: one through every circle centre, plus two diagonals through the counter.
  const ex = ox / k + 10, ey = oy / k + 10;
  const lines = [];
  [CIRCLES[1].cx, CIRCLES[0].cx, CIRCLES[2].cx].forEach((x) => lines.push([x, -ey, x, H + ey]));
  [CIRCLES[2].cy, CIRCLES[1].cy, CIRCLES[0].cy, (CIRCLES[3].cy + CIRCLES[4].cy) / 2].forEach((y) => lines.push([-ex, y, W + ex, y]));
  const q = CIRCLES[0], dl = Math.max(ex, ey) + 80;
  lines.push([q.cx - dl, q.cy - dl, q.cx + dl, q.cy + dl], [q.cx - dl, q.cy + dl, q.cx + dl, q.cy - dl]);
  guideLines(out, lines, easeInOut(prog(t, T.guides)), fade, c, k * sc);
  const b = easeInOut(prog(t, T.box));
  if (b > 0 && fade > 0) out.push(`<rect width="${W}" height="${H}" fill="none" stroke="${c.guide}" stroke-width="${f(1 / k)}" stroke-dasharray="${f(4 / k)} ${f(4 / k)}" opacity="${f(b * fade)}"/>`);
  circles(out, CIRCLES, t, T.circles, fade, c, k);
  outline(out, SYM_SUB, easeInOut(prog(t, T.outline)), fade, c, k);
  if (fillP > 0) out.push(`<path d="${SYMBOL_D}" fill="${c.ink}" opacity="${f(fillP)}"/>`);
  out.push(`</g></svg>`);
  return out.join("");
}

// ---------- Lockup ----------
const LOCKUP_T = {
  guides: [0.1, 0.9],
  circles: [0.5, 0.1, 0.6],
  outline: [1.1, 2.5],
  fill: [2.4, 3.0],
  reg: [2.8, 3.2],
  fade: [2.7, 3.3],
  end: 3.6,
};

function lockupFrame(t, theme = "light", w = TILE_W, h = TILE_H) {
  const c = THEMES[theme] || THEMES.light;
  const k = h / TILE_H; // lockup is 300 x 79.32 px in a 400px tile, as in Figma
  const ox = (w - LW * k) / 2, oy = (h - LH * k) / 2;
  const T = LOCKUP_T;
  const out = [`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">`, `<rect width="${w}" height="${h}" fill="${c.bg}"/>`];
  const fade = 1 - easeInOut(prog(t, T.fade));
  out.push(`<g transform="translate(${f(ox)} ${f(oy)}) scale(${f(k)})">`);
  // Guides: symbol top and bottom, wordmark cap height and baseline, symbol sides, wordmark start and end.
  const ex = ox / k + 10, ey = oy / k + 10;
  const lines = [];
  [LB.y0, WB.y0, WB.y1, LB.y1].forEach((y) => lines.push([-ex, y, LW + ex, y]));
  [LB.x0, LB.x1, WB.x0, WB.x1].forEach((x) => lines.push([x, -ey, x, LH + ey]));
  guideLines(out, lines, easeInOut(prog(t, T.guides)), fade, c, k);
  circles(out, LOCK_CIRCLES, t, T.circles, fade, c, k);
  outline(out, LOCK_SUB, easeInOut(prog(t, T.outline)), fade, c, k);
  const fillP = easeInOut(prog(t, T.fill));
  if (fillP > 0) out.push(`<path d="${LOCK_SYMBOL_D}" fill="${c.ink}" opacity="${f(fillP)}"/><path d="${LOCK_WORD_D}" fill="${c.ink}" opacity="${f(fillP)}"/>`);
  const r = easeInOut(prog(t, T.reg));
  if (r > 0) out.push(`<path d="${LOCK_REG_D}" fill="${c.ink}" opacity="${f(r)}"/>`);
  out.push(`</g></svg>`);
  return out.join("");
}

if (typeof module !== "undefined" && module.exports) module.exports = { symbolFrame, lockupFrame, SYMBOL_T, LOCKUP_T, THEMES };
