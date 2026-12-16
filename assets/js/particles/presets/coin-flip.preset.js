/**
 * coin-flip — particle icon preset: a disc is tossed, flips edge-on at the apex while spinning in-plane, lands.
 * Consumed by the SHARED particle-sim.js. Measured from the 1546×1538 recording with scripts/track-blobs.py:
 *   centre y: 910 (0 s) → 440 (2.0 s, apex) → ~885 (3.8 s)          → parabola about t = 2.0
 *   minor/major axis: 1.0 (0.5 s) → 0.07 (2.0 s, edge-on) → 1.0 (3.5 s) → flip φ: 0 → 180° over 0.4–3.6 s
 *   long-axis angle: 59° (1.4 s), 91° (2.0 s), 146° (2.9 s)           → in-plane spin ≈ 58°/s, through 90° at 2.0 s
 *   disc radius ≈ 290 px (equivalent-area radius at 3.5 s)
 */
import { PALETTES, sdfGlyph } from '../particle-sim.js';

const R = 290;
export const discGlyph = sdfGlyph((x, y) => Math.hypot(x, y) - 1, { bounds: [-1.05, 1.05, -1.05, 1.05], pivot: [0, 0], softEdge: 0.05 });

const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
const FLIGHT = 2.4;                                   // seconds in the air (reference: 4.0 — sped up per feedback)
const T_APEX = FLIGHT / 2, Y_APEX = 440, Y_REST = 912, K = (Y_REST - Y_APEX) / T_APEX ** 2;   // y = Y_APEX + K·(t − T_APEX)²
const IN = 1.1;                                       // particle-in: grains converge into the resting coin, then the first toss
const PAUSE = 2.0, PERIOD = FLIGHT + PAUSE;           // rests flat for 2 s between tosses
const FLIP = [0.1125 * FLIGHT, 0.8875 * FLIGHT];      // within a flight, φ sweeps 0 → π (same fractions as the measured 0.45–3.55 of 4.0)
const SPIN = 58 * Math.PI / 180;                      // rad/s, in-plane
const LIE = 1.05, LIFT = 0.3, DROP = 0.35;            // lying-flat angle (≈60°) and how long it takes to lift off / settle flat
const smooth = t => t * t * (3 - 2 * t);
const flipProfile = τ => { const u = clamp01((τ - FLIP[0]) / (FLIP[1] - FLIP[0])); return Math.PI * (u < 0.15 ? (u / 0.15) ** 2 * 0.15 : u); };

export const COIN_FLIP_PRESET = {
  name: 'coin-flip',
  W: 1546, H: 1538,
  density: 5.0,                       // suite standard (matches the arrows at the same on-screen size)
  grainScale: [0.0022, 0.0026],       // suite standard grain size, as a fraction of W
  timeline: {
    assemble: [0.0, IN],                // particle-in: a wide scatter converges into the coin at rest, before the first toss
    morph:    [2.0, 2.0],               // unused (transform drives everything)
    disperse: [99, 100],                // no particle-out in loop mode: the coin lands, pauses, and tosses again
  },
  loop: { from: IN + PERIOD, to: IN + 2 * PERIOD },   // after the in: cycle toss → land → pause forever (periodic transform, seamless)
  shapes: {
    coin: {
      dir: 1, pivA: [773, 910], pivB: [773, 910], sA: R, sB: R, glyph: discGlyph,
      thickness: 0.17,                  // 17 % of the radius: a clear band edge-on without reading as a chunky token: rim grains + two faces, so edge-on it is a band, not a line
      spray: 330,                       // opening scatter: wide and loose, so the in reads as grains flying in, not a fuzzy disc
      transform(t) {
        const tt = Math.max(0, t - IN);                                                   // at rest during the in
        const n = Math.floor(tt / PERIOD), τ = tt - n * PERIOD, f = Math.min(τ, FLIGHT);  // toss n, time within it
        const settle = τ > FLIGHT ? Math.exp(-(τ - FLIGHT) * 6) * Math.cos((τ - FLIGHT) * 28) * 6 : 0;   // tiny landing bounce
        // lies flat on the surface at rest; lifts off in the first LIFT s of a toss, settles flat in the last DROP s
        const lie = t < IN ? LIE
          : τ >= FLIGHT ? LIE
          : LIE * Math.max(1 - smooth(clamp01(f / LIFT)), smooth(clamp01((f - (FLIGHT - DROP)) / DROP)));
        return {
          x: 778, y: Y_APEX + K * (f - T_APEX) ** 2 + settle,
          rot: SPIN * (n * FLIGHT + f - T_APEX),     // continuous across tosses
          tilt: n * Math.PI + flipProfile(f),        // each toss flips once more: faces alternate
          lie,
        };
      },
      relMin: 0.0, relMax: 0.4, radial: [-90, 520], driftDur: 0.95, driftGrow: 1.3, driftEase: 1.6,
    },
  },
  holdAt: IN + FLIGHT - 0.05,           // hold mode: landed, lying flat
  colors: { ...PALETTES.light, light: '#d6eedc', mid: '#bcd8aa', dark: '#90b47c' },   // measured: pale flat mint, narrow range
  gradient: [0.30, 0.10],
  backShade: 0.93,                      // the landed face reads a little duller than the tossed face
  rimShade: 0.7,                        // the edge is the darkest part of the coin
  disperseColor: 'light',
};

export const description = 'Coin lifts off the surface, flips while spinning, lands flat, rests, goes again.';
export const defaultEnd = 'loop';
