import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Writable } from 'node:stream';
import { finished } from 'node:stream/promises';

import { buildClient, buildInject, whaleSvg } from '../scripts/build.mjs';
import { apply as hostApply } from '../index.js';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));

/**
 * Execute the real built bundle in the loader contract, then apply it against a
 * fake context. This is the only place the compiled artefact is exercised, so a
 * broken envelope, a stray `require`, or a slot name typo fails here rather
 * than in the browser after install.
 */
function loadBundle(code) {
  let entry;
  const window = {
    __ModuleLoader__: {
      load(next) {
        entry = next;
      },
    },
  };
  new Function('window', code)(window);
  assert.ok(entry, 'bundle must call window.__ModuleLoader__.load');
  assert.equal(entry.id, 'dsh-deepsea-intro');

  const noop = () => null;
  const React = new Proxy(
    {
      createElement: noop,
      useState: (value) => [value, () => {}],
      useRef: (value) => ({ current: value }),
      useEffect: () => {},
      useLayoutEffect: () => {},
      useCallback: (fn) => fn,
      useMemo: (fn) => (typeof fn === 'function' ? fn() : fn),
      memo: (component) => component,
      forwardRef: (component) => component,
      Fragment: 'Fragment',
    },
    {
      get(target, key) {
        if (key in target) return target[key];
        if (typeof key === 'symbol') return undefined;
        return noop;
      },
    },
  );
  const require = (id) => {
    if (id === 'react') return React;
    throw new Error(`bundle requested an unexpected external: ${id}`);
  };
  return { entry, api: entry.factory(require) };
}

function fakeContext(registered, effects = []) {
  return {
    slots: {
      inject(name, callback) {
        registered.push(name);
        return callback();
      },
      register(entry) {
        return () => {
          registered.push(`disposed:${entry.name}`);
        };
      },
    },
    get(name) {
      if (name === 'styles') {
        return {
          insert(css) {
            assert.ok(css.includes('.dsi-overlay'), 'stylesheet must carry the overlay rules');
            return () => {};
          },
        };
      }
      return undefined;
    },
    effect(callback) {
      const disposable = callback();
      assert.equal(typeof disposable, 'function', 'effect callbacks must return their disposer');
      effects.push(disposable);
    },
  };
}

function fakeResponse() {
  const chunks = [];
  const response = new Writable({
    write(chunk, encoding, callback) {
      chunks.push(Buffer.from(chunk));
      callback();
    },
  });
  response.statusCode = 0;
  response.headers = {};
  response.setHeader = (key, value) => {
    response.headers[String(key).toLowerCase()] = value;
  };
  response.body = () => Buffer.concat(chunks);
  return response;
}

async function request(route, method, url) {
  const response = fakeResponse();
  route.handler({ method, url }, response);
  await finished(response);
  return response;
}

test('built bundle satisfies the ModuleLoader envelope', async () => {
  const built = await buildClient();
  assert.ok(!/\brequire\((["'])three\1\)/.test(built.bundled), 'three must be bundled, not external');
  const { entry, api } = loadBundle(built.wrapped);
  assert.equal(typeof entry.factory, 'function');
  assert.ok(Array.isArray(api.inject) && api.inject.includes('slots'));
  assert.equal(typeof api.apply, 'function');
});

test('client apply registers the overlay, the pane row and the main panel', async () => {
  const built = await buildClient();
  const { api } = loadBundle(built.wrapped);
  const registered = [];
  const effects = [];
  const dispose = api.apply(fakeContext(registered, effects));
  assert.deepEqual(registered, ['shell.overlay', 'sidebar.panellist', 'main']);
  assert.equal(typeof dispose, 'function');
  assert.equal(effects.length, 1, 'the plugin must hand its lifetime to ctx.effect');
  effects[0]();
  assert.deepEqual(
    registered.filter((name) => name.startsWith('disposed:')),
    ['disposed:main', 'disposed:sidebar.panellist', 'disposed:shell.overlay'],
  );
});

test('client apply also honours a plain apply return value', async () => {
  const built = await buildClient();
  const { api } = loadBundle(built.wrapped);
  const registered = [];
  const ctx = fakeContext(registered);
  delete ctx.effect;
  const dispose = api.apply(ctx);
  assert.deepEqual(registered, ['shell.overlay', 'sidebar.panellist', 'main']);
  dispose();
  assert.deepEqual(
    registered.filter((name) => name.startsWith('disposed:')),
    ['disposed:main', 'disposed:sidebar.panellist', 'disposed:shell.overlay'],
  );
});

test('client apply is inert but safe without a slots service', async () => {
  const built = await buildClient();
  const { api } = loadBundle(built.wrapped);
  const dispose = api.apply({});
  assert.equal(typeof dispose, 'function');
  dispose();
});

test('host apply never throws without a web server', () => {
  const dispose = hostApply({ get: () => undefined });
  assert.equal(typeof dispose, 'function');
  dispose();
  assert.doesNotThrow(() => hostApply(null));
});

test('host asset route serves whitelisted files and rejects everything else', async () => {
  await mkdir(join(ROOT, 'assets'), { recursive: true });
  await writeFile(join(ROOT, 'assets', 'whale.svg'), whaleSvg(), 'utf8');
  await writeFile(join(ROOT, 'assets', 'route-fixture.js'), 'window.__DSI_TEST__=true;', 'utf8');

  let route;
  const dispose = hostApply({
    get(name) {
      if (name !== 'webServer') return undefined;
      return {
        register(next) {
          route = next;
          return () => {
            route = undefined;
          };
        },
      };
    },
  });
  assert.ok(route, 'route must be registered');
  assert.equal(route.kind, 'prefix');
  assert.equal(route.path, '/dsh-deepsea-intro/assets');

  const ok = await request(route, 'GET', '/dsh-deepsea-intro/assets/whale.svg');
  assert.equal(ok.statusCode, 200);
  assert.equal(ok.headers['content-type'], 'image/svg+xml');
  assert.equal(ok.headers['x-content-type-options'], 'nosniff');
  assert.ok(ok.body().length > 100);

  const head = await request(route, 'HEAD', '/dsh-deepsea-intro/assets/whale.svg');
  assert.equal(head.statusCode, 200);
  assert.equal(head.body().length, 0);

  const early = await request(route, 'GET', '/dsh-deepsea-intro/assets/route-fixture.js');
  assert.equal(early.statusCode, 200);
  assert.equal(early.headers['content-type'], 'text/javascript; charset=utf-8');
  assert.equal(early.headers['cache-control'], 'no-cache');
  assert.match(early.body().toString('utf8'), /__DSI_TEST__/);

  for (const url of [
    '/dsh-deepsea-intro/assets/..%2f..%2fpackage.json',
    '/dsh-deepsea-intro/assets/%2e%2e%2fpackage.json',
    '/dsh-deepsea-intro/assets/nothere.gif',
    '/dsh-deepsea-intro/assets/evil.js',
    '/dsh-deepsea-intro/other/whale.svg',
  ]) {
    const response = await request(route, 'GET', url);
    assert.equal(response.statusCode, 404, `expected 404 for ${url}`);
  }

  const denied = await request(route, 'POST', '/dsh-deepsea-intro/assets/whale.svg');
  assert.equal(denied.statusCode, 405);
  assert.equal(denied.headers.allow, 'GET, HEAD');

  dispose();
  assert.equal(route, undefined);
});

test('host index tap inlines the real animation once, with no placeholder cover', async () => {
  await mkdir(join(ROOT, 'assets'), { recursive: true });
  await writeFile(join(ROOT, 'assets', 'boot-inject.js'), (await buildInject()).code, 'utf8');
  let transform;
  let untapped = false;
  let lifetime;
  const dispose = hostApply({
    effect(next) { lifetime = next; },
    get(name) {
      if (name !== 'webServer') return undefined;
      return {
        register() { return () => {}; },
        tapIndex(next) {
          transform = next;
          return () => { untapped = true; };
        },
      };
    },
  });
  assert.equal(typeof transform, 'function');
  const html = '<html><head><script type="module" src="app.js"></script></head><body><div id="root"></div></body></html>';
  const injected = transform(html);
  const marker = 'data-dsh-deepsea-intro="early"';
  assert.equal(injected.split(marker).length - 1, 1);
  assert.ok(injected.indexOf(marker) < injected.indexOf('</body>'));
  assert.ok(injected.indexOf(marker) < injected.indexOf('<div id="root">'), 'early script must precede #root for first-frame coverage');
  assert.equal(transform(injected), injected, 'repeated index taps must be idempotent');
  assert.ok(injected.includes('__DSI_EARLY__'), 'the real animation code is inline');
  assert.ok(injected.length > html.length + 100000, 'no external script download is needed');
  assert.ok(!injected.includes('dsi-first-paint'), 'there is no static first-paint cover');
  assert.equal(lifetime, dispose, 'Host teardown must be registered as a Cordis effect');
  lifetime();
  assert.equal(untapped, true);
});

test('desktop index rows inline the real animation immediately, without a cover', async () => {
  await mkdir(join(ROOT, 'assets'), { recursive: true });
  await writeFile(join(ROOT, 'assets', 'boot-inject.js'), (await buildInject()).code, 'utf8');
  let collect;
  const rows = [{ kind: 'script', placement: 'body', text: '/* unrelated */' }];
  const dispose = hostApply({
    on(event, listener) {
      assert.equal(event, 'webserver/index-inject');
      collect = listener;
      return () => { collect = undefined; };
    },
    effect() {},
    get() { return undefined; },
  });
  assert.equal(typeof collect, 'function', 'row subscription must not wait for webServer');
  collect(rows);
  assert.equal(rows.length, 2);
  const row = rows[1];
  assert.equal(row.kind, 'script', 'script-src can reject the desktop boot; use inline script');
  assert.equal(row.placement, 'body');
  assert.ok(row.text.includes('__DSI_EARLY__'));
  assert.ok(row.text.includes('showOnColdStart'));
  assert.ok(row.text.length > 100000, 'the full renderer is inline');
  assert.ok(!row.text.includes('dsi-first-paint'));
  assert.ok(!row.text.includes('script.onerror'), 'there is no asynchronous boot-script loader');
  assert.doesNotThrow(() => new Function(row.text));
  collect(rows);
  assert.equal(rows.length, 2, 'index collection is idempotent');
  dispose();
  assert.equal(collect, undefined);
});

test('host apply waits for a webServer that is not ready yet', async () => {
  let wired;
  let registrations = 0;
  const dispose = hostApply({
    inject(names, callback) {
      assert.deepEqual(names, ['webServer']);
      wired = callback;
    },
    get() {
      throw new Error('a point-in-time lookup must not decide whether setup runs');
    },
  });
  assert.equal(typeof dispose, 'function');
  assert.equal(typeof wired, 'function');
  assert.equal(registrations, 0, 'nothing registers before the service exists');
  let effectDisposer;
  wired({
    get(name) {
      assert.equal(name, 'webServer');
      return {
        register() { registrations += 1; return () => {}; },
        tapIndex() { return () => {}; },
      };
    },
    effect(next) { effectDisposer = next; },
  });
  assert.equal(registrations, 1, 'only the gallery route is needed when boot code is inline');
  assert.equal(typeof effectDisposer, 'function');
  effectDisposer();
});