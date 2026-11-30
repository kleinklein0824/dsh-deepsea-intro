/**
 * Origin mode — Singularity (WebGL, Three.js).
 *
 * A black hole wakes in the dark. ~15,000 GPU particles orbit it as a tilted
 * accretion disk — white-hot at the inner edge, cooling to deep violet outside
 * — while a second star layer behind the hole is bent by a gravitational-lens
 * warp in its own vertex shader. Gravity then remembers a shape: the orbiting
 * matter settles face-on into the whale silhouette (the whale IS the accretion
 * structure). At the climax the shape crosses the event horizon: uCross pulls
 * it toward the singularity as its light redshifts, and finish() stretches the
 * last photons radially until they vanish. The photon ring flares at the
 * crossing and collapses last.
 *
 * Choreography (seconds):
 *   0.0–0.9  darkness gathers: ember disk spins up around the shadow
 *   0.9–2.6  the disk ignites; gravity folds orbits into the whale
 *   2.6–3.4  face-on hold: the accretion whale breathes, lensed stars shimmer
 *   3.4–4.8  crossing the horizon: contraction + redshift begins
 *   finish   ~0.7s redshift exit: deep red -> black, photons stretch and fade
 */

import * as THREE from 'three';
import { clamp, easeInOutCubic, easeOutCubic, random, smoothstep } from '../core/particles.js';
import { hexToRgb, mixColor, resolvePalette } from '../core/palette.js';

export const meta = {
  id: 'event-horizon',
  title: 'Singularity',
  description: 'A black hole wakes: an accretion disk of GPU particles settles into the whale, then redshifts across the event horizon.',
  duration: 4.8,
  hold: false,
  holdUntil: 4.8,
  interactive: true,
};

const COUNT = 15000;
const STAR_COUNT = 1100;
const IGNITE_START = 0.35;
const IGNITE_END = 1.3;
const ASSEMBLY_START = 0.9;
const ASSEMBLY_END = 2.6;
const CROSS_START = 3.4;
const EXIT_DURATION = 0.7;
const REDUCED_EXIT = 0.26;
const CAMERA_Z = 7.2;
const CAMERA_FOV = 48;
// Disk plane tilt about X: far side lifts, near side dips — a tilted disk seen
// almost edge-on that opens face-on as the whale settles.
const DISK_TILT = 0.42;

const DISK_VERTEX = /* glsl */ `
  attribute vec3 aTarget;
  attribute vec4 aOrbit;   // radius, angle0, angular speed, thickness seed
  attribute vec4 aRandom;
  attribute float aEdge;

  uniform float uTime;
  uniform float uAssembly;
  uniform float uIgnite;
  uniform float uCross;
  uniform float uExit;
  uniform float uScale;
  uniform float uDpr;
  uniform float uSize;
  uniform float uSpin;
  uniform float uBreath;
  uniform vec2 uPointer;
  uniform float uPointerActive;

  varying float vHeat;
  varying float vLight;
  varying float vCore;
  varying float vStretch;
  varying float vAngle;

  const float TAU = 6.28318530718;
  const float TILT = ${DISK_TILT.toFixed(4)};

  void main() {
    // Staggered assembly: inner (hot) matter answers gravity first.
    float radial = clamp((aOrbit.x - 1.15) / 5.6, 0.0, 1.0);
    float local = smoothstep(radial * 0.3, 0.72 + radial * 0.28, uAssembly);

    // Keplerian-ish orbit: inner rings turn faster. uSpin freezes for reduced motion.
    float angle = aOrbit.y + uTime * aOrbit.z * uSpin;
    float radius = aOrbit.x * (1.0 - 0.16 * uCross);
    vec3 orbit = vec3(
      cos(angle) * radius,
      sin(angle) * radius * cos(TILT) + (aOrbit.w - 0.5) * 0.55 * (0.35 + radial),
      sin(angle) * radius * sin(TILT)
    );

    vec3 target = aTarget * uScale;
    target *= 1.0 + sin(uTime * 1.55 + aRandom.y * TAU) * 0.012 * uBreath * local;
    target.z += sin(uTime * 1.1 + aRandom.x * TAU) * 0.05 * local * uBreath;

    vec3 pos = mix(orbit, target, local);

    // Crossing the horizon: everything contracts toward the singularity.
    pos *= 1.0 - 0.5 * easeCross(uCross);

    // Redshift exit: surviving photons stretch radially outward as they die —
    // anamorphic streaks away from the hole, never an implosion to a bar.
    float stretch = uExit * uExit;
    vec2 dir = pos.xy;
    float len = max(length(dir), 0.0001);
    pos.xy += (dir / len) * stretch * (0.55 + aRandom.z * 1.5);
    pos.z += stretch * (aRandom.w - 0.5) * 0.8;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vec4 clip = projectionMatrix * mv;

    // Pointer bends nearby orbits in screen space (subtle lensing by touch).
    if (uPointerActive > 0.5 && clip.w > 0.001) {
      vec2 ndc = clip.xy / clip.w;
      vec2 delta = ndc - uPointer;
      float force = (1.0 - smoothstep(0.0, 0.3, length(delta))) * 0.085 * (1.0 - uExit);
      clip.xy += normalize(delta + vec2(0.00001)) * force * clip.w;
    }
    gl_Position = clip;

    float heat = 1.0 - radial;
    float ignition = 0.22 + 0.78 * uIgnite;
    float bright = (0.3 + heat * 0.85 + local * 0.3 + aEdge * 0.35) * ignition;
    bright *= 1.0 - 0.45 * uCross;
    bright *= 1.0 - smoothstep(0.55, 1.0, uExit);

    gl_PointSize = uSize * uDpr * (0.55 + aRandom.y * 1.1 + heat * 0.5 + aEdge * 0.35)
      * (7.2 / max(0.2, -mv.z));
    gl_PointSize *= 1.0 + stretch * 1.6;
    gl_PointSize = min(gl_PointSize, 48.0 * uDpr);

    vHeat = heat;
    vLight = clamp(bright, 0.0, 1.8);
    vCore = aRandom.y;
    vStretch = stretch;
    vAngle = atan(dir.y, dir.x);
  }
`;

const DISK_FRAGMENT = /* glsl */ `
  uniform float uExit;
  uniform vec3 uViolet;
  uniform vec3 uEmber;
  uniform vec3 uAmber;
  uniform vec3 uWhite;
  uniform vec3 uRedshift;
  varying float vHeat;
  varying float vLight;
  varying float vCore;
  varying float vStretch;
  varying float vAngle;

  void main() {
    vec2 p = gl_PointCoord - 0.5;
    // Rotate the sprite so the stretch axis points away from the hole.
    float c = cos(vAngle), s = sin(vAngle);
    p = mat2(c, -s, s, c) * p;
    p.x /= 1.0 + vStretch * 2.6;
    float d = length(p) * 2.0;
    if (d > 1.0) discard;
    float glow = pow(max(0.0, 1.0 - d), 2.1);
    float core = pow(max(0.0, 1.0 - d), 11.0);

    // Temperature ramp: deep violet rim -> ember -> amber -> white-hot inner edge.
    vec3 color = mix(uViolet, uEmber, smoothstep(0.15, 0.55, vHeat));
    color = mix(color, uAmber, smoothstep(0.55, 0.82, vHeat));
    color = mix(color, uWhite, smoothstep(0.82, 1.0, vHeat) * (0.55 + vCore * 0.45));
    color += uWhite * core * 0.35 * vHeat;

    // Gravitational redshift: colors slide to deep red, then to black.
    color = mix(color, uRedshift, smoothstep(0.0, 0.62, uExit));
    color *= 1.0 - smoothstep(0.62, 1.0, uExit);

    float alpha = clamp((glow * 0.7 + core * 0.55) * vLight, 0.0, 1.0);
    gl_FragColor = vec4(color, alpha);
  }
`;

const STAR_VERTEX = /* glsl */ `
  attribute vec4 aRandom;
  uniform float uTime;
  uniform float uLens;
  uniform float uDpr;
  uniform float uExit;
  varying float vTwinkle;
  varying float vFade;

  void main() {
    vec3 pos = position;
    // Gravitational lensing: stars near the hole are pushed radially outward
    // (Einstein-ring style) with a faint tangential shimmer. Far stars untouched.
    vec2 rel = pos.xy;
    float r = max(length(rel), 0.0001);
    float bend = uLens * 1.35 / (r * r + 0.85);
    vec2 dir = rel / r;
    pos.xy += dir * bend;
    pos.xy += vec2(-dir.y, dir.x) * bend * 0.22 * sin(uTime * 0.8 + aRandom.x * 6.2831853);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (0.9 + aRandom.y * 1.7) * uDpr * (9.0 / max(0.5, -mv.z));
    vTwinkle = 0.55 + 0.45 * sin(uTime * (0.6 + aRandom.z * 1.4) + aRandom.w * 6.2831853);
    vFade = (0.35 + aRandom.y * 0.4) * (1.0 - uExit * 0.9);
  }
`;

const STAR_FRAGMENT = /* glsl */ `
  varying float vTwinkle;
  varying float vFade;
  uniform vec3 uStarColor;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float d = length(p) * 2.0;
    if (d > 1.0) discard;
    float glow = pow(max(0.0, 1.0 - d), 2.4);
    gl_FragColor = vec4(uStarColor, glow * vTwinkle * vFade);
  }
`;

// GLSL has no easeInOutCubic builtin; inline the same curve the CPU uses.
const EASE_GLSL = /* glsl */ `
  float easeCross(float t) {
    t = clamp(t, 0.0, 1.0);
    return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
  }
`;

function diskGeometry(logo, rand) {
  const target = new Float32Array(COUNT * 3);
  const orbit = new Float32Array(COUNT * 4);
  const rnd = new Float32Array(COUNT * 4);
  const edge = new Float32Array(COUNT);
  const points = logo && Array.isArray(logo.points) && logo.points.length ? logo.points : null;
  const vw = points ? Number(logo.width) || 24 : 24;
  const vh = points ? Number(logo.height) || 18 : 18;

  for (let i = 0; i < COUNT; i += 1) {
    const source = points
      ? points[i % points.length]
      : { x: 12 + Math.cos((i / 48) * Math.PI * 2) * 9, y: 9 + Math.sin((i / 48) * Math.PI * 2) * 5, edge: 0 };
    const jitter = points ? 0.05 : 0.3;
    target[i * 3] = (source.x / vw - 0.5) * 24 + (rand() - 0.5) * jitter;
    target[i * 3 + 1] = -(source.y / vh - 0.5) * 18 + (rand() - 0.5) * jitter;
    target[i * 3 + 2] = (rand() - 0.5) * (source.edge ? 0.5 : 1.4);
    edge[i] = source.edge ? 1 : 0;

    // Annulus biased toward the inner edge so the hot rim reads dense.
    const radius = 1.15 + Math.pow(rand(), 1.55) * 5.6;
    orbit[i * 4] = radius;
    orbit[i * 4 + 1] = rand() * Math.PI * 2;
    orbit[i * 4 + 2] = (0.55 + rand() * 0.35) * Math.pow(2.2 / radius, 1.5) * 1.35;
    orbit[i * 4 + 3] = rand();
    for (let j = 0; j < 4; j += 1) rnd[i * 4 + j] = rand();
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(target.slice(), 3));
  geometry.setAttribute('aTarget', new THREE.BufferAttribute(target, 3));
  geometry.setAttribute('aOrbit', new THREE.BufferAttribute(orbit, 4));
  geometry.setAttribute('aRandom', new THREE.BufferAttribute(rnd, 4));
  geometry.setAttribute('aEdge', new THREE.BufferAttribute(edge, 1));
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 40);
  return geometry;
}

function starGeometry(rand) {
  const positions = new Float32Array(STAR_COUNT * 3);
  const rnd = new Float32Array(STAR_COUNT * 4);
  for (let i = 0; i < STAR_COUNT; i += 1) {
    positions[i * 3] = (rand() - 0.5) * 46;
    positions[i * 3 + 1] = (rand() - 0.5) * 28;
    positions[i * 3 + 2] = -5 - rand() * 16;
    for (let j = 0; j < 4; j += 1) rnd[i * 4 + j] = rand();
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aRandom', new THREE.BufferAttribute(rnd, 4));
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 60);
  return geometry;
}

export function createRenderer(canvas, options = {}) {
  const palette = resolvePalette(meta.id, options.palette);
  const context = canvas.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'high-performance' })
    || canvas.getContext('webgl', { alpha: true, antialias: false });
  if (!context) throw new Error('WebGL is not available');
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: false });
  renderer.setClearAlpha(0);
  if (canvas.style) {
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    // Deep-space backdrop lives in CSS; the capture harness paints the same ramp.
    canvas.style.background = `radial-gradient(ellipse at 50% 46%, ${mixColor(palette.background, palette.secondary, 0.035)} 0%, ${palette.backgroundDeep} 52%, ${palette.background} 100%)`;
  }

  const reducedMotion = Boolean(options.reducedMotion);
  const rand = random(options.seed ?? 0x51e9a7);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(CAMERA_FOV, 1, 0.08, 120);
  camera.position.set(0, 0, CAMERA_Z);

  const geometry = diskGeometry(options.logo, rand);
  const uniforms = {
    uViolet: { value: new THREE.Color().fromArray(palette.rgb.secondary) },
    uEmber: { value: new THREE.Color().fromArray(palette.rgb.primary) },
    uAmber: { value: new THREE.Color().fromArray(hexToRgb(palette.primarySoft)) },
    uWhite: { value: new THREE.Color().fromArray(hexToRgb(palette.highlight)) },
    uRedshift: { value: new THREE.Color().fromArray(hexToRgb(mixColor(palette.secondary, palette.backgroundDeep, 0.78))) },
    uTime: { value: 0 },
    uAssembly: { value: 0 },
    uIgnite: { value: 0 },
    uCross: { value: 0 },
    uExit: { value: 0 },
    uScale: { value: 0.2 },
    uDpr: { value: 1 },
    uSize: { value: 2.05 },
    uSpin: { value: reducedMotion ? 0 : 1 },
    uBreath: { value: reducedMotion ? 0 : 1 },
    uPointer: { value: new THREE.Vector2() },
    uPointerActive: { value: 0 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: EASE_GLSL + DISK_VERTEX,
    fragmentShader: DISK_FRAGMENT,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
  });
  const disk = new THREE.Points(geometry, material);
  scene.add(disk);

  const starUniforms = {
    uStarColor: { value: new THREE.Color().fromArray(palette.rgb.accent) },
    uTime: { value: 0 },
    uLens: { value: 0 },
    uDpr: { value: 1 },
    uExit: { value: 0 },
  };
  const starsGeo = starGeometry(rand);
  const starsMat = new THREE.ShaderMaterial({
    uniforms: starUniforms,
    vertexShader: STAR_VERTEX,
    fragmentShader: STAR_FRAGMENT,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
  });
  const stars = new THREE.Points(starsGeo, starsMat);
  scene.add(stars);

  // Photon ring: a hairline circle at the shadow's edge. Flares at the
  // crossing, then collapses into the singularity as the exit completes.
  const ringGeometry = new THREE.RingGeometry(0.982, 1, 128);
  const ringMaterial = new THREE.MeshBasicMaterial({
    color: palette.primarySoft,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const ring = new THREE.Mesh(ringGeometry, ringMaterial);
  ring.position.z = -0.35;
  scene.add(ring);

  let width = 1;
  let height = 1;
  let dpr = 1;
  let seconds = 0;
  let exitAt = null;
  let disposed = false;
  const density = clamp(Number(options.particleScale) || 1, 0.4, 2);
  geometry.setDrawRange(0, Math.round(COUNT * Math.min(1, density)));
  starsGeo.setDrawRange(0, Math.round(STAR_COUNT * Math.min(1, density)));

  function resize(nextWidth, nextHeight, nextDpr = dpr) {
    width = Math.max(1, nextWidth || 1);
    height = Math.max(1, nextHeight || 1);
    dpr = clamp(nextDpr || 1, 1, 2.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    uniforms.uDpr.value = dpr;
    starUniforms.uDpr.value = dpr;
    // Same fit as the contract's layout helper: min(width*0.56/24, height*0.58/18),
    // expressed in world units at the camera plane.
    const visibleHeight = 2 * Math.tan((camera.fov * Math.PI) / 360) * CAMERA_Z;
    const visibleWidth = visibleHeight * camera.aspect;
    uniforms.uScale.value = Math.min((visibleWidth * 0.56) / 24, (visibleHeight * 0.58) / 18);
  }

  function render(nextSeconds = 0, pointer = null) {
    if (disposed) return;
    seconds = Math.max(0, nextSeconds);
    const t = seconds;

    const ignite = reducedMotion ? 1 : easeOutCubic(clamp((t - IGNITE_START) / (IGNITE_END - IGNITE_START), 0, 1));
    const assembly = reducedMotion
      ? smoothstep(0, 0.3, t)
      : easeInOutCubic(clamp((t - ASSEMBLY_START) / (ASSEMBLY_END - ASSEMBLY_START), 0, 1));
    const cross = reducedMotion ? 0 : easeInOutCubic(clamp((t - CROSS_START) / (meta.duration - CROSS_START), 0, 1));
    const exitProgress = exitAt == null
      ? 0
      : clamp((t - exitAt) / (reducedMotion ? REDUCED_EXIT : EXIT_DURATION), 0, 1);
    const exitEased = easeInOutCubic(exitProgress);

    uniforms.uTime.value = t;
    uniforms.uIgnite.value = ignite;
    uniforms.uAssembly.value = assembly;
    uniforms.uCross.value = cross;
    uniforms.uExit.value = exitEased;

    starUniforms.uTime.value = reducedMotion ? 0 : t;
    starUniforms.uLens.value = (0.35 + ignite * 0.65) * (1 - exitEased * 0.8);
    starUniforms.uExit.value = exitEased;

    // The shadow tightens as the whale crosses; the ring flares then dies.
    const ringBase = uniforms.uScale.value * 18 * 0.34;
    const flare = Math.sin(clamp((t - CROSS_START) / (meta.duration - CROSS_START), 0, 1) * Math.PI);
    ring.scale.setScalar(Math.max(0.001, ringBase * (1 - cross * 0.55) * (1 - exitEased)));
    ring.material.opacity = reducedMotion
      ? 0.12 * (1 - exitEased)
      : clamp(ignite * 0.1 + flare * 0.34, 0, 0.5) * (1 - exitEased);

    if (!reducedMotion) {
      camera.position.x = Math.sin(t * 0.3) * 0.07 * (1 - cross);
      camera.position.y = Math.sin(t * 0.23) * 0.05 * (1 - cross);
      camera.position.z = CAMERA_Z - cross * 0.5 - exitEased * 0.35;
      camera.updateProjectionMatrix();
      stars.rotation.z = t * 0.0035;
    }

    if (pointer && pointer.active && !reducedMotion && exitAt == null && width > 0 && height > 0) {
      uniforms.uPointer.value.set((pointer.x / width) * 2 - 1, -((pointer.y / height) * 2 - 1));
      uniforms.uPointerActive.value = 1;
    } else {
      uniforms.uPointerActive.value = 0;
    }

    renderer.render(scene, camera);
  }

  function finish() {
    if (exitAt == null) exitAt = seconds;
    return reducedMotion ? REDUCED_EXIT : EXIT_DURATION;
  }

  function getPhase(t) {
    if (exitAt != null) return 'Last light';
    if (t < IGNITE_END) return 'A darkness gathers';
    if (t < ASSEMBLY_START + 0.35) return 'The disk ignites';
    if (t < ASSEMBLY_END) return 'Matter remembers a shape';
    if (t < CROSS_START) return 'The whale holds its orbit';
    return 'Crossing the horizon';
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    try {
      scene.remove(disk);
      scene.remove(stars);
      scene.remove(ring);
      geometry.dispose();
      material.dispose();
      starsGeo.dispose();
      starsMat.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      renderer.dispose();
      renderer.forceContextLoss?.();
    } catch (error) {
      void error;
    }
  }

  resize(options.width || canvas.clientWidth || 640, options.height || canvas.clientHeight || 360, options.dpr || 1);
  return { resize, render, finish, getPhase, dispose };
}
