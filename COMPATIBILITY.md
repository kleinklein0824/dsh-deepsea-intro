# DSH Deep-sea Intro — Compatibility & Troubleshooting Guide

This document explains exactly which DeepSeek Harness (DSH) internals this plugin
depends on, what happens when DSH updates change them, and how to diagnose and fix
each failure mode. **Read this before filing a bug after a DSH upgrade.**

---

## 1. Dependency Stability Matrix

Every DSH touchpoint is classified by how likely it is to break across versions.

| Tier | Touchpoint | Where used | Risk | Graceful degradation |
|------|-----------|------------|------|---------------------|
| 🟢 Stable | `ctx.on`, `ctx.get`, `ctx.effect`, `ctx.inject` | `index.js`, `src/client.js` | Very low — core Cordis plugin API | All calls guarded with `typeof` + try/catch; missing service → silent no-op |
| 🟢 Stable | `ctx.slots.inject / register` | `src/client.js:80-112` | Low — slot system is the public extension surface | Each seat wrapped individually; overlay fails → panel still works; panel fails → row removed |
| 🟢 Stable | `window.__ModuleLoader__.load({id, factory})` | `scripts/build.mjs:36` | Low — documented client bundle contract | Build-time only; if loader changes, rebuild with updated envelope |
| 🟡 Semi-stable | `webserver/index-inject` event | `index.js:159` | Medium — desktop injection pipeline | Falls back to `tapIndex`; if both absent, boot animation simply doesn't play (workspace unaffected) |
| 🟡 Semi-stable | `webServer.tapIndex(fn)` | `index.js:108-138` | Medium — web HTML transform hook | If removed, `index-inject` row still covers desktop; web loses early injection but client-side `boot.js` may still catch the card |
| 🟡 Semi-stable | `webServer.register({kind:'prefix', path, handler})` | `index.js:105` | Medium — asset route API | Gallery previews return 404; animations still work (inline code, no HTTP fetch) |
| 🔴 Internal | `[data-dsh-boot]` attribute | `early-boot.js:79,114`, `index.js:115` | High — internal DOM marker for official boot card | Hide-boot style becomes inert; official card flashes briefly then our layer covers it. Animation still plays fully. |
| 🔴 Internal | `[class*="_boot_"]` CSS module hash fragment | `early-boot.js:83`, `src/ui/boot.js:54` | High — hashed class name from DSH's CSS modules | Client-side boot curtain won't mount (`findBootElement()` returns null). Early-boot inject path unaffected. Missed intro, never stuck. |
| 🔴 Internal | `#root` element ID | `early-boot.js:73`, `src/ui/boot.js:54` | Medium — React mount point | If renamed, both detection paths fail safely; animation skipped, workspace loads normally |
| 🔴 Internal | `__DSH_BOOT_READY__` promise | Referenced in host boot sequence | Medium — readiness signal | Plugin doesn't directly depend on it; runtime uses MutationObserver + polling instead |
| 🟢 Stable | `localStorage` / `sessionStorage` keys | `settings.js`, `early-boot.js` | None — browser standard, plugin-owned namespace | N/A |
| 🟢 Stable | `react` (external) | `src/client.js:21` | Low — provided by host bundle | Version mismatch would cause React errors; pin to host's React major version |

### Key design principle

**Every internal dependency has a safe fallback.** The worst case after a breaking
DSH update is: *the opening animation doesn't play*. The workspace always loads
normally. No crash, no blank screen, no stuck curtain.

---

## 2. What Each Failure Looks Like

### Symptom A: Official black loading circle flashes, then animation plays
**Cause:** `[data-dsh-boot]` attribute renamed or removed in new DSH version.
The hide-boot CSS selector no longer matches, so the official card renders for
~100ms before our sync-mounted layer covers it.

**Impact:** Cosmetic only. Animation plays fully. Workspace unaffected.

**Fix:** See §3.1 below.

### Symptom B: No animation at all on cold start (web)
**Cause:** Both `tapIndex` AND `webserver/index-inject` changed or removed.
The early-boot script is never injected into the HTML.

**Impact:** Boot animation skipped entirely. Client-side `boot.js` may still
catch the official card if `_boot_` class fragment survives. Workspace normal.

**Fix:** See §3.2 below.

### Symptom C: No animation at all on cold start (desktop)
**Cause:** `webserver/index-inject` event signature changed or desktop shell
stopped collecting injection rows.

**Impact:** Same as B but desktop-only. Web may still work via tapIndex.

**Fix:** See §3.2 below.

### Symptom D: Gallery panel missing from sidebar
**Cause:** Slot names changed (`sidebar.panellist`, `main`, `shell.overlay`).

**Impact:** Panel/overlay unavailable. Boot animation may still work (independent path).

**Fix:** See §3.3 below.

### Symptom E: Preview GIFs show broken images in gallery
**Cause:** `webServer.register` API changed or route path convention updated.

**Impact:** Gallery cards show placeholder/broken image. Animations themselves
unaffected (all code is inline, no HTTP dependency).

**Fix:** See §3.4 below.

### Symptom F: Plugin causes blank screen or crash
**Cause:** Unlikely given defensive coding, but possible if Cordis core API
(`ctx.on`, `ctx.effect`, etc.) undergoes a breaking rename without backward compat.

**Impact:** Critical. But every call site has try/catch + typeof guard.

**Fix:** Disable plugin immediately via `plugin_manager set_plugin enabled=false`.
File an issue with the DSH version number and console error text.

---

## 3. Step-by-Step Repair Procedures

### 3.1 Fix hide-boot selector (Symptom A)

1. Open DSH DevTools → Elements tab during boot.
2. Find the official loading card element inside `#root`. Note its identifying
   attribute or class pattern (e.g., `data-dsh-loading`, `_loader_xyz_1`).
3. Update **three locations** with the new selector:

   ```
   index.js:115          headGuard style textContent
   src/inject/early-boot.js:114   hideBootStyle.textContent
   src/inject/early-boot.js:79    appMounted() child.hasAttribute check
   ```

4. Rebuild: `node scripts/build.mjs`
5. Restart DSH fully (host ESM cache requires process restart).

### 3.2 Fix injection pipeline (Symptoms B/C)

1. Check DSH release notes / changelog for webserver API changes.
2. Inspect the current host source for the replacement mechanism:
   - Search for `index-inject`, `tapIndex`, `renderIndex` in the DSH checkout.
   - Look at how other plugins (e.g., `whale-widget`) inject boot content.
3. Update `index.js` `apply()` and `registerWebAssets()` to use the new API.
4. Keep the old path as fallback behind a typeof guard.
5. Rebuild + full restart.

**If you can't determine the new API:** Disable the plugin. The workspace works
fine without it. File an issue requesting compatibility guidance.

### 3.3 Fix slot registration (Symptom D)

1. Check DSH docs / source for current slot names.
2. Update `src/client.js:80-112` with new slot identifiers.
3. Rebuild: `node scripts/build.mjs`
4. Disable → enable plugin (client bundle hot-reloads; no full restart needed).

### 3.4 Fix asset routes (Symptom E)

1. Check `webServer.register` signature in current DSH source.
2. Update `index.js:95-105` route registration.
3. Full restart (host module cached).

---

## 4. Cross-Machine Portability Checklist

This plugin is designed to work on any machine with DSH installed. Verified:

- ✅ **No hardcoded absolute paths.** All paths derived from `import.meta.url`.
- ✅ **No OS-specific code.** Pure Node.js fs/path + browser DOM APIs.
- ✅ **No network dependencies at runtime.** All animation code is bundled inline.
  Three.js is bundled into boot-inject.js. No CDN, no fetch, no external scripts.
- ✅ **Build artifacts included in npm package.** `lib/client.js`, `assets/boot-inject.js`,
  `assets/whale.svg`, preview GIFs are all in the `files` list. Users don't need to build.
- ✅ **Node >= 20** (matches DSH minimum). No native addons.
- ✅ **Browser targets es2020.** Works in Chrome/Edge/Firefox/Safari versions shipped with DSH.
- ✅ **Settings stored in localStorage** under plugin-owned key `dsh-deepsea-intro:settings:v1`.
  Per-machine, per-origin. No cross-machine state leakage.
- ✅ **MIT licensed.** LICENSE file included. Third-party notices in THIRD_PARTY_NOTICES.md.

### Installation on another machine

```bash
# From the DSH checkout directory:
plugin_manager install_bundle {"target":"<path-to>/dsh-deepsea-intro"}
# Then fully restart DSH.
```

Or via npm (once published):
```bash
npm install dsh-deepsea-intro
# Register in your DSH profile's cordis.yml or via plugin_manager.
```

---

## 5. GitHub Open-Source Preparation

Before publishing:

- [x] `private: false` in package.json
- [x] MIT LICENSE file present
- [x] THIRD_PARTY_NOTICES.md with whale SVG provenance
- [x] .gitignore excludes node_modules, build artifacts, temp files
- [x] README.md with install instructions, architecture, mode table
- [x] COMPATIBILITY.md (this file) with stability matrix + repair guide
- [ ] Run full test suite: `node --test tests/*.test.mjs` (57 tests)
- [ ] Verify build produces correct artifacts: `node scripts/build.mjs`
- [ ] Remove any `.tmp_diag/` references from committed files
- [ ] Add GitHub Actions CI (optional): lint + test + build on push
- [ ] Tag v0.1.0 release with built artifacts attached
- [ ] Consider adding `engines.dsh` field once DSH publishes a stable plugin API version

---

## 6. Quick Diagnostic Commands

```bash
# Is the plugin active?
plugin_manager list_plugins

# Check served HTML for injection markers
curl -s http://127.0.0.1:<port>/ | grep -c 'dsh-deepsea-intro'
# Expected: ≥2 (guard + early script). If 0: injection pipeline broken.

# Check console for plugin errors
# Open DevTools → Console → filter "[deepsea-intro]"

# Verify build artifacts exist
ls -la lib/client.js assets/boot-inject.js assets/whale.svg

# Run tests
node --test tests/*.test.mjs
```

---

## 7. Version Pinning Recommendation

Until DSH publishes a formal plugin API version contract, we recommend:

1. **Test against each new DSH release** before deploying to users.
2. **Keep the previous working version** tagged in git for quick rollback.
3. **Monitor DSH changelogs** for keywords: `webserver`, `tapIndex`, `index-inject`,
   `slots`, `ModuleLoader`, `boot`, `_boot_`, `data-dsh-boot`.
4. **Subscribe to DSH release notifications** to catch breaking changes early.

The plugin's defensive architecture means most DSH updates will be transparent.
Only changes to the 🔴 Internal tier require manual intervention, and even those
degrade gracefully rather than crashing.