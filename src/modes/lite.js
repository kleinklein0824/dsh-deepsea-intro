/**
 * Mode 4 — Quiet current (Canvas2D, zero dependencies).
 *
 * This is the mode that has to work when everything else does not: no WebGL, a
 * throttled laptop, a browser with hardware acceleration off. It deliberately
 * uses the cheapest possible rendering primitive — three pre-rendered glow
 * sprites drawn with `lighter` — and spring physics only, no shaders, no
 * external code.
 *
 * Choreography (seconds):
 *   0.0–0.7  sparse wake drifts upward
 *   0.7–1.9  springs pull the school into the whale
 *   1.9–2.4  shimmer hold
 *   2.4–3.0  current lifts the school, auto-finish
 */

import { clamp, easeInOutCubic, random, smoothstep, springStep } from '../core/particles.js';
import { createGlowSprite } from '../core/whale.js';
import { mixColor, resolvePalette, rgba } from '../core/palette.js';

export const meta = {
  id: 'lite',
  title: 'Quiet current',
  description: 'Dependency-free Canvas2D fallback: three glow sprites, springs, pointer repulsion.',
  duration: 3.0,
  hold: false,
  holdUntil: 3.0,
  interactive: true,
};

const TAU = Math.PI * 2;
const EXIT_DURATION = 0.5;
const GATHER_START = 0.7;
const GATHER_END = 1.9;
const HOLD_END = 2.4;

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

export function createRenderer(canvas, options = {}) {
  const palette = resolvePalette(meta.id, options.palette);
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) throw new Error('Quiet current requires a Canvas2D context');

  const rand = random(options.seed ?? 0x0ffee1);
  const reducedMotion = Boolean(options.reducedMotion);
  const particleScale = clamp(options.particleScale ?? 1, 0.25, 2);
  const count = Math.round(2500 * particleScale);

  let width = Math.max(1, options.width || canvas.clientWidth || 1);
  let height = Math.max(1, options.height || canvas.clientHeight || 1);
  let dpr = clamp(options.dpr || 1, 1, 2.5);
  let lastSeconds = 0;
  let exit = null;
  let disposed = false;
  let particles = [];
  let motes = [];

  const sprites = {
    cyan: createGlowSprite(palette.primary, 48),
    blue: createGlowSprite(palette.secondary, 48),
    ice: createGlowSprite(palette.accent, 48),
  };

  function rebuild() {
    const layout = layoutFor(width, height);
    particles = Array.from({ length: count }, (_, i) => {
      const source = sourcePoint(options.logo, i);
      const tx = layout.x + source.x * layout.scale + (rand() - 0.5) * 1.3;
      const ty = layout.y + source.y * layout.scale + (rand() - 0.5) * 1.3;
      return {
        x: rand() * width,
        y: height * (0.25 + rand() * 0.85),
        tx,
        ty,
        vx: 0,
        vy: 0,
        phase: rand() * TAU,
        // Edge points carry the silhouette; interior points stay small so the
        // whale reads as a lit contour rather than a uniform blob.
        edge: source.edge ? 1 : 0,
        size: (source.edge ? 0.85 : 0.55) + rand() * (source.edge ? 1.05 : 0.7),
        sprite: rand() > 0.72 ? sprites.ice : rand() > 0.4 ? sprites.blue : sprites.cyan,
        lift: 0.9 + rand() * 0.2,
      };
    });
    motes = Array.from({ length: Math.round(36 * Math.min(particleScale, 1.3)) }, () => ({
      u: rand(),
      v: rand(),
      size: 0.6 + rand() * 1.8,
      speed: 0.02 + rand() * 0.05,
      alpha: 0.1 + rand() * 0.26,
      drift: rand() * TAU,
    }));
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

  function paintBackground(seconds) {
    const gradient = ctx.createRadialGradient(
      width * 0.5,
      height * 0.46,
      0,
      width * 0.5,
      height * 0.46,
      Math.max(width, height) * 0.72,
    );
    gradient.addColorStop(0, mixColor(palette.background, palette.primary, 0.09));
    gradient.addColorStop(0.52, mixColor(palette.background, palette.secondary, 0.05));
    gradient.addColorStop(1, palette.backgroundDeep);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 3; i += 1) {
      const y = height * (0.28 + i * 0.17);
      const alpha = 0.03 + 0.012 * Math.sin(seconds * 0.6 + i);
      const wave = ctx.createLinearGradient(0, y - 60, 0, y + 140);
      wave.addColorStop(0, rgba(palette.primary, 0));
      wave.addColorStop(0.5, rgba(palette.secondary, alpha));
      wave.addColorStop(1, rgba(palette.primary, 0));
      ctx.fillStyle = wave;
      ctx.fillRect(0, y - 60, width, 200);
    }
    ctx.restore();
  }

  function paintMotes(seconds) {
    if (reducedMotion) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const mote of motes) {
      const rise = (mote.v + seconds * mote.speed) % 1.2;
      const y = height * (1.1 - rise);
      const x = mote.u * width + Math.sin(seconds * 0.5 + mote.drift) * 12;
      ctx.globalAlpha = mote.alpha * smoothstep(0.1, 0.9, seconds);
      ctx.drawImage(mote.size > 1.6 ? sprites.ice : sprites.cyan, x - mote.size * 3, y - mote.size * 3, mote.size * 6, mote.size * 6);
    }
    ctx.restore();
  }

  function render(seconds, pointer = null) {
    if (disposed) return;
    const dt = clamp(seconds - lastSeconds || 1 / 60, 1 / 240, 1 / 20);
    lastSeconds = seconds;
    if (exit) exit.progress = clamp((seconds - exit.startedAt) / exit.duration, 0, 1);

    const gather = easeInOutCubic(clamp((seconds - GATHER_START) / (GATHER_END - GATHER_START), 0, 1));
    const liftT = clamp((seconds - HOLD_END) / Math.max(0.2, meta.duration - HOLD_END), 0, 1);
    const fade = exit ? Math.max(0, 1 - exit.progress * 1.35) : 1;

    paintBackground(seconds);
    paintMotes(seconds);

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const particle of particles) {
      if (pointer && pointer.active && !reducedMotion && !exit) {
        const dx = particle.x - pointer.x;
        const dy = particle.y - pointer.y;
        const distance = Math.hypot(dx, dy) || 1;
        if (distance < 100) {
          const force = (1 - distance / 100) * 0.55;
          particle.x += (dx / distance) * force;
          particle.y += (dy / distance) * force;
        }
      }

      if (exit) {
        // Dissolve outward instead of imploding: 2,500 additive glows piled
        // into one point read as a white bar, not as an ending.
        const collapse = easeInOutCubic(exit.progress);
        particle.tx = exit.x + (particle.tx - exit.x) * (1 + collapse * 0.3);
        particle.ty = exit.y + (particle.ty - exit.y) * (1 + collapse * 0.3);
        particle.x += (particle.tx - particle.x) * 0.14;
        particle.y += (particle.ty - particle.y) * 0.14;
      } else if (reducedMotion) {
        particle.x += (particle.tx - particle.x) * 0.2;
        particle.y += (particle.ty - particle.y) * 0.2;
      } else {
        springStep(particle, dt, 46 + gather * 36, 10);
      }

      const rise = reducedMotion ? 0 : liftT * 34 * particle.lift;
      const sway = reducedMotion ? 0 : Math.sin(seconds * 1.25 + particle.phase) * (1.4 + liftT * 7);
      const px = particle.x + sway;
      const py = particle.y - rise;
      const twinkle = 0.55 + 0.45 * Math.sin(seconds * 1.6 + particle.phase);
      const alpha = (0.1 + gather * 0.6) * twinkle * fade * (particle.edge ? 1.25 : 0.78);
      const glowSize =
        (1.8 + particle.size * (1.05 + gather * 0.75)) * (particle.edge ? 1.15 : 0.88);

      ctx.globalAlpha = clamp(alpha * 0.55, 0, 1);
      ctx.drawImage(particle.sprite, px - glowSize, py - glowSize, glowSize * 2, glowSize * 2);
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.fillStyle = particle.edge ? palette.accent : palette.primarySoft;
      const core = particle.size * (particle.edge ? 0.7 : 0.45);
      ctx.fillRect(px - core / 2, py - core / 2, core, core);
    }
    ctx.restore();

    if (pointer && pointer.active && !exit) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.14;
      ctx.drawImage(sprites.ice, pointer.x - 26, pointer.y - 26, 52, 52);
      ctx.restore();
    }
  }

  function finish(target) {
    if (!exit) {
      exit = {
        startedAt: lastSeconds,
        duration: reducedMotion ? 0.24 : EXIT_DURATION,
        progress: 0,
        x: target && Number.isFinite(target.x) ? target.x : width / 2,
        y: target && Number.isFinite(target.y) ? target.y : height / 2,
      };
    }
    return exit.duration;
  }

  function getPhase(seconds) {
    if (exit) return 'Fading out';
    if (seconds < GATHER_START) return 'Drifting';
    if (seconds < GATHER_END) return 'Gathering';
    if (seconds < HOLD_END) return 'Holding the whale';
    return 'Lifting away';
  }

  function dispose() {
    disposed = true;
    particles = [];
    motes = [];
    exit = null;
  }

  resize(width, height, dpr);
  return { resize, render, finish, getPhase, dispose };
}
