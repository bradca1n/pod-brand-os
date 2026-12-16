/** invitation-sent — an envelope outline assembles while a fat "send" arrow slides across its top, left → right.
 *  Measured (734×734): envelope rect ≈ 138–592 × 230–510, stroke ≈ 26 px, corner r≈30, V from the top corners to (362,405);
 *  arrow blob travels x ≈ 230 → 520 over 1.0–2.6 s at y ≈ 250 → 180. */
import { PALETTES, sdfGlyph, SDF, arrowGlyph } from '../particle-sim.js';
const U = 227;                                                    // half-width of the envelope = 1 unit, centre (365,370)
export const envelopeGlyph = sdfGlyph((x, y) => {
  const hw = 1, hh = 140 / U, t = 20 / U, r = 32 / U;
  const outline = Math.abs(SDF.roundBox(x, y, 0, 0, hw, hh, r)) - t;
  const cx = -0.013, cy = 0.02;                                   // the X crosses just below centre
  const d1 = SDF.capsule(x, y, -hw + t, -hh + t, cx, cy, t), d2 = SDF.capsule(x, y, hw - t, -hh + t, cx, cy, t);
  const d3 = SDF.capsule(x, y, -hw + t, hh - t, cx, cy, t), d4 = SDF.capsule(x, y, hw - t, hh - t, cx, cy, t);
  return SDF.union(outline, d1, d2, d3, d4);
}, { bounds: [-1.15, 1.15, -0.8, 0.8], pivot: [0, 0], softEdge: 0.03 });
export const sendGlyph = arrowGlyph();
const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
export const INVITATION_SENT_PRESET = {
  name: 'invitation-sent', W: 734, H: 734,
  density: 5.0, grainScale: [0.0022, 0.0026],
  timeline: { assemble: [0.15, 1.5], morph: [1.3, 1.3], disperse: [3.3, 4.1] },
  shapes: {
    envelope: { dir: 1, pivA: [365, 370], pivB: [365, 370], sA: U, sB: U, glyph: envelopeGlyph, assemble: [0.15, 1.5],
                cloud: [365, 330, 170, 120], relMin: 0, relMax: 0.3, radial: [-60, 260], driftGrow: 1.1 },
    arrow:    { dir: 1, pivA: [225, 200], pivB: [225, 200], sA: 125, sB: 125, glyph: sendGlyph, assemble: [0.55, 1.35], spray: 110,
                transform(t) { const k = ease(clamp01((t - 1.0) / 1.6)); return { x: 225 + 290 * k, y: 200 - 40 * k - 40 * Math.sin(k * Math.PI), rot: -0.7 + 0.2 * k }; },
                relMin: 0.05, relMax: 0.3, radial: [-40, 220], driftGrow: 1.1 },
  },
  holdAt: 2.8, colors: PALETTES.light, gradient: [0.40, 0.14], disperseColor: 'light',
};

export const description = 'Envelope assembles while a send arrow slides across its top.';
export const defaultEnd = 'hold';
