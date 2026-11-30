/**
 * Origin mode — Ink tide (Canvas2D, zero dependencies).
 *
 * Sumi-e on wet rice paper. One diagonal brush stroke sweeps the void; where it
 * passes, ink bleeds outward through pre-rendered fractal blot sprites (never
 * per-frame noise). Springs then pull the bleeding ink into the whale: a dense
 * black body with dry-brush flying-white edges. The whole painting breathes once
 * as the paper warms, and on exit the ink lifts off the sheet as drifting smoke.
 *
 * Choreography (seconds):
 *   0.0–0.9  brush stroke sweeps diagonally, blots bleed behind the tip
 *   0.9–2.2  springs migrate every drop into the whale silhouette
 *   2.6–3.4  breathing hold: paper tone warms, whale alpha swells gently
 *   3.4–4.4  ink loosens toward mist, auto-finish
 *   finish   ~0.6s smoke lift (upward drift + sine sway)
 */

import { clamp, easeInOutCubic, easeOutCubic, random, smoothstep, springStep } from '../core/particles.js';
import { createGlowSprite } from '../core/whale.js';
import { resolvePalette, rgba, mixColor } from '../core/palette.js';

export const meta = {
  id: 'ink-wash',
  title: 'Ink tide',
  description: 'Sumi-e opening: one brush stroke bleeds into a particle whale, breathes on warm paper, then lifts away as smoke.',
  duration: 4.4,
  hold: false,
  holdUntil: 4.4,
  interactive: true,
};

const TAU = Math.PI * 2;
const STROKE_END = 0.9;
const GATHER_START = 0.9;
const GATHER_END = 2.2;
const BREATH_START = 2.6;
const BREATH_END = 3.4;
const EXIT_DURATION = 0.6;
const REDUCED_EXIT = 0.26;
const POINTER_RADIUS = 90;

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

/** The single diagonal brush path, u in 0..1 across the sheet. */
function brushPoint(u, width, height) {
  const bow = Math.sin(u * Math.PI) * height * 0.07;
  return {
    x: width * (0.12 + u * 0.76),
    y: height * (0.74 - u * 0.46) - bow,
  };
}

/**
 * Pre-rendered sprite surface. Uses the canvas's own document so unit-test
 * mocks work; without any document (SSR) returns a plain stand-in whose draw
 * calls are mocked anyway.
 */
function makeSurface(canvas, size) {
  const doc = canvas.ownerDocument || (typeof document !== 'undefined' ? document : null);
  const surface = doc && doc.createElement ? doc.createElement('canvas') : null;
  if (!surface) return { width: size, height: size, isSpriteStandIn: true };
  surface.width = size;
  surface.height = size;
  return surface;
}

/**
 * Fractal ink blot: one soft core plus seeded satellite lobes at two scales,
 * baked once. This is the "bleeding" texture — no per-frame noise anywhere.
 */
function makeBlotSprite(canvas, rand, color, size) {
  const surface = makeSurface(canvas, size);
  const ctx = surface.getContext ? surface.getContext('2d') : null;
  if (!ctx) return surface;
  const half = size / 2;
  const lobe = (cx, cy, r, inner, mid) => {
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, inner);
    g.addColorStop(0.45, mid);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  };
  lobe(half, half, half * 0.62, rgba(color, 0.9), rgba(color, 0.35));
  const branches = 5 + Math.floor(rand() * 3);
  for (let i = 0; i < branches; i += 1) {
    const angle = rand() * TAU;
    const dist = half * (0.3 + rand() * 0.42);
    const cx = half + Math.cos(angle) * dist;
    const cy = half + Math.sin(angle) * dist;
    const r = half * (0.16 + rand() * 0.22);
    lobe(cx, cy, r, rgba(color, 0.8), rgba(color, 0.28));
    // Second-order tendril: a smaller child off each branch tip.
    const a2 = angle + (rand() - 0.5) * 1.6;
    const d2 = r * (0.8 + rand() * 0.9);
    lobe(cx + Math.cos(a2) * d2, cy + Math.sin(a2) * d2, r * 0.55, rgba(color, 0.6), rgba(color, 0.2));
  }
  return surface;
}

/** Warm ink halo painted behind the brush tip. */

export function createRenderer(canvas, options = {}) {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) throw new Error('Ink tide requires a Canvas2D context');
  const palette = resolvePalette(meta.id, options.palette);

  const rand = random(options.seed ?? 0x1b4c07);
  const reducedMotion = Boolean(options.reducedMotion);
  const particleScale = clamp(options.particleScale ?? 1, 0.25, 2);
  // ~2600 at scale 1; hard cap keeps the Canvas2D budget (<=3500) at scale 2.
  const count = Math.min(3500, Math.round(2600 * particleScale));

  let width = Math.max(1, options.width || canvas.clientWidth || 1);
  let height = Math.max(1, options.height || canvas.clientHeight || 1);
  let dpr = clamp(options.dpr || 1, 1, 2.5);
  let lastSeconds = 0;
  let exit = null;
  let disposed = false;
  let particles = [];

  // Warm-gray glows derive from soft ink and paper.
  const sprites = {
    warm: createGlowSprite(mixColor(palette.secondary, palette.background, 0.4), 48),
    pale: createGlowSprite(mixColor(palette.secondary, palette.background, 0.22), 48),
    blotA: makeBlotSprite(canvas, rand, palette.primary, 64),
    blotB: makeBlotSprite(canvas, rand, mixColor(palette.primary, palette.secondary, 0.2), 48),
    blotC: makeBlotSprite(canvas, rand, mixColor(palette.primary, palette.background, 0.06), 80),
  };
  const blotSprites = [sprites.blotA, sprites.blotB, sprites.blotC];

  function rebuild() {
    const layout = layoutFor(width, height);
    particles = Array.from({ length: count }, (_, i) => {
      const source = sourcePoint(options.logo, i);
      const tx = layout.x + source.x * layout.scale + (rand() - 0.5) * 1.2;
      const ty = layout.y + source.y * layout.scale + (rand() - 0.5) * 1.2;
      // Every drop is born somewhere along the diagonal brush path and appears
      // as the stroke tip passes its station.
      const u = rand();
      const birth = brushPoint(u, width, height);
      const spread = 6 + rand() * 14;
      const angle = rand() * TAU;
      const x = birth.x + Math.cos(angle) * spread * 0.4;
      const y = birth.y + Math.sin(angle) * spread * 0.4;
      const edge = source.edge ? 1 : 0;
      return {
        x,
        y,
        tx,
        ty,
        vx: Math.cos(angle) * (8 + rand() * 22),
        vy: Math.sin(angle) * (8 + rand() * 22),
        spawnAt: reducedMotion ? 0 : u * STROKE_END,
        phase: rand() * TAU,
        edge,
        size: (edge ? 0.9 : 0.6) + rand() * (edge ? 0.9 : 0.8),
        glow: rand() > 0.6 ? sprites.pale : sprites.warm,
        // Dry-brush dash geometry for flying-white edge points.
        dashAngle: Math.atan2(ty - layout.y - 9 * layout.scale, tx - layout.x - 12 * layout.scale) + (rand() - 0.5) * 0.9,
        dashLen: 2.2 + rand() * 3.4,
        // 2–3 child blots that expand and fade where the stroke passed.
        blots: Array.from({ length: 2 + (rand() > 0.5 ? 1 : 0) }, () => ({
          sprite: blotSprites[Math.floor(rand() * blotSprites.length)],
          ox: (rand() - 0.5) * 18,
          oy: (rand() - 0.5) * 18,
          base: 7 + rand() * 15,
          delay: rand() * 0.35,
          life: 0.7 + rand() * 0.8,
        })),
        lift: 0.8 + rand() * 0.5,
        swaySeed: rand() * TAU,
      };
    });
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

  /** Warm dark rice paper. One radial gradient per frame, outside any loop. */
  function paintPaper(seconds) {
    const breath = reducedMotion
      ? 0
      : smoothstep(BREATH_START, 3.0, seconds) * (1 - smoothstep(BREATH_END, 4.1, seconds));
    const gradient = ctx.createRadialGradient(
      width * 0.5,
      height * 0.44,
      0,
      width * 0.5,
      height * 0.44,
      Math.max(width, height) * 0.74,
    );
    // The paper is a deep wash of the selected sheet colour; breathing blends
    // in a trace of soft ink without introducing an unrelated hue.
    const paper = mixColor(palette.background, '#000000', 0.92);
    gradient.addColorStop(0, mixColor(paper, palette.secondary, breath * 0.055));
    gradient.addColorStop(0.55, mixColor(paper, palette.primary, 0.25));
    gradient.addColorStop(1, mixColor(paper, palette.primary, 0.5));
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  }

  /** The brush tip itself: a short bright sweep while the stroke travels. */
  function paintStroke(seconds) {
    if (reducedMotion || seconds > STROKE_END + 0.25) return;
    const u = easeInOutCubic(clamp(seconds / STROKE_END, 0, 1));
    const tip = brushPoint(u, width, height);
    const fade = 1 - smoothstep(STROKE_END, STROKE_END + 0.25, seconds);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    // Trail: a handful of overlapping warm glows behind the tip, cheap and
    // allocation-free (sprites only).
    for (let k = 0; k < 7; k += 1) {
      const back = brushPoint(Math.max(0, u - k * 0.035), width, height);
      const s = (26 - k * 2.6) * (0.7 + 0.3 * fade);
      ctx.globalAlpha = (0.16 - k * 0.018) * fade;
      ctx.drawImage(sprites.warm, back.x - s, back.y - s, s * 2, s * 2);
    }
    ctx.globalAlpha = 0.5 * fade;
    ctx.drawImage(sprites.pale, tip.x - 10, tip.y - 10, 20, 20);
    ctx.restore();
  }

  function render(seconds, pointer = null) {
    if (disposed) return;
    const dt = clamp(seconds - lastSeconds || 1 / 60, 1 / 240, 1 / 20);
    lastSeconds = seconds;
    if (exit) exit.progress = clamp((seconds - exit.startedAt) / exit.duration, 0, 1);

    const gather = easeInOutCubic(clamp((seconds - GATHER_START) / (GATHER_END - GATHER_START), 0, 1));
    const loosen = reducedMotion ? 0 : smoothstep(BREATH_END, meta.duration, seconds);
    const breathSwell = reducedMotion
      ? 1
      : 1 + 0.08 * Math.sin((seconds - BREATH_START) * 3.4) * smoothstep(BREATH_START, 2.9, seconds) * (1 - smoothstep(BREATH_END, 3.9, seconds));
    const exitFade = exit ? 1 - easeInOutCubic(exit.progress) : 1;

    paintPaper(seconds);
    paintStroke(seconds);

    // Pass 1 — bleeding blots on the paper (normal compositing: ink is dark).
    ctx.save();
    for (const particle of particles) {
      const age = seconds - particle.spawnAt;
      if (age < 0) continue;
      for (const blot of particle.blots) {
        const bAge = age - blot.delay;
        if (bAge < 0 || bAge > blot.life) continue;
        const grow = easeOutCubic(bAge / blot.life);
        const alpha = (1 - grow) * 0.5 * (1 - gather * 0.85) * exitFade;
        if (alpha <= 0.01) continue;
        const s = blot.base * (0.35 + grow * 1.5);
        ctx.globalAlpha = clamp(alpha, 0, 1);
        ctx.drawImage(blot.sprite, particle.x + blot.ox - s, particle.y + blot.oy - s, s * 2, s * 2);
      }
    }
    ctx.restore();

    // Pass 2 — the ink body. Warm glows additively (paper sheen), dark cores
    // painted over them so the whale reads as dense sumi black.
    ctx.save();
    for (const particle of particles) {
      const age = seconds - particle.spawnAt;
      if (age < 0) continue;

      if (pointer && pointer.active && !reducedMotion && !exit) {
        const dx = particle.x - pointer.x;
        const dy = particle.y - pointer.y;
        const distance = Math.hypot(dx, dy) || 1;
        if (distance < POINTER_RADIUS) {
          // Ink ripples away from the touch, gently.
          const force = (1 - distance / POINTER_RADIUS) * 0.5;
          particle.x += (dx / distance) * force;
          particle.y += (dy / distance) * force;
        }
      }

      if (exit) {
        // Smoke lift: rise, sway sideways on a sine, thin out. Never implode.
        const p = exit.progress;
        particle.x += Math.sin(seconds * 2.1 + particle.swaySeed) * 22 * dt * (0.4 + p);
        particle.y -= (34 + particle.lift * 60) * dt * (0.5 + p);
      } else if (reducedMotion) {
        particle.x += (particle.tx - particle.x) * 0.3;
        particle.y += (particle.ty - particle.y) * 0.3;
      } else {
        springStep(particle, dt, 40 + gather * 46, 10.5);
      }

      const sway = reducedMotion || exit ? 0 : Math.sin(seconds * 1.1 + particle.phase) * (1.1 + loosen * 5);
      const drift = reducedMotion || exit ? 0 : loosen * 10 * particle.lift;
      const px = particle.x + sway;
      const py = particle.y - drift;
      const settled = smoothstep(0, 0.35, age);
      const alpha = (0.16 + gather * 0.62) * settled * breathSwell * exitFade;
      if (alpha <= 0.008) continue;

      if (particle.edge && gather > 0.35) {
        // Flying-white: dry broken dashes along the contour instead of glows.
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(particle.dashAngle);
        ctx.globalAlpha = clamp(alpha * 0.85, 0, 1);
        ctx.fillStyle = mixColor(palette.background, palette.secondary, 0.18);
        const len = particle.dashLen * (0.7 + gather * 0.5);
        ctx.fillRect(-len / 2, -0.55, len * 0.55, 1.1);
        ctx.fillRect(len * 0.18, -0.45, len * 0.3, 0.9);
        ctx.restore();
      } else {
        ctx.globalCompositeOperation = 'lighter';
        const glowSize = (1.6 + particle.size * (0.9 + gather * 0.7)) * (particle.edge ? 1.1 : 0.9);
        ctx.globalAlpha = clamp(alpha * 0.4, 0, 1);
        ctx.drawImage(particle.glow, px - glowSize, py - glowSize, glowSize * 2, glowSize * 2);
        ctx.globalCompositeOperation = 'source-over';
      }

      // Dense ink core: near-black with a whisper of sepia.
      ctx.globalAlpha = clamp(alpha * (particle.edge ? 0.7 : 0.95), 0, 1);
      ctx.fillStyle = particle.edge ? mixColor(palette.primary, palette.secondary, 0.12) : palette.primary;
      const core = particle.size * (particle.edge ? 0.8 : 1.05) * (0.6 + gather * 0.5);
      ctx.fillRect(px - core / 2, py - core / 2, core, core);
    }
    ctx.restore();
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
    if (exit) return 'Ink returns to mist';
    if (seconds < GATHER_START) return 'The brush touches water';
    if (seconds < BREATH_START) return 'Ink finds its body';
    if (seconds < BREATH_END) return 'The painting breathes';
    return 'Ink returns to mist';
  }

  function dispose() {
    disposed = true;
    particles = [];
    exit = null;
  }

  resize(width, height, dpr);
  return { resize, render, finish, getPhase, dispose };
}
