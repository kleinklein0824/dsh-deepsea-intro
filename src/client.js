/**
 * dsh-deepsea-intro — Client half.
 *
 * One boot curtain, two manual seats:
 *   - `boot.js` swaps the official boot loading card for the opening. It runs
 *     from `apply` as plain DOM, because the loading card exists before any
 *     slot does and must not survive into the workspace.
 *   - `shell.overlay` carries the manual full-screen preview. The slot is
 *     click-through, so the stage element opts back into pointer events itself
 *     and disappears entirely when nothing is playing.
 *   - `sidebar.panellist` + `main` carry the gallery. They must be registered as
 *     a pair: the sidebar row resolves by `id`, and `layout.selectPanel` refuses
 *     a key that `main` cannot open. If either throws, both are disposed, so a
 *     half-registered panel never poisons the key until reload.
 *
 * `apply` must never throw: a failing client plugin blanks the whole web boot.
 * Every registration path is therefore individually wrapped, and failing to get
 * the overlays we want still leaves the other seat working.
 */

import * as React from 'react';
import { CSS } from './ui/styles.js';
import { IntroOverlay } from './ui/overlay.js';
import { DeepSeaPanel, DeepSeaGlyph } from './ui/panel.js';
import { startBootSplash, stopBootSplash } from './ui/boot.js';
import { NS } from './ui/locale.js';

const PANEL_ID = 'deepsea-intro';
const OVERLAY_ID = 'deepsea-intro:stage';

function insertStyles(ctx) {
  let service;
  try {
    service = ctx && typeof ctx.get === 'function' ? ctx.get('styles') : undefined;
  } catch {
    service = undefined;
  }
  if (service && typeof service.insert === 'function') {
    try {
      const disposable = service.insert(CSS);
      return () => {
        try {
          if (typeof disposable === 'function') disposable();
        } catch {
          /* already gone */
        }
      };
    } catch {
      /* fall through to the bare style element */
    }
  }
  if (typeof document === 'undefined' || !document || typeof document.createElement !== 'function') {
    return () => {};
  }
  const element = document.createElement('style');
  element.setAttribute('data-dsh-plugin', NS);
  element.textContent = CSS;
  document.head.appendChild(element);
  return () => {
    try {
      element.remove();
    } catch {
      /* already gone */
    }
  };
}

/**
 * The two seats are a transaction. Order matters: the overlay is registered
 * first because a mid-animation page already failed; the gallery is the one
 * allowed to be missing.
 */
function registerSeats(ctx) {
  const disposers = [];
  const push = (disposable) => {
    if (typeof disposable === 'function') disposers.push(disposable);
  };
  try {
    push(
      ctx.slots.inject('shell.overlay', () =>
        ctx.slots.register(
          {
            name: 'shell.overlay',
            id: OVERLAY_ID,
            order: 50,
          },
          IntroOverlay,
        ),
      ),
    );
  } catch (error) {
    if (typeof console !== 'undefined') console.error('[deepsea-intro] overlay registration failed', error);
  }
  try {
    push(
      ctx.slots.inject('sidebar.panellist', () =>
        ctx.slots.register(
          {
            name: 'sidebar.panellist',
            id: PANEL_ID,
            order: 45,
            label: () => 'Deep-sea intro',
          },
          DeepSeaGlyph,
        ),
      ),
    );
    push(
      ctx.slots.inject('main', () =>
        ctx.slots.register({ name: 'main', key: PANEL_ID }, DeepSeaPanel),
      ),
    );
  } catch (error) {
    if (typeof console !== 'undefined') console.error('[deepsea-intro] panel registration failed', error);
    // Undo the pane row: a row without a `main` entry opens nothing.
    for (const dispose of disposers.splice(1).reverse()) {
      try {
        dispose();
      } catch {
        /* ignore */
      }
    }
  }
  return () => {
    for (const dispose of disposers.reverse()) {
      try {
        dispose();
      } catch {
        /* ignore */
      }
    }
    disposers.length = 0;
  };
}

export const inject = ['slots'];

export function apply(ctx) {
  if (!ctx || !ctx.slots || typeof ctx.slots.inject !== 'function') return () => {};

  const releaseStyles = insertStyles(ctx);
  // Before the seats: this is the boot loading card, which exists only during
  // apply. A failure here must not prevent the panel from registering.
  let releaseBoot = () => {};
  try {
    releaseBoot = startBootSplash() || (() => {});
  } catch (error) {
    if (typeof console !== 'undefined') console.error('[deepsea-intro] boot splash failed', error);
  }
  let releaseSeats = () => {};
  try {
    releaseSeats = registerSeats(ctx);
  } catch (error) {
    if (typeof console !== 'undefined') console.error('[deepsea-intro] apply failed', error);
  }

  const dispose = () => {
    try {
      releaseBoot();
    } catch {
      /* ignore */
    }
    try {
      stopBootSplash();
    } catch {
      /* ignore */
    }
    try {
      releaseSeats();
    } catch {
      /* ignore */
    }
    try {
      releaseStyles();
    } catch {
      /* ignore */
    }
  };

  // The plugin context owns effect lifetime when it exists; the returned
  // disposer is kept for hosts that instead honour an apply return value.
  if (typeof ctx.effect === 'function') {
    try {
      ctx.effect(() => dispose, 'dsh-deepsea-intro: seats');
      return () => {};
    } catch {
      /* fall back to the return value */
    }
  }
  return dispose;
}