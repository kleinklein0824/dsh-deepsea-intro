/**
 * Origin — Ember forge (Canvas2D, zero dependencies).
 *
 * A forge at the bottom of the world. Sparks climb out of a glowing furnace
 * line; an off-screen hammer strike sends a shockwave racing upward, and every
 * spark the wavefront touches is compressed mid-air into the whale — forged,
 * not assembled. The mark glows white-hot at impact, cools through gold and
 * orange to deep ember red while heat shimmer wavers above it, then crumbles
 * into ash that sinks back toward the fire.
 *
 * Choreography (seconds):
 *   0.0–1.1  sparks rise from the furnace line, flickering
 *   1.1–1.72 the strike lands: ring races up, whale forms BOTTOM-UP
 *   1.6–2.8  white-hot -> gold -> orange hold, heat shimmer above the mark
 *   2.8–3.4  cooling to deep ember red
 *   3.4–4.2  the whale crumbles to drifting ash, embers sink to the forge
 */

import { clamp, easeOutCubic, random, smoothstep, springStep } from '../core/particles.js';
import { createGlowSprite } from '../core/whale.js';
import { mixColor, resolvePalette, rgba } from '../core/palette.js';

export const meta = {
  id: 'ember-forge',
  title: 'Ember forge',
  description:
    'Sparks rise from a furnace line; an unseen hammer strike forges them bottom-up into a white-hot whale that cools to ember and returns as ash.',
  duration: 4.2,
  hold: false,
  holdUntil: 4.2,
  interactive: true,
};

const TAU = Math.PI * 2;
const STRIKE_AT = 1.1; // the hammer lands off-screen
const RING_SPAN = 0.62; // wavefront crosses the screen in this time
const FORGED_AT = STRIKE_AT + RING_SPAN; // last spark captured (~1.72)
const ORANGE_AT = 1.6; // white-hot gives way to gold/orange
const EMBER_AT = 2.8; // orange cools to ember red
const CRUMBLE_AT = 3.4; // cohesion fails, ash drifts
const EXIT_DURATION = 0.6;

// Strictly fire: white-hot, gold, orange, ember, ash. No blue anywhere.
const ORIGINAL_COLORS = {
  whiteHot: '#FFF7E6',
  gold: '#FFC24D',
  orange: '#FF7A1A',
  ember: '#C22E0A',
  ash: '#6B5F55',
};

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

/** Pre-rendered strip on an owned surface; null when no document exists (tests). */
function makeStrip(canvas, w, h, paint) {
  const doc = canvas.ownerDocument || (typeof document !== 'undefined' ? document : null);
  const surface = doc && doc.createElement ? doc.createElement('canvas') : null;
  if (!surface || !surface.getContext) return null;
  surface.width = Math.max(1, Math.round(w));
  surface.height = Math.max(1, Math.round(h));
  const sctx = surface.getContext('2d');
  if (!sctx) return null;
  paint(sctx, surface.width, surface.height);
  return surface;
}

export function createRenderer(canvas, options = {}) {
  const palette = resolvePalette(meta.id, options.palette);
  const customized = options.palette != null;
  const WHITE_HOT = customized ? palette.accent : ORIGINAL_COLORS.whiteHot;
  const GOLD = customized ? palette.primary : ORIGINAL_COLORS.gold;
  const ORANGE = customized ? palette.secondary : ORIGINAL_COLORS.orange;
  const EMBER = customized ? mixColor(palette.secondary, palette.backgroundDeep, 0.25) : ORIGINAL_COLORS.ember;
  const ASH = customized ? mixColor(palette.secondary, palette.background, 0.78) : ORIGINAL_COLORS.ash;
  const BACKGROUND_TOP = customized ? palette.backgroundDeep : '#040201';
  const BACKGROUND_MID = customized ? palette.background : '#070302';
  const BACKGROUND_BOTTOM = customized ? mixColor(palette.background, palette.secondary, 0.035) : '#0A0503';
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) throw new Error('Ember forge requires a Canvas2D context');

  const rand = random(options.seed ?? 0xe3be7);
  const reducedMotion = Boolean(options.reducedMotion);
  const particleScale = clamp(options.particleScale ?? 1, 0.4, 2);
  const count = Math.min(3500, Math.round(2800 * particleScale));

  let width = Math.max(1, options.width || canvas.clientWidth || 1);
  let height = Math.max(1, options.height || canvas.clientHeight || 1);
  let dpr = clamp(options.dpr || 1, 1, 2.5);
  let lastSeconds = 0;
  let exit = null;
  let disposed = false;
  let particles = [];
  let motes = [];
  let background = null;
  let furnace = null;
  let shimmer = null;
  let backdropGradient = null;
  let furnaceFallback = null;
  let whaleTop = 0;

  // Four temperature buckets plus ash: sprite picked by bucket, never rebuilt.
  const sprites = {
    white: createGlowSprite(WHITE_HOT, 48),
    gold: createGlowSprite(GOLD, 48),
    orange: createGlowSprite(ORANGE, 48),
    ember: createGlowSprite(EMBER, 48),
    ash: createGlowSprite(ASH, 48),
  };
  const coreColors = [WHITE_HOT, GOLD, ORANGE, EMBER, ASH];

  function rebuildSurfaces() {
    // Forge-dark vertical gradient (#040201 top -> #0A0503 base), once per resize.
    backdropGradient = null;
    background = makeStrip(canvas, width, height, (bg, w, h) => {
      const grad = bg.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, BACKGROUND_TOP);
      grad.addColorStop(0.62, BACKGROUND_MID);
      grad.addColorStop(1, BACKGROUND_BOTTOM);
      bg.fillStyle = grad;
      bg.fillRect(0, 0, w, h);
    });
    if (!background) {
      backdropGradient = ctx.createLinearGradient(0, 0, 0, height);
      backdropGradient.addColorStop(0, BACKGROUND_TOP);
      backdropGradient.addColorStop(0.62, BACKGROUND_MID);
      backdropGradient.addColorStop(1, BACKGROUND_BOTTOM);
    }

    // Furnace glow line: ember bed with a white-hot core, pulsing alpha.
    const fh = Math.max(24, Math.round(height * 0.16));
    furnaceFallback = null;
    furnace = makeStrip(canvas, width, fh, (fg, w, h) => {
      fg.globalCompositeOperation = 'lighter';
      const bed = fg.createLinearGradient(0, 0, 0, h);
      bed.addColorStop(0, rgba(EMBER, 0));
      bed.addColorStop(0.72, rgba(EMBER, 0.34));
      bed.addColorStop(0.94, rgba(ORANGE, 0.72));
      bed.addColorStop(1, rgba(GOLD, 0.9));
      fg.fillStyle = bed;
      fg.fillRect(0, 0, w, h);
      const hot = fg.createLinearGradient(0, 0, w, 0);
      hot.addColorStop(0, rgba(ORANGE, 0));
      hot.addColorStop(0.28, rgba(GOLD, 0.5));
      hot.addColorStop(0.5, rgba(WHITE_HOT, 0.85));
      hot.addColorStop(0.72, rgba(GOLD, 0.5));
      hot.addColorStop(1, rgba(ORANGE, 0));
      fg.fillStyle = hot;
      const coreH = Math.max(2, h * 0.06);
      fg.fillRect(0, h - coreH, w, coreH);
    });
    if (!furnace) {
      furnaceFallback = ctx.createLinearGradient(0, height - fh, 0, height);
      furnaceFallback.addColorStop(0, rgba(EMBER, 0));
      furnaceFallback.addColorStop(0.72, rgba(EMBER, 0.34));
      furnaceFallback.addColorStop(0.94, rgba(ORANGE, 0.72));
      furnaceFallback.addColorStop(1, rgba(GOLD, 0.9));
    }

    // Heat shimmer: one thin wavering highlight strip, drawn three times.
    shimmer = makeStrip(canvas, 26, 160, (sg, w, h) => {
      sg.globalCompositeOperation = 'lighter';
      const grad = sg.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, rgba(GOLD, 0));
      grad.addColorStop(0.45, rgba(GOLD, 0.5));
      grad.addColorStop(0.8, rgba(ORANGE, 0.28));
      grad.addColorStop(1, rgba(ORANGE, 0));
      sg.strokeStyle = grad;
      sg.lineWidth = 2.2;
      sg.beginPath();
      for (let y = 0; y <= h; y += 4) {
        const x = w * 0.5 + Math.sin(y * 0.11) * w * 0.24;
        if (y === 0) sg.moveTo(x, y);
        else sg.lineTo(x, y);
      }
      sg.stroke();
    });
  }

  function rebuild() {
    const layout = layoutFor(width, height);
    whaleTop = layout.y;
    const furnaceY = height * 0.985;
    const frontSpeed = (height * 1.12) / RING_SPAN;
    particles = Array.from({ length: count }, (_, i) => {
      const source = sourcePoint(options.logo, i);
      const wx = layout.x + source.x * layout.scale + (rand() - 0.5) * 1.3;
      const wy = layout.y + source.y * layout.scale + (rand() - 0.5) * 1.3;
      const spawnX = width * (0.06 + rand() * 0.88);
      const riseSpeed = height * (0.16 + rand() * 0.3); // px per second
      const bornAt = rand() * 0.85;
      const startY = furnaceY + rand() * height * 0.02;
      // Per-particle trigger: the moment the rising wavefront reaches the
      // spark's altitude at strike time. Bottom sparks are forged first —
      // the whale forms BOTTOM-UP as the shockwave passes.
      const yAtStrike = startY - riseSpeed * Math.max(0, STRIKE_AT - bornAt);
      const triggerAt = STRIKE_AT + clamp((height - yAtStrike) / frontSpeed, 0, RING_SPAN);
      return {
        x: reducedMotion ? wx : spawnX,
        y: reducedMotion ? wy : startY,
        tx: wx,
        ty: wy,
        wx,
        wy,
        vx: 0,
        vy: 0,
        spawnX,
        startY,
        bornAt,
        riseSpeed,
        triggerAt,
        phase: rand() * TAU,
        flickerRate: 5 + rand() * 7,
        swayRate: 0.8 + rand() * 1.6,
        edge: source.edge ? 1 : 0,
        size: (source.edge ? 0.85 : 0.55) + rand() * (source.edge ? 1.05 : 0.7),
        // Small per-particle heat bias so the cooling reads as uneven metal.
        heatBias: (rand() - 0.5) * 0.22,
        ashDriftX: 14 + rand() * 30,
        ashDriftY: 26 + rand() * 46,
        crumbleDelay: rand() * 0.34,
      };
    });
    motes = Array.from({ length: Math.round(30 * Math.min(particleScale, 1.3)) }, () => ({
      u: rand(),
      v: rand(),
      size: 0.5 + rand() * 1.4,
      speed: 0.015 + rand() * 0.04,
      alpha: 0.06 + rand() * 0.16,
      drift: rand() * TAU,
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

  /** Global cool curve -> temperature bucket (0 white-hot .. 3 ember). */
  function heatBucket(seconds, bias) {
    if (seconds < ORANGE_AT) return bias > 0.08 ? 1 : 0;
    if (seconds < EMBER_AT) {
      const t = (seconds - ORANGE_AT) / (EMBER_AT - ORANGE_AT) + bias;
      return t < 0.45 ? 1 : 2;
    }
    const t = clamp((seconds - EMBER_AT) / 0.6 + bias, 0, 1);
    return t < 0.4 ? 2 : 3;
  }

  function paintBackground(seconds) {
    if (background) {
      ctx.drawImage(background, 0, 0, width, height);
    } else {
      ctx.fillStyle = backdropGradient || BACKGROUND_MID;
      ctx.fillRect(0, 0, width, height);
    }

    // Furnace line pulses; dims while the whale crumbles and during exit.
    const crumbleDim = 1 - smoothstep(CRUMBLE_AT, meta.duration, seconds) * 0.45;
    const exitDim = exit ? Math.max(0, 1 - exit.progress * 1.2) : 1;
    const pulse = reducedMotion
      ? 0.8
      : 0.72 + 0.16 * Math.sin(seconds * 3.1) + 0.08 * Math.sin(seconds * 7.7 + 1.3);
    const fh = Math.max(24, Math.round(height * 0.16));
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = clamp(pulse * crumbleDim * exitDim, 0, 1);
    if (furnace) {
      ctx.drawImage(furnace, 0, height - fh, width, fh);
    } else if (furnaceFallback) {
      ctx.fillStyle = furnaceFallback;
      ctx.fillRect(0, height - fh, width, fh);
    }
    ctx.restore();
  }

  function paintMotes(seconds) {
    if (reducedMotion) return;
    const fade = exit ? Math.max(0, 1 - exit.progress * 1.4) : 1;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const mote of motes) {
      const rise = (mote.v + seconds * mote.speed) % 1.15;
      const y = height * (1.05 - rise);
      const x = mote.u * width + Math.sin(seconds * 0.6 + mote.drift) * 10;
      ctx.globalAlpha = mote.alpha * smoothstep(0.05, 0.7, seconds) * fade;
      const s = mote.size * 3;
      ctx.drawImage(mote.size > 1.2 ? sprites.gold : sprites.ember, x - s, y - s, s * 2, s * 2);
    }
    ctx.restore();
  }

  function paintStrikeRing(seconds) {
    if (reducedMotion) return;
    const t = (seconds - STRIKE_AT) / RING_SPAN;
    if (t <= 0 || t >= 1.35) return;
    const eased = easeOutCubic(clamp(t, 0, 1));
    // Wavefront altitude uses the same easing span as the per-particle trigger
    // approximation, so the visible ring and the forging stay in step.
    const frontY = height - eased * height * 1.12;
    const fade = 1 - smoothstep(0.55, 1.3, t);
    const cx = width * 0.5;
    const rx = width * (0.34 + eased * 0.5);
    const ry = Math.max(8, height * 0.05 * (1 - eased * 0.5));
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = GOLD;
    ctx.globalAlpha = 0.5 * fade;
    ctx.beginPath();
    ctx.ellipse(cx, frontY, rx, ry, 0, 0, TAU);
    ctx.stroke();
    ctx.lineWidth = 1.1;
    ctx.strokeStyle = WHITE_HOT;
    ctx.globalAlpha = 0.34 * fade;
    ctx.beginPath();
    ctx.ellipse(cx, frontY + ry * 0.7, rx * 0.82, ry * 0.8, 0, 0, TAU);
    ctx.stroke();
    ctx.restore();
  }

  function paintShimmer(seconds) {
    if (reducedMotion || !shimmer) return;
    const appear = smoothstep(FORGED_AT - 0.25, FORGED_AT + 0.2, seconds);
    const gone = 1 - smoothstep(CRUMBLE_AT - 0.1, CRUMBLE_AT + 0.3, seconds);
    const strength = appear * gone * (exit ? Math.max(0, 1 - exit.progress * 1.6) : 1);
    if (strength <= 0.01) return;
    const stripH = Math.max(40, (height - whaleTop) * 0.5);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 3; i += 1) {
      const baseX = width * (0.38 + i * 0.12);
      const waver = Math.sin(seconds * (2.2 + i * 0.7) + i * 2.1) * 7;
      ctx.globalAlpha = 0.05 * strength;
      ctx.drawImage(shimmer, baseX + waver - 13, whaleTop - stripH, 26, stripH);
    }
    ctx.restore();
  }

  function render(seconds, pointer = null) {
    if (disposed) return;
    const dt = clamp(seconds - lastSeconds || 1 / 60, 1 / 240, 1 / 20);
    lastSeconds = seconds;
    if (exit) exit.progress = clamp((seconds - exit.startedAt) / exit.duration, 0, 1);

    const fade = exit ? Math.max(0, 1 - exit.progress * 1.25) : 1;
    const assembledGlobal = smoothstep(STRIKE_AT, FORGED_AT, seconds);

    paintBackground(seconds);
    paintMotes(seconds);
    paintStrikeRing(seconds);

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const particle of particles) {
      const forged = reducedMotion || seconds >= particle.triggerAt;
      const localForge = reducedMotion
        ? 1
        : smoothstep(particle.triggerAt, particle.triggerAt + 0.42, seconds);
      const crumbling =
        !reducedMotion && seconds > CRUMBLE_AT + particle.crumbleDelay;

      if (!forged) {
        // Free rise: deterministic climb from the furnace with gentle sway.
        const age = Math.max(0, seconds - particle.bornAt);
        particle.tx = particle.spawnX + Math.sin(seconds * particle.swayRate + particle.phase) * 9;
        particle.ty = particle.startY - particle.riseSpeed * age;
      } else {
        // Forged: the spring target snaps to the whale point and stays there.
        particle.tx = particle.wx;
        particle.ty = particle.wy;
      }

      if (pointer && pointer.active && !reducedMotion && !exit) {
        const dx = particle.x - pointer.x;
        const dy = particle.y - pointer.y;
        const distance = Math.hypot(dx, dy) || 1;
        const radius = 90;
        if (distance < radius) {
          // Loose sparks scatter hard; forged metal resists the pointer.
          const force = (1 - distance / radius) * (forged ? 0.22 : 0.85);
          particle.x += (dx / distance) * force;
          particle.y += (dy / distance) * force;
        }
      }

      if (exit || crumbling) {
        // Ash: cohesion lost, drift down-right, sink back toward the forge.
        const p = exit
          ? easeOutCubic(exit.progress)
          : smoothstep(CRUMBLE_AT + particle.crumbleDelay, meta.duration, seconds);
        particle.vx += (particle.ashDriftX * 0.4 - particle.vx * 2.2) * dt;
        particle.vy += (particle.ashDriftY * (0.6 + p) - particle.vy * 1.6) * dt;
        particle.x += particle.vx * dt + particle.ashDriftX * p * dt * 2;
        particle.y += particle.vy * dt;
      } else if (reducedMotion) {
        particle.x += (particle.tx - particle.x) * 0.35;
        particle.y += (particle.ty - particle.y) * 0.35;
      } else if (forged) {
        // Stiff, damped compression: the strike slams sparks into the mark.
        springStep(particle, dt, 60 + localForge * 60, 12);
      } else {
        springStep(particle, dt, 26, 7);
      }

      // Temperature bucket from the global cool curve; ash overrides on exit.
      let bucket;
      if (exit || crumbling) bucket = 4;
      else if (!forged) bucket = particle.phase > TAU * 0.6 ? 1 : 2;
      else bucket = heatBucket(seconds, particle.heatBias);
      const sprite =
        bucket === 0 ? sprites.white :
        bucket === 1 ? sprites.gold :
        bucket === 2 ? sprites.orange :
        bucket === 3 ? sprites.ember : sprites.ash;

      const flicker = reducedMotion
        ? 1
        : 0.72 + 0.28 * Math.sin(seconds * particle.flickerRate + particle.phase);
      const birth = reducedMotion ? 1 : smoothstep(particle.bornAt, particle.bornAt + 0.18, seconds);
      const heatBoost = bucket === 0 ? 1.3 : bucket === 1 ? 1.12 : 1;
      const ashFade = crumbling && !exit
        ? 1 - smoothstep(CRUMBLE_AT + particle.crumbleDelay, meta.duration + 0.1, seconds) * 0.7
        : 1;
      const alpha =
        (0.16 + localForge * 0.55 + (forged ? 0 : 0.18)) *
        flicker * birth * fade * ashFade * heatBoost *
        (particle.edge ? 1.2 : 0.75);
      if (alpha <= 0.004) continue;

      const glowSize =
        (1.7 + particle.size * (1 + localForge * 0.7)) *
        (particle.edge ? 1.15 : 0.88) *
        (bucket === 0 ? 1.25 : 1);
      ctx.globalAlpha = clamp(alpha * 0.55, 0, 1);
      ctx.drawImage(sprite, particle.x - glowSize, particle.y - glowSize, glowSize * 2, glowSize * 2);
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.fillStyle = coreColors[bucket];
      const core = particle.size * (particle.edge ? 0.7 : 0.45);
      ctx.fillRect(particle.x - core / 2, particle.y - core / 2, core, core);
    }
    ctx.restore();

    paintShimmer(seconds);

    if (pointer && pointer.active && !exit && !reducedMotion) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.12 * (1 - assembledGlobal * 0.4);
      ctx.drawImage(sprites.gold, pointer.x - 24, pointer.y - 24, 48, 48);
      ctx.restore();
    }
  }

  function finish(target) {
    if (!exit) {
      exit = {
        startedAt: lastSeconds,
        duration: reducedMotion ? 0.26 : EXIT_DURATION,
        progress: 0,
        x: target && Number.isFinite(target.x) ? target.x : width / 2,
        y: target && Number.isFinite(target.y) ? target.y : height / 2,
      };
    }
    return exit.duration;
  }

  function getPhase(seconds) {
    if (exit || seconds >= CRUMBLE_AT) return 'Ash returns to the fire';
    if (seconds < STRIKE_AT) return 'Sparks climb the dark';
    if (seconds < FORGED_AT) return 'The strike lands';
    if (seconds < EMBER_AT) return 'A whale is forged';
    return 'Cooling to ember';
  }

  function dispose() {
    disposed = true;
    particles = [];
    motes = [];
    background = null;
    furnace = null;
    shimmer = null;
    backdropGradient = null;
    furnaceFallback = null;
    exit = null;
  }

  resize(width, height, dpr);
  return { resize, render, finish, getPhase, dispose };
}
