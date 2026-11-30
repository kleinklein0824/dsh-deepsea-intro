/**
 * Record the openings into real animated GIFs.
 *
 * Why not author a promotional loop: the gallery is the plugin's proof that the
 * modes exist and feel different. Any hand-made preview would be a second,
 * unmaintained animation that can flatter the product. Instead this script
 * bundles the actual renderers, drives them in Chromium on a fixed 60 Hz
 * synthetic clock, and encodes the captured pixels.
 *
 * The browser step is deliberate. Three of the renderers are Canvas2D and one
 * is WebGL; reproducing either outside a browser (node-canvas, headless GL)
 * would validate a different drawing stack than the one users get.
 *
 * Frame rate: the clock runs at 60 Hz because the spring physics integrates per
 * frame; the GIF samples every fifth frame, so the recording stays close to the
 * motion while keeping file size reasonable.
 */

import { build } from 'esbuild';
import { createServer } from 'node:http';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { GIFEncoder, applyPalette, quantize } = require('gifenc');
const { chromium } = require('playwright');

import { MODES } from '../src/core/modes.js';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const ASSET_DIR = join(ROOT, 'assets');

const GIF_WIDTH = 320;
const GIF_HEIGHT = 180;
const STILL_WIDTH = 640;
const STILL_HEIGHT = 360;
const STEP = 1 / 60;
const CAPTURE_EVERY = 5;
const GIF_DELAY_MS = Math.round(1000 / 12);
const STILL_AT = {
  nebula: 2.3,
  'nebula-plus': 2.7,
  sonar: 2.35,
  'sonar-plus': 2.9,
  synapse: 2.45,
  'synapse-plus': 2.45,
  lite: 2.1,
  'lite-plus': 2.75,
  'event-horizon': 2.9,
  'ink-wash': 2.9,
  'aurora-loom': 2.8,
  'ember-forge': 2.2,
};

const MIME = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8' };

function log(message) {
  console.log(`[preview] ${message}`);
}

async function bundleHarness() {
  const result = await build({
    entryPoints: [join(ROOT, 'scripts', 'capture-entry.js')],
    outfile: join(ROOT, 'scripts', '.capture-bundle.js'),
    bundle: true,
    format: 'iife',
    globalName: '__DSI',
    platform: 'browser',
    target: ['es2020'],
    write: false,
    minify: false,
  });
  const output = result.outputFiles.find((file) => file.path.endsWith('.js'));
  if (!output) throw new Error('capture harness build produced no output');
  return output.text;
}

function startServer(script) {
  const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>capture</title>
<style>html,body{margin:0;padding:0;background:#02040A;overflow:hidden}</style>
</head><body><script src="/capture.js"></script></body></html>`;
  const server = createServer((request, response) => {
    const url = String(request.url || '/');
    if (url === '/' || url.startsWith('/?')) {
      response.writeHead(200, { 'Content-Type': MIME.html });
      response.end(html);
      return;
    }
    if (url === '/favicon.ico') {
      response.writeHead(204);
      response.end();
      return;
    }
    if (url === '/capture.js') {
      response.writeHead(200, { 'Content-Type': MIME.js });
      response.end(script);
      return;
    }
    response.writeHead(404, { 'Content-Type': 'text/plain' });
    response.end('not found');
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      resolve({ server, port: address.port });
    });
  });
}

async function launchBrowser() {
  const args = ['--enable-unsafe-swiftshader', '--disable-gpu-sandbox'];
  const failures = [];
  for (const channel of ['msedge', 'chrome']) {
    try {
      log(`launching ${channel}`);
      return await chromium.launch({ channel, args });
    } catch (error) {
      failures.push(`${channel}: ${error.message.split('\n')[0]}`);
    }
  }
  try {
    log('launching bundled chromium');
    return await chromium.launch({ args });
  } catch (error) {
    failures.push(`bundled: ${error.message.split('\n')[0]}`);
  }
  throw new Error(
    `no usable browser for capture (${failures.join('; ')}). Run "pnpm exec playwright install chromium" once.`,
  );
}

function paletteSource(frames, width, height) {
  const pixels = width * height;
  const step = Math.max(4, Math.floor(pixels / 2200));
  const perFrame = Math.floor(pixels / step);
  const sample = new Uint8Array(perFrame * frames.length * 4);
  let offset = 0;
  for (const frame of frames) {
    const rgba = frame.bytes;
    for (let p = 0; p < pixels; p += step) {
      const index = p * 4;
      sample[offset] = rgba[index];
      sample[offset + 1] = rgba[index + 1];
      sample[offset + 2] = rgba[index + 2];
      sample[offset + 3] = 255;
      offset += 4;
    }
  }
  return sample.subarray(0, offset);
}

async function encodeGif(frames, width, height) {
  const palette = quantize(paletteSource(frames, width, height), 256, { format: 'rgb565' });
  const encoder = GIFEncoder();
  frames.forEach((frame, index) => {
    const indices = applyPalette(frame.bytes, palette, 'rgb565');
    encoder.writeFrame(indices, width, height, index === 0 ? { palette, delay: GIF_DELAY_MS } : { delay: GIF_DELAY_MS });
  });
  encoder.finish();
  return Buffer.from(encoder.bytesView());
}

async function recordMode(page, mode) {
  const prepared = await page.evaluate(
    ([id, width, height]) => window.__DSI.prepare(id, width, height),
    [mode.id, GIF_WIDTH, GIF_HEIGHT],
  );
  if (!prepared || prepared.ok !== true) {
    throw new Error(`renderer "${mode.id}" failed to initialise: ${prepared ? prepared.error : 'no result'}`);
  }
  const meta = prepared.meta;
  const preEnd = meta.hold
    ? Math.min(meta.holdUntil + 0.55, mode.duration - 0.1)
    : mode.duration - 0.05;

  log(
    `${mode.id}: recording ${preEnd.toFixed(2)}s at ${GIF_WIDTH}x${GIF_HEIGHT}`,
  );

  const rawFrames = await page.evaluate(
    ([preEndSeconds, every, stepSeconds]) => {
      const out = [];
      let index = 0;
      for (let t = 0; t < preEndSeconds; t += stepSeconds, index += 1) {
        if (index % every === 0) {
          out.push({ t: Number(t.toFixed(4)), rgba: window.__DSI.frameRGBA(t) });
        } else {
          window.__DSI.render(t);
        }
      }
      return out;
    },
    [preEnd, CAPTURE_EVERY, STEP],
  );

  const frames = rawFrames.map((frame) => ({ t: frame.t, bytes: Buffer.from(frame.rgba, 'base64') }));
  if (frames.length < 4) throw new Error(`${mode.id}: only ${frames.length} frames captured`);
  const gif = await encodeGif(frames, GIF_WIDTH, GIF_HEIGHT);
  const gifPath = join(ASSET_DIR, mode.preview);
  await writeFile(gifPath, gif);

  // A still from a fresh, larger render — the GIF may be small, the panel and
  // the README want a crisp frame.
  const still = await page.evaluate(
    ([id, width, height, at]) => {
      return window.__DSI
        .prepare(id, width, height)
        .then((result) => {
          if (!result.ok) return null;
          // Spring-driven modes need the whole clock, not one giant jump:
          // render every 60 Hz step up to the still time so the frame shows
          // the state a viewer actually sees.
          for (let t = 0; t < at; t += 1 / 60) window.__DSI.render(t);
          const data = window.__DSI.framePNG(at);
          window.__DSI.dispose();
          return data;
        });
    },
    [mode.id, STILL_WIDTH, STILL_HEIGHT, STILL_AT[mode.id] ?? mode.duration * 0.7],
  );
  const stillPath = join(ASSET_DIR, mode.still);
  if (still) {
    const png = Buffer.from(String(still).split(',')[1] || '', 'base64');
    if (png.length > 0) await writeFile(stillPath, png);
    else log(`${mode.id}: still capture returned no bytes`);
  } else {
    log(`${mode.id}: still capture skipped (renderer re-init failed)`);
  }

  log(`${mode.id}: ${frames.length} frames, GIF ${(gif.length / 1024).toFixed(0)} kB, ${frames.length / 12}s loop`);
  return { id: mode.id, frames: frames.length, gifBytes: gif.length, still: Boolean(still) };
}

async function main() {
  await mkdir(ASSET_DIR, { recursive: true });
  const script = await bundleHarness();
  const { server, port } = await startServer(script);
  const browser = await launchBrowser();
  const results = [];
  try {
    const page = await browser.newPage({ viewport: { width: STILL_WIDTH, height: STILL_HEIGHT }, deviceScaleFactor: 1 });
    page.on('console', (message) => {
      if (message.type() === 'error') log(`page error: ${message.text()}`);
    });
    page.on('pageerror', (error) => log(`page exception: ${error.message}`));
    await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => Boolean(window.__DSI) && typeof window.__DSI.prepare === 'function', null, {
      timeout: 15000,
    });

    const requested = new Set(
      String(process.env.CAPTURE_MODES || '')
        .split(',')
        .map((id) => id.trim())
        .filter(Boolean),
    );
    const modes = requested.size ? MODES.filter((mode) => requested.has(mode.id)) : MODES;
    if (requested.size && modes.length !== requested.size) {
      throw new Error('CAPTURE_MODES contains an unknown mode id');
    }
    for (const mode of modes) {
      results.push(await recordMode(page, mode));
    }
  } finally {
    await browser.close().catch(() => {});
    await new Promise((resolve) => server.close(resolve));
  }

  const total = results.reduce((sum, result) => sum + result.gifBytes, 0);
  log(`done: ${results.length} GIFs, ${(total / 1024 / 1024).toFixed(2)} MB total`);
}

main().catch((error) => {
  console.error('[preview] failed:', error);
  process.exitCode = 1;
});