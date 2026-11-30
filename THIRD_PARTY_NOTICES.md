# Third-party notices

## DeepSeek hero whale

- **What**: the whale silhouette (`WHALE_PATH` in `src/core/whale.js`, emitted as
  `assets/whale.svg` by the build). All four modes sample this exact path.
- **Source**: `https://www.deepseek.com/harness/images/hero-whale.svg`, as embedded in
  the official site and captured in the local reference plugin
  `dsh-client-ui-deepseek-bg` (`lib/client.js:1777-1779`).
- **Terms**: the mark belongs to DeepSeek. It is used here as a visual reference in a
  personal, local build of the interface, not as a claim of ownership or endorsement.
  This repository does not grant any licence to the mark. Replace it with your own
  silhouette before redistributing or publishing this plugin publicly.

## Runtime dependencies

| Package | Version | Licence | Use |
| --- | --- | --- | --- |
| `three` | 0.180.0 | MIT | WebGL particle renderer, bundled into `lib/client.js` |

Three.js is bundled, not imported at runtime, so the installed plugin has no network
or module-resolution dependency. Its licence text is included in the bundle's legal
comments (`legalComments: "eof"`).

## Development-only dependencies

These are used to build the bundle and capture previews; they are not shipped to the
profile and are not required to run the plugin.

| Package | Licence | Use |
| --- | --- | --- |
| `esbuild` | MIT | bundling `src/client.js` into the ModuleLoader envelope |
| `gifenc` | MIT | encoding captured frames into the gallery GIFs |
| `playwright` | Apache-2.0 | driving a headless browser to capture previews |

## DeepSeek Harness

The plugin uses DSH's public plugin surface: the `dsh.bundle` / `dsh.client` manifest
fields, the `window.__ModuleLoader__` client entry, `ctx.slots` registrations and the
Host `webServer.register` route API. No DSH source is copied into this package.