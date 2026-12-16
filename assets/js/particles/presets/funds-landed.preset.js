/** funds-landed — four thin coins fall from a cloud and settle into a neat stack. Reference re-timed from a 2.15 s preamble.
 *  Measured (748×748): stack bbox 185–560 × 484–657; four bands 39–43 px tall at 43 px pitch with 3–6 px gaps → rx≈187, face ry≈19. */
import { PALETTES, sdfGlyph, SDF } from '../particle-sim.js';
const R = 187;
export const discGlyph = sdfGlyph((x, y) => SDF.circle(x, y, 0, 0, 1), { bounds: [-1.05, 1.05, -1.05, 1.05], pivot: [0, 0], softEdge: 0.05 });
const smooth = t => t * t * (3 - 2 * t), clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
const LIE = 1.50, LIE_AIR = 1.30;                                // at rest: face ≈ 26 px tall + a 19 px rim; in the air: tilted toward the viewer
//                                                // cos ≈ 0.10 → face ellipse ≈ 38 px tall (measured bands 39–43 px)
const coin = (yRest, yFrom, t0, rot0) => ({
  dir: 1, pivA: [373, yRest], pivB: [373, yRest], sA: R, sB: R, glyph: discGlyph,
  thickness: 0.14, rimDensity: 1.9,                 // a real rim: each band = light face sliver over a dark rim (as in the reference)                 // thin coins: the visible bands are the faces, the rim is a thin dark edge below each
  spray: 130, densityScale: 0.42,
  transform(t) {
    const k = smooth(clamp01((t - t0) / 0.9));
    const bounce = t > t0 + 0.9 ? Math.exp(-(t - t0 - 0.9) * 7) * Math.cos((t - t0 - 0.9) * 26) * 4 : 0;
    return { x: 373, y: yFrom + (yRest - yFrom) * k + bounce, tilt: 0, lie: LIE_AIR + (LIE - LIE_AIR) * k, spin: rot0 * (1 - k) };   // tilts toward the viewer and leans while falling
  },
  relMin: 0, relMax: 0.35, radial: [-50, 240], driftGrow: 1.1,
});
export const FUNDS_LANDED_PRESET = {
  name: 'funds-landed', W: 748, H: 748,
  density: 5.0, grainScale: [0.0022, 0.0026],
  timeline: { assemble: [0.05, 0.9], morph: [1, 1], disperse: [3.0, 3.9] },
  shapes: {                          // measured band centres 505 / 549 / 592 / 637 → 43 px pitch, 3–6 px gaps between faces
    c1: coin(636, 585, 0.5, 0.10),
    c2: coin(593, 470, 0.62, -0.22),
    c3: coin(550, 350, 0.74, 0.26),
    c4: coin(507, 220, 0.86, -0.20),
  },
  holdAt: 2.1, colors: PALETTES.light, gradient: [0.16, 0.36], backShade: 0.9, rimShade: 0.8, rimLight: 0.5, disperseColor: 'light',
};
export const description = 'Four coins fall from a cloud and settle into a stack.';
export const defaultEnd = 'hold';
