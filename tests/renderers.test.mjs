import test from 'node:test';
import assert from 'node:assert/strict';

import { createRenderer as createNebula, meta as nebulaMeta } from '../src/modes/nebula.js';
import { createRenderer as createSonar, meta as sonarMeta } from '../src/modes/sonar.js';
import { createRenderer as createSynapse, meta as synapseMeta } from '../src/modes/synapse.js';
import { createRenderer as createLite, meta as liteMeta } from '../src/modes/lite.js';
import { createRenderer as createNebulaPlus, meta as nebulaPlusMeta } from '../src/modes/nebula-plus.js';
import { createRenderer as createSonarPlus, meta as sonarPlusMeta } from '../src/modes/sonar-plus.js';
import { createRenderer as createSynapsePlus, meta as synapsePlusMeta } from '../src/modes/synapse-plus.js';
import { createRenderer as createLitePlus, meta as litePlusMeta } from '../src/modes/lite-plus.js';
import { createRenderer as createEventHorizon, meta as eventHorizonMeta } from '../src/modes/event-horizon.js';
import { createRenderer as createInkWash, meta as inkWashMeta } from '../src/modes/ink-wash.js';
import { createRenderer as createAuroraLoom, meta as auroraLoomMeta } from '../src/modes/aurora-loom.js';
import { createRenderer as createEmberForge, meta as emberForgeMeta } from '../src/modes/ember-forge.js';
import { fallbackWhalePoints } from '../src/core/whale.js';

/**
 * A 2D context that records nothing and throws nowhere. The renderers are the
 * only thing under test here; whether a pixel landed is the capture script's
 * job (it records real frames), so this mock only has to be *complete* enough
 * that a missing method would surface as a TypeError.
 */
function mockCanvas(width = 480, height = 270) {
  const colors = [];
  const gradient = { addColorStop(_offset, color) { colors.push(String(color)); } };
  const context = {
    _fillStyle: '#000',
    _strokeStyle: '#000',
    globalAlpha: 1,
    globalCompositeOperation: 'source-over',
    lineWidth: 1,
    lineCap: 'round',
    lineJoin: 'round',
    font: '10px sans-serif',
    textAlign: 'center',
    shadowBlur: 0,
    shadowColor: 'transparent',
    filter: 'none',
    save() {},
    restore() {},
    setTransform() {},
    resetTransform() {},
    translate() {},
    scale() {},
    rotate() {},
    fillRect() {},
    clearRect() {},
    drawImage(image) {
      if (image && image.color) colors.push(String(image.color));
      if (image && image.colors) colors.push(...image.colors);
    },
    beginPath() {},
    moveTo() {},
    lineTo() {},
    bezierCurveTo() {},
    quadraticCurveTo() {},
    arc() {},
    ellipse() {},
    closePath() {},
    fill() {},
    stroke() {},
    clip() {},
    fillText() {},
    strokeText() {},
    measureText(text) {
      return { width: String(text).length * 6 };
    },
    createLinearGradient() {
      return gradient;
    },
    createRadialGradient() {
      return gradient;
    },
    createPattern() {
      return null;
    },
    getImageData(x, y, w, h) {
      return { data: new Uint8ClampedArray(w * h * 4), width: w, height: h, colorSpace: 'srgb' };
    },
  };
  const canvas = {
    width,
    height,
    style: {},
    ownerDocument: {
      createElement() {
        return mockCanvas();
      },
    },
    clientWidth: width,
    clientHeight: height,
    getContext(kind) {
      return kind === '2d' ? context : null;
    },
    getBoundingClientRect() {
      return { width, height, left: 0, top: 0 };
    },
  };
  context.canvas = canvas;
  canvas.colors = colors;
  Object.defineProperties(context, {
    fillStyle: {
      get() { return this._fillStyle; },
      set(value) { this._fillStyle = value; colors.push(String(value)); },
    },
    strokeStyle: {
      get() { return this._strokeStyle; },
      set(value) { this._strokeStyle = value; colors.push(String(value)); },
    },
  });
  return canvas;
}

const logo = {
  width: 24,
  height: 18,
  points: fallbackWhalePoints(1200, 7),
  path: 'M0 0',
};

function options(width, height) {
  return { width, height, dpr: 1, particleScale: 1, reducedMotion: false, logo, seed: 7 };
}

test('all twelve renderers expose the contract metadata', () => {
  const metas = [nebulaMeta, sonarMeta, synapseMeta, liteMeta, nebulaPlusMeta, sonarPlusMeta, synapsePlusMeta, litePlusMeta, eventHorizonMeta, inkWashMeta, auroraLoomMeta, emberForgeMeta];
  for (const meta of metas) {
    assert.ok(meta && typeof meta.id === 'string' && meta.id.length > 0);
    assert.ok(Number.isFinite(meta.duration) && meta.duration > 2 && meta.duration < 5);
    assert.equal(typeof meta.title, 'string');
    assert.equal(typeof meta.description, 'string');
  }
  assert.equal(sonarMeta.hold, true);
  assert.ok(sonarMeta.holdUntil < sonarMeta.duration);
  assert.equal(sonarPlusMeta.hold, true);
  assert.ok(sonarPlusMeta.holdUntil < sonarPlusMeta.duration);
});

for (const [name, createRenderer, meta] of [
  ['lighter', createLite, liteMeta],
  ['sonar', createSonar, sonarMeta],
  ['synapse', createSynapse, synapseMeta],
  ['moonlit bloom', createLitePlus, litePlusMeta],
  ['echo of the deep', createSonarPlus, sonarPlusMeta],
  ['living constellation', createSynapsePlus, synapsePlusMeta],
  ['ink tide', createInkWash, inkWashMeta],
  ['aurora loom', createAuroraLoom, auroraLoomMeta],
  ['ember forge', createEmberForge, emberForgeMeta],
]) {
  test(`${name} renders a full timeline without throwing`, () => {
    const canvas = mockCanvas();
    const renderer = createRenderer(canvas, options(480, 270));
    renderer.resize(480, 270, 1);

    const step = 1 / 60;
    for (let t = 0; t <= meta.duration; t += step) {
      renderer.render(t, t > 0.6 && t < 0.7 ? { x: 240, y: 135, active: true } : null);
    }
    assert.equal(typeof renderer.getPhase(1.2), 'string');
    assert.ok(renderer.getPhase(1.2).length > 0);

    renderer.finish({ x: 240, y: 135 });
    const exitEnd = meta.duration + 1;
    for (let t = meta.duration; t <= exitEnd; t += step) renderer.render(t, null);

    renderer.dispose();
    // Rendering after dispose is a no-op, never an exception.
    renderer.render(meta.duration + 2, null);

    const colouredCanvas = mockCanvas();
    const coloured = createRenderer(colouredCanvas, {
      ...options(480, 270),
      palette: { preset: 'custom', background: '#010203', primary: '#FF0080', secondary: '#00FF40', accent: '#FFFF00' },
    });
    coloured.render(Math.min(1.2, meta.duration * 0.5), null);
    assert.ok(
      colouredCanvas.colors.some((color) => color.toUpperCase().includes('#FF0080') || /rgba\(\s*255,\s*0,\s*128/.test(color)),
      `${name} must actually paint with its custom primary colour`,
    );
    coloured.dispose();
  });

  test(`${name} survives a resize and reduced motion`, () => {
    const canvas = mockCanvas();
    const renderer = createRenderer(
      canvas,
      Object.assign(options(320, 180), { reducedMotion: true, particleScale: 0.35 }),
    );
    renderer.resize(900, 500, 2);
    for (let t = 0; t <= 2.2; t += 1 / 30) renderer.render(t, null);
    renderer.finish({ x: 450, y: 250 });
    renderer.render(2.4, null);
    renderer.dispose();
  });
}

test('WebGL modes refuse to pretend they work without WebGL', () => {
  for (const createWebGL of [createNebula, createNebulaPlus, createEventHorizon]) {
    const canvas = mockCanvas();
    assert.throws(() => createWebGL(canvas, options(480, 270)), /WebGL/i);
  }
});