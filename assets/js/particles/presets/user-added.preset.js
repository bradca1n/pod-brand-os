/** user-added — person (head + shoulders) sprays in already in colour, then a plus sign. Measured (766×772):
 *  head c(304,361) r≈96; shoulders bbox 133–491 × 469–680; plus c(526,265) arms ≈ 186 wide, ≈ 40 thick. */
import { PALETTES, sdfGlyph, SDF } from '../particle-sim.js';
const U = 96;                                                     // head radius = 1 unit
export const personGlyph = sdfGlyph((x, y) => {
  const head = SDF.circle(x, y, 0, 0, 1);
  // shoulders: a half-disc (flat bottom) below the head, width 358 px → half-width 1.86, height 211 px → 2.2
  const body = Math.max(SDF.ellipse(x, y, 0.06, 2.35 + 1.0, 1.86, 2.2), (2.35 + 1.0) - 1.0 - y > 0 ? 0 : -1) ;
  const bodyD = Math.max(SDF.ellipse(x, y, 0.06, 3.35, 1.86, 2.2), y - 3.35);   // keep the top half only (y < centre)
  return SDF.union(head, bodyD);
}, { bounds: [-2.0, 2.0, -1.1, 3.5], pivot: [0, 0], softEdge: 0.04 });
export const plusGlyph = sdfGlyph((x, y) => SDF.union(SDF.roundBox(x, y, 0, 0, 1, 0.22, 0.2), SDF.roundBox(x, y, 0, 0, 0.22, 1, 0.2)),
  { bounds: [-1.1, 1.1, -1.1, 1.1], pivot: [0, 0], softEdge: 0.05 });
export const USER_ADDED_PRESET = {
  name: 'user-added', W: 766, H: 772,
  density: 5.0, grainScale: [0.0022, 0.0026],
  ramp: false,                                                    // the reference appears in colour, no grey ramp
  timeline: { assemble: [0.05, 0.8], morph: [1, 1], disperse: [2.6, 3.4] },
  shapes: {
    person: { dir: 1, pivA: [304, 361], pivB: [304, 361], sA: U, sB: U, glyph: personGlyph, assemble: [0.05, 0.8],
              cloud: [310, 470, 120, 140], relMin: 0, relMax: 0.3, radial: [-60, 240], driftGrow: 1.1 },
    plus:   { dir: 1, pivA: [526, 265], pivB: [526, 265], sA: 93, sB: 93, glyph: plusGlyph, assemble: [0.45, 1.05],
              cloud: [540, 250, 60, 60], relMin: 0.05, relMax: 0.3, radial: [-40, 200], driftGrow: 1.1 },
  },
  holdAt: 1.3, colors: PALETTES.light, gradient: [0.40, 0.14], disperseColor: 'light',
};

export const description = 'Person sprays in already in colour, then a plus.';
export const defaultEnd = 'hold';
