/**
 * Browser-side capture harness.
 *
 * This is a build entry, not a shipped file: `scripts/capture-previews.mjs`
 * bundles it and serves it to Playwright. Its whole job is to let Node drive the
 * real renderers frame by frame at a fixed 60 Hz synthetic clock, then hand back
 * pixels. Nothing here fakes an effect — a GIF produced from this harness is the
 * same drawing code the opening runs, only with the clock under our control.
 */

import { findMode } from '../src/core/modes.js';
import { loadWhaleLogo } from '../src/core/whale.js';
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

const RENDERERS = {
  nebula: createNebula,
  sonar: createSonar,
  synapse: createSynapse,
  lite: createLite,
  'nebula-plus': createNebulaPlus,
  'sonar-plus': createSonarPlus,
  'synapse-plus': createSynapsePlus,
  'lite-plus': createLitePlus,
  'event-horizon': createEventHorizon,
  'ink-wash': createInkWash,
  'aurora-loom': createAuroraLoom,
  'ember-forge': createEmberForge,
};

const META = {
  nebula: nebulaMeta,
  sonar: sonarMeta,
  synapse: synapseMeta,
  lite: liteMeta,
  'nebula-plus': nebulaPlusMeta,
  'sonar-plus': sonarPlusMeta,
  'synapse-plus': synapsePlusMeta,
  'lite-plus': litePlusMeta,
  'event-horizon': eventHorizonMeta,
  'ink-wash': inkWashMeta,
  'aurora-loom': auroraLoomMeta,
  'ember-forge': emberForgeMeta,
};

let state = null;
let logoPromise = null;

function getLogo() {
  if (!logoPromise) logoPromise = loadWhaleLogo({ count: 12000, seed: 7 });
  return logoPromise;
}

function disposeState() {
  if (!state) return;
  try {
    state.renderer.dispose();
  } catch (error) {
    void error;
  }
  state = null;
}

/**
 * The nebula paints its midnight gradient in CSS behind a transparent WebGL
 * canvas; a pixel read would see through it. Re-create the same ramp here so
 * the recording matches what a viewer sees.
 */
function paintBackdrop(ctx, modeId, width, height) {
  if (modeId === 'event-horizon') {
    const gradient = ctx.createRadialGradient(
      width * 0.5,
      height * 0.46,
      0,
      width * 0.5,
      height * 0.46,
      Math.max(width, height) * 0.72,
    );
    gradient.addColorStop(0, '#050208');
    gradient.addColorStop(1, '#010003');
    ctx.fillStyle = gradient;
  } else if (modeId === 'nebula' || modeId === 'nebula-plus') {
    const gradient = ctx.createRadialGradient(
      width * 0.5,
      height * 0.42,
      0,
      width * 0.5,
      height * 0.42,
      Math.max(width, height) * 0.72,
    );
    gradient.addColorStop(0, '#0A1628');
    gradient.addColorStop(1, '#02040A');
    ctx.fillStyle = gradient;
  } else {
    ctx.fillStyle = '#02040A';
  }
  ctx.fillRect(0, 0, width, height);
}

function toBase64(bytes) {
  const chunk = 0x8000;
  let text = '';
  for (let i = 0; i < bytes.length; i += chunk) {
    text += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(text);
}

function composite() {
  const { canvas, ctx, width, height, mode } = state;
  paintBackdrop(ctx, mode.id, width, height);
  ctx.drawImage(canvas, 0, 0, width, height);
}

/** Bounds of the sampled silhouette — a cheap sanity check for the capture run. */
export async function logoInfo() {
  const logo = await getLogo();
  const xs = logo.points.map((point) => point.x);
  const ys = logo.points.map((point) => point.y);
  return {
    source: logo.source,
    count: logo.points.length,
    minX: Math.min(...xs),
    maxX: Math.max(...xs),
    minY: Math.min(...ys),
    maxY: Math.max(...ys),
  };
}

export async function prepare(modeId, width, height) {
  disposeState();
  const mode = findMode(modeId);
  const rendererMeta = META[mode.id];
  const logo = await getLogo();

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const off = document.createElement('canvas');
  off.width = width;
  off.height = height;
  const ctx = off.getContext('2d', { willReadFrequently: true });

  try {
    const renderer = RENDERERS[mode.id](canvas, {
      width,
      height,
      dpr: 1,
      particleScale: 1,
      reducedMotion: false,
      logo,
      seed: 7,
    });
    state = { mode, renderer, canvas, off, ctx, width, height };
    return {
      ok: true,
      meta: {
        id: mode.id,
        duration: mode.duration,
        hold: Boolean(rendererMeta && rendererMeta.hold),
        holdUntil: Number(rendererMeta && rendererMeta.holdUntil) || mode.duration,
      },
    };
  } catch (error) {
    return { ok: false, error: String((error && error.stack) || error) };
  }
}

export function render(t) {
  if (!state) return;
  state.renderer.render(t, null);
}

export function finish(t) {
  if (!state) return;
  state.renderer.finish({ x: state.width * 0.5, y: state.height * 0.55 });
  state.renderer.render(t + 0.0001, null);
}

export function frameRGBA(t) {
  if (!state) return null;
  state.renderer.render(t, null);
  composite();
  const data = state.ctx.getImageData(0, 0, state.width, state.height).data;
  return toBase64(new Uint8Array(data.buffer, data.byteOffset, data.byteLength));
}

export function framePNG(t) {
  if (!state) return null;
  state.renderer.render(t, null);
  composite();
  return state.off.toDataURL('image/png');
}

export function dispose() {
  disposeState();
}