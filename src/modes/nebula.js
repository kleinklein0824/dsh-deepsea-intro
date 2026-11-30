/**
 * Mode 1 — Deep-sea nebula (WebGL).
 *
 * 12,000 point sprites on a single ShaderMaterial. Everything that would
 * otherwise need a CPU pass — curl noise, spiral assembly, breathing, the scan
 * band, pointer repulsion — happens in the vertex shader, so the 12k budget
 * stays honest on integrated GPUs.
 *
 * Choreography (seconds):
 *   0.0–0.8  scattered school drifting on curl noise
 *   0.8–2.0  spiral assembly into the whale
 *   2.0–2.6  breathing + scan band
 *   2.6–3.2  camera fly-through (auto-finish at 3.2)
 */

import * as THREE from 'three';
import { clamp, easeInOutCubic } from '../core/particles.js';
import { mixColor, resolvePalette } from '../core/palette.js';

export const meta = {
  id: 'nebula',
  title: 'Deep-sea nebula',
  description: 'Curl-noise school spirals into the whale, then the camera dives through.',
  duration: 3.2,
  hold: false,
  holdUntil: 3.2,
  interactive: true,
};

const COUNT = 12000;
const ASSEMBLY_START = 0.8;
const ASSEMBLY_END = 2.0;
const BREATH_START = 2.0;
const BREATH_END = 2.6;
const PASS_START = 2.6;
const PASS_END = 3.2;
const EXIT_DURATION = 0.55;

const VERTEX_SHADER = /* glsl */ `
  attribute vec3 aTarget;
  attribute vec3 aScatter;
  attribute vec4 aRandom;

  uniform float uTime;
  uniform float uAssembly;
  uniform float uBreath;
  uniform float uScan;
  uniform float uScanY;
  uniform float uPass;
  uniform float uExit;
  uniform float uDpr;
  uniform float uSize;
  uniform float uLogoScale;
  uniform vec2 uPointer;
  uniform float uPointerActive;

  varying float vHue;
  varying float vBright;

  const float TAU = 6.28318530718;

  // Analytic curl of a sine potential: divergence-free, no texture, ~0 cost.
  vec3 curlNoise(vec3 p, float t) {
    const float k = 1.15;
    return vec3(
      -cos(p.z * k + t * 0.9) - 0.4 * cos(p.z * 2.3 * k - t * 1.3),
      -cos(p.x * k + t * 1.1) - 0.4 * cos(p.x * 2.1 * k + t * 1.7),
      -cos(p.y * k + t * 1.0) - 0.4 * cos(p.y * 2.4 * k - t * 1.1)
    );
  }

  void main() {
    float assemble = smoothstep(0.0, 1.0, uAssembly);

    // Spiral: each particle carries its own phase so the school turns as a
    // school, not as a rigid turntable. The per-particle phase must fade with
    // assembly too — otherwise a fully assembled whale is re-scattered by one
    // random Y-rotation per particle and reads as a torus, not a silhouette.
    float angle = (1.0 - assemble) * (1.15 + aRandom.w * 0.85 + aRandom.z * TAU);
    float cs = cos(angle);
    float sn = sin(angle);
    vec3 target = vec3(
      (aTarget.x * cs - aTarget.z * sn) * uLogoScale,
      aTarget.y * uLogoScale,
      (aTarget.x * sn + aTarget.z * cs) * uLogoScale
    );

    // Breathing is a scale about the whale's centre, weighted by assembly so
    // the scattered phase is untouched.
    float breathe = 1.0 + sin(uTime * 2.05 + aRandom.y * TAU) * 0.014 * uBreath * assemble;
    target *= breathe;

    vec3 pos = mix(aScatter, target, assemble);

    // Curl lives entirely in the preamble: it fades as the whale forms and
    // returns as a slow ambient current afterwards.
    float drift = mix(1.0, 0.055, assemble);
    pos += curlNoise(aScatter * 0.32 + aRandom.z * 3.0, uTime) * 0.9 * drift;

    // Scan band.
    float band = exp(-pow((pos.y - uScanY) / 0.20, 2.0)) * uScan;
    float bright = 0.42 + 0.58 * assemble + band * 1.35;
    bright *= mix(1.0, 0.0, uExit);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vec4 clip = projectionMatrix * mv;

    // Pointer repulsion in screen space, so it feels identical at any zoom.
    if (uPointerActive > 0.5 && clip.w > 0.0001) {
      vec2 ndc = clip.xy / clip.w;
      vec2 delta = ndc - uPointer;
      float dist = length(delta);
      float push = (1.0 - smoothstep(0.0, 0.26, dist)) * 0.12 * uPointerActive * (1.0 - uExit);
      clip.xy += normalize(delta + vec2(1e-5)) * push * clip.w;
    }

    gl_Position = clip;
    gl_PointSize = uSize * (0.62 + aRandom.y * 0.9) * uDpr * (7.0 / max(0.2, -mv.z))
      * (1.0 + uPass * 1.35);

    vHue = aRandom.x;
    vBright = clamp(bright, 0.0, 1.6);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;

  varying float vHue;
  varying float vBright;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uHighlight;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    float core = smoothstep(0.5, 0.0, d);
    float glow = pow(core, 2.6);
    vec3 col = mix(uColorA, uColorB, vHue);
    col += uHighlight * 0.32 * pow(core, 9.0) * vBright;
    gl_FragColor = vec4(col, clamp(glow * vBright, 0.0, 1.0));
  }
`;

function buildGeometry(logo) {
  const geometry = new THREE.BufferGeometry();
  const target = new Float32Array(COUNT * 3);
  const scatter = new Float32Array(COUNT * 3);
  const random = new Float32Array(COUNT * 4);
  const points = logo && Array.isArray(logo.points) && logo.points.length ? logo.points : null;
  const width = points ? Number(logo.width) || 24 : 24;
  const height = points ? Number(logo.height) || 18 : 18;

  let seed = 0x9e3779b9;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let i = 0; i < COUNT; i += 1) {
    const source = points
      ? points[i % points.length]
      : { x: 12 + Math.cos((i / COUNT) * Math.PI * 2) * 9, y: 9 + Math.sin((i / COUNT) * Math.PI * 2) * 5, edge: 0 };

    const jitter = points ? 0.05 : 0.35;
    const nx = source.x / width;
    const ny = source.y / height;

    target[i * 3] = (nx - 0.5) * 24 + (rand() - 0.5) * jitter;
    target[i * 3 + 1] = -(ny - 0.5) * 18 + (rand() - 0.5) * jitter;
    target[i * 3 + 2] = (rand() - 0.5) * 1.6;

    // Scatter shell: uniform on a sphere, then stretched into a disc so the
    // preamble already reads as "deep sea", not as a debug sphere.
    const theta = rand() * Math.PI * 2;
    const cosPhi = rand() * 2 - 1;
    const sinPhi = Math.sqrt(1 - cosPhi * cosPhi);
    const radius = 4.4 + rand() * 6.2;
    scatter[i * 3] = Math.cos(theta) * sinPhi * radius * 1.35;
    scatter[i * 3 + 1] = cosPhi * radius * 0.72;
    scatter[i * 3 + 2] = Math.sin(theta) * sinPhi * radius;

    random[i * 4] = rand();
    random[i * 4 + 1] = rand();
    random[i * 4 + 2] = rand();
    random[i * 4 + 3] = rand();
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(target.slice(), 3));
  geometry.setAttribute('aTarget', new THREE.BufferAttribute(target, 3));
  geometry.setAttribute('aScatter', new THREE.BufferAttribute(scatter, 3));
  geometry.setAttribute('aRandom', new THREE.BufferAttribute(random, 4));
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 14);
  return geometry;
}

export function createRenderer(canvas, options = {}) {
  const palette = resolvePalette(meta.id, options.palette);
  const webgl = canvas.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'high-performance' })
    || canvas.getContext('webgl', { alpha: true, antialias: false });
  if (!webgl) throw new Error('WebGL is not available');

  const renderer = new THREE.WebGLRenderer({
    canvas,
    context: webgl,
    alpha: true,
    antialias: false,
    powerPreference: 'high-performance',
  });
  renderer.setClearAlpha(0);
  if (canvas.style) {
    canvas.style.background = `radial-gradient(circle at 50% 42%, ${mixColor(palette.background, palette.primary, 0.1)} 0%, ${palette.backgroundDeep} 46%, ${palette.background} 100%)`;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 80);
  camera.position.set(0, 0, 6.4);

  const geometry = buildGeometry(options.logo);
  const uniforms = {
    uColorA: { value: new THREE.Color().fromArray(palette.rgb.primary) },
    uColorB: { value: new THREE.Color().fromArray(palette.rgb.secondary) },
    uHighlight: { value: new THREE.Color().fromArray(palette.rgb.accent) },
    uTime: { value: 0 },
    uAssembly: { value: 0 },
    uBreath: { value: 0 },
    uScan: { value: 0 },
    uScanY: { value: -3.6 },
    uPass: { value: 0 },
    uExit: { value: 0 },
    uDpr: { value: 1.5 },
    uLogoScale: { value: 0.2 },
    uSize: { value: 2.35 },
    uPointer: { value: new THREE.Vector2(0, 0) },
    uPointerActive: { value: 0 },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
  });

  const cloud = new THREE.Points(geometry, material);
  scene.add(cloud);

  const scale = clamp(Number(options.particleScale) || 1, 0.4, 2);
  geometry.setDrawRange(0, Math.round(COUNT * Math.min(1, scale)));

  let width = 1;
  let height = 1;
  let dpr = 1;
  let lastSeconds = 0;
  let exitStartedAt = null;
  let disposed = false;

  function resize(nextWidth, nextHeight, nextDpr = dpr) {
    width = Math.max(1, nextWidth || 1);
    height = Math.max(1, nextHeight || 1);
    dpr = clamp(nextDpr || 1, 1, 2.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    uniforms.uDpr.value = dpr;

    // Keep the whale's 24:18 silhouette true at any window shape. Fit by height
    // first (62% of the frustum), then back off if the width would clip.
    const visibleHeight = 2 * Math.tan((camera.fov * Math.PI) / 360) * 6.4;
    const visibleWidth = visibleHeight * camera.aspect;
    const logoHeight = Math.min(visibleHeight * 0.62, visibleWidth * 0.78 * 0.75);
    uniforms.uLogoScale.value = logoHeight / 18;
  }

  function render(seconds = 0, pointer = null) {
    if (disposed) return;
    lastSeconds = seconds;
    const t = Math.max(0, seconds);

    const assembleT = clamp((t - ASSEMBLY_START) / (ASSEMBLY_END - ASSEMBLY_START), 0, 1);
    uniforms.uAssembly.value = easeInOutCubic(assembleT);
    uniforms.uTime.value = t;

    const breathT = clamp((t - BREATH_START) / (BREATH_END - BREATH_START), 0, 1);
    uniforms.uBreath.value = Math.sin(breathT * Math.PI) * 1.0;

    const scanT = clamp((t - BREATH_START) / (BREATH_END - BREATH_START), 0, 1);
    uniforms.uScan.value = Math.sin(scanT * Math.PI);
    const logoHeight = uniforms.uLogoScale.value * 18;
    uniforms.uScanY.value = (scanT - 0.5) * logoHeight * 1.5;

    const passT = clamp((t - PASS_START) / (PASS_END - PASS_START), 0, 1);
    const easedPass = easeInOutCubic(passT);
    uniforms.uPass.value = easedPass;
    camera.position.z = 6.4 - easedPass * 5.9;
    camera.fov = 50 + easedPass * 24;
    camera.updateProjectionMatrix();

    if (pointer && pointer.active && width > 0 && height > 0) {
      uniforms.uPointer.value.set((pointer.x / width) * 2 - 1, -((pointer.y / height) * 2 - 1));
      uniforms.uPointerActive.value = 1;
    } else {
      uniforms.uPointerActive.value = 0;
    }

    if (exitStartedAt != null) {
      const progress = clamp((t - exitStartedAt) / EXIT_DURATION, 0, 1);
      uniforms.uExit.value = easeInOutCubic(progress);
      camera.position.z -= progress * 0.9;
    }

    renderer.render(scene, camera);
  }

  function finish() {
    if (exitStartedAt == null) exitStartedAt = lastSeconds;
    return EXIT_DURATION;
  }

  function getPhase(seconds) {
    if (exitStartedAt != null) return 'Surfacing';
    if (seconds < ASSEMBLY_START) return 'Stirring the current';
    if (seconds < ASSEMBLY_END) return 'Schooling into the whale';
    if (seconds < BREATH_END) return 'Breathing light';
    return 'Diving through';
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    try {
      scene.remove(cloud);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss?.();
    } catch (error) {
      void error;
    }
  }

  resize(options.width || canvas.clientWidth || 640, options.height || canvas.clientHeight || 360, options.dpr || 1);

  return { resize, render, finish, getPhase, dispose };
}
