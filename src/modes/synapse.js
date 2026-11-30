/**
 * Mode 3 — Neural tide (Canvas2D).
 *
 * A plexus, not a particle cloud: 3,000 points, 150 of them core nodes, and a
 * proximity mesh rebuilt every frame through SpatialGrid. Connections are what
 * make it read as a nervous system, so the line budget is fixed (MAX_LINKS) and
 * the grid does the filtering — never an O(n²) sweep.
 *
 * Choreography (seconds):
 *   0.0–0.9  scattered signals converge
 *   0.9–2.0  the whale resolves, mesh tightens
 *   2.0–2.6  core-node flare along the spine
 *   2.6–3.4  rising dust, auto-finish
 */

import { clamp, easeInOutCubic, easeOutCubic, random, smoothstep, springStep } from '../core/particles.js';
import { SpatialGrid } from '../core/grid.js';
import { createGlowSprite } from '../core/whale.js';
import { mixColor, resolvePalette, rgba } from '../core/palette.js';

export const meta = {
  id: 'synapse',
  title: 'Neural tide',
  description: 'A plexus converges, flares along the spine, then rises as dust.',
  duration: 3.4,
  hold: false,
  holdUntil: 3.4,
  interactive: true,
};

const TAU = Math.PI * 2;
const CONVERGE_START = 0.9;
const CONVERGE_END = 2.0;
const FLARE_START = 2.0;
const FLARE_END = 2.6;
const DUST_START = 2.6;
const EXIT_DURATION = 0.6;
const MAX_LINKS = 420;
const CORE_NODES = 150;

function logoLayout(width, height) {
  const scale = Math.min((width * 0.56) / 24, (height * 0.58) / 18);
  return { scale, x: width * 0.5 - 12 * scale, y: height * 0.5 - 9 * scale };
}

function logoPoint(logo, index) {
  const points = logo && logo.points;
  if (!points || !points.length) {
    const angle = (index / 64) * TAU;
    return { x: 12 + Math.cos(angle) * 9, y: 9 + Math.sin(angle) * 5, edge: 0 };
  }
  return points[index % points.length];
}

export function createRenderer(canvas, options = {}) {
  const palette = resolvePalette(meta.id, options.palette);
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) throw new Error('Neural tide requires a Canvas2D context');

  const rand = random(options.seed ?? 0x51a4e5);
  const reducedMotion = Boolean(options.reducedMotion);
  const particleScale = clamp(options.particleScale ?? 1, 0.3, 2);
  const count = Math.round(3000 * particleScale);
  const coreCount = Math.min(CORE_NODES, Math.floor(count * 0.12));

  let width = Math.max(1, options.width || canvas.clientWidth || 1);
  let height = Math.max(1, options.height || canvas.clientHeight || 1);
  let dpr = clamp(options.dpr || 1, 1, 2.5);
  let lastSeconds = 0;
  let exit = null;
  let disposed = false;
  let particles = [];
  let core = [];
  let dust = [];
  const grid = new SpatialGrid(44);
  const sprites = {
    cyan: createGlowSprite(palette.primary, 32),
    blue: createGlowSprite(palette.secondary, 32),
    flare: createGlowSprite(palette.highlight, 64),
  };

  function rebuild() {
    const layout = logoLayout(width, height);
    particles = Array.from({ length: count }, (_, i) => {
      const source = logoPoint(options.logo, i);
      const tx = layout.x + source.x * layout.scale + (rand() - 0.5) * 1.4;
      const ty = layout.y + source.y * layout.scale + (rand() - 0.5) * 1.4;
      const angle = rand() * TAU;
      const radius = Math.max(width, height) * (0.35 + rand() * 0.55);
      return {
        x: width / 2 + Math.cos(angle) * radius,
        y: height / 2 + Math.sin(angle) * radius,
        tx,
        ty,
        vx: 0,
        vy: 0,
        size: 0.55 + rand() * 0.95 + (source.edge ? 0.3 : 0),
        phase: rand() * TAU,
        hue: rand(),
        core: i < coreCount,
        dust: 0.85 + rand() * 0.3,
        sway: rand() * TAU,
      };
    });
    core = particles.slice(0, coreCount);
    dust = Array.from({ length: Math.round(70 * Math.min(particleScale, 1.4)) }, () => ({
      u: rand(),
      v: rand(),
      size: 1 + rand() * 2.4,
      speed: 0.04 + rand() * 0.09,
      alpha: 0.08 + rand() * 0.2,
      sway: rand() * TAU,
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
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, mixColor(palette.background, palette.secondary, 0.06));
    gradient.addColorStop(0.55, mixColor(palette.background, palette.primary, 0.035));
    gradient.addColorStop(1, palette.backgroundDeep);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    const halo = ctx.createRadialGradient(width / 2, height * 0.5, 0, width / 2, height * 0.5, Math.max(width, height) * 0.55);
    const shimmer = 0.05 + 0.03 * Math.sin(seconds * 0.7);
    halo.addColorStop(0, rgba(palette.secondary, shimmer));
    halo.addColorStop(0.55, rgba(palette.secondary, 0.02));
    halo.addColorStop(1, rgba(palette.backgroundDeep, 0));
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, width, height);
  }

  function paintDust(seconds) {
    if (reducedMotion) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const mote of dust) {
      const rise = (mote.v + seconds * mote.speed) % 1.15;
      const y = height * (1.05 - rise);
      const x = mote.u * width + Math.sin(seconds * 0.6 + mote.sway) * 10;
      ctx.globalAlpha = mote.alpha * smoothstep(0.2, 1.0, seconds);
      ctx.drawImage(sprites.blue, x - mote.size, y - mote.size, mote.size * 2, mote.size * 2);
    }
    ctx.restore();
  }

  function paintLinks(assembly, exitFade, seconds) {
    const dustT = clamp((seconds - DUST_START) / 0.8, 0, 1);
    const offsetFor = (particle) => ({
      x: particle.x + Math.sin(seconds * 1.1 + particle.sway) * dustT * 6,
      y: particle.y - dustT * 26 * particle.dust,
    });
    grid.clear();
    for (const particle of particles) {
      const offset = offsetFor(particle);
      grid.insert(particle, offset.x, offset.y);
    }

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineWidth = 0.55;
    let drawn = 0;
    const stride = Math.max(1, Math.floor(particles.length / 900));
    for (let i = 0; i < particles.length && drawn < MAX_LINKS; i += stride) {
      const source = particles[i];
      const sourceOffset = offsetFor(source);
      const neighbors = grid.nearby(sourceOffset.x, sourceOffset.y, 42);
      for (const other of neighbors) {
        if (other === source) continue;
        const otherOffset = offsetFor(other);
        const dx = otherOffset.x - sourceOffset.x;
        const dy = otherOffset.y - sourceOffset.y;
        if (otherOffset.x < sourceOffset.x || (otherOffset.x === sourceOffset.x && otherOffset.y < sourceOffset.y)) continue;
        const distance = Math.hypot(dx, dy);
        if (distance > 42) continue;
        const strength = (1 - distance / 42) * 0.2 * assembly * exitFade;
        if (strength < 0.012) continue;
        ctx.globalAlpha = strength;
        ctx.strokeStyle = source.core || other.core ? rgba(palette.primarySoft, 0.9) : rgba(palette.secondary, 0.8);
        ctx.beginPath();
        ctx.moveTo(sourceOffset.x, sourceOffset.y);
        ctx.lineTo(otherOffset.x, otherOffset.y);
        ctx.stroke();
        drawn += 1;
        if (drawn >= MAX_LINKS) break;
      }
    }
    ctx.restore();
  }

  function paintParticles(seconds, pointer, dt, assembly, exitFade) {
    const flareT = clamp((seconds - FLARE_START) / (FLARE_END - FLARE_START), 0, 1);
    const flair = Math.sin(flareT * Math.PI);
    const dustT = clamp((seconds - DUST_START) / 0.8, 0, 1);

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    for (const particle of particles) {
      if (pointer && pointer.active && !reducedMotion && !exit) {
        const dx = particle.x - pointer.x;
        const dy = particle.y - pointer.y;
        const distance = Math.hypot(dx, dy) || 1;
        if (distance < 100) {
          const force = (1 - distance / 100) * 0.6;
          particle.x += (dx / distance) * force;
          particle.y += (dy / distance) * force;
        }
      }

      if (exit) {
        const collapse = easeInOutCubic(exit.progress);
        particle.tx = exit.x + (particle.tx - exit.x) * (1 - collapse * 0.94);
        particle.ty = exit.y + (particle.ty - exit.y) * (1 - collapse * 0.94);
        particle.x += (particle.tx - particle.x) * 0.16;
        particle.y += (particle.ty - particle.y) * 0.16;
      } else if (reducedMotion) {
        particle.x += (particle.tx - particle.x) * 0.18;
        particle.y += (particle.ty - particle.y) * 0.18;
      } else {
        springStep(particle, dt, 58, 11);
      }

      // Rising dust: a small upward offset that grows after the flare.
      const rise = dustT * 26 * particle.dust;
      const sway = Math.sin(seconds * 1.1 + particle.sway) * dustT * 6;
      const px = particle.x + sway;
      const py = particle.y - rise;

      const twinkle = 0.66 + 0.34 * Math.sin(seconds * 1.9 + particle.phase);
      let alpha = (0.24 + assembly * 0.55) * twinkle * exitFade;
      if (particle.core) alpha *= 1 + flair * 0.7;
      if (particle.core) {
        const size = 2.6 + flair * 5 + particle.size * 1.2;
        ctx.globalAlpha = clamp(alpha * 0.3, 0, 1);
        ctx.drawImage(sprites.cyan, px - size, py - size, size * 2, size * 2);
      }
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.fillStyle = particle.hue > 0.55 ? palette.secondarySoft : palette.primarySoft;
      const size = particle.size * (0.9 + assembly * 0.5);
      ctx.fillRect(px - size / 2, py - size / 2, size, size);
    }

    if (flair > 0.001 && !exit) {
      const radius = Math.max(width, height) * (0.1 + flair * 0.36);
      ctx.globalAlpha = flair * 0.5;
      ctx.drawImage(sprites.flare, width / 2 - radius, height * 0.48 - radius, radius * 2, radius * 2);
    }
    ctx.restore();

    return easeOutCubic(assembly);
  }

  function render(seconds, pointer = null) {
    if (disposed) return;
    const dt = clamp(seconds - lastSeconds || 1 / 60, 1 / 240, 1 / 20);
    lastSeconds = seconds;
    if (exit) exit.progress = clamp((seconds - exit.startedAt) / exit.duration, 0, 1);

    const convergeT = clamp((seconds - 0) / CONVERGE_END, 0, 1);
    const assembly = easeInOutCubic(clamp((seconds - 0.25) / (CONVERGE_START + 0.9), 0, 1));
    const exitFade = exit ? 1 - exit.progress * 0.7 : 1;

    paintBackground(seconds);
    paintDust(seconds);
    paintLinks(assembly, exitFade, seconds);
    paintParticles(seconds, pointer, dt, assembly, exitFade);

    if (pointer && pointer.active && !exit) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.12;
      ctx.drawImage(sprites.cyan, pointer.x - 30, pointer.y - 30, 60, 60);
      ctx.restore();
    }

    void convergeT;
  }

  function finish(target) {
    if (!exit) {
      exit = {
        startedAt: lastSeconds,
        duration: reducedMotion ? 0.28 : EXIT_DURATION,
        progress: 0,
        x: target && Number.isFinite(target.x) ? target.x : width / 2,
        y: target && Number.isFinite(target.y) ? target.y : height / 2,
      };
    }
    return exit.duration;
  }

  function getPhase(seconds) {
    if (exit) return 'Releasing the mesh';
    if (seconds < 0.9) return 'Converging signals';
    if (seconds < 2.0) return 'Linking the plexus';
    if (seconds < 2.6) return 'Core flare';
    return 'Rising dust';
  }

  function dispose() {
    disposed = true;
    particles = [];
    core = [];
    dust = [];
    exit = null;
  }

  resize(width, height, dpr);
  return { resize, render, finish, getPhase, dispose };
}
