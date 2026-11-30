/**
 * Preferences live in localStorage (survives reloads) and the "already played
 * this session" flag lives in sessionStorage (a cold start only, by design:
 * the opening must never interrupt a session the user is already inside).
 *
 * Every access is guarded. A plugin that throws because storage is disabled
 * would take the panel down with it, and a private-mode browser is not an error
 * worth surfacing.
 */

import { MODES, DEFAULT_MODE } from './modes.js';
import { normalizePaletteEntry } from './palette.js';

const STORAGE_KEY = 'dsh-deepsea-intro:settings:v1';
const SESSION_KEY = 'dsh-deepsea-intro:played:v1';

export const DEFAULT_SETTINGS = Object.freeze({
  mode: DEFAULT_MODE,
  showOnColdStart: true,
  // 'auto' follows prefers-reduced-motion; true/false force it.
  reducedMotion: 'auto',
  particleScale: 1,
  // Sparse map: a mode appears only after the user changes its palette.
  palettes: {},
});

function storage(kind) {
  try {
    const target = typeof window !== 'undefined' ? window[kind] : undefined;
    if (!target) return null;
    const probe = '__dsh_deepsea_probe__';
    target.setItem(probe, '1');
    target.removeItem(probe);
    return target;
  } catch {
    return null;
  }
}

export function loadSettings() {
  const fallback = { ...DEFAULT_SETTINGS };
  const store = storage('localStorage');
  if (!store) return fallback;
  try {
    const raw = store.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return fallback;
    return normalizeSettings(parsed);
  } catch {
    return fallback;
  }
}

export function normalizeSettings(input = {}) {
  const source = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
  const validModes = new Set(MODES.map((item) => item.id));
  const mode = validModes.has(source.mode) ? source.mode : DEFAULT_MODE;
  const scale = Number(source.particleScale);
  const palettes = {};
  const storedPalettes = source.palettes;
  if (storedPalettes && typeof storedPalettes === 'object' && !Array.isArray(storedPalettes)) {
    for (const modeId of validModes) {
      if (!Object.prototype.hasOwnProperty.call(storedPalettes, modeId)) continue;
      const entry = storedPalettes[modeId];
      if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
      palettes[modeId] = normalizePaletteEntry(modeId, entry);
    }
  }
  return {
    mode,
    showOnColdStart: source.showOnColdStart !== false,
    reducedMotion:
      source.reducedMotion === true || source.reducedMotion === false ? source.reducedMotion : 'auto',
    particleScale: Number.isFinite(scale) ? Math.min(2, Math.max(0.4, scale)) : 1,
    palettes,
  };
}

export function saveSettings(settings) {
  const next = normalizeSettings(settings);
  const store = storage('localStorage');
  if (store) {
    try {
      store.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (error) {
      void error;
    }
  }
  return next;
}

export function prefersReducedMotion() {
  try {
    return (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  } catch {
    return false;
  }
}

export function resolveReducedMotion(setting) {
  if (setting === true) return true;
  if (setting === false) return false;
  return prefersReducedMotion();
}

/**
 * The cold-start opening is an explicit, once-per-launch piece of content.
 * Keep its full timeline in "auto" mode; only an explicit opt-in replaces it
 * with a static poster. Clicking Play and the panel's live preview are also
 * explicit requests to watch the particle work, so they use the same rule.
 * OS reduced-motion still disables decorative UI transitions through CSS.
 */
export function resolveBootReducedMotion(setting) {
  return setting === true;
}

/** True once per browser tab. The overlay sets it when it actually plays. */
export function hasPlayedThisSession() {
  const store = storage('sessionStorage');
  if (!store) return false;
  try {
    return store.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function markPlayedThisSession() {
  const store = storage('sessionStorage');
  if (!store) return;
  try {
    store.setItem(SESSION_KEY, '1');
  } catch (error) {
    void error;
  }
}