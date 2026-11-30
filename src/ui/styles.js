/**
 * All chrome colours are `--dsw-alias-*` tokens with a deep-sea fallback, so the
 * panel inherits the app's light/dark theme instead of fighting it. Only the
 * animation stage itself owns fixed colours: a midnight gradient that changed
 * with the theme would stop being midnight.
 *
 * Layout rule for the panel: the root owns the available height and never
 * scrolls; controls live above the scroll body so mode, launch toggle, motion
 * and density are always reachable even when the gallery is long.
 */

export const CSS = `
.dsi-root {
  display: flex;
  flex-direction: column;
  height: 100%;
  max-height: 100%;
  min-height: 0;
  padding: 0;
  overflow: hidden;
  box-sizing: border-box;
  background: var(--dsw-alias-bg-layer-1, #0B1424);
  color: var(--dsw-alias-label-primary, #E7EEF9);
  font-size: 12px;
  line-height: 1.5;
}

.dsi-header { flex: 0 0 auto; display: flex; flex-direction: column; gap: 4px; padding: 14px 14px 8px; }
.dsi-title { margin: 0; font-size: 14px; font-weight: 600; letter-spacing: .01em; }
.dsi-sub { margin: 0; color: var(--dsw-alias-label-secondary, #8695AB); font-size: 11.5px; }

.dsi-controls {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 6px 14px 12px;
  border-bottom: 1px solid var(--dsw-alias-border-l1, rgba(148, 178, 220, .14));
}
.dsi-control-row { display: flex; gap: 8px; }
.dsi-control { display: flex; flex: 1 1 0; flex-direction: column; gap: 4px; min-width: 0; font-size: 11px; color: var(--dsw-alias-label-secondary, #AEBBD0); }
.dsi-boot-note { margin: 0; font-size: 10.5px; line-height: 1.45; color: var(--dsw-alias-label-secondary, #8695AB); }

.dsi-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 12px 14px 24px;
  display: flex;
  flex-direction: column;
  gap: 15px;
  scrollbar-width: thin;
}

.dsi-section { display: flex; flex-direction: column; gap: 8px; }
.dsi-section-head { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.dsi-label { font-size: 10.5px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; color: var(--dsw-alias-label-secondary, #8695AB); }
.dsi-hint { margin: 0; color: var(--dsw-alias-label-secondary, #8695AB); font-size: 11px; }

.dsi-live {
  position: relative;
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l1, rgba(148, 178, 220, .18));
  background: #02040A;
  aspect-ratio: 16 / 9;
}
.dsi-live canvas { display: block; width: 100%; height: 100%; cursor: crosshair; }
.dsi-live[data-reduced="true"] canvas { cursor: default; }
.dsi-live-tag {
  position: absolute; left: 8px; bottom: 8px;
  padding: 2px 7px; border-radius: 999px;
  background: rgba(2, 6, 16, .62);
  border: 1px solid rgba(125, 211, 252, .28);
  color: #BFE6FF; font-size: 10px; letter-spacing: .04em;
  backdrop-filter: blur(6px);
}

.dsi-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 10px; }
.dsi-card {
  display: flex; flex-direction: column; gap: 0;
  border-radius: 10px; overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l1, rgba(148, 178, 220, .16));
  background: var(--dsw-alias-bg-layer-2, rgba(255, 255, 255, .03));
  transition: border-color .18s ease, box-shadow .18s ease, transform .18s ease;
}
.dsi-card:hover { transform: translateY(-1px); }
.dsi-card[data-active="true"] {
  border-color: color-mix(in srgb, var(--dsi-accent, #4D6BFE) 62%, transparent);
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--dsi-accent, #4D6BFE) 28%, transparent),
              0 8px 26px -18px var(--dsi-accent, #4D6BFE);
}
.dsi-thumb { position: relative; aspect-ratio: 16 / 9; background: #02040A; }
.dsi-thumb img { display: block; width: 100%; height: 100%; object-fit: cover; }
.dsi-thumb-fallback {
  position: absolute; inset: 0; display: flex; flex-direction: column; gap: 2px;
  align-items: center; justify-content: center; text-align: center; padding: 8px;
  color: #7C93B4; font-size: 10.5px;
  background:
    radial-gradient(circle at 50% 40%, rgba(77, 107, 254, .22), rgba(2, 4, 10, 0) 62%),
    #030712;
}
.dsi-body { display: flex; flex-direction: column; gap: 6px; padding: 9px 10px 10px; }
.dsi-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.dsi-name { font-size: 12.5px; font-weight: 600; }
.dsi-tech { font-size: 10px; color: #8FB6DA; letter-spacing: .02em; }
.dsi-desc {
  margin: 0; color: var(--dsw-alias-label-secondary, #8695AB); font-size: 11px;
  display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden;
}
.dsi-actions { display: flex; gap: 6px; margin-top: 2px; }
.dsi-btn {
  appearance: none; border-radius: 7px; cursor: pointer;
  padding: 5px 10px; font-size: 11px; font-weight: 600;
  border: 1px solid var(--dsw-alias-border-l1, rgba(148, 178, 220, .22));
  background: var(--dsw-alias-bg-layer-2, rgba(255, 255, 255, .05));
  color: var(--dsw-alias-label-primary, #E7EEF9);
  transition: background .15s ease, border-color .15s ease;
}
.dsi-btn:hover { background: rgba(77, 107, 254, .16); border-color: rgba(77, 107, 254, .42); }
.dsi-btn[data-primary="true"] {
  background: linear-gradient(180deg, rgba(77, 107, 254, .92), rgba(56, 120, 226, .92));
  border-color: rgba(125, 160, 255, .55); color: #F8FBFF;
}
.dsi-btn[data-primary="true"]:hover { background: linear-gradient(180deg, #5B78FF, #3E7BE8); }
.dsi-btn[disabled] { opacity: .5; cursor: default; }
.dsi-card-badges { display: flex; flex: 0 0 auto; align-items: center; gap: 4px; }
.dsi-badge {
  padding: 2px 6px; border-radius: 999px; font-size: 9.5px; font-weight: 700; letter-spacing: .06em;
  background: rgba(77, 107, 254, .18); color: #A9C0FF; text-transform: uppercase;
}
.dsi-badge-signature {
  color: #C8F7FF;
  background: color-mix(in srgb, var(--dsi-accent, #67E8F9) 14%, transparent);
  border: 1px solid color-mix(in srgb, var(--dsi-accent, #67E8F9) 24%, transparent);
  letter-spacing: .09em;
}

.dsi-badge-origin {
  color: #FFE9C8;
  background: color-mix(in srgb, var(--dsi-accent, #FF7A1A) 14%, transparent);
  border: 1px solid color-mix(in srgb, var(--dsi-accent, #FF7A1A) 26%, transparent);
  letter-spacing: .09em;
}

.dsi-toggle {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 8px 10px; border-radius: 9px;
  border: 1px solid var(--dsw-alias-border-l1, rgba(148, 178, 220, .16));
  background: var(--dsw-alias-bg-layer-2, rgba(255, 255, 255, .03));
  font-size: 11.5px;
}
.dsi-switch {
  position: relative; width: 34px; height: 19px; border-radius: 999px; flex: 0 0 auto;
  background: rgba(148, 178, 220, .28); cursor: pointer; border: none; padding: 0;
  transition: background .18s ease;
}
.dsi-switch::after {
  content: ""; position: absolute; top: 2px; left: 2px; width: 15px; height: 15px;
  border-radius: 50%; background: #F8FBFF; transition: transform .18s cubic-bezier(.2,.7,.2,1);
}
.dsi-switch[data-on="true"] { background: linear-gradient(90deg, #38BDF8, #4D6BFE); }
.dsi-switch[data-on="true"]::after { transform: translateX(15px); }
.dsi-select {
  appearance: none; font: inherit; font-size: 11px; padding: 5px 8px; border-radius: 7px;
  color: var(--dsw-alias-label-primary, #E7EEF9);
  background: var(--dsw-alias-bg-layer-2, rgba(255, 255, 255, .05));
  border: 1px solid var(--dsw-alias-border-l1, rgba(148, 178, 220, .22));
}

/* -------------------------------------------------------------- palette */

.dsi-palette { display: flex; flex-direction: column; gap: 9px; min-width: 0; padding: 12px; border-bottom: 1px solid var(--dsw-alias-border-l1, rgba(148, 178, 220, .16)); }
.dsi-palette-status {
  flex: 0 0 auto; padding: 1px 7px; border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l1, rgba(148, 178, 220, .22));
  color: var(--dsw-alias-label-secondary, #AEBBD0); font-size: 10px; font-weight: 600;
}
.dsi-palette-status[data-custom="true"] { color: #BAE6FD; border-color: rgba(56, 189, 248, .4); background: rgba(56, 189, 248, .1); }
.dsi-palette-presets { display: grid; grid-template-columns: repeat(auto-fit, minmax(104px, 1fr)); gap: 6px; }
.dsi-palette-preset {
  position: relative; display: flex; min-width: 0; min-height: 52px; flex-direction: column; align-items: flex-start; justify-content: center; gap: 5px;
  appearance: none; cursor: pointer; padding: 7px 22px 7px 8px; border-radius: 8px;
  border: 1px solid var(--dsw-alias-border-l1, rgba(148, 178, 220, .2));
  background: var(--dsw-alias-bg-layer-2, rgba(255, 255, 255, .035));
  color: var(--dsw-alias-label-primary, #E7EEF9); text-align: left;
  transition: border-color .15s ease, background .15s ease;
}
.dsi-palette-preset:hover { border-color: rgba(125, 160, 255, .55); background: rgba(77, 107, 254, .1); }
.dsi-palette-preset[aria-pressed="true"] { border-color: #7DA0FF; background: rgba(77, 107, 254, .15); box-shadow: inset 0 0 0 1px rgba(125, 160, 255, .25); }
.dsi-palette-swatches { display: grid; grid-template-columns: repeat(4, 1fr); width: 100%; height: 12px; overflow: hidden; border-radius: 3px; border: 1px solid rgba(255, 255, 255, .14); }
.dsi-palette-swatch { min-width: 0; }
.dsi-palette-preset-name { overflow: hidden; max-width: 100%; font-size: 10.5px; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; }
.dsi-palette-check { position: absolute; top: 7px; right: 7px; color: #BAE6FD; font-size: 12px; font-weight: 700; }
.dsi-palette-custom { min-width: 0; margin: 0; padding: 9px; border-radius: 9px; border: 1px solid var(--dsw-alias-border-l1, rgba(148, 178, 220, .16)); }
.dsi-palette-legend { padding: 0 4px; color: var(--dsw-alias-label-secondary, #AEBBD0); font-size: 10.5px; font-weight: 600; }
.dsi-palette-fields { display: grid; grid-template-columns: repeat(auto-fit, minmax(132px, 1fr)); gap: 8px; }
.dsi-palette-field { display: flex; min-width: 0; flex-direction: column; gap: 4px; color: var(--dsw-alias-label-secondary, #AEBBD0); font-size: 10.5px; }
.dsi-palette-inputs { display: flex; min-width: 0; gap: 5px; }
.dsi-palette-color {
  flex: 0 0 38px; width: 38px; height: 34px; padding: 3px; cursor: pointer; border-radius: 6px;
  border: 1px solid var(--dsw-alias-border-l1, rgba(148, 178, 220, .28));
  background: var(--dsw-alias-bg-layer-2, rgba(255, 255, 255, .05));
}
.dsi-palette-color::-webkit-color-swatch-wrapper { padding: 0; }
.dsi-palette-color::-webkit-color-swatch { border: 0; border-radius: 3px; }
.dsi-palette-color::-moz-color-swatch { border: 0; border-radius: 3px; }
.dsi-palette-hex {
  min-width: 0; width: 100%; height: 34px; box-sizing: border-box; padding: 5px 7px; border-radius: 6px;
  border: 1px solid var(--dsw-alias-border-l1, rgba(148, 178, 220, .28));
  background: var(--dsw-alias-bg-layer-1, #0B1424); color: var(--dsw-alias-label-primary, #E7EEF9);
  font: 11px/1.2 ui-monospace, SFMono-Regular, Consolas, monospace; text-transform: uppercase;
}
.dsi-palette-preset:focus-visible, .dsi-palette-color:focus-visible, .dsi-palette-hex:focus-visible, .dsi-palette-reset:focus-visible {
  outline: 2px solid var(--dsw-alias-focus-border, #7DD3FC); outline-offset: 2px;
}
.dsi-palette-input-hint { margin: 7px 0 0; color: var(--dsw-alias-label-secondary, #8695AB); font-size: 10px; line-height: 1.45; }
.dsi-palette-reset { align-self: flex-start; max-width: 100%; }

/* ------------------------------------------------------------- overlay */

.dsi-overlay {
  position: fixed; inset: 0; z-index: 60;
  background: #02040A;
  pointer-events: auto;
  animation: dsi-overlay-in .24s ease both;
}
.dsi-overlay[data-leaving="true"] { animation: dsi-overlay-out .32s ease both; }
.dsi-stage { position: absolute; inset: 0; }
.dsi-stage canvas { display: block; width: 100%; height: 100%; }
.dsi-overlay-meta {
  position: absolute; left: 22px; bottom: 24px; display: flex; flex-direction: column; gap: 3px;
  color: #9EC9E8; font-size: 11px; letter-spacing: .06em; text-transform: uppercase;
  pointer-events: none;
}
.dsi-overlay-phase { color: #E6F4FF; font-weight: 600; letter-spacing: .08em; }
.dsi-overlay-hint { color: rgba(158, 201, 232, .62); font-size: 10px; letter-spacing: .04em; text-transform: none; }
/* Bottom-centre, not bottom-right: the shell.overlay slot creates its own
   stacking context, so floating widgets (the whale mascot at z-index 9999)
   stay above this overlay and would swallow a corner-anchored pill. */
.dsi-skip {
  position: absolute; left: 50%; transform: translateX(-50%); bottom: 22px;
  appearance: none; cursor: pointer; border-radius: 999px; padding: 7px 13px;
  white-space: nowrap;
  font-size: 11px; font-weight: 600; letter-spacing: .04em;
  color: #CFE8FA; background: rgba(6, 14, 28, .55);
  border: 1px solid rgba(125, 211, 252, .32);
  backdrop-filter: blur(8px);
  transition: background .16s ease, border-color .16s ease;
}
.dsi-skip:hover { background: rgba(14, 32, 58, .82); border-color: rgba(125, 211, 252, .62); }
.dsi-overlay-loading {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
  color: #8FB6DA; font-size: 12px; letter-spacing: .14em; text-transform: uppercase;
}
.dsi-overlay-loading::after {
  content: ""; width: 220px; height: 1px; margin-left: 12px;
  background: linear-gradient(90deg, rgba(56,189,248,.9), rgba(77,107,254,0));
  animation: dsi-pulse 1.1s ease-in-out infinite;
}

/* ---------------------------------------------------------- boot curtain
   Appended straight to <body>: it must sit above the app root and above
   floating widgets, because it is replacing the official boot card, not
   decorating the workspace. */
.dsi-boot { z-index: 2147483000; background: #02040A; }
.dsi-boot-copy { bottom: 34px; }
.dsi-boot .dsi-overlay-phase { font-size: 11.5px; }
.dsi-boot .dsi-skip { bottom: 18px; }

@keyframes dsi-overlay-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes dsi-overlay-out { from { opacity: 1; } to { opacity: 0; } }
@keyframes dsi-pulse { 0%, 100% { opacity: .35; } 50% { opacity: 1; } }

@media (prefers-reduced-motion: reduce) {
  .dsi-card, .dsi-switch, .dsi-switch::after, .dsi-btn, .dsi-palette-preset { transition: none; }
  .dsi-overlay-loading::after { animation: none; }
}
`;