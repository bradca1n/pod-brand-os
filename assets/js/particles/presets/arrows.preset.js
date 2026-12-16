/** arrows — the original "two arrowheads" icon. Its preset lives inside particle-sim.js (it is the sim's default);
 *  this file exists so every icon is addressed the same way. */
import { ARROWS_PRESET } from '../particle-sim.js';
export const ARROWS_ICON_PRESET = { ...ARROWS_PRESET };
export const description = 'Two arrowheads condense, trade size, disperse up-left.';
export const defaultEnd = 'loop';
