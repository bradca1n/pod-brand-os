/**
 * particle-logo.js — WEB HOST for the "two arrowheads" particle icon: Canvas 2D renderer + timing + public API.
 * All of the motion lives in particle-sim.js (pure JS, no DOM). This file only draws what the sim emits,
 * so a React Native (Skia) host is a drop-in sibling that consumes the same buffer — see PARTICLE-ICON-PROCESS.md §11.
 *
 * Usage:
 *   import { mountParticleLogo, PALETTES } from './particle-logo.js';
 *   const anim = mountParticleLogo(document.querySelector('#logo'), { end: 'loop' });   // or end: 'hold'
 *   // dark mode: mountParticleLogo(el, { colors: PALETTES.dark })
 *   anim.play(); anim.pause(); anim.restart(); anim.seek(sec); anim.destroy();
 */
import { createParticleSim, PALETTES, STRIDE, ARROWS_PRESET } from './particle-sim.js';
export { PALETTES, ARROWS_PRESET };

export function mountParticleLogo(canvas, opts = {}) {
  const o = Object.assign({
    end: 'loop',             // 'loop'  = disperse, fade, restart (see loopPause)
                             // 'hold'  = play assembly + size trade, then settle on the final full form
    loopPause: 0.6,          // seconds of empty canvas between loops (end: 'loop' only)
    holdAt: null,            // seconds: the moment the final form is complete (end: 'hold' only); null = preset's value
    idle: true,              // keep the subtle breathing / flow drift alive while held
    speed: 1,                // 1 = original timing (~3.2s)
    background: null,        // e.g. '#fff' to paint a bg, null = transparent
    renderer: 'auto',        // 'rect'   = one fillRect per particle (simplest; GPU-backed canvas handles it well)
                             // 'pixels' = composite into an ImageData buffer, one putImageData per frame
                             //            (no per-particle state changes; wins on software rasterisers / low-end Android)
                             // 'auto'   = time both on the first frames and keep the faster one
    // sim options (passed through): preset (default ARROWS_PRESET), count, edgeFade, colors, glyph, shapes
  }, opts);

  const simOpts = {};
  for (const k of ['preset', 'count', 'edgeFade', 'colors', 'glyph', 'shapes']) if (o[k] !== undefined) simOpts[k] = o[k];
  const sim = createParticleSim(simOpts);
  const { W, H } = sim;
  const END = sim.duration;
  const HOLD = Math.min(o.holdAt ?? sim.holdAt, sim.holdAt);   // never let the hold point run into the dispersal
  const buf = new Float32Array(sim.count * STRIDE);
  const ctx = canvas.getContext('2d');

  // ---- sizing ----
  let dpr = 1, scale = 1, offX = 0, offY = 0;
  let lastT = 0, lastTa = 0, ready = false;
  function resize() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = Math.max(1, rect.width), ch = Math.max(1, rect.height);
    const pw = Math.round(cw * dpr), ph = Math.round(ch * dpr);
    const changed = pw !== canvas.width || ph !== canvas.height;
    if (changed) { canvas.width = pw; canvas.height = ph; }   // assigning width clears the canvas — only do it when needed
    scale = Math.min(cw / W, ch / H);
    offX = (cw - W * scale) / 2; offY = (ch - H * scale) / 2;
    if (changed && ready) frame(lastT, lastTa);               // repaint the current frame at the new size
  }
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  ro ? ro.observe(canvas) : window.addEventListener('resize', resize);
  resize();

  // ---- renderers: both take the sim buffer and paint it ----
  function drawRects(n) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (o.background) { ctx.fillStyle = o.background; ctx.fillRect(0, 0, canvas.width, canvas.height); }
    ctx.setTransform(dpr * scale, 0, 0, dpr * scale, offX * dpr, offY * dpr);
    for (let i = 0; i < n * STRIDE; i += STRIDE) {
      const size = buf[i + 2];
      ctx.globalAlpha = buf[i + 3];
      ctx.fillStyle = `rgb(${buf[i + 4] | 0},${buf[i + 5] | 0},${buf[i + 6] | 0})`;
      ctx.fillRect(buf[i] - size / 2, buf[i + 1] - size / 2, size, size);
    }
    ctx.globalAlpha = 1;
  }
  let img = null, bg = null;
  function drawPixels(n) {
    const cw = canvas.width, ch = canvas.height;
    if (!img || img.width !== cw || img.height !== ch) {
      img = ctx.createImageData(cw, ch);
      bg = null;
      if (o.background) {          // parse once via a 1×1 fill
        const c1 = document.createElement('canvas'); c1.width = c1.height = 1;
        const g = c1.getContext('2d'); g.fillStyle = o.background; g.fillRect(0, 0, 1, 1);
        bg = g.getImageData(0, 0, 1, 1).data;
      }
    }
    const d = img.data;
    if (bg) { for (let i = 0; i < d.length; i += 4) { d[i] = bg[0]; d[i + 1] = bg[1]; d[i + 2] = bg[2]; d[i + 3] = bg[3]; } }
    else d.fill(0);
    const k = dpr * scale, ox = offX * dpr, oy = offY * dpr;
    for (let i = 0; i < n * STRIDE; i += STRIDE) {
      const size = buf[i + 2] * k, a = buf[i + 3];
      const x0 = Math.max(0, Math.round((buf[i] - buf[i + 2] / 2) * k + ox));
      const y0 = Math.max(0, Math.round((buf[i + 1] - buf[i + 2] / 2) * k + oy));
      const x1 = Math.min(cw, Math.round(x0 + size)), y1 = Math.min(ch, Math.round(y0 + size));
      const r = buf[i + 4], g = buf[i + 5], b = buf[i + 6], ia = 1 - a;
      for (let y = y0; y < y1; y++) {
        let p = (y * cw + x0) * 4;
        for (let x = x0; x < x1; x++, p += 4) {   // straight-alpha "over"
          const da = d[p + 3] / 255, na = a + da * ia;
          if (na > 0) {
            const w = a / na, iw = 1 - w;
            d[p] = r * w + d[p] * iw; d[p + 1] = g * w + d[p + 1] * iw; d[p + 2] = b * w + d[p + 2] * iw;
          }
          d[p + 3] = na * 255;
        }
      }
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.putImageData(img, 0, 0);
  }
  // 'auto': on the first drawn frame, time both renderers on a representative mid-animation frame
  // (~40 ms once, on this device, at this canvas size) and commit to the faster one.
  let renderer = o.renderer;
  function chooseRenderer() {
    const scratch = new Float32Array(buf.length);
    const n = sim.step(1.6, 1.6, scratch);
    const time = (fn) => { fn(n); fn(n); const t0 = performance.now(); for (let i = 0; i < 4; i++) fn(n); return performance.now() - t0; };
    const saved = buf.slice(); buf.set(scratch);
    const tr = time(drawRects), tp = time(drawPixels);
    buf.set(saved);
    renderer = tp < tr * 0.8 ? 'pixels' : 'rect';
  }
  function draw(n) {
    if (renderer === 'auto') chooseRenderer();
    renderer === 'pixels' ? drawPixels(n) : drawRects(n);
  }
  function frame(t, ta = t) { lastT = t; lastTa = ta; draw(sim.step(t, ta, buf)); }

  // ---- loop ----
  let raf = 0, start = 0, playing = false, tLast = 0, firstTick = false;
  function tick(now) {
    if (!playing) return;
    // anchor the clock to the first frame actually painted, not to play(): on a cold page the first rAF can land
    // half a second after mount, and an animation that starts from a scatter would otherwise skip its opening
    if (firstTick) { start = now - (tLast / o.speed) * 1000; firstTick = false; }
    let t = ((now - start) / 1000) * o.speed;
    if (o.end === 'hold') {
      tLast = Math.min(t, HOLD);
      frame(tLast, t);
      if (t >= HOLD && !o.idle) { playing = false; return; }   // fully static final frame
    } else if (sim.preset.loop) {
      // preset-defined cycle: after the first pass, keep t inside [from, to] (a periodic transform makes this seamless)
      const L = sim.preset.loop;
      if (t > L.to) { const back = L.to - L.from; start += (back / o.speed) * 1000; t -= back; }
      tLast = t;
      frame(t);
    } else {
      if (t > END + o.loopPause) {
        if (o.loop === false) { playing = false; frame(END); return; }
        start = now; t = 0;
      }
      tLast = t;
      frame(Math.min(t, END));
    }
    raf = requestAnimationFrame(tick);
  }
  const api = {
    play() { if (playing) return api; playing = true; firstTick = true; start = performance.now() - (tLast / o.speed) * 1000; raf = requestAnimationFrame(tick); return api; },
    pause() { playing = false; cancelAnimationFrame(raf); return api; },
    restart() { tLast = 0; start = performance.now(); if (!playing) api.play(); return api; },
    seek(sec) { tLast = sec; frame(Math.min(sec, END)); return api; },
    destroy() { api.pause(); ro ? ro.disconnect() : window.removeEventListener('resize', resize); },
    duration: END,
    holdAt: HOLD,
    sim,
    get renderer() { return renderer; },
    /** Measure step vs draw cost separately (ms per frame, averaged). Handy on-device. */
    profile(frames = 60) {
      let ts = 0, tr = 0, tp = 0, n = 0;
      for (let i = 0; i < frames; i++) {
        const t = 1.5 + i * 0.01, a = performance.now(); n = sim.step(t, t, buf); ts += performance.now() - a;
        const b0 = performance.now(); drawRects(n); tr += performance.now() - b0;
        const c0 = performance.now(); drawPixels(n); tp += performance.now() - c0;
      }
      return { live: n, dpr, canvas: [canvas.width, canvas.height], stepMs: +(ts / frames).toFixed(2), rectMs: +(tr / frames).toFixed(2), pixelsMs: +(tp / frames).toFixed(2) };
    },
  };
  frame(0);
  ready = true;
  return api;
}
