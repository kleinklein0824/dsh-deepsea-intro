/**
 * The boot curtain.
 *
 * DSH paints an official boot card into `#root` while it loads plugin code, then
 * replaces that card with the workspace. Our client bundle is part of the
 * application batch, so `apply` runs while that card is still on screen — the
 * only honest place to swap it. This module appends a plain-DOM layer (not a
 * React slot: the slots mount inside the workspace we are not showing yet),
 * plays the selected mode over the card, and leaves when the card is removed.
 *
 * Two rules keep it from covering a working app:
 *   1. It only mounts when a boot card is in the DOM right now.
 *   2. It leaves the moment that exact element disconnects, never by a timer.
 * The runtime's gate keeps the animation parked on an assembled frame for the
 * whole load, and `skip()` (Esc / click) tears the curtain down immediately.
 */

import { bootHoldTime, findMode } from '../core/modes.js';
import { resolvePalette } from '../core/palette.js';
import { createIntroRuntime } from '../core/runtime.js';
import { loadSettings, resolveBootReducedMotion } from '../core/settings.js';
import { loadWhaleLogo } from '../core/whale.js';
import { createTranslator } from './locale.js';
import { createRenderer as createNebula } from '../modes/nebula.js';
import { createRenderer as createSonar } from '../modes/sonar.js';
import { createRenderer as createSynapse } from '../modes/synapse.js';
import { createRenderer as createLite } from '../modes/lite.js';
import { createRenderer as createNebulaPlus } from '../modes/nebula-plus.js';
import { createRenderer as createSonarPlus } from '../modes/sonar-plus.js';
import { createRenderer as createSynapsePlus } from '../modes/synapse-plus.js';
import { createRenderer as createLitePlus } from '../modes/lite-plus.js';
import { createRenderer as createEventHorizon } from '../modes/event-horizon.js';
import { createRenderer as createInkWash } from '../modes/ink-wash.js';
import { createRenderer as createAuroraLoom } from '../modes/aurora-loom.js';
import { createRenderer as createEmberForge } from '../modes/ember-forge.js';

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

// The boot card class is CSS-module hashed (`_boot_so0he_3`); the `_boot_`
// fragment is the stable part. If a future shell renames it, no card is found
// and the splash simply does not mount — a missed intro, never a stuck curtain.
const BOOT_SELECTOR = '#root [class*="_boot_"]';
const MAX_WAIT_MS = 12000;
const MIN_VISIBLE = 0.9;
const FADE_MS = 360;

let active = null;

function findBootElement() {
  try {
    return document.querySelector(BOOT_SELECTOR);
  } catch {
    return null;
  }
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function buildLayer(mode, t) {
  const layer = element('div', 'dsi-overlay dsi-boot');
  layer.setAttribute('data-dsi-boot', 'true');
  layer.setAttribute('role', 'presentation');
  layer.setAttribute('aria-label', mode.title);

  const stage = element('div', 'dsi-stage');
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  stage.appendChild(canvas);

  const copy = element('div', 'dsi-overlay-meta dsi-boot-copy');
  const phase = element('span', 'dsi-overlay-phase', t('boot.phase'));
  const hint = element('span', 'dsi-overlay-hint', mode.title);
  copy.append(phase, hint);

  const skip = element('button', 'dsi-skip', t('overlay.skip'));
  skip.type = 'button';

  const loading = element('div', 'dsi-overlay-loading', t('overlay.loading'));

  layer.append(stage, copy, skip, loading);
  return { layer, canvas, phase, skip, loading };
}

/**
 * Resolve once the boot card leaves the document (the workspace mounted), or
 * when the wait cap fires so a broken boot cannot eat the whole session.
 * Returns a cleanup function that also settles the promise.
 */
function watchBoot(bootElement, onReady) {
  let done = false;
  let observer = null;
  let interval = 0;
  let timeout = 0;

  const cleanup = () => {
    try {
      if (observer) observer.disconnect();
    } catch {
      /* ignore */
    }
    observer = null;
    if (interval) clearInterval(interval);
    interval = 0;
    if (timeout) clearTimeout(timeout);
    timeout = 0;
  };

  const finish = () => {
    if (done) return;
    done = true;
    cleanup();
    try {
      onReady();
    } catch (error) {
      if (typeof console !== 'undefined') console.error('[deepsea-intro] boot ready failed', error);
    }
  };

  const check = () => {
    if (!bootElement.isConnected) finish();
  };

  try {
    observer = new MutationObserver(check);
    observer.observe(document.documentElement, { childList: true, subtree: true });
  } catch {
    observer = null;
  }
  interval = window.setInterval(check, 150);
  timeout = window.setTimeout(finish, MAX_WAIT_MS);
  // A card that is already gone between the selector and this call still ends
  // the splash on the next tick rather than waiting for the cap.
  check();

  return cleanup;
}

/**
 * Mount the boot curtain for this document load.
 *
 * Returns a stop function, or `null` when there is nothing to replace (the app
 * is already mounted, the user disabled the launch animation, or there is no
 * document at all, as in Node-side tests).
 */
// The fallback also renders directly; it never adopts a placeholder cover.
export function startBootSplash() {
  if (typeof document === 'undefined' || !document.body) return null;
  // The Host-injected early script owns boot replacement. Starting a second
  // curtain here would cover a running animation with a newly parked one.
  if (typeof window !== 'undefined' && window.__DSI_EARLY__) return null;
  if (active) return active.stop;
  const bootElement = findBootElement();
  if (!bootElement) {
    /* no static cover */
    return null;
  }

  let settings = null;
  try {
    settings = loadSettings();
  } catch {
    settings = null;
  }
  if (settings && settings.showOnColdStart === false) {
    /* no static cover */
    return null;
  }

  const mode = findMode(settings && settings.mode);
  const reducedMotion = resolveBootReducedMotion(settings && settings.reducedMotion);
  const t = createTranslator();
  const nodes = buildLayer(mode, t);
  // Keep the layer detached until the renderer can paint. A mounted empty
  // canvas is just another blank boot mask, which is exactly what we avoid.

  const state = {
    layer: nodes.layer,
    runtime: null,
    readySeen: false,
    dead: false,
    cleanup: null,
    stop: null,
  };
  active = state;

  const remove = (fade) => {
    if (state.dead) return;
    state.dead = true;
    try {
      window.removeEventListener('keydown', onKey, true);
    } catch {
      /* ignore */
    }
    if (state.cleanup) state.cleanup();
    state.cleanup = null;
    const destroy = () => {
      if (state.runtime) {
        try {
          state.runtime.destroy();
        } catch {
          /* ignore */
        }
        state.runtime = null;
      }
      try {
        state.layer.remove();
      } catch {
        /* ignore */
      }
      if (active === state) active = null;
    };
    if (fade) {
      state.layer.setAttribute('data-leaving', 'true');
      window.setTimeout(destroy, FADE_MS);
    } else {
      destroy();
    }
  };

  const skip = () => {
    if (state.dead) return;
    if (state.runtime) state.runtime.skip();
    else remove(false);
  };
  const onClick = (event) => {
    event.preventDefault();
    skip();
  };
  const onKey = (event) => {
    if (event.key === 'Escape' || event.key === 'Esc') {
      event.preventDefault();
      skip();
    }
  };
  nodes.layer.addEventListener('click', onClick);
  window.addEventListener('keydown', onKey, true);
  state.stop = () => remove(false);

  const markReady = () => {
    if (state.dead) return;
    state.readySeen = true;
    if (state.runtime) state.runtime.finishLoading();
    else nodes.loading.textContent = t('boot.waking');
  };
  state.cleanup = watchBoot(bootElement, markReady);

  loadWhaleLogo({ count: 9000, seed: 7 })
    .then((logo) => {
      if (state.dead) return;
      const common = {
        logo,
        reducedMotion,
        particleScale: settings ? settings.particleScale : 1,
        width: window.innerWidth,
        height: window.innerHeight,
        dpr: window.devicePixelRatio || 1,
        palette: resolvePalette(mode.id, settings && settings.palettes && settings.palettes[mode.id]),
      };
      let renderer;
      try {
        renderer = RENDERERS[mode.id](nodes.canvas, common);
      } catch (error) {
        // The boot curtain must never be the reason a launch fails; the
        // dependency-free renderer is always available.
        if (typeof console !== 'undefined') console.warn('[deepsea-intro] boot fallback', error);
        renderer = createLite(nodes.canvas, common);
      }
      if (!reducedMotion) renderer.render(0, null);
      document.body.appendChild(nodes.layer);
      state.runtime = createIntroRuntime({
        canvas: nodes.canvas,
        renderer,
        meta: mode,
        reducedMotion,
        gate: true,
        holdAt: bootHoldTime(mode),
        // Cold start is a full-play sequence. Do not skip the scatter and
        // assembly phases, even when this fallback mounts late in host boot.
        minVisible: MIN_VISIBLE,
        maxWait: MAX_WAIT_MS / 1000,
        onPhase: (phase) => {
          if (phase && !state.dead) nodes.phase.textContent = phase;
        },
        onEnd: () => remove(true),
      });
      try {
        nodes.loading.remove();
      } catch {
        /* ignore */
      }
      state.runtime.start();
      if (state.readySeen) state.runtime.finishLoading();
    })
    .catch((error) => {
      if (typeof console !== 'undefined') console.warn('[deepsea-intro] boot splash failed', error);
      remove(false);
    });

  return state.stop;
}

/** Plugin disposal: drop the curtain without the exit animation. */
export function stopBootSplash() {
  /* no static cover */
  try {
    if (typeof window !== 'undefined' && window.__DSI_EARLY__) {
      window.__DSI_EARLY__.stop();
    }
  } catch {
    /* early cover already gone */
  }
  if (active && typeof active.stop === 'function') {
    try {
      active.stop();
    } catch {
      /* ignore */
    }
  }
  active = null;
}