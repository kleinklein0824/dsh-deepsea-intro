/**
 * Build the client half.
 *
 * The Harness loads client plugins as CommonJS factories through
 * `window.__ModuleLoader__.load({ id, factory(require) })`: `react` is provided
 * by the host bundle, everything else must already be inside the file. esbuild
 * therefore emits a CJS bundle with `react` external, and this module wraps the
 * result in the loader envelope. Bundling (rather than shipping node_modules)
 * is what keeps the installed plugin a handful of files.
 *
 * `assets/whale.svg` is generated from the same constant the renderers sample,
 * so the SVG the panel ships and the points the animation assembles can never
 * drift apart.
 *
 * The functions are exported for the tests: the bundle contract (loader
 * envelope, `apply`, slot names) is worth asserting, and testing it against the
 * real build is better than testing a copy.
 */

import { build } from 'esbuild';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { WHALE_PATH, WHALE_VIEWBOX } from '../src/core/whale.js';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const OUT_DIR = join(ROOT, 'lib');
const ASSET_DIR = join(ROOT, 'assets');
const PLUGIN_ID = 'dsh-deepsea-intro';

export function loaderEnvelope(code) {
  // `module`/`exports` are declared here because the factory body is CJS output
  // from esbuild; the loader contract is "return the module exports object".
  return `/* dsh-deepsea-intro — built client bundle. Do not edit by hand; run "pnpm build". */
window.__ModuleLoader__.load({
  id: ${JSON.stringify(PLUGIN_ID)},
  factory(require) {
    "use strict";
    var module = { exports: {} };
    var exports = module.exports;
${code}
    return module.exports;
  },
});
`;
}

export function whaleSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WHALE_VIEWBOX.width} ${WHALE_VIEWBOX.height}" role="img" aria-label="DeepSeek whale">
  <path fill="#FFFFFF" d="${WHALE_PATH}"/>
</svg>
`;
}

/** Build in memory. No disk writes; callers decide what to persist. */
export async function buildClient() {
  const pkg = JSON.parse(await readFile(join(ROOT, 'package.json'), 'utf8'));
  const result = await build({
    entryPoints: [join(ROOT, 'src', 'client.js')],
    outfile: join(OUT_DIR, 'client.js'),
    bundle: true,
    format: 'cjs',
    platform: 'browser',
    target: ['es2020'],
    external: ['react'],
    minify: true,
    legalComments: 'eof',
    write: false,
    define: {
      'process.env.NODE_ENV': '"production"',
      __DSI_VERSION__: JSON.stringify(pkg.version),
    },
  });

  if (result.errors.length > 0) {
    throw new Error(result.errors.map((error) => error.text).join('\n'));
  }
  // esbuild returns one output per entry point; keep the check explicit so a
  // future multi-entry build cannot silently write the wrong file.
  const output = result.outputFiles.find((file) => file.path.endsWith('.js'));
  if (!output) throw new Error('esbuild produced no JavaScript output');

  return {
    bundled: output.text,
    wrapped: loaderEnvelope(output.text),
    version: pkg.version,
  };
}

export async function buildInject() {
  const pkg = JSON.parse(await readFile(join(ROOT, 'package.json'), 'utf8'));
  const result = await build({
    entryPoints: [join(ROOT, 'src', 'inject', 'early-boot.js')],
    outfile: join(ASSET_DIR, 'boot-inject.js'),
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: ['es2020'],
    minify: true,
    legalComments: 'none',
    define: {
      'process.env.NODE_ENV': '"production"',
      __DSI_VERSION__: JSON.stringify(pkg.version),
    },
    write: false,
  });
  const output = result.outputFiles.find((file) => file.path.endsWith('.js'));
  if (!output) throw new Error('esbuild produced no early boot output');
  return { code: output.text, bytes: Buffer.byteLength(output.text) };
}

async function main() {
  const built = await buildClient();
  const early = await buildInject();
  await mkdir(OUT_DIR, { recursive: true });
  await mkdir(ASSET_DIR, { recursive: true });
  await writeFile(join(OUT_DIR, 'client.js'), built.wrapped, 'utf8');
  await writeFile(join(ASSET_DIR, 'whale.svg'), whaleSvg(), 'utf8');
  await writeFile(join(ASSET_DIR, 'boot-inject.js'), early.code, 'utf8');

  const kb = (Buffer.byteLength(built.wrapped, 'utf8') / 1024).toFixed(1);
  console.log(`built lib/client.js  ${kb} kB (v${built.version})`);
  console.log(`built assets/boot-inject.js  ${(early.bytes / 1024).toFixed(1)} kB (early cover)`);
  console.log('wrote assets/whale.svg');
}

const invokedDirectly = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (invokedDirectly) {
  main().catch((error) => {
    console.error('[build] failed:', error);
    process.exitCode = 1;
  });
}