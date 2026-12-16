/** id-check — four corner brackets assemble from four corner clouds, then the person fades in from a central cloud.
 *  Measured (734×734): brackets ≈153×156 px in each corner (136–289 / 441–596), person head c(365,293) r≈63,
 *  shoulders bbox 238–492 × 364–499. */
import { PALETTES, sdfGlyph, SDF } from '../particle-sim.js';
const B = 76;                                                     // bracket half-size = 1 unit
const bracket = (sx, sy) => sdfGlyph((x, y) => {                  // an L in the (sx, sy) quadrant, rounded corner, stroke 0.28
  const px = x * sx, py = y * sy;                                 // mirror into the top-left case: corner at (−1, −1)
  // thick L with a rounded outer corner: the outline of a rounded box, kept only along the two arms
  const ring = Math.abs(SDF.roundBox(px, py, 0, 0, 0.72, 0.72, 0.6)) - 0.3;
  const armH = SDF.box(px, py, -0.25, -0.72, 0.95, 0.35), armV = SDF.box(px, py, -0.72, -0.25, 0.35, 0.95);
  return Math.max(ring, Math.min(armH, armV));
}, { bounds: [-1.1, 1.1, -1.1, 1.1], pivot: [0, 0], softEdge: 0.04 });
const U = 63;
export const personGlyph = sdfGlyph((x, y) => {
  const head = SDF.circle(x, y, 0, 0, 1);
  const body = Math.max(SDF.ellipse(x, y, 0, 3.4, 2.0, 2.2), y - 3.4);
  return SDF.union(head, body);
}, { bounds: [-2.2, 2.2, -1.1, 3.6], pivot: [0, 0], softEdge: 0.04 });
const corner = (cx, cy, sx, sy, t0) => ({ dir: 1, pivA: [cx, cy], pivB: [cx, cy], sA: B, sB: B, glyph: bracket(sx, sy),
  assemble: [t0, t0 + 1.25], cloud: [cx, cy, 60, 60], relMin: 0, relMax: 0.3, radial: [-40, 220], driftGrow: 1.1 });
export const ID_CHECK_PRESET = {
  name: 'id-check', W: 734, H: 734,
  density: 5.0, grainScale: [0.0022, 0.0026],
  timeline: { assemble: [0.3, 2.15], morph: [1.7, 1.7], disperse: [3.0, 3.9] },
  shapes: {
    tl: corner(212, 214, 1, 1, 0.3), tr: corner(518, 214, -1, 1, 0.36), bl: corner(212, 519, 1, -1, 0.42), br: corner(518, 519, -1, -1, 0.48),
    person: { dir: 1, pivA: [365, 293], pivB: [365, 293], sA: U, sB: U, glyph: personGlyph, assemble: [1.0, 2.15],
              cloud: [365, 380, 90, 110], relMin: 0.05, relMax: 0.35, radial: [-50, 220], driftGrow: 1.1 },
  },
  holdAt: 2.4, colors: PALETTES.light, gradient: [0.38, 0.12], disperseColor: 'light',
};

export const description = 'Four corner brackets assemble, then the person fades in.';
export const defaultEnd = 'hold';
