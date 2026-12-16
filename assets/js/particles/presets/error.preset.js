/** error — a wide ring-shaped scatter contracts into the ring, then an exclamation mark draws in top→down. RED palette.
 *  Measured (734×734): ring centre (367,367), inner 196 / outer 234 (mid 215); bar bbox 319–414 × 224–411 (teardrop);
 *  dot c(366,465) r≈36. */
import { PALETTES, sdfGlyph, SDF } from '../particle-sim.js';
const R = 215;
export const ringGlyph = sdfGlyph((x, y) => Math.abs(Math.hypot(x, y) - 1) - 0.088, { bounds: [-1.15, 1.15, -1.15, 1.15], pivot: [0, 0], softEdge: 0.03 });
const YT = -0.665, YB = 0.205;                                    // bar top / bottom in ring units
export const markGlyph = sdfGlyph((x, y) => {
  const k = Math.max(0, Math.min(1, (y - YT) / (YB - YT)));      // 0 at top → 1 at bottom
  const hw = 0.22 - 0.10 * k;                                     // teardrop: 95 px wide at the top narrowing to ~52
  const bar = SDF.roundBox(x, y, 0, (YT + YB) / 2, hw, (YB - YT) / 2, Math.min(hw, 0.1));
  const dot = SDF.circle(x, y, 0, 0.456, 0.167);
  return SDF.union(bar, dot);
}, { bounds: [-0.3, 0.3, -0.75, 0.7], pivot: [0, 0], softEdge: 0.03 });
const base = markGlyph.sample;
markGlyph.sample = (n, rnd) => base(n, rnd).map(([x, y]) => [x, y, (y - YT) / (0.456 + 0.167 - YT)]);   // draw top → bottom
export const ERROR_PRESET = {
  name: 'error', W: 734, H: 734,
  density: 5.0, grainScale: [0.0022, 0.0026],
  timeline: { assemble: [0.0, 0.55], morph: [0.35, 1.75], disperse: [3.0, 3.9] },
  shapes: {
    ring: { dir: 1, pivA: [367, 367], pivB: [367, 367], sA: R * 1.35, sB: R, glyph: ringGlyph, keepAll: true,   // the scatter IS the ring, 1.55× too big
            spray: 120, relMin: 0, relMax: 0.3, radial: [-60, 280], driftGrow: 1.1 },
    mark: { dir: 1, pivA: [367, 367], pivB: [367, 367], sA: R, sB: R, glyph: markGlyph,
            draw: [1.75, 2.05], settle: 0.3, spray: 28, relMin: 0.05, relMax: 0.3, radial: [-40, 200], driftGrow: 1.1 },
  },
  holdAt: 2.4,
  colors: { light: '#f0c2b4', mid: '#c6705a', dark: '#6e2a1c', grey: '#b9b0ad', char: '#4a2a24' },   // red hue, from the supplied screenshot
  darkColors: { light: '#ffd9cc', mid: '#e0836a', dark: '#a8452e', grey: '#5a5250', char: '#c9a79f' },   // red on dark backgrounds too
  gradient: [0.42, 0.14], disperseColor: '#e8c9c0',
};

export const description = 'Wide scatter contracts into a ring, exclamation draws in — red.';
export const defaultEnd = 'hold';
