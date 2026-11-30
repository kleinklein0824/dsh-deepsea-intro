/**
 * The frame-wide opening stage.
 *
 * This is the manual full-screen preview only: the launch animation itself is
 * the plain-DOM boot curtain in `boot.js`, which replaces the official loading
 * panel before the workspace exists. Keeping the two apart is what stops a
 * finished app from ever being dimmed by a stray cold-start overlay.
 */

import * as React from 'react';
import { findMode } from '../core/modes.js';
import { onIntroRequest } from '../core/bus.js';
import { resolvePalette } from '../core/palette.js';
import { loadSettings, resolveBootReducedMotion } from '../core/settings.js';
import { createIntroRuntime } from '../core/runtime.js';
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

const h = React.createElement;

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

const t = createTranslator();

function Stage({ modeId, onDone }) {
  const mode = findMode(modeId);
  const canvasRef = React.useRef(null);
  const runtimeRef = React.useRef(null);
  const doneRef = React.useRef(onDone);
  const [phase, setPhase] = React.useState('');
  const [loading, setLoading] = React.useState(true);
  const [fallback, setFallback] = React.useState(false);
  doneRef.current = onDone;

  React.useEffect(() => {
    let cancelled = false;
    let runtime = null;

    loadWhaleLogo({ count: 12000, seed: 7 })
      .then((logo) => {
        if (cancelled) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const settings = loadSettings();
        const reducedMotion = resolveBootReducedMotion(settings.reducedMotion);
        const common = {
          logo,
          reducedMotion,
          particleScale: settings.particleScale,
          width: canvas.parentElement ? canvas.parentElement.clientWidth : undefined,
          height: canvas.parentElement ? canvas.parentElement.clientHeight : undefined,
          dpr: typeof window !== 'undefined' ? window.devicePixelRatio : 1,
          palette: resolvePalette(mode.id, settings.palettes[mode.id]),
        };

        let renderer;
        try {
          renderer = RENDERERS[mode.id](canvas, common);
        } catch (error) {
          // A missing WebGL context must degrade, not blank the opening. The
          // dependency-free renderer is always available.
          if (typeof console !== 'undefined') console.warn('[deepsea-intro] renderer fallback', error);
          renderer = createLite(canvas, common);
          setFallback(true);
        }

        runtime = createIntroRuntime({
          canvas,
          renderer,
          meta: { ...mode, duration: mode.duration },
          reducedMotion,
          onPhase: setPhase,
          onEnd: () => doneRef.current(),
        });
        runtimeRef.current = runtime;
        setLoading(false);
        runtime.start();
        // Hold modes wait for this signal; a short delay lets the first frame
        // land before the shell is declared ready.
        window.setTimeout(() => {
          if (!cancelled) runtime.finishLoading();
        }, 240);
      })
      .catch(() => {
        if (!cancelled) doneRef.current();
      });

    return () => {
      cancelled = true;
      if (runtime) runtime.destroy();
      runtimeRef.current = null;
    };
  }, [mode.id]);

  const skip = React.useCallback((event) => {
    if (event) {
      event.stopPropagation();
      event.preventDefault();
    }
    if (runtimeRef.current) runtimeRef.current.skip();
  }, []);

  return h(
    'div',
    {
      className: 'dsi-overlay',
      role: 'presentation',
      onClick: skip,
      'aria-label': mode.title,
    },
    h(
      'div',
      { className: 'dsi-stage' },
      h('canvas', { ref: canvasRef, 'aria-hidden': 'true' }),
    ),
    loading
      ? h('div', { className: 'dsi-overlay-loading' }, t('overlay.loading'))
      : null,
    h(
      'div',
      { className: 'dsi-overlay-meta' },
      h('span', { className: 'dsi-overlay-phase' }, phase || mode.title),
      h('span', { className: 'dsi-overlay-hint' }, fallback ? 'Canvas2D fallback' : mode.tech),
    ),
    h(
      'button',
      { type: 'button', className: 'dsi-skip', onClick: skip },
      t('overlay.skip'),
    ),
  );
}

export function IntroOverlay() {
  const [session, setSession] = React.useState(null);

  const play = React.useCallback((modeId) => {
    setSession({ modeId: modeId || loadSettings().mode, key: Date.now() });
  }, []);

  React.useEffect(() => onIntroRequest(play), [play]);

  if (!session) return null;

  return h(Stage, {
    key: session.key,
    modeId: session.modeId,
    onDone: () => setSession(null),
  });
}