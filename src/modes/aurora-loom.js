/**
 * Origin — Aurora loom (Canvas2D, zero dependencies).
 *
 * The polar night is a loom. Vertical aurora curtains hang like warp threads;
 * horizontal weft shuttles race across them and knots of light ignite where
 * warp meets weft. The weaving converges: every knot springs onto the whale
 * silhouette, stitched from luminous filaments with a brighter woven contour.
 * A solar-wind gust sweeps left to right, the whole weave flares once, and the
 * threads unravel upward into the sky while the curtains dim.
 *
 * Choreography (seconds):
 *   0.0–0.6  warp curtains rise over the polar night, knots wait on the warp
 *   0.6–1.5  weft shuttles cross; knots ride the lanes, igniting at crossings
 *   1.5–2.4  springs lock every knot onto the whale, filament links tighten
 *   2.4–3.0  the woven whale holds, breathing gently
 *   3.0–3.7  solar gust: one brightness wave sweeps left -> right
 *   3.7–4.6  threads loosen and stream upward; finish() runs the last lift
 */

import { clamp, easeInOutCubic, easeOutCubic, random, smoothstep, springStep } from '../core/particles.js';
import { createGlowSprite } from '../core/whale.js';
import { resolvePalette, rgba, mixColor } from '../core/palette.js';

export const meta = {
  id: 'aurora-loom',
  title: 'Aurora loom',
  description:
    'Aurora warp curtains sway while weft shuttles weave knots of light into a whale; a solar gust flares the weave and unravels it into the sky.',
  duration: 4.6,
  hold: false,
  holdUntil: 4.6,
  interactive: true,
};

const TAU = Math.PI * 2;
const WEFT_START = 0.6;
const LOCK_START = 1.5;
const LOCK_END = 2.4;
const GUST_AT = 3.0;
const GUST_SPAN = 0.7; // wavefront crosses the screen in this time
const UNRAVEL_AT = 3.7;
const EXIT_DURATION = 0.6;
const REDUCED_EXIT = 0.26;
const POINTER_RADIUS = 80;
const MAX_LINKS = 600;
const CURTAIN_COUNT = 6;

// Palette roles map to the original green, teal, violet and derived ice light.

function layoutFor(width, height) {
  const scale = Math.min((width * 0.56) / 24, (height * 0.58) / 18);
  return { scale, x: width * 0.5 - 12 * scale, y: height * 0.5 - 9 * scale };
}

function sourcePoint(logo, index) {
  const points = logo && logo.points;
  if (!points || !points.length) {
    const angle = (index / 48) * TAU;
    return { x: 12 + Math.cos(angle) * 9, y: 9 + Math.sin(angle) * 5, edge: 0 };
  }
  return points[index % points.length];
}

/** Pre-rendered surface on the canvas's own document; null without one (tests). */
function makeSurface(canvas, w, h) {
  const doc = canvas.ownerDocument || (typeof document !== 'undefined' ? document : null);
  const surface = doc && doc.createElement ? doc.createElement('canvas') : null;
  if (!surface || !surface.getContext) return null;
  surface.width = Math.max(1, Math.round(w));
  surface.height = Math.max(1, Math.round(h));
  return surface;
}

/**
 * One aurora curtain: a vertical linear-gradient strip (green -> teal ->
 * violet), soft-edged horizontally, baked once per resize. Drawn later with
 * translate/scale only — the sway never re-rasterizes anything.
 */
function makeCurtain(canvas, w, h, variant, palette) {
  const surface = makeSurface(canvas, w, h);
  if (!surface) return null;
  const sctx = surface.getContext('2d');
  if (!sctx) return null;
  const grad = sctx.createLinearGradient(0, 0, 0, h);
  if (variant === 0) {
    grad.addColorStop(0, rgba(palette.primary, 0));
    grad.addColorStop(0.22, rgba(palette.primary, 0.55));
    grad.addColorStop(0.55, rgba(palette.secondary, 0.34));
    grad.addColorStop(0.82, rgba(palette.accent, 0.2));
    grad.addColorStop(1, rgba(palette.accent, 0));
  } else if (variant === 1) {
    grad.addColorStop(0, rgba(palette.secondary, 0));
    grad.addColorStop(0.26, rgba(palette.secondary, 0.5));
    grad.addColorStop(0.6, rgba(palette.primary, 0.3));
    grad.addColorStop(0.86, rgba(palette.accent, 0.22));
    grad.addColorStop(1, rgba(palette.accent, 0));
  } else {
    grad.addColorStop(0, rgba(palette.accent, 0));
    grad.addColorStop(0.3, rgba(palette.accent, 0.42));
    grad.addColorStop(0.62, rgba(palette.secondary, 0.3));
    grad.addColorStop(0.88, rgba(palette.primary, 0.18));
    grad.addColorStop(1, rgba(palette.primary, 0));
  }
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, w, h);
  // Soft horizontal edges: erase toward both sides with destination-out so
  // the strip reads as a curtain of light, not a rectangle.
  sctx.globalCompositeOperation = 'destination-out';
  const edge = sctx.createLinearGradient(0, 0, w, 0);
  edge.addColorStop(0, 'rgba(0,0,0,1)');
  edge.addColorStop(0.28, 'rgba(0,0,0,0)');
  edge.addColorStop(0.72, 'rgba(0,0,0,0)');
  edge.addColorStop(1, 'rgba(0,0,0,1)');
  sctx.fillStyle = edge;
  sctx.fillRect(0, 0, w, h);
  return surface;
}

/** Weft shuttle streak: a thin horizontal light thread with a bright head. */
function makeShuttle(canvas, w, h, palette) {
  const surface = makeSurface(canvas, w, h);
  if (!surface) return null;
  const sctx = surface.getContext('2d');
  if (!sctx) return null;
  const grad = sctx.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0, rgba(palette.secondary, 0));
  grad.addColorStop(0.55, rgba(palette.secondary, 0.28));
  grad.addColorStop(0.9, rgba(palette.highlight, 0.75));
  grad.addColorStop(1, rgba(palette.highlight, 0));
  sctx.fillStyle = grad;
  const mid = h / 2;
  sctx.fillRect(0, mid - h * 0.16, w, h * 0.32);
  return surface;
}

export function createRenderer(canvas, options = {}) {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) throw new Error('Aurora loom requires a Canvas2D context');
  const palette = resolvePalette(meta.id, options.palette);

  const rand = random(options.seed ?? 0xa07a);
  const reducedMotion = Boolean(options.reducedMotion);
  const particleScale = clamp(options.particleScale ?? 1, 0.4, 2);
  // ~2400 knots at scale 1; hard cap keeps the Canvas2D budget at scale 2.
  const count = Math.min(3500, Math.round(2400 * particleScale));

  let width = Math.max(1, options.width || canvas.clientWidth || 1);
  let height = Math.max(1, options.height || canvas.clientHeight || 1);
  let dpr = clamp(options.dpr || 1, 1, 2.5);
  let lastSeconds = 0;
  let exit = null;
  let disposed = false;
  let particles = [];
  let stars = [];
  let curtains = [];
  let links = [];
  let backdrop = null;
  let backdropGradient = null;
  let shuttleSprite = null;

  const sprites = {
    green: createGlowSprite(palette.primary, 48),
    teal: createGlowSprite(palette.secondary, 48),
    violet: createGlowSprite(palette.accent, 48),
    ice: createGlowSprite(palette.highlight, 48),
  };

  function rebuildSurfaces() {
    // Polar night: #020608 top -> #010304 base, baked once per resize.
    backdropGradient = null;
    backdrop = makeSurface(canvas, width, height);
    if (backdrop) {
      const bg = backdrop.getContext('2d');
      if (bg) {
        const grad = bg.createLinearGradient(0, 0, 0, height);
        grad.addColorStop(0, palette.background);
        grad.addColorStop(0.6, mixColor(palette.background, '#000000', 0.2));
        grad.addColorStop(1, palette.backgroundDeep);
        bg.fillStyle = grad;
        bg.fillRect(0, 0, width, height);
      } else {
        backdrop = null;
      }
    }
    if (!backdrop) {
      backdropGradient = ctx.createLinearGradient(0, 0, 0, height);
      backdropGradient.addColorStop(0, palette.background);
      backdropGradient.addColorStop(0.6, mixColor(palette.background, '#000000', 0.2));
      backdropGradient.addColorStop(1, palette.backgroundDeep);
    }

    const stripW = Math.max(40, Math.round(width * 0.16));
    const stripH = Math.max(64, Math.round(height * 1.06));
    curtains = Array.from({ length: CURTAIN_COUNT }, (_, i) => ({
      sprite: makeCurtain(canvas, stripW, stripH, i % 3, palette),
      u: 0.08 + (i / (CURTAIN_COUNT - 1)) * 0.84 + (rand() - 0.5) * 0.04,
      w: stripW * (0.75 + rand() * 0.6),
      phase: rand() * TAU,
      rate: 0.35 + rand() * 0.3,
      amp: 0.012 + rand() * 0.014,
      alpha: 0.16 + rand() * 0.1,
    }));
    shuttleSprite = makeShuttle(canvas, Math.max(60, Math.round(width * 0.2)), 10, palette);
  }

  function rebuild() {
    const layout = layoutFor(width, height);
    // Six weft lanes spanning the whale's altitude band.
    const laneCount = 6;
    const laneY = (lane) => layout.y + ((lane + 0.5) / laneCount) * 18 * layout.scale;

    particles = Array.from({ length: count }, (_, i) => {
      const source = sourcePoint(options.logo, i);
      const tx = layout.x + source.x * layout.scale + (rand() - 0.5) * 1.2;
      const ty = layout.y + source.y * layout.scale + (rand() - 0.5) * 1.2;
      // Birth: distributed along the curtain x-positions at random heights.
      const curtainU = 0.08 + (Math.floor(rand() * CURTAIN_COUNT) / (CURTAIN_COUNT - 1)) * 0.84;
      const warpX = width * curtainU + (rand() - 0.5) * width * 0.05;
      const warpY = height * (0.08 + rand() * 0.84);
      const lane = Math.floor(rand() * laneCount);
      const dir = lane % 2 === 0 ? 1 : -1;
      const edge = source.edge ? 1 : 0;
      const hue = rand();
      return {
        x: reducedMotion ? tx : warpX,
        y: reducedMotion ? ty : warpY,
        tx,
        ty,
        wx: tx,
        wy: ty,
        vx: 0,
        vy: 0,
        warpX,
        warpY,
        lane,
        laneY: laneY(lane) + (rand() - 0.5) * layout.scale * 1.4,
        dir,
        // Shuttle offset stagger: knots on one lane cross at different times.
        shuttleDelay: rand() * 0.45,
        lockDelay: rand() * 0.35,
        phase: rand() * TAU,
        edge,
        size: (edge ? 0.85 : 0.55) + rand() * (edge ? 1.0 : 0.7),
        sprite: hue > 0.78 ? sprites.violet : hue > 0.42 ? sprites.teal : sprites.green,
        core: edge ? palette.highlight : hue > 0.78 ? mixColor(palette.accent, palette.highlight, 0.35) : hue > 0.42 ? mixColor(palette.secondary, palette.highlight, 0.45) : mixColor(palette.primary, palette.highlight, 0.45),
        lift: 0.75 + rand() * 0.6,
        unravelDelay: rand() * 0.4,
        driftSeed: rand() * TAU,
      };
    });

    // Filament links: nearest weft neighbor precomputed ONCE per rebuild.
    // Sort by lane then target-x so neighbors on the same weft row are
    // adjacent; each particle links to the next one on its lane. No per-frame
    // distance search ever happens.
    const order = particles.slice().sort((a, b) => (a.lane - b.lane) || (a.tx - b.tx));
    links = [];
    const stride = Math.max(1, Math.floor(order.length / MAX_LINKS));
    for (let i = 0; i + 1 < order.length && links.length < MAX_LINKS; i += stride) {
      const a = order[i];
      const b = order[i + 1];
      if (a.lane !== b.lane) continue;
      links.push([a, b]);
    }

    stars = Array.from({ length: Math.round(90 * Math.min(particleScale, 1.4)) }, () => ({
      u: rand(),
      v: rand() * 0.9,
      size: 0.4 + rand() * 1.1,
      phase: rand() * TAU,
      rate: 0.6 + rand() * 1.6,
      alpha: 0.12 + rand() * 0.3,
    }));

    rebuildSurfaces();
  }

  function resize(nextWidth, nextHeight, nextDpr = dpr) {
    width = Math.max(1, nextWidth || 1);
    height = Math.max(1, nextHeight || 1);
    dpr = clamp(nextDpr || 1, 1, 2.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    if (canvas.style) {
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    rebuild();
  }

  /** Solar gust envelope: 0 before the wave, ramps as the front passes x. */
  function gustAt(seconds, x) {
    if (reducedMotion || seconds < GUST_AT) return 0;
    const front = ((seconds - GUST_AT) / GUST_SPAN) * (width * 1.2) - width * 0.1;
    const passed = smoothstep(front - width * 0.18, front, x);
    const settle = 1 - smoothstep(GUST_AT + GUST_SPAN, GUST_AT + GUST_SPAN + 0.5, seconds);
    return passed * (0.35 + 0.65 * settle);
  }

  function paintBackground(seconds) {
    if (backdrop) {
      ctx.drawImage(backdrop, 0, 0, width, height);
    } else {
      ctx.fillStyle = backdropGradient || palette.backgroundDeep;
      ctx.fillRect(0, 0, width, height);
    }
    // Static stars, twinkle by alpha only.
    const fade = exit ? Math.max(0, 1 - exit.progress * 1.1) : 1;
    ctx.save();
    ctx.fillStyle = palette.highlight;
    for (const star of stars) {
      const twinkle = reducedMotion ? 0.8 : 0.55 + 0.45 * Math.sin(seconds * star.rate + star.phase);
      ctx.globalAlpha = clamp(star.alpha * twinkle * fade, 0, 1);
      ctx.fillRect(star.u * width, star.v * height, star.size, star.size);
    }
    ctx.restore();
  }

  function paintCurtains(seconds) {
    const rise = reducedMotion ? 1 : smoothstep(0, 0.6, seconds);
    // Curtains yield to the weave, then dim as the threads leave.
    const yieldToWeave = 1 - smoothstep(LOCK_START, LOCK_END, seconds) * 0.55;
    const unravelDim = reducedMotion ? 1 : 1 - smoothstep(UNRAVEL_AT, meta.duration, seconds) * 0.5;
    const exitDim = exit ? Math.max(0, 1 - exit.progress * 1.35) : 1;
    const strength = rise * yieldToWeave * unravelDim * exitDim;
    if (strength <= 0.01) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const curtain of curtains) {
      if (!curtain.sprite) continue;
      const sway = reducedMotion ? 0 : Math.sin(seconds * curtain.rate + curtain.phase) * width * curtain.amp;
      const breathe = reducedMotion ? 1 : 1 + 0.08 * Math.sin(seconds * 0.5 + curtain.phase * 2);
      const gust = gustAt(seconds, curtain.u * width);
      const w = curtain.w * breathe;
      const h = height * 1.06;
      ctx.globalAlpha = clamp(curtain.alpha * strength * (1 + gust * 0.8), 0, 1);
      // Translate/scale only: the baked strip is never re-rasterized.
      ctx.save();
      ctx.translate(curtain.u * width + sway, -height * 0.03);
      ctx.scale(w / curtain.sprite.width, h / curtain.sprite.height);
      ctx.drawImage(curtain.sprite, -curtain.sprite.width / 2, 0);
      ctx.restore();
    }
    ctx.restore();
  }

  /** Weft shuttles: three visible streaks racing across during the weft phase. */
  function paintShuttles(seconds) {
    if (reducedMotion || !shuttleSprite) return;
    const active = smoothstep(WEFT_START, WEFT_START + 0.2, seconds) *
      (1 - smoothstep(LOCK_START + 0.2, LOCK_END, seconds));
    if (active <= 0.01) return;
    const layout = layoutFor(width, height);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 3; k += 1) {
      const laneT = ((seconds - WEFT_START) * (0.55 + k * 0.17) + k * 0.37) % 1;
      const dir = k % 2 === 0 ? 1 : -1;
      const x = dir === 1 ? laneT * width * 1.2 - width * 0.1 : width * 1.1 - laneT * width * 1.2;
      const y = layout.y + ((k * 2 + 1) / 6) * 18 * layout.scale;
      const w = shuttleSprite.width;
      ctx.globalAlpha = clamp(active * 0.5, 0, 1);
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(dir, 1);
      ctx.drawImage(shuttleSprite, -w, -5, w, 10);
      ctx.restore();
      // Bright head glow at the shuttle tip.
      ctx.globalAlpha = clamp(active * 0.4, 0, 1);
      ctx.drawImage(sprites.ice, x - 9, y - 9, 18, 18);
    }
    ctx.restore();
  }

  /** Deterministic shuttle position for a knot during the weft phase. */
  function shuttleX(particle, seconds) {
    const t = clamp((seconds - WEFT_START - particle.shuttleDelay) / (LOCK_START - WEFT_START), 0, 1);
    const eased = easeInOutCubic(t);
    const from = particle.dir === 1 ? -width * 0.06 : width * 1.06;
    const to = particle.dir === 1 ? width * 1.06 : -width * 0.06;
    return from + (to - from) * eased;
  }

  function paintLinks(seconds, assembly) {
    if (!links.length) return;
    // Filaments show while weaving, tighten as the whale locks, release on exit.
    const appear = smoothstep(WEFT_START + 0.15, LOCK_START, seconds);
    const gone = exit
      ? 1 - smoothstep(0, 0.5, exit.progress)
      : 1 - smoothstep(UNRAVEL_AT, meta.duration, seconds) * 0.8;
    const strength = appear * gone;
    if (strength <= 0.015) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineWidth = 0.55;
    ctx.strokeStyle = rgba(palette.primarySoft, 0.85);
    ctx.globalAlpha = clamp(strength * (0.05 + assembly * 0.11), 0, 1);
    // One beginPath batch for all segments — never a stroke per link.
    ctx.beginPath();
    for (const [a, b] of links) {
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      if (dx * dx + dy * dy > 3600) continue; // skip stretched threads (>60px)
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
    }
    ctx.stroke();
    ctx.restore();
  }

  function render(seconds, pointer = null) {
    if (disposed) return;
    const dt = clamp(seconds - lastSeconds || 1 / 60, 1 / 240, 1 / 20);
    lastSeconds = seconds;
    if (exit) exit.progress = clamp((seconds - exit.startedAt) / exit.duration, 0, 1);

    const assembly = easeInOutCubic(clamp((seconds - LOCK_START) / (LOCK_END - LOCK_START), 0, 1));
    const unravel = reducedMotion ? 0 : smoothstep(UNRAVEL_AT, meta.duration, seconds);
    const exitFade = exit ? Math.max(0, 1 - exit.progress * 1.3) : 1;

    paintBackground(seconds);
    paintCurtains(seconds);
    paintShuttles(seconds);
    paintLinks(seconds, assembly);

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const particle of particles) {
      const lockT = reducedMotion
        ? 1
        : easeInOutCubic(clamp((seconds - LOCK_START - particle.lockDelay) / (LOCK_END - LOCK_START), 0, 1));

      if (pointer && pointer.active && !reducedMotion && !exit) {
        const dx = particle.x - pointer.x;
        const dy = particle.y - pointer.y;
        const distance = Math.hypot(dx, dy) || 1;
        if (distance < POINTER_RADIUS) {
          // Nearby threads bow away from the touch.
          const force = (1 - distance / POINTER_RADIUS) * 0.55;
          particle.x += (dx / distance) * force;
          particle.y += (dy / distance) * force;
        }
      }

      if (exit || unravel > 0) {
        // Thread unravel: accelerate upward with individual lag, sway loose.
        const p = exit ? easeOutCubic(exit.progress) : unravel;
        const lag = smoothstep(particle.unravelDelay, particle.unravelDelay + 0.55, exit ? exit.progress : unravel);
        const speed = (60 + particle.lift * 150) * (0.35 + p);
        particle.vy += (-speed - particle.vy) * clamp(dt * 3.2, 0, 1);
        particle.vx += (Math.sin(seconds * 2.2 + particle.driftSeed) * 26 - particle.vx) * clamp(dt * 2.4, 0, 1);
        particle.x += particle.vx * dt * (0.4 + lag);
        particle.y += particle.vy * dt * (0.4 + lag);
      } else if (reducedMotion) {
        particle.x += (particle.tx - particle.x) * 0.3;
        particle.y += (particle.ty - particle.y) * 0.3;
      } else if (seconds < WEFT_START) {
        // Warp phase: knots hang on their curtain, drifting gently.
        particle.tx = particle.warpX + Math.sin(seconds * 0.7 + particle.phase) * 6;
        particle.ty = particle.warpY + Math.cos(seconds * 0.5 + particle.phase) * 4;
        springStep(particle, dt, 26, 8);
      } else if (lockT <= 0) {
        // Weft phase: ride the shuttle lane across the warp.
        particle.tx = shuttleX(particle, seconds);
        particle.ty = particle.laneY + Math.sin(seconds * 2.4 + particle.phase) * 3;
        springStep(particle, dt, 60, 12);
      } else {
        // Lock phase: blend the shuttle path into the whale target, then the
        // spring owns the final approach — knots snap into the weave.
        const sx = shuttleX(particle, seconds);
        particle.tx = sx + (particle.wx - sx) * lockT;
        particle.ty = particle.laneY + (particle.wy - particle.laneY) * lockT;
        springStep(particle, dt, 46 + lockT * 40, 10.5);
      }

      const gust = gustAt(seconds, particle.x);
      const sway = reducedMotion || exit ? 0 : Math.sin(seconds * 1.15 + particle.phase) * (1.2 + unravel * 6);
      const px = particle.x + sway;
      const py = particle.y;
      const born = reducedMotion ? 1 : smoothstep(0.05, 0.5, seconds);
      const twinkle = reducedMotion ? 0.85 : 0.62 + 0.38 * Math.sin(seconds * 1.7 + particle.phase);
      // Knots ignite where warp and weft cross: extra light during the weft.
      const crossing = reducedMotion ? 0 : (1 - lockT) * smoothstep(WEFT_START, WEFT_START + 0.3, seconds) * 0.35;
      const alpha =
        (0.14 + assembly * 0.58 + crossing) * born * twinkle * exitFade *
        (1 + gust * 1.1) * (particle.edge ? 1.25 : 0.8);
      if (alpha <= 0.006) continue;

      const glowSize =
        (1.7 + particle.size * (1.0 + assembly * 0.7)) *
        (particle.edge ? 1.15 : 0.88) * (1 + gust * 0.35);
      ctx.globalAlpha = clamp(alpha * 0.5, 0, 1);
      ctx.drawImage(particle.sprite, px - glowSize, py - glowSize, glowSize * 2, glowSize * 2);
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.fillStyle = particle.core;
      const core = particle.size * (particle.edge ? 0.7 : 0.45);
      ctx.fillRect(px - core / 2, py - core / 2, core, core);
    }
    ctx.restore();

    if (pointer && pointer.active && !exit && !reducedMotion) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.12;
      ctx.drawImage(sprites.teal, pointer.x - 26, pointer.y - 26, 52, 52);
      ctx.restore();
    }
  }

  function finish(target) {
    if (!exit) {
      exit = {
        startedAt: lastSeconds,
        duration: reducedMotion ? REDUCED_EXIT : EXIT_DURATION,
        progress: 0,
        x: target && Number.isFinite(target.x) ? target.x : width / 2,
        y: target && Number.isFinite(target.y) ? target.y : height / 2,
      };
    }
    return exit.duration;
  }

  function getPhase(seconds) {
    if (exit || seconds >= UNRAVEL_AT) return 'Threads return to sky';
    if (seconds < WEFT_START) return 'Warp threads rise';
    if (seconds < LOCK_START) return 'The shuttle crosses';
    if (seconds < GUST_AT) return 'Knots become a whale';
    return 'Solar wind arrives';
  }

  function dispose() {
    disposed = true;
    particles = [];
    stars = [];
    curtains = [];
    links = [];
    backdrop = null;
    backdropGradient = null;
    shuttleSprite = null;
    exit = null;
  }

  resize(width, height, dpr);
  return { resize, render, finish, getPhase, dispose };
}
