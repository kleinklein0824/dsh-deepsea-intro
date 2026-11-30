export function random(seed = 1) {
  let state = (Number(seed) >>> 0) || 1;
  return function next() {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function smoothstep(a, b, value) {
  if (a === b) return value < a ? 0 : 1;
  const t = clamp((value - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}

export function easeInOutCubic(value) {
  const t = clamp(value, 0, 1);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function easeOutCubic(value) {
  return 1 - Math.pow(1 - clamp(value, 0, 1), 3);
}

export function springStep(particle, dt, stiffness = 100, damping = 10) {
  const step = clamp(Number.isFinite(dt) ? dt : 0, 0, 0.05);
  particle.vx += ((particle.tx - particle.x) * stiffness - particle.vx * damping) * step;
  particle.vy += ((particle.ty - particle.y) * stiffness - particle.vy * damping) * step;
  particle.x += particle.vx * step;
  particle.y += particle.vy * step;
  return particle;
}
