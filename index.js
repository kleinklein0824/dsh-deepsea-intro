/**
 * dsh-deepsea-intro — Host assets and first-screen integration.
 *
 * Desktop and web use different index pipelines. Web can transform index.html
 * with tapIndex; the desktop shell reads a static file and instead collects
 * structured `webserver/index-inject` rows before it mounts the application.
 * Register that row immediately: waiting for webServer would miss the one-time
 * desktop collection. The row is an inline, failure-safe bootstrap (never a
 * script-src row, whose load failure can reject the whole DSH boot).
 */

import { createReadStream, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ASSET_DIR = resolve(HERE, 'assets');
const ROUTE_PATH = '/dsh-deepsea-intro/assets';
const BOOT_MARKER = 'dsh-deepsea-intro:early';

export const inject = [];

const MIME = {
  '.gif': 'image/gif',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.js': 'text/javascript; charset=utf-8',
};
const FILE_PATTERN = /^[a-z0-9][a-z0-9._-]*\.(gif|png|svg|webp|js)$/i;
// Inline the real renderer: a static cover or an asynchronously downloaded boot
// script would waste the first part of the animation and can flash DSH's card.
// Read at injection time so a rebuilt plugin takes effect on the next reload;
// a process-lifetime cache would keep serving the previous opening forever.
function bootCode() {
  const source = readFileSync(resolve(ASSET_DIR, 'boot-inject.js'), 'utf8');
  return `/* ${BOOT_MARKER} */\n${source.replace(/<\/script/gi, '<\\/script')}`;
}

function errText(error) {
  return error instanceof Error ? error.message : String(error || 'unknown');
}

function assetPathFor(url) {
  const source = String(url || '');
  const clean = source.split('?', 1)[0];
  if (!clean.startsWith(ROUTE_PATH)) return null;
  let rest = clean.slice(ROUTE_PATH.length);
  if (rest.startsWith('/')) rest = rest.slice(1);
  if (!rest || rest.includes('/') || rest.includes('\\')) return null;
  let name;
  try { name = decodeURIComponent(rest); } catch { return null; }
  if (!FILE_PATTERN.test(name)) return null;
  const file = resolve(join(ASSET_DIR, name));
  if (file !== ASSET_DIR && !file.startsWith(ASSET_DIR + sep)) return null;
  return file;
}

function serveAsset(request, response) {
  try {
    const method = String(request.method || 'GET').toUpperCase();
    if (method !== 'GET' && method !== 'HEAD') {
      response.statusCode = 405;
      response.setHeader('Allow', 'GET, HEAD');
      response.end('Method Not Allowed');
      return;
    }
    const file = assetPathFor(request.url);
    let stat;
    try { stat = file && statSync(file); } catch { stat = null; }
    if (!stat || !stat.isFile()) {
      response.statusCode = 404;
      response.end('Not Found');
      return;
    }
    response.statusCode = 200;
    response.setHeader('Content-Type', MIME[extname(file).toLowerCase()] || 'application/octet-stream');
    response.setHeader('Content-Length', String(stat.size));
    response.setHeader('Cache-Control', extname(file).toLowerCase() === '.js' ? 'no-cache' : 'public, max-age=60');
    response.setHeader('X-Content-Type-Options', 'nosniff');
    if (method === 'HEAD') { response.end(); return; }
    const stream = createReadStream(file);
    stream.on('error', () => { try { response.destroy(); } catch { /* gone */ } });
    stream.pipe(response);
  } catch (error) {
    try { response.statusCode = 500; response.end(`Asset error: ${errText(error)}`); } catch { /* gone */ }
  }
}

function registerWebAssets(ctx) {
  let webServer;
  try { webServer = ctx && typeof ctx.get === 'function' ? ctx.get('webServer') : undefined; } catch { /* optional */ }
  if (!webServer || typeof webServer.register !== 'function') return () => {};
  const disposers = [];
  const register = (route) => {
    try {
      const dispose = webServer.register(route);
      if (typeof dispose === 'function') disposers.push(dispose);
    } catch (error) {
      if (typeof console !== 'undefined') console.warn('[deepsea-intro] asset route unavailable:', errText(error));
    }
  };

  // Only gallery assets use HTTP; the opening itself is already inline.
  register({ kind: 'prefix', path: ROUTE_PATH, handler: serveAsset });

  try {
    if (statSync(resolve(ASSET_DIR, 'boot-inject.js')).isFile() && typeof webServer.tapIndex === 'function') {
      const dispose = webServer.tapIndex((html) => {
        let source = String(html || '');
        if (source.includes('data-dsh-deepsea-intro="early"')) return source;

        // 1. Head guard: hide official boot card BEFORE the module script executes.
        //    Reads storage synchronously so it only hides when intro should play.
        const headGuard = `<script data-dsh-deepsea-intro="guard">(function(){try{var s=localStorage.getItem('dsh-deepsea-intro:settings:v1');var p=s?JSON.parse(s):{};if(p.showOnColdStart===false)return;if(sessionStorage.getItem('dsh-deepsea-intro:played:v1')==='1')return;var st=document.createElement('style');st.setAttribute('data-dsh-deepsea-intro','hide-boot');st.textContent='#root [data-dsh-boot]{visibility:hidden!important}';document.head.appendChild(st);window.__DSI_HIDE_BOOT__=true;}catch(e){}})()</script>`;
        const moduleIdx = source.indexOf('<script type="module"');
        if (moduleIdx !== -1) {
          source = source.slice(0, moduleIdx) + headGuard + source.slice(moduleIdx);
        } else {
          // Fallback: insert before </head>
          const headEnd = source.indexOf('</head>');
          if (headEnd !== -1) source = source.slice(0, headEnd) + headGuard + source.slice(headEnd);
        }

        // 2. Early boot script at START of body (before #root and theme scripts),
        //    so it runs synchronously during parse, before deferred module evaluation.
        const tag = `<script data-dsh-deepsea-intro="early">${bootCode()}</script>`;
        const bodyOpen = source.indexOf('<body>');
        if (bodyOpen !== -1) {
          const insertAt = bodyOpen + '<body>'.length;
          source = source.slice(0, insertAt) + tag + source.slice(insertAt);
        } else {
          // Fallback: end of body (original behavior)
          const bodyClose = source.indexOf('</body>');
          source = bodyClose === -1 ? source + tag : source.slice(0, bodyClose) + tag + source.slice(bodyClose);
        }
        return source;
      });
      if (typeof dispose === 'function') disposers.push(dispose);
    }
  } catch (error) {
    if (typeof console !== 'undefined') console.warn('[deepsea-intro] early boot injection unavailable:', errText(error));
  }
  return () => { for (const dispose of disposers.splice(0)) { try { dispose(); } catch { /* teardown */ } } };
}

export function apply(ctx) {
  const disposers = [];
  let disposed = false;
  const dispose = () => {
    if (disposed) return;
    disposed = true;
    for (const cleanup of disposers.splice(0)) { try { cleanup(); } catch { /* teardown */ } }
  };

  // No service dependency here: desktop collects this table once during boot.
  try {
    if (ctx && typeof ctx.on === 'function') {
      const off = ctx.on('webserver/index-inject', (table) => {
        try {
          if (!Array.isArray(table)) return;
          if (table.some((row) => row && row.kind === 'script' && typeof row.text === 'string' && row.text.includes(BOOT_MARKER))) return;
          table.push({ kind: 'script', placement: 'body', text: bootCode() });
        } catch { /* a bad row must never block DSH */ }
      });
      if (typeof off === 'function') disposers.push(off);
    }
  } catch { /* older hosts can still use tapIndex below */ }

  if (ctx && typeof ctx.effect === 'function') ctx.effect(dispose, 'dsh-deepsea-intro: first screen and assets');

  const wire = (scope) => {
    try {
      const cleanup = registerWebAssets(scope);
      disposers.push(cleanup);
      if (scope && typeof scope.effect === 'function') scope.effect(dispose, 'dsh-deepsea-intro: web assets');
    } catch (error) {
      if (typeof console !== 'undefined') console.warn('[deepsea-intro] web setup failed:', errText(error));
    }
  };
  if (ctx && typeof ctx.inject === 'function') {
    try { ctx.inject(['webServer'], wire); return dispose; } catch { /* fallback below */ }
  }
  wire(ctx);
  return dispose;
}
