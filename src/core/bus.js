/**
 * One tiny event bus so the sidebar panel can ask the frame-wide overlay to
 * play a mode. The overlay lives in `shell.overlay` (a different slot subtree),
 * so a shared module instance is the simplest correct seam — no DOM events, no
 * globals, and unsubscribing is explicit.
 */

const listeners = new Set();

export function onIntroRequest(handler) {
  if (typeof handler !== 'function') return () => {};
  listeners.add(handler);
  return () => listeners.delete(handler);
}

export function requestIntro(modeId) {
  for (const handler of [...listeners]) {
    try {
      handler(modeId);
    } catch (error) {
      if (typeof console !== 'undefined') console.error('[deepsea-intro] listener failed', error);
    }
  }
}