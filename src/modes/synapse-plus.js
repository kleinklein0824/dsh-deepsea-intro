/**
 * Living constellation — an electric plexus that learns the shape of a whale.
 *
 * The opening is deliberately sparse: a handful of nerve cores illuminate their
 * routes before the travelling particles appear. During the resolved phase,
 * signals run along the spine and silhouette, followed by one cyan/violet heart
 * wave. The plexus finally opens into three constellation arcs and goes dark.
 */

import { clamp, easeInOutCubic, easeOutCubic, random, smoothstep } from '../core/particles.js';
import { SpatialGrid } from '../core/grid.js';
import { createGlowSprite } from '../core/whale.js';
import { resolvePalette, rgba, mixColor } from '../core/palette.js';

export const meta = {
  id: 'synapse-plus',
  title: 'Living constellation',
  description: 'Electric paths gather into a whale, carry a heartbeat, then unfold as constellations.',
  duration: 4.4,
  hold: false,
  holdUntil: 4.4,
  interactive: true,
};

const TAU = Math.PI * 2;
const PARTICLE_COUNT = 2200;
const MAX_LINKS = 500;
const PATH_COUNT = 42;
const CORE_COUNT = 18;
const LINK_DISTANCE = 36;
const CONVERGE_START = 0.48;
const CONVERGE_END = 1.9;
const WAVE_START = 2.16;
const WAVE_END = 2.94;
const RELEASE_START = 3.28;
const RELEASE_END = 4.08;

function logoLayout(width, height) {
  const scale = Math.min((width * 0.58) / 24, (height * 0.6) / 18);
  return { scale, x: width * 0.5 - 12 * scale, y: height * 0.5 - 9 * scale };
}

function logoPoint(logo, index) {
  const points = logo && logo.points;
  if (!points || !points.length) {
    const angle = (index / 64) * TAU;
    return { x: 12 + Math.cos(angle) * 9, y: 9 + Math.sin(angle) * 5, edge: 1 };
  }
  return points[index % points.length];
}

function quadratic(a, b, c, t) {
  const u = 1 - t;
  return u * u * a + 2 * u * t * b + t * t * c;
}

export function createRenderer(canvas, options = {}) {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) throw new Error('Living constellation requires a Canvas2D context');
  const palette = resolvePalette(meta.id, options.palette);

  const rand = random(options.seed ?? 0x6c697665);
  const reducedMotion = Boolean(options.reducedMotion);
  const particleScale = clamp(options.particleScale ?? 1, 0.3, 2);
  const count = Math.round(PARTICLE_COUNT * particleScale);
  const pathCount = Math.max(12, Math.round(PATH_COUNT * Math.min(particleScale, 1)));

  let width = Math.max(1, options.width || canvas.clientWidth || 1);
  let height = Math.max(1, options.height || canvas.clientHeight || 1);
  let dpr = clamp(options.dpr || 1, 1, 2.5);
  let lastSeconds = 0;
  let particles = [];
  let paths = [];
  let cores = [];
  let spine = [];
  let rim = [];
  let exit = null;
  let disposed = false;
  let pointerX = 0;
  let pointerY = 0;
  let pointerEnergy = 0;

  const grid = new SpatialGrid(LINK_DISTANCE);
  const sprites = {
    cyan: createGlowSprite(palette.primary, 32),
    violet: createGlowSprite(palette.secondary, 32),
    heart: createGlowSprite(palette.secondarySoft, 64),
  };

  function rebuild() {
    const layout = logoLayout(width, height);
    const cx = width * 0.5;
    const cy = height * 0.5;
    const reach = Math.max(width, height);
    const routeTargets = Array.from({ length: pathCount }, (_, i) => {
      const source = logoPoint(options.logo, Math.floor((i / pathCount) * 997));
      return {
        x: layout.x + source.x * layout.scale,
        y: layout.y + source.y * layout.scale,
      };
    });

    paths = routeTargets.map((target, i) => {
      const angle = (i / pathCount) * TAU + (rand() - 0.5) * 0.24;
      const radius = reach * (0.43 + rand() * 0.17);
      const sx = cx + Math.cos(angle) * radius;
      const sy = cy + Math.sin(angle) * radius * 0.65;
      const bend = (i % 2 ? 1 : -1) * reach * (0.055 + rand() * 0.08);
      return {
        sx,
        sy,
        cx: (sx + target.x) * 0.5 - Math.sin(angle) * bend,
        cy: (sy + target.y) * 0.5 + Math.cos(angle) * bend,
        tx: target.x,
        ty: target.y,
        phase: rand(),
      };
    });

    particles = Array.from({ length: count }, (_, i) => {
      const source = logoPoint(options.logo, i * 7 + Math.floor(rand() * 17));
      const tx = layout.x + source.x * layout.scale + (rand() - 0.5) * 1.1;
      const ty = layout.y + source.y * layout.scale + (rand() - 0.5) * 1.1;
      let nearest = 0;
      let best = Infinity;
      for (let p = 0; p < paths.length; p += 1) {
        const dx = paths[p].tx - tx;
        const dy = paths[p].ty - ty;
        const d2 = dx * dx + dy * dy;
        if (d2 < best) { best = d2; nearest = p; }
      }
      const lane = i % 3;
      const u = clamp((source.x - 1) / 22, 0, 1);
      const theta = -2.72 + u * 2.5 + lane * 0.07;
      const arcX = cx + Math.cos(theta) * width * (0.39 + lane * 0.035);
      const arcY = height * 0.72 + Math.sin(theta) * height * (0.43 + lane * 0.04);
      return {
        tx, ty, path: nearest,
        offset: rand() * 0.18,
        size: 0.55 + rand() * 0.85 + (source.edge ? 0.25 : 0),
        alpha: 0.36 + rand() * 0.54,
        violet: rand() > 0.72,
        phase: rand() * TAU,
        lane, arcX, arcY,
        x: paths[nearest].sx,
        y: paths[nearest].sy,
      };
    });

    // The first lights are structural anchors, not an already-visible star field.
    cores = Array.from({ length: CORE_COUNT }, (_, i) => {
      const path = paths[Math.floor((i / CORE_COUNT) * paths.length)];
      return { path, phase: rand() * TAU, size: 1.6 + rand() * 1.3 };
    });

    spine = Array.from({ length: 72 }, (_, i) => {
      const u = i / 71;
      return { x: layout.x + (3.4 + u * 15.7) * layout.scale, y: layout.y + (8.3 + Math.sin(u * Math.PI) * 0.5) * layout.scale };
    });
    rim = Array.from({ length: 120 }, (_, i) => {
      const source = logoPoint(options.logo, Math.floor((i / 120) * 1200));
      return { x: layout.x + source.x * layout.scale, y: layout.y + source.y * layout.scale };
    }).sort((a, b) => Math.atan2(a.y - cy, a.x - cx) - Math.atan2(b.y - cy, b.x - cx));
  }

  function resize(nextWidth, nextHeight, nextDpr = dpr) {
    width = Math.max(1, nextWidth || 1);
    height = Math.max(1, nextHeight || 1);
    dpr = clamp(nextDpr || 1, 1, 2.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    if (canvas.style) {
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    rebuild();
  }

  function paintBackground(seconds, globalFade) {
    const bg = ctx.createLinearGradient(0, 0, 0, height);
    bg.addColorStop(0, mixColor(palette.background, palette.primary, 0.025));
    bg.addColorStop(0.58, mixColor(palette.background, palette.secondary, 0.04));
    bg.addColorStop(1, palette.backgroundDeep);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    const breathe = reducedMotion ? 0 : Math.sin(seconds * 0.7) * 0.012;
    const halo = ctx.createRadialGradient(width * 0.47, height * 0.49, 0, width * 0.47, height * 0.49, Math.max(width, height) * 0.58);
    halo.addColorStop(0, rgba(palette.secondary, (0.055 + breathe) * globalFade));
    halo.addColorStop(0.52, rgba(palette.primary, 0.026 * globalFade));
    halo.addColorStop(1, rgba(palette.backgroundDeep, 0));
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, width, height);
  }

  function paintPaths(seconds, fade) {
    const ignition = smoothstep(0.06, 0.62, seconds);
    const handoff = 1 - smoothstep(1.38, 2.05, seconds) * 0.68;
    const alpha = ignition * handoff * fade;
    if (alpha <= 0.001) return;

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineWidth = 0.65;
    ctx.strokeStyle = rgba(palette.primary, 0.34);
    ctx.globalAlpha = alpha * 0.48;
    ctx.beginPath();
    for (const path of paths) {
      const reveal = reducedMotion ? 1 : smoothstep(path.phase * 0.22, 0.72 + path.phase * 0.22, seconds);
      const ex = quadratic(path.sx, path.cx, path.tx, reveal);
      const ey = quadratic(path.sy, path.cy, path.ty, reveal);
      ctx.moveTo(path.sx, path.sy);
      ctx.quadraticCurveTo(path.cx, path.cy, ex, ey);
    }
    ctx.stroke();

    // A moving charge on each route makes the initial sparse network legible.
    if (!reducedMotion && seconds < 1.65) {
      for (const path of paths) {
        const t = (seconds * 0.47 + path.phase) % 1;
        const x = quadratic(path.sx, path.cx, path.tx, t);
        const y = quadratic(path.sy, path.cy, path.ty, t);
        ctx.globalAlpha = alpha * (0.34 + 0.4 * Math.sin(t * Math.PI));
        ctx.drawImage(sprites.cyan, x - 4, y - 4, 8, 8);
      }
    }
    ctx.restore();
  }

  function paintCores(seconds, fade) {
    const assembly = smoothstep(0.25, 1.8, seconds);
    const release = smoothstep(RELEASE_START, RELEASE_END, seconds);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const core of cores) {
      const path = core.path;
      const travel = reducedMotion ? assembly : easeInOutCubic(assembly);
      const x0 = quadratic(path.sx, path.cx, path.tx, travel);
      const y0 = quadratic(path.sy, path.cy, path.ty, travel);
      const x = x0 + (width * 0.5 - x0) * release * 0.36;
      const y = y0 + (height * 0.32 - y0) * release;
      const twinkle = reducedMotion ? 0.8 : 0.72 + Math.sin(seconds * 2.4 + core.phase) * 0.28;
      ctx.globalAlpha = smoothstep(0.02, 0.2 + core.phase * 0.04, seconds) * fade * twinkle;
      const size = core.size * (2.6 + assembly * 0.6);
      ctx.drawImage(sprites.cyan, x - size, y - size, size * 2, size * 2);
      ctx.fillStyle = palette.highlight;
      ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
    }
    ctx.restore();
  }

  function updateParticles(seconds, pointer, fade) {
    const release = easeInOutCubic(smoothstep(RELEASE_START, RELEASE_END, seconds));
    const convergeBase = reducedMotion
      ? smoothstep(0.12, 1.1, seconds)
      : smoothstep(CONVERGE_START, CONVERGE_END, seconds);
    const targetPointer = pointer && pointer.active && !exit ? 1 : 0;
    pointerEnergy += (targetPointer - pointerEnergy) * 0.12;
    if (pointer && pointer.active) {
      pointerX += (pointer.x - pointerX) * 0.2;
      pointerY += (pointer.y - pointerY) * 0.2;
    }

    const visible = smoothstep(0.42, 1.48, seconds) * fade;
    const live = smoothstep(1.4, 1.95, seconds) * (1 - release * 0.5);
    for (const particle of particles) {
      const path = paths[particle.path];
      const local = clamp((convergeBase - particle.offset) / (1 - particle.offset), 0, 1);
      const travel = easeInOutCubic(local);
      let x = quadratic(path.sx, path.cx, particle.tx, travel);
      let y = quadratic(path.sy, path.cy, particle.ty, travel);
      if (!reducedMotion && live > 0) {
        x += Math.sin(seconds * 1.15 + particle.phase) * 0.65 * live;
        y += Math.cos(seconds * 0.93 + particle.phase) * 0.55 * live;
      }
      x += (particle.arcX - x) * release;
      y += (particle.arcY - y) * release;

      if (pointerEnergy > 0.01 && !reducedMotion) {
        const dx = x - pointerX;
        const dy = y - pointerY;
        const distance = Math.hypot(dx, dy) || 1;
        if (distance < 92) {
          const force = (1 - distance / 92) * 8 * pointerEnergy;
          x += (dx / distance) * force;
          y += (dy / distance) * force;
        }
      }
      if (exit) {
        const collapse = easeInOutCubic(exit.progress);
        x += (exit.x - x) * collapse;
        y += (exit.y - y) * collapse;
      }
      particle.x = x;
      particle.y = y;
      particle.drawAlpha = particle.alpha * visible * smoothstep(0.4 + particle.offset, 1.15 + particle.offset, seconds);
    }
  }

  function paintLinks(seconds, fade) {
    const strength = smoothstep(0.75, 1.8, seconds) * (1 - smoothstep(4.0, 4.4, seconds)) * fade;
    if (strength < 0.005) return;
    grid.clear();
    for (const particle of particles) {
      if (particle.drawAlpha > 0.08) grid.insert(particle, particle.x, particle.y);
    }

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineWidth = 0.55;
    let drawn = 0;
    // Sample widely, then let SpatialGrid reject all non-local pairs.
    const stride = Math.max(1, Math.floor(particles.length / 760));
    for (let i = 0; i < particles.length && drawn < MAX_LINKS; i += stride) {
      const source = particles[i];
      if (source.drawAlpha < 0.08) continue;
      const neighbors = grid.nearby(source.x, source.y, LINK_DISTANCE);
      for (const other of neighbors) {
        if (other === source || other.drawAlpha < 0.08) continue;
        if (other.x < source.x || (other.x === source.x && other.y < source.y)) continue;
        const dx = other.x - source.x;
        const dy = other.y - source.y;
        const distance = Math.hypot(dx, dy);
        if (distance > LINK_DISTANCE || distance < 2) continue;
        const local = (1 - distance / LINK_DISTANCE) * strength * Math.min(source.drawAlpha, other.drawAlpha);
        ctx.globalAlpha = local * 0.19;
        ctx.strokeStyle = source.violet || other.violet ? palette.secondary : palette.primary;
        ctx.beginPath();
        ctx.moveTo(source.x, source.y);
        ctx.lineTo(other.x, other.y);
        ctx.stroke();
        drawn += 1;
        if (drawn >= MAX_LINKS) break;
      }
    }
    ctx.restore();
  }

  function paintParticles(seconds, fade) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const particle of particles) {
      const alpha = particle.drawAlpha * (1 - smoothstep(3.98 + particle.lane * 0.055, 4.4, seconds));
      if (alpha < 0.008) continue;
      const size = particle.size * (0.75 + smoothstep(0.65, 1.8, seconds) * 0.45);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = particle.violet
        ? mixColor(palette.secondary, palette.highlight, 0.4)
        : mixColor(palette.primary, palette.highlight, 0.3);
      ctx.fillRect(particle.x - size * 0.5, particle.y - size * 0.5, size, size);
      if (size > 1.35 && particle.violet) {
        ctx.globalAlpha = alpha * 0.1;
        ctx.drawImage(sprites.violet, particle.x - 3, particle.y - 3, 6, 6);
      }
    }
    ctx.restore();
  }

  function traceNodes(nodes, progress, reverse) {
    if (nodes.length < 2) return;
    ctx.beginPath();
    const total = nodes.length - 1;
    const head = clamp(progress, 0, 1) * total;
    const tail = Math.max(0, head - 12);
    const from = Math.floor(tail);
    const to = Math.min(total, Math.ceil(head));
    for (let i = from; i <= to; i += 1) {
      const index = reverse ? total - i : i;
      const node = nodes[index];
      if (i === from) ctx.moveTo(node.x, node.y);
      else ctx.lineTo(node.x, node.y);
    }
    ctx.stroke();
  }

  function paintNeuralPulses(seconds, fade) {
    if (reducedMotion || seconds < 1.72 || seconds > 3.42) return;
    const envelope = smoothstep(1.72, 1.95, seconds) * (1 - smoothstep(3.14, 3.42, seconds)) * fade;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (let i = 0; i < 3; i += 1) {
      const progress = (seconds - 1.72) * 0.92 - i * 0.32;
      if (progress < 0 || progress > 1.15) continue;
      ctx.globalAlpha = envelope * 0.72;
      ctx.strokeStyle = i === 1 ? palette.secondarySoft : palette.primarySoft;
      ctx.lineWidth = 1.25;
      traceNodes(spine, progress, false);
      traceNodes(rim, progress - 0.12, i % 2 === 0);
    }
    ctx.restore();
  }

  function paintHeartWave(seconds, fade) {
    if (seconds < WAVE_START || seconds > WAVE_END) return;
    const t = clamp((seconds - WAVE_START) / (WAVE_END - WAVE_START), 0, 1);
    const eased = reducedMotion ? 0.42 : easeOutCubic(t);
    const envelope = Math.sin(t * Math.PI) * fade;
    const hx = width * 0.425;
    const hy = height * 0.535;
    const radius = 8 + eased * Math.min(width, height) * 0.48;

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = envelope * 0.3;
    ctx.drawImage(sprites.heart, hx - 26, hy - 26, 52, 52);
    const ring = ctx.createRadialGradient(hx, hy, Math.max(0, radius - 9), hx, hy, radius + 5);
    ring.addColorStop(0, rgba(palette.primary, 0));
    ring.addColorStop(0.62, rgba(palette.primary, 0.12));
    ring.addColorStop(0.84, rgba(palette.secondary, 0.42));
    ring.addColorStop(1, rgba(palette.secondary, 0));
    ctx.globalAlpha = envelope;
    ctx.fillStyle = ring;
    ctx.beginPath();
    ctx.arc(hx, hy, radius + 5, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function paintPointer(fade) {
    if (pointerEnergy < 0.015 || reducedMotion || exit) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = pointerEnergy * 0.13 * fade;
    ctx.drawImage(sprites.cyan, pointerX - 32, pointerY - 32, 64, 64);
    ctx.globalAlpha = pointerEnergy * 0.24 * fade;
    ctx.strokeStyle = palette.primarySoft;
    ctx.lineWidth = 0.6;
    ctx.beginPath();
    ctx.arc(pointerX, pointerY, 22 + pointerEnergy * 5, 0, TAU);
    ctx.stroke();
    ctx.restore();
  }

  function render(seconds, pointer = null) {
    if (disposed) return;
    lastSeconds = seconds;
    if (exit) exit.progress = clamp((seconds - exit.startedAt) / exit.duration, 0, 1);
    const exitFade = exit ? 1 - exit.progress : 1;
    paintBackground(seconds, exitFade);
    paintPaths(seconds, exitFade);
    paintCores(seconds, exitFade);
    updateParticles(seconds, pointer, exitFade);
    paintLinks(seconds, exitFade);
    paintParticles(seconds, exitFade);
    paintNeuralPulses(seconds, exitFade);
    paintHeartWave(seconds, exitFade);
    paintPointer(exitFade);
  }

  function finish(target) {
    if (!exit) {
      exit = {
        startedAt: lastSeconds,
        duration: reducedMotion ? 0.24 : 0.52,
        progress: 0,
        x: target && Number.isFinite(target.x) ? target.x : width / 2,
        y: target && Number.isFinite(target.y) ? target.y : height / 2,
      };
    }
    return exit.duration;
  }

  function getPhase(seconds) {
    if (exit) return 'Returning to silence';
    if (seconds < 0.48) return 'Awakening neural pathways';
    if (seconds < 1.9) return 'Gathering the living signal';
    if (seconds < WAVE_START) return 'A whale in the plexus';
    if (seconds < WAVE_END) return 'One luminous heartbeat';
    if (seconds < RELEASE_START) return 'Signals along the spine';
    if (seconds < RELEASE_END) return 'Opening the constellation';
    return 'The last stars fade';
  }

  function dispose() {
    disposed = true;
    particles = [];
    paths = [];
    cores = [];
    spine = [];
    rim = [];
    exit = null;
    grid.clear();
  }

  resize(width, height, dpr);
  return { resize, render, finish, getPhase, dispose };
}
