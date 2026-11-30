/**
 * Sidebar gallery + live preview.
 *
 * The panel has two jobs: let the user choose which opening greets them, and
 * prove that each choice is a real animation. The GIFs are actual frame captures
 * from the renderers (produced by `scripts/capture-previews.mjs`), and the live
 * canvas above them runs the selected renderer at a small size — a recording can
 * be flattering, a live render cannot.
 */

import * as React from 'react';
import { MODES, advanceRendererTo, assetUrl, bootHoldTime, findMode } from '../core/modes.js';
import {
  loadSettings,
  resolveBootReducedMotion,
  saveSettings,
} from '../core/settings.js';
import { requestIntro } from '../core/bus.js';
import { resolvePalette } from '../core/palette.js';
import { loadWhaleLogo } from '../core/whale.js';
import { createTranslator } from './locale.js';
import { PaletteEditor } from './palette-editor.js';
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
const t = createTranslator();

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

function LivePreview({ modeId, particleScale, reducedMotion: motionPreference, palette }) {
  const canvasRef = React.useRef(null);
  const [failed, setFailed] = React.useState(false);
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const parent = canvas.parentElement;
    let cancelled = false;
    let raf = 0;
    let renderer = null;
    let resizeObserver = null;
    let pointer = null;

    const mode = findMode(modeId);
    const reducedMotion = resolveBootReducedMotion(motionPreference);
    setFailed(false);
    setReduced(reducedMotion);
    // The assembled moment is the only frame worth previewing: it is the whale
    // the user is choosing, and the window around it keeps the scene alive.
    const base = bootHoldTime(mode);

    const onMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        active: true,
      };
    };
    const onLeave = () => {
      pointer = null;
    };

    const loop = (startedAt) => {
      const frame = (timestamp) => {
        if (cancelled || !renderer) return;
        const seconds = base + 0.2 * Math.sin((timestamp - startedAt) / 1400);
        try {
          renderer.render(seconds, pointer);
        } catch (error) {
          void error;
        }
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    };

    loadWhaleLogo({ count: 12000, seed: 7 })
      .then((logo) => {
        if (cancelled) return;
        const width = parent ? parent.clientWidth || 320 : 320;
        const height = parent ? parent.clientHeight || 180 : 180;
        const common = {
          logo,
          reducedMotion,
          particleScale: Math.max(0.3, particleScale * 0.42),
          width,
          height,
          dpr: 1,
          palette,
        };
        try {
          renderer = RENDERERS[mode.id](canvas, common);
        } catch (error) {
          if (typeof console !== 'undefined') console.warn('[deepsea-intro] preview fallback', error);
          renderer = createLite(canvas, common);
          setFailed(true);
        }
        renderer.resize(width, height, 1);
        // Springs and wave reveals are stateful, so the opening is stepped in
        // order before the live oscillation starts.
        try {
          advanceRendererTo(renderer, Math.max(0.4, base - 0.25));
        } catch (error) {
          void error;
        }
        if (typeof ResizeObserver === 'function' && parent) {
          resizeObserver = new ResizeObserver(() => {
            if (!renderer || cancelled) return;
            try {
              renderer.resize(parent.clientWidth, parent.clientHeight, 1);
            } catch (error) {
              void error;
            }
          });
          resizeObserver.observe(parent);
        }
        if (reducedMotion) {
          try {
            renderer.render(base, null);
          } catch (error) {
            void error;
          }
        } else {
          loop(performance.now());
        }
        canvas.addEventListener('pointermove', onMove);
        canvas.addEventListener('pointerleave', onLeave);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      if (raf) cancelAnimationFrame(raf);
      if (resizeObserver) resizeObserver.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      if (renderer) {
        try {
          renderer.dispose();
        } catch (error) {
          void error;
        }
      }
    };
  }, [modeId, particleScale, motionPreference, palette]);

  return h(
    'div',
    { className: 'dsi-live', 'data-reduced': String(reduced) },
    h('canvas', { ref: canvasRef, 'aria-hidden': 'true' }),
    h(
      'span',
      { className: 'dsi-live-tag' },
      reduced ? t('panel.still') : failed ? 'Canvas2D fallback' : findMode(modeId).tech,
    ),
  );
}

function ModeCard({ mode, active, onSelect, onPlay }) {
  const [failed, setFailed] = React.useState(false);
  return h(
    'article',
    {
      className: 'dsi-card',
      'data-active': String(active),
      style: { '--dsi-accent': mode.accent },
      onClick: onSelect,
      role: 'button',
      tabIndex: 0,
      onKeyDown: (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect();
        }
      },
      'aria-pressed': String(active),
    },
    h(
      'div',
      { className: 'dsi-thumb' },
      failed
        ? h(
            'div',
            { className: 'dsi-thumb-fallback' },
            h('strong', null, t('panel.previewUnavailable')),
            h('span', null, t('panel.previewUnavailableHint')),
          )
        : h('img', {
            src: assetUrl(mode.preview),
            alt: `${mode.title} — ${mode.subtitle}`,
            loading: 'lazy',
            decoding: 'async',
            onError: () => setFailed(true),
          }),
    ),
    h(
      'div',
      { className: 'dsi-body' },
      h(
        'div',
        { className: 'dsi-row' },
        h('span', { className: 'dsi-name' }, mode.title),
        h(
          'span',
          { className: 'dsi-card-badges' },
          mode.signature ? h('span', { className: 'dsi-badge dsi-badge-signature' }, 'Signature') : null,
          mode.origin ? h('span', { className: 'dsi-badge dsi-badge-origin' }, 'Origin') : null,
          active ? h('span', { className: 'dsi-badge' }, t('panel.active')) : null,
        ),
      ),
      h('span', { className: 'dsi-tech' }, mode.tech),
      h('p', { className: 'dsi-desc' }, mode.description),
      h(
        'div',
        { className: 'dsi-actions' },
        h(
          'button',
          {
            type: 'button',
            className: 'dsi-btn',
            'data-primary': 'true',
            onClick: (event) => {
              event.stopPropagation();
              onPlay();
            },
          },
          t('panel.play'),
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'dsi-btn',
            disabled: active,
            onClick: (event) => {
              event.stopPropagation();
              onSelect();
            },
          },
          active ? t('panel.active') : t('panel.setDefault'),
        ),
      ),
    ),
  );
}

export function DeepSeaPanel() {
  const [settings, setSettings] = React.useState(() => loadSettings());
  const palette = React.useMemo(
    () => resolvePalette(settings.mode, settings.palettes[settings.mode]),
    [settings.mode, settings.palettes],
  );

  const update = (patch) => {
    const next = saveSettings({ ...settings, ...patch });
    setSettings(next);
  };
  const updatePalette = (entry) => update({
    palettes: { ...settings.palettes, [settings.mode]: entry },
  });

  return h(
    'div',
    { className: 'dsi-root' },
    h(
      'header',
      { className: 'dsi-header' },
      h('h2', { className: 'dsi-title' }, t('panel.title')),
      h('p', { className: 'dsi-sub' }, t('panel.subtitle')),
    ),
    h(
      'div',
      { className: 'dsi-controls' },
      h(
        'div',
        { className: 'dsi-toggle' },
        h('span', null, t('panel.coldStart')),
        h('button', {
          type: 'button',
          className: 'dsi-switch',
          'data-on': String(settings.showOnColdStart),
          'aria-pressed': String(settings.showOnColdStart),
          onClick: () => update({ showOnColdStart: !settings.showOnColdStart }),
        }),
      ),
      h('p', { className: 'dsi-hint dsi-boot-note' }, t('panel.bootNote')),
      h(
        'div',
        { className: 'dsi-control-row' },
        h(
          'label',
          { className: 'dsi-control' },
          h('span', null, t('panel.reducedMotion')),
          h(
            'select',
            {
              className: 'dsi-select',
              value: settings.reducedMotion === true ? 'on' : settings.reducedMotion === false ? 'off' : 'auto',
              onChange: (event) => {
                const value = event.target.value;
                update({ reducedMotion: value === 'on' ? true : value === 'off' ? false : 'auto' });
              },
            },
            h('option', { value: 'auto' }, t('panel.reducedAuto')),
            h('option', { value: 'on' }, t('panel.reducedOn')),
            h('option', { value: 'off' }, t('panel.reducedOff')),
          ),
        ),
        h(
          'label',
          { className: 'dsi-control' },
          h('span', null, t('panel.density')),
          h(
            'select',
            {
              className: 'dsi-select',
              value: String(settings.particleScale),
              onChange: (event) => update({ particleScale: Number(event.target.value) }),
            },
            h('option', { value: '0.6' }, '0.6×'),
            h('option', { value: '1' }, '1.0×'),
            h('option', { value: '1.4' }, '1.4×'),
          ),
        ),
      ),
    ),
    h(
      'div',
      { className: 'dsi-scroll' },
      h(
        'section',
        { className: 'dsi-section' },
        h(
          'div',
          { className: 'dsi-section-head' },
          h('span', { className: 'dsi-label' }, t('panel.live')),
          h('span', { className: 'dsi-hint' }, 'LIVE · INTERACTIVE'),
        ),
        h(LivePreview, {
          modeId: settings.mode,
          particleScale: settings.particleScale,
          reducedMotion: settings.reducedMotion,
          palette,
        }),
        h('p', { className: 'dsi-hint' }, t('panel.liveHint')),
      ),
      h(PaletteEditor, {
        modeId: settings.mode,
        entry: palette,
        onChange: updatePalette,
        onReset: () => updatePalette({ preset: 'original' }),
      }),
    h(
      'section',
      { className: 'dsi-section' },
      h(
        'div',
        { className: 'dsi-section-head' },
        h('span', { className: 'dsi-label' }, t('panel.gallery')),
        h('span', { className: 'dsi-hint' }, '4 CLASSIC · 4 SIGNATURE · 4 ORIGIN'),
      ),
      h('p', { className: 'dsi-hint' }, t('panel.galleryHint')),
      h(
        'div',
        { className: 'dsi-cards' },
        MODES.map((mode) =>
          h(ModeCard, {
            key: mode.id,
            mode,
            active: settings.mode === mode.id,
            onSelect: () => update({ mode: mode.id }),
            onPlay: () => {
              update({ mode: mode.id });
              requestIntro(mode.id);
            },
          }),
        ),
      ),
    ),
    h('p', { className: 'dsi-hint' }, t('panel.skipHint')),
    ),
  );
}

export function DeepSeaGlyph() {
  return h(
    'svg',
    {
      viewBox: '0 0 24 18',
      width: 18,
      height: 14,
      'aria-hidden': 'true',
      style: { display: 'block' },
    },
    h('path', {
      d: 'M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746V14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z',
      fill: 'currentColor',
    }),
  );
}