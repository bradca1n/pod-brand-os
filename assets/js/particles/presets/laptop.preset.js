/**
 * laptop — particle icon preset: a closed laptop assembles from a scatter, then the lid hinges up and opens; holds.
 * Consumed by the SHARED particle-sim.js. No recording: the motion is designed, the silhouette is exact — lid and
 * base are the static icon's own pixels (424×416 reference, 1:1 px RLE masks, sampled with alphaGlyph), drawn ×2.
 *
 * The hinge is an orthographic fold about the lid's bottom edge (image y 273): visible lid height ∝ cos θ.
 *   closed  θ ≈ 110°: the lid lies over the deck, back face up — the deck's own silhouette (lidBack)
 *   θ = 90°: edge-on, a thin band at the hinge
 *   open    θ = 0: the lid front (screen frame) at full height
 * While the lid is down, the deck under it is occluded with `clip` (no double-density slab, trackpad hidden);
 * it is revealed from the front edge back as the lid lifts.
 */
import { PALETTES, alphaGlyph } from '../particle-sim.js';

// ---- masks: RLE rows "start.len,start.len|…" in image px ----
const LID_RLE = '14.3|11.261|8.266|6.269|5.272|4.274|3.276|3.277|2.278|2.278|1.280|0.281|0.282|0.282|0.282|0.282|0.17,265.17|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.16,266.16|0.17,265.17|0.282|0.282|0.282|0.282|0.282|0.282|0.282|0.282|0.282|0.282|0.282|0.282|0.282|0.282|0.282|2.278';
const BASE_RLE = '38.282|37.284|36.286|35.288|34.290|33.292|32.294|31.296|30.298|30.298|29.300|28.302|27.304|26.306|25.308|24.310|23.312|22.314|21.316|20.318|20.318|19.320|18.322|17.324|16.326|15.328|14.134,210.134|13.133,212.132|12.133,213.133|12.132,214.132|11.132,215.132|10.132,216.132|9.133,216.133|8.133,217.133|7.133,218.133|6.133,219.133|5.133,220.133|4.133,220.134|3.134,221.133|3.134,221.134|2.135,221.135|1.136,221.136|1.137,220.137|1.137,220.137|0.140,218.139|0.143,215.142|0.357|1.356|1.356|2.354|2.354|2.354|3.352|4.350|5.348|6.346|7.343|9.340|12.334';
function decode(rle, w) {
  const rows = rle.split('|'), data = new Uint8Array(w * rows.length);
  rows.forEach((row, y) => row && row.split(',').forEach(run => { const [s, l] = run.split('.').map(Number); data.fill(255, y * w + s, y * w + s + l); }));
  return { data, width: w, height: rows.length };
}
const LID = decode(LID_RLE, 282);                         // image x 66–347, y 78–272
const BASE = decode(BASE_RLE, 357);                       // image x 28–384, y 282–340
// the closed lid seen from above = the deck's filled silhouette, stretched to start at the hinge (y 273 → 341)
function lidBackMask() {
  const w = BASE.width, h = 341 - 273, data = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    const sy = Math.min(BASE.height - 1, Math.round(y * (BASE.height - 1) / (h - 1)));
    let a = -1, b = -1;
    for (let x = 0; x < w; x++) if (BASE.data[sy * w + x]) { if (a < 0) a = x; b = x; }
    if (a >= 0) data.fill(255, y * w + a, y * w + b + 1);
  }
  return { data, width: w, height: h };
}
const BACK = lidBackMask();

// ---- frame: hinge at image (207, 273) → canvas (426, 544); canvas = image × 2 + (12, −2) ----
const HX = 426, HY = 544;
// alphaGlyph normalises a mask to ±1 on its long side about its centre; pivot = the hinge in those units
export const lidGlyph  = alphaGlyph({ ...LID,  pivot: [0, (195 - 195 / 2) * 2 / 282] });
export const baseGlyph = alphaGlyph({ ...BASE, pivot: [(179 - 357 / 2) * 2 / 357, (-9 - 59 / 2) * 2 / 357] });
export const backGlyph = alphaGlyph({ ...BACK, pivot: [(179 - 357 / 2) * 2 / 357, (0 - 68 / 2) * 2 / 357] });
const S_LID = 282, S_BASE = 357;                          // canvas px per normalised unit (half the long side × 2)

// ---- the hinge ----
const IN = 0.95;                                          // particle-in: the closed laptop assembles
const OPEN = [1.0, 2.15];                                 // the lid swings up
const K0 = 68 / 195;                                      // closed: deck depth / lid height (cos θ = −K0)
const TH_C = Math.acos(-K0);
const EDGE = 0.03;                                        // edge-on the lid is a thin band, never a hairline
const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
const smoother = u => u * u * u * (u * (u * 6 - 15) + 10);
const smooth = u => u * u * (3 - 2 * u);
/** cos θ of the lid: −K0 closed → 0 edge-on → 1 open. Smootherstep in θ: a slow lift, a soft stop. */
const fold = t => Math.cos(TH_C * (1 - smoother(clamp01((t - OPEN[0]) / (OPEN[1] - OPEN[0])))));

const common = { dir: 1, pivA: [HX, HY], pivB: [HX, HY], spray: 210, relMin: 0.0, relMax: 0.35, radial: [-60, 300], driftDur: 0.95, driftGrow: 1.1 };

export const LAPTOP_PRESET = {
  name: 'laptop',
  W: 848, H: 832,
  density: 5.75,                      // suite standard 5.0 × 1.15 — denser per design review (Oct 2026)
  grainScale: [0.0022, 0.0026],       // suite standard grain size, as a fraction of W
  timeline: {
    assemble: [0.0, IN],
    morph:    [OPEN[0], OPEN[0]],     // unused (transforms drive the hinge)
    disperse: [3.1, 4.0],
  },
  shapes: {
    base: { ...common, sA: S_BASE, sB: S_BASE, glyph: baseGlyph,
            transform: () => ({ x: HX, y: HY, s: S_BASE }),
            // occluded by the lid while it lies over the deck; revealed from the front edge as the lid lifts
            clip: (x, y, t) => { const cover = Math.max(0, -fold(t)) / K0 * 68 * 2; return smooth(clamp01((y - (HY + cover)) / 8 + 0.5)); } },
    lidBack: { ...common, sA: S_BASE, sB: S_BASE, glyph: backGlyph,
            transform: t => ({ x: HX, y: HY, s: S_BASE, flipY: Math.max(-fold(t), EDGE) / K0 }),
            clip: (x, y, t) => fold(t) < 0 ? 1 : 0 },
    lidFront: { ...common, sA: S_LID, sB: S_LID, glyph: lidGlyph,
            transform: t => ({ x: HX, y: HY, s: S_LID, flipY: Math.max(fold(t), EDGE) }),
            clip: (x, y, t) => fold(t) >= 0 ? 1 : 0 },
  },
  holdAt: 2.35,
  colors: PALETTES.light,
  gradientBase: 0.60, gradient: [0.18, 0.20],   // lit top-left; kept gentle so the lid top stays solid on white
  disperseColor: 'light',
};

export const description = 'Closed laptop assembles, then the lid hinges up and opens.';
export const defaultEnd = 'hold';
