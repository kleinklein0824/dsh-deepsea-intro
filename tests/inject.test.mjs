import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

import { buildInject } from '../scripts/build.mjs';

test('early boot bundle is a standalone classic script with all twelve modes', async () => {
  const { code, bytes } = await buildInject();
  assert.ok(bytes > 100000, 'the real renderers and Three.js must be bundled');
  assert.match(code, /__DSI_EARLY__/);
  for (const id of ['nebula-plus', 'sonar-plus', 'synapse-plus', 'lite-plus', 'event-horizon', 'ink-wash', 'aurora-loom', 'ember-forge']) {
    assert.ok(code.includes(id), `boot bundle includes ${id}`);
  }
  assert.match(code, /dsi-early/);
  assert.doesNotMatch(code, /__ModuleLoader__/);
  assert.doesNotMatch(code, /<\/script/i);
  assert.doesNotMatch(code, /(^|[^\w$])import\s*\(/);
  // A syntax check of the exact payload that tapIndex puts into the page.
  assert.doesNotThrow(() => new Function(code));
});

test('early boot has no automatic bar or fake progress surface', async () => {
  const { code } = await buildInject();
  assert.doesNotMatch(code, /dsi-boot-line|dsi-boot-scan/);
  assert.ok(!code.includes('dsi-first-paint'), 'there is no static cover');
  assert.ok(!code.includes('first-paint-style'), 'there is no placeholder style');
  assert.match(code, /#root \[class\*="_boot_"\]/);
});

test('boot paths paint before mounting and never skip the opening', async () => {
  const [early, fallback] = await Promise.all([
    readFile(new URL('../src/inject/early-boot.js', import.meta.url), 'utf8'),
    readFile(new URL('../src/ui/boot.js', import.meta.url), 'utf8'),
  ]);

  for (const [name, source, mount] of [
    ['early', early, 'document.body.appendChild(layer);'],
    ['fallback', fallback, 'document.body.appendChild(nodes.layer);'],
  ]) {
    const paint = source.indexOf('renderer.render(0, null);');
    const attach = source.indexOf(mount);
    assert.ok(paint >= 0, `${name} must explicitly paint frame zero`);
    assert.ok(attach > paint, `${name} must not mount an empty mask before painting`);
    assert.doesNotMatch(source, /timeOffset\s*:/, `${name} must start at frame zero`);
  }
});

test('fallback boot curtain maps every catalogue mode to its own renderer', async () => {
  const source = await readFile(new URL('../src/ui/boot.js', import.meta.url), 'utf8');
  const { MODES } = await import('../src/core/modes.js');
  for (const mode of MODES) {
    const key = mode.id.includes('-') ? `'${mode.id}':` : `${mode.id}:`;
    assert.ok(source.includes(key), `fallback boot maps ${mode.id}`);
  }
});

test('every renderer creation path resolves the selected mode palette', async () => {
  const paths = ['../src/inject/early-boot.js', '../src/ui/boot.js', '../src/ui/overlay.js', '../src/ui/panel.js'];
  for (const path of paths) {
    const source = await readFile(new URL(path, import.meta.url), 'utf8');
    assert.match(source, /resolvePalette\(/, `${path} must resolve a palette`);
    assert.match(source, /palette[,:\s]/, `${path} must pass palette to its renderer`);
  }
  const { code } = await buildInject();
  assert.match(code, /backgroundDeep/);
  assert.match(code, /dsh-deepsea-intro:settings:v1/);
});

test('manual preview stage has no fake progress bar', async () => {
  const [overlay, styles] = await Promise.all([
    readFile(new URL('../src/ui/overlay.js', import.meta.url), 'utf8'),
    readFile(new URL('../src/ui/styles.js', import.meta.url), 'utf8'),
  ]);
  assert.ok(!overlay.includes('dsi-progress'), 'overlay must not render a progress bar');
  assert.ok(!styles.includes('dsi-progress'), 'styles must not define a progress bar');
});
