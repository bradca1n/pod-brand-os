/**
 * particle-sim.js — the particle SIMULATION for the "two arrowheads" icon. Pure JavaScript:
 * no DOM, no canvas, no timers. It knows nothing about how it will be drawn.
 *
 *   const sim = createParticleSim({ preset: ARROWS_PRESET, count: 10500, colors: PALETTES.light });
 *   const buf = new Float32Array(sim.count * STRIDE);
 *   const n = sim.step(t, ta, buf);          // fills buf with n live particles: [x, y, size, alpha, r, g, b] × n
 *
 * Hosts (web Canvas 2D, React Native Skia, WebGL, …) only need to draw `n` squares from `buf`.
 *
 * Shapes come from a pluggable glyph source: arrowGlyph() (built-in SDF), sdfGlyph(fn) for any distance
 * function, or alphaGlyph({data,width,height}) for arbitrary artwork rasterised by the host (SVG path, PNG…).
 * Coordinates are in a fixed logical space `sim.W × sim.H` (728 × 730); the host scales to fit.
 *
 * Every icon is a PRESET (see ARROWS_PRESET) consumed by this one shared sim. Motion of the arrows icon (seconds):
 *   0.0–1.1   particles condense from grey clouds into two arrowheads (lower points right, upper points left)
 *   0.9–2.35  the lower-left arrow shrinks toward its tip, the upper-right one grows
 *             from its tip — they trade sizes; neither moves or rotates
 *   2.1–3.3   the (now big) upper arrow dissolves into a pale haze drifting up-left,
 *             the small lower arrow lingers, then everything fades
 * Phases overlap; a slow flow-field drift and breathing keep the grains moving throughout.
 * `t` drives the phases, `ta` drives the ambient motion — a host holding on the final form clamps `t` and lets `ta` run.
 */

/** Floats per particle in the output buffer: x, y, size, alpha, r, g, b (rgb 0–255). */
export const STRIDE = 7;

/** Colour presets. Pass one as `colors`, or override individual keys. */
export const PALETTES = {
  light: {                    // for light backgrounds (matches the reference)
    light: [214, 238, 234],   // pale mint (top-left highlight / dispersed haze)
    mid:   [150, 200, 120],
    dark:  [88, 138, 60],     // olive base
    grey:  [160, 160, 160],   // initial cloud
    char:  [70, 74, 70],      // dense charcoal just before colour arrives
  },
  dark: {                     // for dark backgrounds: the assembly ramp is inverted (dim → bright).
    light: [222, 246, 210],   // lighter than the light-mode set, leaning green/lime, per design review
    mid:   [160, 222, 130],
    dark:  [96, 176, 80],
    grey:  [90, 96, 100],
    char:  [160, 168, 168],
  },
};


// =====================================================================================
// Glyph sources. A glyph is { sample(n, rnd) → [[x, y], …], pivot: [x, y] } in normalised
// local coordinates (roughly −1.4..1.3). `pivot` is the point the shape scales/rotates about.
// =====================================================================================

/** 2-D signed-distance primitives (negative inside). Compose with SDF.union / SDF.sub / SDF.round. */
export const SDF = {
  circle: (x, y, cx, cy, r) => Math.hypot(x - cx, y - cy) - r,
  ellipse: (x, y, cx, cy, rx, ry) => (Math.hypot((x - cx) / rx, (y - cy) / ry) - 1) * Math.min(rx, ry),   // approximate
  box: (x, y, cx, cy, hw, hh) => { const dx = Math.abs(x - cx) - hw, dy = Math.abs(y - cy) - hh; return Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0); },
  roundBox: (x, y, cx, cy, hw, hh, r) => SDF.box(x, y, cx, cy, hw - r, hh - r) - r,
  capsule: (x, y, ax, ay, bx, by, r) => { const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1; const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / l2)); return Math.hypot(x - ax - dx * t, y - ay - dy * t) - r; },
  union: (...d) => Math.min(...d),
  sub: (a, b) => Math.max(a, -b),
  round: (d, r) => d - r,
  /** rotate a point about (cx, cy) by −θ, so an axis-aligned primitive reads as rotated by θ */
  rot: (x, y, cx, cy, θ) => { const c = Math.cos(θ), s = Math.sin(θ), dx = x - cx, dy = y - cy; return [cx + dx * c + dy * s, cy - dx * s + dy * c]; },
};

/** Wrap any signed-distance function (negative inside). `bounds` = [xmin, xmax, ymin, ymax] to sample within. */
export function sdfGlyph(sdf, { bounds = [-1.4, 1.3, -1.3, 1.3], pivot = [0, 0], softEdge = 0.06 } = {}) {
  return {
    pivot,
    /** Effective area in glyph units (acceptance × bounds area), for density-driven grain budgets. Own PRNG: leaves the sim's untouched. */
    area() {
      const [x0, x1, y0, y1] = bounds; let acc = 0; const N = 6000; const r = mulberry32(7);
      for (let i = 0; i < N; i++) { const d = sdf(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0)); if (d < 0) acc += Math.min(1, -d / softEdge + 0.25); }
      return (acc / N) * (x1 - x0) * (y1 - y0);
    },
    sample(n, rnd) {
      const pts = [], [x0, x1, y0, y1] = bounds;
      while (pts.length < n) {
        const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0);
        const d = sdf(x, y);
        if (d < 0 && rnd() < Math.min(1, -d / softEdge + 0.25)) pts.push([x, y]);   // sparser near the edge
      }
      return pts;
    },
  };
}

/** The built-in arrowhead: rounded triangle pointing +x with a concave notch at the back. Pivot = tip. */
export function arrowGlyph() {
  function sdTri(px, py) {
    const v = [[1.05, 0], [-0.7, 0.85], [-0.7, -0.85]];
    let d = Infinity, s = 1;
    for (let i = 0, j = 2; i < 3; j = i++) {
      const ex = v[j][0] - v[i][0], ey = v[j][1] - v[i][1];
      const wx = px - v[i][0], wy = py - v[i][1];
      const t = Math.max(0, Math.min(1, (wx * ex + wy * ey) / (ex * ex + ey * ey)));
      const bx = wx - ex * t, by = wy - ey * t;
      d = Math.min(d, bx * bx + by * by);
      const c1 = wy >= 0, c2 = ey * wx > ex * wy, c3 = wy < ey;
      if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s;
    }
    return s * Math.sqrt(d);
  }
  return sdfGlyph((px, py) => {
    const tri = sdTri(px, py) - 0.22;                 // rounded corners
    const nx = px + 1.3;                              // notch circle at the back
    return Math.max(tri, 0.68 - Math.sqrt(nx * nx + py * py));
  }, { pivot: [1.1, 0] });
}

/**
 * Arbitrary artwork from an alpha bitmap (rasterise your SVG in the host, pass the pixels here — the sim stays platform-free).
 *   data: Uint8ClampedArray | Uint8Array of RGBA (stride 4) or bare alpha (stride 1); width, height in px.
 *   pivot: in normalised coords (the glyph is fitted so its longer side spans −1..1, centred on the bitmap centre).
 *   Alpha is used as sampling probability, so a slightly blurred bitmap gives the soft grainy edge of the reference.
 */
export function alphaGlyph({ data, width, height, pivot = [0, 0], stride = data.length === width * height ? 1 : 4, threshold = 8 }) {
  const k = 2 / Math.max(width, height);   // px → normalised
  return {
    pivot,
    area() { let a = 0; for (let i = stride - 1; i < data.length; i += stride) a += data[i] > threshold ? data[i] / 255 : 0; return a * k * k; },
    sample(n, rnd) {
      const pts = [];
      while (pts.length < n) {
        const x = rnd() * width, y = rnd() * height;
        const a = data[((y | 0) * width + (x | 0)) * stride + (stride - 1)];
        if (a > threshold && rnd() * 255 < a) pts.push([(x - width / 2) * k, (y - height / 2) * k]);
      }
      return pts;
    },
  };
}

function mulberry32(a) {
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

/** Accept [r,g,b] or '#rgb' / '#rrggbb' / 'rgb(r,g,b)'. */
function toRGB(c) {
  if (Array.isArray(c)) return c;
  if (typeof c !== 'string') throw new Error('colour must be [r,g,b] or a hex/rgb string');
  let m = c.trim().match(/^#([0-9a-f]{3})$/i);
  if (m) return [...m[1]].map(h => parseInt(h + h, 16));
  m = c.trim().match(/^#([0-9a-f]{6})/i);
  if (m) return [0, 2, 4].map(i => parseInt(m[1].slice(i, i + 2), 16));
  m = c.match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/i);
  if (m) return [+m[1], +m[2], +m[3]];
  throw new Error('unrecognised colour: ' + c);
}

/**
 * An icon preset = everything that is specific to ONE icon. The sim itself is shared; a new icon is a new
 * preset object, never a copy of this file (the repo's dedup gate would reject the copy anyway).
 *   W, H        logical space the measurements below are in
 *   timeline    phase windows in seconds — they may overlap (they should)
 *   shapes      one entry per shape: dir, pivot A→B, scale A→B, start cloud, release window, dispersal velocity, optional glyph
 *   holdAt      the second at which the final form is complete (hold mode); defaults to the start of disperse
 *   colors      default palette for this icon
 *   gradient    [gy, gx] lighting strength per unit of local offset (top-left light, bottom-right dark)
 *   gradientBase  lighting value at the pivot (default 0.55); lower it when the pivot region should be pale
 *   disperseColor  colour the haze fades toward: 'light' (palette highlight) or any colour
 *
 * Per-shape optional fields beyond the arrows' (see verified-complete preset for an example):
 *   draw: [t0, t1]   the shape is DRAWN along its stroke: a grain whose glyph parameter is u appears at t0 + u·(t1−t0)
 *                    (glyph.sample must return [x, y, u]). Replaces the global assemble stagger for that shape.
 *   settle           seconds a drawn grain takes to fly in and settle (default 0.45)
 *   spray            logical px: drawn grains start from a local scatter around their target instead of the cloud;
 *                    with `cloud` also set, the first grains (u < 0.2) come from the cloud — a burst that becomes a stroke
 *   radial: [min, range]   dispersal flies AWAY from the shape's pivot at this speed (replaces vel's bias)
 *   weight           share of the grain budget (default 1); set ∝ area so every shape has the same density
 *   drawEase         >1 = the stroke sweeps fast first and slows (ease-out); <1 = ease-in; 1 = linear (default)
 *   cloudSpan        for drawn shapes with a cloud: the u-range (default 0.2) whose grains burst out of the cloud
 *   cloudLead        seconds before draw[0] at which cloud grains become visible, hovering in the cloud (default 0.3)
 *   cloudBurst       seconds over which the cloud grains all fly into the stroke at draw[0] (default 0.25)
 *   driftDur         seconds a released grain keeps drifting/fading (default 0.95; ≈ the disperse window)
 *   driftGrow        how much grains swell while drifting (default 0.6 = up to 1.6×); hoverAlpha: cloud-hover alpha (0.4)
 *   driftEase        exponent of the release ease-in (default 3 = slow lift-off; 1.5 = a snappier burst)
 * Preset-level: grainSize: [min, range] logical px (default [1.6, 1.9]) — bigger grains read as a denser stroke.
 *   SUITE STANDARD (so icons match at the same on-screen size whatever their W): density: 4.7 (grains per (W/100)² of
 *   displayed shape area, measured from the glyph) and grainScale: [0.0022, 0.0026] (grain size as a fraction of W).
 *   These reproduce the arrows icon exactly; new presets should use them instead of hand-picked count/grainSize.
 *
 *   transform(t, ta) → { x, y, rot, flipX, flipY, s }   FREE MOTION (tumbles, tosses, spins, paths). When set, it
 *                    replaces pivA/pivB/sA/sB: local → ×(flipX, flipY) → rotate(rot) → ×s → +(x, y). A 3-D coin flip
 *                    about the local vertical is flipX = cos(φ); the back face shows while flipX < 0 (see backShade).
 *                    Lighting is recomputed per frame in screen space so the highlight stays top-left as the shape turns.
 *                    Assembly happens in the shape's moving frame (spray is a local scatter around each grain's target).
 * Preset-level: backShade (default 0.82) darkens a flipped shape's back face; rotation is in radians, screen y down.
 *   rimLight (default 0.35): how strongly a rim is lit by its facing (top-left light, bottom-right dark); rims also carry per-grain speckle.
 *   thickness        (transform shapes) make it a solid: faces at ±thickness/2 plus a rim of grains around the glyph's
 *                    edge. transform returns `tilt` (radians about the local vertical) instead of flipX; the hidden
 *                    face is culled, the rim fades with its facing (band when edge-on, nothing when face-on) and is
 *                    shaded by rimShade (0.72). transform may also return `lie` (radians about the horizontal axis) so a
 *                    landed coin lies flat on the surface, seen from a raised viewpoint. `spin` rotates the projected
 *                    shape in the screen plane afterwards (a tilting ellipse) — `rot` spins the shape about its own normal.
 *   assemble: [t0, t1]  per-shape assembly window (default: the timeline's) — stage several shapes in sequence
 *   rimDensity       (solids) multiplier on the rim's share of grains (default 1) — thick rims seen edge-on want ~1.5–2
 *   densityScale     multiplier on the density-driven budget — the displayed area of a tilted/foreshortened shape is smaller
 *   keepAll          keep every grain while the shape shrinks (a scatter contracting into a ring) instead of shedding
 *                    grains to hold density constant
 * Preset-level: ramp: false disables the grey → charcoal → colour assembly ramp (grains appear in colour);
 *   ramp: { char: 0.4, color: [0.4, 1.0] } retimes it.
 *   clip(x, y, t) → 0..1   per-grain alpha from the grain's final SCREEN position: occlusion (a lid hiding the deck
 *                    under it) or visibility switching (front vs back of a folding panel). 0 culls the grain.
 * Preset-level: loop: { from, to } — in loop mode the host cycles t within this window after the first pass
 *                    (e.g. a coin that lands, pauses and tosses again) instead of dispersing and replaying the in.
 */
export const ARROWS_PRESET = {
  name: 'arrows',
  W: 728, H: 730,
  timeline: {
    assemble: [0.0, 1.1],      // per-particle staggered settle (long, soft tail)
    morph:    [0.9, 2.35],     // size trade — starts while the last particles are still settling
    disperse: [2.1, 3.3],      // release begins gently before the trade has fully finished
  },
  shapes: {
    // dir: +1 = tip points right, -1 = tip points left (shape rotated 180°)
    lower: { dir: 1,  pivA: [449, 477], pivB: [488, 477], sA: 150, sB: 86,
             cloud: [230, 470, 120, 90], relMin: 0.55, relMax: 0.95, vel: [-70, -50, 70, 80] },
    upper: { dir: -1, pivA: [362, 252], pivB: [182, 252], sA: 76,  sB: 146,
             cloud: [540, 250, 75, 70],  relMin: 0.0,  relMax: 0.6,  vel: [-150, -100, 110, 110] },
  },
  holdAt: 2.4,
  colors: PALETTES.light,
  gradient: [0.48, 0.06],
  disperseColor: 'light',
};

export function createParticleSim(opts = {}) {
  const P = opts.preset || ARROWS_PRESET;
  const o = Object.assign({
    count: P.count ?? 10500, // total particles, shared between shapes by their `weight`
    edgeFade: 90,            // logical px of soft alpha falloff at the frame edges so nothing hard-clips (0 = off)
    colors: P.colors,        // or PALETTES.dark, or your own {light, mid, dark, grey, char}; values may be [r,g,b] or '#hex'
    glyph: P.glyph || null,  // default glyph for every shape: arrowGlyph() | alphaGlyph({...}) | sdfGlyph(fn, ...). null = arrowGlyph()
    shapes: null,            // per-shape overrides merged into the preset's shapes, e.g. { upper: { glyph: alphaGlyph(...) } }
  }, opts);
  o.colors = Object.assign({}, PALETTES.light, o.colors);
  for (const k in o.colors) o.colors[k] = toRGB(o.colors[k]);
  const GRAD = P.gradient || [0.48, 0.06];
  const GBASE = P.gradientBase ?? 0.55;                      // where the lighting sits at the pivot (0 = light … 1 = dark)
  const DISP = (!P.disperseColor || P.disperseColor === 'light') ? o.colors.light : toRGB(P.disperseColor);

  const W = P.W, H = P.H;
  const GS = P.grainSize || (P.grainScale ? [P.grainScale[0] * W, P.grainScale[1] * W] : [1.6, 1.9]);
  // ---- timeline ----
  // Phases overlap and blend into one another; there is no static hold anywhere.
  const T = P.timeline;
  const END = T.disperse[1];

  // ---- the two arrows: tip pivot + scale at the start (A) and end (B) of the morph ----
  // Local shape points +x; its tip sits at local x ≈ 1.1. Scaling happens about the tip.
  const SHAPES = {};
  for (const k in P.shapes) SHAPES[k] = Object.assign({}, P.shapes[k], o.shapes && o.shapes[k]);
  const defaultGlyph = o.glyph || arrowGlyph();

  const rnd = mulberry32(1337);
  const gauss = () => (rnd() + rnd() + rnd() + rnd() - 2);

  // ---- helpers ----
  const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
  const easeInOut = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const easeInQuad = t => t * t;
  const easeInCubic = t => t * t * t;
  const easeOutQuint = t => 1 - Math.pow(1 - t, 5);
  const smoother = t => t * t * t * (t * (t * 6 - 15) + 10);
  const smoothstep = t => t * t * (3 - 2 * t);   // quintic smootherstep: zero velocity AND acceleration at both ends
  const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
  const lerp = (a, b, t) => a + (b - a) * t;
  const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
  function grad(g, c) { return g < 0.5 ? mix3(c.light, c.mid, g * 2) : mix3(c.mid, c.dark, (g - 0.5) * 2); }

  // ---- build particles ----
  const parts = [];
  // grain budget per shape: either `count` split by `weight`, or — the suite standard — `density` = grains per
  // (W/100)² of displayed shape area, so every icon reads the same at the same on-screen size regardless of W
  const wSum = Object.values(SHAPES).reduce((a, S) => a + (S.weight ?? 1), 0);
  const budget = {};
  for (const k in SHAPES) {
    const S = SHAPES[k], glyph = S.glyph || defaultGlyph;
    if (P.density) {
      const sRef = S.keepAll ? S.sB : Math.max(S.sA, S.sB);                    // a contracting shape budgets on its final size
      const areaPx = glyph.area() * sRef ** 2;                                 // displayed shape area, logical px²
      let n = P.density * areaPx / (W / 100) ** 2 * (S.densityScale ?? 1);    // densityScale: e.g. 0.26 for a disc seen at 75°
      if (S.thickness) n *= 1 + Math.min(0.6, 2 * S.thickness / (1 + 2 * S.thickness) * (S.rimDensity ?? 1));   // rim grains on top of the face
      budget[k] = Math.round(n);
    } else budget[k] = Math.round(o.count * (S.weight ?? 1) / wSum);
  }
  for (const key of Object.keys(SHAPES)) {
    const S = SHAPES[key];
    const glyph = S.glyph || defaultGlyph;
    const per = budget[key];
    for (const [lx, ly, u = 0] of glyph.sample(per, rnd)) {
      // screen-space offset from the pivot (accounts for the shape's direction)
      const ox = S.dir * (lx - glyph.pivot[0]), oy = S.dir * (ly - glyph.pivot[1]);
      // lit from the top-left: top is pale, bottom is dark
      const gj = (rnd() - 0.5) * 0.22;
      const g = clamp01(GBASE + oy * GRAD[0] + ox * GRAD[1] + gj);
      // where this grain starts: the shape's cloud, or (drawn shapes) a local spray around its target
      const tx = S.pivA[0] + S.sA * ox, ty = S.pivA[1] + S.sA * oy;
      let sx, sy;
      if (S.draw && S.spray) {
        sx = tx + gauss() * S.spray; sy = ty + gauss() * S.spray;
        if (S.cloud) {                                 // grains within cloudSpan start IN the cloud (later ones a little
          const k = 0.35 * smoothstep(clamp01(u / (S.cloudSpan ?? 0.2)));   // closer to their target); the rest just settle in
          if (u < (S.cloudSpan ?? 0.2)) { sx = lerp(S.cloud[0] + gauss() * S.cloud[2], sx, k); sy = lerp(S.cloud[1] + gauss() * S.cloud[3], sy, k); }
        }
      } else if (S.cloud) { sx = S.cloud[0] + gauss() * S.cloud[2]; sy = S.cloud[1] + gauss() * S.cloud[3]; }
      else { sx = tx + gauss() * (S.spray || 0); sy = ty + gauss() * (S.spray || 0); }
      // dispersal velocity: biased random, or radial away from the pivot
      let vx, vy;
      if (S.radial) {
        const dx = ox, dy = oy, len = Math.hypot(dx, dy) || 1, spd = S.radial[0] + rnd() * S.radial[1];
        vx = dx / len * spd + (rnd() - 0.5) * spd * 0.4; vy = dy / len * spd + (rnd() - 0.5) * spd * 0.4;
      } else {
        const V = S.vel || [0, 0, 60, 60];
        const th = rnd() * Math.PI * 2, spd = V[2] + rnd() * V[3];
        vx = V[0] + Math.cos(th) * spd; vy = V[1] + Math.sin(th) * spd;
      }
      let lz = 0, rim = false, lxx = ox, lyy = oy;
      if (S.transform) {                              // start offsets in LOCAL units so the cloud travels with the shape
        if (S.thickness) {
          // solid: a share of grains (∝ rim area / face area; unit disc → 2h) forms the rim. Low-discrepancy
          // assignment from the grain index so the PRNG sequence (and every other icon) is untouched.
          const h = S.thickness, rimFrac = Math.min(0.6, 2 * h / (1 + 2 * h) * (S.rimDensity ?? 1));
          // per-grain hashes of the index (NOT the shared PRNG, which would re-seed every other icon). Low-discrepancy
          // sequences were tried first and left a visible lattice on the rim; hashes give an even, unstructured spread.
          const hsh = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
          const q2 = hsh(parts.length, 1), ang = hsh(parts.length, 2) * Math.PI * 2;
          if (q2 < rimFrac) { rim = true; lxx = Math.cos(ang); lyy = Math.sin(ang); lz = (q2 / rimFrac - 0.5) * h; }
          else lz = h / 2;
        }
        sx = gauss() * (S.spray || 0); sy = gauss() * (S.spray || 0);   // SCREEN-space start offset (px): a tilted/flattened
      }                                                                  // shape still assembles from an isotropic cloud
      parts.push({
        S, lx: lxx, ly: lyy, lz, rim, u,
        q: rnd(),                                    // area-fraction threshold (which particles exist at a given scale)
        rgb: grad(g, o.colors), gj,
        sx, sy,
        delay: rnd() * 0.45,
        jit: rnd() * Math.PI * 2,
        rel: S.relMin + rnd() * (S.relMax - S.relMin),   // release time offset in the disperse phase
        vx, vy,
        size: GS[0] + rnd() * GS[1],
      });
    }
  }

  /** Advance to time `t` (phases) / `ta` (ambient). Writes live particles into `out`; returns their count. */
  function step(t, ta, out) {
    if (ta === undefined) ta = t;
    const C = o.colors;
    const mDur = T.morph[1] - T.morph[0];
    const m = mDur > 0 ? smoother(clamp01((t - T.morph[0]) / mDur)) : (t >= T.morph[0] ? 1 : 0);   // 0 = layout A, 1 = layout B
    const RM = P.ramp === false ? null : (P.ramp || { char: 0.4, color: [0.4, 1.0] });
    const kCol = RM ? smoother(clamp01((t - RM.color[0]) / (RM.color[1] - RM.color[0]))) : 1;   // charcoal → colour
    const kChar = RM ? smoother(clamp01(t / RM.char)) : 1;                                        // grey → charcoal
    const kEnd = smoother(clamp01((t - (END - 0.35)) / 0.35));                       // final fade
    const preCol = mix3(mix3(C.grey, C.char, kChar), [0, 0, 0], 0);                  // base of the assembly ramp
    let n = 0;

    for (const p of parts) {
      const S = p.S;
      let x, y, s, alpha, size = p.size;
      let r, g, b;
      if (S.transform) {
        // FREE MOTION: assemble in the local frame, then apply the shape's transform for this instant
        const X = S.transform(t, ta);
        s = X.s ?? S.sA;
        const A = S.assemble || T.assemble;
        const ua = clamp01((t - A[0] - p.delay) / (A[1] - A[0] - p.delay));
        if (ua <= 0 && S.assemble) continue;                              // staged shape: not yet started
        const e = easeOutQuint(ua);
        let flipX = X.flipX ?? 1, shade = 1;
        let lx = p.lx, ly = p.ly * (X.flipY ?? 1);
        let rx, ry, rimA = 1;
        if (S.thickness && X.tilt !== undefined) {
          // 3-D solid: flip about the local vertical (φ), spin in the screen plane (rot), then `lie` about the
          // horizontal axis (ψ: 0 = face to viewer, ~1 rad = lying flat seen from a raised viewpoint).
          const cφ = Math.cos(X.tilt), sφ = Math.sin(X.tilt), ψ = X.lie || 0, cψ = Math.cos(ψ), sψ = Math.sin(ψ);
          const front = cφ * cψ >= 0;                                                   // which face is toward the viewer
          const z = p.rim ? p.lz : (front ? p.lz : -p.lz);
          const x1 = lx * cφ + z * sφ, z1 = -lx * sφ + z * cφ;                             // after the flip
          const c = Math.cos(X.rot || 0), sn = Math.sin(X.rot || 0);
          const x2 = x1 * c - ly * sn, y2 = x1 * sn + ly * c;                             // after the spin
          rx = x2; ry = y2 * cψ - z1 * sψ;                                                // after lying down (projection)
          if (p.rim) {
            // rim visibility follows its true facing: n = (x cφ, y, −x sφ) → spin → lie; z-component toward the viewer.
            // Fades to nothing as the rim turns edge-on to the viewer (no hairline at rest), full band when the coin is edge-on.
            const nx = p.lx * cφ, ny = p.ly, nz = -p.lx * sφ;
            const nyr = nx * sn + ny * c;
            const nzv = nyr * sψ + nz * cψ;
            if (nzv <= 0) continue;
            rimA = Math.min(1, nzv / 0.35);
            // rim lighting: the side facing the top-left highlight is lighter, the far side darker, plus per-grain speckle
            const nxr = nx * c - ny * sn;
            const lightDot = (-nxr - nyr) * 0.7071;                                        // +1 facing top-left … −1 facing bottom-right
            const RL = P.rimLight ?? 0.35;
            shade = (P.rimShade ?? 0.72) * (1 + RL * lightDot + p.gj * 1.2);
          } else if (!front) shade = P.backShade ?? 0.82;
          flipX = 1;
        } else {
          lx *= flipX;
          const c = Math.cos(X.rot || 0), sn = Math.sin(X.rot || 0);
          rx = lx * c - ly * sn; ry = lx * sn + ly * c;                                   // screen-space offset (unit scale)
        }
        if (X.spin) {                                                    // screen-space rotation after projection
          const cs = Math.cos(X.spin), ss = Math.sin(X.spin), tx = rx * cs - ry * ss; ry = rx * ss + ry * cs; rx = tx;
        }
        x = X.x + s * rx + p.sx * (1 - e); y = X.y + s * ry + p.sy * (1 - e);   // fly in from the screen-space scatter
        alpha = rimA;
        // lighting in screen space, per frame; darker on the back face / rim
        const gg = clamp01(GBASE + ry * GRAD[0] + rx * GRAD[1] + p.gj);
        const col = grad(gg, o.colors);
        const back = shade * ((flipX * (X.flipY ?? 1)) < 0 ? (P.backShade ?? 0.82) : 1);
        r = col[0] * back; g = col[1] * back; b = col[2] * back;
        if (ua < 1) { alpha *= lerp(0.2, 1, easeOutCubic(clamp01(ua * 1.5))); size = p.size * lerp(1.5, 1, e); }
        const rr = lerp(preCol[0], r, kCol), gg2 = lerp(preCol[1], g, kCol), bb = lerp(preCol[2], b, kCol);
        r = rr; g = gg2; b = bb;
        x += (Math.sin(y * 0.021 + ta * 1.4 + p.jit) + Math.sin(x * 0.013 - ta * 0.9)) * 1.6;
        y += (Math.cos(x * 0.019 - ta * 1.1 + p.jit) + Math.sin(y * 0.011 + ta * 0.8)) * 1.6;
        const d = clamp01((t - T.disperse[0] - p.rel) / (S.driftDur || 0.95));
        if (d > 0) {
          const ed = Math.pow(d, S.driftEase ?? 3);
          let vx = p.vx, vy = p.vy;
          if (S.radial) {                                   // radial in SCREEN space, from where the grain is now
            const dx = x - X.x, dy = y - X.y, len = Math.hypot(dx, dy) || 1;
            const spd = S.radial[0] + p.q * S.radial[1];
            vx = dx / len * spd + Math.cos(p.jit * 3) * spd * 0.3; vy = dy / len * spd + Math.sin(p.jit * 3) * spd * 0.3;
          }
          x += vx * ed + Math.sin(ta * 5 + p.jit) * 9 * d;
          y += vy * ed + Math.cos(ta * 4 + p.jit) * 9 * d;
          const k = smoother(clamp01(d * 1.25));
          r = lerp(r, DISP[0], k); g = lerp(g, DISP[1], k); b = lerp(b, DISP[2], k);
          alpha *= 1 - easeInQuad(clamp01((d - 0.25) / 0.75));
          size = p.size * (1 + d * (S.driftGrow ?? 0.6));
        }
        if (S.clip) { const c = S.clip(x, y, t); if (c <= 0) continue; alpha *= c; }   // per-shape occlusion / visibility
        if (S.clip) { const c = S.clip(x, y, t); if (c <= 0) continue; alpha *= c; }   // per-shape occlusion / visibility
      alpha *= 1 - kEnd;
        if (o.edgeFade > 0) {
          const e2 = Math.min(Math.min(x, W - x), Math.min(y, H - y)) / o.edgeFade;
          if (e2 <= 0) continue;
          if (e2 < 1) alpha *= e2 * e2 * (3 - 2 * e2);
        }
        if (alpha <= 0.01) continue;
        const i = n * STRIDE;
        out[i] = x; out[i + 1] = y; out[i + 2] = size; out[i + 3] = alpha;
        out[i + 4] = r; out[i + 5] = g; out[i + 6] = b;
        n++;
        continue;
      }
      // slow "breathing" so the shapes never sit perfectly still
      const breathe = 1 + 0.012 * Math.sin(ta * 2.1 + S.dir * 1.3);
      s = lerp(S.sA, S.sB, m) * breathe;
      // whole-shape drift, very slow and small
      const px = lerp(S.pivA[0], S.pivB[0], m) + Math.sin(ta * 0.9 + S.dir) * 4;
      const py = lerp(S.pivA[1], S.pivB[1], m) + Math.cos(ta * 0.7 + S.dir * 2) * 3;
      // which particles exist at this scale (keeps density constant as the arrow grows/shrinks)
      const f = S.keepAll ? 1 : (s * s) / (Math.max(S.sA, S.sB) ** 2);
      const vis = clamp01((f - p.q) / 0.12);
      if (vis <= 0) continue;

      x = px + s * p.lx; y = py + s * p.ly;
      // flow-field drift: gentle, continuous internal circulation of the grains
      const fl = 1 - clamp01((t - T.disperse[0] - p.rel) / 0.3);   // fades out once a grain is released
      x += (Math.sin(y * 0.021 + ta * 1.4 + p.jit) + Math.sin(x * 0.013 - ta * 0.9)) * 1.6 * fl;
      y += (Math.cos(x * 0.019 - ta * 1.1 + p.jit) + Math.sin(y * 0.011 + ta * 0.8)) * 1.6 * fl;

      alpha = vis;

      // ASSEMBLE: drawn shapes appear along their stroke parameter; others use the global staggered window
      let u;
      let hover = false;
      if (S.draw) {
        // sweep position → time: invert the ease so a grain at u appears when the sweep reaches it
        const k = S.drawEase || 1, tau = k === 1 ? p.u : 1 - Math.pow(1 - p.u, 1 / k);
        const fromCloud = S.cloud && p.u < (S.cloudSpan ?? 0.2);
        // cloud grains become the first stretch of the stroke TOGETHER (a fuzzy whole that then sharpens),
        // spread only by cloudBurst seconds; the rest of the stroke follows the sweep
        const t0 = fromCloud ? S.draw[0] + p.q * (S.cloudBurst ?? 0.25) : S.draw[0] + tau * (S.draw[1] - S.draw[0]);
        u = clamp01((t - t0) / (S.settle || 0.45));
        if (u <= 0) {
          // cloud grains are visible early, hovering loosely in the cloud until they burst into the stroke
          const lead = S.cloudLead ?? 0.3;
          if (!fromCloud || lead <= 0 || t < S.draw[0] - lead) continue;   // cloudLead 0 = no hover phase at all
          hover = true;
        }
      } else {
        const A = S.assemble || T.assemble;
        u = clamp01((t - A[0] - p.delay) / (A[1] - A[0] - p.delay));
        if (u <= 0 && S.assemble) continue;                               // staged shape: not yet started
      }
      if (u < 1) {
        const e = easeOutQuint(u);
        x = lerp(p.sx, x, e); y = lerp(p.sy, y, e);
        alpha *= lerp(hover ? (S.hoverAlpha ?? 0.4) : 0.2, 1, easeOutCubic(clamp01(u * 1.5)));
        size = p.size * lerp(1.5, 1, e);
        if (hover) {
          // particle-in: hovering grains converge from a wide scatter into the cloud over cloudLead, then boil gently
          const lead = S.cloudLead ?? 0.3, tVis = S.draw[0] - lead;
          const hp = easeOutCubic(clamp01((t - tVis) / Math.max(lead, 0.01)));
          const wide = (S.cloud ? Math.max(S.cloud[2], S.cloud[3]) : 60) * (1.2 + 1.6 * p.q);   // from randoms already drawn
          x += Math.cos(p.jit) * wide * (1 - hp) + Math.sin(ta * 3 + p.jit) * 9;
          y += Math.sin(p.jit) * wide * (1 - hp) + Math.cos(ta * 2.5 + p.jit) * 9;
          alpha *= lerp(0.5, 1, hp); size *= lerp(1.4, 1, hp);
        }
      }
      r = lerp(preCol[0], p.rgb[0], kCol); g = lerp(preCol[1], p.rgb[1], kCol); b = lerp(preCol[2], p.rgb[2], kCol);

      // shrinking arrow: grains that drop out drift outward as they fade
      if (vis < 1) { x += p.lx * 16 * (1 - vis); y += p.ly * 16 * (1 - vis); }

      // DISPERSE: cubic ease-in so the release starts imperceptibly, then accelerates
      const d = clamp01((t - T.disperse[0] - p.rel) / (S.driftDur || 0.95));
      if (d > 0) {
        const e = Math.pow(d, S.driftEase ?? 3);
        x += p.vx * e + Math.sin(ta * 5 + p.jit) * 9 * d;
        y += p.vy * e + Math.cos(ta * 4 + p.jit) * 9 * d;
        const k = smoother(clamp01(d * 1.25));
        r = lerp(r, DISP[0], k); g = lerp(g, DISP[1], k); b = lerp(b, DISP[2], k);
        alpha *= 1 - easeInQuad(clamp01((d - 0.25) / 0.75));
        size = p.size * (1 + d * (S.driftGrow ?? 0.6));
      }

      alpha *= 1 - kEnd;
      // soft falloff toward the frame edges: the haze dissolves instead of being clipped by the bounding box
      if (o.edgeFade > 0) {
        const ef = o.edgeFade;
        const e = Math.min(Math.min(x, W - x), Math.min(y, H - y)) / ef;
        if (e <= 0) continue;
        if (e < 1) alpha *= e * e * (3 - 2 * e);
      }
      if (alpha <= 0.01) continue;
      const i = n * STRIDE;
      out[i] = x; out[i + 1] = y; out[i + 2] = size; out[i + 3] = alpha;
      out[i + 4] = r; out[i + 5] = g; out[i + 6] = b;
      n++;
    }
    return n;
  }

  return {
    W, H,
    count: parts.length,
    duration: END,                 // seconds; the frame is empty after this
    holdAt: Math.min(P.holdAt ?? T.disperse[0], T.disperse[0]),   // never past the first release
    timeline: T,
    preset: P,
    step,
  };
}
