import { clamp, easeInOutCubic, easeOutCubic, random, smoothstep } from '../core/particles.js';
import { createGlowSprite } from '../core/whale.js';
import { mixColor, resolvePalette, rgba } from '../core/palette.js';

export const meta = {
  id: 'sonar-plus',
  title: 'Echo of the deep',
  description: 'Two deep-water pulses reveal a whale, then fold its echo back into darkness.',
  duration: 4.8,
  hold: true,
  holdUntil: 3.5,
  interactive: true,
};

const TAU = Math.PI * 2;
const PULSES = [
  { start: 0.34, travel: 1.42, strength: 0.88 },
  { start: 1.24, travel: 1.28, strength: 1 },
];
const ECHO_AT = 2.48;
const EXIT_DURATION = 0.94;

function sourcePoint(logo, index) {
  const points = logo?.points;
  if (points?.length) return points[index % points.length];
  const angle = (index / 1200) * TAU;
  const body = index % 5 !== 0;
  return body
    ? { x: 10 + Math.cos(angle) * 7.3, y: 9.4 + Math.sin(angle) * 4.2, edge: 0 }
    : { x: 16 + (index % 37) * 0.18, y: 5 - (index % 37) * 0.11, edge: 1 };
}

export function createRenderer(canvas, options = {}) {
  const palette = resolvePalette(meta.id, options.palette);
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) throw new Error('Sonar Plus requires a Canvas2D context');

  const rand = random(options.seed ?? 0xecc04);
  const reducedMotion = Boolean(options.reducedMotion);
  const particleScale = clamp(options.particleScale ?? 1, 0.2, 2);
  const count = Math.round(1200 * particleScale);
  let width = Math.max(1, options.width || canvas.clientWidth || 1);
  let height = Math.max(1, options.height || canvas.clientHeight || 1);
  let dpr = Math.max(1, options.dpr || 1);
  let particles = [];
  let contours = [];
  let motes = [];
  let sprites = null;
  let origin = { x: 0, y: 0 };
  let maxDistance = 1;
  let lastSeconds = 0;
  let exit = null;
  let disposed = false;
  const radii = [0, 0];

  function toSoundSpace(x, y) {
    const dx = x - origin.x;
    const dy = y - origin.y;
    const angle = -0.17;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return { x: (dx * cos - dy * sin) / 1.12, y: (dx * sin + dy * cos) / 0.76 };
  }

  function rebuild() {
    origin = { x: width * 0.14, y: height * 0.72 };
    const scale = Math.min((width * 0.59) / 24, (height * 0.6) / 18);
    const cx = width * 0.59;
    const cy = height * 0.45;
    const tilt = -0.105;
    const cos = Math.cos(tilt);
    const sin = Math.sin(tilt);

    particles = Array.from({ length: count }, (_, index) => {
      const source = sourcePoint(options.logo, index);
      const lx = (source.x - 12) * scale;
      const ly = (source.y - 9) * scale;
      const tx = cx + lx * cos - ly * sin + (rand() - 0.5) * 1.05;
      const ty = cy + lx * sin + ly * cos + (rand() - 0.5) * 1.05;
      const sound = toSoundSpace(tx, ty);
      return {
        tx,
        ty,
        distance: Math.hypot(sound.x, sound.y),
        size: (source.edge ? 1.12 : 0.62) + rand() * 0.68,
        phase: rand() * TAU,
        depth: rand(),
        warm: rand() > 0.968,
      };
    });

    maxDistance = 1;
    for (const x of [0, width]) {
      for (const y of [0, height]) {
        const sound = toSoundSpace(x, y);
        maxDistance = Math.max(maxDistance, Math.hypot(sound.x, sound.y));
      }
    }

    contours = Array.from({ length: 7 }, (_, band) => {
      const points = [];
      for (let step = 0; step <= 36; step += 1) {
        const x = (step / 36) * width;
        const base = height * (0.18 + band * 0.105);
        const y = base
          + Math.sin(step * 0.29 + band * 1.31) * height * 0.028
          + Math.sin(step * 0.105 - band * 0.72) * height * 0.045;
        points.push({ x, y });
      }
      return points;
    });

    motes = Array.from({ length: 34 }, () => ({
      x: rand() * width,
      y: rand() * height,
      phase: rand() * TAU,
      size: 0.35 + rand() * 0.85,
    }));
  }

  function resize(nextWidth, nextHeight, nextDpr = dpr) {
    width = Math.max(1, nextWidth || 1);
    height = Math.max(1, nextHeight || 1);
    dpr = Math.max(1, nextDpr || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    if (canvas.style) {
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    rebuild();
  }

  function pulseRadius(pulse, seconds) {
    const t = Math.max(0, seconds - pulse.start);
    const progress = clamp(t / pulse.travel, 0, 1);
    if (reducedMotion) return maxDistance * easeOutCubic(progress);
    const weight = 1 - Math.pow(1 - progress, 2.35);
    const compression = Math.sin(progress * Math.PI) * (1 - progress) * 0.035;
    return maxDistance * Math.max(0, weight - compression);
  }

  function revealAt(distance, seconds) {
    let lit = 0;
    let crest = 0;
    for (let i = 0; i < PULSES.length; i += 1) {
      if (seconds < PULSES[i].start) continue;
      const behind = radii[i] - distance;
      if (behind < 0) continue;
      lit = Math.max(lit, 0.32 + i * 0.12);
      const widthOfFront = maxDistance * (i === 0 ? 0.025 : 0.021);
      const band = Math.exp(-(behind * behind) / (2 * widthOfFront * widthOfFront));
      crest = Math.max(crest, band * PULSES[i].strength);
    }
    return { lit, crest };
  }

  function paintBackground(seconds) {
    const ocean = ctx.createLinearGradient(0, 0, width * 0.25, height);
    ocean.addColorStop(0, mixColor(palette.background, palette.primary, 0.1));
    ocean.addColorStop(0.48, mixColor(palette.background, palette.secondary, 0.05));
    ocean.addColorStop(1, palette.backgroundDeep);
    ctx.fillStyle = ocean;
    ctx.fillRect(0, 0, width, height);

    const depth = ctx.createRadialGradient(
      width * 0.61, height * 0.43, 0,
      width * 0.61, height * 0.43, Math.max(width, height) * 0.64,
    );
    depth.addColorStop(0, rgba(palette.primary, 0.13));
    depth.addColorStop(0.56, rgba(palette.secondary, 0.035));
    depth.addColorStop(1, rgba(palette.backgroundDeep, 0.42));
    ctx.fillStyle = depth;
    ctx.fillRect(0, 0, width, height);

    ctx.save();
    ctx.strokeStyle = palette.primarySoft;
    ctx.lineWidth = 0.65;
    for (let band = 0; band < contours.length; band += 1) {
      const points = contours[band];
      ctx.globalAlpha = 0.026 + band * 0.003;
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length - 1; i += 1) {
        const mx = (points[i].x + points[i + 1].x) / 2;
        const my = (points[i].y + points[i + 1].y) / 2;
        ctx.quadraticCurveTo(points[i].x, points[i].y, mx, my);
      }
      ctx.stroke();
    }

    ctx.globalAlpha = 0.075;
    ctx.strokeStyle = palette.primarySoft;
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath();
      ctx.ellipse(
        origin.x, origin.y,
        width * (0.2 + i * 0.16), height * (0.15 + i * 0.13),
        0.17, Math.PI * 1.05, Math.PI * 1.77,
      );
      ctx.stroke();
    }

    ctx.globalAlpha = 0.12;
    for (let i = 0; i < 9; i += 1) {
      const angle = -1.1 + i * 0.11;
      const inner = Math.min(width, height) * 0.1;
      const outer = inner + (i % 3 === 0 ? 8 : 4);
      ctx.beginPath();
      ctx.moveTo(origin.x + Math.cos(angle) * inner, origin.y + Math.sin(angle) * inner);
      ctx.lineTo(origin.x + Math.cos(angle) * outer, origin.y + Math.sin(angle) * outer);
      ctx.stroke();
    }
    ctx.restore();

    ctx.save();
    ctx.fillStyle = palette.primarySoft;
    for (const mote of motes) {
      const drift = reducedMotion ? 0 : Math.sin(seconds * 0.19 + mote.phase) * 5;
      ctx.globalAlpha = 0.045 + 0.035 * Math.sin(mote.phase) ** 2;
      ctx.fillRect(mote.x + drift, mote.y, mote.size, mote.size);
    }
    ctx.restore();
  }

  function traceFront(radius) {
    ctx.beginPath();
    ctx.ellipse(0, 0, radius * 1.12, radius * 0.76, 0.17, 0, TAU);
  }

  function paintPulses(seconds) {
    ctx.save();
    ctx.translate(origin.x, origin.y);
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < PULSES.length; i += 1) {
      const pulse = PULSES[i];
      if (seconds < pulse.start) continue;
      const radius = radii[i];
      const life = 1 - smoothstep(maxDistance * 0.66, maxDistance * 1.04, radius);
      const attack = smoothstep(pulse.start, pulse.start + 0.12, seconds);
      const alpha = attack * life * pulse.strength * (exit ? 1 - exit.progress : 1);
      if (alpha <= 0) continue;

      ctx.strokeStyle = rgba(palette.primary, alpha * 0.055);
      ctx.lineWidth = Math.max(18, maxDistance * 0.055);
      traceFront(radius);
      ctx.stroke();
      ctx.strokeStyle = rgba(palette.primarySoft, alpha * 0.23);
      ctx.lineWidth = Math.max(6, maxDistance * 0.014);
      traceFront(radius);
      ctx.stroke();
      ctx.strokeStyle = rgba(palette.highlight, alpha * 0.72);
      ctx.lineWidth = 0.9;
      traceFront(radius);
      ctx.stroke();

      const wake = Math.max(0, radius - maxDistance * 0.038);
      ctx.strokeStyle = rgba(palette.secondary, alpha * 0.16);
      ctx.lineWidth = 1;
      traceFront(wake);
      ctx.stroke();
    }

    const breath = reducedMotion ? 0.5 : 0.5 + Math.sin(seconds * 2.1) * 0.5;
    ctx.globalAlpha = 0.22 + breath * 0.1;
    ctx.drawImage(sprites.cyan, -22, -22, 44, 44);
    ctx.fillStyle = palette.highlight;
    ctx.globalAlpha = 0.8;
    ctx.beginPath();
    ctx.arc(0, 0, 1.4, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function paintEcho(seconds, pointer) {
    const age = seconds - ECHO_AT;
    if (age < 0 || age > 1.25) return;
    const rise = smoothstep(0, 0.13, age);
    const fall = 1 - smoothstep(0.2, 1.25, age);
    const alpha = rise * fall * (exit ? 1 - exit.progress : 1);
    const reach = maxDistance * (0.14 + easeOutCubic(age / 1.25) * 0.78);
    const targetX = pointer?.active && !reducedMotion ? pointer.x : width * 0.6;
    const targetY = pointer?.active && !reducedMotion ? pointer.y : height * 0.43;

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const glowSize = Math.min(width, height) * (0.54 + alpha * 0.12);
    ctx.globalAlpha = alpha * 0.095;
    ctx.drawImage(sprites.cyan, width * 0.59 - glowSize / 2, height * 0.45 - glowSize / 2, glowSize, glowSize);
    ctx.strokeStyle = rgba(palette.accent, alpha * 0.34);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(targetX, targetY, reach * 0.72, reach * 0.24, -0.12, Math.PI * 1.06, Math.PI * 1.93);
    ctx.stroke();
    ctx.strokeStyle = rgba(palette.primary, alpha * 0.2);
    ctx.beginPath();
    ctx.ellipse(targetX, targetY, reach * 0.56, reach * 0.18, -0.12, Math.PI * 0.08, Math.PI * 0.88);
    ctx.stroke();
    ctx.restore();
  }

  function paintWhale(seconds, pointer) {
    const echoAge = seconds - ECHO_AT;
    const echo = smoothstep(0, 0.12, echoAge) * (1 - smoothstep(0.28, 1.08, echoAge));
    const fold = exit ? easeInOutCubic(exit.progress) : 0;
    const targetX = exit?.x ?? origin.x;
    const targetY = exit?.y ?? origin.y;
    const pointerRadius = Math.min(width, height) * 0.18;

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const p of particles) {
      const { lit, crest } = revealAt(p.distance, seconds);
      let x = p.tx;
      let y = p.ty;
      if (!reducedMotion && !exit) {
        x += Math.sin(seconds * 0.62 + p.phase) * 0.52;
        y += Math.sin(seconds * 0.48 + p.phase * 1.7) * 0.72;
      }

      let lens = 0;
      if (pointer?.active && meta.interactive && !exit) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distance = Math.hypot(dx, dy) || 1;
        if (distance < pointerRadius) {
          lens = (1 - distance / pointerRadius) ** 2;
          if (!reducedMotion) {
            const bend = lens * 9;
            x += (dx / distance) * bend;
            y += (dy / distance) * bend;
          }
        }
      }

      if (exit) {
        const ripple = reducedMotion ? 0 : Math.sin(p.ty * 0.042 + fold * 9 + p.phase * 0.18);
        const gather = fold * fold;
        x += (targetX - x) * gather * 0.82 + ripple * fold * (1 - fold) * 56;
        y += (targetY - y) * gather * 0.76 - fold * (1 - fold) * (30 + p.depth * 90);
      }

      const shimmer = reducedMotion ? 0.7 : 0.64 + Math.sin(seconds * 1.2 + p.phase) * 0.12;
      let alpha = 0.012 + lit * shimmer + crest * 0.62 + echo * (0.35 + p.depth * 0.35) + lens * 0.32;
      if (exit) alpha *= 1 - smoothstep(0.12, 1, exit.progress);
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.fillStyle = p.warm && (echo > 0.08 || crest > 0.35) ? palette.accent : palette.primarySoft;
      const size = p.size * (0.72 + crest * 0.75 + echo * 0.38);
      ctx.fillRect(x - size / 2, y - size / 2, size, size);

      if (crest > 0.18 || echo > 0.25 || lens > 0.25) {
        const glow = 7 + size * 4 + echo * 5;
        ctx.globalAlpha = clamp(alpha * (p.warm ? 0.32 : 0.17), 0, 0.65);
        ctx.drawImage(p.warm ? sprites.warm : sprites.cyan, x - glow / 2, y - glow / 2, glow, glow);
      }
    }
    ctx.restore();

    if (pointer?.active && meta.interactive && !exit) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = reducedMotion ? 0.08 : 0.12;
      ctx.drawImage(sprites.cyan, pointer.x - 34, pointer.y - 34, 68, 68);
      ctx.strokeStyle = rgba(palette.primarySoft, 0.18);
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, reducedMotion ? 14 : 13 + Math.sin(seconds * 2) * 2, 0, TAU);
      ctx.stroke();
      ctx.restore();
    }
  }

  function render(seconds, pointer = null) {
    if (disposed) return;
    lastSeconds = Number.isFinite(seconds) ? Math.max(0, seconds) : lastSeconds;
    if (exit) exit.progress = clamp((lastSeconds - exit.startedAt) / exit.duration, 0, 1);
    for (let i = 0; i < PULSES.length; i += 1) radii[i] = pulseRadius(PULSES[i], lastSeconds);

    paintBackground(lastSeconds);
    paintPulses(lastSeconds);
    paintEcho(lastSeconds, pointer);
    paintWhale(lastSeconds, pointer);
  }

  function finish(target) {
    if (!exit) {
      exit = {
        startedAt: lastSeconds,
        duration: reducedMotion ? 0.26 : EXIT_DURATION,
        progress: 0,
        x: target?.x ?? origin.x,
        y: target?.y ?? origin.y,
      };
    }
    return exit.duration;
  }

  function getPhase(seconds) {
    if (exit) return 'Folding the echo';
    if (seconds < PULSES[0].start) return 'Descending into silence';
    if (seconds < PULSES[1].start) return 'Sending the first pulse';
    if (seconds < ECHO_AT) return 'A shape returns';
    if (seconds < 3.3) return 'Echo of the deep';
    return 'Listening beyond the light';
  }

  function dispose() {
    disposed = true;
    particles = [];
    contours = [];
    motes = [];
    sprites = null;
    exit = null;
  }

  sprites = {
    cyan: createGlowSprite(palette.primary, 48),
    warm: createGlowSprite(palette.accent, 32),
  };
  resize(width, height, dpr);
  return { resize, render, finish, getPhase, dispose };
}
