import test from 'node:test';
import assert from 'node:assert/strict';

import { clamp, easeInOutCubic, easeOutCubic, random, smoothstep, springStep } from '../src/core/particles.js';
import { SpatialGrid } from '../src/core/grid.js';
import { DEFAULT_SETTINGS, normalizeSettings, resolveBootReducedMotion } from '../src/core/settings.js';
import { MODES, DEFAULT_MODE, findMode, assetUrl, ASSET_BASE, stillTime, advanceRendererTo } from '../src/core/modes.js';
import { WHALE_PATH, WHALE_VIEWBOX, whaleSvg, fallbackWhalePoints, sampleWhalePoints, createGlowSprite, hexToRgba } from '../src/core/whale.js';
import { sonarRevealAt, sonarRingRadius } from '../src/modes/sonar.js';
import { CSS } from '../src/ui/styles.js';
import {
  PALETTE_PRESETS,
  PALETTE_SLOTS,
  applyPalettePreset,
  hexToRgb,
  mixColor,
  normalizeHex,
  normalizePaletteEntry,
  originalPalette,
  resolvePalette,
} from '../src/core/palette.js';

test('random is deterministic per seed and stays in [0,1)', () => {
  const a = random(7);
  const b = random(7);
  for (let i = 0; i < 100; i += 1) {
    const value = a();
    assert.equal(value, b());
    assert.ok(value >= 0 && value < 1);
  }
});

test('math helpers clamp and stay monotonic', () => {
  assert.equal(clamp(5, 0, 1), 1);
  assert.equal(clamp(-5, 0, 1), 0);
  assert.equal(smoothstep(0, 1, 0), 0);
  assert.equal(smoothstep(0, 1, 1), 1);
  const midway = smoothstep(0, 1, 0.5);
  assert.ok(midway > 0 && midway < 1);
  assert.equal(easeInOutCubic(0), 0);
  assert.equal(easeInOutCubic(1), 1);
  assert.equal(easeOutCubic(0), 0);
  assert.equal(easeOutCubic(1), 1);
});

test('springStep drives a particle toward its target', () => {
  const particle = { x: 0, y: 0, tx: 100, ty: 0, vx: 0, vy: 0 };
  for (let i = 0; i < 120; i += 1) springStep(particle, 1 / 60, 80, 12);
  assert.ok(particle.x > 60, `expected travel toward 100, got ${particle.x}`);
  assert.ok(Number.isFinite(particle.vx) && Number.isFinite(particle.vy));
});

test('SpatialGrid returns only neighbours inside the radius', () => {
  const grid = new SpatialGrid(50);
  grid.clear();
  grid.insert({ id: 'a' }, 10, 10);
  grid.insert({ id: 'b' }, 25, 25);
  grid.insert({ id: 'c' }, 200, 200);
  const near = grid.nearby(10, 10, 40).map((item) => item.id);
  assert.ok(near.includes('a'));
  assert.ok(near.includes('b'));
  assert.ok(!near.includes('c'));
});

test('settings normalise unknown modes and clamp density', () => {
  const fallback = normalizeSettings({});
  assert.equal(fallback.mode, DEFAULT_SETTINGS.mode);
  assert.equal(fallback.particleScale, 1);
  assert.equal(normalizeSettings({ mode: 'nope' }).mode, DEFAULT_SETTINGS.mode);
  assert.equal(normalizeSettings({ particleScale: 99 }).particleScale, 2);
  assert.equal(normalizeSettings({ particleScale: 0 }).particleScale, 0.4);
  assert.equal(normalizeSettings({ reducedMotion: 'sometimes' }).reducedMotion, 'auto');
  assert.deepEqual(normalizeSettings(null).palettes, {});
});

test('palettes are per-mode, preset-aware and safe against malformed storage', () => {
  for (const mode of MODES) {
    const original = originalPalette(mode.id);
    assert.equal(original.preset, 'original');
    for (const slot of PALETTE_SLOTS) assert.match(original[slot], /^#[0-9A-F]{6}$/);
    for (const preset of PALETTE_PRESETS) {
      const resolved = applyPalettePreset(mode.id, preset.id);
      assert.equal(resolved.preset, preset.id);
      for (const slot of PALETTE_SLOTS) assert.match(resolved[slot], /^#[0-9A-F]{6}$/);
    }
  }
  const custom = normalizePaletteEntry('nebula', {
    preset: 'custom', background: '#123', primary: '#ff0080', secondary: 'bad', accent: '#ABCDEF',
  });
  assert.equal(custom.background, '#112233');
  assert.equal(custom.primary, '#FF0080');
  assert.equal(custom.secondary, originalPalette('nebula').secondary);
  assert.equal(custom.accent, '#ABCDEF');
  assert.deepEqual(hexToRgb('#FF0080'), [1, 0, 128 / 255]);
  assert.equal(mixColor('#000000', '#FFFFFF', 0.5), '#808080');
  assert.equal(normalizeHex('url(javascript:alert(1))', '#020617'), '#020617');
  const resolved = resolvePalette('ink-wash', custom);
  assert.equal(resolved.rgb.primary.length, 3);
  assert.match(resolved.highlight, /^#[0-9A-F]{6}$/);

  const settings = normalizeSettings({
    mode: 'sonar',
    palettes: {
      sonar: custom,
      nebula: applyPalettePreset('nebula', 'sunset'),
      'not-a-mode': { preset: 'mono' },
      'ink-wash': null,
    },
  });
  assert.deepEqual(settings.palettes.sonar, custom);
  assert.equal(settings.palettes.nebula.preset, 'sunset');
  assert.equal(settings.palettes['not-a-mode'], undefined);
  assert.equal(settings.palettes['ink-wash'], undefined);
  assert.equal(resolvePalette('nebula', settings.palettes.nebula).primary, '#FB7185');
  assert.equal(resolvePalette('synapse', settings.palettes.synapse).preset, 'original');
});

test('cold start auto mode never replaces the full opening with a poster', () => {
  assert.equal(resolveBootReducedMotion('auto'), false);
  assert.equal(resolveBootReducedMotion(undefined), false);
  assert.equal(resolveBootReducedMotion(false), false);
  assert.equal(resolveBootReducedMotion(true), true, 'explicit reduction is still respected');
});

test('mode catalogue is well formed and every preview asset name is safe', () => {
  assert.equal(MODES.length, 12);
  assert.equal(new Set(MODES.map((mode) => mode.id)).size, 12);
  assert.equal(MODES.filter((mode) => mode.signature).length, 4);
  assert.equal(MODES.filter((mode) => mode.origin).length, 4);
  for (const mode of MODES) {
    assert.ok(mode.duration >= 2 && mode.duration <= 5, `${mode.id} duration`);
    assert.ok(mode.preview.endsWith('.gif'));
    assert.ok(mode.still.endsWith('.png'));
    assert.match(mode.preview, /^[a-z0-9][a-z0-9._-]*\.gif$/);
    assert.match(mode.still, /^[a-z0-9][a-z0-9._-]*\.png$/);
  }
  assert.equal(findMode('nope').id, DEFAULT_MODE);
  assert.equal(assetUrl('preview-nebula.gif'), `${ASSET_BASE}/preview-nebula.gif`);
});

test('whale path is the official shape and the SVG carries it verbatim', () => {
  assert.deepEqual(WHALE_VIEWBOX, { width: 24, height: 18 });
  assert.match(WHALE_PATH, /^M/, 'path must start with a move command');
  assert.ok(WHALE_PATH.length > 1200, 'the hero whale path is large; a stub means it was replaced');
  const svg = whaleSvg();
  assert.match(svg, /viewBox="0 0 24 18"/);
  assert.ok(svg.includes(WHALE_PATH));
});

test('fallback whale points stay inside the viewBox', () => {
  const points = fallbackWhalePoints(800, 11);
  assert.equal(points.length, 800);
  for (const point of points) {
    assert.ok(point.x >= 0 && point.x <= 24);
    assert.ok(point.y >= 0 && point.y <= 18);
    assert.ok(Number.isFinite(point.edge));
  }
});

test('whale sampling is weighted toward the silhouette but keeps an interior', () => {
  // Synthetic raster: a solid white rectangle in the middle of a transparent
  // frame. Every sampled point must land on the rectangle, and because the
  // rectangle is solid the sample must include interior mass, not only edges.
  const width = 40;
  const height = 30;
  const data = new Uint8ClampedArray(width * height * 4);
  for (let y = 10; y < 20; y += 1) {
    for (let x = 12; x < 28; x += 1) {
      const index = (y * width + x) * 4;
      data[index] = 255;
      data[index + 1] = 255;
      data[index + 2] = 255;
      data[index + 3] = 255;
    }
  }
  const points = sampleWhalePoints({ data, width, height }, width, height, 500, 3);
  assert.equal(points.length, 500);
  const scaleX = width / WHALE_VIEWBOX.width;
  const scaleY = height / WHALE_VIEWBOX.height;
  let interior = 0;
  for (const point of points) {
    const px = point.x * scaleX;
    const py = point.y * scaleY;
    assert.ok(px >= 11.9 && px <= 28.1, `x ${px} outside body`);
    assert.ok(py >= 9.9 && py <= 20.1, `y ${py} outside body`);
    const nearEdge = px < 13.2 || px > 26.8 || py < 11.2 || py > 18.8;
    if (!nearEdge) interior += 1;
  }
  // Edge weighting is 1.45x, so edges are over-represented relative to area,
  // but a hollow outline would give ~0 interior points. Require real mass.
  assert.ok(interior > points.length * 0.45, `only ${interior} interior points of ${points.length}`);
});

test('glow sprites degrade to a plain stand-in without a DOM', () => {
  const sprite = createGlowSprite('#38BDF8', 32);
  assert.equal(sprite.width, 32);
  assert.equal(sprite.height, 32);
  assert.equal(sprite.color, '#38BDF8');
  assert.equal(hexToRgba('#38BDF8', 0.5), 'rgba(56, 189, 248, 0.5)');
  assert.equal(hexToRgba('#fff', 1), 'rgba(255, 255, 255, 1)');
});

test('sonar reveal follows the wavefront and ring radius is bounded', () => {
  const radii = [100, 400];
  assert.equal(sonarRevealAt(900, radii), 0);
  assert.ok(sonarRevealAt(100, radii) > 0.8);
  assert.ok(sonarRevealAt(400, radii) > 0.5);
  assert.ok(sonarRevealAt(250, radii) < sonarRevealAt(100, radii));

  assert.equal(sonarRingRadius(0.2, 0.42, 500), 0);
  assert.ok(Math.abs(sonarRingRadius(10, 0.42, 500) - 500) < 0.01);
  const growing = sonarRingRadius(0.9, 0.42, 500);
  const later = sonarRingRadius(1.2, 0.42, 500);
  assert.ok(later > growing);
  assert.equal(sonarRingRadius(10, 0.42, 500, true), 500);
});

test('styles avoid remote assets and define the overlay and cards', () => {
  assert.ok(!/https?:\/\//.test(CSS), 'no remote asset may be required for the UI');
  assert.ok(CSS.includes('.dsi-overlay'));
  assert.ok(CSS.includes('.dsi-card'));
  assert.ok(CSS.includes('.dsi-live'));
});

test('still frames freeze the assembled whale, not the exit', () => {
  for (const mode of MODES) {
    const at = stillTime(mode);
    assert.ok(at > 0.6, `${mode.id} still frame must be past the scatter`);
    assert.ok(at <= mode.duration - 0.15, `${mode.id} still frame must precede the exit`);
  }
  const sonar = findMode('sonar');
  assert.equal(stillTime(sonar), Math.min(sonar.holdUntil, sonar.duration * 0.9));
});

test('static playback advances a renderer frame by frame to the still time', () => {
  const calls = [];
  const renderer = { render: (seconds) => calls.push(seconds) };
  const end = advanceRendererTo(renderer, 2.05);
  assert.equal(end, 2.05);
  assert.equal(calls.at(-1), 2.05);
  assert.ok(calls.length > 100 && calls.length < 140, `expected ~123 frames, got ${calls.length}`);
  for (let i = 1; i < calls.length; i += 1) {
    const dt = calls[i] - calls[i - 1];
    assert.ok(dt > 0 && dt <= 0.05, `dt ${dt} must stay inside the renderer clamp`);
  }
});