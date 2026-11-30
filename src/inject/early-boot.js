/**
 * Early boot cover. The Host injects this built file as a classic script at the
 * end of the application HTML, before DSH's deferred modules execute. The
 * layer is attached only after its renderer has painted frame zero, so logo
 * preparation never introduces a separate blank loading screen.
 *
 * All four renderers (including Three.js) are bundled here. The gate is a
 * full-play contract: the whole opening runs from frame zero to the mode's
 * final frame, and the workspace is revealed only afterwards — a fast boot can
 * never cut the animation short. The Host inlines this complete script directly
 * into the boot document: there is no static placeholder or download delay.
 */

import { bootHoldTime, findMode } from '../core/modes.js';
import { resolvePalette } from '../core/palette.js';
import { loadSettings, resolveBootReducedMotion } from '../core/settings.js';
import { createIntroRuntime } from '../core/runtime.js';
import { loadWhaleLogo, fallbackWhalePoints, WHALE_VIEWBOX, WHALE_PATH } from '../core/whale.js';
import { createTranslator } from '../ui/locale.js';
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
const GLOBAL_KEY = '__DSI_EARLY__';
const MAX_WAIT_MS = 12000;
const FADE_MS = 320;
const STYLE = `
.dsi-early{position:fixed;inset:0;z-index:2147483000;background:#02040A;pointer-events:auto;isolation:isolate}
.dsi-early-stage{position:absolute;inset:0;overflow:hidden}
.dsi-early-stage canvas{display:block;width:100%;height:100%}
.dsi-early-copy{position:absolute;left:22px;bottom:24px;display:flex;flex-direction:column;gap:3px;pointer-events:none}
.dsi-early-phase{color:#E6F4FF;font:600 11.5px/1.4 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:.08em;text-transform:uppercase}
.dsi-early-title{color:rgba(158,201,232,.62);font:10px/1.4 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:.04em}
.dsi-early-skip{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);border:1px solid rgba(125,211,252,.26);border-radius:999px;padding:6px 12px;color:rgba(196,230,255,.78);background:rgba(6,14,28,.55);backdrop-filter:blur(8px);font:11px/1.2 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;cursor:pointer}
.dsi-early-skip:hover{color:#fff;border-color:rgba(125,211,252,.6)}
.dsi-early[data-leaving="true"]{opacity:0;transition:opacity .32s ease;pointer-events:none}
`;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

// no placeholder: this script creates the live canvas itself.
// When head guard hid the official boot, we must detect app mount differently:
// visibility:hidden doesn't remove the element, so querySelector still finds it.
// Instead check if #root has a child that is NOT the boot card (by data attribute).
function appMounted() {
  const root = document.getElementById('root');
  if (!root || !root.firstElementChild) return false;
  try {
    // If we hid the boot via head guard, ignore it and look for real app content.
    if (window.__DSI_HIDE_BOOT__) {
      for (const child of root.children) {
        if (!child.hasAttribute('data-dsh-boot')) return true;
      }
      return false;
    }
    return !document.querySelector('#root [class*="_boot_"]');
  } catch {
    return true;
  }
}

function startEarlyBoot() {
  if (typeof document === 'undefined' || !document.body || !document.head) return;
  if (window[GLOBAL_KEY] || document.querySelector('.dsi-early')) return;

  let settings = null;
  try {
    settings = loadSettings();
  } catch {
    settings = null;
  }
  if (settings && settings.showOnColdStart === false) return;

  const mode = findMode(settings && settings.mode);
  const reducedMotion = resolveBootReducedMotion(settings && settings.reducedMotion);
  const t = createTranslator();
  const style = document.createElement('style');
  style.setAttribute('data-dsh-deepsea-intro', 'early');
  style.textContent = STYLE;
  document.head.appendChild(style);

  // Hide the official boot card immediately so it never flashes before our layer.
  // This runs synchronously when this script executes (even at end-of-body),
  // covering any brief window between module exec and our sync-mount below.
  const hideBootStyle = document.createElement('style');
  hideBootStyle.setAttribute('data-dsh-deepsea-intro', 'hide-boot');
  hideBootStyle.textContent = '#root [data-dsh-boot]{visibility:hidden!important}';
  document.head.appendChild(hideBootStyle);
  window.__DSI_HIDE_BOOT__ = true;

  const layer = element('div', 'dsi-early');
  layer.setAttribute('data-dsh-deepsea-intro', 'early');
  layer.setAttribute('role', 'presentation');
  layer.setAttribute('aria-label', mode.title);
  const stage = element('div', 'dsi-early-stage');
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  stage.appendChild(canvas);
  const copy = element('div', 'dsi-early-copy');
  const phase = element('span', 'dsi-early-phase', t('boot.phase'));
  const title = element('span', 'dsi-early-title', mode.title);
  copy.append(phase, title);
  const skip = element('button', 'dsi-early-skip', t('overlay.skip'));
  skip.type = 'button';
  layer.append(stage, copy, skip);

  let runtime = null;
  let observer = null;
  let poll = 0;
  let dead = false;
  let readySeen = false;
  let destroyTimer = 0;

  const destroy = () => {
    if (observer) {
      try { observer.disconnect(); } catch { /* ignore */ }
      observer = null;
    }
    if (poll) window.clearInterval(poll);
    poll = 0;
    if (destroyTimer) window.clearTimeout(destroyTimer);
    destroyTimer = 0;
    if (runtime) {
      try { runtime.destroy(); } catch { /* ignore */ }
      runtime = null;
    }
    layer.remove();
    style.remove();
    if (hideBootStyle) hideBootStyle.remove();
    delete window.__DSI_HIDE_BOOT__;
    if (window[GLOBAL_KEY] === api) delete window[GLOBAL_KEY];
  };

  const remove = (fade) => {
    if (dead) return;
    dead = true;
    if (fade) {
      layer.setAttribute('data-leaving', 'true');
      destroyTimer = window.setTimeout(destroy, FADE_MS);
    } else {
      destroy();
    }
  };

  const cancel = () => {
    if (dead) return;
    if (runtime) runtime.skip();
    else remove(false);
  };
  const onClick = (event) => {
    event.preventDefault();
    cancel();
  };
  const onKey = (event) => {
    if (event.key === 'Escape' || event.key === 'Esc') {
      event.preventDefault();
      cancel();
    }
  };
  layer.addEventListener('click', onClick);
  window.addEventListener('keydown', onKey, true);

  const api = {
    stop() {
      layer.removeEventListener('click', onClick);
      window.removeEventListener('keydown', onKey, true);
      remove(false);
    },
  };
  window[GLOBAL_KEY] = api;

  const markReady = () => {
    if (dead || readySeen) return;
    readySeen = true;
    if (runtime) runtime.finishLoading();
  };
  const check = () => {
    if (appMounted()) markReady();
  };
  try {
    observer = new MutationObserver(check);
    observer.observe(document.documentElement, { childList: true, subtree: true });
  } catch {
    observer = null;
  }
  poll = window.setInterval(check, 120);
  // This cap starts with the animation, not with asynchronous logo sampling:
  // preparation time must never consume the opening or reveal the app early.
  let hardCap = 0;
  check();

  // Synchronous first frame: mount layer immediately with fallback whale points
  // so the official boot card (even if briefly visible) is covered from frame zero.
  // The real SVG logo upgrades the renderer asynchronously once rasterized.
  const fallbackLogo = {
    ...WHALE_VIEWBOX,
    path: WHALE_PATH,
    source: 'fallback',
    points: fallbackWhalePoints(12000, 7),
  };
  const commonBase = {
    reducedMotion,
    particleScale: settings ? settings.particleScale : 1,
    width: window.innerWidth,
    height: window.innerHeight,
    dpr: window.devicePixelRatio || 1,
    palette: resolvePalette(mode.id, settings && settings.palettes && settings.palettes[mode.id]),
  };

  let renderer;
  try {
    renderer = RENDERERS[mode.id](canvas, { ...commonBase, logo: fallbackLogo });
  } catch (error) {
    if (typeof console !== 'undefined') console.warn('[deepsea-intro] early renderer fallback', error);
    renderer = createLite(canvas, { ...commonBase, logo: fallbackLogo });
  }
  if (!reducedMotion) renderer.render(0, null);
  document.body.appendChild(layer);

  runtime = createIntroRuntime({
    canvas,
    renderer,
    meta: mode,
    reducedMotion,
    gate: true,
    holdAt: bootHoldTime(mode),
    minVisible: 0.9,
    maxWait: MAX_WAIT_MS / 1000,
    onPhase: (next) => {
      if (next && !dead) phase.textContent = next;
    },
    onEnd: () => {
      window.clearTimeout(hardCap);
      remove(true);
    },
  });
  runtime.start();
  hardCap = window.setTimeout(() => remove(true), MAX_WAIT_MS + 1200);
  if (readySeen) runtime.finishLoading();

  // Upgrade to real SVG logo when ready (non-blocking, seamless swap).
  loadWhaleLogo({ count: 12000, seed: 7 })
    .then((logo) => {
      if (dead || !runtime) return;
      try {
        const upgraded = RENDERERS[mode.id](canvas, { ...commonBase, logo });
        runtime.swapRenderer(upgraded);
      } catch {
        // Keep fallback renderer if upgrade fails; animation continues uninterrupted.
      }
    })
    .catch(() => { /* fallback already running, nothing to do */ });
}

try {
  startEarlyBoot();
} catch (error) {
  if (typeof console !== 'undefined') console.warn('[deepsea-intro] early boot failed safely', error);
}
