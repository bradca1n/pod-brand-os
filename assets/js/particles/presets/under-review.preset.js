/** under-review — magnifying glass assembles from a scatter, then "searches": glides between three positions with a
 *  short dwell at each, cycling seamlessly. Measured: hole centre (334,336), ring 112–153 px, handle at 45° to (582,582), 748×748. */
import { PALETTES, sdfGlyph, SDF } from '../particle-sim.js';
const R = 153;                                                    // ring outer radius = 1 unit
export const magnifierGlyph = sdfGlyph((x, y) => {
  const ring = SDF.sub(SDF.circle(x, y, 0, 0, 1), SDF.circle(x, y, 0, 0, 0.73));
  const handle = SDF.capsule(x, y, 0.85, 0.85, 1.62, 1.62, 0.21);   // along +45° (screen y down → toward bottom-right)
  return SDF.union(ring, handle);
}, { bounds: [-1.1, 2.0, -1.1, 2.0], pivot: [0, 0], softEdge: 0.04 });

// ---- search cycle: three stops, each = a glide (MOVE s) + a dwell (DWELL s) ----
const HOME = [334, 336];
const STOPS = [[0, 0], [78, -58], [-52, 66]];                     // offsets from HOME: home → up-right → down-left → home …
const IN = 1.7, MOVE = 0.55, DWELL = 0.75, STEP = MOVE + DWELL, PERIOD = STEP * STOPS.length;
const smoother = t => t * t * t * (t * (t * 6 - 15) + 10), clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
function searchPose(t) {
  if (t < IN) return { x: HOME[0], y: HOME[1], rot: 0 };
  const τ = (t - IN) % PERIOD, i = Math.floor(τ / STEP), k = smoother(clamp01((τ - i * STEP) / MOVE));
  const a = STOPS[i], b = STOPS[(i + 1) % STOPS.length];
  const lift = Math.sin(k * Math.PI);                             // a little arc + tilt while in flight, none while dwelling
  return { x: HOME[0] + a[0] + (b[0] - a[0]) * k, y: HOME[1] + a[1] + (b[1] - a[1]) * k - 14 * lift, rot: 0.09 * lift * Math.sign(b[0] - a[0] || 1) };
}
export const UNDER_REVIEW_PRESET = {
  name: 'under-review', W: 748, H: 748,
  density: 5.0, grainScale: [0.0022, 0.0026],
  timeline: { assemble: [0.15, 1.4], morph: [1.4, 1.4], disperse: [99, 100] },   // no particle-out: it keeps searching
  loop: { from: IN + PERIOD, to: IN + 2 * PERIOD },                              // cycle the search forever after the in
  shapes: { glass: { dir: 1, pivA: HOME, pivB: HOME, sA: R, sB: R, glyph: magnifierGlyph, spray: 160,
                     transform: searchPose,
                     relMin: 0, relMax: 0.3, radial: [-60, 260], driftGrow: 1.1 } },
  holdAt: IN, colors: PALETTES.light, gradient: [0.42, 0.14], disperseColor: 'light',
};
export const description = 'Magnifier assembles from a scatter, then searches: glides between three positions on a loop.';
export const defaultEnd = 'loop';
