/**
 * verified-complete — particle icon preset ("ring draws clockwise, check draws in, radial grey-out").
 * Consumed by the SHARED particle-sim.js. Numbers measured from verifiedcomplete.mov (836×836, 60 fps, 3.9 s)
 * with scripts/track-blobs.py + a radial profile of frame 3.0 s — see tracking.txt.
 */
import { PALETTES, sdfGlyph } from '../particle-sim.js';

// ---- glyphs (unit space: ring mid-radius = 1, centre = pivot) ----
const RING_R = 246, RING_HALF = 23 / RING_R;              // measured mid-radius 246 px, stroke 42 px
const START_DEG = 125;                                    // ≈ 7 o'clock                                    // the stroke starts at ~8 o'clock and draws clockwise

/** Annulus; u = fraction of the clockwise sweep from START_DEG. */
export const ringGlyph = sdfGlyph(
  (x, y) => Math.abs(Math.hypot(x, y) - 1) - RING_HALF,
  { bounds: [-1.2, 1.2, -1.2, 1.2], pivot: [0, 0], softEdge: 0.02 },
);
const baseRingSample = ringGlyph.sample;
ringGlyph.sample = (n, rnd) => baseRingSample(n, rnd).map(([x, y]) => {
  const deg = (Math.atan2(y, x) * 180 / Math.PI + 360 - START_DEG) % 360;   // screen y is down → clockwise = increasing
  return [x, y, deg / 360];
});

/** Check mark: two capsules A→V→B; u = arc-length fraction from A (left tip) to B (right tip). */
const A = [-131 / RING_R, 28 / RING_R], V = [-52 / RING_R, 95 / RING_R], B = [114 / RING_R, -60 / RING_R];
const CHECK_HALF = 27 / RING_R;
const segLen = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
const L1 = segLen(A, V), L2 = segLen(V, B);
function segParam(p, q, x, y) {                  // returns [distance to segment, t along it]
  const dx = q[0] - p[0], dy = q[1] - p[1], len2 = dx * dx + dy * dy;
  const t = Math.max(0, Math.min(1, ((x - p[0]) * dx + (y - p[1]) * dy) / len2));
  return [Math.hypot(x - (p[0] + dx * t), y - (p[1] + dy * t)), t];
}
export const checkGlyph = sdfGlyph(
  (x, y) => Math.min(segParam(A, V, x, y)[0], segParam(V, B, x, y)[0]) - CHECK_HALF,
  { bounds: [-0.65, 0.6, -0.4, 0.5], pivot: [0, 0], softEdge: 0.02 },
);
const baseCheckSample = checkGlyph.sample;
checkGlyph.sample = (n, rnd) => baseCheckSample(n, rnd).map(([x, y]) => {
  const [d1, t1] = segParam(A, V, x, y), [d2, t2] = segParam(V, B, x, y);
  const u = d1 <= d2 ? (t1 * L1) / (L1 + L2) : (L1 + t2 * L2) / (L1 + L2);
  return [x, y, u];
});

export const VERIFIED_COMPLETE_PRESET = {
  name: 'verified-complete',
  W: 836, H: 836,
  density: 5.0,                       // suite standard (matches the arrows at the same on-screen size)
  grainScale: [0.0022, 0.0026],       // suite standard grain size, as a fraction of W
  timeline: {
    assemble: [0.0, 0.3],               // (unused by drawn shapes; kept for the colour ramp)
    morph:    [2.4, 2.4],               // nothing moves or scales — zero-length morph
    disperse: [3.08, 4.1],
  },
  shapes: {
    ring:  { dir: 1, pivA: [416, 420], pivB: [416, 420], sA: RING_R, sB: RING_R, glyph: ringGlyph, weight: 3,
             draw: [0.1, 2.45], drawEase: 1.35, settle: 0.75, spray: 70,
             // opening: the first third of the arc flies in DIRECTLY from a wide loose scatter (no intermediate cloud —
             // a hovering blob reads as a shape of its own and then jumps). Arrivals are staggered over cloudBurst.
             cloud: [300, 600, 130, 140], cloudSpan: 0.33, cloudLead: 0, cloudBurst: 0.45,
             relMin: 0.0, relMax: 0.25, radial: [-80, 440], driftDur: 0.95, driftGrow: 1.1 },
    check: { dir: 1, pivA: [416, 420], pivB: [416, 420], sA: RING_R, sB: RING_R, glyph: checkGlyph, weight: 1,
             draw: [2.3, 2.55], drawEase: 1.2, settle: 0.32, spray: 36,     // sprays in left→right as the ring closes
             relMin: 0.0, relMax: 0.2, radial: [-60, 320], driftDur: 0.95, driftGrow: 1.1 },
  },
  holdAt: 3.05,
  colors: PALETTES.light,
  gradient: [0.45, 0.28],               // lit top-left; ring left is mint, bottom is olive (measured)
  disperseColor: '#d2d2d2',             // the haze greys out rather than lightening (measured 210,210,210 at 3.75 s)
};

export const description = 'Ring sweeps clockwise from a scatter, check forms inside, holds on the mark.';
// Hold, not loop: this is the success mark that ends a flow (passkey created, account
// verified) — it sits on a screen the reader is still on, so it must settle rather than
// dissolve and start over. `holdAt` 3.05 lands the freeze on the completed ring + check,
// one frame before `disperse` begins, so the grey-out tail only ever plays under end='loop'.
export const defaultEnd = 'hold';
