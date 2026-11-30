/**
 * Moonlit bloom — original, dependency-free Canvas2D renderer.
 * Two quiet currents gather into a whale, breathe, then become rising ribbons.
 */

import { resolvePalette, rgba, mixColor } from '../core/palette.js';

export const meta = {
  id: 'lite-plus',
  title: 'Moonlit bloom',
  description: 'Silver currents and luminous plankton gather into a moonlit whale, then rise as ribbons.',
  duration: 4.2,
  hold: false,
  holdUntil: 4.2,
  interactive: true,
};

const TAU = Math.PI * 2;
const GATHER_START = 0.45;
const GATHER_END = 1.85;
const BREATHE_END = 3.05;
const EXIT_DURATION = 0.72;

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (t) => { const v = clamp(t, 0, 1); return v * v * (3 - 2 * v); };
const ease = (t) => { const v = clamp(t, 0, 1); return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; };

function seeded(seed) {
  let state = seed >>> 0;
  return () => {
    state += 0x6D2B79F5;
    let n = state;
    n = Math.imul(n ^ (n >>> 15), n | 1);
    n ^= n + Math.imul(n ^ (n >>> 7), n | 61);
    return ((n ^ (n >>> 14)) >>> 0) / 4294967296;
  };
}

function makeSurface(canvas, width, height) {
  const doc = canvas.ownerDocument || (typeof document !== 'undefined' ? document : null);
  const surface = doc && doc.createElement ? doc.createElement('canvas') : null;
  if (!surface) throw new Error('Moonlit bloom requires an OffscreenCanvas-capable document');
  surface.width = width;
  surface.height = height;
  return surface;
}

function glowSprite(canvas, inner, outer, size = 48) {
  const sprite = makeSurface(canvas, size, size);
  const ctx = sprite.getContext('2d');
  const radius = size / 2;
  const gradient = ctx.createRadialGradient(radius, radius, 0, radius, radius, radius);
  gradient.addColorStop(0, inner);
  gradient.addColorStop(0.16, inner);
  gradient.addColorStop(0.45, outer);
  gradient.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return sprite;
}

function fallbackPoint(index, total) {
  // A left-facing, long-bodied whale with a lifted forked tail.
  const u = (index / total) * TAU;
  const x = 12 + 9.4 * Math.cos(u);
  const y = 9.4 + 4.35 * Math.sin(u) * (0.72 + 0.28 * Math.cos(u));
  if (index % 11 === 0) return { x: 20.1 + (index % 3) * 0.75, y: 4.2 + (index % 5) * 0.7, edge: 1 };
  if (index % 17 === 0) return { x: 10.6, y: 12.7 + (index % 4) * 0.7, edge: 1 };
  return { x, y, edge: 1 };
}

export function createRenderer(canvas, options = {}) {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) throw new Error('Moonlit bloom requires a Canvas2D context');
  const palette = resolvePalette(meta.id, options.palette);

  const reducedMotion = Boolean(options.reducedMotion);
  const particleScale = clamp(options.particleScale ?? 1, 0.25, 2);
  const count = Math.round(1800 * particleScale);
  const rand = seeded(options.seed ?? 0x4d4f4f4e);
  let width = Math.max(1, options.width || canvas.clientWidth || 1);
  let height = Math.max(1, options.height || canvas.clientHeight || 1);
  let dpr = clamp(options.dpr || 1, 1, 2.5);
  let particles = [];
  let plankton = [];
  let background = null;
  let lastSeconds = 0;
  let exit = null;
  let disposed = false;

  const sprites = {
    silver: glowSprite(canvas, rgba(palette.highlight, 0.95), rgba(palette.primarySoft, 0.16)),
    cyan: glowSprite(canvas, rgba(palette.primary, 0.9), rgba(palette.secondary, 0.13)),
    gold: glowSprite(canvas, rgba(palette.accent, 0.95), rgba(palette.accent, 0.10)),
    moon: glowSprite(canvas, rgba(palette.highlight, 0.72), rgba(palette.secondary, 0.055), 128),
  };

  function layout() {
    const scale = Math.min(width * 0.64 / 24, height * 0.48 / 18);
    return { scale, ox: width * 0.5 - 12 * scale, oy: height * 0.51 - 9 * scale };
  }

  function targetPoint(index) {
    const points = options.logo && options.logo.points;
    const point = points && points.length ? points[index % points.length] : fallbackPoint(index, count);
    const box = layout();
    return { x: box.ox + point.x * box.scale, y: box.oy + point.y * box.scale, edge: point.edge ? 1 : 0 };
  }

  function rebuildBackground() {
    background = makeSurface(canvas, Math.max(1, Math.round(width)), Math.max(1, Math.round(height)));
    const bg = background.getContext('2d');
    const sea = bg.createLinearGradient(0, 0, 0, height);
    sea.addColorStop(0, mixColor(palette.background, palette.primary, 0.06));
    sea.addColorStop(0.48, mixColor(palette.background, palette.secondary, 0.12));
    sea.addColorStop(1, palette.backgroundDeep);
    bg.fillStyle = sea;
    bg.fillRect(0, 0, width, height);

    const moonX = width * 0.76;
    const moonY = height * 0.18;
    const moonSize = Math.min(width, height) * 0.37;
    bg.globalCompositeOperation = 'lighter';
    bg.globalAlpha = 0.68;
    bg.drawImage(sprites.moon, moonX - moonSize, moonY - moonSize, moonSize * 2, moonSize * 2);
    bg.globalCompositeOperation = 'source-over';
    bg.globalAlpha = 0.86;
    bg.fillStyle = palette.highlight;
    bg.beginPath();
    bg.arc(moonX, moonY, Math.min(width, height) * 0.027, 0, TAU);
    bg.fill();

    // Distant, nearly horizontal sea glints.
    bg.globalAlpha = 0.12;
    bg.fillStyle = palette.primarySoft;
    for (let i = 0; i < 22; i += 1) {
      const y = height * (0.69 + rand() * 0.25);
      const w = width * (0.015 + rand() * 0.12);
      bg.fillRect(rand() * (width - w), y, w, 0.5);
    }
  }

  function rebuild() {
    particles = Array.from({ length: count }, (_, i) => {
      const target = targetPoint(i);
      const upper = i % 2 === 0;
      const lane = rand();
      const size = (target.edge ? 0.75 : 0.48) + rand() * (target.edge ? 0.8 : 0.55);
      const color = rand();
      return {
        tx: target.x,
        ty: target.y,
        edge: target.edge,
        upper,
        lane,
        phase: rand() * TAU,
        delay: rand() * 0.34,
        size,
        ribbon: (rand() - 0.5) * Math.min(54, width * 0.055),
        lift: 0.72 + rand() * 0.55,
        sprite: color > 0.975 ? sprites.gold : color > 0.55 ? sprites.silver : sprites.cyan,
        core: color > 0.975 ? palette.accent : target.edge ? palette.highlight : palette.primary,
        x: 0,
        y: 0,
      };
    });
    plankton = Array.from({ length: Math.round(72 * Math.min(1.4, particleScale)) }, () => ({
      x: rand(), y: rand(), phase: rand() * TAU, speed: 0.018 + rand() * 0.035,
      size: 1.2 + rand() * 3.4, alpha: 0.12 + rand() * 0.34,
      sprite: rand() > 0.96 ? sprites.gold : sprites.cyan,
    }));
    rebuildBackground();
  }

  function resize(nextWidth, nextHeight, nextDpr = dpr) {
    width = Math.max(1, nextWidth || 1);
    height = Math.max(1, nextHeight || 1);
    dpr = clamp(nextDpr || 1, 1, 2.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    if (canvas.style) {
      canvas.style.width = String(width) + 'px';
      canvas.style.height = String(height) + 'px';
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    rebuild();
  }

  function paintCurrents(seconds, gather, ascent) {
    if (reducedMotion) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineWidth = 0.65;
    for (let side = 0; side < 2; side += 1) {
      for (let lane = 0; lane < 5; lane += 1) {
        const direction = side === 0 ? 1 : -1;
        const startY = side === 0 ? -20 : height + 20;
        const endY = height * 0.51 + (lane - 2) * 6;
        const alpha = (1 - gather * 0.72) * (1 - ascent) * (0.045 + lane * 0.008);
        ctx.strokeStyle = rgba(palette.primarySoft, alpha);
        ctx.beginPath();
        ctx.moveTo(width * (0.08 + lane * 0.027), startY);
        ctx.bezierCurveTo(
          width * (0.15 + lane * 0.035), mix(startY, endY, 0.35),
          width * (0.54 + Math.sin(seconds * 0.35 + lane) * 0.025), mix(startY, endY, 0.7),
          width * 0.5 + direction * lane * 2, endY,
        );
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function paintBreath(seconds, gather, ascent) {
    if (reducedMotion || gather < 0.85 || ascent > 0) return;
    const cycle = ((seconds - GATHER_END) % 1.35) / 1.35;
    const box = layout();
    const sweepX = box.ox + mix(1, 23, smooth(cycle)) * box.scale;
    const alpha = Math.sin(cycle * Math.PI) * 0.105 * gather;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = alpha;
    const size = box.scale * 5.8;
    ctx.drawImage(sprites.silver, sweepX - size, box.oy + 8 * box.scale - size, size * 2, size * 2);
    ctx.globalAlpha = alpha * 0.45;
    ctx.strokeStyle = palette.highlight;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(width * 0.5, height * 0.51, box.scale * (10.5 + cycle), box.scale * (5.2 + cycle * 0.4), 0, 0, TAU);
    ctx.stroke();
    ctx.restore();
  }

  function render(seconds, pointer = null) {
    if (disposed) return;
    lastSeconds = Number.isFinite(seconds) ? Math.max(0, seconds) : lastSeconds;
    if (exit) exit.progress = clamp((lastSeconds - exit.startedAt) / exit.duration, 0, 1);

    const gather = ease((lastSeconds - GATHER_START) / (GATHER_END - GATHER_START));
    const ascent = smooth((lastSeconds - BREATHE_END) / (meta.duration - BREATHE_END));
    const finishT = exit ? smooth(exit.progress) : 0;
    const rise = Math.max(ascent, finishT);

    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.drawImage(background, 0, 0, width, height);
    paintCurrents(lastSeconds, gather, rise);

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const mote of plankton) {
      const drift = reducedMotion ? 0 : lastSeconds * mote.speed;
      const x = mote.x * width + Math.sin(mote.phase + lastSeconds * 0.35) * (reducedMotion ? 0 : 8);
      const y = ((mote.y - drift - rise * 0.12 + 2) % 1) * height;
      const pulse = reducedMotion ? 0.7 : 0.55 + 0.45 * Math.sin(mote.phase + lastSeconds * 1.1);
      ctx.globalAlpha = mote.alpha * pulse * (1 - rise * 0.4);
      ctx.drawImage(mote.sprite, x - mote.size * 2, y - mote.size * 2, mote.size * 4, mote.size * 4);
    }
    ctx.restore();

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      const localGather = ease((lastSeconds - GATHER_START - p.delay) / (GATHER_END - GATHER_START - p.delay));
      const startX = width * (0.08 + p.lane * 0.32) + Math.sin(p.phase) * width * 0.035;
      const startY = p.upper ? -25 - p.lane * height * 0.12 : height + 25 + p.lane * height * 0.12;
      const currentSway = reducedMotion ? 0 : Math.sin(lastSeconds * 1.1 + p.phase) * (1 - localGather) * 17;
      let x = mix(startX, p.tx, localGather) + currentSway;
      let y = mix(startY, p.ty, localGather) + (reducedMotion ? 0 : Math.cos(p.phase + lastSeconds * 0.75) * (1 - localGather) * 10);

      if (pointer && pointer.active && !reducedMotion && !exit && rise < 0.1) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distance = Math.hypot(dx, dy) || 1;
        if (distance < 92) {
          const push = (1 - distance / 92) * 12;
          x += dx / distance * push;
          y += dy / distance * push;
        }
      }

      // The whale does not fade: every mote joins a narrow, upward-moving band.
      const ribbonWave = reducedMotion ? 0 : Math.sin(p.phase + lastSeconds * 1.8) * 7 * rise;
      const ribbonX = width * 0.5 + p.ribbon + ribbonWave;
      x = mix(x, ribbonX, rise);
      y -= rise * (height * 0.78 + 160) * p.lift;
      const visible = clamp(localGather * 1.8, 0, 1) * (1 - smooth((rise - 0.78) / 0.22));
      const twinkle = reducedMotion ? 0.82 : 0.72 + 0.28 * Math.sin(lastSeconds * 1.55 + p.phase);
      const alpha = visible * twinkle * (p.edge ? 0.82 : 0.55);
      const glow = p.size * (2.8 + localGather * 1.3 + rise * 0.7);
      ctx.globalAlpha = alpha * 0.72;
      ctx.drawImage(p.sprite, x - glow, y - glow, glow * 2, glow * 2);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.core;
      const core = p.size * (p.edge ? 0.62 : 0.42);
      ctx.fillRect(x - core / 2, y - core / 2, core, core);
    }
    ctx.restore();

    paintBreath(lastSeconds, gather, rise);

    if (pointer && pointer.active && !reducedMotion && !exit) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.1;
      ctx.drawImage(sprites.silver, pointer.x - 24, pointer.y - 24, 48, 48);
      ctx.restore();
    }
  }

  function finish(target) {
    if (!exit) {
      exit = {
        startedAt: lastSeconds,
        duration: reducedMotion ? 0.2 : EXIT_DURATION,
        progress: 0,
        x: target && Number.isFinite(target.x) ? target.x : width / 2,
        y: target && Number.isFinite(target.y) ? target.y : height * 0.5,
      };
    }
    return exit.duration;
  }

  function getPhase(seconds) {
    if (exit) return 'Becoming moonlight';
    if (seconds < GATHER_START) return 'Two currents awaken';
    if (seconds < GATHER_END) return 'Weaving the whale';
    if (seconds < BREATHE_END) return 'A breath of moonlight';
    return 'Ascending in ribbons';
  }

  function dispose() {
    disposed = true;
    particles = [];
    plankton = [];
    background = null;
    exit = null;
  }

  resize(width, height, dpr);
  return { resize, render, finish, getPhase, dispose };
}
