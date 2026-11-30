import {
  clamp,
  easeInOutCubic,
  easeOutCubic,
  random,
  smoothstep,
  springStep,
} from '../core/particles.js';
import { createGlowSprite } from '../core/whale.js';
import { mixColor, resolvePalette, rgba } from '../core/palette.js';

export const meta = {
  id: 'sonar',
  title: 'Whale song',
  description: 'Two sonar waves wake a constellation hidden in the deep.',
  duration: 4.4,
  hold: true,
  holdUntil: 2.6,
  interactive: true,
};

const TAU = Math.PI * 2;
const RING_STARTS = [0.42, 1.38];
const RING_TRAVEL = 1.34;
const EXIT_DURATION = 0.78;
const INIT_LINES = [
  ['INITIALIZING DEEP-SEA LINK', 0.12, 0.78],
  ['LISTENING FOR A WHALE SONG', 0.84, 1.52],
  ['SIGNAL FOUND  ·  NORTH PACIFIC', 1.72, 2.62],
];

/** Return the radius of an expanding, critically-underdamped sonar front. */
export function sonarRingRadius(seconds, start, maxRadius, reducedMotion = false) {
  const t = Math.max(0, seconds - start);
  const linear = clamp(t / RING_TRAVEL, 0, 1);
  if (reducedMotion) return maxRadius * easeOutCubic(linear);
  // A restrained Z/wave-like overshoot, followed by a quick physical settle.
  const attack = easeOutCubic(clamp(t / (RING_TRAVEL * 0.78), 0, 1));
  const settle = Math.exp(-3.7 * t) * Math.sin(8.4 * t) * 0.085;
  return Math.max(0, maxRadius * (attack + settle * smoothstep(0, 0.16, t)));
}

/**
 * Pure reveal envelope for a point at `distance` from the sonar origin.
 * The returned value combines a dim revealed state with the bright wavefront.
 */
export function sonarRevealAt(distance, ringRadii, waveWidth = 54) {
  let revealed = 0;
  let crest = 0;
  for (const radius of ringRadii) {
    if (!Number.isFinite(radius) || radius < distance) continue;
    revealed = Math.max(revealed, 0.52);
    const behind = radius - distance;
    const glow = Math.exp(-(behind * behind) / (2 * waveWidth * waveWidth));
    crest = Math.max(crest, glow * (1 - clamp(behind / (waveWidth * 5), 0, 0.72)));
  }
  return clamp(revealed + crest, 0, 1);
}

function logoLayout(width, height) {
  const scale = Math.min((width * 0.54) / 24, (height * 0.56) / 18);
  return {
    scale,
    x: width * 0.5 - 12 * scale,
    y: height * 0.48 - 9 * scale,
  };
}

function logoPoint(logo, index) {
  const points = logo?.points;
  if (!points?.length) {
    const angle = (index / 96) * TAU;
    return { x: 12 + Math.cos(angle) * 9, y: 9 + Math.sin(angle) * 5, edge: 0 };
  }
  return points[index % points.length];
}

export function createRenderer(canvas, options = {}) {
  const palette = resolvePalette(meta.id, options.palette);
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) throw new Error('Sonar requires a Canvas2D context');

  const rand = random(options.seed ?? 0x5ea50a);
  const reducedMotion = Boolean(options.reducedMotion);
  const particleScale = clamp(options.particleScale ?? 1, 0.2, 2);
  const count = Math.round(980 * particleScale);
  let width = Math.max(1, options.width || canvas.clientWidth || 1);
  let height = Math.max(1, options.height || canvas.clientHeight || 1);
  let dpr = Math.max(1, options.dpr || 1);
  let lastSeconds = 0;
  let exit = null;
  let disposed = false;
  let particles = [];
  let bubbles = [];
  let sprites;

  const rings = RING_STARTS.map((start, index) => ({
    start,
    x: 0,
    y: 0,
    tx: 0,
    ty: 0,
    vx: 0,
    vy: 0,
    index,
  }));

  function rebuildParticles() {
    const layout = logoLayout(width, height);
    particles = Array.from({ length: count }, (_, i) => {
      const source = logoPoint(options.logo, i);
      const tx = layout.x + source.x * layout.scale + (rand() - 0.5) * 1.15;
      const ty = layout.y + source.y * layout.scale + (rand() - 0.5) * 1.15;
      return {
        x: tx,
        y: ty,
        tx,
        ty,
        vx: 0,
        vy: 0,
        size: (source.edge ? 1.25 : 0.72) + rand() * 0.72,
        phase: rand() * TAU,
        cyan: rand() > 0.22,
        distance: Math.hypot(tx - width / 2, ty - height / 2),
      };
    });
  }

  function rebuildBubbles() {
    const amount = Math.round(42 * Math.min(particleScale, 1.25));
    bubbles = Array.from({ length: amount }, () => ({
      u: rand(),
      v: rand(),
      radius: 0.65 + rand() * 2.15,
      speed: 0.018 + rand() * 0.032,
      drift: rand() * TAU,
      alpha: 0.12 + rand() * 0.3,
    }));
  }

  function resize(nextWidth, nextHeight, nextDpr = dpr) {
    width = Math.max(1, nextWidth || 1);
    height = Math.max(1, nextHeight || 1);
    dpr = Math.max(1, nextDpr || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    if (canvas.style) {
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    rebuildParticles();
    rebuildBubbles();
  }

  function paintBackground(seconds) {
    const ocean = ctx.createLinearGradient(0, 0, 0, height);
    ocean.addColorStop(0, mixColor(palette.background, palette.primary, 0.08));
    ocean.addColorStop(0.5, mixColor(palette.background, palette.secondary, 0.04));
    ocean.addColorStop(1, palette.backgroundDeep);
    ctx.fillStyle = ocean;
    ctx.fillRect(0, 0, width, height);

    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let band = 0; band < 3; band += 1) {
      const y = height * (0.1 + band * 0.105);
      const drift = reducedMotion ? 0 : Math.sin(seconds * 0.18 + band) * width * 0.035;
      const aurora = ctx.createLinearGradient(0, y - 70, 0, y + 150);
      aurora.addColorStop(0, rgba(palette.primary, 0));
      aurora.addColorStop(0.48, rgba(band === 1 ? palette.secondary : palette.primary, band === 1 ? 0.045 : 0.055));
      aurora.addColorStop(1, rgba(palette.secondary, 0));
      ctx.fillStyle = aurora;
      ctx.beginPath();
      ctx.moveTo(-40, y + 90);
      ctx.bezierCurveTo(width * 0.25 + drift, y - 70, width * 0.65 - drift, y + 40, width + 40, y - 35);
      ctx.lineTo(width + 40, y + 150);
      ctx.bezierCurveTo(width * 0.65, y + 120, width * 0.25, y + 160, -40, y + 190);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function paintBubbles(seconds) {
    ctx.save();
    ctx.strokeStyle = palette.primarySoft;
    ctx.lineWidth = 0.65;
    for (const bubble of bubbles) {
      const travel = reducedMotion ? 0 : seconds * bubble.speed;
      const y = height * (1.08 - ((bubble.v + travel) % 1.18));
      const x = bubble.u * width + (reducedMotion ? 0 : Math.sin(seconds * 0.55 + bubble.drift) * 8);
      ctx.globalAlpha = bubble.alpha * smoothstep(0.15, 0.8, seconds);
      ctx.beginPath();
      ctx.arc(x, y, bubble.radius, 0, TAU);
      ctx.stroke();
      ctx.globalAlpha *= 0.5;
      ctx.beginPath();
      ctx.arc(x - bubble.radius * 0.25, y - bubble.radius * 0.25, bubble.radius * 0.2, Math.PI, Math.PI * 1.65);
      ctx.stroke();
    }
    ctx.restore();
  }

  function paintRings(seconds, maxRadius) {
    const cx = width / 2;
    const cy = height / 2;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const ring of rings) {
      const radius = sonarRingRadius(seconds, ring.start, maxRadius, reducedMotion);
      ring.x = radius;
      if (seconds < ring.start || radius <= 0) continue;
      const life = 1 - smoothstep(maxRadius * 0.7, maxRadius * 1.08, radius);
      const intro = smoothstep(ring.start, ring.start + 0.14, seconds);
      const alpha = intro * (0.25 + life * 0.55) * (exit ? 1 - exit.progress : 1);
      const gradient = ctx.createRadialGradient(cx, cy, Math.max(0, radius - 18), cx, cy, radius + 20);
      gradient.addColorStop(0, rgba(palette.primary, 0));
      gradient.addColorStop(0.5, rgba(palette.primarySoft, alpha * 0.22));
      gradient.addColorStop(0.56, rgba(palette.primary, alpha));
      gradient.addColorStop(0.64, rgba(palette.secondary, alpha * 0.18));
      gradient.addColorStop(1, rgba(palette.secondary, 0));
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 36;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, TAU);
      ctx.stroke();
      ctx.strokeStyle = rgba(palette.highlight, alpha * 0.48);
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, TAU);
      ctx.stroke();
    }
    ctx.restore();
  }

  function paintWhale(seconds, pointer, dt) {
    const radii = rings.map((ring) => ring.x);
    const collapse = exit ? easeInOutCubic(exit.progress) : 0;
    const targetX = exit?.x ?? width / 2;
    const targetY = exit?.y ?? height / 2;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const p of particles) {
      const reveal = sonarRevealAt(p.distance, radii, Math.max(34, width * 0.035));
      let alpha = 0.03 + reveal * (0.52 + 0.3 * Math.sin(seconds * 1.4 + p.phase) ** 2);
      if (exit) alpha *= 1 - exit.progress * 0.45;

      if (!reducedMotion && pointer?.active && !exit) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const distance = Math.hypot(dx, dy) || 1;
        if (distance < 110) {
          const force = (1 - distance / 110) * 0.42;
          p.x += (dx / distance) * force;
          p.y += (dy / distance) * force;
        }
      }

      if (exit) {
        p.tx = targetX + (p.tx - width / 2) * (1 - collapse) * 0.06;
        p.ty = targetY + (p.ty - height / 2) * (1 - collapse) * 0.06;
      }

      if (reducedMotion || exit) {
        p.x += (p.tx - p.x) * (exit ? 0.12 + collapse * 0.25 : 1);
        p.y += (p.ty - p.y) * (exit ? 0.12 + collapse * 0.25 : 1);
      } else {
        springStep(p, dt, 42, 10);
      }

      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.fillStyle = p.cyan ? palette.primarySoft : palette.secondarySoft;
      const size = p.size * (0.75 + reveal * 0.65);
      ctx.fillRect(p.x - size / 2, p.y - size / 2, size, size);
      if (reveal > 0.5) {
        // A wide, very translucent bloom makes the lit region read as sound
        // rather than as brighter dots; the tight core keeps the silhouette.
        ctx.globalAlpha = alpha * (p.size > 1.15 ? 0.3 : 0.16);
        const glow = p.size > 1.15 ? 16 : 11;
        ctx.drawImage(sprites.cyan, p.x - glow / 2, p.y - glow / 2, glow, glow);
      }
    }
    ctx.restore();
  }

  function paintText(seconds) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '500 10px ui-monospace, SFMono-Regular, Consolas, monospace';
    for (const [text, start, end] of INIT_LINES) {
      const alpha = smoothstep(start, start + 0.18, seconds) * (1 - smoothstep(end - 0.18, end, seconds));
      if (alpha <= 0) continue;
      ctx.globalAlpha = alpha * 0.72 * (exit ? 1 - exit.progress : 1);
      ctx.fillStyle = palette.secondarySoft;
      ctx.fillText(text, width / 2, height * 0.82);
    }
    ctx.restore();
  }

  function render(seconds, pointer = null) {
    if (disposed) return;
    const dt = clamp(seconds - lastSeconds || 1 / 60, 1 / 240, 1 / 20);
    lastSeconds = seconds;
    if (exit) exit.progress = clamp((seconds - exit.startedAt) / exit.duration, 0, 1);

    paintBackground(seconds);
    paintBubbles(seconds);
    const maxRadius = Math.hypot(width, height) * 0.57;
    paintRings(seconds, maxRadius);
    paintWhale(seconds, pointer, dt);

    if (pointer?.active && meta.interactive && !exit) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.18;
      ctx.drawImage(sprites.cyan, pointer.x - 36, pointer.y - 36, 72, 72);
      ctx.restore();
    }
    paintText(seconds);
  }

  function finish(target) {
    if (!exit) {
      const duration = reducedMotion ? 0.28 : EXIT_DURATION;
      exit = {
        startedAt: lastSeconds,
        duration,
        progress: 0,
        x: target?.x ?? width / 2,
        y: target?.y ?? height / 2,
      };
    }
    return exit.duration;
  }

  function getPhase(seconds) {
    if (exit) return 'Returning to the deep';
    if (seconds < RING_STARTS[0]) return 'Listening in darkness';
    if (seconds < RING_STARTS[1]) return 'First sonar return';
    if (seconds < 2.6) return 'Resolving whale song';
    return 'Holding the signal';
  }

  function dispose() {
    disposed = true;
    particles = [];
    bubbles = [];
    sprites = null;
    exit = null;
  }

  sprites = {
    cyan: createGlowSprite(palette.primarySoft, 32),
  };
  resize(width, height, dpr);

  return { resize, render, finish, getPhase, dispose };
}
