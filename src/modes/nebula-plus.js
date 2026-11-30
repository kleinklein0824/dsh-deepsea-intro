/**
 * Signature cut — Abyssal awakening.
 *
 * A deeper, more cinematic counterpart to Deep-sea nebula: two schools fold
 * through one another, the whale catches an expanding pulse of light, and the
 * camera crosses the silhouette as it breaks into a three-dimensional wake.
 * All 18k particles, the pulse and pointer response stay on the GPU.
 */

import * as THREE from 'three';
import { clamp, easeInOutCubic, easeOutCubic, smoothstep } from '../core/particles.js';
import { mixColor, resolvePalette, rgba } from '../core/palette.js';

export const meta = {
  id: 'nebula-plus',
  title: 'Abyssal awakening',
  description: 'Twin currents collide, a luminous pulse wakes the whale, and the camera crosses its wake.',
  duration: 4.6,
  hold: false,
  holdUntil: 4.6,
  interactive: true,
};

const COUNT = 18000;
const EXIT_DURATION = 0.68;
const VERTEX = /* glsl */ `
  attribute vec3 aTarget;
  attribute vec3 aScatter;
  attribute vec4 aRandom;
  uniform float uTime;
  uniform float uAssembly;
  uniform float uPulse;
  uniform float uRush;
  uniform float uExit;
  uniform float uScale;
  uniform float uDpr;
  uniform float uSize;
  uniform vec2 uPointer;
  uniform float uPointerActive;
  varying float vColor;
  varying float vLight;
  varying float vCore;
  const float TAU = 6.28318530718;

  mat2 rotate(float angle) {
    float c = cos(angle), s = sin(angle);
    return mat2(c, -s, s, c);
  }

  void main() {
    float local = smoothstep(aRandom.w * 0.24, 1.0, uAssembly);
    float turn = (1.0 - local) * (2.0 + aRandom.z * 4.0);
    vec3 target = aTarget * uScale;
    target.xz = rotate(turn) * target.xz;
    target.xy = rotate((1.0 - local) * (aRandom.x - 0.5) * 0.65) * target.xy;
    target.z += sin(uTime * 1.25 + aRandom.y * TAU) * 0.075 * local;
    target *= 1.0 + sin(uTime * 1.7) * 0.009 * local;

    vec3 scatter = aScatter;
    scatter.xy = rotate(uTime * (0.09 + aRandom.z * 0.07)) * scatter.xy;
    scatter.y += sin(uTime * 0.72 + aRandom.x * TAU) * 0.36;
    vec3 pos = mix(scatter, target, local);

    float pulseY = mix(-5.5, 5.5, uPulse);
    float pulse = exp(-pow((target.y - pulseY) / 0.32, 2.0)) * sin(uPulse * 3.14159265);
    float front = smoothstep(0.0, 0.12, uRush);
    pos.z += front * (2.0 + aRandom.z * 8.0) * uRush;
    pos.x += front * sin(aRandom.y * TAU + uRush * 4.0) * uRush * 1.2;
    pos.y += front * cos(aRandom.x * TAU + uRush * 3.0) * uRush * 0.65;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vec4 clip = projectionMatrix * mv;
    if (uPointerActive > 0.5 && clip.w > 0.001) {
      vec2 ndc = clip.xy / clip.w;
      vec2 delta = ndc - uPointer;
      float force = (1.0 - smoothstep(0.0, 0.3, length(delta))) * 0.1 * (1.0 - uRush);
      clip.xy += normalize(delta + vec2(0.00001)) * force * clip.w;
    }
    gl_Position = clip;
    gl_PointSize = uSize * uDpr * (0.5 + aRandom.y * 1.25) * (7.5 / max(0.18, -mv.z));
    gl_PointSize *= 1.0 + pulse * 1.4 + uRush * 0.6;
    vColor = aRandom.x;
    vCore = aRandom.y;
    vLight = (0.3 + local * 0.64 + pulse * 1.35) * (1.0 - uExit * 0.85);
    vLight *= 1.0 - smoothstep(0.8, 1.0, uRush) * 0.55;
  }
`;

const FRAGMENT = /* glsl */ `
  precision mediump float;
  varying float vColor;
  varying float vLight;
  varying float vCore;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uHighlight;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float d = length(p) * 2.0;
    if (d > 1.0) discard;
    float glow = pow(max(0.0, 1.0 - d), 2.2);
    float core = pow(max(0.0, 1.0 - d), 12.0);
    vec3 color = mix(uColorA, uColorB, smoothstep(0.58, 1.0, vColor));
    color = mix(color, uHighlight, core * (0.4 + vCore * 0.6));
    gl_FragColor = vec4(color, clamp((glow * 0.74 + core * 0.55) * vLight, 0.0, 1.0));
  }
`;

function attributes(logo) {
  const target = new Float32Array(COUNT * 3);
  const scatter = new Float32Array(COUNT * 3);
  const random = new Float32Array(COUNT * 4);
  const points = logo?.points?.length ? logo.points : null;
  let seed = 0xa81b55;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < COUNT; i += 1) {
    const point = points?.[i % points.length] || { x: 12 + Math.cos(i) * 9, y: 9 + Math.sin(i) * 5 };
    target[i * 3] = (point.x / 24 - 0.5) * 24 + (rand() - 0.5) * 0.055;
    target[i * 3 + 1] = -(point.y / 18 - 0.5) * 18 + (rand() - 0.5) * 0.055;
    target[i * 3 + 2] = (rand() - 0.5) * (point.edge ? 0.65 : 1.8);
    const side = i % 2 ? 1 : -1;
    const angle = rand() * Math.PI * 2;
    const radius = 5 + rand() * 10;
    scatter[i * 3] = Math.cos(angle) * radius + side * 5.5;
    scatter[i * 3 + 1] = Math.sin(angle) * radius * 0.55 + side * 2.0;
    scatter[i * 3 + 2] = (rand() - 0.5) * 13;
    for (let j = 0; j < 4; j += 1) random[i * 4 + j] = rand();
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(target.slice(), 3));
  geometry.setAttribute('aTarget', new THREE.BufferAttribute(target, 3));
  geometry.setAttribute('aScatter', new THREE.BufferAttribute(scatter, 3));
  geometry.setAttribute('aRandom', new THREE.BufferAttribute(random, 4));
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 40);
  return geometry;
}

function starfield(palette) {
  const positions = new Float32Array(900 * 3);
  let seed = 77;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let i = 0; i < 900; i += 1) {
    positions[i * 3] = (rand() - 0.5) * 48;
    positions[i * 3 + 1] = (rand() - 0.5) * 30;
    positions[i * 3 + 2] = -4 - rand() * 20;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    color: palette.primarySoft,
    size: 0.032,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  return { points: new THREE.Points(geometry, material), geometry, material };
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
    canvas.style.background = [
      `radial-gradient(ellipse at 50% 48%, ${rgba(mixColor(palette.background, palette.primary, 0.28), 0.46)} 0%, ${rgba(palette.backgroundDeep, 0.2)} 45%, transparent 70%)`,
      `linear-gradient(112deg, transparent 12%, ${rgba(palette.primary, 0.035)} 25%, transparent 38%, ${rgba(palette.secondary, 0.035)} 61%, transparent 73%)`,
      `linear-gradient(180deg, ${mixColor(palette.background, palette.primary, 0.04)} 0%, ${palette.backgroundDeep} 52%, ${palette.background} 100%)`,
    ].join(',');
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, 1, 0.08, 100);
  camera.position.set(0, 0, 7.2);
  const geometry = attributes(options.logo);
  const uniforms = {
    uColorA: { value: new THREE.Color().fromArray(palette.rgb.primary) },
    uColorB: { value: new THREE.Color().fromArray(palette.rgb.secondary) },
    uHighlight: { value: new THREE.Color().fromArray(palette.rgb.accent) },
    uTime: { value: 0 },
    uAssembly: { value: 0 },
    uPulse: { value: 0 },
    uRush: { value: 0 },
    uExit: { value: 0 },
    uScale: { value: 0.2 },
    uDpr: { value: 1 },
    uSize: { value: 2.15 },
    uPointer: { value: new THREE.Vector2() },
    uPointerActive: { value: 0 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
  });
  const whale = new THREE.Points(geometry, material);
  scene.add(whale);
  const stars = starfield(palette);
  scene.add(stars.points);

  const rings = [0, 1].map((index) => {
    const ringGeometry = new THREE.RingGeometry(0.985, 1, 128);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: index ? palette.secondary : palette.primary,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(ringGeometry, ringMaterial);
    mesh.position.z = -0.5 - index * 0.25;
    scene.add(mesh);
    return { mesh, geometry: ringGeometry, material: ringMaterial };
  });

  let width = 1;
  let height = 1;
  let dpr = 1;
  let seconds = 0;
  let exitAt = null;
  let disposed = false;
  const density = clamp(Number(options.particleScale) || 1, 0.4, 2);
  geometry.setDrawRange(0, Math.round(COUNT * Math.min(1, density)));

  function resize(nextWidth, nextHeight, nextDpr = dpr) {
    width = Math.max(1, nextWidth || 1);
    height = Math.max(1, nextHeight || 1);
    dpr = clamp(nextDpr || 1, 1, 2.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    uniforms.uDpr.value = dpr;
    const visibleHeight = 2 * Math.tan((camera.fov * Math.PI) / 360) * 7.2;
    const visibleWidth = visibleHeight * camera.aspect;
    uniforms.uScale.value = Math.min(visibleHeight * 0.68, visibleWidth * 0.82 * 0.75) / 18;
  }

  function render(nextSeconds = 0, pointer = null) {
    if (disposed) return;
    seconds = Math.max(0, nextSeconds);
    const assembly = easeInOutCubic(clamp((seconds - 0.55) / 1.85, 0, 1));
    const pulse = clamp((seconds - 2.35) / 0.95, 0, 1);
    const rush = easeInOutCubic(clamp((seconds - 3.35) / 1.25, 0, 1));
    uniforms.uTime.value = seconds;
    uniforms.uAssembly.value = assembly;
    uniforms.uPulse.value = pulse;
    uniforms.uRush.value = rush;
    uniforms.uExit.value = exitAt == null ? 0 : easeInOutCubic(clamp((seconds - exitAt) / EXIT_DURATION, 0, 1));
    camera.position.z = 7.2 - rush * 6.75;
    camera.position.x = Math.sin(seconds * 0.36) * 0.11 * (1 - rush);
    camera.position.y = Math.sin(seconds * 0.28) * 0.08 * (1 - rush);
    camera.fov = 48 + rush * 18;
    camera.updateProjectionMatrix();
    stars.points.rotation.z = seconds * 0.004;
    stars.material.opacity = 0.18 + assembly * 0.25;
    rings.forEach((ring, index) => {
      const t = clamp((seconds - 2.25 - index * 0.18) / 1.05, 0, 1);
      const scale = 0.2 + easeOutCubic(t) * (5.2 + index * 1.2);
      ring.mesh.scale.setScalar(scale);
      ring.material.opacity = Math.sin(t * Math.PI) * (index ? 0.2 : 0.38) * (1 - rush);
    });
    if (pointer?.active) {
      uniforms.uPointer.value.set((pointer.x / width) * 2 - 1, -((pointer.y / height) * 2 - 1));
      uniforms.uPointerActive.value = 1;
    } else {
      uniforms.uPointerActive.value = 0;
    }
    renderer.render(scene, camera);
  }

  function finish() {
    if (exitAt == null) exitAt = seconds;
    return EXIT_DURATION;
  }

  function getPhase(t) {
    if (exitAt != null) return 'Beyond the surface';
    if (t < 0.55) return 'Two currents in the dark';
    if (t < 2.35) return 'Folding into life';
    if (t < 3.35) return 'A pulse through the deep';
    return 'Crossing the luminous wake';
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    geometry.dispose();
    material.dispose();
    stars.geometry.dispose();
    stars.material.dispose();
    for (const ring of rings) {
      ring.geometry.dispose();
      ring.material.dispose();
    }
    renderer.dispose();
    renderer.forceContextLoss?.();
  }

  resize(options.width || canvas.clientWidth || 640, options.height || canvas.clientHeight || 360, options.dpr || 1);
  return { resize, render, finish, getPhase, dispose };
}
