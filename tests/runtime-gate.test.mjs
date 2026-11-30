import test from 'node:test';
import assert from 'node:assert/strict';

import { createIntroRuntime } from '../src/core/runtime.js';
import { MODES, bootHoldTime } from '../src/core/modes.js';

function installClock(start = 0) {
  let clock = start;
  const frames = [];
  const savedRaf = globalThis.requestAnimationFrame;
  const savedCaf = globalThis.cancelAnimationFrame;
  const savedNow = performance.now;

  globalThis.requestAnimationFrame = (callback) => {
    frames.push(callback);
    return frames.length;
  };
  globalThis.cancelAnimationFrame = () => {};
  performance.now = () => clock;

  return {
    set(value) {
      clock = value;
    },
    tick(value) {
      clock = value;
      const callback = frames.shift();
      assert.ok(callback, `expected a queued frame at ${value}ms`);
      callback(value);
    },
    pending() {
      return frames.length;
    },
    restore() {
      globalThis.requestAnimationFrame = savedRaf;
      globalThis.cancelAnimationFrame = savedCaf;
      performance.now = savedNow;
    },
  };
}

function fakeCanvas() {
  return {
    parentElement: { clientWidth: 640, clientHeight: 360 },
    clientWidth: 640,
    clientHeight: 360,
    getBoundingClientRect() {
      return { left: 0, top: 0, width: 640, height: 360 };
    },
  };
}

function fakeRenderer() {
  const renders = [];
  return {
    renders,
    finishes: 0,
    resizes: 0,
    dispose() {},
    resize() {
      this.resizes += 1;
    },
    render(seconds) {
      renders.push(seconds);
    },
    finish() {
      this.finishes += 1;
      return 0.5;
    },
    getPhase() {
      return 'HOLDING THE WHALE';
    },
  };
}

test('skip cancels the boot curtain even when its clock is parked', () => {
  const clock = installClock(0);
  let ended = 0;
  const renderer = fakeRenderer();
  const runtime = createIntroRuntime({
    canvas: fakeCanvas(),
    renderer,
    meta: { duration: 3.0, bootHold: 1.5 },
    gate: true,
    holdAt: 1.5,
    timeOffset: 0.85,
    maxWait: 5,
    onEnd: () => { ended += 1; },
  });

  try {
    runtime.start();
    clock.tick(0);
    clock.tick(3000);
    assert.equal(renderer.renders.at(-1), 1.5, 'the gate is still parked');
    runtime.skip();
    assert.equal(ended, 1, 'skip must not wait for the collapse clock');
    assert.equal(renderer.finishes, 0, 'skip is not the collapse animation');
    assert.equal(runtime.isRunning(), false);
  } finally {
    runtime.destroy();
    clock.restore();
  }
});

test('skip ends a manual replay immediately', () => {
  const clock = installClock(0);
  let ended = 0;
  const renderer = fakeRenderer();
  const runtime = createIntroRuntime({
    canvas: fakeCanvas(),
    renderer,
    meta: { duration: 3.0 },
    onEnd: () => { ended += 1; },
  });

  try {
    runtime.start();
    clock.tick(0);
    clock.tick(600);
    runtime.skip();
    assert.equal(ended, 1);
    assert.equal(renderer.finishes, 0);
  } finally {
    runtime.destroy();
    clock.restore();
  }
});

test('boot gate plays the whole opening before a slow workspace reveals', () => {
  const clock = installClock(0);
  let ended = 0;
  const renderer = fakeRenderer();
  const runtime = createIntroRuntime({
    canvas: fakeCanvas(),
    renderer,
    meta: { duration: 3.0 },
    gate: true,
    holdAt: 1.5,
    minVisible: 0.5,
    maxWait: 5,
    onEnd: () => {
      ended += 1;
    },
  });

  try {
    runtime.start();
    clock.tick(0);
    clock.tick(700);
    clock.tick(1200);
    assert.equal(renderer.renders.at(-1), 1.2);
    assert.equal(renderer.finishes, 0);

    // Loading is slow: the show still plays to 1.5 and then rests on the final
    // frame. It must NOT exit early, and it must not be truncated either.
    clock.tick(1600);
    assert.equal(renderer.renders.at(-1), 1.5);
    assert.equal(renderer.finishes, 0, 'no exit while the host is loading');
    clock.tick(2600);
    assert.equal(renderer.renders.at(-1), 1.5, 'rests on the final frame');
    assert.equal(ended, 0);

    clock.set(2600);
    runtime.finishLoading();
    clock.tick(2800); // reveal may start now: the show is complete
    assert.equal(renderer.finishes, 1, 'loading done starts the exit');
    assert.equal(renderer.renders.at(-1), 1.5);

    // The collapse clock keeps advancing past the held frame.
    clock.tick(3200); // 1.5 + 0.4, still exiting
    assert.equal(ended, 0);
    clock.tick(3300); // 1.5 + 0.5 = exit complete
    assert.equal(ended, 1);
    assert.equal(runtime.isRunning(), false);
  } finally {
    runtime.destroy();
    clock.restore();
  }
});

test('a ready workspace can never cut the opening short', () => {
  const clock = installClock(0);
  let ended = 0;
  const renderer = fakeRenderer();
  const runtime = createIntroRuntime({
    canvas: fakeCanvas(),
    renderer,
    meta: { duration: 3.0 },
    gate: true,
    holdAt: 1.5,
    minVisible: 0.5,
    maxWait: 5,
    onEnd: () => {
      ended += 1;
    },
  });

  try {
    runtime.start();
    clock.tick(0);
    clock.tick(600);
    clock.set(600);
    runtime.finishLoading();

    // Ready at 0.6s, but the remaining 0.9s of the show still plays.
    clock.tick(800);
    assert.ok(Math.abs(renderer.renders.at(-1) - 0.8) < 1e-9);
    assert.equal(renderer.finishes, 0);
    clock.tick(1400);
    assert.ok(Math.abs(renderer.renders.at(-1) - 1.4) < 1e-9);
    assert.equal(renderer.finishes, 0, 'no early reveal');
    clock.tick(1600);
    assert.equal(renderer.finishes, 1, 'exit starts only after full play');
    clock.tick(2000);
    assert.equal(renderer.renders.at(-1), 1.9);
    assert.equal(ended, 0);
    clock.tick(2100);
    assert.equal(ended, 1);
  } finally {
    runtime.destroy();
    clock.restore();
  }
});

test('finishLoading before start is remembered (no lost readiness)', () => {
  const clock = installClock(0);
  let ended = 0;
  const renderer = fakeRenderer();
  const runtime = createIntroRuntime({
    canvas: fakeCanvas(),
    renderer,
    meta: { duration: 3.0, bootHold: 1.5 },
    gate: true,
    holdAt: 1.5,
    minVisible: 0.5,
    maxWait: 5,
    onEnd: () => {
      ended += 1;
    },
  });

  try {
    runtime.finishLoading();
    runtime.start();
    clock.tick(0);
    clock.tick(500);
    assert.equal(renderer.finishes, 0, 'exit waits for the assembled frame');
    clock.tick(1600);
    assert.equal(renderer.finishes, 1);
    clock.tick(2200);
    assert.equal(ended, 1);
  } finally {
    runtime.destroy();
    clock.restore();
  }
});

test('reduced motion keeps the boot poster until loading ends', () => {
  const clock = installClock(0);
  let ended = 0;
  const renderer = fakeRenderer();
  const runtime = createIntroRuntime({
    canvas: fakeCanvas(),
    renderer,
    meta: { duration: 3.0, bootHold: 1.5 },
    gate: true,
    reducedMotion: true,
    holdAt: 1.5,
    maxWait: 5,
    onEnd: () => {
      ended += 1;
    },
  });

  try {
    runtime.start();
    assert.ok(renderer.renders.length > 60, 'poster is stepped, not single-shot');
    assert.equal(ended, 0);
    runtime.finishLoading();
    assert.equal(ended, 1);
  } finally {
    runtime.destroy();
    clock.restore();
  }
});

test('a boot time offset still plays through the final frame and exits', () => {
  const clock = installClock(0);
  let ended = 0;
  const renderer = fakeRenderer();
  const runtime = createIntroRuntime({
    canvas: fakeCanvas(),
    renderer,
    meta: { duration: 3.0 },
    gate: true,
    timeOffset: 0.6,
    holdAt: 1.5,
    minVisible: 0.4,
    maxWait: 5,
    onEnd: () => {
      ended += 1;
    },
  });

  try {
    runtime.start();
    clock.tick(0);
    assert.ok(Math.abs(renderer.renders.at(-1) - 0.6) < 1e-9);
    clock.tick(400);
    assert.ok(Math.abs(renderer.renders.at(-1) - 1.0) < 1e-9);
    clock.tick(1200); // 0.6 + 1.2 = 1.8, clamped to the final frame
    assert.equal(renderer.renders.at(-1), 1.5);
    assert.equal(renderer.finishes, 0, 'not ready yet');

    clock.set(1200);
    runtime.finishLoading();
    clock.tick(1500);
    assert.equal(renderer.finishes, 1, 'full show done, reveal begins');
    assert.equal(renderer.renders.at(-1), 1.5);
    clock.tick(1900); // 1.5 + 0.4
    assert.equal(ended, 0);
    clock.tick(2000); // 1.5 + 0.5
    assert.equal(ended, 1);
  } finally {
    runtime.destroy();
    clock.restore();
  }
});

test('boot play points cover the whole show (sonar stops before its own collapse)', () => {
  for (const mode of MODES) {
    const at = bootHoldTime(mode);
    assert.ok(at > 0.4, `${mode.id} boot play time must be visible`);
    assert.ok(at <= mode.duration, `${mode.id} boot play time cannot exceed the mode`);
  }
  assert.equal(bootHoldTime(MODES.find((mode) => mode.id === 'nebula')), 3.2);
  assert.equal(bootHoldTime(MODES.find((mode) => mode.id === 'synapse')), 3.4);
  assert.equal(bootHoldTime(MODES.find((mode) => mode.id === 'lite')), 3.0);
  assert.equal(bootHoldTime(MODES.find((mode) => mode.id === 'sonar')), 2.6);
  // Hold entries reveal at holdUntil; plain entries play to their duration.
  assert.equal(bootHoldTime({ duration: 2 }), 2);
  assert.equal(bootHoldTime({ duration: 2, hold: true, holdUntil: 1.2 }), 1.2);
});