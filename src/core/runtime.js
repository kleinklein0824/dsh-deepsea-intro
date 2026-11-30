/**
 * The shared intro clock.
 *
 * Every mode renderer is a pure function of (seconds, pointer); this file owns
 * the one requestAnimationFrame loop, the pointer, the hold/exit timeline and
 * teardown. Keeping the timeline here is what makes the four modes feel like one
 * product instead of four demos: "skip" means the same thing everywhere, and no
 * renderer can leak a listener or a timer.
 *
 * Timeline (seconds are passed to the renderer unchanged):
 *   0 .. duration          the mode's own phases
 *   duration + exit        the renderer's collapse (finish() tells us how long)
 *
 * `hold` modes (sonar) park at `holdUntil` until the host reports loading done,
 * then exit — the reveal is never cut off by a fast page load, and a slow one
 * cannot stall the opening forever because `duration` caps the wait.
 *
 * Boot gate (full-play contract): the opening owns its timeline. The clock
 * always runs the complete sequence up to `holdAt` (the whole mode for nebula /
 * synapse / lite, the lit reveal for sonar). Workspace readiness only decides
 * when the reveal may begin — it can never cut the animation short, and a slow
 * workspace cannot push it past the final frame either.
 */

import { clamp } from './particles.js';
import { advanceRendererTo, stillTime } from './modes.js';

const FALLBACK_EXIT = 0.55;
const MAX_HOLD_SLACK = 0.6;
const DEFAULT_MIN_VISIBLE = 0.9;
const DEFAULT_MAX_WAIT = 12;

export function createIntroRuntime(options = {}) {
  const { canvas, meta } = options;
  let renderer = options.renderer;
  const reducedMotion = Boolean(options.reducedMotion);
  const onEnd = typeof options.onEnd === 'function' ? options.onEnd : () => {};
  const onPhase = typeof options.onPhase === 'function' ? options.onPhase : () => {};
  // Boot gate: the splash covers the host's loading panel and plays the full
  // opening; `finishLoading()` only permits the reveal once the show is done.
  // Without the gate the old hold/duration timeline stays in charge.
  const gate = Boolean(options.gate);

  const duration = Number(meta && meta.duration) > 0 ? Number(meta.duration) : 3;
  const holdUntil = clamp(
    Number(meta && meta.holdUntil) > 0 ? Number(meta.holdUntil) : duration * 0.8,
    0.2,
    duration,
  );
  const holdMode = Boolean(meta && meta.hold);
  const gateHoldAt = gate
    ? clamp(
        Number(options.holdAt) > 0
          ? Number(options.holdAt)
          : Math.max(holdUntil, duration * 0.7),
        0.2,
        duration,
      )
    : holdUntil;
  const minVisible =
    Number(options.minVisible) > 0 ? Number(options.minVisible) : DEFAULT_MIN_VISIBLE;
  const maxWait = Number(options.maxWait) > 0 ? Number(options.maxWait) : DEFAULT_MAX_WAIT;
  // The boot curtain mounts as late in the host's boot as a plugin can (the
  // bundle is itself part of the boot payload), so a cold intro would spend its
  // short visible window on the empty scatter preamble. Starting the gate clock
  // a little into the assembly means the first frames already show the whale
  // gathering, without skipping the flourish entirely.
  const gateOffset = gate
    ? clamp(Number(options.timeOffset) || 0, 0, gateHoldAt - 0.2)
    : 0;

  let rafId = 0;
  let started = false;
  let readyBeforeStart = false;
  let readyWall = null;
  let startedAt = 0;
  let lastFrame = 0;
  let seconds = 0;
  let running = false;
  let destroyed = false;
  let exitStart = null;
  let exitWall = 0;
  let lastWall = 0;
  let exitDuration = 0;
  let loadingDoneAt = null;
  let ended = false;
  let phase = '';
  let resizeObserver = null;
  let timeouts = [];
  let pointer = { x: 0, y: 0, active: false };

  const now = () =>
    typeof performance !== 'undefined' && typeof performance.now === 'function'
      ? performance.now()
      : Date.now();

  function measure() {
    const parent = canvas.parentElement || canvas;
    const cssWidth = Math.max(1, Math.round(parent.clientWidth || canvas.clientWidth || 640));
    const cssHeight = Math.max(1, Math.round(parent.clientHeight || canvas.clientHeight || 360));
    const dpr = clamp(
      (typeof window !== 'undefined' && window.devicePixelRatio) || 1,
      1,
      2.5,
    );
    return { cssWidth, cssHeight, dpr };
  }

  function applySize() {
    try {
      const { cssWidth, cssHeight, dpr } = measure();
      renderer.resize(cssWidth, cssHeight, dpr);
    } catch (error) {
      if (typeof console !== 'undefined') console.error('[deepsea-intro] resize failed', error);
    }
  }

  function notifyPhase(next) {
    if (!next || next === phase) return;
    phase = next;
    try {
      onPhase(phase);
    } catch (error) {
      void error;
    }
  }

  function beginExit(target, instant = false) {
    if (exitStart != null || destroyed) return;
    exitStart = seconds;
    exitWall = lastWall;
    if (instant) {
      // A skip is a cancellation, not a phase of the show: do not run the
      // renderer's collapse animation after the user has asked for the app.
      // This also fixes gated skip, where the parked clock never advanced far
      // enough to finish the exit and the boot curtain stayed on screen.
      exitDuration = 0;
      end();
      return;
    }
    try {
      exitDuration = Number(renderer.finish(target)) || FALLBACK_EXIT;
    } catch (error) {
      exitDuration = FALLBACK_EXIT;
      if (typeof console !== 'undefined') console.error('[deepsea-intro] finish failed', error);
    }
    if (!(exitDuration > 0.05)) exitDuration = FALLBACK_EXIT;
  }

  function exitReady() {
    if (!holdMode) return duration;
    if (loadingDoneAt == null) return duration;
    // Finish at holdUntil if loading was already done, else right away.
    return clamp(
      Math.max(holdUntil, Math.min(loadingDoneAt, duration)),
      holdUntil,
      duration + MAX_HOLD_SLACK,
    );
  }

  function end() {
    if (ended) return;
    ended = true;
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
    try {
      onEnd();
    } catch (error) {
      if (typeof console !== 'undefined') console.error('[deepsea-intro] onEnd failed', error);
    }
  }

  function frame(timestamp) {
    if (destroyed) return;
    const wall = Math.max(0, (timestamp - startedAt) / 1000);
    lastWall = wall;

    if (gate) {
      // Full play: readiness never rewinds, skips or truncates the timeline.
      // If the workspace is slow we rest on the final frame; once the exit has
      // begun the clock keeps running past it so the collapse can finish.
      seconds =
        exitStart == null
          ? Math.min(gateOffset + wall, gateHoldAt)
          : exitStart + Math.max(0, wall - exitWall);
    } else {
      seconds = wall;
    }
    lastFrame = seconds;

    if (exitStart == null) {
      if (gate) {
        const ready = readyWall != null;
        const played = wall >= gateHoldAt;
        if (wall >= maxWait || (ready && played && wall >= minVisible)) {
          beginExit(null);
        }
      } else if (seconds >= exitReady()) {
        beginExit(null);
      }
    }

    try {
      renderer.render(seconds, pointer);
      notifyPhase(renderer.getPhase(seconds));
    } catch (error) {
      if (typeof console !== 'undefined') console.error('[deepsea-intro] render failed', error);
      end();
      return;
    }

    if (exitStart != null && seconds >= exitStart + exitDuration) {
      end();
      return;
    }
    rafId = requestAnimationFrame(frame);
  }

  function onPointerMove(event) {
    if (destroyed || !event) return;
    const rect = canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : null;
    if (!rect) return;
    pointer = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    };
  }

  function onPointerLeave() {
    pointer = { x: pointer.x, y: pointer.y, active: false };
  }

  function onKeyDown(event) {
    if (destroyed || !event) return;
    if (event.key === 'Escape' || event.key === 'Esc') {
      event.preventDefault();
      skip();
    }
  }

  function bind() {
    if (typeof window === 'undefined') return;
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerMove, { passive: true });
    window.addEventListener('blur', onPointerLeave);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', applySize);
    if (typeof ResizeObserver === 'function' && canvas.parentElement) {
      resizeObserver = new ResizeObserver(applySize);
      resizeObserver.observe(canvas.parentElement);
    }
  }

  function unbind() {
    if (typeof window === 'undefined') return;
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerdown', onPointerMove);
    window.removeEventListener('blur', onPointerLeave);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('resize', applySize);
    if (resizeObserver) {
      try {
        resizeObserver.disconnect();
      } catch (error) {
        void error;
      }
      resizeObserver = null;
    }
  }

  function start() {
    if (running || destroyed) return;
    running = true;
    started = true;
    startedAt = now();
    lastFrame = 0;
    if (readyBeforeStart) readyWall = 0;

    if (reducedMotion) {
      // Static fallback: one assembled frame, then hand the shell back.
      // No RAF, no pointer, no exit animation — reduced motion means still.
      // Springs only settle when stepped, so advance the whole timeline first.
      const stillAt = stillTime(meta);
      try {
        applySize();
        advanceRendererTo(renderer, stillAt);
        notifyPhase(renderer.getPhase(stillAt));
      } catch (error) {
        if (typeof console !== 'undefined') console.error('[deepsea-intro] static render failed', error);
      }
      if (gate) {
        // The boot splash keeps the poster until loading ends (or the wait cap),
        // instead of the short non-gate pause.
        if (readyBeforeStart) end();
        else timeouts.push(setTimeout(() => { if (!destroyed) end(); }, maxWait * 1000));
        return;
      }
      timeouts.push(
        setTimeout(() => {
          if (!destroyed) end();
        }, 900),
      );
      return;
    }
    bind();
    applySize();
    rafId = requestAnimationFrame(frame);
  }

  function finishLoading() {
    if (loadingDoneAt == null) loadingDoneAt = Math.max(seconds, 0);
    if (!gate) return;
    if (!started) {
      readyBeforeStart = true;
      return;
    }
    if (reducedMotion) {
      end();
      return;
    }
    if (readyWall == null) readyWall = Math.max(0, (now() - startedAt) / 1000);
  }

  function skip() {
    if (destroyed || ended) return;
    if (reducedMotion) {
      end();
      return;
    }
    beginExit(null, true);
  }

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
    for (const id of timeouts) clearTimeout(id);
    timeouts = [];
    unbind();
    try {
      if (renderer && typeof renderer.dispose === 'function') renderer.dispose();
    } catch (error) {
      void error;
    }
  }

  return {
    start,
    skip,
    finishLoading,
    destroy,
    getSeconds: () => lastFrame,
    getPointer: () => pointer,
    isRunning: () => running,
    swapRenderer(next) {
      if (destroyed || !next) return;
      try { renderer.destroy?.(); } catch { /* old renderer cleanup best-effort */ }
      renderer = next;
      applySize();
    },
  };
}
