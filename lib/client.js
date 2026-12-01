/* dsh-deepsea-intro — built client bundle. Do not edit by hand; run "pnpm build". */
window.__ModuleLoader__.load({
  id: "dsh-deepsea-intro",
  factory(require) {
    "use strict";
    var module = { exports: {} };
    var exports = module.exports;
var _d=Object.create;var vs=Object.defineProperty;var vd=Object.getOwnPropertyDescriptor;var bd=Object.getOwnPropertyNames;var Md=Object.getPrototypeOf,Sd=Object.prototype.hasOwnProperty;var wd=(i,e)=>{for(var t in e)vs(i,t,{get:e[t],enumerable:!0})},Dc=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of bd(e))!Sd.call(i,r)&&r!==t&&vs(i,r,{get:()=>e[r],enumerable:!(n=vd(e,r))||n.enumerable});return i};var Lo=(i,e,t)=>(t=i!=null?_d(Md(i)):{},Dc(e||!i||!i.__esModule?vs(t,"default",{value:i,enumerable:!0}):t,i)),Ed=i=>Dc(vs({},"__esModule",{value:!0}),i);var my={};wd(my,{apply:()=>py,inject:()=>fy});module.exports=Ed(my);var hS=require("react");var No=`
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
`;var It=Lo(require("react"),1);var Fi=Object.freeze([{id:"nebula",title:"Deep-sea nebula",subtitle:"12,000 GPU particles \xB7 curl noise \xB7 spiral assembly",description:"A classic midnight nebula: curl noise breathes for 0.8s, the school spirals into the whale, then a scan band and a camera fly-through hand the screen over.",duration:3.2,accent:"#4D6BFE",accentSoft:"#38BDF8",tech:"WebGL \xB7 Three.js \xB7 ShaderMaterial",preview:"preview-nebula.gif",still:"still-nebula.png"},{id:"nebula-plus",title:"Abyssal awakening",subtitle:"Signature \xB7 18,000 GPU particles \xB7 luminous camera dive",description:"Two deep-water currents fold through one another. A pulse wakes the whale before the camera crosses its three-dimensional wake.",duration:4.6,signature:!0,accent:"#6979FF",accentSoft:"#69E7FF",tech:"WebGL \xB7 cinematic particle shader",preview:"preview-nebula-plus.gif",still:"still-nebula-plus.png"},{id:"sonar",title:"Whale song",subtitle:"2 sonar fronts \xB7 wave-lit constellation \xB7 bubbles",description:"Dormant points wait in the dark. Two sonar rings sweep outward, lighting the whale only where the wavefront passes, while bubbles and link text establish the dive.",duration:4.4,hold:!0,holdUntil:2.6,accent:"#22D3EE",accentSoft:"#67F5ED",tech:"Canvas2D \xB7 wavefield reveal",preview:"preview-sonar.gif",still:"still-sonar.png"},{id:"sonar-plus",title:"Echo of the deep",subtitle:"Signature \xB7 dual pulse \xB7 elliptical echo field",description:"Two weighted sonar pulses carve the whale out of darkness, answer with a warm-white echo, then fold its signal back into the deep.",duration:4.8,hold:!0,holdUntil:3.5,signature:!0,accent:"#2DD4BF",accentSoft:"#D7FFF3",tech:"Canvas2D \xB7 cinematic wavefield",preview:"preview-sonar-plus.gif",still:"still-sonar-plus.png"},{id:"synapse",title:"Neural tide",subtitle:"3,000 points \xB7 150 core nodes \xB7 proximity plexus",description:"A plexus converges out of scattered signals: nearby points link into a living mesh, 150 core nodes flare along the spine, then the whale dissolves into rising dust.",duration:3.4,accent:"#818CF8",accentSoft:"#38BDF8",tech:"Canvas2D \xB7 SpatialGrid plexus",preview:"preview-synapse.gif",still:"still-synapse.png"},{id:"synapse-plus",title:"Living constellation",subtitle:"Signature \xB7 travelling impulses \xB7 one luminous heartbeat",description:"Electric paths learn the whale. Signals race along its spine, a violet-cyan heartbeat blooms, and the plexus opens into constellations.",duration:4.4,signature:!0,accent:"#A78BFA",accentSoft:"#67E8F9",tech:"Canvas2D \xB7 routed neural impulses",preview:"preview-synapse-plus.gif",still:"still-synapse-plus.png"},{id:"lite",title:"Quiet current",subtitle:"2,500 points \xB7 3 glow sprites \xB7 springs \xB7 no dependencies",description:"The dependency-free cut: three pre-rendered glow sprites, lighter blending and spring physics. Built for low-power machines and the WebGL fallback path.",duration:3,accent:"#38BDF8",accentSoft:"#A5D8FF",tech:"Canvas2D \xB7 zero dependencies",preview:"preview-lite.gif",still:"still-lite.png"},{id:"lite-plus",title:"Moonlit bloom",subtitle:"Signature \xB7 silver currents \xB7 ascending light ribbons",description:"Silver currents and luminous plankton weave a moonlit whale. A soft breath of light sweeps through it before it rises as ribbons.",duration:4.2,signature:!0,accent:"#B5E1DF",accentSoft:"#F4FDFF",tech:"Canvas2D \xB7 zero dependencies",preview:"preview-lite-plus.gif",still:"still-lite-plus.png"},{id:"event-horizon",title:"Singularity",subtitle:"Origin \xB7 15,000 GPU particles \xB7 accretion disk \xB7 redshift exit",description:"A black hole wakes. Orbiting matter ignites into an accretion disk, gravity remembers the whale, and the shape crosses the horizon as its light redshifts away.",duration:4.8,origin:!0,accent:"#B07CFF",accentSoft:"#FF6A3D",tech:"WebGL \xB7 gravitational particle shader",preview:"preview-event-horizon.gif",still:"still-event-horizon.png"},{id:"ink-wash",title:"Ink tide",subtitle:"Origin \xB7 sumi-e bleed \xB7 flying-white edges \xB7 breathing ink",description:"One brush stroke bleeds into wet paper. The ink migrates into a whale with dry-brush edges, the painting breathes once as the paper warms, then it lifts off as mist.",duration:4.4,origin:!0,accent:"#D9CDB8",accentSoft:"#C8401F",tech:"Canvas2D \xB7 zero dependencies",preview:"preview-ink-wash.gif",still:"still-ink-wash.png"},{id:"aurora-loom",title:"Aurora loom",subtitle:"Origin \xB7 warp curtains \xB7 weft shuttles \xB7 solar-wind unravel",description:"The polar sky becomes a loom: aurora warp threads sway, light shuttles cross them, and the knots weave a whale before a solar wind unravels it upward.",duration:4.6,origin:!0,accent:"#34D399",accentSoft:"#8B5CF6",tech:"Canvas2D \xB7 zero dependencies",preview:"preview-aurora-loom.gif",still:"still-aurora-loom.png"},{id:"ember-forge",title:"Ember forge",subtitle:"Origin \xB7 rising sparks \xB7 shockwave forging \xB7 white-hot to ash",description:"Sparks climb from a furnace line. An unseen hammer strike sends a shockwave that forges the whale bottom-up; it cools white-hot to ember, then crumbles to ash.",duration:4.2,origin:!0,accent:"#FF7A1A",accentSoft:"#FFC24D",tech:"Canvas2D \xB7 zero dependencies",preview:"preview-ember-forge.gif",still:"still-ember-forge.png"}]),Uo="nebula";function hi(i){return Fi.find(e=>e.id===i)||Fi[0]}var Td="/dsh-deepsea-intro/assets";function Lc(i){return`${Td}/${encodeURIComponent(i)}`}function Nc(i){let e=Number(i&&i.duration)>0?Number(i.duration):3,t=i&&i.hold&&Number(i.holdUntil)>0?Math.min(Number(i.holdUntil),e*.9):null;return Math.min(e-.15,t===null?e*.65:t)}function bs(i){let e=Number(i&&i.duration)>0?Number(i.duration):3;return i&&i.hold&&Number(i.holdUntil)>0?Math.min(Math.max(.4,Number(i.holdUntil)),e):e}var Fo=1/60;function Ms(i,e){let t=Math.max(Fo,Number(e)||0);for(let n=Fo;n<t;n+=Fo)i.render(n,null);return i.render(t,null),t}var Oo=new Set;function Fc(i){return typeof i!="function"?()=>{}:(Oo.add(i),()=>Oo.delete(i))}function Uc(i){for(let e of[...Oo])try{e(i)}catch(t){typeof console<"u"&&console.error("[deepsea-intro] listener failed",t)}}var Mn=["background","primary","secondary","accent"],Dr=[{id:"original"},{id:"ocean",background:"#020617",primary:"#38BDF8",secondary:"#6366F1",accent:"#E0F2FE"},{id:"violet",background:"#0F0720",primary:"#C084FC",secondary:"#7C3AED",accent:"#F5D0FE"},{id:"sunset",background:"#180906",primary:"#FB7185",secondary:"#F59E0B",accent:"#FFEDD5"},{id:"forest",background:"#03130D",primary:"#34D399",secondary:"#14B8A6",accent:"#D1FAE5"},{id:"candy",background:"#16081C",primary:"#F472B6",secondary:"#A78BFA",accent:"#FCE7F3"},{id:"mono",background:"#080A0C",primary:"#F8FAFC",secondary:"#94A3B8",accent:"#FFFFFF"}],Oc={nebula:{background:"#020617",primary:"#38BDF8",secondary:"#4D6BFE",accent:"#E0F2FE"},sonar:{background:"#020617",primary:"#38BDF8",secondary:"#818CF8",accent:"#BAE6FD"},synapse:{background:"#020617",primary:"#22D3EE",secondary:"#818CF8",accent:"#F0ABFC"},lite:{background:"#020617",primary:"#60A5FA",secondary:"#38BDF8",accent:"#DBEAFE"},"nebula-plus":{background:"#030712",primary:"#38BDF8",secondary:"#8B5CF6",accent:"#F0ABFC"},"sonar-plus":{background:"#020617",primary:"#2DD4BF",secondary:"#818CF8",accent:"#CFFAFE"},"synapse-plus":{background:"#020617",primary:"#22D3EE",secondary:"#A78BFA",accent:"#F5D0FE"},"lite-plus":{background:"#050816",primary:"#93C5FD",secondary:"#C4B5FD",accent:"#E0E7FF"},"event-horizon":{background:"#000000",primary:"#D94D29",secondary:"#4C1F9E",accent:"#FFF7EB"},"ink-wash":{background:"#F5F0E8",primary:"#1A1A1A",secondary:"#6B7280",accent:"#C8432B"},"aurora-loom":{background:"#020608",primary:"#34D399",secondary:"#2DD4BF",accent:"#8B5CF6"},"ember-forge":{background:"#070403",primary:"#F59E0B",secondary:"#EF4444",accent:"#FDE68A"}},Ad=/^#[0-9a-f]{6}$/i,Cd=/^#([0-9a-f])([0-9a-f])([0-9a-f])$/i;function Ui(i,e="#000000"){if(typeof i!="string")return e;let t=i.trim().match(Cd);if(t)return`#${t.slice(1).map(r=>r+r).join("")}`.toUpperCase();let n=i.trim().toUpperCase();return Ad.test(n)?n:e}function Bc(i){return{preset:"original",...Oc[i]||Oc.nebula}}function Ss(i,e){let t=Bc(i);if(!e||typeof e!="object"||Array.isArray(e))return t;let n=Dr.some(r=>r.id===e.preset)?e.preset:"custom";if(n!=="custom"){let r=n==="original"?t:Dr.find(s=>s.id===n);return{preset:n,...Object.fromEntries(Mn.map(s=>[s,Ui(e[s],r[s])]))}}return{preset:n,...Object.fromEntries(Mn.map(r=>[r,Ui(e[r],t[r])]))}}function Bo(i,e){let t=Dr.find(r=>r.id===e),n=e==="original"||!t?Bc(i):t;return Ss(i,{...n,preset:t?e:"original"})}function Vn(i){let e=Ui(i).slice(1);return[0,2,4].map(t=>Number.parseInt(e.slice(t,t+2),16)/255)}function me(i,e=1){let[t,n,r]=Vn(i).map(s=>Math.round(s*255));return`rgba(${t}, ${n}, ${r}, ${Math.max(0,Math.min(1,Number(e)||0))})`}function ze(i,e,t=.5){let n=Math.max(0,Math.min(1,Number(t)||0)),r=Vn(i),s=Vn(e);return`#${r.map((a,o)=>Math.round((a+(s[o]-a)*n)*255).toString(16).padStart(2,"0")).join("")}`.toUpperCase()}function at(i,e){let t=Ss(i,e);return{...t,rgb:Object.fromEntries(Mn.map(n=>[n,Vn(t[n])])),backgroundDeep:ze(t.background,"#000000",.55),highlight:ze(t.accent,"#FFFFFF",.45),primarySoft:ze(t.primary,t.accent,.45),secondarySoft:ze(t.secondary,t.accent,.45)}}var kc="dsh-deepsea-intro:settings:v1";var Rd=Object.freeze({mode:Uo,showOnColdStart:!0,reducedMotion:"auto",particleScale:1,palettes:{}});function zc(i){try{let e=typeof window<"u"?window[i]:void 0;if(!e)return null;let t="__dsh_deepsea_probe__";return e.setItem(t,"1"),e.removeItem(t),e}catch{return null}}function ui(){let i={...Rd},e=zc("localStorage");if(!e)return i;try{let t=e.getItem(kc);if(!t)return i;let n=JSON.parse(t);return!n||typeof n!="object"?i:Hc(n)}catch{return i}}function Hc(i={}){let e=i&&typeof i=="object"&&!Array.isArray(i)?i:{},t=new Set(Fi.map(o=>o.id)),n=t.has(e.mode)?e.mode:Uo,r=Number(e.particleScale),s={},a=e.palettes;if(a&&typeof a=="object"&&!Array.isArray(a))for(let o of t){if(!Object.prototype.hasOwnProperty.call(a,o))continue;let c=a[o];!c||typeof c!="object"||Array.isArray(c)||(s[o]=Ss(o,c))}return{mode:n,showOnColdStart:e.showOnColdStart!==!1,reducedMotion:e.reducedMotion===!0||e.reducedMotion===!1?e.reducedMotion:"auto",particleScale:Number.isFinite(r)?Math.min(2,Math.max(.4,r)):1,palettes:s}}function Vc(i){let e=Hc(i),t=zc("localStorage");if(t)try{t.setItem(kc,JSON.stringify(e))}catch(n){}return e}function Oi(i){return i===!0}function Tt(i=1){let e=Number(i)>>>0||1;return function(){e+=1831565813;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function oe(i,e,t){return Math.max(e,Math.min(t,i))}function we(i,e,t){if(i===e)return t<i?0:1;let n=oe((t-i)/(e-i),0,1);return n*n*(3-2*n)}function Qe(i){let e=oe(i,0,1);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}function yt(i){return 1-Math.pow(1-oe(i,0,1),3)}function Ut(i,e,t=100,n=10){let r=oe(Number.isFinite(e)?e:0,0,.05);return i.vx+=((i.tx-i.x)*t-i.vx*n)*r,i.vy+=((i.ty-i.y)*t-i.vy*n)*r,i.x+=i.vx*r,i.y+=i.vy*r,i}var ko=.55,Id=.6,Pd=.9,Dd=12;function ws(i={}){let{canvas:e,meta:t}=i,n=i.renderer,r=!!i.reducedMotion,s=typeof i.onEnd=="function"?i.onEnd:()=>{},a=typeof i.onPhase=="function"?i.onPhase:()=>{},o=!!i.gate,c=Number(t&&t.duration)>0?Number(t.duration):3,l=oe(Number(t&&t.holdUntil)>0?Number(t.holdUntil):c*.8,.2,c),h=!!(t&&t.hold),f=o?oe(Number(i.holdAt)>0?Number(i.holdAt):Math.max(l,c*.7),.2,c):l,u=Number(i.minVisible)>0?Number(i.minVisible):Pd,p=Number(i.maxWait)>0?Number(i.maxWait):Dd,g=o?oe(Number(i.timeOffset)||0,0,f-.2):0,x=0,m=!1,d=!1,b=null,T=0,w=0,R=0,N=!1,F=!1,G=null,y=0,_=0,D=0,H=null,O=!1,P="",A=null,L=[],q={x:0,y:0,active:!1},U=()=>typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now();function C(){let ne=e.parentElement||e,he=Math.max(1,Math.round(ne.clientWidth||e.clientWidth||640)),ue=Math.max(1,Math.round(ne.clientHeight||e.clientHeight||360)),Re=oe(typeof window<"u"&&window.devicePixelRatio||1,1,2.5);return{cssWidth:he,cssHeight:ue,dpr:Re}}function V(){try{let{cssWidth:ne,cssHeight:he,dpr:ue}=C();n.resize(ne,he,ue)}catch(ne){typeof console<"u"&&console.error("[deepsea-intro] resize failed",ne)}}function z(ne){if(!(!ne||ne===P)){P=ne;try{a(P)}catch(he){}}}function X(ne,he=!1){if(!(G!=null||F)){if(G=R,y=_,he){D=0,ce();return}try{D=Number(n.finish(ne))||ko}catch(ue){D=ko,typeof console<"u"&&console.error("[deepsea-intro] finish failed",ue)}D>.05||(D=ko)}}function te(){return!h||H==null?c:oe(Math.max(l,Math.min(H,c)),l,c+Id)}function ce(){if(!O){O=!0,N=!1,x&&cancelAnimationFrame(x),x=0;try{s()}catch(ne){typeof console<"u"&&console.error("[deepsea-intro] onEnd failed",ne)}}}function E(ne){if(F)return;let he=Math.max(0,(ne-T)/1e3);if(_=he,o?R=G==null?Math.min(g+he,f):G+Math.max(0,he-y):R=he,w=R,G==null)if(o){let ue=b!=null,Re=he>=f;(he>=p||ue&&Re&&he>=u)&&X(null)}else R>=te()&&X(null);try{n.render(R,q),z(n.getPhase(R))}catch(ue){typeof console<"u"&&console.error("[deepsea-intro] render failed",ue),ce();return}if(G!=null&&R>=G+D){ce();return}x=requestAnimationFrame(E)}function B(ne){if(F||!ne)return;let he=e.getBoundingClientRect?e.getBoundingClientRect():null;he&&(q={x:ne.clientX-he.left,y:ne.clientY-he.top,active:!0})}function k(){q={x:q.x,y:q.y,active:!1}}function re(ne){F||!ne||(ne.key==="Escape"||ne.key==="Esc")&&(ne.preventDefault(),M())}function Z(){typeof window>"u"||(window.addEventListener("pointermove",B,{passive:!0}),window.addEventListener("pointerdown",B,{passive:!0}),window.addEventListener("blur",k),window.addEventListener("keydown",re),window.addEventListener("resize",V),typeof ResizeObserver=="function"&&e.parentElement&&(A=new ResizeObserver(V),A.observe(e.parentElement)))}function W(){if(!(typeof window>"u")&&(window.removeEventListener("pointermove",B),window.removeEventListener("pointerdown",B),window.removeEventListener("blur",k),window.removeEventListener("keydown",re),window.removeEventListener("resize",V),A)){try{A.disconnect()}catch(ne){}A=null}}function j(){if(!(N||F)){if(N=!0,m=!0,T=U(),w=0,d&&(b=0),r){let ne=Nc(t);try{V(),Ms(n,ne),z(n.getPhase(ne))}catch(he){typeof console<"u"&&console.error("[deepsea-intro] static render failed",he)}if(o){d?ce():L.push(setTimeout(()=>{F||ce()},p*1e3));return}L.push(setTimeout(()=>{F||ce()},900));return}Z(),V(),x=requestAnimationFrame(E)}}function fe(){if(H==null&&(H=Math.max(R,0)),!!o){if(!m){d=!0;return}if(r){ce();return}b==null&&(b=Math.max(0,(U()-T)/1e3))}}function M(){if(!(F||O)){if(r){ce();return}X(null,!0)}}function ee(){if(!F){F=!0,N=!1,x&&cancelAnimationFrame(x),x=0;for(let ne of L)clearTimeout(ne);L=[],W();try{n&&typeof n.dispose=="function"&&n.dispose()}catch(ne){}}}return{start:j,skip:M,finishLoading:fe,destroy:ee,getSeconds:()=>w,getPointer:()=>q,isRunning:()=>N,swapRenderer(ne){if(!(F||!ne)){try{n.destroy?.()}catch{}n=ne,V()}}}}var Ts={width:24,height:18},Ho="M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746V14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z";function Ld(){return`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="18" viewBox="0 0 24 18" fill="none"><path d="${Ho}" fill="#FFFFFF"/></svg>`}function Nd(){return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(Ld())}`}function Vo(i=1200,e=7){let t=e>>>0||1,n=()=>(t=t*1664525+1013904223>>>0,t/4294967296),r=[];for(;r.length<i;)if(r.length%5!==0){let a=n()*Math.PI*2,o=Math.sqrt(n()),c=9.9+Math.cos(a)*7.4*o,l=9.4-Math.sin(a)*4.3*o;if(c<1.1||c>19.4||l<3.6||l>15.4)continue;r.push({x:c,y:l,edge:o>.92?1:0})}else{let a=n(),o=15.6+a*7.1,c=5.2-a*4.3+(n()-.5)*1.4;if(o>23.2||c<.5)continue;r.push({x:o,y:c,edge:1})}return r}function Fd(i,e,t,n=12e3,r=7){let s=i&&i.data;if(!s||!e||!t)return Vo(n,r);let a=e*t,o=new Float64Array(a),c=(p,g)=>{let x=p<0?0:p>=e?e-1:p,m=g<0?0:g>=t?t-1:g;return s[(m*e+x)*4+3]},l=0;for(let p=0;p<t;p+=1)for(let g=0;g<e;g+=1){let x=c(g,p);if(x>6){let m=(Math.abs(x-c(g+1,p))+Math.abs(x-c(g-1,p))+Math.abs(x-c(g,p+1))+Math.abs(x-c(g,p-1)))/255;l+=x/255*(1+Math.min(m,1)*.45)}o[p*e+g]=l}if(l<=0)return Vo(n,r);let h=r>>>0||1,f=()=>(h=h*1664525+1013904223>>>0,h/4294967296),u=new Array(n);for(let p=0;p<n;p+=1){let g=f()*l,x=0,m=a-1;for(;x<m;){let R=x+m>>1;o[R]<g?x=R+1:m=R}let d=x%e,b=x/e|0,T=c(d,b),w=Math.abs(T-c(d+1,b))+Math.abs(T-c(d,b+1))>40?1:0;u[p]={x:(d+.5+(f()-.5))/e*Ts.width,y:(b+.5+(f()-.5))/t*Ts.height,edge:w}}return u}var Es=null,Gc="";async function Bi(i={}){let e=i.count??12e3,t=i.seed??7,n=`${e}:${t}`;if(Es&&Gc===n)return Es;let r=()=>({...Ts,path:Ho,source:"fallback",points:Vo(e,t)});if(typeof document>"u"||typeof Image>"u")return r();try{let o=new Image;o.decoding="async";let c=new Promise((p,g)=>{o.onload=()=>p(),o.onerror=()=>g(new Error("whale svg failed to load"))});o.src=Nd(),await c;let l=document.createElement("canvas");l.width=480,l.height=360;let h=l.getContext("2d",{willReadFrequently:!0});if(!h)return r();h.clearRect(0,0,480,360),h.drawImage(o,0,0,480,360);let f=h.getImageData(0,0,480,360),u=Fd(f,480,360,e,t);return Es={...Ts,path:Ho,source:"svg",points:u},Gc=n,Es}catch{return r()}}function rt(i,e=64){if(typeof document>"u")return{width:e,height:e,color:i,isGlowSprite:!0};let t=document.createElement("canvas");t.width=e,t.height=e;let n=t.getContext("2d");if(!n)return{width:e,height:e,color:i,isGlowSprite:!0};let r=e/2,s=n.createRadialGradient(r,r,0,r,r,r);return s.addColorStop(0,i),s.addColorStop(.18,i),s.addColorStop(.42,zo(i,.55)),s.addColorStop(.72,zo(i,.12)),s.addColorStop(1,zo(i,0)),n.fillStyle=s,n.fillRect(0,0,e,e),t}function zo(i,e){let t=String(i||"").replace("#",""),n=t.length===3?t.replace(/(.)/g,"$1$1"):t,r=parseInt(n.slice(0,2),16)||0,s=parseInt(n.slice(2,4),16)||0,a=parseInt(n.slice(4,6),16)||0;return`rgba(${r}, ${s}, ${a}, ${e})`}var Wc="dsh-deepsea-intro",Go={"zh-CN":{"panel.title":"\u6DF1\u6D77\u5F00\u573A","panel.subtitle":"\u66FF\u6362 DSH \u542F\u52A8\u52A0\u8F7D\u9762\u677F\uFF1B\u5373\u4F7F\u5DE5\u4F5C\u533A\u5DF2\u5C31\u7EEA\uFF0C\u4E5F\u4F1A\u5B8C\u6574\u64AD\u653E\u52A8\u753B\u3002","panel.live":"\u5B9E\u65F6\u9884\u89C8","panel.still":"\u9759\u5E27","panel.liveHint":"\u79FB\u52A8\u6307\u9488\u53EF\u6270\u52A8\u7C92\u5B50\uFF1B\u8FD9\u91CC\u662F\u771F\u5B9E\u6E32\u67D3\u5668\uFF0C\u4E0D\u662F\u5F55\u50CF\u3002","panel.gallery":"\u6A21\u5F0F\u56FE\u5E93","panel.galleryHint":"4 \u4E2A\u539F\u7248\u30014 \u4E2A Signature \u91CD\u6784\u7248\u4E0E 4 \u4E2A Origin \u5168\u65B0\u521B\u4F5C\uFF1B\u52A8\u56FE\u5747\u6765\u81EA\u771F\u5B9E\u6E32\u67D3\u7684\u9010\u5E27\u5F55\u5236\u3002","panel.play":"\u64AD\u653E","panel.setDefault":"\u8BBE\u4E3A\u9ED8\u8BA4","panel.active":"\u9ED8\u8BA4\u6A21\u5F0F","panel.coldStart":"\u5F00\u673A\u52A8\u753B","panel.bootNote":"\u5F00\u673A\u52A8\u753B\u59CB\u7EC8\u5B8C\u6574\u64AD\u653E\u540E\u624D\u8FDB\u5165\u5DE5\u4F5C\u533A\uFF1B\u4EC5\u201C\u59CB\u7EC8\u5F00\u542F\u201D\u51CF\u5C11\u52A8\u6001\u6548\u679C\u65F6\u663E\u793A\u9759\u5E27\u3002","panel.reducedMotion":"\u51CF\u5C11\u52A8\u6001\u6548\u679C","panel.reducedAuto":"\u8DDF\u968F\u7CFB\u7EDF","panel.reducedOn":"\u59CB\u7EC8\u5F00\u542F","panel.reducedOff":"\u59CB\u7EC8\u5173\u95ED","panel.density":"\u7C92\u5B50\u5BC6\u5EA6","panel.skipHint":"\u52A0\u8F7D\u4E2D\u6309 Esc \u6216\u70B9\u51FB\u4EFB\u610F\u4F4D\u7F6E\u53EF\u8DF3\u8FC7\uFF1B\u8DF3\u8FC7\u540E\u76F4\u63A5\u8FDB\u5165\u5DE5\u4F5C\u533A\u3002","panel.previewUnavailable":"\u52A8\u56FE\u5C1A\u672A\u751F\u6210","panel.previewUnavailableHint":"\u8FD0\u884C pnpm preview:capture \u751F\u6210\u771F\u5B9E\u5F55\u5236\u3002","panel.mode":"\u6A21\u5F0F","palette.title":"\u52A8\u753B\u8C03\u8272\u76D8","palette.hint":"\u4E3A\u5F53\u524D\u52A8\u753B\u9009\u62E9\u9884\u8BBE\uFF0C\u6216\u81EA\u5B9A\u4E49\u56DB\u4E2A\u8272\u53F7\uFF1B\u9884\u89C8\u3001\u542F\u52A8\u4E0E\u624B\u52A8\u64AD\u653E\u5171\u7528\u3002","palette.presets":"\u8C03\u8272\u76D8\u9884\u8BBE","palette.custom":"\u81EA\u5B9A\u4E49","palette.customColors":"\u81EA\u5B9A\u4E49\u8272\u53F7","palette.colorPicker":"\u989C\u8272\u9009\u62E9\u5668","palette.hexHint":"\u8F93\u5165 #RGB \u6216 #RRGGBB\uFF0C\u6309 Enter \u6216\u5931\u7126\u63D0\u4EA4\uFF1B\u975E\u6CD5\u503C\u4F1A\u81EA\u52A8\u6062\u590D\u3002","palette.reset":"\u91CD\u7F6E\u5F53\u524D\u52A8\u753B\u539F\u8272","palette.preset.original":"\u539F\u8272","palette.preset.ocean":"\u6D77\u6D0B","palette.preset.violet":"\u7D2B\u7F57\u5170","palette.preset.sunset":"\u843D\u65E5","palette.preset.forest":"\u68EE\u6797","palette.preset.candy":"\u7CD6\u679C","palette.preset.mono":"\u5355\u8272","palette.slot.background":"\u80CC\u666F","palette.slot.primary":"\u4E3B\u8272","palette.slot.secondary":"\u8F85\u8272","palette.slot.accent":"\u5F3A\u8C03\u8272","overlay.skip":"\u8DF3\u8FC7 \xB7 Esc","overlay.loading":"\u6B63\u5728\u4E0B\u6F5C\u2026","boot.phase":"\u6B63\u5728\u5524\u9192\u5DE5\u4F5C\u533A","boot.waking":"\u5DE5\u4F5C\u533A\u5373\u5C06\u5C31\u7EEA\u2026","overlay.hint":"\u6309 Esc \u6216\u70B9\u51FB\u8DF3\u8FC7","overlay.phase":"\u9636\u6BB5"},en:{"panel.title":"Deep-sea intro","panel.subtitle":"Replaces the DSH boot panel and plays the full opening, even after the workspace is ready.","panel.live":"Live preview","panel.still":"Still frame","panel.liveHint":"Move the pointer to disturb the particles; this is the real renderer, not a recording.","panel.gallery":"Demo recordings","panel.galleryHint":"Four classics, four Signature reimaginings and four original Origin creations, captured frame by frame from the real renderers.","panel.play":"Play","panel.setDefault":"Set default","panel.active":"Default","panel.coldStart":"Launch animation","panel.bootNote":"The launch opening always plays in full before revealing the workspace. A static poster is used only when reduced motion is explicitly always on.","panel.reducedMotion":"Reduced motion","panel.reducedAuto":"Follow system","panel.reducedOn":"Always on","panel.reducedOff":"Always off","panel.density":"Particle density","panel.skipHint":"During launch, Esc or click skips straight into the workspace.","panel.previewUnavailable":"Recording not captured yet","panel.previewUnavailableHint":"Run pnpm preview:capture to record the real render.","panel.mode":"Mode","palette.title":"Animation palette","palette.hint":"Choose a preset or four custom colours for this animation, shared by preview, launch and manual playback.","palette.presets":"Palette presets","palette.custom":"Custom","palette.customColors":"Custom colours","palette.colorPicker":"colour picker","palette.hexHint":"Enter #RGB or #RRGGBB, then press Enter or leave the field. Invalid values are restored.","palette.reset":"Reset this animation to its original colours","palette.preset.original":"Original","palette.preset.ocean":"Ocean","palette.preset.violet":"Violet","palette.preset.sunset":"Sunset","palette.preset.forest":"Forest","palette.preset.candy":"Candy","palette.preset.mono":"Mono","palette.slot.background":"Background","palette.slot.primary":"Primary","palette.slot.secondary":"Secondary","palette.slot.accent":"Accent","overlay.skip":"Skip \xB7 Esc","overlay.loading":"Descending\u2026","boot.phase":"Waking the workspace","boot.waking":"Workspace almost ready\u2026","overlay.hint":"Esc or click to skip","overlay.phase":"Phase"}};function Xc(){try{let i=typeof document<"u"&&document.documentElement.lang||"";return i?i.toLowerCase().startsWith("zh")?"zh-CN":"en":(typeof navigator<"u"&&navigator.language||"").toLowerCase().startsWith("zh")?"zh-CN":"en"}catch{return"zh-CN"}}function Ud(i,e=Xc()){return(Go[e]||Go["zh-CN"])[i]??Go.en[i]??i}function Gn(i){let e=i||Xc();return t=>Ud(t,e)}var uh=0,vl=1,dh=2;var bl=1,fh=2,gn=3,Rn=0,Ot=1,Ht=2,Nn=0,yi=1,Kt=2,Ml=3,Sl=4,ph=5,Qn=100,mh=101,gh=102,xh=103,yh=104,_h=200,vh=201,bh=202,Mh=203,$s=204,Zs=205,Sh=206,wh=207,Eh=208,Th=209,Ah=210,Ch=211,Rh=212,Ih=213,Ph=214,ya=0,_a=1,va=2,_i=3,ba=4,Ma=5,Sa=6,wa=7,wl=0,Dh=1,Lh=2,Fn=0,Nh=1,Fh=2,Uh=3,Oh=4,Bh=5,kh=6,zh=7;var El=300,Si=301,wi=302,Ea=303,Ta=304,es=306,Js=1e3,Kn=1001,Ks=1002,rn=1003,Hh=1004;var ts=1005;var hn=1006,Aa=1007;var ii=1008;var xn=1009,Tl=1010,Al=1011,rr=1012,Ca=1013,ri=1014,yn=1015,sr=1016,Ra=1017,Ia=1018,ar=1020,Cl=35902,Rl=35899,Il=1021,Pl=1022,sn=1023,Qi=1026,or=1027,Dl=1028,Pa=1029,Ll=1030,Da=1031;var La=1033,ns=33776,is=33777,rs=33778,ss=33779,Na=35840,Fa=35841,Ua=35842,Oa=35843,Ba=36196,ka=37492,za=37496,Ha=37808,Va=37809,Ga=37810,Wa=37811,Xa=37812,qa=37813,Ya=37814,$a=37815,Za=37816,Ja=37817,Ka=37818,Qa=37819,ja=37820,eo=37821,to=36492,no=36494,io=36495,ro=36283,so=36284,ao=36285,oo=36286;var Br=2300,Qs=2301,Ys=2302,fl=2400,pl=2401,ml=2402;var Vh=3200,Gh=3201;var Wh=0,Xh=1,Un="",qt="srgb",vi="srgb-linear",kr="linear",lt="srgb";var gi=7680;var gl=519,qh=512,Yh=513,$h=514,Nl=515,Zh=516,Jh=517,Kh=518,Qh=519,xl=35044;var Fl="300 es",cn=2e3,zr=2001;var In=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wo=Math.PI/180,js=180/Math.PI;function as(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pt[i&255]+Pt[i>>8&255]+Pt[i>>16&255]+Pt[i>>24&255]+"-"+Pt[e&255]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[n&255]+Pt[n>>8&255]+Pt[n>>16&255]+Pt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Od(i,e){return(i%e+e)%e}function Xo(i,e,t){return(1-t)*i+t*e}function Lr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function kt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ke=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],h=n[r+2],f=n[r+3],u=s[a+0],p=s[a+1],g=s[a+2],x=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(f!==x||c!==u||l!==p||h!==g){let m=1-o,d=c*u+l*p+h*g+f*x,b=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){let R=Math.sqrt(T),N=Math.atan2(R,d*b);m=Math.sin(m*N)/R,o=Math.sin(o*N)/R}let w=o*b;if(c=c*m+u*w,l=l*m+p*w,h=h*m+g*w,f=f*m+x*w,m===1-o){let R=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=R,l*=R,h*=R,f*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],h=n[r+3],f=s[a],u=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+h*f+c*p-l*u,e[t+1]=c*g+h*u+l*f-o*p,e[t+2]=l*g+h*p+o*u-c*f,e[t+3]=h*g-o*f-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(r/2),f=o(s/2),u=c(n/2),p=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"YZX":this._x=u*h*f+l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f-u*p*g;break;case"XZY":this._x=u*h*f-l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-r*o,this._w=a*h-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=r*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),h=2*(o*t-s*r),f=2*(s*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-s*f,this.z=r+c*f+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qo.copy(this).projectOnVector(e),this.sub(qo)}reflect(e){return this.sub(qo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qo=new Q,qc=new Pn,Ye=class i{constructor(e,t,n,r,s,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],x=r[0],m=r[3],d=r[6],b=r[1],T=r[4],w=r[7],R=r[2],N=r[5],F=r[8];return s[0]=a*x+o*b+c*R,s[3]=a*m+o*T+c*N,s[6]=a*d+o*w+c*F,s[1]=l*x+h*b+f*R,s[4]=l*m+h*T+f*N,s[7]=l*d+h*w+f*F,s[2]=u*x+p*b+g*R,s[5]=u*m+p*T+g*N,s[8]=u*d+p*w+g*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,u=o*c-h*s,p=l*s-a*c,g=t*f+n*u+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(r*l-h*n)*x,e[2]=(o*n-r*a)*x,e[3]=u*x,e[4]=(h*t-r*c)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Yo.makeScale(e,t)),this}rotate(e){return this.premultiply(Yo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yo=new Ye;function Ul(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jh(){let i=Hr("canvas");return i.style.display="block",i}var Yc={};function ji(i){i in Yc||(Yc[i]=!0,console.warn(i))}function eu(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var $c=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zc=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bd(){let i={enabled:!0,workingColorSpace:vi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===lt&&(r.r=Cn(r.r),r.g=Cn(r.g),r.b=Cn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(r.r=Ki(r.r),r.g=Ki(r.g),r.b=Ki(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Un?kr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ji("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ji("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vi]:{primaries:e,whitePoint:n,transfer:kr,toXYZ:$c,fromXYZ:Zc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:$c,fromXYZ:Zc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),i}var tt=Bd();function Cn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ki,ea=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ki===void 0&&(ki=Hr("canvas")),ki.width=e.width,ki.height=e.height;let r=ki.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Cn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Cn(t[n]/255)*255):t[n]=Cn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kd=0,er=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=as(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push($o(r[a].image)):s.push($o(r[a]))}else s=$o(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function $o(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ea.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zd=0,Zo=new Q,$t=class i extends In{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Kn,r=Kn,s=hn,a=ii,o=sn,c=xn,l=i.DEFAULT_ANISOTROPY,h=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=as(),this.name="",this.source=new er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zo).x}get height(){return this.source.getSize(Zo).y}get depth(){return this.source.getSize(Zo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==El)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Js:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case Ks:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Js:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case Ks:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=El;$t.DEFAULT_ANISOTROPY=1;var xt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,w=(p+1)/2,R=(d+1)/2,N=(h+u)/4,F=(f+x)/4,G=(g+m)/4;return T>w&&T>R?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=N/n,s=F/n):w>R?w<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),n=N/r,s=G/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=F/s,r=G/s),this.set(n,r,s,t),this}let b=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(f-x)/b,this.z=(u-h)/b,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ta=class extends In{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new $t(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new er(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends ta{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vr=class extends $t{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var na=class extends $t{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jn=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(an.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(an.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=an.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,an):an.fromBufferAttribute(s,a),an.applyMatrix4(e.matrixWorld),this.expandByPoint(an);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),As.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),As.copy(n.boundingBox)),As.applyMatrix4(e.matrixWorld),this.union(As)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,an),an.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Nr),Cs.subVectors(this.max,Nr),zi.subVectors(e.a,Nr),Hi.subVectors(e.b,Nr),Vi.subVectors(e.c,Nr),Wn.subVectors(Hi,zi),Xn.subVectors(Vi,Hi),di.subVectors(zi,Vi);let t=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-di.z,di.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,di.z,0,-di.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-di.y,di.x,0];return!Jo(t,zi,Hi,Vi,Cs)||(t=[1,0,0,0,1,0,0,0,1],!Jo(t,zi,Hi,Vi,Cs))?!1:(Rs.crossVectors(Wn,Xn),t=[Rs.x,Rs.y,Rs.z],Jo(t,zi,Hi,Vi,Cs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,an).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(an).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Sn=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],an=new Q,As=new jn,zi=new Q,Hi=new Q,Vi=new Q,Wn=new Q,Xn=new Q,di=new Q,Nr=new Q,Cs=new Q,Rs=new Q,fi=new Q;function Jo(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){fi.fromArray(i,s);let o=r.x*Math.abs(fi.x)+r.y*Math.abs(fi.y)+r.z*Math.abs(fi.z),c=e.dot(fi),l=t.dot(fi),h=n.dot(fi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Hd=new jn,Fr=new Q,Ko=new Q,zt=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);let t=Fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Fr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ko.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(Ko)),this.expandByPoint(Fr.copy(e.center).sub(Ko))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wn=new Q,Qo=new Q,Is=new Q,qn=new Q,jo=new Q,Ps=new Q,el=new Q,Gr=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wn.copy(this.origin).addScaledVector(this.direction,t),wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Qo.copy(e).add(t).multiplyScalar(.5),Is.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(Qo);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Is),o=qn.dot(this.direction),c=-qn.dot(Is),l=qn.lengthSq(),h=Math.abs(1-a*a),f,u,p,g;if(h>0)if(f=a*c-o,u=a*o-c,g=s*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,p=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=s,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u=-s,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-a*s+o)),u=f>0?-s:Math.min(Math.max(-s,-c),s),p=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-s,-c),s),p=u*(u+2*c)+l):(f=Math.max(0,-(a*s+o)),u=f>0?s:Math.min(Math.max(-s,-c),s),p=-f*f+u*(u+2*c)+l);else u=a>0?-s:s,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Qo).addScaledVector(Is,u),p}intersectSphere(e,t){wn.subVectors(e.center,this.origin);let n=wn.dot(this.direction),r=wn.dot(wn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,wn)!==null}intersectTriangle(e,t,n,r,s){jo.subVectors(t,e),Ps.subVectors(n,e),el.crossVectors(jo,Ps);let a=this.direction.dot(el),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qn.subVectors(this.origin,e);let c=o*this.direction.dot(Ps.crossVectors(qn,Ps));if(c<0)return null;let l=o*this.direction.dot(jo.cross(qn));if(l<0||c+l>a)return null;let h=-o*qn.dot(el);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class i{constructor(e,t,n,r,s,a,o,c,l,h,f,u,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,h,f,u,p,g,x,m)}set(e,t,n,r,s,a,o,c,l,h,f,u,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Gi.setFromMatrixColumn(e,0).length(),s=1/Gi.setFromMatrixColumn(e,1).length(),a=1/Gi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*f,g=o*h,x=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=p+g*l,t[5]=u-x*l,t[9]=-o*c,t[2]=x-u*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,p=c*f,g=l*h,x=l*f;t[0]=u+x*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=x+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,p=c*f,g=l*h,x=l*f;t[0]=u-x*o,t[4]=-a*f,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,p=a*f,g=o*h,x=o*f;t[0]=c*h,t[4]=g*l-p,t[8]=u*l+x,t[1]=c*f,t[5]=x*l+u,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=x-u*f,t[8]=g*f+p,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*f+g,t[10]=u-x*f}else if(e.order==="XZY"){let u=a*c,p=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+x,t[5]=a*h,t[9]=p*f-g,t[2]=g*f-p,t[6]=o*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vd,e,Gd)}lookAt(e,t,n){let r=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),Yn.crossVectors(n,Wt),Yn.lengthSq()===0&&(Math.abs(n.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),Yn.crossVectors(n,Wt)),Yn.normalize(),Ds.crossVectors(Wt,Yn),r[0]=Yn.x,r[4]=Ds.x,r[8]=Wt.x,r[1]=Yn.y,r[5]=Ds.y,r[9]=Wt.y,r[2]=Yn.z,r[6]=Ds.z,r[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],b=n[3],T=n[7],w=n[11],R=n[15],N=r[0],F=r[4],G=r[8],y=r[12],_=r[1],D=r[5],H=r[9],O=r[13],P=r[2],A=r[6],L=r[10],q=r[14],U=r[3],C=r[7],V=r[11],z=r[15];return s[0]=a*N+o*_+c*P+l*U,s[4]=a*F+o*D+c*A+l*C,s[8]=a*G+o*H+c*L+l*V,s[12]=a*y+o*O+c*q+l*z,s[1]=h*N+f*_+u*P+p*U,s[5]=h*F+f*D+u*A+p*C,s[9]=h*G+f*H+u*L+p*V,s[13]=h*y+f*O+u*q+p*z,s[2]=g*N+x*_+m*P+d*U,s[6]=g*F+x*D+m*A+d*C,s[10]=g*G+x*H+m*L+d*V,s[14]=g*y+x*O+m*q+d*z,s[3]=b*N+T*_+w*P+R*U,s[7]=b*F+T*D+w*A+R*C,s[11]=b*G+T*H+w*L+R*V,s[15]=b*y+T*O+w*q+R*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+s*c*f-r*l*f-s*o*u+n*l*u+r*o*p-n*c*p)+x*(+t*c*p-t*l*u+s*a*u-r*a*p+r*l*h-s*c*h)+m*(+t*l*f-t*o*p-s*a*f+n*a*p+s*o*h-n*l*h)+d*(-r*o*h-t*c*f+t*o*u+r*a*f-n*a*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],b=f*m*l-x*u*l+x*c*p-o*m*p-f*c*d+o*u*d,T=g*u*l-h*m*l-g*c*p+a*m*p+h*c*d-a*u*d,w=h*x*l-g*f*l+g*o*p-a*x*p-h*o*d+a*f*d,R=g*f*c-h*x*c-g*o*u+a*x*u+h*o*m-a*f*m,N=t*b+n*T+r*w+s*R;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/N;return e[0]=b*F,e[1]=(x*u*s-f*m*s-x*r*p+n*m*p+f*r*d-n*u*d)*F,e[2]=(o*m*s-x*c*s+x*r*l-n*m*l-o*r*d+n*c*d)*F,e[3]=(f*c*s-o*u*s-f*r*l+n*u*l+o*r*p-n*c*p)*F,e[4]=T*F,e[5]=(h*m*s-g*u*s+g*r*p-t*m*p-h*r*d+t*u*d)*F,e[6]=(g*c*s-a*m*s-g*r*l+t*m*l+a*r*d-t*c*d)*F,e[7]=(a*u*s-h*c*s+h*r*l-t*u*l-a*r*p+t*c*p)*F,e[8]=w*F,e[9]=(g*f*s-h*x*s-g*n*p+t*x*p+h*n*d-t*f*d)*F,e[10]=(a*x*s-g*o*s+g*n*l-t*x*l-a*n*d+t*o*d)*F,e[11]=(h*o*s-a*f*s-h*n*l+t*f*l+a*n*p-t*o*p)*F,e[12]=R*F,e[13]=(h*x*r-g*f*r+g*n*u-t*x*u-h*n*m+t*f*m)*F,e[14]=(g*o*r-a*x*r-g*n*c+t*x*c+a*n*m-t*o*m)*F,e[15]=(a*f*r-h*o*r+h*n*c-t*f*c-a*n*u+t*o*u)*F,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+n,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,f=o+o,u=s*l,p=s*h,g=s*f,x=a*h,m=a*f,d=o*f,b=c*l,T=c*h,w=c*f,R=n.x,N=n.y,F=n.z;return r[0]=(1-(x+d))*R,r[1]=(p+w)*R,r[2]=(g-T)*R,r[3]=0,r[4]=(p-w)*N,r[5]=(1-(u+d))*N,r[6]=(m+b)*N,r[7]=0,r[8]=(g+T)*F,r[9]=(m-b)*F,r[10]=(1-(u+x))*F,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Gi.set(r[0],r[1],r[2]).length(),a=Gi.set(r[4],r[5],r[6]).length(),o=Gi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],on.copy(this);let l=1/s,h=1/a,f=1/o;return on.elements[0]*=l,on.elements[1]*=l,on.elements[2]*=l,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=f,on.elements[9]*=f,on.elements[10]*=f,t.setFromRotationMatrix(on),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=cn,c=!1){let l=this.elements,h=2*s/(t-e),f=2*s/(n-r),u=(t+e)/(t-e),p=(n+r)/(n-r),g,x;if(c)g=s/(a-s),x=a*s/(a-s);else if(o===cn)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===zr)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=cn,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-r),u=-(t+e)/(t-e),p=-(n+r)/(n-r),g,x;if(c)g=1/(a-s),x=a/(a-s);else if(o===cn)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===zr)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gi=new Q,on=new St,Vd=new Q(0,0,0),Gd=new Q(1,1,1),Yn=new Q,Ds=new Q,Wt=new Q,Jc=new St,Kc=new Pn,mn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],f=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kc.setFromEuler(this),this.setFromQuaternion(Kc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wd=0,Qc=new Q,Wi=new Pn,En=new St,Ls=new Q,Ur=new Q,Xd=new Q,qd=new Pn,jc=new Q(1,0,0),eh=new Q(0,1,0),th=new Q(0,0,1),nh={type:"added"},Yd={type:"removed"},Xi={type:"childadded",child:null},tl={type:"childremoved",child:null},Zt=class i extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Q,t=new mn,n=new Pn,r=new Q(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new Ye}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(jc,e)}rotateY(e){return this.rotateOnAxis(eh,e)}rotateZ(e){return this.rotateOnAxis(th,e)}translateOnAxis(e,t){return Qc.copy(e).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jc,e)}translateY(e){return this.translateOnAxis(eh,e)}translateZ(e){return this.translateOnAxis(th,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ls.copy(e):Ls.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(Ur,Ls,this.up):En.lookAt(Ls,Ur,this.up),this.quaternion.setFromRotationMatrix(En),r&&(En.extractRotation(r.matrixWorld),Wi.setFromRotationMatrix(En),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nh),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yd),tl.child=e,this.dispatchEvent(tl),tl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),En.multiply(e.parent.matrixWorld)),e.applyMatrix4(En),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nh),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,Xd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Zt.DEFAULT_UP=new Q(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=new Q,Tn=new Q,nl=new Q,An=new Q,qi=new Q,Yi=new Q,ih=new Q,il=new Q,rl=new Q,sl=new Q,al=new xt,ol=new xt,ll=new xt,Jn=class i{constructor(e=new Q,t=new Q,n=new Q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ln.subVectors(e,t),r.cross(ln);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ln.subVectors(r,t),Tn.subVectors(n,t),nl.subVectors(e,t);let a=ln.dot(ln),o=ln.dot(Tn),c=ln.dot(nl),l=Tn.dot(Tn),h=Tn.dot(nl),f=a*l-o*o;if(f===0)return s.set(0,0,0),null;let u=1/f,p=(l*c-o*h)*u,g=(a*h-o*c)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,An)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,An.x),c.addScaledVector(a,An.y),c.addScaledVector(o,An.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return al.setScalar(0),ol.setScalar(0),ll.setScalar(0),al.fromBufferAttribute(e,t),ol.fromBufferAttribute(e,n),ll.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(al,s.x),a.addScaledVector(ol,s.y),a.addScaledVector(ll,s.z),a}static isFrontFacing(e,t,n,r){return ln.subVectors(n,t),Tn.subVectors(e,t),ln.cross(Tn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ln.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),ln.cross(Tn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;qi.subVectors(r,n),Yi.subVectors(s,n),il.subVectors(e,n);let c=qi.dot(il),l=Yi.dot(il);if(c<=0&&l<=0)return t.copy(n);rl.subVectors(e,r);let h=qi.dot(rl),f=Yi.dot(rl);if(h>=0&&f<=h)return t.copy(r);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(qi,a);sl.subVectors(e,s);let p=qi.dot(sl),g=Yi.dot(sl);if(g>=0&&p<=g)return t.copy(s);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Yi,o);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return ih.subVectors(s,r),o=(f-h)/(f-h+(p-g)),t.copy(r).addScaledVector(ih,o);let d=1/(m+x+u);return a=x*d,o=u*d,t.copy(n).addScaledVector(qi,a).addScaledVector(Yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function cl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=tt.workingColorSpace){if(e=Od(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=cl(a,s,e+1/3),this.g=cl(a,s,e),this.b=cl(a,s,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=qt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let n=tu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}copyLinearToSRGB(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return tt.workingToColorSpace(Dt.copy(this),e),Math.round(je(Dt.r*255,0,255))*65536+Math.round(je(Dt.g*255,0,255))*256+Math.round(je(Dt.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Dt.copy(this),t);let n=Dt.r,r=Dt.g,s=Dt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=qt){tt.workingToColorSpace(Dt.copy(this),e);let t=Dt.r,n=Dt.g,r=Dt.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(Ns);let n=Xo($n.h,Ns.h,t),r=Xo($n.s,Ns.s,t),s=Xo($n.l,Ns.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dt=new Xe;Xe.NAMES=tu;var $d=0,ei=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=as(),this.name="",this.type="Material",this.blending=yi,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$s,this.blendDst=Zs,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=_i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gi,this.stencilZFail=gi,this.stencilZPass=gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yi&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$s&&(n.blendSrc=this.blendSrc),this.blendDst!==Zs&&(n.blendDst=this.blendDst),this.blendEquation!==Qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Dn=class extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var bt=new Q,Fs=new Ke,Zd=0,it=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xl,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fs.fromBufferAttribute(this,t),Fs.applyMatrix3(e),this.setXY(t,Fs.x,Fs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Lr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=kt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Lr(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Lr(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Lr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Lr(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),r=kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),r=kt(r,this.array),s=kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xl&&(e.usage=this.usage),e}};var Xr=class extends it{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qr=class extends it{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Yt=class extends it{constructor(e,t,n){super(new Float32Array(e),t,n)}},Jd=0,nn=new St,hl=new Zt,$i=new Q,Xt=new jn,Or=new jn,At=new Q,Ct=class i extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ul(e)?qr:Xr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ye().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return hl.lookAt(e),hl.updateMatrix(),this.applyMatrix4(hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Xt.setFromBufferAttribute(s),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){let n=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors(Xt.min,Or.min),Xt.expandByPoint(At),At.addVectors(Xt.max,Or.max),Xt.expandByPoint(At)):(Xt.expandByPoint(Or.min),Xt.expandByPoint(Or.max))}Xt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)At.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(At));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)At.fromBufferAttribute(o,l),c&&($i.fromBufferAttribute(e,l),At.add($i)),r=Math.max(r,n.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let G=0;G<n.count;G++)o[G]=new Q,c[G]=new Q;let l=new Q,h=new Q,f=new Q,u=new Ke,p=new Ke,g=new Ke,x=new Q,m=new Q;function d(G,y,_){l.fromBufferAttribute(n,G),h.fromBufferAttribute(n,y),f.fromBufferAttribute(n,_),u.fromBufferAttribute(s,G),p.fromBufferAttribute(s,y),g.fromBufferAttribute(s,_),h.sub(l),f.sub(l),p.sub(u),g.sub(u);let D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(D),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),o[G].add(x),o[y].add(x),o[_].add(x),c[G].add(m),c[y].add(m),c[_].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let G=0,y=b.length;G<y;++G){let _=b[G],D=_.start,H=_.count;for(let O=D,P=D+H;O<P;O+=3)d(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let T=new Q,w=new Q,R=new Q,N=new Q;function F(G){R.fromBufferAttribute(r,G),N.copy(R);let y=o[G];T.copy(y),T.sub(R.multiplyScalar(R.dot(y))).normalize(),w.crossVectors(N,y);let D=w.dot(c[G])<0?-1:1;a.setXYZW(G,T.x,T.y,T.z,D)}for(let G=0,y=b.length;G<y;++G){let _=b[G],D=_.start,H=_.count;for(let O=D,P=D+H;O<P;O+=3)F(e.getX(O+0)),F(e.getX(O+1)),F(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let r=new Q,s=new Q,a=new Q,o=new Q,c=new Q,l=new Q,h=new Q,f=new Q;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let d=0;d<h;d++)u[g++]=l[p++]}return new it(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],p=e(u,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let p=l[f];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],f=s[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rh=new St,pi=new Gr,Us=new zt,sh=new Q,Os=new Q,Bs=new Q,ks=new Q,ul=new Q,zs=new Q,ah=new Q,Hs=new Q,Lt=class extends Zt{constructor(e=new Ct,t=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){zs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],f=s[c];h!==0&&(ul.fromBufferAttribute(f,e),a?zs.addScaledVector(ul,h):zs.addScaledVector(ul.sub(t),h))}t.add(zs)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Us.copy(n.boundingSphere),Us.applyMatrix4(s),pi.copy(e.ray).recast(e.near),!(Us.containsPoint(pi.origin)===!1&&(pi.intersectSphere(Us,sh)===null||pi.origin.distanceToSquared(sh)>(e.far-e.near)**2))&&(rh.copy(s).invert(),pi.copy(e.ray).applyMatrix4(rh),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pi)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],d=a[m.materialIndex],b=Math.max(m.start,p.start),T=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let w=b,R=T;w<R;w+=3){let N=o.getX(w),F=o.getX(w+1),G=o.getX(w+2);r=Vs(this,d,e,n,l,h,f,N,F,G),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let b=o.getX(m),T=o.getX(m+1),w=o.getX(m+2);r=Vs(this,a,e,n,l,h,f,b,T,w),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],d=a[m.materialIndex],b=Math.max(m.start,p.start),T=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let w=b,R=T;w<R;w+=3){let N=w,F=w+1,G=w+2;r=Vs(this,d,e,n,l,h,f,N,F,G),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let b=m,T=m+1,w=m+2;r=Vs(this,a,e,n,l,h,f,b,T,w),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Kd(i,e,t,n,r,s,a,o){let c;if(e.side===Ot?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===Rn,o),c===null)return null;Hs.copy(o),Hs.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Hs);return l<t.near||l>t.far?null:{distance:l,point:Hs.clone(),object:i}}function Vs(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,Os),i.getVertexPosition(c,Bs),i.getVertexPosition(l,ks);let h=Kd(i,e,t,n,Os,Bs,ks,ah);if(h){let f=new Q;Jn.getBarycoord(ah,Os,Bs,ks,f),r&&(h.uv=Jn.getInterpolatedAttribute(r,o,c,l,f,new Ke)),s&&(h.uv1=Jn.getInterpolatedAttribute(s,o,c,l,f,new Ke)),a&&(h.normal=Jn.getInterpolatedAttribute(a,o,c,l,f,new Q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new Q,materialIndex:0};Jn.getNormal(Os,Bs,ks,u.normal),h.face=u,h.barycoord=f}return h}var tr=class i extends Ct{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(f,2));function g(x,m,d,b,T,w,R,N,F,G,y){let _=w/F,D=R/G,H=w/2,O=R/2,P=N/2,A=F+1,L=G+1,q=0,U=0,C=new Q;for(let V=0;V<L;V++){let z=V*D-O;for(let X=0;X<A;X++){let te=X*_-H;C[x]=te*b,C[m]=z*T,C[d]=P,l.push(C.x,C.y,C.z),C[x]=0,C[m]=0,C[d]=N>0?1:-1,h.push(C.x,C.y,C.z),f.push(X/F),f.push(1-V/G),q+=1}}for(let V=0;V<G;V++)for(let z=0;z<F;z++){let X=u+z+A*V,te=u+z+A*(V+1),ce=u+(z+1)+A*(V+1),E=u+(z+1)+A*V;c.push(X,te,E),c.push(te,ce,E),U+=6}o.addGroup(p,U,y),p+=U,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ei(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Nt(i){let e={};for(let t=0;t<i.length;t++){let n=Ei(i[t]);for(let r in n)e[r]=n[r]}return e}function Qd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ol(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var nu={clone:Ei,merge:Nt},jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jd,this.fragmentShader=ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ei(e.uniforms),this.uniformsGroups=Qd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Yr=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zn=new Q,oh=new Ke,lh=new Ke,Mt=class extends Yr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z)}getViewSize(e,t){return this.getViewBounds(e,oh,lh),t.subVectors(lh,oh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zi=-90,Ji=1,ia=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Mt(Zi,Ji,e,t);r.layers=this.layers,this.add(r);let s=new Mt(Zi,Ji,e,t);s.layers=this.layers,this.add(s);let a=new Mt(Zi,Ji,e,t);a.layers=this.layers,this.add(a);let o=new Mt(Zi,Ji,e,t);o.layers=this.layers,this.add(o);let c=new Mt(Zi,Ji,e,t);c.layers=this.layers,this.add(c);let l=new Mt(Zi,Ji,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===cn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},$r=class extends $t{constructor(e=[],t=Si,n,r,s,a,o,c,l,h){super(e,t,n,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ra=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new $r(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new tr(5,5,5),s=new Rt({name:"CubemapFromEquirect",uniforms:Ei(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ot,blending:Nn});s.uniforms.tEquirect.value=t;let a=new Lt(r,s),o=t.minFilter;return t.minFilter===ii&&(t.minFilter=hn),new ia(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},xi=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},tf={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tf)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ln=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var dl=new Q,nf=new Q,rf=new Ye,fn=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=dl.subVectors(n,t).cross(nf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(dl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rf.getNormalMatrix(e),r=this.coplanarPoint(dl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},mi=new zt,sf=new Ke(.5,.5),Gs=new Q,Zr=class{constructor(e=new fn,t=new fn,n=new fn,r=new fn,s=new fn,a=new fn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=cn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],f=s[5],u=s[6],p=s[7],g=s[8],x=s[9],m=s[10],d=s[11],b=s[12],T=s[13],w=s[14],R=s[15];if(r[0].setComponents(l-a,p-h,d-g,R-b).normalize(),r[1].setComponents(l+a,p+h,d+g,R+b).normalize(),r[2].setComponents(l+o,p+f,d+x,R+T).normalize(),r[3].setComponents(l-o,p-f,d-x,R-T).normalize(),n)r[4].setComponents(c,u,m,w).normalize(),r[5].setComponents(l-c,p-u,d-m,R-w).normalize();else if(r[4].setComponents(l-c,p-u,d-m,R-w).normalize(),t===cn)r[5].setComponents(l+c,p+u,d+m,R+w).normalize();else if(t===zr)r[5].setComponents(c,u,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(e){mi.center.set(0,0,0);let t=sf.distanceTo(e.center);return mi.radius=.7071067811865476+t,mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Gs.x=r.normal.x>0?e.max.x:e.min.x,Gs.y=r.normal.y>0?e.max.y:e.min.y,Gs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Gs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ir=class extends ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ch=new St,yl=new Gr,Ws=new zt,Xs=new Q,un=class extends Zt{constructor(e=new Ct,t=new ir){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(r),Ws.radius+=s,e.ray.intersectsSphere(Ws)===!1)return;ch.copy(r).invert(),yl.copy(e.ray).applyMatrix4(ch);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=u,x=p;g<x;g++){let m=l.getX(g);Xs.fromBufferAttribute(f,m),hh(Xs,m,c,r,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=u,x=p;g<x;g++)Xs.fromBufferAttribute(f,g),hh(Xs,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function hh(i,e,t,n,r,s,a){let o=yl.distanceSqToPoint(i);if(o<t){let c=new Q;yl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Jr=class extends $t{constructor(e,t,n=ri,r,s,a,o=rn,c=rn,l,h=Qi,f=1){if(h!==Qi&&h!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,r,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Kr=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Qr=class i extends Ct{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,h=c+1,f=e/o,u=t/c,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let b=d*u-a;for(let T=0;T<l;T++){let w=T*f-s;g.push(w,-b,0),x.push(0,0,1),m.push(T/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let b=0;b<o;b++){let T=b+l*d,w=b+l*(d+1),R=b+1+l*(d+1),N=b+1+l*d;p.push(T,w,N),p.push(w,R,N)}this.setIndex(p),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},bi=class i extends Ct{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],c=[],l=[],h=[],f=e,u=(t-e)/r,p=new Q,g=new Ke;for(let x=0;x<=r;x++){for(let m=0;m<=n;m++){let d=s+m/n*a;p.x=f*Math.cos(d),p.y=f*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}f+=u}for(let x=0;x<r;x++){let m=x*(n+1);for(let d=0;d<n;d++){let b=d+m,T=b,w=b+n+1,R=b+n+2,N=b+1;o.push(T,w,N),o.push(w,R,N)}}this.setIndex(o),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var sa=class extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},aa=class extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function af(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Mi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oa=class extends Mi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fl,endingEnd:fl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case pl:s=e,o=2*t-n;break;case ml:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case pl:a=e,c=2*n-t;break;case ml:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,d=-u*m+2*u*x-u*g,b=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,T=(-1-p)*m+(1.5+p)*x+.5*g,w=p*m-p*x;for(let R=0;R!==o;++R)s[R]=d*a[h+R]+b*a[l+R]+T*a[c+R]+w*a[f+R];return s}},la=class extends Mi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(r-t),f=1-h;for(let u=0;u!==o;++u)s[u]=a[l+u]*f+a[c+u]*h;return s}},ca=class extends Mi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Jt=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qs(t,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qs(e.times,Array),values:qs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Br:t=this.InterpolantFactoryMethodDiscrete;break;case Qs:t=this.InterpolantFactoryMethodLinear;break;case Ys:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return Qs;case this.InterpolantFactoryMethodSmooth:return Ys}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&af(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ys,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(r)c=!0;else{let f=o*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let x=t[f+g];if(x!==t[u+g]||x!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[f+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Jt.prototype.ValueTypeName="";Jt.prototype.TimeBufferType=Float32Array;Jt.prototype.ValueBufferType=Float32Array;Jt.prototype.DefaultInterpolation=Qs;var ti=class extends Jt{constructor(e,t,n){super(e,t,n)}};ti.prototype.ValueTypeName="bool";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=Br;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends Jt{constructor(e,t,n,r){super(e,t,n,r)}};ha.prototype.ValueTypeName="color";var ua=class extends Jt{constructor(e,t,n,r){super(e,t,n,r)}};ua.prototype.ValueTypeName="number";var da=class extends Mi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)Pn.slerpFlat(s,0,a,l-o,a,l,c);return s}},jr=class extends Jt{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new da(this.times,this.values,this.getValueSize(),e)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends Jt{constructor(e,t,n){super(e,t,n)}};ni.prototype.ValueTypeName="string";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=Br;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends Jt{constructor(e,t,n,r){super(e,t,n,r)}};fa.prototype.ValueTypeName="vector";var pa=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},iu=new pa,ma=class{constructor(e){this.manager=e!==void 0?e:iu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var ga=class extends Yr{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var xa=class extends Mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Bl="\\[\\]\\.:\\/",of=new RegExp("["+Bl+"]","g"),kl="[^"+Bl+"]",lf="[^"+Bl.replace("\\.","")+"]",cf=/((?:WC+[\/:])*)/.source.replace("WC",kl),hf=/(WCOD+)?/.source.replace("WCOD",lf),uf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kl),df=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kl),ff=new RegExp("^"+cf+hf+uf+df+"$"),pf=["material","materials","bones","map"],_l=class{constructor(e,t,n){let r=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(of,"")}static parseTrackName(e){let t=ff.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);pf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=_l;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Iy=new Float32Array(1);function zl(i,e,t,n){let r=mf(n);switch(t){case Il:return i*e;case Dl:return i*e/r.components*r.byteLength;case Pa:return i*e/r.components*r.byteLength;case Ll:return i*e*2/r.components*r.byteLength;case Da:return i*e*2/r.components*r.byteLength;case Pl:return i*e*3/r.components*r.byteLength;case sn:return i*e*4/r.components*r.byteLength;case La:return i*e*4/r.components*r.byteLength;case ns:case is:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case rs:case ss:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:case Oa:return Math.max(i,16)*Math.max(e,8)/4;case Na:case Ua:return Math.max(i,8)*Math.max(e,8)/2;case Ba:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case eo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case to:case no:case io:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ro:case so:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ao:case oo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mf(i){switch(i){case xn:case Tl:return{byteLength:1,components:1};case rr:case Al:case sr:return{byteLength:2,components:1};case Ra:case Ia:return{byteLength:2,components:4};case ri:case Ca:case yn:return{byteLength:4,components:1};case Cl:case Rl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Au(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function xf(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){let g=f[u],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){let x=f[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_f=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ef=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Af=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,If=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Pf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Df=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Hf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Vf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Gf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Wf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$f="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Kf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,jf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,hp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,gp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,xp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,yp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_p=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ap=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ip=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Up=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,nm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,am=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,um=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,dm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ym=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,wm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Em=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Tm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Im=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Dm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Um=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Om=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Bm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,km=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Vm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,qm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ym=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$m=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Zm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:yf,alphahash_pars_fragment:_f,alphamap_fragment:vf,alphamap_pars_fragment:bf,alphatest_fragment:Mf,alphatest_pars_fragment:Sf,aomap_fragment:wf,aomap_pars_fragment:Ef,batching_pars_vertex:Tf,batching_vertex:Af,begin_vertex:Cf,beginnormal_vertex:Rf,bsdfs:If,iridescence_fragment:Pf,bumpmap_pars_fragment:Df,clipping_planes_fragment:Lf,clipping_planes_pars_fragment:Nf,clipping_planes_pars_vertex:Ff,clipping_planes_vertex:Uf,color_fragment:Of,color_pars_fragment:Bf,color_pars_vertex:kf,color_vertex:zf,common:Hf,cube_uv_reflection_fragment:Vf,defaultnormal_vertex:Gf,displacementmap_pars_vertex:Wf,displacementmap_vertex:Xf,emissivemap_fragment:qf,emissivemap_pars_fragment:Yf,colorspace_fragment:$f,colorspace_pars_fragment:Zf,envmap_fragment:Jf,envmap_common_pars_fragment:Kf,envmap_pars_fragment:Qf,envmap_pars_vertex:jf,envmap_physical_pars_fragment:hp,envmap_vertex:ep,fog_vertex:tp,fog_pars_vertex:np,fog_fragment:ip,fog_pars_fragment:rp,gradientmap_pars_fragment:sp,lightmap_pars_fragment:ap,lights_lambert_fragment:op,lights_lambert_pars_fragment:lp,lights_pars_begin:cp,lights_toon_fragment:up,lights_toon_pars_fragment:dp,lights_phong_fragment:fp,lights_phong_pars_fragment:pp,lights_physical_fragment:mp,lights_physical_pars_fragment:gp,lights_fragment_begin:xp,lights_fragment_maps:yp,lights_fragment_end:_p,logdepthbuf_fragment:vp,logdepthbuf_pars_fragment:bp,logdepthbuf_pars_vertex:Mp,logdepthbuf_vertex:Sp,map_fragment:wp,map_pars_fragment:Ep,map_particle_fragment:Tp,map_particle_pars_fragment:Ap,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Rp,morphinstance_vertex:Ip,morphcolor_vertex:Pp,morphnormal_vertex:Dp,morphtarget_pars_vertex:Lp,morphtarget_vertex:Np,normal_fragment_begin:Fp,normal_fragment_maps:Up,normal_pars_fragment:Op,normal_pars_vertex:Bp,normal_vertex:kp,normalmap_pars_fragment:zp,clearcoat_normal_fragment_begin:Hp,clearcoat_normal_fragment_maps:Vp,clearcoat_pars_fragment:Gp,iridescence_pars_fragment:Wp,opaque_fragment:Xp,packing:qp,premultiplied_alpha_fragment:Yp,project_vertex:$p,dithering_fragment:Zp,dithering_pars_fragment:Jp,roughnessmap_fragment:Kp,roughnessmap_pars_fragment:Qp,shadowmap_pars_fragment:jp,shadowmap_pars_vertex:em,shadowmap_vertex:tm,shadowmask_pars_fragment:nm,skinbase_vertex:im,skinning_pars_vertex:rm,skinning_vertex:sm,skinnormal_vertex:am,specularmap_fragment:om,specularmap_pars_fragment:lm,tonemapping_fragment:cm,tonemapping_pars_fragment:hm,transmission_fragment:um,transmission_pars_fragment:dm,uv_pars_fragment:fm,uv_pars_vertex:pm,uv_vertex:mm,worldpos_vertex:gm,background_vert:xm,background_frag:ym,backgroundCube_vert:_m,backgroundCube_frag:vm,cube_vert:bm,cube_frag:Mm,depth_vert:Sm,depth_frag:wm,distanceRGBA_vert:Em,distanceRGBA_frag:Tm,equirect_vert:Am,equirect_frag:Cm,linedashed_vert:Rm,linedashed_frag:Im,meshbasic_vert:Pm,meshbasic_frag:Dm,meshlambert_vert:Lm,meshlambert_frag:Nm,meshmatcap_vert:Fm,meshmatcap_frag:Um,meshnormal_vert:Om,meshnormal_frag:Bm,meshphong_vert:km,meshphong_frag:zm,meshphysical_vert:Hm,meshphysical_frag:Vm,meshtoon_vert:Gm,meshtoon_frag:Wm,points_vert:Xm,points_frag:qm,shadow_vert:Ym,shadow_frag:$m,sprite_vert:Zm,sprite_frag:Jm},Se={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},_n={basic:{uniforms:Nt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Nt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Nt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Nt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Nt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Nt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Nt([Se.points,Se.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Nt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Nt([Se.common,Se.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Nt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Nt([Se.sprite,Se.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Nt([Se.common,Se.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Nt([Se.lights,Se.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};_n.physical={uniforms:Nt([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var lo={r:0,b:0,g:0},Ti=new mn,Km=new St;function Qm(i,e,t,n,r,s,a){let o=new Xe(0),c=s===!0?0:1,l,h,f=null,u=0,p=null;function g(T){let w=T.isScene===!0?T.background:null;return w&&w.isTexture&&(w=(T.backgroundBlurriness>0?t:e).get(w)),w}function x(T){let w=!1,R=g(T);R===null?d(o,c):R&&R.isColor&&(d(R,1),w=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,w){let R=g(w);R&&(R.isCubeTexture||R.mapping===es)?(h===void 0&&(h=new Lt(new tr(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:Ei(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,F,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ti.copy(w.backgroundRotation),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Km.makeRotationFromEuler(Ti)),h.material.toneMapped=tt.getTransfer(R.colorSpace)!==lt,(f!==R||u!==R.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=R,u=R.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Lt(new Qr(2,2),new Rt({name:"BackgroundMaterial",uniforms:Ei(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=tt.getTransfer(R.colorSpace)!==lt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||u!==R.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=R,u=R.version,p=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function d(T,w){T.getRGB(lo,Ol(i)),n.buffers.color.setClear(lo.r,lo.g,lo.b,w,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,w=1){o.set(T),c=w,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,d(o,c)},render:x,addToRenderList:m,dispose:b}}function jm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null),s=r,a=!1;function o(_,D,H,O,P){let A=!1,L=f(O,H,D);s!==L&&(s=L,l(s.object)),A=p(_,O,H,P),A&&g(_,O,H,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(A||a)&&(a=!1,w(_,D,H,O),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function f(_,D,H){let O=H.wireframe===!0,P=n[_.id];P===void 0&&(P={},n[_.id]=P);let A=P[D.id];A===void 0&&(A={},P[D.id]=A);let L=A[O];return L===void 0&&(L=u(c()),A[O]=L),L}function u(_){let D=[],H=[],O=[];for(let P=0;P<t;P++)D[P]=0,H[P]=0,O[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:H,attributeDivisors:O,object:_,attributes:{},index:null}}function p(_,D,H,O){let P=s.attributes,A=D.attributes,L=0,q=H.getAttributes();for(let U in q)if(q[U].location>=0){let V=P[U],z=A[U];if(z===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(z=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(z=_.instanceColor)),V===void 0||V.attribute!==z||z&&V.data!==z.data)return!0;L++}return s.attributesNum!==L||s.index!==O}function g(_,D,H,O){let P={},A=D.attributes,L=0,q=H.getAttributes();for(let U in q)if(q[U].location>=0){let V=A[U];V===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(V=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(V=_.instanceColor));let z={};z.attribute=V,V&&V.data&&(z.data=V.data),P[U]=z,L++}s.attributes=P,s.attributesNum=L,s.index=O}function x(){let _=s.newAttributes;for(let D=0,H=_.length;D<H;D++)_[D]=0}function m(_){d(_,0)}function d(_,D){let H=s.newAttributes,O=s.enabledAttributes,P=s.attributeDivisors;H[_]=1,O[_]===0&&(i.enableVertexAttribArray(_),O[_]=1),P[_]!==D&&(i.vertexAttribDivisor(_,D),P[_]=D)}function b(){let _=s.newAttributes,D=s.enabledAttributes;for(let H=0,O=D.length;H<O;H++)D[H]!==_[H]&&(i.disableVertexAttribArray(H),D[H]=0)}function T(_,D,H,O,P,A,L){L===!0?i.vertexAttribIPointer(_,D,H,P,A):i.vertexAttribPointer(_,D,H,O,P,A)}function w(_,D,H,O){x();let P=O.attributes,A=H.getAttributes(),L=D.defaultAttributeValues;for(let q in A){let U=A[q];if(U.location>=0){let C=P[q];if(C===void 0&&(q==="instanceMatrix"&&_.instanceMatrix&&(C=_.instanceMatrix),q==="instanceColor"&&_.instanceColor&&(C=_.instanceColor)),C!==void 0){let V=C.normalized,z=C.itemSize,X=e.get(C);if(X===void 0)continue;let te=X.buffer,ce=X.type,E=X.bytesPerElement,B=ce===i.INT||ce===i.UNSIGNED_INT||C.gpuType===Ca;if(C.isInterleavedBufferAttribute){let k=C.data,re=k.stride,Z=C.offset;if(k.isInstancedInterleavedBuffer){for(let W=0;W<U.locationSize;W++)d(U.location+W,k.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let W=0;W<U.locationSize;W++)m(U.location+W);i.bindBuffer(i.ARRAY_BUFFER,te);for(let W=0;W<U.locationSize;W++)T(U.location+W,z/U.locationSize,ce,V,re*E,(Z+z/U.locationSize*W)*E,B)}else{if(C.isInstancedBufferAttribute){for(let k=0;k<U.locationSize;k++)d(U.location+k,C.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let k=0;k<U.locationSize;k++)m(U.location+k);i.bindBuffer(i.ARRAY_BUFFER,te);for(let k=0;k<U.locationSize;k++)T(U.location+k,z/U.locationSize,ce,V,z*E,z/U.locationSize*k*E,B)}}else if(L!==void 0){let V=L[q];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(U.location,V);break;case 3:i.vertexAttrib3fv(U.location,V);break;case 4:i.vertexAttrib4fv(U.location,V);break;default:i.vertexAttrib1fv(U.location,V)}}}}b()}function R(){G();for(let _ in n){let D=n[_];for(let H in D){let O=D[H];for(let P in O)h(O[P].object),delete O[P];delete D[H]}delete n[_]}}function N(_){if(n[_.id]===void 0)return;let D=n[_.id];for(let H in D){let O=D[H];for(let P in O)h(O[P].object),delete O[P];delete D[H]}delete n[_.id]}function F(_){for(let D in n){let H=n[D];if(H[_.id]===void 0)continue;let O=H[_.id];for(let P in O)h(O[P].object),delete O[P];delete H[_.id]}}function G(){y(),a=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:G,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:N,releaseStatesOfProgram:F,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function e0(i,e,t){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];t.update(p,n,1)}function c(l,h,f,u){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function t0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let F=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(F){return!(F!==sn&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(F){let G=F===sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==xn&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==yn&&!G)}function c(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,N=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:w,vertexTextures:R,maxSamples:N}}function n0(i){let e=this,t=null,n=0,r=!1,s=!1,a=new fn,o=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||r;return r=u,n=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let b=s?0:n,T=b*4,w=d.clippingState||null;c.value=w,w=h(g,u,T,p);for(let R=0;R!==T;++R)w[R]=t[R];d.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,p,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let d=p+x*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let T=0,w=p;T!==x;++T,w+=4)a.copy(f[T]).applyMatrix4(b,o),a.normal.toArray(m,w),m[w+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function i0(i){let e=new WeakMap;function t(a,o){return o===Ea?a.mapping=Si:o===Ta&&(a.mapping=wi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ea||o===Ta)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ra(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var cr=4,ru=[.125,.215,.35,.446,.526,.582],Ri=20,Hl=new ga,su=new Xe,Vl=null,Gl=0,Wl=0,Xl=!1,Ci=(1+Math.sqrt(5))/2,lr=1/Ci,au=[new Q(-Ci,lr,0),new Q(Ci,lr,0),new Q(-lr,0,Ci),new Q(lr,0,Ci),new Q(0,Ci,-lr),new Q(0,Ci,lr),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],r0=new Q,uo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=r0}=s;Vl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vl,Gl,Wl),this._renderer.xr.enabled=Xl,e.scissorTest=!1,co(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Si||e.mapping===wi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:sr,format:sn,colorSpace:vi,depthBuffer:!1},r=ou(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ou(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=s0(s)),this._blurMaterial=a0(s,e,t)}return r}_compileMaterial(e){let t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,Hl)}_sceneToCubeUV(e,t,n,r,s){let c=new Mt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(su),f.toneMapping=Fn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new Dn({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1}),m=new Lt(new tr,x),d=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,d=!0):(x.color.copy(su),d=!0);for(let T=0;T<6;T++){let w=T%3;w===0?(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[T],s.y,s.z)):w===1?(c.up.set(0,0,l[T]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[T],s.z)):(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[T]));let R=this._cubeSize;co(r,w*R,T>2?R:0,R,R),f.setRenderTarget(r),d&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=u,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Si||e.mapping===wi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lu());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Lt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;co(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Hl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=au[(r-s-1)%au.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Lt(this._lodPlanes[r],l),u=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ri-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Ri;m>Ri&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ri}`);let d=[],b=0;for(let F=0;F<Ri;++F){let G=F/x,y=Math.exp(-G*G/2);d.push(y),F===0?b+=y:F<m&&(b+=2*y)}for(let F=0;F<d.length;F++)d[F]=d[F]/b;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:T}=this;u.dTheta.value=g,u.mipInt.value=T-n;let w=this._sizeLods[r],R=3*w*(r>T-cr?r-T+cr:0),N=4*(this._cubeSize-w);co(t,R,N,3*w,2*w),c.setRenderTarget(t),c.render(f,Hl)}};function s0(i){let e=[],t=[],n=[],r=i,s=i-cr+1+ru.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>i-cr?c=ru[a-i+cr-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,x=3,m=2,d=1,b=new Float32Array(x*g*p),T=new Float32Array(m*g*p),w=new Float32Array(d*g*p);for(let N=0;N<p;N++){let F=N%3*2/3-1,G=N>2?0:-1,y=[F,G,0,F+2/3,G,0,F+2/3,G+1,0,F,G,0,F+2/3,G+1,0,F,G+1,0];b.set(y,x*g*N),T.set(u,m*g*N);let _=[N,N,N,N,N,N];w.set(_,d*g*N)}let R=new Ct;R.setAttribute("position",new it(b,x)),R.setAttribute("uv",new it(T,m)),R.setAttribute("faceIndex",new it(w,d)),e.push(R),r>cr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ou(i,e,t){let n=new pn(i,e,t);return n.texture.mapping=es,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function co(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function a0(i,e,t){let n=new Float32Array(Ri),r=new Q(0,1,0);return new Rt({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function lu(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function cu(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function tc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function o0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Ea||c===Ta,h=c===Si||c===wi;if(l||h){let f=e.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new uo(i)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new uo(i)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function l0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ji("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function c0(i,e,t,n){let r={},s=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete r[u.id];let p=s.get(u);p&&(e.remove(p),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function c(f){let u=f.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER)}function l(f){let u=[],p=f.index,g=f.attributes.position,x=0;if(p!==null){let b=p.array;x=p.version;for(let T=0,w=b.length;T<w;T+=3){let R=b[T+0],N=b[T+1],F=b[T+2];u.push(R,N,N,F,F,R)}}else if(g!==void 0){let b=g.array;x=g.version;for(let T=0,w=b.length/3-1;T<w;T+=3){let R=T+0,N=T+1,F=T+2;u.push(R,N,N,F,F,R)}}else return;let m=new(Ul(u)?qr:Xr)(u,1);m.version=x;let d=s.get(f);d&&e.remove(d),s.set(f,m)}function h(f){let u=s.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&l(f)}else l(f);return s.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function h0(i,e,t){let n;function r(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function c(u,p){i.drawElements(n,p,s,u*a),t.update(p,n,1)}function l(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,u*a,g),t.update(p,n,g))}function h(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,u,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function f(u,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<u.length;d++)l(u[d]/a,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,u,0,x,0,g);let d=0;for(let b=0;b<g;b++)d+=p[b]*x[b];t.update(d,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function u0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function d0(i,e,t){let n=new WeakMap,r=new xt;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let y=function(){F.dispose(),n.delete(o),o.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let w=o.attributes.position.count*T,R=1;w>e.maxTextureSize&&(R=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let N=new Float32Array(w*R*4*f),F=new Vr(N,w,R,f);F.type=yn,F.needsUpdate=!0;let G=T*4;for(let _=0;_<f;_++){let D=m[_],H=d[_],O=b[_],P=w*R*4*_;for(let A=0;A<D.count;A++){let L=A*G;p===!0&&(r.fromBufferAttribute(D,A),N[P+L+0]=r.x,N[P+L+1]=r.y,N[P+L+2]=r.z,N[P+L+3]=0),g===!0&&(r.fromBufferAttribute(H,A),N[P+L+4]=r.x,N[P+L+5]=r.y,N[P+L+6]=r.z,N[P+L+7]=0),x===!0&&(r.fromBufferAttribute(O,A),N[P+L+8]=r.x,N[P+L+9]=r.y,N[P+L+10]=r.z,N[P+L+11]=O.itemSize===4?r.w:1)}}u={count:f,texture:F,size:new Ke(w,R)},n.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function f0(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return f}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var Cu=new $t,hu=new Jr(1,1),Ru=new Vr,Iu=new na,Pu=new $r,uu=[],du=[],fu=new Float32Array(16),pu=new Float32Array(9),mu=new Float32Array(4);function ur(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=uu[r];if(s===void 0&&(s=new Float32Array(r),uu[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Et(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fo(i,e){let t=du[e];t===void 0&&(t=new Int32Array(e),du[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function p0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function m0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2fv(this.addr,e),Et(t,e)}}function g0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;i.uniform3fv(this.addr,e),Et(t,e)}}function x0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4fv(this.addr,e),Et(t,e)}}function y0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;mu.set(n),i.uniformMatrix2fv(this.addr,!1,mu),Et(t,n)}}function _0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;pu.set(n),i.uniformMatrix3fv(this.addr,!1,pu),Et(t,n)}}function v0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;fu.set(n),i.uniformMatrix4fv(this.addr,!1,fu),Et(t,n)}}function b0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function M0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2iv(this.addr,e),Et(t,e)}}function S0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3iv(this.addr,e),Et(t,e)}}function w0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4iv(this.addr,e),Et(t,e)}}function E0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function T0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2uiv(this.addr,e),Et(t,e)}}function A0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3uiv(this.addr,e),Et(t,e)}}function C0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4uiv(this.addr,e),Et(t,e)}}function R0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(hu.compareFunction=Nl,s=hu):s=Cu,t.setTexture2D(e||s,r)}function I0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Iu,r)}function P0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Pu,r)}function D0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Ru,r)}function L0(i){switch(i){case 5126:return p0;case 35664:return m0;case 35665:return g0;case 35666:return x0;case 35674:return y0;case 35675:return _0;case 35676:return v0;case 5124:case 35670:return b0;case 35667:case 35671:return M0;case 35668:case 35672:return S0;case 35669:case 35673:return w0;case 5125:return E0;case 36294:return T0;case 36295:return A0;case 36296:return C0;case 35678:case 36198:case 36298:case 36306:case 35682:return R0;case 35679:case 36299:case 36307:return I0;case 35680:case 36300:case 36308:case 36293:return P0;case 36289:case 36303:case 36311:case 36292:return D0}}function N0(i,e){i.uniform1fv(this.addr,e)}function F0(i,e){let t=ur(e,this.size,2);i.uniform2fv(this.addr,t)}function U0(i,e){let t=ur(e,this.size,3);i.uniform3fv(this.addr,t)}function O0(i,e){let t=ur(e,this.size,4);i.uniform4fv(this.addr,t)}function B0(i,e){let t=ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function k0(i,e){let t=ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function z0(i,e){let t=ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function H0(i,e){i.uniform1iv(this.addr,e)}function V0(i,e){i.uniform2iv(this.addr,e)}function G0(i,e){i.uniform3iv(this.addr,e)}function W0(i,e){i.uniform4iv(this.addr,e)}function X0(i,e){i.uniform1uiv(this.addr,e)}function q0(i,e){i.uniform2uiv(this.addr,e)}function Y0(i,e){i.uniform3uiv(this.addr,e)}function $0(i,e){i.uniform4uiv(this.addr,e)}function Z0(i,e,t){let n=this.cache,r=e.length,s=fo(t,r);wt(n,s)||(i.uniform1iv(this.addr,s),Et(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Cu,s[a])}function J0(i,e,t){let n=this.cache,r=e.length,s=fo(t,r);wt(n,s)||(i.uniform1iv(this.addr,s),Et(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Iu,s[a])}function K0(i,e,t){let n=this.cache,r=e.length,s=fo(t,r);wt(n,s)||(i.uniform1iv(this.addr,s),Et(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Pu,s[a])}function Q0(i,e,t){let n=this.cache,r=e.length,s=fo(t,r);wt(n,s)||(i.uniform1iv(this.addr,s),Et(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ru,s[a])}function j0(i){switch(i){case 5126:return N0;case 35664:return F0;case 35665:return U0;case 35666:return O0;case 35674:return B0;case 35675:return k0;case 35676:return z0;case 5124:case 35670:return H0;case 35667:case 35671:return V0;case 35668:case 35672:return G0;case 35669:case 35673:return W0;case 5125:return X0;case 36294:return q0;case 36295:return Y0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return Z0;case 35679:case 36299:case 36307:return J0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return Q0}}var Yl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=L0(t.type)}},$l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=j0(t.type)}},Zl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},ql=/(\w+)(\])?(\[|\.)?/g;function gu(i,e){i.seq.push(e),i.map[e.id]=e}function eg(i,e,t){let n=i.name,r=n.length;for(ql.lastIndex=0;;){let s=ql.exec(n),a=ql.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){gu(t,l===void 0?new Yl(o,i,e):new $l(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Zl(o),gu(t,f)),t=f}}}var hr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);eg(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function xu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var tg=37297,ng=0;function ig(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var yu=new Ye;function rg(i){tt._getMatrix(yu,tt.workingColorSpace,i);let e=`mat3( ${yu.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case kr:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function _u(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+ig(i.getShaderSource(e),o)}else return s}function sg(i,e){let t=rg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ag(i,e){let t;switch(e){case Nh:t="Linear";break;case Fh:t="Reinhard";break;case Uh:t="Cineon";break;case Oh:t="ACESFilmic";break;case kh:t="AgX";break;case zh:t="Neutral";break;case Bh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ho=new Q;function og(){tt.getLuminanceCoefficients(ho);let i=ho.x.toFixed(4),e=ho.y.toFixed(4),t=ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(os).join(`
`)}function cg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function os(i){return i!==""}function vu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(i){return i.replace(ug,fg)}var dg=new Map;function fg(i,e){let t=Ze[e];if(t===void 0){let n=dg.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Jl(t)}var pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mu(i){return i.replace(pg,mg)}function mg(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Su(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===fh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gn&&(e="SHADOWMAP_TYPE_VSM"),e}function xg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Si:case wi:e="ENVMAP_TYPE_CUBE";break;case es:e="ENVMAP_TYPE_CUBE_UV";break}return e}function yg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case wi:e="ENVMAP_MODE_REFRACTION";break}return e}function _g(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wl:e="ENVMAP_BLENDING_MULTIPLY";break;case Dh:e="ENVMAP_BLENDING_MIX";break;case Lh:e="ENVMAP_BLENDING_ADD";break}return e}function vg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function bg(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=gg(t),l=xg(t),h=yg(t),f=_g(t),u=vg(t),p=lg(t),g=cg(s),x=r.createProgram(),m,d,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(os).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(os).join(`
`),d.length>0&&(d+=`
`)):(m=[Su(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(os).join(`
`),d=[Su(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Fn?ag("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,sg("linearToOutputTexel",t.outputColorSpace),og(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(os).join(`
`)),a=Jl(a),a=vu(a,t),a=bu(a,t),o=Jl(o),o=vu(o,t),o=bu(o,t),a=Mu(a),o=Mu(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let T=b+m+a,w=b+d+o,R=xu(r,r.VERTEX_SHADER,T),N=xu(r,r.FRAGMENT_SHADER,w);r.attachShader(x,R),r.attachShader(x,N),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function F(D){if(i.debug.checkShaderErrors){let H=r.getProgramInfoLog(x)||"",O=r.getShaderInfoLog(R)||"",P=r.getShaderInfoLog(N)||"",A=H.trim(),L=O.trim(),q=P.trim(),U=!0,C=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,R,N);else{let V=_u(r,R,"vertex"),z=_u(r,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+A+`
`+V+`
`+z)}else A!==""?console.warn("THREE.WebGLProgram: Program Info Log:",A):(L===""||q==="")&&(C=!1);C&&(D.diagnostics={runnable:U,programLog:A,vertexShader:{log:L,prefix:m},fragmentShader:{log:q,prefix:d}})}r.deleteShader(R),r.deleteShader(N),G=new hr(r,x),y=hg(r,x)}let G;this.getUniforms=function(){return G===void 0&&F(this),G};let y;this.getAttributes=function(){return y===void 0&&F(this),y};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,tg)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ng++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=N,this}var Mg=0,Kl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ql(e),t.set(e,n)),n}},Ql=class{constructor(e){this.id=Mg++,this.code=e,this.usedTimes=0}};function Sg(i,e,t,n,r,s,a){let o=new Wr,c=new Kl,l=new Set,h=[],f=r.logarithmicDepthBuffer,u=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,_,D,H,O){let P=H.fog,A=O.geometry,L=y.isMeshStandardMaterial?H.environment:null,q=(y.isMeshStandardMaterial?t:e).get(y.envMap||L),U=q&&q.mapping===es?q.image.height:null,C=g[y.type];y.precision!==null&&(p=r.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let V=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,z=V!==void 0?V.length:0,X=0;A.morphAttributes.position!==void 0&&(X=1),A.morphAttributes.normal!==void 0&&(X=2),A.morphAttributes.color!==void 0&&(X=3);let te,ce,E,B;if(C){let st=_n[C];te=st.vertexShader,ce=st.fragmentShader}else te=y.vertexShader,ce=y.fragmentShader,c.update(y),E=c.getVertexShaderID(y),B=c.getFragmentShaderID(y);let k=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),Z=O.isInstancedMesh===!0,W=O.isBatchedMesh===!0,j=!!y.map,fe=!!y.matcap,M=!!q,ee=!!y.aoMap,ne=!!y.lightMap,he=!!y.bumpMap,ue=!!y.normalMap,Re=!!y.displacementMap,be=!!y.emissiveMap,Be=!!y.metalnessMap,ot=!!y.roughnessMap,et=y.anisotropy>0,I=y.clearcoat>0,v=y.dispersion>0,K=y.iridescence>0,le=y.sheen>0,pe=y.transmission>0,ae=et&&!!y.anisotropyMap,Pe=I&&!!y.clearcoatMap,ve=I&&!!y.clearcoatNormalMap,De=I&&!!y.clearcoatRoughnessMap,Ue=K&&!!y.iridescenceMap,ye=K&&!!y.iridescenceThicknessMap,Ae=le&&!!y.sheenColorMap,Ge=le&&!!y.sheenRoughnessMap,Oe=!!y.specularMap,Ee=!!y.specularColorMap,$e=!!y.specularIntensityMap,Y=pe&&!!y.transmissionMap,_e=pe&&!!y.thicknessMap,Me=!!y.gradientMap,Ie=!!y.alphaMap,ge=y.alphaTest>0,de=!!y.alphaHash,Fe=!!y.extensions,qe=Fn;y.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(qe=i.toneMapping);let ut={shaderID:C,shaderType:y.type,shaderName:y.name,vertexShader:te,fragmentShader:ce,defines:y.defines,customVertexShaderID:E,customFragmentShaderID:B,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:W,batchingColor:W&&O._colorsTexture!==null,instancing:Z,instancingColor:Z&&O.instanceColor!==null,instancingMorph:Z&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:vi,alphaToCoverage:!!y.alphaToCoverage,map:j,matcap:fe,envMap:M,envMapMode:M&&q.mapping,envMapCubeUVHeight:U,aoMap:ee,lightMap:ne,bumpMap:he,normalMap:ue,displacementMap:u&&Re,emissiveMap:be,normalMapObjectSpace:ue&&y.normalMapType===Xh,normalMapTangentSpace:ue&&y.normalMapType===Wh,metalnessMap:Be,roughnessMap:ot,anisotropy:et,anisotropyMap:ae,clearcoat:I,clearcoatMap:Pe,clearcoatNormalMap:ve,clearcoatRoughnessMap:De,dispersion:v,iridescence:K,iridescenceMap:Ue,iridescenceThicknessMap:ye,sheen:le,sheenColorMap:Ae,sheenRoughnessMap:Ge,specularMap:Oe,specularColorMap:Ee,specularIntensityMap:$e,transmission:pe,transmissionMap:Y,thicknessMap:_e,gradientMap:Me,opaque:y.transparent===!1&&y.blending===yi&&y.alphaToCoverage===!1,alphaMap:Ie,alphaTest:ge,alphaHash:de,combine:y.combine,mapUv:j&&x(y.map.channel),aoMapUv:ee&&x(y.aoMap.channel),lightMapUv:ne&&x(y.lightMap.channel),bumpMapUv:he&&x(y.bumpMap.channel),normalMapUv:ue&&x(y.normalMap.channel),displacementMapUv:Re&&x(y.displacementMap.channel),emissiveMapUv:be&&x(y.emissiveMap.channel),metalnessMapUv:Be&&x(y.metalnessMap.channel),roughnessMapUv:ot&&x(y.roughnessMap.channel),anisotropyMapUv:ae&&x(y.anisotropyMap.channel),clearcoatMapUv:Pe&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:ve&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&x(y.sheenRoughnessMap.channel),specularMapUv:Oe&&x(y.specularMap.channel),specularColorMapUv:Ee&&x(y.specularColorMap.channel),specularIntensityMapUv:$e&&x(y.specularIntensityMap.channel),transmissionMapUv:Y&&x(y.transmissionMap.channel),thicknessMapUv:_e&&x(y.thicknessMap.channel),alphaMapUv:Ie&&x(y.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(ue||et),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!A.attributes.uv&&(j||Ie),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:re,skinning:O.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:X,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,decodeVideoTexture:j&&y.map.isVideoTexture===!0&&tt.getTransfer(y.map.colorSpace)===lt,decodeVideoTextureEmissive:be&&y.emissiveMap.isVideoTexture===!0&&tt.getTransfer(y.emissiveMap.colorSpace)===lt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ht,flipSided:y.side===Ot,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Fe&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&y.extensions.multiDraw===!0||W)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut}function d(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)_.push(D),_.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(b(_,y),T(_,y),_.push(i.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function b(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function T(y,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),y.push(o.mask)}function w(y){let _=g[y.type],D;if(_){let H=_n[_];D=nu.clone(H.uniforms)}else D=y.uniforms;return D}function R(y,_){let D;for(let H=0,O=h.length;H<O;H++){let P=h[H];if(P.cacheKey===_){D=P,++D.usedTimes;break}}return D===void 0&&(D=new bg(i,_,y,s),h.push(D)),D}function N(y){if(--y.usedTimes===0){let _=h.indexOf(y);h[_]=h[h.length-1],h.pop(),y.destroy()}}function F(y){c.remove(y)}function G(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:w,acquireProgram:R,releaseProgram:N,releaseShaderCache:F,programs:h,dispose:G}}function wg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Eg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function wu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Eu(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(f,u,p,g,x,m){let d=i[e];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[e]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=m),e++,d}function o(f,u,p,g,x,m){let d=a(f,u,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):t.push(d)}function c(f,u,p,g,x,m){let d=a(f,u,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function l(f,u){t.length>1&&t.sort(f||Eg),n.length>1&&n.sort(u||wu),r.length>1&&r.sort(u||wu)}function h(){for(let f=e,u=i.length;f<u;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:h,sort:l}}function Tg(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Eu,i.set(n,[a])):r>=s.length?(a=new Eu,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ag(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Q,color:new Xe};break;case"SpotLight":t={position:new Q,direction:new Q,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[e.id]=t,t}}}function Cg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Rg=0;function Ig(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Pg(i){let e=new Ag,t=Cg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Q);let r=new Q,s=new St,a=new St;function o(l){let h=0,f=0,u=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,b=0,T=0,w=0,R=0,N=0,F=0;l.sort(Ig);for(let y=0,_=l.length;y<_;y++){let D=l[y],H=D.color,O=D.intensity,P=D.distance,A=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=H.r*O,f+=H.g*O,u+=H.b*O;else if(D.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(D.sh.coefficients[L],O);F++}else if(D.isDirectionalLight){let L=e.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,U=t.get(D);U.shadowIntensity=q.intensity,U.shadowBias=q.bias,U.shadowNormalBias=q.normalBias,U.shadowRadius=q.radius,U.shadowMapSize=q.mapSize,n.directionalShadow[p]=U,n.directionalShadowMap[p]=A,n.directionalShadowMatrix[p]=D.shadow.matrix,b++}n.directional[p]=L,p++}else if(D.isSpotLight){let L=e.get(D);L.position.setFromMatrixPosition(D.matrixWorld),L.color.copy(H).multiplyScalar(O),L.distance=P,L.coneCos=Math.cos(D.angle),L.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),L.decay=D.decay,n.spot[x]=L;let q=D.shadow;if(D.map&&(n.spotLightMap[R]=D.map,R++,q.updateMatrices(D),D.castShadow&&N++),n.spotLightMatrix[x]=q.matrix,D.castShadow){let U=t.get(D);U.shadowIntensity=q.intensity,U.shadowBias=q.bias,U.shadowNormalBias=q.normalBias,U.shadowRadius=q.radius,U.shadowMapSize=q.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=A,w++}x++}else if(D.isRectAreaLight){let L=e.get(D);L.color.copy(H).multiplyScalar(O),L.halfWidth.set(D.width*.5,0,0),L.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=L,m++}else if(D.isPointLight){let L=e.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),L.distance=D.distance,L.decay=D.decay,D.castShadow){let q=D.shadow,U=t.get(D);U.shadowIntensity=q.intensity,U.shadowBias=q.bias,U.shadowNormalBias=q.normalBias,U.shadowRadius=q.radius,U.shadowMapSize=q.mapSize,U.shadowCameraNear=q.camera.near,U.shadowCameraFar=q.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=A,n.pointShadowMatrix[g]=D.shadow.matrix,T++}n.point[g]=L,g++}else if(D.isHemisphereLight){let L=e.get(D);L.skyColor.copy(D.color).multiplyScalar(O),L.groundColor.copy(D.groundColor).multiplyScalar(O),n.hemi[d]=L,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let G=n.hash;(G.directionalLength!==p||G.pointLength!==g||G.spotLength!==x||G.rectAreaLength!==m||G.hemiLength!==d||G.numDirectionalShadows!==b||G.numPointShadows!==T||G.numSpotShadows!==w||G.numSpotMaps!==R||G.numLightProbes!==F)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=w+R-N,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=F,G.directionalLength=p,G.pointLength=g,G.spotLength=x,G.rectAreaLength=m,G.hemiLength=d,G.numDirectionalShadows=b,G.numPointShadows=T,G.numSpotShadows=w,G.numSpotMaps=R,G.numLightProbes=F,n.version=Rg++)}function c(l,h){let f=0,u=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,b=l.length;d<b;d++){let T=l[d];if(T.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),f++}else if(T.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let w=n.rectArea[g];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(m),a.identity(),s.copy(T.matrixWorld),s.premultiply(m),a.extractRotation(s),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){let w=n.point[u];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(m),u++}else if(T.isHemisphereLight){let w=n.hemi[x];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function Tu(i){let e=new Pg(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function Dg(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Tu(i),e.set(r,[o])):s>=a.length?(o=new Tu(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Lg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ng=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Fg(i,e,t){let n=new Zr,r=new Ke,s=new Ke,a=new xt,o=new sa({depthPacking:Gh}),c=new aa,l={},h=t.maxTextureSize,f={[Rn]:Ot,[Ot]:Rn,[Ht]:Ht},u=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:Lg,fragmentShader:Ng}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ct;g.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Lt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bl;let d=this.type;this.render=function(N,F,G){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||N.length===0)return;let y=i.getRenderTarget(),_=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Nn),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let O=d!==gn&&this.type===gn,P=d===gn&&this.type!==gn;for(let A=0,L=N.length;A<L;A++){let q=N[A],U=q.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let C=U.getFrameExtents();if(r.multiply(C),s.copy(U.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/C.x),r.x=s.x*C.x,U.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/C.y),r.y=s.y*C.y,U.mapSize.y=s.y)),U.map===null||O===!0||P===!0){let z=this.type!==gn?{minFilter:rn,magFilter:rn}:{};U.map!==null&&U.map.dispose(),U.map=new pn(r.x,r.y,z),U.map.texture.name=q.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let V=U.getViewportCount();for(let z=0;z<V;z++){let X=U.getViewport(z);a.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),H.viewport(a),U.updateMatrices(q,z),n=U.getFrustum(),w(F,G,U.camera,q,this.type)}U.isPointLightShadow!==!0&&this.type===gn&&b(U,G),U.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(y,_,D)};function b(N,F){let G=e.update(x);u.defines.VSM_SAMPLES!==N.blurSamples&&(u.defines.VSM_SAMPLES=N.blurSamples,p.defines.VSM_SAMPLES=N.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new pn(r.x,r.y)),u.uniforms.shadow_pass.value=N.map.texture,u.uniforms.resolution.value=N.mapSize,u.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(F,null,G,u,x,null),p.uniforms.shadow_pass.value=N.mapPass.texture,p.uniforms.resolution.value=N.mapSize,p.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(F,null,G,p,x,null)}function T(N,F,G,y){let _=null,D=G.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(D!==void 0)_=D;else if(_=G.isPointLight===!0?c:o,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){let H=_.uuid,O=F.uuid,P=l[H];P===void 0&&(P={},l[H]=P);let A=P[O];A===void 0&&(A=_.clone(),P[O]=A,F.addEventListener("dispose",R)),_=A}if(_.visible=F.visible,_.wireframe=F.wireframe,y===gn?_.side=F.shadowSide!==null?F.shadowSide:F.side:_.side=F.shadowSide!==null?F.shadowSide:f[F.side],_.alphaMap=F.alphaMap,_.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,_.map=F.map,_.clipShadows=F.clipShadows,_.clippingPlanes=F.clippingPlanes,_.clipIntersection=F.clipIntersection,_.displacementMap=F.displacementMap,_.displacementScale=F.displacementScale,_.displacementBias=F.displacementBias,_.wireframeLinewidth=F.wireframeLinewidth,_.linewidth=F.linewidth,G.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let H=i.properties.get(_);H.light=G}return _}function w(N,F,G,y,_){if(N.visible===!1)return;if(N.layers.test(F.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&_===gn)&&(!N.frustumCulled||n.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,N.matrixWorld);let O=e.update(N),P=N.material;if(Array.isArray(P)){let A=O.groups;for(let L=0,q=A.length;L<q;L++){let U=A[L],C=P[U.materialIndex];if(C&&C.visible){let V=T(N,C,y,_);N.onBeforeShadow(i,N,F,G,O,V,U),i.renderBufferDirect(G,null,O,V,N,U),N.onAfterShadow(i,N,F,G,O,V,U)}}}else if(P.visible){let A=T(N,P,y,_);N.onBeforeShadow(i,N,F,G,O,A,null),i.renderBufferDirect(G,null,O,A,N,null),N.onAfterShadow(i,N,F,G,O,A,null)}}let H=N.children;for(let O=0,P=H.length;O<P;O++)w(H[O],F,G,y,_)}function R(N){N.target.removeEventListener("dispose",R);for(let G in l){let y=l[G],_=N.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}var Ug={[ya]:_a,[va]:Sa,[ba]:wa,[_i]:Ma,[_a]:ya,[Sa]:va,[wa]:ba,[Ma]:_i};function Og(i,e){function t(){let Y=!1,_e=new xt,Me=null,Ie=new xt(0,0,0,0);return{setMask:function(ge){Me!==ge&&!Y&&(i.colorMask(ge,ge,ge,ge),Me=ge)},setLocked:function(ge){Y=ge},setClear:function(ge,de,Fe,qe,ut){ut===!0&&(ge*=qe,de*=qe,Fe*=qe),_e.set(ge,de,Fe,qe),Ie.equals(_e)===!1&&(i.clearColor(ge,de,Fe,qe),Ie.copy(_e))},reset:function(){Y=!1,Me=null,Ie.set(-1,0,0,0)}}}function n(){let Y=!1,_e=!1,Me=null,Ie=null,ge=null;return{setReversed:function(de){if(_e!==de){let Fe=e.get("EXT_clip_control");de?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),_e=de;let qe=ge;ge=null,this.setClear(qe)}},getReversed:function(){return _e},setTest:function(de){de?k(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(de){Me!==de&&!Y&&(i.depthMask(de),Me=de)},setFunc:function(de){if(_e&&(de=Ug[de]),Ie!==de){switch(de){case ya:i.depthFunc(i.NEVER);break;case _a:i.depthFunc(i.ALWAYS);break;case va:i.depthFunc(i.LESS);break;case _i:i.depthFunc(i.LEQUAL);break;case ba:i.depthFunc(i.EQUAL);break;case Ma:i.depthFunc(i.GEQUAL);break;case Sa:i.depthFunc(i.GREATER);break;case wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=de}},setLocked:function(de){Y=de},setClear:function(de){ge!==de&&(_e&&(de=1-de),i.clearDepth(de),ge=de)},reset:function(){Y=!1,Me=null,Ie=null,ge=null,_e=!1}}}function r(){let Y=!1,_e=null,Me=null,Ie=null,ge=null,de=null,Fe=null,qe=null,ut=null;return{setTest:function(st){Y||(st?k(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(st){_e!==st&&!Y&&(i.stencilMask(st),_e=st)},setFunc:function(st,bn,dn){(Me!==st||Ie!==bn||ge!==dn)&&(i.stencilFunc(st,bn,dn),Me=st,Ie=bn,ge=dn)},setOp:function(st,bn,dn){(de!==st||Fe!==bn||qe!==dn)&&(i.stencilOp(st,bn,dn),de=st,Fe=bn,qe=dn)},setLocked:function(st){Y=st},setClear:function(st){ut!==st&&(i.clearStencil(st),ut=st)},reset:function(){Y=!1,_e=null,Me=null,Ie=null,ge=null,de=null,Fe=null,qe=null,ut=null}}}let s=new t,a=new n,o=new r,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,p=[],g=null,x=!1,m=null,d=null,b=null,T=null,w=null,R=null,N=null,F=new Xe(0,0,0),G=0,y=!1,_=null,D=null,H=null,O=null,P=null,A=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,q=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(U)[1]),L=q>=1):U.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),L=q>=2);let C=null,V={},z=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),te=new xt().fromArray(z),ce=new xt().fromArray(X);function E(Y,_e,Me,Ie){let ge=new Uint8Array(4),de=i.createTexture();i.bindTexture(Y,de),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<Me;Fe++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(_e+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return de}let B={};B[i.TEXTURE_2D]=E(i.TEXTURE_2D,i.TEXTURE_2D,1),B[i.TEXTURE_CUBE_MAP]=E(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[i.TEXTURE_2D_ARRAY]=E(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),B[i.TEXTURE_3D]=E(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),k(i.DEPTH_TEST),a.setFunc(_i),he(!1),ue(vl),k(i.CULL_FACE),ee(Nn);function k(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function re(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function Z(Y,_e){return f[Y]!==_e?(i.bindFramebuffer(Y,_e),f[Y]=_e,Y===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=_e),Y===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function W(Y,_e){let Me=p,Ie=!1;if(Y){Me=u.get(_e),Me===void 0&&(Me=[],u.set(_e,Me));let ge=Y.textures;if(Me.length!==ge.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Fe=ge.length;de<Fe;de++)Me[de]=i.COLOR_ATTACHMENT0+de;Me.length=ge.length,Ie=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(Me)}function j(Y){return g!==Y?(i.useProgram(Y),g=Y,!0):!1}let fe={[Qn]:i.FUNC_ADD,[mh]:i.FUNC_SUBTRACT,[gh]:i.FUNC_REVERSE_SUBTRACT};fe[xh]=i.MIN,fe[yh]=i.MAX;let M={[_h]:i.ZERO,[vh]:i.ONE,[bh]:i.SRC_COLOR,[$s]:i.SRC_ALPHA,[Ah]:i.SRC_ALPHA_SATURATE,[Eh]:i.DST_COLOR,[Sh]:i.DST_ALPHA,[Mh]:i.ONE_MINUS_SRC_COLOR,[Zs]:i.ONE_MINUS_SRC_ALPHA,[Th]:i.ONE_MINUS_DST_COLOR,[wh]:i.ONE_MINUS_DST_ALPHA,[Ch]:i.CONSTANT_COLOR,[Rh]:i.ONE_MINUS_CONSTANT_COLOR,[Ih]:i.CONSTANT_ALPHA,[Ph]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(Y,_e,Me,Ie,ge,de,Fe,qe,ut,st){if(Y===Nn){x===!0&&(re(i.BLEND),x=!1);return}if(x===!1&&(k(i.BLEND),x=!0),Y!==ph){if(Y!==m||st!==y){if((d!==Qn||w!==Qn)&&(i.blendEquation(i.FUNC_ADD),d=Qn,w=Qn),st)switch(Y){case yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kt:i.blendFunc(i.ONE,i.ONE);break;case Ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ml:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}b=null,T=null,R=null,N=null,F.set(0,0,0),G=0,m=Y,y=st}return}ge=ge||_e,de=de||Me,Fe=Fe||Ie,(_e!==d||ge!==w)&&(i.blendEquationSeparate(fe[_e],fe[ge]),d=_e,w=ge),(Me!==b||Ie!==T||de!==R||Fe!==N)&&(i.blendFuncSeparate(M[Me],M[Ie],M[de],M[Fe]),b=Me,T=Ie,R=de,N=Fe),(qe.equals(F)===!1||ut!==G)&&(i.blendColor(qe.r,qe.g,qe.b,ut),F.copy(qe),G=ut),m=Y,y=!1}function ne(Y,_e){Y.side===Ht?re(i.CULL_FACE):k(i.CULL_FACE);let Me=Y.side===Ot;_e&&(Me=!Me),he(Me),Y.blending===yi&&Y.transparent===!1?ee(Nn):ee(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),s.setMask(Y.colorWrite);let Ie=Y.stencilWrite;o.setTest(Ie),Ie&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),be(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(Y){_!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),_=Y)}function ue(Y){Y!==uh?(k(i.CULL_FACE),Y!==D&&(Y===vl?i.cullFace(i.BACK):Y===dh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),D=Y}function Re(Y){Y!==H&&(L&&i.lineWidth(Y),H=Y)}function be(Y,_e,Me){Y?(k(i.POLYGON_OFFSET_FILL),(O!==_e||P!==Me)&&(i.polygonOffset(_e,Me),O=_e,P=Me)):re(i.POLYGON_OFFSET_FILL)}function Be(Y){Y?k(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function ot(Y){Y===void 0&&(Y=i.TEXTURE0+A-1),C!==Y&&(i.activeTexture(Y),C=Y)}function et(Y,_e,Me){Me===void 0&&(C===null?Me=i.TEXTURE0+A-1:Me=C);let Ie=V[Me];Ie===void 0&&(Ie={type:void 0,texture:void 0},V[Me]=Ie),(Ie.type!==Y||Ie.texture!==_e)&&(C!==Me&&(i.activeTexture(Me),C=Me),i.bindTexture(Y,_e||B[Y]),Ie.type=Y,Ie.texture=_e)}function I(){let Y=V[C];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function le(){try{i.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pe(){try{i.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Pe(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ve(){try{i.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function De(){try{i.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ue(){try{i.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ye(){try{i.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ae(Y){te.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),te.copy(Y))}function Ge(Y){ce.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),ce.copy(Y))}function Oe(Y,_e){let Me=l.get(_e);Me===void 0&&(Me=new WeakMap,l.set(_e,Me));let Ie=Me.get(Y);Ie===void 0&&(Ie=i.getUniformBlockIndex(_e,Y.name),Me.set(Y,Ie))}function Ee(Y,_e){let Ie=l.get(_e).get(Y);c.get(_e)!==Ie&&(i.uniformBlockBinding(_e,Ie,Y.__bindingPointIndex),c.set(_e,Ie))}function $e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},C=null,V={},f={},u=new WeakMap,p=[],g=null,x=!1,m=null,d=null,b=null,T=null,w=null,R=null,N=null,F=new Xe(0,0,0),G=0,y=!1,_=null,D=null,H=null,O=null,P=null,te.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:k,disable:re,bindFramebuffer:Z,drawBuffers:W,useProgram:j,setBlending:ee,setMaterial:ne,setFlipSided:he,setCullFace:ue,setLineWidth:Re,setPolygonOffset:be,setScissorTest:Be,activeTexture:ot,bindTexture:et,unbindTexture:I,compressedTexImage2D:v,compressedTexImage3D:K,texImage2D:Ue,texImage3D:ye,updateUBOMapping:Oe,uniformBlockBinding:Ee,texStorage2D:ve,texStorage3D:De,texSubImage2D:le,texSubImage3D:pe,compressedTexSubImage2D:ae,compressedTexSubImage3D:Pe,scissor:Ae,viewport:Ge,reset:$e}}function Bg(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ke,h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,v){return p?new OffscreenCanvas(I,v):Hr("canvas")}function x(I,v,K){let le=1,pe=et(I);if((pe.width>K||pe.height>K)&&(le=K/Math.max(pe.width,pe.height)),le<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ae=Math.floor(le*pe.width),Pe=Math.floor(le*pe.height);f===void 0&&(f=g(ae,Pe));let ve=v?g(ae,Pe):f;return ve.width=ae,ve.height=Pe,ve.getContext("2d").drawImage(I,0,0,ae,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+ae+"x"+Pe+")."),ve}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),I;return I}function m(I){return I.generateMipmaps}function d(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(I,v,K,le,pe=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ae=v;if(v===i.RED&&(K===i.FLOAT&&(ae=i.R32F),K===i.HALF_FLOAT&&(ae=i.R16F),K===i.UNSIGNED_BYTE&&(ae=i.R8)),v===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ae=i.R8UI),K===i.UNSIGNED_SHORT&&(ae=i.R16UI),K===i.UNSIGNED_INT&&(ae=i.R32UI),K===i.BYTE&&(ae=i.R8I),K===i.SHORT&&(ae=i.R16I),K===i.INT&&(ae=i.R32I)),v===i.RG&&(K===i.FLOAT&&(ae=i.RG32F),K===i.HALF_FLOAT&&(ae=i.RG16F),K===i.UNSIGNED_BYTE&&(ae=i.RG8)),v===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ae=i.RG8UI),K===i.UNSIGNED_SHORT&&(ae=i.RG16UI),K===i.UNSIGNED_INT&&(ae=i.RG32UI),K===i.BYTE&&(ae=i.RG8I),K===i.SHORT&&(ae=i.RG16I),K===i.INT&&(ae=i.RG32I)),v===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),K===i.UNSIGNED_INT&&(ae=i.RGB32UI),K===i.BYTE&&(ae=i.RGB8I),K===i.SHORT&&(ae=i.RGB16I),K===i.INT&&(ae=i.RGB32I)),v===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),K===i.UNSIGNED_INT&&(ae=i.RGBA32UI),K===i.BYTE&&(ae=i.RGBA8I),K===i.SHORT&&(ae=i.RGBA16I),K===i.INT&&(ae=i.RGBA32I)),v===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),v===i.RGBA){let Pe=pe?kr:tt.getTransfer(le);K===i.FLOAT&&(ae=i.RGBA32F),K===i.HALF_FLOAT&&(ae=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ae=Pe===lt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function w(I,v){let K;return I?v===null||v===ri||v===ar?K=i.DEPTH24_STENCIL8:v===yn?K=i.DEPTH32F_STENCIL8:v===rr&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ri||v===ar?K=i.DEPTH_COMPONENT24:v===yn?K=i.DEPTH_COMPONENT32F:v===rr&&(K=i.DEPTH_COMPONENT16),K}function R(I,v){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==rn&&I.minFilter!==hn?Math.log2(Math.max(v.width,v.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?v.mipmaps.length:1}function N(I){let v=I.target;v.removeEventListener("dispose",N),G(v),v.isVideoTexture&&h.delete(v)}function F(I){let v=I.target;v.removeEventListener("dispose",F),_(v)}function G(I){let v=n.get(I);if(v.__webglInit===void 0)return;let K=I.source,le=u.get(K);if(le){let pe=le[v.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&y(I),Object.keys(le).length===0&&u.delete(K)}n.remove(I)}function y(I){let v=n.get(I);i.deleteTexture(v.__webglTexture);let K=I.source,le=u.get(K);delete le[v.__cacheKey],a.memory.textures--}function _(I){let v=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(v.__webglFramebuffer[le]))for(let pe=0;pe<v.__webglFramebuffer[le].length;pe++)i.deleteFramebuffer(v.__webglFramebuffer[le][pe]);else i.deleteFramebuffer(v.__webglFramebuffer[le]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[le])}else{if(Array.isArray(v.__webglFramebuffer))for(let le=0;le<v.__webglFramebuffer.length;le++)i.deleteFramebuffer(v.__webglFramebuffer[le]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let le=0;le<v.__webglColorRenderbuffer.length;le++)v.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[le]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let K=I.textures;for(let le=0,pe=K.length;le<pe;le++){let ae=n.get(K[le]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),a.memory.textures--),n.remove(K[le])}n.remove(I)}let D=0;function H(){D=0}function O(){let I=D;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),D+=1,I}function P(I){let v=[];return v.push(I.wrapS),v.push(I.wrapT),v.push(I.wrapR||0),v.push(I.magFilter),v.push(I.minFilter),v.push(I.anisotropy),v.push(I.internalFormat),v.push(I.format),v.push(I.type),v.push(I.generateMipmaps),v.push(I.premultiplyAlpha),v.push(I.flipY),v.push(I.unpackAlignment),v.push(I.colorSpace),v.join()}function A(I,v){let K=n.get(I);if(I.isVideoTexture&&Be(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&K.__version!==I.version){let le=I.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(K,I,v);return}}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+v)}function L(I,v){let K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){B(K,I,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+v)}function q(I,v){let K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){B(K,I,v);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+v)}function U(I,v){let K=n.get(I);if(I.version>0&&K.__version!==I.version){k(K,I,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+v)}let C={[Js]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[Ks]:i.MIRRORED_REPEAT},V={[rn]:i.NEAREST,[Hh]:i.NEAREST_MIPMAP_NEAREST,[ts]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[Aa]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},z={[qh]:i.NEVER,[Qh]:i.ALWAYS,[Yh]:i.LESS,[Nl]:i.LEQUAL,[$h]:i.EQUAL,[Kh]:i.GEQUAL,[Zh]:i.GREATER,[Jh]:i.NOTEQUAL};function X(I,v){if(v.type===yn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===hn||v.magFilter===Aa||v.magFilter===ts||v.magFilter===ii||v.minFilter===hn||v.minFilter===Aa||v.minFilter===ts||v.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,C[v.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,C[v.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,C[v.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,V[v.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,V[v.minFilter]),v.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,z[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===rn||v.minFilter!==ts&&v.minFilter!==ii||v.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function te(I,v){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,v.addEventListener("dispose",N));let le=v.source,pe=u.get(le);pe===void 0&&(pe={},u.set(le,pe));let ae=P(v);if(ae!==I.__cacheKey){pe[ae]===void 0&&(pe[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),pe[ae].usedTimes++;let Pe=pe[I.__cacheKey];Pe!==void 0&&(pe[I.__cacheKey].usedTimes--,Pe.usedTimes===0&&y(v)),I.__cacheKey=ae,I.__webglTexture=pe[ae].texture}return K}function ce(I,v,K){return Math.floor(Math.floor(I/K)/v)}function E(I,v,K,le){let ae=I.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,K,le,v.data);else{ae.sort((ye,Ae)=>ye.start-Ae.start);let Pe=0;for(let ye=1;ye<ae.length;ye++){let Ae=ae[Pe],Ge=ae[ye],Oe=Ae.start+Ae.count,Ee=ce(Ge.start,v.width,4),$e=ce(Ae.start,v.width,4);Ge.start<=Oe+1&&Ee===$e&&ce(Ge.start+Ge.count-1,v.width,4)===Ee?Ae.count=Math.max(Ae.count,Ge.start+Ge.count-Ae.start):(++Pe,ae[Pe]=Ge)}ae.length=Pe+1;let ve=i.getParameter(i.UNPACK_ROW_LENGTH),De=i.getParameter(i.UNPACK_SKIP_PIXELS),Ue=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let ye=0,Ae=ae.length;ye<Ae;ye++){let Ge=ae[ye],Oe=Math.floor(Ge.start/4),Ee=Math.ceil(Ge.count/4),$e=Oe%v.width,Y=Math.floor(Oe/v.width),_e=Ee,Me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),i.pixelStorei(i.UNPACK_SKIP_ROWS,Y),t.texSubImage2D(i.TEXTURE_2D,0,$e,Y,_e,Me,K,le,v.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ve),i.pixelStorei(i.UNPACK_SKIP_PIXELS,De),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ue)}}function B(I,v,K){let le=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(le=i.TEXTURE_3D);let pe=te(I,v),ae=v.source;t.bindTexture(le,I.__webglTexture,i.TEXTURE0+K);let Pe=n.get(ae);if(ae.version!==Pe.__version||pe===!0){t.activeTexture(i.TEXTURE0+K);let ve=tt.getPrimaries(tt.workingColorSpace),De=v.colorSpace===Un?null:tt.getPrimaries(v.colorSpace),Ue=v.colorSpace===Un||ve===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let ye=x(v.image,!1,r.maxTextureSize);ye=ot(v,ye);let Ae=s.convert(v.format,v.colorSpace),Ge=s.convert(v.type),Oe=T(v.internalFormat,Ae,Ge,v.colorSpace,v.isVideoTexture);X(le,v);let Ee,$e=v.mipmaps,Y=v.isVideoTexture!==!0,_e=Pe.__version===void 0||pe===!0,Me=ae.dataReady,Ie=R(v,ye);if(v.isDepthTexture)Oe=w(v.format===or,v.type),_e&&(Y?t.texStorage2D(i.TEXTURE_2D,1,Oe,ye.width,ye.height):t.texImage2D(i.TEXTURE_2D,0,Oe,ye.width,ye.height,0,Ae,Ge,null));else if(v.isDataTexture)if($e.length>0){Y&&_e&&t.texStorage2D(i.TEXTURE_2D,Ie,Oe,$e[0].width,$e[0].height);for(let ge=0,de=$e.length;ge<de;ge++)Ee=$e[ge],Y?Me&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ee.width,Ee.height,Ae,Ge,Ee.data):t.texImage2D(i.TEXTURE_2D,ge,Oe,Ee.width,Ee.height,0,Ae,Ge,Ee.data);v.generateMipmaps=!1}else Y?(_e&&t.texStorage2D(i.TEXTURE_2D,Ie,Oe,ye.width,ye.height),Me&&E(v,ye,Ae,Ge)):t.texImage2D(i.TEXTURE_2D,0,Oe,ye.width,ye.height,0,Ae,Ge,ye.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Y&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Oe,$e[0].width,$e[0].height,ye.depth);for(let ge=0,de=$e.length;ge<de;ge++)if(Ee=$e[ge],v.format!==sn)if(Ae!==null)if(Y){if(Me)if(v.layerUpdates.size>0){let Fe=zl(Ee.width,Ee.height,v.format,v.type);for(let qe of v.layerUpdates){let ut=Ee.data.subarray(qe*Fe/Ee.data.BYTES_PER_ELEMENT,(qe+1)*Fe/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,qe,Ee.width,Ee.height,1,Ae,ut)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ee.width,Ee.height,ye.depth,Ae,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,Oe,Ee.width,Ee.height,ye.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ee.width,Ee.height,ye.depth,Ae,Ge,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,Oe,Ee.width,Ee.height,ye.depth,0,Ae,Ge,Ee.data)}else{Y&&_e&&t.texStorage2D(i.TEXTURE_2D,Ie,Oe,$e[0].width,$e[0].height);for(let ge=0,de=$e.length;ge<de;ge++)Ee=$e[ge],v.format!==sn?Ae!==null?Y?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,Ee.width,Ee.height,Ae,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,Oe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Me&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ee.width,Ee.height,Ae,Ge,Ee.data):t.texImage2D(i.TEXTURE_2D,ge,Oe,Ee.width,Ee.height,0,Ae,Ge,Ee.data)}else if(v.isDataArrayTexture)if(Y){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Oe,ye.width,ye.height,ye.depth),Me)if(v.layerUpdates.size>0){let ge=zl(ye.width,ye.height,v.format,v.type);for(let de of v.layerUpdates){let Fe=ye.data.subarray(de*ge/ye.data.BYTES_PER_ELEMENT,(de+1)*ge/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,ye.width,ye.height,1,Ae,Ge,Fe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Ae,Ge,ye.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,ye.width,ye.height,ye.depth,0,Ae,Ge,ye.data);else if(v.isData3DTexture)Y?(_e&&t.texStorage3D(i.TEXTURE_3D,Ie,Oe,ye.width,ye.height,ye.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Ae,Ge,ye.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,ye.width,ye.height,ye.depth,0,Ae,Ge,ye.data);else if(v.isFramebufferTexture){if(_e)if(Y)t.texStorage2D(i.TEXTURE_2D,Ie,Oe,ye.width,ye.height);else{let ge=ye.width,de=ye.height;for(let Fe=0;Fe<Ie;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,Oe,ge,de,0,Ae,Ge,null),ge>>=1,de>>=1}}else if($e.length>0){if(Y&&_e){let ge=et($e[0]);t.texStorage2D(i.TEXTURE_2D,Ie,Oe,ge.width,ge.height)}for(let ge=0,de=$e.length;ge<de;ge++)Ee=$e[ge],Y?Me&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ae,Ge,Ee):t.texImage2D(i.TEXTURE_2D,ge,Oe,Ae,Ge,Ee);v.generateMipmaps=!1}else if(Y){if(_e){let ge=et(ye);t.texStorage2D(i.TEXTURE_2D,Ie,Oe,ge.width,ge.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Ge,ye)}else t.texImage2D(i.TEXTURE_2D,0,Oe,Ae,Ge,ye);m(v)&&d(le),Pe.__version=ae.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function k(I,v,K){if(v.image.length!==6)return;let le=te(I,v),pe=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+K);let ae=n.get(pe);if(pe.version!==ae.__version||le===!0){t.activeTexture(i.TEXTURE0+K);let Pe=tt.getPrimaries(tt.workingColorSpace),ve=v.colorSpace===Un?null:tt.getPrimaries(v.colorSpace),De=v.colorSpace===Un||Pe===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Ue=v.isCompressedTexture||v.image[0].isCompressedTexture,ye=v.image[0]&&v.image[0].isDataTexture,Ae=[];for(let de=0;de<6;de++)!Ue&&!ye?Ae[de]=x(v.image[de],!0,r.maxCubemapSize):Ae[de]=ye?v.image[de].image:v.image[de],Ae[de]=ot(v,Ae[de]);let Ge=Ae[0],Oe=s.convert(v.format,v.colorSpace),Ee=s.convert(v.type),$e=T(v.internalFormat,Oe,Ee,v.colorSpace),Y=v.isVideoTexture!==!0,_e=ae.__version===void 0||le===!0,Me=pe.dataReady,Ie=R(v,Ge);X(i.TEXTURE_CUBE_MAP,v);let ge;if(Ue){Y&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,$e,Ge.width,Ge.height);for(let de=0;de<6;de++){ge=Ae[de].mipmaps;for(let Fe=0;Fe<ge.length;Fe++){let qe=ge[Fe];v.format!==sn?Oe!==null?Y?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe,0,0,qe.width,qe.height,Oe,qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe,$e,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe,0,0,qe.width,qe.height,Oe,Ee,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe,$e,qe.width,qe.height,0,Oe,Ee,qe.data)}}}else{if(ge=v.mipmaps,Y&&_e){ge.length>0&&Ie++;let de=et(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,$e,de.width,de.height)}for(let de=0;de<6;de++)if(ye){Y?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ae[de].width,Ae[de].height,Oe,Ee,Ae[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,$e,Ae[de].width,Ae[de].height,0,Oe,Ee,Ae[de].data);for(let Fe=0;Fe<ge.length;Fe++){let ut=ge[Fe].image[de].image;Y?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe+1,0,0,ut.width,ut.height,Oe,Ee,ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe+1,$e,ut.width,ut.height,0,Oe,Ee,ut.data)}}else{Y?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Oe,Ee,Ae[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,$e,Oe,Ee,Ae[de]);for(let Fe=0;Fe<ge.length;Fe++){let qe=ge[Fe];Y?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe+1,0,0,Oe,Ee,qe.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe+1,$e,Oe,Ee,qe.image[de])}}}m(v)&&d(i.TEXTURE_CUBE_MAP),ae.__version=pe.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function re(I,v,K,le,pe,ae){let Pe=s.convert(K.format,K.colorSpace),ve=s.convert(K.type),De=T(K.internalFormat,Pe,ve,K.colorSpace),Ue=n.get(v),ye=n.get(K);if(ye.__renderTarget=v,!Ue.__hasExternalTextures){let Ae=Math.max(1,v.width>>ae),Ge=Math.max(1,v.height>>ae);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,ae,De,Ae,Ge,v.depth,0,Pe,ve,null):t.texImage2D(pe,ae,De,Ae,Ge,0,Pe,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),be(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,pe,ye.__webglTexture,0,Re(v)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,pe,ye.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(I,v,K){if(i.bindRenderbuffer(i.RENDERBUFFER,I),v.depthBuffer){let le=v.depthTexture,pe=le&&le.isDepthTexture?le.type:null,ae=w(v.stencilBuffer,pe),Pe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=Re(v);be(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,ae,v.width,v.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,ae,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ae,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,I)}else{let le=v.textures;for(let pe=0;pe<le.length;pe++){let ae=le[pe],Pe=s.convert(ae.format,ae.colorSpace),ve=s.convert(ae.type),De=T(ae.internalFormat,Pe,ve,ae.colorSpace),Ue=Re(v);K&&be(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,De,v.width,v.height):be(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue,De,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,De,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function W(I,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=n.get(v.depthTexture);le.__renderTarget=v,(!le.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),A(v.depthTexture,0);let pe=le.__webglTexture,ae=Re(v);if(v.depthTexture.format===Qi)be(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0);else if(v.depthTexture.format===or)be(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function j(I){let v=n.get(I),K=I.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==I.depthTexture){let le=I.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),le){let pe=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,le.removeEventListener("dispose",pe)};le.addEventListener("dispose",pe),v.__depthDisposeCallback=pe}v.__boundDepthTexture=le}if(I.depthTexture&&!v.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let le=I.texture.mipmaps;le&&le.length>0?W(v.__webglFramebuffer[0],I):W(v.__webglFramebuffer,I)}else if(K){v.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[le]),v.__webglDepthbuffer[le]===void 0)v.__webglDepthbuffer[le]=i.createRenderbuffer(),Z(v.__webglDepthbuffer[le],I,!1);else{let pe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=v.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,ae)}}else{let le=I.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Z(v.__webglDepthbuffer,I,!1);else{let pe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,ae)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(I,v,K){let le=n.get(I);v!==void 0&&re(le.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&j(I)}function M(I){let v=I.texture,K=n.get(I),le=n.get(v);I.addEventListener("dispose",F);let pe=I.textures,ae=I.isWebGLCubeRenderTarget===!0,Pe=pe.length>1;if(Pe||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=v.version,a.memory.textures++),ae){K.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(v.mipmaps&&v.mipmaps.length>0){K.__webglFramebuffer[ve]=[];for(let De=0;De<v.mipmaps.length;De++)K.__webglFramebuffer[ve][De]=i.createFramebuffer()}else K.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){K.__webglFramebuffer=[];for(let ve=0;ve<v.mipmaps.length;ve++)K.__webglFramebuffer[ve]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let ve=0,De=pe.length;ve<De;ve++){let Ue=n.get(pe[ve]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&be(I)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ve=0;ve<pe.length;ve++){let De=pe[ve];K.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ve]);let Ue=s.convert(De.format,De.colorSpace),ye=s.convert(De.type),Ae=T(De.internalFormat,Ue,ye,De.colorSpace,I.isXRRenderTarget===!0),Ge=Re(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,Ae,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,K.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(K.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),X(i.TEXTURE_CUBE_MAP,v);for(let ve=0;ve<6;ve++)if(v.mipmaps&&v.mipmaps.length>0)for(let De=0;De<v.mipmaps.length;De++)re(K.__webglFramebuffer[ve][De],I,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,De);else re(K.__webglFramebuffer[ve],I,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(v)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let ve=0,De=pe.length;ve<De;ve++){let Ue=pe[ve],ye=n.get(Ue),Ae=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ae=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,ye.__webglTexture),X(Ae,Ue),re(K.__webglFramebuffer,I,Ue,i.COLOR_ATTACHMENT0+ve,Ae,0),m(Ue)&&d(Ae)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ve=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,le.__webglTexture),X(ve,v),v.mipmaps&&v.mipmaps.length>0)for(let De=0;De<v.mipmaps.length;De++)re(K.__webglFramebuffer[De],I,v,i.COLOR_ATTACHMENT0,ve,De);else re(K.__webglFramebuffer,I,v,i.COLOR_ATTACHMENT0,ve,0);m(v)&&d(ve),t.unbindTexture()}I.depthBuffer&&j(I)}function ee(I){let v=I.textures;for(let K=0,le=v.length;K<le;K++){let pe=v[K];if(m(pe)){let ae=b(I),Pe=n.get(pe).__webglTexture;t.bindTexture(ae,Pe),d(ae),t.unbindTexture()}}}let ne=[],he=[];function ue(I){if(I.samples>0){if(be(I)===!1){let v=I.textures,K=I.width,le=I.height,pe=i.COLOR_BUFFER_BIT,ae=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(I),ve=v.length>1;if(ve)for(let Ue=0;Ue<v.length;Ue++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);let De=I.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ue=0;Ue<v.length;Ue++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ue]);let ye=n.get(v[Ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,K,le,0,0,K,le,pe,i.NEAREST),c===!0&&(ne.length=0,he.length=0,ne.push(i.COLOR_ATTACHMENT0+Ue),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ne.push(ae),he.push(ae),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,he)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Ue=0;Ue<v.length;Ue++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ue]);let ye=n.get(v[Ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let v=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Re(I){return Math.min(r.maxSamples,I.samples)}function be(I){let v=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Be(I){let v=a.render.frame;h.get(I)!==v&&(h.set(I,v),I.update())}function ot(I,v){let K=I.colorSpace,le=I.format,pe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||K!==vi&&K!==Un&&(tt.getTransfer(K)===lt?(le!==sn||pe!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),v}function et(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=H,this.setTexture2D=A,this.setTexture2DArray=L,this.setTexture3D=q,this.setTextureCube=U,this.rebindTextures=fe,this.setupRenderTarget=M,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=re,this.useMultisampledRTT=be}function kg(i,e){function t(n,r=Un){let s,a=tt.getTransfer(r);if(n===xn)return i.UNSIGNED_BYTE;if(n===Ra)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tl)return i.BYTE;if(n===Al)return i.SHORT;if(n===rr)return i.UNSIGNED_SHORT;if(n===Ca)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===sr)return i.HALF_FLOAT;if(n===Il)return i.ALPHA;if(n===Pl)return i.RGB;if(n===sn)return i.RGBA;if(n===Qi)return i.DEPTH_COMPONENT;if(n===or)return i.DEPTH_STENCIL;if(n===Dl)return i.RED;if(n===Pa)return i.RED_INTEGER;if(n===Ll)return i.RG;if(n===Da)return i.RG_INTEGER;if(n===La)return i.RGBA_INTEGER;if(n===ns||n===is||n===rs||n===ss)if(a===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ns)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===is)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ss)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ns)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===is)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ss)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Na||n===Fa||n===Ua||n===Oa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Na)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ua)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ba||n===ka||n===za)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ba||n===ka)return a===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===za)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ha||n===Va||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===$a||n===Za||n===Ja||n===Ka||n===Qa||n===ja||n===eo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ha)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Va)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ga)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qa)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ya)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$a)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Za)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ja)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ka)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qa)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ja)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eo)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===to||n===no||n===io)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===to)return a===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===no)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===io)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ro||n===so||n===ao||n===oo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ro)return s.COMPRESSED_RED_RGTC1_EXT;if(n===so)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rt({vertexShader:zg,fragmentShader:Hg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new Qr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ec=class extends In{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new jl,d={},b=t.getContextAttributes(),T=null,w=null,R=[],N=[],F=new Ke,G=null,y=new Mt;y.viewport=new xt;let _=new Mt;_.viewport=new xt;let D=[y,_],H=new xa,O=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let k=R[B];return k===void 0&&(k=new nr,R[B]=k),k.getTargetRaySpace()},this.getControllerGrip=function(B){let k=R[B];return k===void 0&&(k=new nr,R[B]=k),k.getGripSpace()},this.getHand=function(B){let k=R[B];return k===void 0&&(k=new nr,R[B]=k),k.getHandSpace()};function A(B){let k=N.indexOf(B.inputSource);if(k===-1)return;let re=R[k];re!==void 0&&(re.update(B.inputSource,B.frame,l||a),re.dispatchEvent({type:B.type,data:B.inputSource}))}function L(){r.removeEventListener("select",A),r.removeEventListener("selectstart",A),r.removeEventListener("selectend",A),r.removeEventListener("squeeze",A),r.removeEventListener("squeezestart",A),r.removeEventListener("squeezeend",A),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",q);for(let B=0;B<R.length;B++){let k=N[B];k!==null&&(N[B]=null,R[B].disconnect(k))}O=null,P=null,m.reset();for(let B in d)delete d[B];e.setRenderTarget(T),p=null,u=null,f=null,r=null,w=null,E.stop(),n.isPresenting=!1,e.setPixelRatio(G),e.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(B){if(r=B,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",A),r.addEventListener("selectstart",A),r.addEventListener("selectend",A),r.addEventListener("squeeze",A),r.addEventListener("squeezestart",A),r.addEventListener("squeezeend",A),r.addEventListener("end",L),r.addEventListener("inputsourceschange",q),b.xrCompatible!==!0&&await t.makeXRCompatible(),G=e.getPixelRatio(),e.getSize(F),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,Z=null,W=null;b.depth&&(W=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=b.stencil?or:Qi,Z=b.stencil?ar:ri);let j={colorFormat:t.RGBA8,depthFormat:W,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(j),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new pn(u.textureWidth,u.textureHeight,{format:sn,type:xn,depthTexture:new Jr(u.textureWidth,u.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let re={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new pn(p.framebufferWidth,p.framebufferHeight,{format:sn,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),E.setContext(r),E.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(B){for(let k=0;k<B.removed.length;k++){let re=B.removed[k],Z=N.indexOf(re);Z>=0&&(N[Z]=null,R[Z].disconnect(re))}for(let k=0;k<B.added.length;k++){let re=B.added[k],Z=N.indexOf(re);if(Z===-1){for(let j=0;j<R.length;j++)if(j>=N.length){N.push(re),Z=j;break}else if(N[j]===null){N[j]=re,Z=j;break}if(Z===-1)break}let W=R[Z];W&&W.connect(re)}}let U=new Q,C=new Q;function V(B,k,re){U.setFromMatrixPosition(k.matrixWorld),C.setFromMatrixPosition(re.matrixWorld);let Z=U.distanceTo(C),W=k.projectionMatrix.elements,j=re.projectionMatrix.elements,fe=W[14]/(W[10]-1),M=W[14]/(W[10]+1),ee=(W[9]+1)/W[5],ne=(W[9]-1)/W[5],he=(W[8]-1)/W[0],ue=(j[8]+1)/j[0],Re=fe*he,be=fe*ue,Be=Z/(-he+ue),ot=Be*-he;if(k.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(ot),B.translateZ(Be),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),W[10]===-1)B.projectionMatrix.copy(k.projectionMatrix),B.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let et=fe+Be,I=M+Be,v=Re-ot,K=be+(Z-ot),le=ee*M/I*et,pe=ne*M/I*et;B.projectionMatrix.makePerspective(v,K,le,pe,et,I),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function z(B,k){k===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(k.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(r===null)return;let k=B.near,re=B.far;m.texture!==null&&(m.depthNear>0&&(k=m.depthNear),m.depthFar>0&&(re=m.depthFar)),H.near=_.near=y.near=k,H.far=_.far=y.far=re,(O!==H.near||P!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),O=H.near,P=H.far),H.layers.mask=B.layers.mask|6,y.layers.mask=H.layers.mask&3,_.layers.mask=H.layers.mask&5;let Z=B.parent,W=H.cameras;z(H,Z);for(let j=0;j<W.length;j++)z(W[j],Z);W.length===2?V(H,y,_):H.projectionMatrix.copy(y.projectionMatrix),X(B,H,Z)};function X(B,k,re){re===null?B.matrix.copy(k.matrixWorld):(B.matrix.copy(re.matrixWorld),B.matrix.invert(),B.matrix.multiply(k.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(k.projectionMatrix),B.projectionMatrixInverse.copy(k.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=js*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(B){c=B,u!==null&&(u.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(B){return d[B]};let te=null;function ce(B,k){if(h=k.getViewerPose(l||a),g=k,h!==null){let re=h.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let Z=!1;re.length!==H.cameras.length&&(H.cameras.length=0,Z=!0);for(let M=0;M<re.length;M++){let ee=re[M],ne=null;if(p!==null)ne=p.getViewport(ee);else{let ue=f.getViewSubImage(u,ee);ne=ue.viewport,M===0&&(e.setRenderTargetTextures(w,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(w))}let he=D[M];he===void 0&&(he=new Mt,he.layers.enable(M),he.viewport=new xt,D[M]=he),he.matrix.fromArray(ee.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(ee.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(ne.x,ne.y,ne.width,ne.height),M===0&&(H.matrix.copy(he.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Z===!0&&H.cameras.push(he)}let W=r.enabledFeatures;if(W&&W.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let M=f.getDepthInformation(re[0]);M&&M.isValid&&M.texture&&m.init(M,r.renderState)}if(W&&W.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let M=0;M<re.length;M++){let ee=re[M].camera;if(ee){let ne=d[ee];ne||(ne=new Kr,d[ee]=ne);let he=f.getCameraImage(ee);ne.sourceTexture=he}}}}for(let re=0;re<R.length;re++){let Z=N[re],W=R[re];Z!==null&&W!==void 0&&W.update(Z,k,l||a)}te&&te(B,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),g=null}let E=new Au;E.setAnimationLoop(ce),this.setAnimationLoop=function(B){te=B},this.dispose=function(){}}},Ai=new mn,Vg=new St;function Gg(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Ol(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,b,T,w){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),f(m,d)):d.isMeshPhongMaterial?(s(m,d),h(m,d)):d.isMeshStandardMaterial?(s(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,w)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,b,T):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ot&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ot&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let b=e.get(d),T=b.envMap,w=b.envMapRotation;T&&(m.envMap.value=T,Ai.copy(w),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),m.envMapRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(Ai)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,b,T){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=T*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ot&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let b=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Wg(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,T){let w=T.program;n.uniformBlockBinding(b,w)}function l(b,T){let w=r[b.id];w===void 0&&(g(b),w=h(b),r[b.id]=w,b.addEventListener("dispose",m));let R=T.program;n.updateUBOMapping(b,R);let N=e.render.frame;s[b.id]!==N&&(u(b),s[b.id]=N)}function h(b){let T=f();b.__bindingPointIndex=T;let w=i.createBuffer(),R=b.__size,N=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,R,N),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,w),w}function f(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let T=r[b.id],w=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let N=0,F=w.length;N<F;N++){let G=Array.isArray(w[N])?w[N]:[w[N]];for(let y=0,_=G.length;y<_;y++){let D=G[y];if(p(D,N,y,R)===!0){let H=D.__offset,O=Array.isArray(D.value)?D.value:[D.value],P=0;for(let A=0;A<O.length;A++){let L=O[A],q=x(L);typeof L=="number"||typeof L=="boolean"?(D.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,H+P,D.__data)):L.isMatrix3?(D.__data[0]=L.elements[0],D.__data[1]=L.elements[1],D.__data[2]=L.elements[2],D.__data[3]=0,D.__data[4]=L.elements[3],D.__data[5]=L.elements[4],D.__data[6]=L.elements[5],D.__data[7]=0,D.__data[8]=L.elements[6],D.__data[9]=L.elements[7],D.__data[10]=L.elements[8],D.__data[11]=0):(L.toArray(D.__data,P),P+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,T,w,R){let N=b.value,F=T+"_"+w;if(R[F]===void 0)return typeof N=="number"||typeof N=="boolean"?R[F]=N:R[F]=N.clone(),!0;{let G=R[F];if(typeof N=="number"||typeof N=="boolean"){if(G!==N)return R[F]=N,!0}else if(G.equals(N)===!1)return G.copy(N),!0}return!1}function g(b){let T=b.uniforms,w=0,R=16;for(let F=0,G=T.length;F<G;F++){let y=Array.isArray(T[F])?T[F]:[T[F]];for(let _=0,D=y.length;_<D;_++){let H=y[_],O=Array.isArray(H.value)?H.value:[H.value];for(let P=0,A=O.length;P<A;P++){let L=O[P],q=x(L),U=w%R,C=U%q.boundary,V=U+C;w+=C,V!==0&&R-V<q.storage&&(w+=R-V),H.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=w,w+=q.storage}}}let N=w%R;return N>0&&(w+=R-N),b.__size=w,b.__cache={},this}function x(b){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function m(b){let T=b.target;T.removeEventListener("dispose",m);let w=a.indexOf(T.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function d(){for(let b in r)i.deleteBuffer(r[b]);a=[],r={},s={}}return{bind:c,update:l,dispose:d}}var si=class{constructor(e={}){let{canvas:t=jh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,b=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,R=!1;this._outputColorSpace=qt;let N=0,F=0,G=null,y=-1,_=null,D=new xt,H=new xt,O=null,P=new Xe(0),A=0,L=t.width,q=t.height,U=1,C=null,V=null,z=new xt(0,0,L,q),X=new xt(0,0,L,q),te=!1,ce=new Zr,E=!1,B=!1,k=new St,re=new Q,Z=new xt,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function fe(){return G===null?U:1}let M=n;function ee(S,$){return t.getContext(S,$)}try{let S={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ge,!1),M===null){let $="webgl2";if(M=ee($,S),M===null)throw ee($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ne,he,ue,Re,be,Be,ot,et,I,v,K,le,pe,ae,Pe,ve,De,Ue,ye,Ae,Ge,Oe,Ee,$e;function Y(){ne=new l0(M),ne.init(),Oe=new kg(M,ne),he=new t0(M,ne,e,Oe),ue=new Og(M,ne),he.reversedDepthBuffer&&u&&ue.buffers.depth.setReversed(!0),Re=new u0(M),be=new wg,Be=new Bg(M,ne,ue,be,he,Oe,Re),ot=new i0(w),et=new o0(w),I=new xf(M),Ee=new jm(M,I),v=new c0(M,I,Re,Ee),K=new f0(M,v,I,Re),ye=new d0(M,he,Be),ve=new n0(be),le=new Sg(w,ot,et,ne,he,Ee,ve),pe=new Gg(w,be),ae=new Tg,Pe=new Dg(ne),Ue=new Qm(w,ot,et,ue,K,p,c),De=new Fg(w,K,he),$e=new Wg(M,Re,he,ue),Ae=new e0(M,ne,Re),Ge=new h0(M,ne,Re),Re.programs=le.programs,w.capabilities=he,w.extensions=ne,w.properties=be,w.renderLists=ae,w.shadowMap=De,w.state=ue,w.info=Re}Y();let _e=new ec(w,M);this.xr=_e,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let S=ne.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ne.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(S){S!==void 0&&(U=S,this.setSize(L,q,!1))},this.getSize=function(S){return S.set(L,q)},this.setSize=function(S,$,ie=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=S,q=$,t.width=Math.floor(S*U),t.height=Math.floor($*U),ie===!0&&(t.style.width=S+"px",t.style.height=$+"px"),this.setViewport(0,0,S,$)},this.getDrawingBufferSize=function(S){return S.set(L*U,q*U).floor()},this.setDrawingBufferSize=function(S,$,ie){L=S,q=$,U=ie,t.width=Math.floor(S*ie),t.height=Math.floor($*ie),this.setViewport(0,0,S,$)},this.getCurrentViewport=function(S){return S.copy(D)},this.getViewport=function(S){return S.copy(z)},this.setViewport=function(S,$,ie,se){S.isVector4?z.set(S.x,S.y,S.z,S.w):z.set(S,$,ie,se),ue.viewport(D.copy(z).multiplyScalar(U).round())},this.getScissor=function(S){return S.copy(X)},this.setScissor=function(S,$,ie,se){S.isVector4?X.set(S.x,S.y,S.z,S.w):X.set(S,$,ie,se),ue.scissor(H.copy(X).multiplyScalar(U).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(S){ue.setScissorTest(te=S)},this.setOpaqueSort=function(S){C=S},this.setTransparentSort=function(S){V=S},this.getClearColor=function(S){return S.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(S=!0,$=!0,ie=!0){let se=0;if(S){let J=!1;if(G!==null){let xe=G.texture.format;J=xe===La||xe===Da||xe===Pa}if(J){let xe=G.texture.type,Te=xe===xn||xe===ri||xe===rr||xe===ar||xe===Ra||xe===Ia,Le=Ue.getClearColor(),Ce=Ue.getClearAlpha(),Ve=Le.r,We=Le.g,ke=Le.b;Te?(g[0]=Ve,g[1]=We,g[2]=ke,g[3]=Ce,M.clearBufferuiv(M.COLOR,0,g)):(x[0]=Ve,x[1]=We,x[2]=ke,x[3]=Ce,M.clearBufferiv(M.COLOR,0,x))}else se|=M.COLOR_BUFFER_BIT}$&&(se|=M.DEPTH_BUFFER_BIT),ie&&(se|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),M.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Ue.dispose(),ae.dispose(),Pe.dispose(),be.dispose(),ot.dispose(),et.dispose(),K.dispose(),Ee.dispose(),$e.dispose(),le.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",dn),_e.removeEventListener("sessionend",Tc),li.stop()};function Me(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let S=Re.autoReset,$=De.enabled,ie=De.autoUpdate,se=De.needsUpdate,J=De.type;Y(),Re.autoReset=S,De.enabled=$,De.autoUpdate=ie,De.needsUpdate=se,De.type=J}function ge(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function de(S){let $=S.target;$.removeEventListener("dispose",de),Fe($)}function Fe(S){qe(S),be.remove(S)}function qe(S){let $=be.get(S).programs;$!==void 0&&($.forEach(function(ie){le.releaseProgram(ie)}),S.isShaderMaterial&&le.releaseShaderCache(S))}this.renderBufferDirect=function(S,$,ie,se,J,xe){$===null&&($=W);let Te=J.isMesh&&J.matrixWorld.determinant()<0,Le=fd(S,$,ie,se,J);ue.setMaterial(se,Te);let Ce=ie.index,Ve=1;if(se.wireframe===!0){if(Ce=v.getWireframeAttribute(ie),Ce===void 0)return;Ve=2}let We=ie.drawRange,ke=ie.attributes.position,Je=We.start*Ve,ct=(We.start+We.count)*Ve;xe!==null&&(Je=Math.max(Je,xe.start*Ve),ct=Math.min(ct,(xe.start+xe.count)*Ve)),Ce!==null?(Je=Math.max(Je,0),ct=Math.min(ct,Ce.count)):ke!=null&&(Je=Math.max(Je,0),ct=Math.min(ct,ke.count));let gt=ct-Je;if(gt<0||gt===1/0)return;Ee.setup(J,se,Le,ie,Ce);let dt,ht=Ae;if(Ce!==null&&(dt=I.get(Ce),ht=Ge,ht.setIndex(dt)),J.isMesh)se.wireframe===!0?(ue.setLineWidth(se.wireframeLinewidth*fe()),ht.setMode(M.LINES)):ht.setMode(M.TRIANGLES);else if(J.isLine){let He=se.linewidth;He===void 0&&(He=1),ue.setLineWidth(He*fe()),J.isLineSegments?ht.setMode(M.LINES):J.isLineLoop?ht.setMode(M.LINE_LOOP):ht.setMode(M.LINE_STRIP)}else J.isPoints?ht.setMode(M.POINTS):J.isSprite&&ht.setMode(M.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)ji("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))ht.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let He=J._multiDrawStarts,pt=J._multiDrawCounts,nt=J._multiDrawCount,Vt=Ce?I.get(Ce).bytesPerElement:1,Ni=be.get(se).currentProgram.getUniforms();for(let Gt=0;Gt<nt;Gt++)Ni.setValue(M,"_gl_DrawID",Gt),ht.render(He[Gt]/Vt,pt[Gt])}else if(J.isInstancedMesh)ht.renderInstances(Je,gt,J.count);else if(ie.isInstancedBufferGeometry){let He=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,pt=Math.min(ie.instanceCount,He);ht.renderInstances(Je,gt,pt)}else ht.render(Je,gt)};function ut(S,$,ie){S.transparent===!0&&S.side===Ht&&S.forceSinglePass===!1?(S.side=Ot,S.needsUpdate=!0,_s(S,$,ie),S.side=Rn,S.needsUpdate=!0,_s(S,$,ie),S.side=Ht):_s(S,$,ie)}this.compile=function(S,$,ie=null){ie===null&&(ie=S),d=Pe.get(ie),d.init($),T.push(d),ie.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(d.pushLight(J),J.castShadow&&d.pushShadow(J))}),S!==ie&&S.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(d.pushLight(J),J.castShadow&&d.pushShadow(J))}),d.setupLights();let se=new Set;return S.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let xe=J.material;if(xe)if(Array.isArray(xe))for(let Te=0;Te<xe.length;Te++){let Le=xe[Te];ut(Le,ie,J),se.add(Le)}else ut(xe,ie,J),se.add(xe)}),d=T.pop(),se},this.compileAsync=function(S,$,ie=null){let se=this.compile(S,$,ie);return new Promise(J=>{function xe(){if(se.forEach(function(Te){be.get(Te).currentProgram.isReady()&&se.delete(Te)}),se.size===0){J(S);return}setTimeout(xe,10)}ne.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let st=null;function bn(S){st&&st(S)}function dn(){li.stop()}function Tc(){li.start()}let li=new Au;li.setAnimationLoop(bn),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(S){st=S,_e.setAnimationLoop(S),S===null?li.stop():li.start()},_e.addEventListener("sessionstart",dn),_e.addEventListener("sessionend",Tc),this.render=function(S,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera($),$=_e.getCamera()),S.isScene===!0&&S.onBeforeRender(w,S,$,G),d=Pe.get(S,T.length),d.init($),T.push(d),k.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),ce.setFromProjectionMatrix(k,cn,$.reversedDepth),B=this.localClippingEnabled,E=ve.init(this.clippingPlanes,B),m=ae.get(S,b.length),m.init(),b.push(m),_e.enabled===!0&&_e.isPresenting===!0){let xe=w.xr.getDepthSensingMesh();xe!==null&&Po(xe,$,-1/0,w.sortObjects)}Po(S,$,0,w.sortObjects),m.finish(),w.sortObjects===!0&&m.sort(C,V),j=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,j&&Ue.addToRenderList(m,S),this.info.render.frame++,E===!0&&ve.beginShadows();let ie=d.state.shadowsArray;De.render(ie,S,$),E===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=m.opaque,J=m.transmissive;if(d.setupLights(),$.isArrayCamera){let xe=$.cameras;if(J.length>0)for(let Te=0,Le=xe.length;Te<Le;Te++){let Ce=xe[Te];Cc(se,J,S,Ce)}j&&Ue.render(S);for(let Te=0,Le=xe.length;Te<Le;Te++){let Ce=xe[Te];Ac(m,S,Ce,Ce.viewport)}}else J.length>0&&Cc(se,J,S,$),j&&Ue.render(S),Ac(m,S,$);G!==null&&F===0&&(Be.updateMultisampleRenderTarget(G),Be.updateRenderTargetMipmap(G)),S.isScene===!0&&S.onAfterRender(w,S,$),Ee.resetDefaultState(),y=-1,_=null,T.pop(),T.length>0?(d=T[T.length-1],E===!0&&ve.setGlobalState(w.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Po(S,$,ie,se){if(S.visible===!1)return;if(S.layers.test($.layers)){if(S.isGroup)ie=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update($);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ce.intersectsSprite(S)){se&&Z.setFromMatrixPosition(S.matrixWorld).applyMatrix4(k);let Te=K.update(S),Le=S.material;Le.visible&&m.push(S,Te,Le,ie,Z.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ce.intersectsObject(S))){let Te=K.update(S),Le=S.material;if(se&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Z.copy(S.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Z.copy(Te.boundingSphere.center)),Z.applyMatrix4(S.matrixWorld).applyMatrix4(k)),Array.isArray(Le)){let Ce=Te.groups;for(let Ve=0,We=Ce.length;Ve<We;Ve++){let ke=Ce[Ve],Je=Le[ke.materialIndex];Je&&Je.visible&&m.push(S,Te,Je,ie,Z.z,ke)}}else Le.visible&&m.push(S,Te,Le,ie,Z.z,null)}}let xe=S.children;for(let Te=0,Le=xe.length;Te<Le;Te++)Po(xe[Te],$,ie,se)}function Ac(S,$,ie,se){let J=S.opaque,xe=S.transmissive,Te=S.transparent;d.setupLightsView(ie),E===!0&&ve.setGlobalState(w.clippingPlanes,ie),se&&ue.viewport(D.copy(se)),J.length>0&&ys(J,$,ie),xe.length>0&&ys(xe,$,ie),Te.length>0&&ys(Te,$,ie),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Cc(S,$,ie,se){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[se.id]===void 0&&(d.state.transmissionRenderTarget[se.id]=new pn(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?sr:xn,minFilter:ii,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let xe=d.state.transmissionRenderTarget[se.id],Te=se.viewport||D;xe.setSize(Te.z*w.transmissionResolutionScale,Te.w*w.transmissionResolutionScale);let Le=w.getRenderTarget(),Ce=w.getActiveCubeFace(),Ve=w.getActiveMipmapLevel();w.setRenderTarget(xe),w.getClearColor(P),A=w.getClearAlpha(),A<1&&w.setClearColor(16777215,.5),w.clear(),j&&Ue.render(ie);let We=w.toneMapping;w.toneMapping=Fn;let ke=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),d.setupLightsView(se),E===!0&&ve.setGlobalState(w.clippingPlanes,se),ys(S,ie,se),Be.updateMultisampleRenderTarget(xe),Be.updateRenderTargetMipmap(xe),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let ct=0,gt=$.length;ct<gt;ct++){let dt=$[ct],ht=dt.object,He=dt.geometry,pt=dt.material,nt=dt.group;if(pt.side===Ht&&ht.layers.test(se.layers)){let Vt=pt.side;pt.side=Ot,pt.needsUpdate=!0,Rc(ht,ie,se,He,pt,nt),pt.side=Vt,pt.needsUpdate=!0,Je=!0}}Je===!0&&(Be.updateMultisampleRenderTarget(xe),Be.updateRenderTargetMipmap(xe))}w.setRenderTarget(Le,Ce,Ve),w.setClearColor(P,A),ke!==void 0&&(se.viewport=ke),w.toneMapping=We}function ys(S,$,ie){let se=$.isScene===!0?$.overrideMaterial:null;for(let J=0,xe=S.length;J<xe;J++){let Te=S[J],Le=Te.object,Ce=Te.geometry,Ve=Te.group,We=Te.material;We.allowOverride===!0&&se!==null&&(We=se),Le.layers.test(ie.layers)&&Rc(Le,$,ie,Ce,We,Ve)}}function Rc(S,$,ie,se,J,xe){S.onBeforeRender(w,$,ie,se,J,xe),S.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),J.onBeforeRender(w,$,ie,se,S,xe),J.transparent===!0&&J.side===Ht&&J.forceSinglePass===!1?(J.side=Ot,J.needsUpdate=!0,w.renderBufferDirect(ie,$,se,J,S,xe),J.side=Rn,J.needsUpdate=!0,w.renderBufferDirect(ie,$,se,J,S,xe),J.side=Ht):w.renderBufferDirect(ie,$,se,J,S,xe),S.onAfterRender(w,$,ie,se,J,xe)}function _s(S,$,ie){$.isScene!==!0&&($=W);let se=be.get(S),J=d.state.lights,xe=d.state.shadowsArray,Te=J.state.version,Le=le.getParameters(S,J.state,xe,$,ie),Ce=le.getProgramCacheKey(Le),Ve=se.programs;se.environment=S.isMeshStandardMaterial?$.environment:null,se.fog=$.fog,se.envMap=(S.isMeshStandardMaterial?et:ot).get(S.envMap||se.environment),se.envMapRotation=se.environment!==null&&S.envMap===null?$.environmentRotation:S.envMapRotation,Ve===void 0&&(S.addEventListener("dispose",de),Ve=new Map,se.programs=Ve);let We=Ve.get(Ce);if(We!==void 0){if(se.currentProgram===We&&se.lightsStateVersion===Te)return Pc(S,Le),We}else Le.uniforms=le.getUniforms(S),S.onBeforeCompile(Le,w),We=le.acquireProgram(Le,Ce),Ve.set(Ce,We),se.uniforms=Le.uniforms;let ke=se.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ke.clippingPlanes=ve.uniform),Pc(S,Le),se.needsLights=md(S),se.lightsStateVersion=Te,se.needsLights&&(ke.ambientLightColor.value=J.state.ambient,ke.lightProbe.value=J.state.probe,ke.directionalLights.value=J.state.directional,ke.directionalLightShadows.value=J.state.directionalShadow,ke.spotLights.value=J.state.spot,ke.spotLightShadows.value=J.state.spotShadow,ke.rectAreaLights.value=J.state.rectArea,ke.ltc_1.value=J.state.rectAreaLTC1,ke.ltc_2.value=J.state.rectAreaLTC2,ke.pointLights.value=J.state.point,ke.pointLightShadows.value=J.state.pointShadow,ke.hemisphereLights.value=J.state.hemi,ke.directionalShadowMap.value=J.state.directionalShadowMap,ke.directionalShadowMatrix.value=J.state.directionalShadowMatrix,ke.spotShadowMap.value=J.state.spotShadowMap,ke.spotLightMatrix.value=J.state.spotLightMatrix,ke.spotLightMap.value=J.state.spotLightMap,ke.pointShadowMap.value=J.state.pointShadowMap,ke.pointShadowMatrix.value=J.state.pointShadowMatrix),se.currentProgram=We,se.uniformsList=null,We}function Ic(S){if(S.uniformsList===null){let $=S.currentProgram.getUniforms();S.uniformsList=hr.seqWithValue($.seq,S.uniforms)}return S.uniformsList}function Pc(S,$){let ie=be.get(S);ie.outputColorSpace=$.outputColorSpace,ie.batching=$.batching,ie.batchingColor=$.batchingColor,ie.instancing=$.instancing,ie.instancingColor=$.instancingColor,ie.instancingMorph=$.instancingMorph,ie.skinning=$.skinning,ie.morphTargets=$.morphTargets,ie.morphNormals=$.morphNormals,ie.morphColors=$.morphColors,ie.morphTargetsCount=$.morphTargetsCount,ie.numClippingPlanes=$.numClippingPlanes,ie.numIntersection=$.numClipIntersection,ie.vertexAlphas=$.vertexAlphas,ie.vertexTangents=$.vertexTangents,ie.toneMapping=$.toneMapping}function fd(S,$,ie,se,J){$.isScene!==!0&&($=W),Be.resetTextureUnits();let xe=$.fog,Te=se.isMeshStandardMaterial?$.environment:null,Le=G===null?w.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:vi,Ce=(se.isMeshStandardMaterial?et:ot).get(se.envMap||Te),Ve=se.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,We=!!ie.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),ke=!!ie.morphAttributes.position,Je=!!ie.morphAttributes.normal,ct=!!ie.morphAttributes.color,gt=Fn;se.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(gt=w.toneMapping);let dt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,ht=dt!==void 0?dt.length:0,He=be.get(se),pt=d.state.lights;if(E===!0&&(B===!0||S!==_)){let Ft=S===_&&se.id===y;ve.setState(se,S,Ft)}let nt=!1;se.version===He.__version?(He.needsLights&&He.lightsStateVersion!==pt.state.version||He.outputColorSpace!==Le||J.isBatchedMesh&&He.batching===!1||!J.isBatchedMesh&&He.batching===!0||J.isBatchedMesh&&He.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&He.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&He.instancing===!1||!J.isInstancedMesh&&He.instancing===!0||J.isSkinnedMesh&&He.skinning===!1||!J.isSkinnedMesh&&He.skinning===!0||J.isInstancedMesh&&He.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&He.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&He.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&He.instancingMorph===!1&&J.morphTexture!==null||He.envMap!==Ce||se.fog===!0&&He.fog!==xe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ve.numPlanes||He.numIntersection!==ve.numIntersection)||He.vertexAlphas!==Ve||He.vertexTangents!==We||He.morphTargets!==ke||He.morphNormals!==Je||He.morphColors!==ct||He.toneMapping!==gt||He.morphTargetsCount!==ht)&&(nt=!0):(nt=!0,He.__version=se.version);let Vt=He.currentProgram;nt===!0&&(Vt=_s(se,$,J));let Ni=!1,Gt=!1,Pr=!1,mt=Vt.getUniforms(),en=He.uniforms;if(ue.useProgram(Vt.program)&&(Ni=!0,Gt=!0,Pr=!0),se.id!==y&&(y=se.id,Gt=!0),Ni||_!==S){ue.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),mt.setValue(M,"projectionMatrix",S.projectionMatrix),mt.setValue(M,"viewMatrix",S.matrixWorldInverse);let Bt=mt.map.cameraPosition;Bt!==void 0&&Bt.setValue(M,re.setFromMatrixPosition(S.matrixWorld)),he.logarithmicDepthBuffer&&mt.setValue(M,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&mt.setValue(M,"isOrthographic",S.isOrthographicCamera===!0),_!==S&&(_=S,Gt=!0,Pr=!0)}if(J.isSkinnedMesh){mt.setOptional(M,J,"bindMatrix"),mt.setOptional(M,J,"bindMatrixInverse");let Ft=J.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),mt.setValue(M,"boneTexture",Ft.boneTexture,Be))}J.isBatchedMesh&&(mt.setOptional(M,J,"batchingTexture"),mt.setValue(M,"batchingTexture",J._matricesTexture,Be),mt.setOptional(M,J,"batchingIdTexture"),mt.setValue(M,"batchingIdTexture",J._indirectTexture,Be),mt.setOptional(M,J,"batchingColorTexture"),J._colorsTexture!==null&&mt.setValue(M,"batchingColorTexture",J._colorsTexture,Be));let tn=ie.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&ye.update(J,ie,Vt),(Gt||He.receiveShadow!==J.receiveShadow)&&(He.receiveShadow=J.receiveShadow,mt.setValue(M,"receiveShadow",J.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(en.envMap.value=Ce,en.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&$.environment!==null&&(en.envMapIntensity.value=$.environmentIntensity),Gt&&(mt.setValue(M,"toneMappingExposure",w.toneMappingExposure),He.needsLights&&pd(en,Pr),xe&&se.fog===!0&&pe.refreshFogUniforms(en,xe),pe.refreshMaterialUniforms(en,se,U,q,d.state.transmissionRenderTarget[S.id]),hr.upload(M,Ic(He),en,Be)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(hr.upload(M,Ic(He),en,Be),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&mt.setValue(M,"center",J.center),mt.setValue(M,"modelViewMatrix",J.modelViewMatrix),mt.setValue(M,"normalMatrix",J.normalMatrix),mt.setValue(M,"modelMatrix",J.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let Ft=se.uniformsGroups;for(let Bt=0,Do=Ft.length;Bt<Do;Bt++){let ci=Ft[Bt];$e.update(ci,Vt),$e.bind(ci,Vt)}}return Vt}function pd(S,$){S.ambientLightColor.needsUpdate=$,S.lightProbe.needsUpdate=$,S.directionalLights.needsUpdate=$,S.directionalLightShadows.needsUpdate=$,S.pointLights.needsUpdate=$,S.pointLightShadows.needsUpdate=$,S.spotLights.needsUpdate=$,S.spotLightShadows.needsUpdate=$,S.rectAreaLights.needsUpdate=$,S.hemisphereLights.needsUpdate=$}function md(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(S,$,ie){let se=be.get(S);se.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),be.get(S.texture).__webglTexture=$,be.get(S.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ie,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,$){let ie=be.get(S);ie.__webglFramebuffer=$,ie.__useDefaultFramebuffer=$===void 0};let gd=M.createFramebuffer();this.setRenderTarget=function(S,$=0,ie=0){G=S,N=$,F=ie;let se=!0,J=null,xe=!1,Te=!1;if(S){let Ce=be.get(S);if(Ce.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(M.FRAMEBUFFER,null),se=!1;else if(Ce.__webglFramebuffer===void 0)Be.setupRenderTarget(S);else if(Ce.__hasExternalTextures)Be.rebindTextures(S,be.get(S.texture).__webglTexture,be.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ke=S.depthTexture;if(Ce.__boundDepthTexture!==ke){if(ke!==null&&be.has(ke)&&(S.width!==ke.image.width||S.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(S)}}let Ve=S.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Te=!0);let We=be.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(We[$])?J=We[$][ie]:J=We[$],xe=!0):S.samples>0&&Be.useMultisampledRTT(S)===!1?J=be.get(S).__webglMultisampledFramebuffer:Array.isArray(We)?J=We[ie]:J=We,D.copy(S.viewport),H.copy(S.scissor),O=S.scissorTest}else D.copy(z).multiplyScalar(U).floor(),H.copy(X).multiplyScalar(U).floor(),O=te;if(ie!==0&&(J=gd),ue.bindFramebuffer(M.FRAMEBUFFER,J)&&se&&ue.drawBuffers(S,J),ue.viewport(D),ue.scissor(H),ue.setScissorTest(O),xe){let Ce=be.get(S.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ce.__webglTexture,ie)}else if(Te){let Ce=$;for(let Ve=0;Ve<S.textures.length;Ve++){let We=be.get(S.textures[Ve]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+Ve,We.__webglTexture,ie,Ce)}}else if(S!==null&&ie!==0){let Ce=be.get(S.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Ce.__webglTexture,ie)}y=-1},this.readRenderTargetPixels=function(S,$,ie,se,J,xe,Te,Le=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=be.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(Ce=Ce[Te]),Ce){ue.bindFramebuffer(M.FRAMEBUFFER,Ce);try{let Ve=S.textures[Le],We=Ve.format,ke=Ve.type;if(!he.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=S.width-se&&ie>=0&&ie<=S.height-J&&(S.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+Le),M.readPixels($,ie,se,J,Oe.convert(We),Oe.convert(ke),xe))}finally{let Ve=G!==null?be.get(G).__webglFramebuffer:null;ue.bindFramebuffer(M.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(S,$,ie,se,J,xe,Te,Le=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=be.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(Ce=Ce[Te]),Ce)if($>=0&&$<=S.width-se&&ie>=0&&ie<=S.height-J){ue.bindFramebuffer(M.FRAMEBUFFER,Ce);let Ve=S.textures[Le],We=Ve.format,ke=Ve.type;if(!he.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,Je),M.bufferData(M.PIXEL_PACK_BUFFER,xe.byteLength,M.STREAM_READ),S.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+Le),M.readPixels($,ie,se,J,Oe.convert(We),Oe.convert(ke),0);let ct=G!==null?be.get(G).__webglFramebuffer:null;ue.bindFramebuffer(M.FRAMEBUFFER,ct);let gt=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await eu(M,gt,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,Je),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,xe),M.deleteBuffer(Je),M.deleteSync(gt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,$=null,ie=0){let se=Math.pow(2,-ie),J=Math.floor(S.image.width*se),xe=Math.floor(S.image.height*se),Te=$!==null?$.x:0,Le=$!==null?$.y:0;Be.setTexture2D(S,0),M.copyTexSubImage2D(M.TEXTURE_2D,ie,0,0,Te,Le,J,xe),ue.unbindTexture()};let xd=M.createFramebuffer(),yd=M.createFramebuffer();this.copyTextureToTexture=function(S,$,ie=null,se=null,J=0,xe=null){xe===null&&(J!==0?(ji("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=J,J=0):xe=0);let Te,Le,Ce,Ve,We,ke,Je,ct,gt,dt=S.isCompressedTexture?S.mipmaps[xe]:S.image;if(ie!==null)Te=ie.max.x-ie.min.x,Le=ie.max.y-ie.min.y,Ce=ie.isBox3?ie.max.z-ie.min.z:1,Ve=ie.min.x,We=ie.min.y,ke=ie.isBox3?ie.min.z:0;else{let tn=Math.pow(2,-J);Te=Math.floor(dt.width*tn),Le=Math.floor(dt.height*tn),S.isDataArrayTexture?Ce=dt.depth:S.isData3DTexture?Ce=Math.floor(dt.depth*tn):Ce=1,Ve=0,We=0,ke=0}se!==null?(Je=se.x,ct=se.y,gt=se.z):(Je=0,ct=0,gt=0);let ht=Oe.convert($.format),He=Oe.convert($.type),pt;$.isData3DTexture?(Be.setTexture3D($,0),pt=M.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Be.setTexture2DArray($,0),pt=M.TEXTURE_2D_ARRAY):(Be.setTexture2D($,0),pt=M.TEXTURE_2D),M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,$.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,$.unpackAlignment);let nt=M.getParameter(M.UNPACK_ROW_LENGTH),Vt=M.getParameter(M.UNPACK_IMAGE_HEIGHT),Ni=M.getParameter(M.UNPACK_SKIP_PIXELS),Gt=M.getParameter(M.UNPACK_SKIP_ROWS),Pr=M.getParameter(M.UNPACK_SKIP_IMAGES);M.pixelStorei(M.UNPACK_ROW_LENGTH,dt.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,dt.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Ve),M.pixelStorei(M.UNPACK_SKIP_ROWS,We),M.pixelStorei(M.UNPACK_SKIP_IMAGES,ke);let mt=S.isDataArrayTexture||S.isData3DTexture,en=$.isDataArrayTexture||$.isData3DTexture;if(S.isDepthTexture){let tn=be.get(S),Ft=be.get($),Bt=be.get(tn.__renderTarget),Do=be.get(Ft.__renderTarget);ue.bindFramebuffer(M.READ_FRAMEBUFFER,Bt.__webglFramebuffer),ue.bindFramebuffer(M.DRAW_FRAMEBUFFER,Do.__webglFramebuffer);for(let ci=0;ci<Ce;ci++)mt&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,be.get(S).__webglTexture,J,ke+ci),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,be.get($).__webglTexture,xe,gt+ci)),M.blitFramebuffer(Ve,We,Te,Le,Je,ct,Te,Le,M.DEPTH_BUFFER_BIT,M.NEAREST);ue.bindFramebuffer(M.READ_FRAMEBUFFER,null),ue.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(J!==0||S.isRenderTargetTexture||be.has(S)){let tn=be.get(S),Ft=be.get($);ue.bindFramebuffer(M.READ_FRAMEBUFFER,xd),ue.bindFramebuffer(M.DRAW_FRAMEBUFFER,yd);for(let Bt=0;Bt<Ce;Bt++)mt?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,tn.__webglTexture,J,ke+Bt):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,tn.__webglTexture,J),en?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Ft.__webglTexture,xe,gt+Bt):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Ft.__webglTexture,xe),J!==0?M.blitFramebuffer(Ve,We,Te,Le,Je,ct,Te,Le,M.COLOR_BUFFER_BIT,M.NEAREST):en?M.copyTexSubImage3D(pt,xe,Je,ct,gt+Bt,Ve,We,Te,Le):M.copyTexSubImage2D(pt,xe,Je,ct,Ve,We,Te,Le);ue.bindFramebuffer(M.READ_FRAMEBUFFER,null),ue.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else en?S.isDataTexture||S.isData3DTexture?M.texSubImage3D(pt,xe,Je,ct,gt,Te,Le,Ce,ht,He,dt.data):$.isCompressedArrayTexture?M.compressedTexSubImage3D(pt,xe,Je,ct,gt,Te,Le,Ce,ht,dt.data):M.texSubImage3D(pt,xe,Je,ct,gt,Te,Le,Ce,ht,He,dt):S.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,xe,Je,ct,Te,Le,ht,He,dt.data):S.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,xe,Je,ct,dt.width,dt.height,ht,dt.data):M.texSubImage2D(M.TEXTURE_2D,xe,Je,ct,Te,Le,ht,He,dt);M.pixelStorei(M.UNPACK_ROW_LENGTH,nt),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,Vt),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Ni),M.pixelStorei(M.UNPACK_SKIP_ROWS,Gt),M.pixelStorei(M.UNPACK_SKIP_IMAGES,Pr),xe===0&&$.generateMipmaps&&M.generateMipmap(pt),ue.unbindTexture()},this.initRenderTarget=function(S){be.get(S).__webglFramebuffer===void 0&&Be.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Be.setTextureCube(S,0):S.isData3DTexture?Be.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Be.setTexture2DArray(S,0):Be.setTexture2D(S,0),ue.unbindTexture()},this.resetState=function(){N=0,F=0,G=null,ue.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var Xg={id:"nebula",title:"Deep-sea nebula",description:"Curl-noise school spirals into the whale, then the camera dives through.",duration:3.2,hold:!1,holdUntil:3.2,interactive:!0},Ii=12e3,ic=.8,Du=2,po=2,rc=2.6,Lu=2.6,qg=3.2,Nu=.55,Yg=`
  attribute vec3 aTarget;
  attribute vec3 aScatter;
  attribute vec4 aRandom;

  uniform float uTime;
  uniform float uAssembly;
  uniform float uBreath;
  uniform float uScan;
  uniform float uScanY;
  uniform float uPass;
  uniform float uExit;
  uniform float uDpr;
  uniform float uSize;
  uniform float uLogoScale;
  uniform vec2 uPointer;
  uniform float uPointerActive;

  varying float vHue;
  varying float vBright;

  const float TAU = 6.28318530718;

  // Analytic curl of a sine potential: divergence-free, no texture, ~0 cost.
  vec3 curlNoise(vec3 p, float t) {
    const float k = 1.15;
    return vec3(
      -cos(p.z * k + t * 0.9) - 0.4 * cos(p.z * 2.3 * k - t * 1.3),
      -cos(p.x * k + t * 1.1) - 0.4 * cos(p.x * 2.1 * k + t * 1.7),
      -cos(p.y * k + t * 1.0) - 0.4 * cos(p.y * 2.4 * k - t * 1.1)
    );
  }

  void main() {
    float assemble = smoothstep(0.0, 1.0, uAssembly);

    // Spiral: each particle carries its own phase so the school turns as a
    // school, not as a rigid turntable. The per-particle phase must fade with
    // assembly too \u2014 otherwise a fully assembled whale is re-scattered by one
    // random Y-rotation per particle and reads as a torus, not a silhouette.
    float angle = (1.0 - assemble) * (1.15 + aRandom.w * 0.85 + aRandom.z * TAU);
    float cs = cos(angle);
    float sn = sin(angle);
    vec3 target = vec3(
      (aTarget.x * cs - aTarget.z * sn) * uLogoScale,
      aTarget.y * uLogoScale,
      (aTarget.x * sn + aTarget.z * cs) * uLogoScale
    );

    // Breathing is a scale about the whale's centre, weighted by assembly so
    // the scattered phase is untouched.
    float breathe = 1.0 + sin(uTime * 2.05 + aRandom.y * TAU) * 0.014 * uBreath * assemble;
    target *= breathe;

    vec3 pos = mix(aScatter, target, assemble);

    // Curl lives entirely in the preamble: it fades as the whale forms and
    // returns as a slow ambient current afterwards.
    float drift = mix(1.0, 0.055, assemble);
    pos += curlNoise(aScatter * 0.32 + aRandom.z * 3.0, uTime) * 0.9 * drift;

    // Scan band.
    float band = exp(-pow((pos.y - uScanY) / 0.20, 2.0)) * uScan;
    float bright = 0.42 + 0.58 * assemble + band * 1.35;
    bright *= mix(1.0, 0.0, uExit);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vec4 clip = projectionMatrix * mv;

    // Pointer repulsion in screen space, so it feels identical at any zoom.
    if (uPointerActive > 0.5 && clip.w > 0.0001) {
      vec2 ndc = clip.xy / clip.w;
      vec2 delta = ndc - uPointer;
      float dist = length(delta);
      float push = (1.0 - smoothstep(0.0, 0.26, dist)) * 0.12 * uPointerActive * (1.0 - uExit);
      clip.xy += normalize(delta + vec2(1e-5)) * push * clip.w;
    }

    gl_Position = clip;
    gl_PointSize = uSize * (0.62 + aRandom.y * 0.9) * uDpr * (7.0 / max(0.2, -mv.z))
      * (1.0 + uPass * 1.35);

    vHue = aRandom.x;
    vBright = clamp(bright, 0.0, 1.6);
  }
`,$g=`
  precision mediump float;

  varying float vHue;
  varying float vBright;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uHighlight;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    float core = smoothstep(0.5, 0.0, d);
    float glow = pow(core, 2.6);
    vec3 col = mix(uColorA, uColorB, vHue);
    col += uHighlight * 0.32 * pow(core, 9.0) * vBright;
    gl_FragColor = vec4(col, clamp(glow * vBright, 0.0, 1.0));
  }
`;function Zg(i){let e=new Ct,t=new Float32Array(Ii*3),n=new Float32Array(Ii*3),r=new Float32Array(Ii*4),s=i&&Array.isArray(i.points)&&i.points.length?i.points:null,a=s&&Number(i.width)||24,o=s&&Number(i.height)||18,c=2654435769,l=()=>(c=c*1664525+1013904223>>>0,c/4294967296);for(let h=0;h<Ii;h+=1){let f=s?s[h%s.length]:{x:12+Math.cos(h/Ii*Math.PI*2)*9,y:9+Math.sin(h/Ii*Math.PI*2)*5,edge:0},u=s?.05:.35,p=f.x/a,g=f.y/o;t[h*3]=(p-.5)*24+(l()-.5)*u,t[h*3+1]=-(g-.5)*18+(l()-.5)*u,t[h*3+2]=(l()-.5)*1.6;let x=l()*Math.PI*2,m=l()*2-1,d=Math.sqrt(1-m*m),b=4.4+l()*6.2;n[h*3]=Math.cos(x)*d*b*1.35,n[h*3+1]=m*b*.72,n[h*3+2]=Math.sin(x)*d*b,r[h*4]=l(),r[h*4+1]=l(),r[h*4+2]=l(),r[h*4+3]=l()}return e.setAttribute("position",new it(t.slice(),3)),e.setAttribute("aTarget",new it(t,3)),e.setAttribute("aScatter",new it(n,3)),e.setAttribute("aRandom",new it(r,4)),e.boundingSphere=new zt(new Q,14),e}function dr(i,e={}){let t=at(Xg.id,e.palette),n=i.getContext("webgl2",{alpha:!0,antialias:!1,powerPreference:"high-performance"})||i.getContext("webgl",{alpha:!0,antialias:!1});if(!n)throw new Error("WebGL is not available");let r=new si({canvas:i,context:n,alpha:!0,antialias:!1,powerPreference:"high-performance"});r.setClearAlpha(0),i.style&&(i.style.background=`radial-gradient(circle at 50% 42%, ${ze(t.background,t.primary,.1)} 0%, ${t.backgroundDeep} 46%, ${t.background} 100%)`,i.style.display="block",i.style.width="100%",i.style.height="100%");let s=new Ln,a=new Mt(50,1,.1,80);a.position.set(0,0,6.4);let o=Zg(e.logo),c={uColorA:{value:new Xe().fromArray(t.rgb.primary)},uColorB:{value:new Xe().fromArray(t.rgb.secondary)},uHighlight:{value:new Xe().fromArray(t.rgb.accent)},uTime:{value:0},uAssembly:{value:0},uBreath:{value:0},uScan:{value:0},uScanY:{value:-3.6},uPass:{value:0},uExit:{value:0},uDpr:{value:1.5},uLogoScale:{value:.2},uSize:{value:2.35},uPointer:{value:new Ke(0,0)},uPointerActive:{value:0}},l=new Rt({uniforms:c,vertexShader:Yg,fragmentShader:$g,transparent:!0,depthWrite:!1,depthTest:!1,blending:Kt}),h=new un(o,l);s.add(h);let f=oe(Number(e.particleScale)||1,.4,2);o.setDrawRange(0,Math.round(Ii*Math.min(1,f)));let u=1,p=1,g=1,x=0,m=null,d=!1;function b(F,G,y=g){u=Math.max(1,F||1),p=Math.max(1,G||1),g=oe(y||1,1,2.5),r.setPixelRatio(g),r.setSize(u,p,!1),a.aspect=u/p,a.updateProjectionMatrix(),c.uDpr.value=g;let _=2*Math.tan(a.fov*Math.PI/360)*6.4,D=_*a.aspect,H=Math.min(_*.62,D*.78*.75);c.uLogoScale.value=H/18}function T(F=0,G=null){if(d)return;x=F;let y=Math.max(0,F),_=oe((y-ic)/(Du-ic),0,1);c.uAssembly.value=Qe(_),c.uTime.value=y;let D=oe((y-po)/(rc-po),0,1);c.uBreath.value=Math.sin(D*Math.PI)*1;let H=oe((y-po)/(rc-po),0,1);c.uScan.value=Math.sin(H*Math.PI);let O=c.uLogoScale.value*18;c.uScanY.value=(H-.5)*O*1.5;let P=oe((y-Lu)/(qg-Lu),0,1),A=Qe(P);if(c.uPass.value=A,a.position.z=6.4-A*5.9,a.fov=50+A*24,a.updateProjectionMatrix(),G&&G.active&&u>0&&p>0?(c.uPointer.value.set(G.x/u*2-1,-(G.y/p*2-1)),c.uPointerActive.value=1):c.uPointerActive.value=0,m!=null){let L=oe((y-m)/Nu,0,1);c.uExit.value=Qe(L),a.position.z-=L*.9}r.render(s,a)}function w(){return m==null&&(m=x),Nu}function R(F){return m!=null?"Surfacing":F<ic?"Stirring the current":F<Du?"Schooling into the whale":F<rc?"Breathing light":"Diving through"}function N(){if(!d){d=!0;try{s.remove(h),o.dispose(),l.dispose(),r.dispose(),r.forceContextLoss?.()}catch(F){}}}return b(e.width||i.clientWidth||640,e.height||i.clientHeight||360,e.dpr||1),{resize:b,render:T,finish:w,getPhase:R,dispose:N}}var Fu={id:"sonar",title:"Whale song",description:"Two sonar waves wake a constellation hidden in the deep.",duration:4.4,hold:!0,holdUntil:2.6,interactive:!0},fr=Math.PI*2,sc=[.42,1.38],Uu=1.34,Jg=.78,Kg=[["INITIALIZING DEEP-SEA LINK",.12,.78],["LISTENING FOR A WHALE SONG",.84,1.52],["SIGNAL FOUND  \xB7  NORTH PACIFIC",1.72,2.62]];function Qg(i,e,t,n=!1){let r=Math.max(0,i-e),s=oe(r/Uu,0,1);if(n)return t*yt(s);let a=yt(oe(r/(Uu*.78),0,1)),o=Math.exp(-3.7*r)*Math.sin(8.4*r)*.085;return Math.max(0,t*(a+o*we(0,.16,r)))}function jg(i,e,t=54){let n=0,r=0;for(let s of e){if(!Number.isFinite(s)||s<i)continue;n=Math.max(n,.52);let a=s-i,o=Math.exp(-(a*a)/(2*t*t));r=Math.max(r,o*(1-oe(a/(t*5),0,.72)))}return oe(n+r,0,1)}function ex(i,e){let t=Math.min(i*.54/24,e*.56/18);return{scale:t,x:i*.5-12*t,y:e*.48-9*t}}function tx(i,e){let t=i?.points;if(!t?.length){let n=e/96*fr;return{x:12+Math.cos(n)*9,y:9+Math.sin(n)*5,edge:0}}return t[e%t.length]}function pr(i,e={}){let t=at(Fu.id,e.palette),n=i.getContext("2d",{alpha:!1});if(!n)throw new Error("Sonar requires a Canvas2D context");let r=Tt(e.seed??6202634),s=!!e.reducedMotion,a=oe(e.particleScale??1,.2,2),o=Math.round(980*a),c=Math.max(1,e.width||i.clientWidth||1),l=Math.max(1,e.height||i.clientHeight||1),h=Math.max(1,e.dpr||1),f=0,u=null,p=!1,g=[],x=[],m,d=sc.map((P,A)=>({start:P,x:0,y:0,tx:0,ty:0,vx:0,vy:0,index:A}));function b(){let P=ex(c,l);g=Array.from({length:o},(A,L)=>{let q=tx(e.logo,L),U=P.x+q.x*P.scale+(r()-.5)*1.15,C=P.y+q.y*P.scale+(r()-.5)*1.15;return{x:U,y:C,tx:U,ty:C,vx:0,vy:0,size:(q.edge?1.25:.72)+r()*.72,phase:r()*fr,cyan:r()>.22,distance:Math.hypot(U-c/2,C-l/2)}})}function T(){let P=Math.round(42*Math.min(a,1.25));x=Array.from({length:P},()=>({u:r(),v:r(),radius:.65+r()*2.15,speed:.018+r()*.032,drift:r()*fr,alpha:.12+r()*.3}))}function w(P,A,L=h){c=Math.max(1,P||1),l=Math.max(1,A||1),h=Math.max(1,L||1),i.width=Math.round(c*h),i.height=Math.round(l*h),i.style&&(i.style.width=`${c}px`,i.style.height=`${l}px`),n.setTransform(h,0,0,h,0,0),b(),T()}function R(P){let A=n.createLinearGradient(0,0,0,l);A.addColorStop(0,ze(t.background,t.primary,.08)),A.addColorStop(.5,ze(t.background,t.secondary,.04)),A.addColorStop(1,t.backgroundDeep),n.fillStyle=A,n.fillRect(0,0,c,l),n.save(),n.globalCompositeOperation="screen";for(let L=0;L<3;L+=1){let q=l*(.1+L*.105),U=s?0:Math.sin(P*.18+L)*c*.035,C=n.createLinearGradient(0,q-70,0,q+150);C.addColorStop(0,me(t.primary,0)),C.addColorStop(.48,me(L===1?t.secondary:t.primary,L===1?.045:.055)),C.addColorStop(1,me(t.secondary,0)),n.fillStyle=C,n.beginPath(),n.moveTo(-40,q+90),n.bezierCurveTo(c*.25+U,q-70,c*.65-U,q+40,c+40,q-35),n.lineTo(c+40,q+150),n.bezierCurveTo(c*.65,q+120,c*.25,q+160,-40,q+190),n.closePath(),n.fill()}n.restore()}function N(P){n.save(),n.strokeStyle=t.primarySoft,n.lineWidth=.65;for(let A of x){let L=s?0:P*A.speed,q=l*(1.08-(A.v+L)%1.18),U=A.u*c+(s?0:Math.sin(P*.55+A.drift)*8);n.globalAlpha=A.alpha*we(.15,.8,P),n.beginPath(),n.arc(U,q,A.radius,0,fr),n.stroke(),n.globalAlpha*=.5,n.beginPath(),n.arc(U-A.radius*.25,q-A.radius*.25,A.radius*.2,Math.PI,Math.PI*1.65),n.stroke()}n.restore()}function F(P,A){let L=c/2,q=l/2;n.save(),n.globalCompositeOperation="lighter";for(let U of d){let C=Qg(P,U.start,A,s);if(U.x=C,P<U.start||C<=0)continue;let V=1-we(A*.7,A*1.08,C),X=we(U.start,U.start+.14,P)*(.25+V*.55)*(u?1-u.progress:1),te=n.createRadialGradient(L,q,Math.max(0,C-18),L,q,C+20);te.addColorStop(0,me(t.primary,0)),te.addColorStop(.5,me(t.primarySoft,X*.22)),te.addColorStop(.56,me(t.primary,X)),te.addColorStop(.64,me(t.secondary,X*.18)),te.addColorStop(1,me(t.secondary,0)),n.strokeStyle=te,n.lineWidth=36,n.beginPath(),n.arc(L,q,C,0,fr),n.stroke(),n.strokeStyle=me(t.highlight,X*.48),n.lineWidth=.8,n.beginPath(),n.arc(L,q,C,0,fr),n.stroke()}n.restore()}function G(P,A,L){let q=d.map(z=>z.x),U=u?Qe(u.progress):0,C=u?.x??c/2,V=u?.y??l/2;n.save(),n.globalCompositeOperation="lighter";for(let z of g){let X=jg(z.distance,q,Math.max(34,c*.035)),te=.03+X*(.52+.3*Math.sin(P*1.4+z.phase)**2);if(u&&(te*=1-u.progress*.45),!s&&A?.active&&!u){let E=z.x-A.x,B=z.y-A.y,k=Math.hypot(E,B)||1;if(k<110){let re=(1-k/110)*.42;z.x+=E/k*re,z.y+=B/k*re}}u&&(z.tx=C+(z.tx-c/2)*(1-U)*.06,z.ty=V+(z.ty-l/2)*(1-U)*.06),s||u?(z.x+=(z.tx-z.x)*(u?.12+U*.25:1),z.y+=(z.ty-z.y)*(u?.12+U*.25:1)):Ut(z,L,42,10),n.globalAlpha=oe(te,0,1),n.fillStyle=z.cyan?t.primarySoft:t.secondarySoft;let ce=z.size*(.75+X*.65);if(n.fillRect(z.x-ce/2,z.y-ce/2,ce,ce),X>.5){n.globalAlpha=te*(z.size>1.15?.3:.16);let E=z.size>1.15?16:11;n.drawImage(m.cyan,z.x-E/2,z.y-E/2,E,E)}}n.restore()}function y(P){n.save(),n.textAlign="center",n.textBaseline="middle",n.font="500 10px ui-monospace, SFMono-Regular, Consolas, monospace";for(let[A,L,q]of Kg){let U=we(L,L+.18,P)*(1-we(q-.18,q,P));U<=0||(n.globalAlpha=U*.72*(u?1-u.progress:1),n.fillStyle=t.secondarySoft,n.fillText(A,c/2,l*.82))}n.restore()}function _(P,A=null){if(p)return;let L=oe(P-f||1/60,1/240,1/20);f=P,u&&(u.progress=oe((P-u.startedAt)/u.duration,0,1)),R(P),N(P);let q=Math.hypot(c,l)*.57;F(P,q),G(P,A,L),A?.active&&Fu.interactive&&!u&&(n.save(),n.globalCompositeOperation="lighter",n.globalAlpha=.18,n.drawImage(m.cyan,A.x-36,A.y-36,72,72),n.restore()),y(P)}function D(P){return u||(u={startedAt:f,duration:s?.28:Jg,progress:0,x:P?.x??c/2,y:P?.y??l/2}),u.duration}function H(P){return u?"Returning to the deep":P<sc[0]?"Listening in darkness":P<sc[1]?"First sonar return":P<2.6?"Resolving whale song":"Holding the signal"}function O(){p=!0,g=[],x=[],m=null,u=null}return m={cyan:rt(t.primarySoft,32)},w(c,l,h),{resize:w,render:_,finish:D,getPhase:H,dispose:O}}var mr=class{constructor(e){if(!Number.isFinite(e)||e<=0)throw new RangeError("cellSize must be a positive finite number");this.cellSize=e,this.cells=new Map}clear(){this.cells.clear()}insert(e,t,n){let r=Math.floor(t/this.cellSize),s=Math.floor(n/this.cellSize),a=`${r},${s}`,o=this.cells.get(a);o||(o=[],this.cells.set(a,o)),o.push(e)}nearby(e,t,n){let r=Math.max(0,Number.isFinite(n)?n:0),s=Math.floor((e-r)/this.cellSize),a=Math.floor((e+r)/this.cellSize),o=Math.floor((t-r)/this.cellSize),c=Math.floor((t+r)/this.cellSize),l=[],h=r*r;for(let f=o;f<=c;f+=1)for(let u=s;u<=a;u+=1){let p=this.cells.get(`${u},${f}`);if(p)for(let g of p)if(g&&Number.isFinite(g.x)&&Number.isFinite(g.y)){let x=g.x-e,m=g.y-t;x*x+m*m<=h&&l.push(g)}else l.push(g)}return l}};var nx={id:"synapse",title:"Neural tide",description:"A plexus converges, flares along the spine, then rises as dust.",duration:3.4,hold:!1,holdUntil:3.4,interactive:!0},ls=Math.PI*2,ix=.9,rx=2,Ou=2,sx=2.6,Bu=2.6,ax=.6,ku=420,ox=150;function lx(i,e){let t=Math.min(i*.56/24,e*.58/18);return{scale:t,x:i*.5-12*t,y:e*.5-9*t}}function cx(i,e){let t=i&&i.points;if(!t||!t.length){let n=e/64*ls;return{x:12+Math.cos(n)*9,y:9+Math.sin(n)*5,edge:0}}return t[e%t.length]}function gr(i,e={}){let t=at(nx.id,e.palette),n=i.getContext("2d",{alpha:!1});if(!n)throw new Error("Neural tide requires a Canvas2D context");let r=Tt(e.seed??5350629),s=!!e.reducedMotion,a=oe(e.particleScale??1,.3,2),o=Math.round(3e3*a),c=Math.min(ox,Math.floor(o*.12)),l=Math.max(1,e.width||i.clientWidth||1),h=Math.max(1,e.height||i.clientHeight||1),f=oe(e.dpr||1,1,2.5),u=0,p=null,g=!1,x=[],m=[],d=[],b=new mr(44),T={cyan:rt(t.primary,32),blue:rt(t.secondary,32),flare:rt(t.highlight,64)};function w(){let P=lx(l,h);x=Array.from({length:o},(A,L)=>{let q=cx(e.logo,L),U=P.x+q.x*P.scale+(r()-.5)*1.4,C=P.y+q.y*P.scale+(r()-.5)*1.4,V=r()*ls,z=Math.max(l,h)*(.35+r()*.55);return{x:l/2+Math.cos(V)*z,y:h/2+Math.sin(V)*z,tx:U,ty:C,vx:0,vy:0,size:.55+r()*.95+(q.edge?.3:0),phase:r()*ls,hue:r(),core:L<c,dust:.85+r()*.3,sway:r()*ls}}),m=x.slice(0,c),d=Array.from({length:Math.round(70*Math.min(a,1.4))},()=>({u:r(),v:r(),size:1+r()*2.4,speed:.04+r()*.09,alpha:.08+r()*.2,sway:r()*ls}))}function R(P,A,L=f){l=Math.max(1,P||1),h=Math.max(1,A||1),f=oe(L||1,1,2.5),i.width=Math.round(l*f),i.height=Math.round(h*f),i.style&&(i.style.width=`${l}px`,i.style.height=`${h}px`),n.setTransform(f,0,0,f,0,0),w()}function N(P){let A=n.createLinearGradient(0,0,0,h);A.addColorStop(0,ze(t.background,t.secondary,.06)),A.addColorStop(.55,ze(t.background,t.primary,.035)),A.addColorStop(1,t.backgroundDeep),n.fillStyle=A,n.fillRect(0,0,l,h);let L=n.createRadialGradient(l/2,h*.5,0,l/2,h*.5,Math.max(l,h)*.55),q=.05+.03*Math.sin(P*.7);L.addColorStop(0,me(t.secondary,q)),L.addColorStop(.55,me(t.secondary,.02)),L.addColorStop(1,me(t.backgroundDeep,0)),n.fillStyle=L,n.fillRect(0,0,l,h)}function F(P){if(!s){n.save(),n.globalCompositeOperation="lighter";for(let A of d){let L=(A.v+P*A.speed)%1.15,q=h*(1.05-L),U=A.u*l+Math.sin(P*.6+A.sway)*10;n.globalAlpha=A.alpha*we(.2,1,P),n.drawImage(T.blue,U-A.size,q-A.size,A.size*2,A.size*2)}n.restore()}}function G(P,A,L){let q=oe((L-Bu)/.8,0,1),U=z=>({x:z.x+Math.sin(L*1.1+z.sway)*q*6,y:z.y-q*26*z.dust});b.clear();for(let z of x){let X=U(z);b.insert(z,X.x,X.y)}n.save(),n.globalCompositeOperation="lighter",n.lineWidth=.55;let C=0,V=Math.max(1,Math.floor(x.length/900));for(let z=0;z<x.length&&C<ku;z+=V){let X=x[z],te=U(X),ce=b.nearby(te.x,te.y,42);for(let E of ce){if(E===X)continue;let B=U(E),k=B.x-te.x,re=B.y-te.y;if(B.x<te.x||B.x===te.x&&B.y<te.y)continue;let Z=Math.hypot(k,re);if(Z>42)continue;let W=(1-Z/42)*.2*P*A;if(!(W<.012)&&(n.globalAlpha=W,n.strokeStyle=X.core||E.core?me(t.primarySoft,.9):me(t.secondary,.8),n.beginPath(),n.moveTo(te.x,te.y),n.lineTo(B.x,B.y),n.stroke(),C+=1,C>=ku))break}}n.restore()}function y(P,A,L,q,U){let C=oe((P-Ou)/(sx-Ou),0,1),V=Math.sin(C*Math.PI),z=oe((P-Bu)/.8,0,1);n.save(),n.globalCompositeOperation="lighter";for(let X of x){if(A&&A.active&&!s&&!p){let W=X.x-A.x,j=X.y-A.y,fe=Math.hypot(W,j)||1;if(fe<100){let M=(1-fe/100)*.6;X.x+=W/fe*M,X.y+=j/fe*M}}if(p){let W=Qe(p.progress);X.tx=p.x+(X.tx-p.x)*(1-W*.94),X.ty=p.y+(X.ty-p.y)*(1-W*.94),X.x+=(X.tx-X.x)*.16,X.y+=(X.ty-X.y)*.16}else s?(X.x+=(X.tx-X.x)*.18,X.y+=(X.ty-X.y)*.18):Ut(X,L,58,11);let te=z*26*X.dust,ce=Math.sin(P*1.1+X.sway)*z*6,E=X.x+ce,B=X.y-te,k=.66+.34*Math.sin(P*1.9+X.phase),re=(.24+q*.55)*k*U;if(X.core&&(re*=1+V*.7),X.core){let W=2.6+V*5+X.size*1.2;n.globalAlpha=oe(re*.3,0,1),n.drawImage(T.cyan,E-W,B-W,W*2,W*2)}n.globalAlpha=oe(re,0,1),n.fillStyle=X.hue>.55?t.secondarySoft:t.primarySoft;let Z=X.size*(.9+q*.5);n.fillRect(E-Z/2,B-Z/2,Z,Z)}if(V>.001&&!p){let X=Math.max(l,h)*(.1+V*.36);n.globalAlpha=V*.5,n.drawImage(T.flare,l/2-X,h*.48-X,X*2,X*2)}return n.restore(),yt(q)}function _(P,A=null){if(g)return;let L=oe(P-u||1/60,1/240,1/20);u=P,p&&(p.progress=oe((P-p.startedAt)/p.duration,0,1));let q=oe((P-0)/rx,0,1),U=Qe(oe((P-.25)/(ix+.9),0,1)),C=p?1-p.progress*.7:1;N(P),F(P),G(U,C,P),y(P,A,L,U,C),A&&A.active&&!p&&(n.save(),n.globalCompositeOperation="lighter",n.globalAlpha=.12,n.drawImage(T.cyan,A.x-30,A.y-30,60,60),n.restore())}function D(P){return p||(p={startedAt:u,duration:s?.28:ax,progress:0,x:P&&Number.isFinite(P.x)?P.x:l/2,y:P&&Number.isFinite(P.y)?P.y:h/2}),p.duration}function H(P){return p?"Releasing the mesh":P<.9?"Converging signals":P<2?"Linking the plexus":P<2.6?"Core flare":"Rising dust"}function O(){g=!0,x=[],m=[],d=[],p=null}return R(l,h,f),{resize:R,render:_,finish:D,getPhase:H,dispose:O}}var zu={id:"lite",title:"Quiet current",description:"Dependency-free Canvas2D fallback: three glow sprites, springs, pointer repulsion.",duration:3,hold:!1,holdUntil:3,interactive:!0},lc=Math.PI*2,hx=.5,ac=.7,Hu=1.9,oc=2.4;function ux(i,e){let t=Math.min(i*.56/24,e*.58/18);return{scale:t,x:i*.5-12*t,y:e*.5-9*t}}function dx(i,e){let t=i&&i.points;if(!t||!t.length){let n=e/48*lc;return{x:12+Math.cos(n)*9,y:9+Math.sin(n)*5,edge:0}}return t[e%t.length]}function On(i,e={}){let t=at(zu.id,e.palette),n=i.getContext("2d",{alpha:!1});if(!n)throw new Error("Quiet current requires a Canvas2D context");let r=Tt(e.seed??1048289),s=!!e.reducedMotion,a=oe(e.particleScale??1,.25,2),o=Math.round(2500*a),c=Math.max(1,e.width||i.clientWidth||1),l=Math.max(1,e.height||i.clientHeight||1),h=oe(e.dpr||1,1,2.5),f=0,u=null,p=!1,g=[],x=[],m={cyan:rt(t.primary,48),blue:rt(t.secondary,48),ice:rt(t.accent,48)};function d(){let y=ux(c,l);g=Array.from({length:o},(_,D)=>{let H=dx(e.logo,D),O=y.x+H.x*y.scale+(r()-.5)*1.3,P=y.y+H.y*y.scale+(r()-.5)*1.3;return{x:r()*c,y:l*(.25+r()*.85),tx:O,ty:P,vx:0,vy:0,phase:r()*lc,edge:H.edge?1:0,size:(H.edge?.85:.55)+r()*(H.edge?1.05:.7),sprite:r()>.72?m.ice:r()>.4?m.blue:m.cyan,lift:.9+r()*.2}}),x=Array.from({length:Math.round(36*Math.min(a,1.3))},()=>({u:r(),v:r(),size:.6+r()*1.8,speed:.02+r()*.05,alpha:.1+r()*.26,drift:r()*lc}))}function b(y,_,D=h){c=Math.max(1,y||1),l=Math.max(1,_||1),h=oe(D||1,1,2.5),i.width=Math.round(c*h),i.height=Math.round(l*h),i.style&&(i.style.width=`${c}px`,i.style.height=`${l}px`),n.setTransform(h,0,0,h,0,0),d()}function T(y){let _=n.createRadialGradient(c*.5,l*.46,0,c*.5,l*.46,Math.max(c,l)*.72);_.addColorStop(0,ze(t.background,t.primary,.09)),_.addColorStop(.52,ze(t.background,t.secondary,.05)),_.addColorStop(1,t.backgroundDeep),n.fillStyle=_,n.fillRect(0,0,c,l),n.save(),n.globalCompositeOperation="lighter";for(let D=0;D<3;D+=1){let H=l*(.28+D*.17),O=.03+.012*Math.sin(y*.6+D),P=n.createLinearGradient(0,H-60,0,H+140);P.addColorStop(0,me(t.primary,0)),P.addColorStop(.5,me(t.secondary,O)),P.addColorStop(1,me(t.primary,0)),n.fillStyle=P,n.fillRect(0,H-60,c,200)}n.restore()}function w(y){if(!s){n.save(),n.globalCompositeOperation="lighter";for(let _ of x){let D=(_.v+y*_.speed)%1.2,H=l*(1.1-D),O=_.u*c+Math.sin(y*.5+_.drift)*12;n.globalAlpha=_.alpha*we(.1,.9,y),n.drawImage(_.size>1.6?m.ice:m.cyan,O-_.size*3,H-_.size*3,_.size*6,_.size*6)}n.restore()}}function R(y,_=null){if(p)return;let D=oe(y-f||1/60,1/240,1/20);f=y,u&&(u.progress=oe((y-u.startedAt)/u.duration,0,1));let H=Qe(oe((y-ac)/(Hu-ac),0,1)),O=oe((y-oc)/Math.max(.2,zu.duration-oc),0,1),P=u?Math.max(0,1-u.progress*1.35):1;T(y),w(y),n.save(),n.globalCompositeOperation="lighter";for(let A of g){if(_&&_.active&&!s&&!u){let ce=A.x-_.x,E=A.y-_.y,B=Math.hypot(ce,E)||1;if(B<100){let k=(1-B/100)*.55;A.x+=ce/B*k,A.y+=E/B*k}}if(u){let ce=Qe(u.progress);A.tx=u.x+(A.tx-u.x)*(1+ce*.3),A.ty=u.y+(A.ty-u.y)*(1+ce*.3),A.x+=(A.tx-A.x)*.14,A.y+=(A.ty-A.y)*.14}else s?(A.x+=(A.tx-A.x)*.2,A.y+=(A.ty-A.y)*.2):Ut(A,D,46+H*36,10);let L=s?0:O*34*A.lift,q=s?0:Math.sin(y*1.25+A.phase)*(1.4+O*7),U=A.x+q,C=A.y-L,V=.55+.45*Math.sin(y*1.6+A.phase),z=(.1+H*.6)*V*P*(A.edge?1.25:.78),X=(1.8+A.size*(1.05+H*.75))*(A.edge?1.15:.88);n.globalAlpha=oe(z*.55,0,1),n.drawImage(A.sprite,U-X,C-X,X*2,X*2),n.globalAlpha=oe(z,0,1),n.fillStyle=A.edge?t.accent:t.primarySoft;let te=A.size*(A.edge?.7:.45);n.fillRect(U-te/2,C-te/2,te,te)}n.restore(),_&&_.active&&!u&&(n.save(),n.globalCompositeOperation="lighter",n.globalAlpha=.14,n.drawImage(m.ice,_.x-26,_.y-26,52,52),n.restore())}function N(y){return u||(u={startedAt:f,duration:s?.24:hx,progress:0,x:y&&Number.isFinite(y.x)?y.x:c/2,y:y&&Number.isFinite(y.y)?y.y:l/2}),u.duration}function F(y){return u?"Fading out":y<ac?"Drifting":y<Hu?"Gathering":y<oc?"Holding the whale":"Lifting away"}function G(){p=!0,g=[],x=[],u=null}return b(c,l,h),{resize:b,render:R,finish:N,getPhase:F,dispose:G}}var fx={id:"nebula-plus",title:"Abyssal awakening",description:"Twin currents collide, a luminous pulse wakes the whale, and the camera crosses its wake.",duration:4.6,hold:!1,holdUntil:4.6,interactive:!0},cs=18e3,Vu=.68,px=`
  attribute vec3 aTarget;
  attribute vec3 aScatter;
  attribute vec4 aRandom;
  uniform float uTime;
  uniform float uAssembly;
  uniform float uPulse;
  uniform float uRush;
  uniform float uExit;
  uniform float uScale;
  uniform float uDpr;
  uniform float uSize;
  uniform vec2 uPointer;
  uniform float uPointerActive;
  varying float vColor;
  varying float vLight;
  varying float vCore;
  const float TAU = 6.28318530718;

  mat2 rotate(float angle) {
    float c = cos(angle), s = sin(angle);
    return mat2(c, -s, s, c);
  }

  void main() {
    float local = smoothstep(aRandom.w * 0.24, 1.0, uAssembly);
    float turn = (1.0 - local) * (2.0 + aRandom.z * 4.0);
    vec3 target = aTarget * uScale;
    target.xz = rotate(turn) * target.xz;
    target.xy = rotate((1.0 - local) * (aRandom.x - 0.5) * 0.65) * target.xy;
    target.z += sin(uTime * 1.25 + aRandom.y * TAU) * 0.075 * local;
    target *= 1.0 + sin(uTime * 1.7) * 0.009 * local;

    vec3 scatter = aScatter;
    scatter.xy = rotate(uTime * (0.09 + aRandom.z * 0.07)) * scatter.xy;
    scatter.y += sin(uTime * 0.72 + aRandom.x * TAU) * 0.36;
    vec3 pos = mix(scatter, target, local);

    float pulseY = mix(-5.5, 5.5, uPulse);
    float pulse = exp(-pow((target.y - pulseY) / 0.32, 2.0)) * sin(uPulse * 3.14159265);
    float front = smoothstep(0.0, 0.12, uRush);
    pos.z += front * (2.0 + aRandom.z * 8.0) * uRush;
    pos.x += front * sin(aRandom.y * TAU + uRush * 4.0) * uRush * 1.2;
    pos.y += front * cos(aRandom.x * TAU + uRush * 3.0) * uRush * 0.65;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vec4 clip = projectionMatrix * mv;
    if (uPointerActive > 0.5 && clip.w > 0.001) {
      vec2 ndc = clip.xy / clip.w;
      vec2 delta = ndc - uPointer;
      float force = (1.0 - smoothstep(0.0, 0.3, length(delta))) * 0.1 * (1.0 - uRush);
      clip.xy += normalize(delta + vec2(0.00001)) * force * clip.w;
    }
    gl_Position = clip;
    gl_PointSize = uSize * uDpr * (0.5 + aRandom.y * 1.25) * (7.5 / max(0.18, -mv.z));
    gl_PointSize *= 1.0 + pulse * 1.4 + uRush * 0.6;
    vColor = aRandom.x;
    vCore = aRandom.y;
    vLight = (0.3 + local * 0.64 + pulse * 1.35) * (1.0 - uExit * 0.85);
    vLight *= 1.0 - smoothstep(0.8, 1.0, uRush) * 0.55;
  }
`,mx=`
  precision mediump float;
  varying float vColor;
  varying float vLight;
  varying float vCore;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uHighlight;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float d = length(p) * 2.0;
    if (d > 1.0) discard;
    float glow = pow(max(0.0, 1.0 - d), 2.2);
    float core = pow(max(0.0, 1.0 - d), 12.0);
    vec3 color = mix(uColorA, uColorB, smoothstep(0.58, 1.0, vColor));
    color = mix(color, uHighlight, core * (0.4 + vCore * 0.6));
    gl_FragColor = vec4(color, clamp((glow * 0.74 + core * 0.55) * vLight, 0.0, 1.0));
  }
`;function gx(i){let e=new Float32Array(cs*3),t=new Float32Array(cs*3),n=new Float32Array(cs*4),r=i?.points?.length?i.points:null,s=11017045,a=()=>(s=s*1664525+1013904223>>>0,s/4294967296);for(let c=0;c<cs;c+=1){let l=r?.[c%r.length]||{x:12+Math.cos(c)*9,y:9+Math.sin(c)*5};e[c*3]=(l.x/24-.5)*24+(a()-.5)*.055,e[c*3+1]=-(l.y/18-.5)*18+(a()-.5)*.055,e[c*3+2]=(a()-.5)*(l.edge?.65:1.8);let h=c%2?1:-1,f=a()*Math.PI*2,u=5+a()*10;t[c*3]=Math.cos(f)*u+h*5.5,t[c*3+1]=Math.sin(f)*u*.55+h*2,t[c*3+2]=(a()-.5)*13;for(let p=0;p<4;p+=1)n[c*4+p]=a()}let o=new Ct;return o.setAttribute("position",new it(e.slice(),3)),o.setAttribute("aTarget",new it(e,3)),o.setAttribute("aScatter",new it(t,3)),o.setAttribute("aRandom",new it(n,4)),o.boundingSphere=new zt(new Q,40),o}function xx(i){let e=new Float32Array(2700),t=77,n=()=>(t=t*16807%2147483647,t/2147483647);for(let a=0;a<900;a+=1)e[a*3]=(n()-.5)*48,e[a*3+1]=(n()-.5)*30,e[a*3+2]=-4-n()*20;let r=new Ct;r.setAttribute("position",new it(e,3));let s=new ir({color:i.primarySoft,size:.032,transparent:!0,opacity:.42,depthWrite:!1,blending:Kt});return{points:new un(r,s),geometry:r,material:s}}function xr(i,e={}){let t=at(fx.id,e.palette),n=i.getContext("webgl2",{alpha:!0,antialias:!1,powerPreference:"high-performance"})||i.getContext("webgl",{alpha:!0,antialias:!1});if(!n)throw new Error("WebGL is not available");let r=new si({canvas:i,context:n,alpha:!0,antialias:!1});r.setClearAlpha(0),i.style&&(i.style.display="block",i.style.width="100%",i.style.height="100%",i.style.background=[`radial-gradient(ellipse at 50% 48%, ${me(ze(t.background,t.primary,.28),.46)} 0%, ${me(t.backgroundDeep,.2)} 45%, transparent 70%)`,`linear-gradient(112deg, transparent 12%, ${me(t.primary,.035)} 25%, transparent 38%, ${me(t.secondary,.035)} 61%, transparent 73%)`,`linear-gradient(180deg, ${ze(t.background,t.primary,.04)} 0%, ${t.backgroundDeep} 52%, ${t.background} 100%)`].join(","));let s=new Ln,a=new Mt(48,1,.08,100);a.position.set(0,0,7.2);let o=gx(e.logo),c={uColorA:{value:new Xe().fromArray(t.rgb.primary)},uColorB:{value:new Xe().fromArray(t.rgb.secondary)},uHighlight:{value:new Xe().fromArray(t.rgb.accent)},uTime:{value:0},uAssembly:{value:0},uPulse:{value:0},uRush:{value:0},uExit:{value:0},uScale:{value:.2},uDpr:{value:1},uSize:{value:2.15},uPointer:{value:new Ke},uPointerActive:{value:0}},l=new Rt({uniforms:c,vertexShader:px,fragmentShader:mx,transparent:!0,depthWrite:!1,depthTest:!1,blending:Kt}),h=new un(o,l);s.add(h);let f=xx(t);s.add(f.points);let u=[0,1].map(y=>{let _=new bi(.985,1,128),D=new Dn({color:y?t.secondary:t.primary,transparent:!0,opacity:0,side:Ht,depthWrite:!1,blending:Kt}),H=new Lt(_,D);return H.position.z=-.5-y*.25,s.add(H),{mesh:H,geometry:_,material:D}}),p=1,g=1,x=1,m=0,d=null,b=!1,T=oe(Number(e.particleScale)||1,.4,2);o.setDrawRange(0,Math.round(cs*Math.min(1,T)));function w(y,_,D=x){p=Math.max(1,y||1),g=Math.max(1,_||1),x=oe(D||1,1,2.5),r.setPixelRatio(x),r.setSize(p,g,!1),a.aspect=p/g,a.updateProjectionMatrix(),c.uDpr.value=x;let H=2*Math.tan(a.fov*Math.PI/360)*7.2,O=H*a.aspect;c.uScale.value=Math.min(H*.68,O*.82*.75)/18}function R(y=0,_=null){if(b)return;m=Math.max(0,y);let D=Qe(oe((m-.55)/1.85,0,1)),H=oe((m-2.35)/.95,0,1),O=Qe(oe((m-3.35)/1.25,0,1));c.uTime.value=m,c.uAssembly.value=D,c.uPulse.value=H,c.uRush.value=O,c.uExit.value=d==null?0:Qe(oe((m-d)/Vu,0,1)),a.position.z=7.2-O*6.75,a.position.x=Math.sin(m*.36)*.11*(1-O),a.position.y=Math.sin(m*.28)*.08*(1-O),a.fov=48+O*18,a.updateProjectionMatrix(),f.points.rotation.z=m*.004,f.material.opacity=.18+D*.25,u.forEach((P,A)=>{let L=oe((m-2.25-A*.18)/1.05,0,1),q=.2+yt(L)*(5.2+A*1.2);P.mesh.scale.setScalar(q),P.material.opacity=Math.sin(L*Math.PI)*(A?.2:.38)*(1-O)}),_?.active?(c.uPointer.value.set(_.x/p*2-1,-(_.y/g*2-1)),c.uPointerActive.value=1):c.uPointerActive.value=0,r.render(s,a)}function N(){return d==null&&(d=m),Vu}function F(y){return d!=null?"Beyond the surface":y<.55?"Two currents in the dark":y<2.35?"Folding into life":y<3.35?"A pulse through the deep":"Crossing the luminous wake"}function G(){if(!b){b=!0,o.dispose(),l.dispose(),f.geometry.dispose(),f.material.dispose();for(let y of u)y.geometry.dispose(),y.material.dispose();r.dispose(),r.forceContextLoss?.()}}return w(e.width||i.clientWidth||640,e.height||i.clientHeight||360,e.dpr||1),{resize:w,render:R,finish:N,getPhase:F,dispose:G}}var cc={id:"sonar-plus",title:"Echo of the deep",description:"Two deep-water pulses reveal a whale, then fold its echo back into darkness.",duration:4.8,hold:!0,holdUntil:3.5,interactive:!0},yr=Math.PI*2,Bn=[{start:.34,travel:1.42,strength:.88},{start:1.24,travel:1.28,strength:1}],hc=2.48,yx=.94;function _x(i,e){let t=i?.points;if(t?.length)return t[e%t.length];let n=e/1200*yr;return e%5!==0?{x:10+Math.cos(n)*7.3,y:9.4+Math.sin(n)*4.2,edge:0}:{x:16+e%37*.18,y:5-e%37*.11,edge:1}}function _r(i,e={}){let t=at(cc.id,e.palette),n=i.getContext("2d",{alpha:!1});if(!n)throw new Error("Sonar Plus requires a Canvas2D context");let r=Tt(e.seed??969732),s=!!e.reducedMotion,a=oe(e.particleScale??1,.2,2),o=Math.round(1200*a),c=Math.max(1,e.width||i.clientWidth||1),l=Math.max(1,e.height||i.clientHeight||1),h=Math.max(1,e.dpr||1),f=[],u=[],p=[],g=null,x={x:0,y:0},m=1,d=0,b=null,T=!1,w=[0,0];function R(C,V){let z=C-x.x,X=V-x.y,te=-.17,ce=Math.cos(te),E=Math.sin(te);return{x:(z*ce-X*E)/1.12,y:(z*E+X*ce)/.76}}function N(){x={x:c*.14,y:l*.72};let C=Math.min(c*.59/24,l*.6/18),V=c*.59,z=l*.45,X=-.105,te=Math.cos(X),ce=Math.sin(X);f=Array.from({length:o},(E,B)=>{let k=_x(e.logo,B),re=(k.x-12)*C,Z=(k.y-9)*C,W=V+re*te-Z*ce+(r()-.5)*1.05,j=z+re*ce+Z*te+(r()-.5)*1.05,fe=R(W,j);return{tx:W,ty:j,distance:Math.hypot(fe.x,fe.y),size:(k.edge?1.12:.62)+r()*.68,phase:r()*yr,depth:r(),warm:r()>.968}}),m=1;for(let E of[0,c])for(let B of[0,l]){let k=R(E,B);m=Math.max(m,Math.hypot(k.x,k.y))}u=Array.from({length:7},(E,B)=>{let k=[];for(let re=0;re<=36;re+=1){let Z=re/36*c,j=l*(.18+B*.105)+Math.sin(re*.29+B*1.31)*l*.028+Math.sin(re*.105-B*.72)*l*.045;k.push({x:Z,y:j})}return k}),p=Array.from({length:34},()=>({x:r()*c,y:r()*l,phase:r()*yr,size:.35+r()*.85}))}function F(C,V,z=h){c=Math.max(1,C||1),l=Math.max(1,V||1),h=Math.max(1,z||1),i.width=Math.round(c*h),i.height=Math.round(l*h),i.style&&(i.style.width=c+"px",i.style.height=l+"px"),n.setTransform(h,0,0,h,0,0),N()}function G(C,V){let z=Math.max(0,V-C.start),X=oe(z/C.travel,0,1);if(s)return m*yt(X);let te=1-Math.pow(1-X,2.35),ce=Math.sin(X*Math.PI)*(1-X)*.035;return m*Math.max(0,te-ce)}function y(C,V){let z=0,X=0;for(let te=0;te<Bn.length;te+=1){if(V<Bn[te].start)continue;let ce=w[te]-C;if(ce<0)continue;z=Math.max(z,.32+te*.12);let E=m*(te===0?.025:.021),B=Math.exp(-(ce*ce)/(2*E*E));X=Math.max(X,B*Bn[te].strength)}return{lit:z,crest:X}}function _(C){let V=n.createLinearGradient(0,0,c*.25,l);V.addColorStop(0,ze(t.background,t.primary,.1)),V.addColorStop(.48,ze(t.background,t.secondary,.05)),V.addColorStop(1,t.backgroundDeep),n.fillStyle=V,n.fillRect(0,0,c,l);let z=n.createRadialGradient(c*.61,l*.43,0,c*.61,l*.43,Math.max(c,l)*.64);z.addColorStop(0,me(t.primary,.13)),z.addColorStop(.56,me(t.secondary,.035)),z.addColorStop(1,me(t.backgroundDeep,.42)),n.fillStyle=z,n.fillRect(0,0,c,l),n.save(),n.strokeStyle=t.primarySoft,n.lineWidth=.65;for(let X=0;X<u.length;X+=1){let te=u[X];n.globalAlpha=.026+X*.003,n.beginPath(),n.moveTo(te[0].x,te[0].y);for(let ce=1;ce<te.length-1;ce+=1){let E=(te[ce].x+te[ce+1].x)/2,B=(te[ce].y+te[ce+1].y)/2;n.quadraticCurveTo(te[ce].x,te[ce].y,E,B)}n.stroke()}n.globalAlpha=.075,n.strokeStyle=t.primarySoft;for(let X=0;X<3;X+=1)n.beginPath(),n.ellipse(x.x,x.y,c*(.2+X*.16),l*(.15+X*.13),.17,Math.PI*1.05,Math.PI*1.77),n.stroke();n.globalAlpha=.12;for(let X=0;X<9;X+=1){let te=-1.1+X*.11,ce=Math.min(c,l)*.1,E=ce+(X%3===0?8:4);n.beginPath(),n.moveTo(x.x+Math.cos(te)*ce,x.y+Math.sin(te)*ce),n.lineTo(x.x+Math.cos(te)*E,x.y+Math.sin(te)*E),n.stroke()}n.restore(),n.save(),n.fillStyle=t.primarySoft;for(let X of p){let te=s?0:Math.sin(C*.19+X.phase)*5;n.globalAlpha=.045+.035*Math.sin(X.phase)**2,n.fillRect(X.x+te,X.y,X.size,X.size)}n.restore()}function D(C){n.beginPath(),n.ellipse(0,0,C*1.12,C*.76,.17,0,yr)}function H(C){n.save(),n.translate(x.x,x.y),n.globalCompositeOperation="lighter";for(let z=0;z<Bn.length;z+=1){let X=Bn[z];if(C<X.start)continue;let te=w[z],ce=1-we(m*.66,m*1.04,te),B=we(X.start,X.start+.12,C)*ce*X.strength*(b?1-b.progress:1);if(B<=0)continue;n.strokeStyle=me(t.primary,B*.055),n.lineWidth=Math.max(18,m*.055),D(te),n.stroke(),n.strokeStyle=me(t.primarySoft,B*.23),n.lineWidth=Math.max(6,m*.014),D(te),n.stroke(),n.strokeStyle=me(t.highlight,B*.72),n.lineWidth=.9,D(te),n.stroke();let k=Math.max(0,te-m*.038);n.strokeStyle=me(t.secondary,B*.16),n.lineWidth=1,D(k),n.stroke()}let V=s?.5:.5+Math.sin(C*2.1)*.5;n.globalAlpha=.22+V*.1,n.drawImage(g.cyan,-22,-22,44,44),n.fillStyle=t.highlight,n.globalAlpha=.8,n.beginPath(),n.arc(0,0,1.4,0,yr),n.fill(),n.restore()}function O(C,V){let z=C-hc;if(z<0||z>1.25)return;let X=we(0,.13,z),te=1-we(.2,1.25,z),ce=X*te*(b?1-b.progress:1),E=m*(.14+yt(z/1.25)*.78),B=V?.active&&!s?V.x:c*.6,k=V?.active&&!s?V.y:l*.43;n.save(),n.globalCompositeOperation="lighter";let re=Math.min(c,l)*(.54+ce*.12);n.globalAlpha=ce*.095,n.drawImage(g.cyan,c*.59-re/2,l*.45-re/2,re,re),n.strokeStyle=me(t.accent,ce*.34),n.lineWidth=1.1,n.beginPath(),n.ellipse(B,k,E*.72,E*.24,-.12,Math.PI*1.06,Math.PI*1.93),n.stroke(),n.strokeStyle=me(t.primary,ce*.2),n.beginPath(),n.ellipse(B,k,E*.56,E*.18,-.12,Math.PI*.08,Math.PI*.88),n.stroke(),n.restore()}function P(C,V){let z=C-hc,X=we(0,.12,z)*(1-we(.28,1.08,z)),te=b?Qe(b.progress):0,ce=b?.x??x.x,E=b?.y??x.y,B=Math.min(c,l)*.18;n.save(),n.globalCompositeOperation="lighter";for(let k of f){let{lit:re,crest:Z}=y(k.distance,C),W=k.tx,j=k.ty;!s&&!b&&(W+=Math.sin(C*.62+k.phase)*.52,j+=Math.sin(C*.48+k.phase*1.7)*.72);let fe=0;if(V?.active&&cc.interactive&&!b){let he=W-V.x,ue=j-V.y,Re=Math.hypot(he,ue)||1;if(Re<B&&(fe=(1-Re/B)**2,!s)){let be=fe*9;W+=he/Re*be,j+=ue/Re*be}}if(b){let he=s?0:Math.sin(k.ty*.042+te*9+k.phase*.18),ue=te*te;W+=(ce-W)*ue*.82+he*te*(1-te)*56,j+=(E-j)*ue*.76-te*(1-te)*(30+k.depth*90)}let M=s?.7:.64+Math.sin(C*1.2+k.phase)*.12,ee=.012+re*M+Z*.62+X*(.35+k.depth*.35)+fe*.32;b&&(ee*=1-we(.12,1,b.progress)),n.globalAlpha=oe(ee,0,1),n.fillStyle=k.warm&&(X>.08||Z>.35)?t.accent:t.primarySoft;let ne=k.size*(.72+Z*.75+X*.38);if(n.fillRect(W-ne/2,j-ne/2,ne,ne),Z>.18||X>.25||fe>.25){let he=7+ne*4+X*5;n.globalAlpha=oe(ee*(k.warm?.32:.17),0,.65),n.drawImage(k.warm?g.warm:g.cyan,W-he/2,j-he/2,he,he)}}n.restore(),V?.active&&cc.interactive&&!b&&(n.save(),n.globalCompositeOperation="lighter",n.globalAlpha=s?.08:.12,n.drawImage(g.cyan,V.x-34,V.y-34,68,68),n.strokeStyle=me(t.primarySoft,.18),n.lineWidth=.7,n.beginPath(),n.arc(V.x,V.y,s?14:13+Math.sin(C*2)*2,0,yr),n.stroke(),n.restore())}function A(C,V=null){if(!T){d=Number.isFinite(C)?Math.max(0,C):d,b&&(b.progress=oe((d-b.startedAt)/b.duration,0,1));for(let z=0;z<Bn.length;z+=1)w[z]=G(Bn[z],d);_(d),H(d),O(d,V),P(d,V)}}function L(C){return b||(b={startedAt:d,duration:s?.26:yx,progress:0,x:C?.x??x.x,y:C?.y??x.y}),b.duration}function q(C){return b?"Folding the echo":C<Bn[0].start?"Descending into silence":C<Bn[1].start?"Sending the first pulse":C<hc?"A shape returns":C<3.3?"Echo of the deep":"Listening beyond the light"}function U(){T=!0,f=[],u=[],p=[],g=null,b=null}return g={cyan:rt(t.primary,48),warm:rt(t.accent,32)},F(c,l,h),{resize:F,render:A,finish:L,getPhase:q,dispose:U}}var vx={id:"synapse-plus",title:"Living constellation",description:"Electric paths gather into a whale, carry a heartbeat, then unfold as constellations.",duration:4.4,hold:!1,holdUntil:4.4,interactive:!0},vr=Math.PI*2,bx=2200,Gu=500,Mx=42,Wu=18,mo=36,Sx=.48,wx=1.9,go=2.16,uc=2.94,dc=3.28,fc=4.08;function Ex(i,e){let t=Math.min(i*.58/24,e*.6/18);return{scale:t,x:i*.5-12*t,y:e*.5-9*t}}function pc(i,e){let t=i&&i.points;if(!t||!t.length){let n=e/64*vr;return{x:12+Math.cos(n)*9,y:9+Math.sin(n)*5,edge:1}}return t[e%t.length]}function ai(i,e,t,n){let r=1-n;return r*r*i+2*r*n*e+n*n*t}function br(i,e={}){let t=i.getContext("2d",{alpha:!1});if(!t)throw new Error("Living constellation requires a Canvas2D context");let n=at(vx.id,e.palette),r=Tt(e.seed??1818850917),s=!!e.reducedMotion,a=oe(e.particleScale??1,.3,2),o=Math.round(bx*a),c=Math.max(12,Math.round(Mx*Math.min(a,1))),l=Math.max(1,e.width||i.clientWidth||1),h=Math.max(1,e.height||i.clientHeight||1),f=oe(e.dpr||1,1,2.5),u=0,p=[],g=[],x=[],m=[],d=[],b=null,T=!1,w=0,R=0,N=0,F=new mr(mo),G={cyan:rt(n.primary,32),violet:rt(n.secondary,32),heart:rt(n.secondarySoft,64)};function y(){let E=Ex(l,h),B=l*.5,k=h*.5,re=Math.max(l,h);g=Array.from({length:c},(W,j)=>{let fe=pc(e.logo,Math.floor(j/c*997));return{x:E.x+fe.x*E.scale,y:E.y+fe.y*E.scale}}).map((W,j)=>{let fe=j/c*vr+(r()-.5)*.24,M=re*(.43+r()*.17),ee=B+Math.cos(fe)*M,ne=k+Math.sin(fe)*M*.65,he=(j%2?1:-1)*re*(.055+r()*.08);return{sx:ee,sy:ne,cx:(ee+W.x)*.5-Math.sin(fe)*he,cy:(ne+W.y)*.5+Math.cos(fe)*he,tx:W.x,ty:W.y,phase:r()}}),p=Array.from({length:o},(W,j)=>{let fe=pc(e.logo,j*7+Math.floor(r()*17)),M=E.x+fe.x*E.scale+(r()-.5)*1.1,ee=E.y+fe.y*E.scale+(r()-.5)*1.1,ne=0,he=1/0;for(let et=0;et<g.length;et+=1){let I=g[et].tx-M,v=g[et].ty-ee,K=I*I+v*v;K<he&&(he=K,ne=et)}let ue=j%3,be=-2.72+oe((fe.x-1)/22,0,1)*2.5+ue*.07,Be=B+Math.cos(be)*l*(.39+ue*.035),ot=h*.72+Math.sin(be)*h*(.43+ue*.04);return{tx:M,ty:ee,path:ne,offset:r()*.18,size:.55+r()*.85+(fe.edge?.25:0),alpha:.36+r()*.54,violet:r()>.72,phase:r()*vr,lane:ue,arcX:Be,arcY:ot,x:g[ne].sx,y:g[ne].sy}}),x=Array.from({length:Wu},(W,j)=>({path:g[Math.floor(j/Wu*g.length)],phase:r()*vr,size:1.6+r()*1.3})),m=Array.from({length:72},(W,j)=>{let fe=j/71;return{x:E.x+(3.4+fe*15.7)*E.scale,y:E.y+(8.3+Math.sin(fe*Math.PI)*.5)*E.scale}}),d=Array.from({length:120},(W,j)=>{let fe=pc(e.logo,Math.floor(j/120*1200));return{x:E.x+fe.x*E.scale,y:E.y+fe.y*E.scale}}).sort((W,j)=>Math.atan2(W.y-k,W.x-B)-Math.atan2(j.y-k,j.x-B))}function _(E,B,k=f){l=Math.max(1,E||1),h=Math.max(1,B||1),f=oe(k||1,1,2.5),i.width=Math.round(l*f),i.height=Math.round(h*f),i.style&&(i.style.width=l+"px",i.style.height=h+"px"),t.setTransform(f,0,0,f,0,0),y()}function D(E,B){let k=t.createLinearGradient(0,0,0,h);k.addColorStop(0,ze(n.background,n.primary,.025)),k.addColorStop(.58,ze(n.background,n.secondary,.04)),k.addColorStop(1,n.backgroundDeep),t.fillStyle=k,t.fillRect(0,0,l,h);let re=s?0:Math.sin(E*.7)*.012,Z=t.createRadialGradient(l*.47,h*.49,0,l*.47,h*.49,Math.max(l,h)*.58);Z.addColorStop(0,me(n.secondary,(.055+re)*B)),Z.addColorStop(.52,me(n.primary,.026*B)),Z.addColorStop(1,me(n.backgroundDeep,0)),t.fillStyle=Z,t.fillRect(0,0,l,h)}function H(E,B){let k=we(.06,.62,E),re=1-we(1.38,2.05,E)*.68,Z=k*re*B;if(!(Z<=.001)){t.save(),t.globalCompositeOperation="lighter",t.lineWidth=.65,t.strokeStyle=me(n.primary,.34),t.globalAlpha=Z*.48,t.beginPath();for(let W of g){let j=s?1:we(W.phase*.22,.72+W.phase*.22,E),fe=ai(W.sx,W.cx,W.tx,j),M=ai(W.sy,W.cy,W.ty,j);t.moveTo(W.sx,W.sy),t.quadraticCurveTo(W.cx,W.cy,fe,M)}if(t.stroke(),!s&&E<1.65)for(let W of g){let j=(E*.47+W.phase)%1,fe=ai(W.sx,W.cx,W.tx,j),M=ai(W.sy,W.cy,W.ty,j);t.globalAlpha=Z*(.34+.4*Math.sin(j*Math.PI)),t.drawImage(G.cyan,fe-4,M-4,8,8)}t.restore()}}function O(E,B){let k=we(.25,1.8,E),re=we(dc,fc,E);t.save(),t.globalCompositeOperation="lighter";for(let Z of x){let W=Z.path,j=s?k:Qe(k),fe=ai(W.sx,W.cx,W.tx,j),M=ai(W.sy,W.cy,W.ty,j),ee=fe+(l*.5-fe)*re*.36,ne=M+(h*.32-M)*re,he=s?.8:.72+Math.sin(E*2.4+Z.phase)*.28;t.globalAlpha=we(.02,.2+Z.phase*.04,E)*B*he;let ue=Z.size*(2.6+k*.6);t.drawImage(G.cyan,ee-ue,ne-ue,ue*2,ue*2),t.fillStyle=n.highlight,t.fillRect(ee-.75,ne-.75,1.5,1.5)}t.restore()}function P(E,B,k){let re=Qe(we(dc,fc,E)),Z=s?we(.12,1.1,E):we(Sx,wx,E),W=B&&B.active&&!b?1:0;N+=(W-N)*.12,B&&B.active&&(w+=(B.x-w)*.2,R+=(B.y-R)*.2);let j=we(.42,1.48,E)*k,fe=we(1.4,1.95,E)*(1-re*.5);for(let M of p){let ee=g[M.path],ne=oe((Z-M.offset)/(1-M.offset),0,1),he=Qe(ne),ue=ai(ee.sx,ee.cx,M.tx,he),Re=ai(ee.sy,ee.cy,M.ty,he);if(!s&&fe>0&&(ue+=Math.sin(E*1.15+M.phase)*.65*fe,Re+=Math.cos(E*.93+M.phase)*.55*fe),ue+=(M.arcX-ue)*re,Re+=(M.arcY-Re)*re,N>.01&&!s){let be=ue-w,Be=Re-R,ot=Math.hypot(be,Be)||1;if(ot<92){let et=(1-ot/92)*8*N;ue+=be/ot*et,Re+=Be/ot*et}}if(b){let be=Qe(b.progress);ue+=(b.x-ue)*be,Re+=(b.y-Re)*be}M.x=ue,M.y=Re,M.drawAlpha=M.alpha*j*we(.4+M.offset,1.15+M.offset,E)}}function A(E,B){let k=we(.75,1.8,E)*(1-we(4,4.4,E))*B;if(k<.005)return;F.clear();for(let W of p)W.drawAlpha>.08&&F.insert(W,W.x,W.y);t.save(),t.globalCompositeOperation="lighter",t.lineWidth=.55;let re=0,Z=Math.max(1,Math.floor(p.length/760));for(let W=0;W<p.length&&re<Gu;W+=Z){let j=p[W];if(j.drawAlpha<.08)continue;let fe=F.nearby(j.x,j.y,mo);for(let M of fe){if(M===j||M.drawAlpha<.08||M.x<j.x||M.x===j.x&&M.y<j.y)continue;let ee=M.x-j.x,ne=M.y-j.y,he=Math.hypot(ee,ne);if(he>mo||he<2)continue;let ue=(1-he/mo)*k*Math.min(j.drawAlpha,M.drawAlpha);if(t.globalAlpha=ue*.19,t.strokeStyle=j.violet||M.violet?n.secondary:n.primary,t.beginPath(),t.moveTo(j.x,j.y),t.lineTo(M.x,M.y),t.stroke(),re+=1,re>=Gu)break}}t.restore()}function L(E,B){t.save(),t.globalCompositeOperation="lighter";for(let k of p){let re=k.drawAlpha*(1-we(3.98+k.lane*.055,4.4,E));if(re<.008)continue;let Z=k.size*(.75+we(.65,1.8,E)*.45);t.globalAlpha=re,t.fillStyle=k.violet?ze(n.secondary,n.highlight,.4):ze(n.primary,n.highlight,.3),t.fillRect(k.x-Z*.5,k.y-Z*.5,Z,Z),Z>1.35&&k.violet&&(t.globalAlpha=re*.1,t.drawImage(G.violet,k.x-3,k.y-3,6,6))}t.restore()}function q(E,B,k){if(E.length<2)return;t.beginPath();let re=E.length-1,Z=oe(B,0,1)*re,W=Math.max(0,Z-12),j=Math.floor(W),fe=Math.min(re,Math.ceil(Z));for(let M=j;M<=fe;M+=1){let ee=k?re-M:M,ne=E[ee];M===j?t.moveTo(ne.x,ne.y):t.lineTo(ne.x,ne.y)}t.stroke()}function U(E,B){if(s||E<1.72||E>3.42)return;let k=we(1.72,1.95,E)*(1-we(3.14,3.42,E))*B;t.save(),t.globalCompositeOperation="lighter",t.lineCap="round",t.lineJoin="round";for(let re=0;re<3;re+=1){let Z=(E-1.72)*.92-re*.32;Z<0||Z>1.15||(t.globalAlpha=k*.72,t.strokeStyle=re===1?n.secondarySoft:n.primarySoft,t.lineWidth=1.25,q(m,Z,!1),q(d,Z-.12,re%2===0))}t.restore()}function C(E,B){if(E<go||E>uc)return;let k=oe((E-go)/(uc-go),0,1),re=s?.42:yt(k),Z=Math.sin(k*Math.PI)*B,W=l*.425,j=h*.535,fe=8+re*Math.min(l,h)*.48;t.save(),t.globalCompositeOperation="lighter",t.globalAlpha=Z*.3,t.drawImage(G.heart,W-26,j-26,52,52);let M=t.createRadialGradient(W,j,Math.max(0,fe-9),W,j,fe+5);M.addColorStop(0,me(n.primary,0)),M.addColorStop(.62,me(n.primary,.12)),M.addColorStop(.84,me(n.secondary,.42)),M.addColorStop(1,me(n.secondary,0)),t.globalAlpha=Z,t.fillStyle=M,t.beginPath(),t.arc(W,j,fe+5,0,vr),t.fill(),t.restore()}function V(E){N<.015||s||b||(t.save(),t.globalCompositeOperation="lighter",t.globalAlpha=N*.13*E,t.drawImage(G.cyan,w-32,R-32,64,64),t.globalAlpha=N*.24*E,t.strokeStyle=n.primarySoft,t.lineWidth=.6,t.beginPath(),t.arc(w,R,22+N*5,0,vr),t.stroke(),t.restore())}function z(E,B=null){if(T)return;u=E,b&&(b.progress=oe((E-b.startedAt)/b.duration,0,1));let k=b?1-b.progress:1;D(E,k),H(E,k),O(E,k),P(E,B,k),A(E,k),L(E,k),U(E,k),C(E,k),V(k)}function X(E){return b||(b={startedAt:u,duration:s?.24:.52,progress:0,x:E&&Number.isFinite(E.x)?E.x:l/2,y:E&&Number.isFinite(E.y)?E.y:h/2}),b.duration}function te(E){return b?"Returning to silence":E<.48?"Awakening neural pathways":E<1.9?"Gathering the living signal":E<go?"A whale in the plexus":E<uc?"One luminous heartbeat":E<dc?"Signals along the spine":E<fc?"Opening the constellation":"The last stars fade"}function ce(){T=!0,p=[],g=[],x=[],m=[],d=[],b=null,F.clear()}return _(l,h,f),{resize:_,render:z,finish:X,getPhase:te,dispose:ce}}var Xu={id:"lite-plus",title:"Moonlit bloom",description:"Silver currents and luminous plankton gather into a moonlit whale, then rise as ribbons.",duration:4.2,hold:!1,holdUntil:4.2,interactive:!0},us=Math.PI*2,hs=.45,xo=1.85,mc=3.05,Tx=.72,Pi=(i,e,t)=>Math.max(e,Math.min(t,i)),Mr=(i,e,t)=>i+(e-i)*t,yo=i=>{let e=Pi(i,0,1);return e*e*(3-2*e)},qu=i=>{let e=Pi(i,0,1);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2};function Ax(i){let e=i>>>0;return()=>{e+=1831565813;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Yu(i,e,t){let n=i.ownerDocument||(typeof document<"u"?document:null),r=n&&n.createElement?n.createElement("canvas"):null;if(!r)throw new Error("Moonlit bloom requires an OffscreenCanvas-capable document");return r.width=e,r.height=t,r}function _o(i,e,t,n=48){let r=Yu(i,n,n),s=r.getContext("2d"),a=n/2,o=s.createRadialGradient(a,a,0,a,a,a);return o.addColorStop(0,e),o.addColorStop(.16,e),o.addColorStop(.45,t),o.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=o,s.fillRect(0,0,n,n),r}function Cx(i,e){let t=i/e*us,n=12+9.4*Math.cos(t),r=9.4+4.35*Math.sin(t)*(.72+.28*Math.cos(t));return i%11===0?{x:20.1+i%3*.75,y:4.2+i%5*.7,edge:1}:i%17===0?{x:10.6,y:12.7+i%4*.7,edge:1}:{x:n,y:r,edge:1}}function Sr(i,e={}){let t=i.getContext("2d",{alpha:!1});if(!t)throw new Error("Moonlit bloom requires a Canvas2D context");let n=at(Xu.id,e.palette),r=!!e.reducedMotion,s=Pi(e.particleScale??1,.25,2),a=Math.round(1800*s),o=Ax(e.seed??1297043278),c=Math.max(1,e.width||i.clientWidth||1),l=Math.max(1,e.height||i.clientHeight||1),h=Pi(e.dpr||1,1,2.5),f=[],u=[],p=null,g=0,x=null,m=!1,d={silver:_o(i,me(n.highlight,.95),me(n.primarySoft,.16)),cyan:_o(i,me(n.primary,.9),me(n.secondary,.13)),gold:_o(i,me(n.accent,.95),me(n.accent,.1)),moon:_o(i,me(n.highlight,.72),me(n.secondary,.055),128)};function b(){let O=Math.min(c*.64/24,l*.48/18);return{scale:O,ox:c*.5-12*O,oy:l*.51-9*O}}function T(O){let P=e.logo&&e.logo.points,A=P&&P.length?P[O%P.length]:Cx(O,a),L=b();return{x:L.ox+A.x*L.scale,y:L.oy+A.y*L.scale,edge:A.edge?1:0}}function w(){p=Yu(i,Math.max(1,Math.round(c)),Math.max(1,Math.round(l)));let O=p.getContext("2d"),P=O.createLinearGradient(0,0,0,l);P.addColorStop(0,ze(n.background,n.primary,.06)),P.addColorStop(.48,ze(n.background,n.secondary,.12)),P.addColorStop(1,n.backgroundDeep),O.fillStyle=P,O.fillRect(0,0,c,l);let A=c*.76,L=l*.18,q=Math.min(c,l)*.37;O.globalCompositeOperation="lighter",O.globalAlpha=.68,O.drawImage(d.moon,A-q,L-q,q*2,q*2),O.globalCompositeOperation="source-over",O.globalAlpha=.86,O.fillStyle=n.highlight,O.beginPath(),O.arc(A,L,Math.min(c,l)*.027,0,us),O.fill(),O.globalAlpha=.12,O.fillStyle=n.primarySoft;for(let U=0;U<22;U+=1){let C=l*(.69+o()*.25),V=c*(.015+o()*.12);O.fillRect(o()*(c-V),C,V,.5)}}function R(){f=Array.from({length:a},(O,P)=>{let A=T(P),L=P%2===0,q=o(),U=(A.edge?.75:.48)+o()*(A.edge?.8:.55),C=o();return{tx:A.x,ty:A.y,edge:A.edge,upper:L,lane:q,phase:o()*us,delay:o()*.34,size:U,ribbon:(o()-.5)*Math.min(54,c*.055),lift:.72+o()*.55,sprite:C>.975?d.gold:C>.55?d.silver:d.cyan,core:C>.975?n.accent:A.edge?n.highlight:n.primary,x:0,y:0}}),u=Array.from({length:Math.round(72*Math.min(1.4,s))},()=>({x:o(),y:o(),phase:o()*us,speed:.018+o()*.035,size:1.2+o()*3.4,alpha:.12+o()*.34,sprite:o()>.96?d.gold:d.cyan})),w()}function N(O,P,A=h){c=Math.max(1,O||1),l=Math.max(1,P||1),h=Pi(A||1,1,2.5),i.width=Math.round(c*h),i.height=Math.round(l*h),i.style&&(i.style.width=String(c)+"px",i.style.height=String(l)+"px"),t.setTransform(h,0,0,h,0,0),R()}function F(O,P,A){if(!r){t.save(),t.globalCompositeOperation="lighter",t.lineWidth=.65;for(let L=0;L<2;L+=1)for(let q=0;q<5;q+=1){let U=L===0?1:-1,C=L===0?-20:l+20,V=l*.51+(q-2)*6,z=(1-P*.72)*(1-A)*(.045+q*.008);t.strokeStyle=me(n.primarySoft,z),t.beginPath(),t.moveTo(c*(.08+q*.027),C),t.bezierCurveTo(c*(.15+q*.035),Mr(C,V,.35),c*(.54+Math.sin(O*.35+q)*.025),Mr(C,V,.7),c*.5+U*q*2,V),t.stroke()}t.restore()}}function G(O,P,A){if(r||P<.85||A>0)return;let L=(O-xo)%1.35/1.35,q=b(),U=q.ox+Mr(1,23,yo(L))*q.scale,C=Math.sin(L*Math.PI)*.105*P;t.save(),t.globalCompositeOperation="lighter",t.globalAlpha=C;let V=q.scale*5.8;t.drawImage(d.silver,U-V,q.oy+8*q.scale-V,V*2,V*2),t.globalAlpha=C*.45,t.strokeStyle=n.highlight,t.lineWidth=1,t.beginPath(),t.ellipse(c*.5,l*.51,q.scale*(10.5+L),q.scale*(5.2+L*.4),0,0,us),t.stroke(),t.restore()}function y(O,P=null){if(m)return;g=Number.isFinite(O)?Math.max(0,O):g,x&&(x.progress=Pi((g-x.startedAt)/x.duration,0,1));let A=qu((g-hs)/(xo-hs)),L=yo((g-mc)/(Xu.duration-mc)),q=x?yo(x.progress):0,U=Math.max(L,q);t.globalCompositeOperation="source-over",t.globalAlpha=1,t.drawImage(p,0,0,c,l),F(g,A,U),t.save(),t.globalCompositeOperation="lighter";for(let C of u){let V=r?0:g*C.speed,z=C.x*c+Math.sin(C.phase+g*.35)*(r?0:8),X=(C.y-V-U*.12+2)%1*l,te=r?.7:.55+.45*Math.sin(C.phase+g*1.1);t.globalAlpha=C.alpha*te*(1-U*.4),t.drawImage(C.sprite,z-C.size*2,X-C.size*2,C.size*4,C.size*4)}t.restore(),t.save(),t.globalCompositeOperation="lighter";for(let C=0;C<f.length;C+=1){let V=f[C],z=qu((g-hs-V.delay)/(xo-hs-V.delay)),X=c*(.08+V.lane*.32)+Math.sin(V.phase)*c*.035,te=V.upper?-25-V.lane*l*.12:l+25+V.lane*l*.12,ce=r?0:Math.sin(g*1.1+V.phase)*(1-z)*17,E=Mr(X,V.tx,z)+ce,B=Mr(te,V.ty,z)+(r?0:Math.cos(V.phase+g*.75)*(1-z)*10);if(P&&P.active&&!r&&!x&&U<.1){let ee=E-P.x,ne=B-P.y,he=Math.hypot(ee,ne)||1;if(he<92){let ue=(1-he/92)*12;E+=ee/he*ue,B+=ne/he*ue}}let k=r?0:Math.sin(V.phase+g*1.8)*7*U,re=c*.5+V.ribbon+k;E=Mr(E,re,U),B-=U*(l*.78+160)*V.lift;let Z=Pi(z*1.8,0,1)*(1-yo((U-.78)/.22)),W=r?.82:.72+.28*Math.sin(g*1.55+V.phase),j=Z*W*(V.edge?.82:.55),fe=V.size*(2.8+z*1.3+U*.7);t.globalAlpha=j*.72,t.drawImage(V.sprite,E-fe,B-fe,fe*2,fe*2),t.globalAlpha=j,t.fillStyle=V.core;let M=V.size*(V.edge?.62:.42);t.fillRect(E-M/2,B-M/2,M,M)}t.restore(),G(g,A,U),P&&P.active&&!r&&!x&&(t.save(),t.globalCompositeOperation="lighter",t.globalAlpha=.1,t.drawImage(d.silver,P.x-24,P.y-24,48,48),t.restore())}function _(O){return x||(x={startedAt:g,duration:r?.2:Tx,progress:0,x:O&&Number.isFinite(O.x)?O.x:c/2,y:O&&Number.isFinite(O.y)?O.y:l*.5}),x.duration}function D(O){return x?"Becoming moonlight":O<hs?"Two currents awaken":O<xo?"Weaving the whale":O<mc?"A breath of moonlight":"Ascending in ribbons"}function H(){m=!0,f=[],u=[],p=null,x=null}return N(c,l,h),{resize:N,render:y,finish:_,getPhase:D,dispose:H}}var gc={id:"event-horizon",title:"Singularity",description:"A black hole wakes: an accretion disk of GPU particles settles into the whale, then redshifts across the event horizon.",duration:4.8,hold:!1,holdUntil:4.8,interactive:!0},wr=15e3,vo=1100,$u=.35,Zu=1.3,xc=.9,Ju=2.6,ds=3.4,Ku=.7,Qu=.26,yc=7.2,Rx=48,Ix=.42,Px=`
  attribute vec3 aTarget;
  attribute vec4 aOrbit;   // radius, angle0, angular speed, thickness seed
  attribute vec4 aRandom;
  attribute float aEdge;

  uniform float uTime;
  uniform float uAssembly;
  uniform float uIgnite;
  uniform float uCross;
  uniform float uExit;
  uniform float uScale;
  uniform float uDpr;
  uniform float uSize;
  uniform float uSpin;
  uniform float uBreath;
  uniform vec2 uPointer;
  uniform float uPointerActive;

  varying float vHeat;
  varying float vLight;
  varying float vCore;
  varying float vStretch;
  varying float vAngle;

  const float TAU = 6.28318530718;
  const float TILT = ${Ix.toFixed(4)};

  void main() {
    // Staggered assembly: inner (hot) matter answers gravity first.
    float radial = clamp((aOrbit.x - 1.15) / 5.6, 0.0, 1.0);
    float local = smoothstep(radial * 0.3, 0.72 + radial * 0.28, uAssembly);

    // Keplerian-ish orbit: inner rings turn faster. uSpin freezes for reduced motion.
    float angle = aOrbit.y + uTime * aOrbit.z * uSpin;
    float radius = aOrbit.x * (1.0 - 0.16 * uCross);
    vec3 orbit = vec3(
      cos(angle) * radius,
      sin(angle) * radius * cos(TILT) + (aOrbit.w - 0.5) * 0.55 * (0.35 + radial),
      sin(angle) * radius * sin(TILT)
    );

    vec3 target = aTarget * uScale;
    target *= 1.0 + sin(uTime * 1.55 + aRandom.y * TAU) * 0.012 * uBreath * local;
    target.z += sin(uTime * 1.1 + aRandom.x * TAU) * 0.05 * local * uBreath;

    vec3 pos = mix(orbit, target, local);

    // Crossing the horizon: everything contracts toward the singularity.
    pos *= 1.0 - 0.5 * easeCross(uCross);

    // Redshift exit: surviving photons stretch radially outward as they die \u2014
    // anamorphic streaks away from the hole, never an implosion to a bar.
    float stretch = uExit * uExit;
    vec2 dir = pos.xy;
    float len = max(length(dir), 0.0001);
    pos.xy += (dir / len) * stretch * (0.55 + aRandom.z * 1.5);
    pos.z += stretch * (aRandom.w - 0.5) * 0.8;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vec4 clip = projectionMatrix * mv;

    // Pointer bends nearby orbits in screen space (subtle lensing by touch).
    if (uPointerActive > 0.5 && clip.w > 0.001) {
      vec2 ndc = clip.xy / clip.w;
      vec2 delta = ndc - uPointer;
      float force = (1.0 - smoothstep(0.0, 0.3, length(delta))) * 0.085 * (1.0 - uExit);
      clip.xy += normalize(delta + vec2(0.00001)) * force * clip.w;
    }
    gl_Position = clip;

    float heat = 1.0 - radial;
    float ignition = 0.22 + 0.78 * uIgnite;
    float bright = (0.3 + heat * 0.85 + local * 0.3 + aEdge * 0.35) * ignition;
    bright *= 1.0 - 0.45 * uCross;
    bright *= 1.0 - smoothstep(0.55, 1.0, uExit);

    gl_PointSize = uSize * uDpr * (0.55 + aRandom.y * 1.1 + heat * 0.5 + aEdge * 0.35)
      * (7.2 / max(0.2, -mv.z));
    gl_PointSize *= 1.0 + stretch * 1.6;
    gl_PointSize = min(gl_PointSize, 48.0 * uDpr);

    vHeat = heat;
    vLight = clamp(bright, 0.0, 1.8);
    vCore = aRandom.y;
    vStretch = stretch;
    vAngle = atan(dir.y, dir.x);
  }
`,Dx=`
  uniform float uExit;
  uniform vec3 uViolet;
  uniform vec3 uEmber;
  uniform vec3 uAmber;
  uniform vec3 uWhite;
  uniform vec3 uRedshift;
  varying float vHeat;
  varying float vLight;
  varying float vCore;
  varying float vStretch;
  varying float vAngle;

  void main() {
    vec2 p = gl_PointCoord - 0.5;
    // Rotate the sprite so the stretch axis points away from the hole.
    float c = cos(vAngle), s = sin(vAngle);
    p = mat2(c, -s, s, c) * p;
    p.x /= 1.0 + vStretch * 2.6;
    float d = length(p) * 2.0;
    if (d > 1.0) discard;
    float glow = pow(max(0.0, 1.0 - d), 2.1);
    float core = pow(max(0.0, 1.0 - d), 11.0);

    // Temperature ramp: deep violet rim -> ember -> amber -> white-hot inner edge.
    vec3 color = mix(uViolet, uEmber, smoothstep(0.15, 0.55, vHeat));
    color = mix(color, uAmber, smoothstep(0.55, 0.82, vHeat));
    color = mix(color, uWhite, smoothstep(0.82, 1.0, vHeat) * (0.55 + vCore * 0.45));
    color += uWhite * core * 0.35 * vHeat;

    // Gravitational redshift: colors slide to deep red, then to black.
    color = mix(color, uRedshift, smoothstep(0.0, 0.62, uExit));
    color *= 1.0 - smoothstep(0.62, 1.0, uExit);

    float alpha = clamp((glow * 0.7 + core * 0.55) * vLight, 0.0, 1.0);
    gl_FragColor = vec4(color, alpha);
  }
`,Lx=`
  attribute vec4 aRandom;
  uniform float uTime;
  uniform float uLens;
  uniform float uDpr;
  uniform float uExit;
  varying float vTwinkle;
  varying float vFade;

  void main() {
    vec3 pos = position;
    // Gravitational lensing: stars near the hole are pushed radially outward
    // (Einstein-ring style) with a faint tangential shimmer. Far stars untouched.
    vec2 rel = pos.xy;
    float r = max(length(rel), 0.0001);
    float bend = uLens * 1.35 / (r * r + 0.85);
    vec2 dir = rel / r;
    pos.xy += dir * bend;
    pos.xy += vec2(-dir.y, dir.x) * bend * 0.22 * sin(uTime * 0.8 + aRandom.x * 6.2831853);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (0.9 + aRandom.y * 1.7) * uDpr * (9.0 / max(0.5, -mv.z));
    vTwinkle = 0.55 + 0.45 * sin(uTime * (0.6 + aRandom.z * 1.4) + aRandom.w * 6.2831853);
    vFade = (0.35 + aRandom.y * 0.4) * (1.0 - uExit * 0.9);
  }
`,Nx=`
  varying float vTwinkle;
  varying float vFade;
  uniform vec3 uStarColor;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float d = length(p) * 2.0;
    if (d > 1.0) discard;
    float glow = pow(max(0.0, 1.0 - d), 2.4);
    gl_FragColor = vec4(uStarColor, glow * vTwinkle * vFade);
  }
`,Fx=`
  float easeCross(float t) {
    t = clamp(t, 0.0, 1.0);
    return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
  }
`;function Ux(i,e){let t=new Float32Array(wr*3),n=new Float32Array(wr*4),r=new Float32Array(wr*4),s=new Float32Array(wr),a=i&&Array.isArray(i.points)&&i.points.length?i.points:null,o=a&&Number(i.width)||24,c=a&&Number(i.height)||18;for(let h=0;h<wr;h+=1){let f=a?a[h%a.length]:{x:12+Math.cos(h/48*Math.PI*2)*9,y:9+Math.sin(h/48*Math.PI*2)*5,edge:0},u=a?.05:.3;t[h*3]=(f.x/o-.5)*24+(e()-.5)*u,t[h*3+1]=-(f.y/c-.5)*18+(e()-.5)*u,t[h*3+2]=(e()-.5)*(f.edge?.5:1.4),s[h]=f.edge?1:0;let p=1.15+Math.pow(e(),1.55)*5.6;n[h*4]=p,n[h*4+1]=e()*Math.PI*2,n[h*4+2]=(.55+e()*.35)*Math.pow(2.2/p,1.5)*1.35,n[h*4+3]=e();for(let g=0;g<4;g+=1)r[h*4+g]=e()}let l=new Ct;return l.setAttribute("position",new it(t.slice(),3)),l.setAttribute("aTarget",new it(t,3)),l.setAttribute("aOrbit",new it(n,4)),l.setAttribute("aRandom",new it(r,4)),l.setAttribute("aEdge",new it(s,1)),l.boundingSphere=new zt(new Q,40),l}function Ox(i){let e=new Float32Array(vo*3),t=new Float32Array(vo*4);for(let r=0;r<vo;r+=1){e[r*3]=(i()-.5)*46,e[r*3+1]=(i()-.5)*28,e[r*3+2]=-5-i()*16;for(let s=0;s<4;s+=1)t[r*4+s]=i()}let n=new Ct;return n.setAttribute("position",new it(e,3)),n.setAttribute("aRandom",new it(t,4)),n.boundingSphere=new zt(new Q,60),n}function Er(i,e={}){let t=at(gc.id,e.palette),n=i.getContext("webgl2",{alpha:!0,antialias:!1,powerPreference:"high-performance"})||i.getContext("webgl",{alpha:!0,antialias:!1});if(!n)throw new Error("WebGL is not available");let r=new si({canvas:i,context:n,alpha:!0,antialias:!1});r.setClearAlpha(0),i.style&&(i.style.display="block",i.style.width="100%",i.style.height="100%",i.style.background=`radial-gradient(ellipse at 50% 46%, ${ze(t.background,t.secondary,.035)} 0%, ${t.backgroundDeep} 52%, ${t.background} 100%)`);let s=!!e.reducedMotion,a=Tt(e.seed??5368231),o=new Ln,c=new Mt(Rx,1,.08,120);c.position.set(0,0,yc);let l=Ux(e.logo,a),h={uViolet:{value:new Xe().fromArray(t.rgb.secondary)},uEmber:{value:new Xe().fromArray(t.rgb.primary)},uAmber:{value:new Xe().fromArray(Vn(t.primarySoft))},uWhite:{value:new Xe().fromArray(Vn(t.highlight))},uRedshift:{value:new Xe().fromArray(Vn(ze(t.secondary,t.backgroundDeep,.78)))},uTime:{value:0},uAssembly:{value:0},uIgnite:{value:0},uCross:{value:0},uExit:{value:0},uScale:{value:.2},uDpr:{value:1},uSize:{value:2.05},uSpin:{value:s?0:1},uBreath:{value:s?0:1},uPointer:{value:new Ke},uPointerActive:{value:0}},f=new Rt({uniforms:h,vertexShader:Fx+Px,fragmentShader:Dx,transparent:!0,depthWrite:!1,depthTest:!1,blending:Kt}),u=new un(l,f);o.add(u);let p={uStarColor:{value:new Xe().fromArray(t.rgb.accent)},uTime:{value:0},uLens:{value:0},uDpr:{value:1},uExit:{value:0}},g=Ox(a),x=new Rt({uniforms:p,vertexShader:Lx,fragmentShader:Nx,transparent:!0,depthWrite:!1,depthTest:!1,blending:Kt}),m=new un(g,x);o.add(m);let d=new bi(.982,1,128),b=new Dn({color:t.primarySoft,transparent:!0,opacity:0,side:Ht,depthWrite:!1,blending:Kt}),T=new Lt(d,b);T.position.z=-.35,o.add(T);let w=1,R=1,N=1,F=0,G=null,y=!1,_=oe(Number(e.particleScale)||1,.4,2);l.setDrawRange(0,Math.round(wr*Math.min(1,_))),g.setDrawRange(0,Math.round(vo*Math.min(1,_)));function D(L,q,U=N){w=Math.max(1,L||1),R=Math.max(1,q||1),N=oe(U||1,1,2.5),r.setPixelRatio(N),r.setSize(w,R,!1),c.aspect=w/R,c.updateProjectionMatrix(),h.uDpr.value=N,p.uDpr.value=N;let C=2*Math.tan(c.fov*Math.PI/360)*yc,V=C*c.aspect;h.uScale.value=Math.min(V*.56/24,C*.58/18)}function H(L=0,q=null){if(y)return;F=Math.max(0,L);let U=F,C=s?1:yt(oe((U-$u)/(Zu-$u),0,1)),V=s?we(0,.3,U):Qe(oe((U-xc)/(Ju-xc),0,1)),z=s?0:Qe(oe((U-ds)/(gc.duration-ds),0,1)),X=G==null?0:oe((U-G)/(s?Qu:Ku),0,1),te=Qe(X);h.uTime.value=U,h.uIgnite.value=C,h.uAssembly.value=V,h.uCross.value=z,h.uExit.value=te,p.uTime.value=s?0:U,p.uLens.value=(.35+C*.65)*(1-te*.8),p.uExit.value=te;let ce=h.uScale.value*18*.34,E=Math.sin(oe((U-ds)/(gc.duration-ds),0,1)*Math.PI);T.scale.setScalar(Math.max(.001,ce*(1-z*.55)*(1-te))),T.material.opacity=s?.12*(1-te):oe(C*.1+E*.34,0,.5)*(1-te),s||(c.position.x=Math.sin(U*.3)*.07*(1-z),c.position.y=Math.sin(U*.23)*.05*(1-z),c.position.z=yc-z*.5-te*.35,c.updateProjectionMatrix(),m.rotation.z=U*.0035),q&&q.active&&!s&&G==null&&w>0&&R>0?(h.uPointer.value.set(q.x/w*2-1,-(q.y/R*2-1)),h.uPointerActive.value=1):h.uPointerActive.value=0,r.render(o,c)}function O(){return G==null&&(G=F),s?Qu:Ku}function P(L){return G!=null?"Last light":L<Zu?"A darkness gathers":L<xc+.35?"The disk ignites":L<Ju?"Matter remembers a shape":L<ds?"The whale holds its orbit":"Crossing the horizon"}function A(){if(!y){y=!0;try{o.remove(u),o.remove(m),o.remove(T),l.dispose(),f.dispose(),g.dispose(),x.dispose(),d.dispose(),b.dispose(),r.dispose(),r.forceContextLoss?.()}catch(L){}}}return D(e.width||i.clientWidth||640,e.height||i.clientHeight||360,e.dpr||1),{resize:D,render:H,finish:O,getPhase:P,dispose:A}}var ju={id:"ink-wash",title:"Ink tide",description:"Sumi-e opening: one brush stroke bleeds into a particle whale, breathes on warm paper, then lifts away as smoke.",duration:4.4,hold:!1,holdUntil:4.4,interactive:!0},ps=Math.PI*2,fs=.9,_c=.9,Bx=2.2,bo=2.6,Mo=3.4,kx=.6,zx=.26,ed=90;function Hx(i,e){let t=Math.min(i*.56/24,e*.58/18);return{scale:t,x:i*.5-12*t,y:e*.5-9*t}}function Vx(i,e){let t=i&&i.points;if(!t||!t.length){let n=e/48*ps;return{x:12+Math.cos(n)*9,y:9+Math.sin(n)*5,edge:0}}return t[e%t.length]}function vc(i,e,t){let n=Math.sin(i*Math.PI)*t*.07;return{x:e*(.12+i*.76),y:t*(.74-i*.46)-n}}function Gx(i,e){let t=i.ownerDocument||(typeof document<"u"?document:null),n=t&&t.createElement?t.createElement("canvas"):null;return n?(n.width=e,n.height=e,n):{width:e,height:e,isSpriteStandIn:!0}}function bc(i,e,t,n){let r=Gx(i,n),s=r.getContext?r.getContext("2d"):null;if(!s)return r;let a=n/2,o=(l,h,f,u,p)=>{let g=s.createRadialGradient(l,h,0,l,h,f);g.addColorStop(0,u),g.addColorStop(.45,p),g.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=g,s.fillRect(l-f,h-f,f*2,f*2)};o(a,a,a*.62,me(t,.9),me(t,.35));let c=5+Math.floor(e()*3);for(let l=0;l<c;l+=1){let h=e()*ps,f=a*(.3+e()*.42),u=a+Math.cos(h)*f,p=a+Math.sin(h)*f,g=a*(.16+e()*.22);o(u,p,g,me(t,.8),me(t,.28));let x=h+(e()-.5)*1.6,m=g*(.8+e()*.9);o(u+Math.cos(x)*m,p+Math.sin(x)*m,g*.55,me(t,.6),me(t,.2))}return r}function Tr(i,e={}){let t=i.getContext("2d",{alpha:!1});if(!t)throw new Error("Ink tide requires a Canvas2D context");let n=at(ju.id,e.palette),r=Tt(e.seed??1788935),s=!!e.reducedMotion,a=oe(e.particleScale??1,.25,2),o=Math.min(3500,Math.round(2600*a)),c=Math.max(1,e.width||i.clientWidth||1),l=Math.max(1,e.height||i.clientHeight||1),h=oe(e.dpr||1,1,2.5),f=0,u=null,p=!1,g=[],x={warm:rt(ze(n.secondary,n.background,.4),48),pale:rt(ze(n.secondary,n.background,.22),48),blotA:bc(i,r,n.primary,64),blotB:bc(i,r,ze(n.primary,n.secondary,.2),48),blotC:bc(i,r,ze(n.primary,n.background,.06),80)},m=[x.blotA,x.blotB,x.blotC];function d(){let y=Hx(c,l);g=Array.from({length:o},(_,D)=>{let H=Vx(e.logo,D),O=y.x+H.x*y.scale+(r()-.5)*1.2,P=y.y+H.y*y.scale+(r()-.5)*1.2,A=r(),L=vc(A,c,l),q=6+r()*14,U=r()*ps,C=L.x+Math.cos(U)*q*.4,V=L.y+Math.sin(U)*q*.4,z=H.edge?1:0;return{x:C,y:V,tx:O,ty:P,vx:Math.cos(U)*(8+r()*22),vy:Math.sin(U)*(8+r()*22),spawnAt:s?0:A*fs,phase:r()*ps,edge:z,size:(z?.9:.6)+r()*(z?.9:.8),glow:r()>.6?x.pale:x.warm,dashAngle:Math.atan2(P-y.y-9*y.scale,O-y.x-12*y.scale)+(r()-.5)*.9,dashLen:2.2+r()*3.4,blots:Array.from({length:2+(r()>.5?1:0)},()=>({sprite:m[Math.floor(r()*m.length)],ox:(r()-.5)*18,oy:(r()-.5)*18,base:7+r()*15,delay:r()*.35,life:.7+r()*.8})),lift:.8+r()*.5,swaySeed:r()*ps}})}function b(y,_,D=h){c=Math.max(1,y||1),l=Math.max(1,_||1),h=oe(D||1,1,2.5),i.width=Math.round(c*h),i.height=Math.round(l*h),i.style&&(i.style.width=`${c}px`,i.style.height=`${l}px`),t.setTransform(h,0,0,h,0,0),d()}function T(y){let _=s?0:we(bo,3,y)*(1-we(Mo,4.1,y)),D=t.createRadialGradient(c*.5,l*.44,0,c*.5,l*.44,Math.max(c,l)*.74),H=ze(n.background,"#000000",.92);D.addColorStop(0,ze(H,n.secondary,_*.055)),D.addColorStop(.55,ze(H,n.primary,.25)),D.addColorStop(1,ze(H,n.primary,.5)),t.fillStyle=D,t.fillRect(0,0,c,l)}function w(y){if(s||y>fs+.25)return;let _=Qe(oe(y/fs,0,1)),D=vc(_,c,l),H=1-we(fs,fs+.25,y);t.save(),t.globalCompositeOperation="lighter";for(let O=0;O<7;O+=1){let P=vc(Math.max(0,_-O*.035),c,l),A=(26-O*2.6)*(.7+.3*H);t.globalAlpha=(.16-O*.018)*H,t.drawImage(x.warm,P.x-A,P.y-A,A*2,A*2)}t.globalAlpha=.5*H,t.drawImage(x.pale,D.x-10,D.y-10,20,20),t.restore()}function R(y,_=null){if(p)return;let D=oe(y-f||1/60,1/240,1/20);f=y,u&&(u.progress=oe((y-u.startedAt)/u.duration,0,1));let H=Qe(oe((y-_c)/(Bx-_c),0,1)),O=s?0:we(Mo,ju.duration,y),P=s?1:1+.08*Math.sin((y-bo)*3.4)*we(bo,2.9,y)*(1-we(Mo,3.9,y)),A=u?1-Qe(u.progress):1;T(y),w(y),t.save();for(let L of g){let q=y-L.spawnAt;if(!(q<0))for(let U of L.blots){let C=q-U.delay;if(C<0||C>U.life)continue;let V=yt(C/U.life),z=(1-V)*.5*(1-H*.85)*A;if(z<=.01)continue;let X=U.base*(.35+V*1.5);t.globalAlpha=oe(z,0,1),t.drawImage(U.sprite,L.x+U.ox-X,L.y+U.oy-X,X*2,X*2)}}t.restore(),t.save();for(let L of g){let q=y-L.spawnAt;if(q<0)continue;if(_&&_.active&&!s&&!u){let E=L.x-_.x,B=L.y-_.y,k=Math.hypot(E,B)||1;if(k<ed){let re=(1-k/ed)*.5;L.x+=E/k*re,L.y+=B/k*re}}if(u){let E=u.progress;L.x+=Math.sin(y*2.1+L.swaySeed)*22*D*(.4+E),L.y-=(34+L.lift*60)*D*(.5+E)}else s?(L.x+=(L.tx-L.x)*.3,L.y+=(L.ty-L.y)*.3):Ut(L,D,40+H*46,10.5);let U=s||u?0:Math.sin(y*1.1+L.phase)*(1.1+O*5),C=s||u?0:O*10*L.lift,V=L.x+U,z=L.y-C,X=we(0,.35,q),te=(.16+H*.62)*X*P*A;if(te<=.008)continue;if(L.edge&&H>.35){t.save(),t.translate(V,z),t.rotate(L.dashAngle),t.globalAlpha=oe(te*.85,0,1),t.fillStyle=ze(n.background,n.secondary,.18);let E=L.dashLen*(.7+H*.5);t.fillRect(-E/2,-.55,E*.55,1.1),t.fillRect(E*.18,-.45,E*.3,.9),t.restore()}else{t.globalCompositeOperation="lighter";let E=(1.6+L.size*(.9+H*.7))*(L.edge?1.1:.9);t.globalAlpha=oe(te*.4,0,1),t.drawImage(L.glow,V-E,z-E,E*2,E*2),t.globalCompositeOperation="source-over"}t.globalAlpha=oe(te*(L.edge?.7:.95),0,1),t.fillStyle=L.edge?ze(n.primary,n.secondary,.12):n.primary;let ce=L.size*(L.edge?.8:1.05)*(.6+H*.5);t.fillRect(V-ce/2,z-ce/2,ce,ce)}t.restore()}function N(y){return u||(u={startedAt:f,duration:s?zx:kx,progress:0,x:y&&Number.isFinite(y.x)?y.x:c/2,y:y&&Number.isFinite(y.y)?y.y:l/2}),u.duration}function F(y){return u?"Ink returns to mist":y<_c?"The brush touches water":y<bo?"Ink finds its body":y<Mo?"The painting breathes":"Ink returns to mist"}function G(){p=!0,g=[],u=null}return b(c,l,h),{resize:b,render:R,finish:N,getPhase:F,dispose:G}}var So={id:"aurora-loom",title:"Aurora loom",description:"Aurora warp curtains sway while weft shuttles weave knots of light into a whale; a solar gust flares the weave and unravels it into the sky.",duration:4.6,hold:!1,holdUntil:4.6,interactive:!0},gs=Math.PI*2,vn=.6,kn=1.5,wo=2.4,ms=3,Mc=.7,Eo=3.7,Wx=.6,Xx=.26,td=80,nd=600,To=6;function id(i,e){let t=Math.min(i*.56/24,e*.58/18);return{scale:t,x:i*.5-12*t,y:e*.5-9*t}}function qx(i,e){let t=i&&i.points;if(!t||!t.length){let n=e/48*gs;return{x:12+Math.cos(n)*9,y:9+Math.sin(n)*5,edge:0}}return t[e%t.length]}function Sc(i,e,t){let n=i.ownerDocument||(typeof document<"u"?document:null),r=n&&n.createElement?n.createElement("canvas"):null;return!r||!r.getContext?null:(r.width=Math.max(1,Math.round(e)),r.height=Math.max(1,Math.round(t)),r)}function Yx(i,e,t,n,r){let s=Sc(i,e,t);if(!s)return null;let a=s.getContext("2d");if(!a)return null;let o=a.createLinearGradient(0,0,0,t);n===0?(o.addColorStop(0,me(r.primary,0)),o.addColorStop(.22,me(r.primary,.55)),o.addColorStop(.55,me(r.secondary,.34)),o.addColorStop(.82,me(r.accent,.2)),o.addColorStop(1,me(r.accent,0))):n===1?(o.addColorStop(0,me(r.secondary,0)),o.addColorStop(.26,me(r.secondary,.5)),o.addColorStop(.6,me(r.primary,.3)),o.addColorStop(.86,me(r.accent,.22)),o.addColorStop(1,me(r.accent,0))):(o.addColorStop(0,me(r.accent,0)),o.addColorStop(.3,me(r.accent,.42)),o.addColorStop(.62,me(r.secondary,.3)),o.addColorStop(.88,me(r.primary,.18)),o.addColorStop(1,me(r.primary,0))),a.fillStyle=o,a.fillRect(0,0,e,t),a.globalCompositeOperation="destination-out";let c=a.createLinearGradient(0,0,e,0);return c.addColorStop(0,"rgba(0,0,0,1)"),c.addColorStop(.28,"rgba(0,0,0,0)"),c.addColorStop(.72,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(0,0,0,1)"),a.fillStyle=c,a.fillRect(0,0,e,t),s}function $x(i,e,t,n){let r=Sc(i,e,t);if(!r)return null;let s=r.getContext("2d");if(!s)return null;let a=s.createLinearGradient(0,0,e,0);a.addColorStop(0,me(n.secondary,0)),a.addColorStop(.55,me(n.secondary,.28)),a.addColorStop(.9,me(n.highlight,.75)),a.addColorStop(1,me(n.highlight,0)),s.fillStyle=a;let o=t/2;return s.fillRect(0,o-t*.16,e,t*.32),r}function Ar(i,e={}){let t=i.getContext("2d",{alpha:!1});if(!t)throw new Error("Aurora loom requires a Canvas2D context");let n=at(So.id,e.palette),r=Tt(e.seed??41082),s=!!e.reducedMotion,a=oe(e.particleScale??1,.4,2),o=Math.min(3500,Math.round(2400*a)),c=Math.max(1,e.width||i.clientWidth||1),l=Math.max(1,e.height||i.clientHeight||1),h=oe(e.dpr||1,1,2.5),f=0,u=null,p=!1,g=[],x=[],m=[],d=[],b=null,T=null,w=null,R={green:rt(n.primary,48),teal:rt(n.secondary,48),violet:rt(n.accent,48),ice:rt(n.highlight,48)};function N(){if(T=null,b=Sc(i,c,l),b){let z=b.getContext("2d");if(z){let X=z.createLinearGradient(0,0,0,l);X.addColorStop(0,n.background),X.addColorStop(.6,ze(n.background,"#000000",.2)),X.addColorStop(1,n.backgroundDeep),z.fillStyle=X,z.fillRect(0,0,c,l)}else b=null}b||(T=t.createLinearGradient(0,0,0,l),T.addColorStop(0,n.background),T.addColorStop(.6,ze(n.background,"#000000",.2)),T.addColorStop(1,n.backgroundDeep));let C=Math.max(40,Math.round(c*.16)),V=Math.max(64,Math.round(l*1.06));m=Array.from({length:To},(z,X)=>({sprite:Yx(i,C,V,X%3,n),u:.08+X/(To-1)*.84+(r()-.5)*.04,w:C*(.75+r()*.6),phase:r()*gs,rate:.35+r()*.3,amp:.012+r()*.014,alpha:.16+r()*.1})),w=$x(i,Math.max(60,Math.round(c*.2)),10,n)}function F(){let C=id(c,l),V=6,z=ce=>C.y+(ce+.5)/V*18*C.scale;g=Array.from({length:o},(ce,E)=>{let B=qx(e.logo,E),k=C.x+B.x*C.scale+(r()-.5)*1.2,re=C.y+B.y*C.scale+(r()-.5)*1.2,Z=.08+Math.floor(r()*To)/(To-1)*.84,W=c*Z+(r()-.5)*c*.05,j=l*(.08+r()*.84),fe=Math.floor(r()*V),M=fe%2===0?1:-1,ee=B.edge?1:0,ne=r();return{x:s?k:W,y:s?re:j,tx:k,ty:re,wx:k,wy:re,vx:0,vy:0,warpX:W,warpY:j,lane:fe,laneY:z(fe)+(r()-.5)*C.scale*1.4,dir:M,shuttleDelay:r()*.45,lockDelay:r()*.35,phase:r()*gs,edge:ee,size:(ee?.85:.55)+r()*(ee?1:.7),sprite:ne>.78?R.violet:ne>.42?R.teal:R.green,core:ee?n.highlight:ne>.78?ze(n.accent,n.highlight,.35):ne>.42?ze(n.secondary,n.highlight,.45):ze(n.primary,n.highlight,.45),lift:.75+r()*.6,unravelDelay:r()*.4,driftSeed:r()*gs}});let X=g.slice().sort((ce,E)=>ce.lane-E.lane||ce.tx-E.tx);d=[];let te=Math.max(1,Math.floor(X.length/nd));for(let ce=0;ce+1<X.length&&d.length<nd;ce+=te){let E=X[ce],B=X[ce+1];E.lane===B.lane&&d.push([E,B])}x=Array.from({length:Math.round(90*Math.min(a,1.4))},()=>({u:r(),v:r()*.9,size:.4+r()*1.1,phase:r()*gs,rate:.6+r()*1.6,alpha:.12+r()*.3})),N()}function G(C,V,z=h){c=Math.max(1,C||1),l=Math.max(1,V||1),h=oe(z||1,1,2.5),i.width=Math.round(c*h),i.height=Math.round(l*h),i.style&&(i.style.width=`${c}px`,i.style.height=`${l}px`),t.setTransform(h,0,0,h,0,0),F()}function y(C,V){if(s||C<ms)return 0;let z=(C-ms)/Mc*(c*1.2)-c*.1,X=we(z-c*.18,z,V),te=1-we(ms+Mc,ms+Mc+.5,C);return X*(.35+.65*te)}function _(C){b?t.drawImage(b,0,0,c,l):(t.fillStyle=T||n.backgroundDeep,t.fillRect(0,0,c,l));let V=u?Math.max(0,1-u.progress*1.1):1;t.save(),t.fillStyle=n.highlight;for(let z of x){let X=s?.8:.55+.45*Math.sin(C*z.rate+z.phase);t.globalAlpha=oe(z.alpha*X*V,0,1),t.fillRect(z.u*c,z.v*l,z.size,z.size)}t.restore()}function D(C){let V=s?1:we(0,.6,C),z=1-we(kn,wo,C)*.55,X=s?1:1-we(Eo,So.duration,C)*.5,te=u?Math.max(0,1-u.progress*1.35):1,ce=V*z*X*te;if(!(ce<=.01)){t.save(),t.globalCompositeOperation="lighter";for(let E of m){if(!E.sprite)continue;let B=s?0:Math.sin(C*E.rate+E.phase)*c*E.amp,k=s?1:1+.08*Math.sin(C*.5+E.phase*2),re=y(C,E.u*c),Z=E.w*k,W=l*1.06;t.globalAlpha=oe(E.alpha*ce*(1+re*.8),0,1),t.save(),t.translate(E.u*c+B,-l*.03),t.scale(Z/E.sprite.width,W/E.sprite.height),t.drawImage(E.sprite,-E.sprite.width/2,0),t.restore()}t.restore()}}function H(C){if(s||!w)return;let V=we(vn,vn+.2,C)*(1-we(kn+.2,wo,C));if(V<=.01)return;let z=id(c,l);t.save(),t.globalCompositeOperation="lighter";for(let X=0;X<3;X+=1){let te=((C-vn)*(.55+X*.17)+X*.37)%1,ce=X%2===0?1:-1,E=ce===1?te*c*1.2-c*.1:c*1.1-te*c*1.2,B=z.y+(X*2+1)/6*18*z.scale,k=w.width;t.globalAlpha=oe(V*.5,0,1),t.save(),t.translate(E,B),t.scale(ce,1),t.drawImage(w,-k,-5,k,10),t.restore(),t.globalAlpha=oe(V*.4,0,1),t.drawImage(R.ice,E-9,B-9,18,18)}t.restore()}function O(C,V){let z=oe((V-vn-C.shuttleDelay)/(kn-vn),0,1),X=Qe(z),te=C.dir===1?-c*.06:c*1.06,ce=C.dir===1?c*1.06:-c*.06;return te+(ce-te)*X}function P(C,V){if(!d.length)return;let z=we(vn+.15,kn,C),X=u?1-we(0,.5,u.progress):1-we(Eo,So.duration,C)*.8,te=z*X;if(!(te<=.015)){t.save(),t.globalCompositeOperation="lighter",t.lineWidth=.55,t.strokeStyle=me(n.primarySoft,.85),t.globalAlpha=oe(te*(.05+V*.11),0,1),t.beginPath();for(let[ce,E]of d){let B=E.x-ce.x,k=E.y-ce.y;B*B+k*k>3600||(t.moveTo(ce.x,ce.y),t.lineTo(E.x,E.y))}t.stroke(),t.restore()}}function A(C,V=null){if(p)return;let z=oe(C-f||1/60,1/240,1/20);f=C,u&&(u.progress=oe((C-u.startedAt)/u.duration,0,1));let X=Qe(oe((C-kn)/(wo-kn),0,1)),te=s?0:we(Eo,So.duration,C),ce=u?Math.max(0,1-u.progress*1.3):1;_(C),D(C),H(C),P(C,X),t.save(),t.globalCompositeOperation="lighter";for(let E of g){let B=s?1:Qe(oe((C-kn-E.lockDelay)/(wo-kn),0,1));if(V&&V.active&&!s&&!u){let ue=E.x-V.x,Re=E.y-V.y,be=Math.hypot(ue,Re)||1;if(be<td){let Be=(1-be/td)*.55;E.x+=ue/be*Be,E.y+=Re/be*Be}}if(u||te>0){let ue=u?yt(u.progress):te,Re=we(E.unravelDelay,E.unravelDelay+.55,u?u.progress:te),be=(60+E.lift*150)*(.35+ue);E.vy+=(-be-E.vy)*oe(z*3.2,0,1),E.vx+=(Math.sin(C*2.2+E.driftSeed)*26-E.vx)*oe(z*2.4,0,1),E.x+=E.vx*z*(.4+Re),E.y+=E.vy*z*(.4+Re)}else if(s)E.x+=(E.tx-E.x)*.3,E.y+=(E.ty-E.y)*.3;else if(C<vn)E.tx=E.warpX+Math.sin(C*.7+E.phase)*6,E.ty=E.warpY+Math.cos(C*.5+E.phase)*4,Ut(E,z,26,8);else if(B<=0)E.tx=O(E,C),E.ty=E.laneY+Math.sin(C*2.4+E.phase)*3,Ut(E,z,60,12);else{let ue=O(E,C);E.tx=ue+(E.wx-ue)*B,E.ty=E.laneY+(E.wy-E.laneY)*B,Ut(E,z,46+B*40,10.5)}let k=y(C,E.x),re=s||u?0:Math.sin(C*1.15+E.phase)*(1.2+te*6),Z=E.x+re,W=E.y,j=s?1:we(.05,.5,C),fe=s?.85:.62+.38*Math.sin(C*1.7+E.phase),M=s?0:(1-B)*we(vn,vn+.3,C)*.35,ee=(.14+X*.58+M)*j*fe*ce*(1+k*1.1)*(E.edge?1.25:.8);if(ee<=.006)continue;let ne=(1.7+E.size*(1+X*.7))*(E.edge?1.15:.88)*(1+k*.35);t.globalAlpha=oe(ee*.5,0,1),t.drawImage(E.sprite,Z-ne,W-ne,ne*2,ne*2),t.globalAlpha=oe(ee,0,1),t.fillStyle=E.core;let he=E.size*(E.edge?.7:.45);t.fillRect(Z-he/2,W-he/2,he,he)}t.restore(),V&&V.active&&!u&&!s&&(t.save(),t.globalCompositeOperation="lighter",t.globalAlpha=.12,t.drawImage(R.teal,V.x-26,V.y-26,52,52),t.restore())}function L(C){return u||(u={startedAt:f,duration:s?Xx:Wx,progress:0,x:C&&Number.isFinite(C.x)?C.x:c/2,y:C&&Number.isFinite(C.y)?C.y:l/2}),u.duration}function q(C){return u||C>=Eo?"Threads return to sky":C<vn?"Warp threads rise":C<kn?"The shuttle crosses":C<ms?"Knots become a whale":"Solar wind arrives"}function U(){p=!0,g=[],x=[],m=[],d=[],b=null,T=null,w=null,u=null}return G(c,l,h),{resize:G,render:A,finish:L,getPhase:q,dispose:U}}var Ao={id:"ember-forge",title:"Ember forge",description:"Sparks rise from a furnace line; an unseen hammer strike forges them bottom-up into a white-hot whale that cools to ember and returns as ash.",duration:4.2,hold:!1,holdUntil:4.2,interactive:!0},Cr=Math.PI*2,Rr=1.1,Io=.62,Co=Rr+Io,wc=1.6,Ro=2.8,Di=3.4,Zx=.6,xs={whiteHot:"#FFF7E6",gold:"#FFC24D",orange:"#FF7A1A",ember:"#C22E0A",ash:"#6B5F55"};function Jx(i,e){let t=Math.min(i*.56/24,e*.58/18);return{scale:t,x:i*.5-12*t,y:e*.5-9*t}}function Kx(i,e){let t=i&&i.points;if(!t||!t.length){let n=e/48*Cr;return{x:12+Math.cos(n)*9,y:9+Math.sin(n)*5,edge:0}}return t[e%t.length]}function Ec(i,e,t,n){let r=i.ownerDocument||(typeof document<"u"?document:null),s=r&&r.createElement?r.createElement("canvas"):null;if(!s||!s.getContext)return null;s.width=Math.max(1,Math.round(e)),s.height=Math.max(1,Math.round(t));let a=s.getContext("2d");return a?(n(a,s.width,s.height),s):null}function Ir(i,e={}){let t=at(Ao.id,e.palette),n=e.palette!=null,r=n?t.accent:xs.whiteHot,s=n?t.primary:xs.gold,a=n?t.secondary:xs.orange,o=n?ze(t.secondary,t.backgroundDeep,.25):xs.ember,c=n?ze(t.secondary,t.background,.78):xs.ash,l=n?t.backgroundDeep:"#040201",h=n?t.background:"#070302",f=n?ze(t.background,t.secondary,.035):"#0A0503",u=i.getContext("2d",{alpha:!1});if(!u)throw new Error("Ember forge requires a Canvas2D context");let p=Tt(e.seed??932839),g=!!e.reducedMotion,x=oe(e.particleScale??1,.4,2),m=Math.min(3500,Math.round(2800*x)),d=Math.max(1,e.width||i.clientWidth||1),b=Math.max(1,e.height||i.clientHeight||1),T=oe(e.dpr||1,1,2.5),w=0,R=null,N=!1,F=[],G=[],y=null,_=null,D=null,H=null,O=null,P=0,A={white:rt(r,48),gold:rt(s,48),orange:rt(a,48),ember:rt(o,48),ash:rt(c,48)},L=[r,s,a,o,c];function q(){H=null,y=Ec(i,d,b,(W,j,fe)=>{let M=W.createLinearGradient(0,0,0,fe);M.addColorStop(0,l),M.addColorStop(.62,h),M.addColorStop(1,f),W.fillStyle=M,W.fillRect(0,0,j,fe)}),y||(H=u.createLinearGradient(0,0,0,b),H.addColorStop(0,l),H.addColorStop(.62,h),H.addColorStop(1,f));let Z=Math.max(24,Math.round(b*.16));O=null,_=Ec(i,d,Z,(W,j,fe)=>{W.globalCompositeOperation="lighter";let M=W.createLinearGradient(0,0,0,fe);M.addColorStop(0,me(o,0)),M.addColorStop(.72,me(o,.34)),M.addColorStop(.94,me(a,.72)),M.addColorStop(1,me(s,.9)),W.fillStyle=M,W.fillRect(0,0,j,fe);let ee=W.createLinearGradient(0,0,j,0);ee.addColorStop(0,me(a,0)),ee.addColorStop(.28,me(s,.5)),ee.addColorStop(.5,me(r,.85)),ee.addColorStop(.72,me(s,.5)),ee.addColorStop(1,me(a,0)),W.fillStyle=ee;let ne=Math.max(2,fe*.06);W.fillRect(0,fe-ne,j,ne)}),_||(O=u.createLinearGradient(0,b-Z,0,b),O.addColorStop(0,me(o,0)),O.addColorStop(.72,me(o,.34)),O.addColorStop(.94,me(a,.72)),O.addColorStop(1,me(s,.9))),D=Ec(i,26,160,(W,j,fe)=>{W.globalCompositeOperation="lighter";let M=W.createLinearGradient(0,0,0,fe);M.addColorStop(0,me(s,0)),M.addColorStop(.45,me(s,.5)),M.addColorStop(.8,me(a,.28)),M.addColorStop(1,me(a,0)),W.strokeStyle=M,W.lineWidth=2.2,W.beginPath();for(let ee=0;ee<=fe;ee+=4){let ne=j*.5+Math.sin(ee*.11)*j*.24;ee===0?W.moveTo(ne,ee):W.lineTo(ne,ee)}W.stroke()})}function U(){let Z=Jx(d,b);P=Z.y;let W=b*.985,j=b*1.12/Io;F=Array.from({length:m},(fe,M)=>{let ee=Kx(e.logo,M),ne=Z.x+ee.x*Z.scale+(p()-.5)*1.3,he=Z.y+ee.y*Z.scale+(p()-.5)*1.3,ue=d*(.06+p()*.88),Re=b*(.16+p()*.3),be=p()*.85,Be=W+p()*b*.02,ot=Be-Re*Math.max(0,Rr-be),et=Rr+oe((b-ot)/j,0,Io);return{x:g?ne:ue,y:g?he:Be,tx:ne,ty:he,wx:ne,wy:he,vx:0,vy:0,spawnX:ue,startY:Be,bornAt:be,riseSpeed:Re,triggerAt:et,phase:p()*Cr,flickerRate:5+p()*7,swayRate:.8+p()*1.6,edge:ee.edge?1:0,size:(ee.edge?.85:.55)+p()*(ee.edge?1.05:.7),heatBias:(p()-.5)*.22,ashDriftX:14+p()*30,ashDriftY:26+p()*46,crumbleDelay:p()*.34}}),G=Array.from({length:Math.round(30*Math.min(x,1.3))},()=>({u:p(),v:p(),size:.5+p()*1.4,speed:.015+p()*.04,alpha:.06+p()*.16,drift:p()*Cr})),q()}function C(Z,W,j=T){d=Math.max(1,Z||1),b=Math.max(1,W||1),T=oe(j||1,1,2.5),i.width=Math.round(d*T),i.height=Math.round(b*T),i.style&&(i.style.width=`${d}px`,i.style.height=`${b}px`),u.setTransform(T,0,0,T,0,0),U()}function V(Z,W){return Z<wc?W>.08?1:0:Z<Ro?(Z-wc)/(Ro-wc)+W<.45?1:2:oe((Z-Ro)/.6+W,0,1)<.4?2:3}function z(Z){y?u.drawImage(y,0,0,d,b):(u.fillStyle=H||h,u.fillRect(0,0,d,b));let W=1-we(Di,Ao.duration,Z)*.45,j=R?Math.max(0,1-R.progress*1.2):1,fe=g?.8:.72+.16*Math.sin(Z*3.1)+.08*Math.sin(Z*7.7+1.3),M=Math.max(24,Math.round(b*.16));u.save(),u.globalCompositeOperation="lighter",u.globalAlpha=oe(fe*W*j,0,1),_?u.drawImage(_,0,b-M,d,M):O&&(u.fillStyle=O,u.fillRect(0,b-M,d,M)),u.restore()}function X(Z){if(g)return;let W=R?Math.max(0,1-R.progress*1.4):1;u.save(),u.globalCompositeOperation="lighter";for(let j of G){let fe=(j.v+Z*j.speed)%1.15,M=b*(1.05-fe),ee=j.u*d+Math.sin(Z*.6+j.drift)*10;u.globalAlpha=j.alpha*we(.05,.7,Z)*W;let ne=j.size*3;u.drawImage(j.size>1.2?A.gold:A.ember,ee-ne,M-ne,ne*2,ne*2)}u.restore()}function te(Z){if(g)return;let W=(Z-Rr)/Io;if(W<=0||W>=1.35)return;let j=yt(oe(W,0,1)),fe=b-j*b*1.12,M=1-we(.55,1.3,W),ee=d*.5,ne=d*(.34+j*.5),he=Math.max(8,b*.05*(1-j*.5));u.save(),u.globalCompositeOperation="lighter",u.lineWidth=2.4,u.strokeStyle=s,u.globalAlpha=.5*M,u.beginPath(),u.ellipse(ee,fe,ne,he,0,0,Cr),u.stroke(),u.lineWidth=1.1,u.strokeStyle=r,u.globalAlpha=.34*M,u.beginPath(),u.ellipse(ee,fe+he*.7,ne*.82,he*.8,0,0,Cr),u.stroke(),u.restore()}function ce(Z){if(g||!D)return;let W=we(Co-.25,Co+.2,Z),j=1-we(Di-.1,Di+.3,Z),fe=W*j*(R?Math.max(0,1-R.progress*1.6):1);if(fe<=.01)return;let M=Math.max(40,(b-P)*.5);u.save(),u.globalCompositeOperation="lighter";for(let ee=0;ee<3;ee+=1){let ne=d*(.38+ee*.12),he=Math.sin(Z*(2.2+ee*.7)+ee*2.1)*7;u.globalAlpha=.05*fe,u.drawImage(D,ne+he-13,P-M,26,M)}u.restore()}function E(Z,W=null){if(N)return;let j=oe(Z-w||1/60,1/240,1/20);w=Z,R&&(R.progress=oe((Z-R.startedAt)/R.duration,0,1));let fe=R?Math.max(0,1-R.progress*1.25):1,M=we(Rr,Co,Z);z(Z),X(Z),te(Z),u.save(),u.globalCompositeOperation="lighter";for(let ee of F){let ne=g||Z>=ee.triggerAt,he=g?1:we(ee.triggerAt,ee.triggerAt+.42,Z),ue=!g&&Z>Di+ee.crumbleDelay;if(ne)ee.tx=ee.wx,ee.ty=ee.wy;else{let pe=Math.max(0,Z-ee.bornAt);ee.tx=ee.spawnX+Math.sin(Z*ee.swayRate+ee.phase)*9,ee.ty=ee.startY-ee.riseSpeed*pe}if(W&&W.active&&!g&&!R){let pe=ee.x-W.x,ae=ee.y-W.y,Pe=Math.hypot(pe,ae)||1,ve=90;if(Pe<ve){let De=(1-Pe/ve)*(ne?.22:.85);ee.x+=pe/Pe*De,ee.y+=ae/Pe*De}}if(R||ue){let pe=R?yt(R.progress):we(Di+ee.crumbleDelay,Ao.duration,Z);ee.vx+=(ee.ashDriftX*.4-ee.vx*2.2)*j,ee.vy+=(ee.ashDriftY*(.6+pe)-ee.vy*1.6)*j,ee.x+=ee.vx*j+ee.ashDriftX*pe*j*2,ee.y+=ee.vy*j}else g?(ee.x+=(ee.tx-ee.x)*.35,ee.y+=(ee.ty-ee.y)*.35):ne?Ut(ee,j,60+he*60,12):Ut(ee,j,26,7);let Re;R||ue?Re=4:ne?Re=V(Z,ee.heatBias):Re=ee.phase>Cr*.6?1:2;let be=Re===0?A.white:Re===1?A.gold:Re===2?A.orange:Re===3?A.ember:A.ash,Be=g?1:.72+.28*Math.sin(Z*ee.flickerRate+ee.phase),ot=g?1:we(ee.bornAt,ee.bornAt+.18,Z),et=Re===0?1.3:Re===1?1.12:1,I=ue&&!R?1-we(Di+ee.crumbleDelay,Ao.duration+.1,Z)*.7:1,v=(.16+he*.55+(ne?0:.18))*Be*ot*fe*I*et*(ee.edge?1.2:.75);if(v<=.004)continue;let K=(1.7+ee.size*(1+he*.7))*(ee.edge?1.15:.88)*(Re===0?1.25:1);u.globalAlpha=oe(v*.55,0,1),u.drawImage(be,ee.x-K,ee.y-K,K*2,K*2),u.globalAlpha=oe(v,0,1),u.fillStyle=L[Re];let le=ee.size*(ee.edge?.7:.45);u.fillRect(ee.x-le/2,ee.y-le/2,le,le)}u.restore(),ce(Z),W&&W.active&&!R&&!g&&(u.save(),u.globalCompositeOperation="lighter",u.globalAlpha=.12*(1-M*.4),u.drawImage(A.gold,W.x-24,W.y-24,48,48),u.restore())}function B(Z){return R||(R={startedAt:w,duration:g?.26:Zx,progress:0,x:Z&&Number.isFinite(Z.x)?Z.x:d/2,y:Z&&Number.isFinite(Z.y)?Z.y:b/2}),R.duration}function k(Z){return R||Z>=Di?"Ash returns to the fire":Z<Rr?"Sparks climb the dark":Z<Co?"The strike lands":Z<Ro?"A whale is forged":"Cooling to ember"}function re(){N=!0,F=[],G=[],y=null,_=null,D=null,H=null,O=null,R=null}return C(d,b,T),{resize:C,render:E,finish:B,getPhase:k,dispose:re}}var zn=It.createElement,Qx={nebula:dr,sonar:pr,synapse:gr,lite:On,"nebula-plus":xr,"sonar-plus":_r,"synapse-plus":br,"lite-plus":Sr,"event-horizon":Er,"ink-wash":Tr,"aurora-loom":Ar,"ember-forge":Ir},rd=Gn();function jx({modeId:i,onDone:e}){let t=hi(i),n=It.useRef(null),r=It.useRef(null),s=It.useRef(e),[a,o]=It.useState(""),[c,l]=It.useState(!0),[h,f]=It.useState(!1);s.current=e,It.useEffect(()=>{let p=!1,g=null;return Bi({count:12e3,seed:7}).then(x=>{if(p)return;let m=n.current;if(!m)return;let d=ui(),b=Oi(d.reducedMotion),T={logo:x,reducedMotion:b,particleScale:d.particleScale,width:m.parentElement?m.parentElement.clientWidth:void 0,height:m.parentElement?m.parentElement.clientHeight:void 0,dpr:typeof window<"u"?window.devicePixelRatio:1,palette:at(t.id,d.palettes[t.id])},w;try{w=Qx[t.id](m,T)}catch(R){typeof console<"u"&&console.warn("[deepsea-intro] renderer fallback",R),w=On(m,T),f(!0)}g=ws({canvas:m,renderer:w,meta:{...t,duration:t.duration},reducedMotion:b,onPhase:o,onEnd:()=>s.current()}),r.current=g,l(!1),g.start(),window.setTimeout(()=>{p||g.finishLoading()},240)}).catch(()=>{p||s.current()}),()=>{p=!0,g&&g.destroy(),r.current=null}},[t.id]);let u=It.useCallback(p=>{p&&(p.stopPropagation(),p.preventDefault()),r.current&&r.current.skip()},[]);return zn("div",{className:"dsi-overlay",role:"presentation",onClick:u,"aria-label":t.title},zn("div",{className:"dsi-stage"},zn("canvas",{ref:n,"aria-hidden":"true"})),c?zn("div",{className:"dsi-overlay-loading"},rd("overlay.loading")):null,zn("div",{className:"dsi-overlay-meta"},zn("span",{className:"dsi-overlay-phase"},a||t.title),zn("span",{className:"dsi-overlay-hint"},h?"Canvas2D fallback":t.tech)),zn("button",{type:"button",className:"dsi-skip",onClick:u},rd("overlay.skip")))}function sd(){let[i,e]=It.useState(null),t=It.useCallback(n=>{e({modeId:n||ui().mode,key:Date.now()})},[]);return It.useEffect(()=>Fc(t),[t]),i?zn(jx,{key:i.key,modeId:i.modeId,onDone:()=>e(null)}):null}var jt=Lo(require("react"),1);var oi=Lo(require("react"),1);var _t=oi.createElement,Qt=Gn();function ad({modeId:i,entry:e,onChange:t,onReset:n}){let r=oi.useId(),[s,a]=oi.useState(()=>Object.fromEntries(Mn.map(l=>[l,e[l]])));oi.useEffect(()=>{a(Object.fromEntries(Mn.map(l=>[l,e[l]])))},[i,e.background,e.primary,e.secondary,e.accent]);let o=(l,h)=>{let f=Ui(h,"");f&&t({preset:"custom",...Object.fromEntries(Mn.map(u=>[u,e[u]])),[l]:f})},c=l=>{let h=Ui(s[l],"");h?o(l,h):a(f=>({...f,[l]:e[l]}))};return _t("section",{className:"dsi-palette","aria-labelledby":`${r}-title`},_t("div",{className:"dsi-section-head"},_t("h3",{className:"dsi-label",id:`${r}-title`},Qt("palette.title")),_t("span",{className:"dsi-palette-status","data-custom":e.preset==="custom"},e.preset==="custom"?Qt("palette.custom"):Qt(`palette.preset.${e.preset}`))),_t("p",{className:"dsi-hint"},Qt("palette.hint")),_t("div",{className:"dsi-palette-presets",role:"group","aria-label":Qt("palette.presets")},Dr.map(l=>{let h=Bo(i,l.id),f=e.preset===l.id;return _t("button",{key:l.id,type:"button",className:"dsi-palette-preset","aria-pressed":f,onClick:()=>t(Bo(i,l.id))},_t("span",{className:"dsi-palette-swatches","aria-hidden":"true"},Mn.map(u=>_t("span",{key:u,className:"dsi-palette-swatch",style:{backgroundColor:h[u]}}))),_t("span",{className:"dsi-palette-preset-name"},Qt(`palette.preset.${l.id}`)),f?_t("span",{className:"dsi-palette-check","aria-hidden":"true"},"\u2713"):null)})),_t("fieldset",{className:"dsi-palette-custom"},_t("legend",{className:"dsi-palette-legend"},Qt("palette.customColors")),_t("div",{className:"dsi-palette-fields"},Mn.map(l=>_t("div",{className:"dsi-palette-field",key:l},_t("label",{htmlFor:`${r}-${l}-color`},Qt(`palette.slot.${l}`)),_t("div",{className:"dsi-palette-inputs"},_t("input",{id:`${r}-${l}-color`,className:"dsi-palette-color",type:"color",value:e[l],"aria-label":`${Qt(`palette.slot.${l}`)} ${Qt("palette.colorPicker")}`,onChange:h=>o(l,h.target.value)}),_t("input",{id:`${r}-${l}-hex`,className:"dsi-palette-hex",type:"text",value:s[l],inputMode:"text",autoComplete:"off",spellCheck:!1,maxLength:7,"aria-label":`${Qt(`palette.slot.${l}`)} HEX`,"aria-describedby":`${r}-hex-hint`,onChange:h=>a(f=>({...f,[l]:h.target.value})),onBlur:()=>c(l),onKeyDown:h=>{h.key==="Enter"&&(h.preventDefault(),h.currentTarget.blur())}}))))),_t("p",{className:"dsi-palette-input-hint",id:`${r}-hex-hint`},Qt("palette.hexHint"))),_t("button",{type:"button",className:"dsi-btn dsi-palette-reset",onClick:()=>n()},Qt("palette.reset")))}var Ne=jt.createElement,vt=Gn(),ey={nebula:dr,sonar:pr,synapse:gr,lite:On,"nebula-plus":xr,"sonar-plus":_r,"synapse-plus":br,"lite-plus":Sr,"event-horizon":Er,"ink-wash":Tr,"aurora-loom":Ar,"ember-forge":Ir};function ty({modeId:i,particleScale:e,reducedMotion:t,palette:n}){let r=jt.useRef(null),[s,a]=jt.useState(!1),[o,c]=jt.useState(!1);return jt.useEffect(()=>{let l=r.current;if(!l)return;let h=l.parentElement,f=!1,u=0,p=null,g=null,x=null,m=hi(i),d=Oi(t);a(!1),c(d);let b=bs(m),T=N=>{let F=l.getBoundingClientRect();x={x:N.clientX-F.left,y:N.clientY-F.top,active:!0}},w=()=>{x=null},R=N=>{let F=G=>{if(f||!p)return;let y=b+.2*Math.sin((G-N)/1400);try{p.render(y,x)}catch(_){}u=requestAnimationFrame(F)};u=requestAnimationFrame(F)};return Bi({count:12e3,seed:7}).then(N=>{if(f)return;let F=h&&h.clientWidth||320,G=h&&h.clientHeight||180,y={logo:N,reducedMotion:d,particleScale:Math.max(.3,e*.42),width:F,height:G,dpr:1,palette:n};try{p=ey[m.id](l,y)}catch(_){typeof console<"u"&&console.warn("[deepsea-intro] preview fallback",_),p=On(l,y),a(!0)}p.resize(F,G,1);try{Ms(p,Math.max(.4,b-.25))}catch(_){}if(typeof ResizeObserver=="function"&&h&&(g=new ResizeObserver(()=>{if(!(!p||f))try{p.resize(h.clientWidth,h.clientHeight,1)}catch(_){}}),g.observe(h)),d)try{p.render(b,null)}catch(_){}else R(performance.now());l.addEventListener("pointermove",T),l.addEventListener("pointerleave",w)}).catch(()=>{f||a(!0)}),()=>{if(f=!0,u&&cancelAnimationFrame(u),g&&g.disconnect(),l.removeEventListener("pointermove",T),l.removeEventListener("pointerleave",w),p)try{p.dispose()}catch(N){}}},[i,e,t,n]),Ne("div",{className:"dsi-live","data-reduced":String(o)},Ne("canvas",{ref:r,"aria-hidden":"true"}),Ne("span",{className:"dsi-live-tag"},o?vt("panel.still"):s?"Canvas2D fallback":hi(i).tech))}function ny({mode:i,active:e,onSelect:t,onPlay:n}){let[r,s]=jt.useState(!1);return Ne("article",{className:"dsi-card","data-active":String(e),style:{"--dsi-accent":i.accent},onClick:t,role:"button",tabIndex:0,onKeyDown:a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),t())},"aria-pressed":String(e)},Ne("div",{className:"dsi-thumb"},r?Ne("div",{className:"dsi-thumb-fallback"},Ne("strong",null,vt("panel.previewUnavailable")),Ne("span",null,vt("panel.previewUnavailableHint"))):Ne("img",{src:Lc(i.preview),alt:`${i.title} \u2014 ${i.subtitle}`,loading:"lazy",decoding:"async",onError:()=>s(!0)})),Ne("div",{className:"dsi-body"},Ne("div",{className:"dsi-row"},Ne("span",{className:"dsi-name"},i.title),Ne("span",{className:"dsi-card-badges"},i.signature?Ne("span",{className:"dsi-badge dsi-badge-signature"},"Signature"):null,i.origin?Ne("span",{className:"dsi-badge dsi-badge-origin"},"Origin"):null,e?Ne("span",{className:"dsi-badge"},vt("panel.active")):null)),Ne("span",{className:"dsi-tech"},i.tech),Ne("p",{className:"dsi-desc"},i.description),Ne("div",{className:"dsi-actions"},Ne("button",{type:"button",className:"dsi-btn","data-primary":"true",onClick:a=>{a.stopPropagation(),n()}},vt("panel.play")),Ne("button",{type:"button",className:"dsi-btn",disabled:e,onClick:a=>{a.stopPropagation(),t()}},vt(e?"panel.active":"panel.setDefault")))))}function od(){let[i,e]=jt.useState(()=>ui()),t=jt.useMemo(()=>at(i.mode,i.palettes[i.mode]),[i.mode,i.palettes]),n=s=>{let a=Vc({...i,...s});e(a)},r=s=>n({palettes:{...i.palettes,[i.mode]:s}});return Ne("div",{className:"dsi-root"},Ne("header",{className:"dsi-header"},Ne("h2",{className:"dsi-title"},vt("panel.title")),Ne("p",{className:"dsi-sub"},vt("panel.subtitle"))),Ne("div",{className:"dsi-controls"},Ne("div",{className:"dsi-toggle"},Ne("span",null,vt("panel.coldStart")),Ne("button",{type:"button",className:"dsi-switch","data-on":String(i.showOnColdStart),"aria-pressed":String(i.showOnColdStart),onClick:()=>n({showOnColdStart:!i.showOnColdStart})})),Ne("p",{className:"dsi-hint dsi-boot-note"},vt("panel.bootNote")),Ne("div",{className:"dsi-control-row"},Ne("label",{className:"dsi-control"},Ne("span",null,vt("panel.reducedMotion")),Ne("select",{className:"dsi-select",value:i.reducedMotion===!0?"on":i.reducedMotion===!1?"off":"auto",onChange:s=>{let a=s.target.value;n({reducedMotion:a==="on"?!0:a==="off"?!1:"auto"})}},Ne("option",{value:"auto"},vt("panel.reducedAuto")),Ne("option",{value:"on"},vt("panel.reducedOn")),Ne("option",{value:"off"},vt("panel.reducedOff")))),Ne("label",{className:"dsi-control"},Ne("span",null,vt("panel.density")),Ne("select",{className:"dsi-select",value:String(i.particleScale),onChange:s=>n({particleScale:Number(s.target.value)})},Ne("option",{value:"0.6"},"0.6\xD7"),Ne("option",{value:"1"},"1.0\xD7"),Ne("option",{value:"1.4"},"1.4\xD7"))))),Ne("div",{className:"dsi-scroll"},Ne("section",{className:"dsi-section"},Ne("div",{className:"dsi-section-head"},Ne("span",{className:"dsi-label"},vt("panel.live")),Ne("span",{className:"dsi-hint"},"LIVE \xB7 INTERACTIVE")),Ne(ty,{modeId:i.mode,particleScale:i.particleScale,reducedMotion:i.reducedMotion,palette:t}),Ne("p",{className:"dsi-hint"},vt("panel.liveHint"))),Ne(ad,{modeId:i.mode,entry:t,onChange:r,onReset:()=>r({preset:"original"})}),Ne("section",{className:"dsi-section"},Ne("div",{className:"dsi-section-head"},Ne("span",{className:"dsi-label"},vt("panel.gallery")),Ne("span",{className:"dsi-hint"},"4 CLASSIC \xB7 4 SIGNATURE \xB7 4 ORIGIN")),Ne("p",{className:"dsi-hint"},vt("panel.galleryHint")),Ne("div",{className:"dsi-cards"},Fi.map(s=>Ne(ny,{key:s.id,mode:s,active:i.mode===s.id,onSelect:()=>n({mode:s.id}),onPlay:()=>{n({mode:s.id}),Uc(s.id)}})))),Ne("p",{className:"dsi-hint"},vt("panel.skipHint"))))}function ld(){return Ne("svg",{viewBox:"0 0 24 18",width:18,height:14,"aria-hidden":"true",style:{display:"block"}},Ne("path",{d:"M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746V14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z",fill:"currentColor"}))}var iy={nebula:dr,sonar:pr,synapse:gr,lite:On,"nebula-plus":xr,"sonar-plus":_r,"synapse-plus":br,"lite-plus":Sr,"event-horizon":Er,"ink-wash":Tr,"aurora-loom":Ar,"ember-forge":Ir},ry='#root [class*="_boot_"]',cd=12e3,sy=.9,ay=360,Hn=null;function oy(){try{return document.querySelector(ry)}catch{return null}}function Li(i,e,t){let n=document.createElement(i);return e&&(n.className=e),t!=null&&(n.textContent=t),n}function ly(i,e){let t=Li("div","dsi-overlay dsi-boot");t.setAttribute("data-dsi-boot","true"),t.setAttribute("role","presentation"),t.setAttribute("aria-label",i.title);let n=Li("div","dsi-stage"),r=document.createElement("canvas");r.setAttribute("aria-hidden","true"),n.appendChild(r);let s=Li("div","dsi-overlay-meta dsi-boot-copy"),a=Li("span","dsi-overlay-phase",e("boot.phase")),o=Li("span","dsi-overlay-hint",i.title);s.append(a,o);let c=Li("button","dsi-skip",e("overlay.skip"));c.type="button";let l=Li("div","dsi-overlay-loading",e("overlay.loading"));return t.append(n,s,c,l),{layer:t,canvas:r,phase:a,skip:c,loading:l}}function cy(i,e){let t=!1,n=null,r=0,s=0,a=()=>{try{n&&n.disconnect()}catch{}n=null,r&&clearInterval(r),r=0,s&&clearTimeout(s),s=0},o=()=>{if(!t){t=!0,a();try{e()}catch(l){typeof console<"u"&&console.error("[deepsea-intro] boot ready failed",l)}}},c=()=>{i.isConnected||o()};try{n=new MutationObserver(c),n.observe(document.documentElement,{childList:!0,subtree:!0})}catch{n=null}return r=window.setInterval(c,150),s=window.setTimeout(o,cd),c(),a}function hd(){if(typeof document>"u"||!document.body||typeof window<"u"&&window.__DSI_EARLY__)return null;if(Hn)return Hn.stop;let i=oy();if(!i)return null;let e=null;try{e=ui()}catch{e=null}if(e&&e.showOnColdStart===!1)return null;let t=hi(e&&e.mode),n=Oi(e&&e.reducedMotion),r=Gn(),s=ly(t,r),a={layer:s.layer,runtime:null,readySeen:!1,dead:!1,cleanup:null,stop:null};Hn=a;let o=u=>{if(a.dead)return;a.dead=!0;try{window.removeEventListener("keydown",h,!0)}catch{}a.cleanup&&a.cleanup(),a.cleanup=null;let p=()=>{if(a.runtime){try{a.runtime.destroy()}catch{}a.runtime=null}try{a.layer.remove()}catch{}Hn===a&&(Hn=null)};u?(a.layer.setAttribute("data-leaving","true"),window.setTimeout(p,ay)):p()},c=()=>{a.dead||(a.runtime?a.runtime.skip():o(!1))},l=u=>{u.preventDefault(),c()},h=u=>{(u.key==="Escape"||u.key==="Esc")&&(u.preventDefault(),c())};s.layer.addEventListener("click",l),window.addEventListener("keydown",h,!0),a.stop=()=>o(!1);let f=()=>{a.dead||(a.readySeen=!0,a.runtime?a.runtime.finishLoading():s.loading.textContent=r("boot.waking"))};return a.cleanup=cy(i,f),Bi({count:9e3,seed:7}).then(u=>{if(a.dead)return;let p={logo:u,reducedMotion:n,particleScale:e?e.particleScale:1,width:window.innerWidth,height:window.innerHeight,dpr:window.devicePixelRatio||1,palette:at(t.id,e&&e.palettes&&e.palettes[t.id])},g;try{g=iy[t.id](s.canvas,p)}catch(x){typeof console<"u"&&console.warn("[deepsea-intro] boot fallback",x),g=On(s.canvas,p)}n||g.render(0,null),document.body.appendChild(s.layer),a.runtime=ws({canvas:s.canvas,renderer:g,meta:t,reducedMotion:n,gate:!0,holdAt:bs(t),minVisible:sy,maxWait:cd/1e3,onPhase:x=>{x&&!a.dead&&(s.phase.textContent=x)},onEnd:()=>o(!0)});try{s.loading.remove()}catch{}a.runtime.start(),a.readySeen&&a.runtime.finishLoading()}).catch(u=>{typeof console<"u"&&console.warn("[deepsea-intro] boot splash failed",u),o(!1)}),a.stop}function ud(){try{typeof window<"u"&&window.__DSI_EARLY__&&window.__DSI_EARLY__.stop()}catch{}if(Hn&&typeof Hn.stop=="function")try{Hn.stop()}catch{}Hn=null}var dd="deepsea-intro",hy="deepsea-intro:stage";function uy(i){let e;try{e=i&&typeof i.get=="function"?i.get("styles"):void 0}catch{e=void 0}if(e&&typeof e.insert=="function")try{let n=e.insert(No);return()=>{try{typeof n=="function"&&n()}catch{}}}catch{}if(typeof document>"u"||!document||typeof document.createElement!="function")return()=>{};let t=document.createElement("style");return t.setAttribute("data-dsh-plugin",Wc),t.textContent=No,document.head.appendChild(t),()=>{try{t.remove()}catch{}}}function dy(i){let e=[],t=n=>{typeof n=="function"&&e.push(n)};try{t(i.slots.inject("shell.overlay",()=>i.slots.register({name:"shell.overlay",id:hy,order:50},sd)))}catch(n){typeof console<"u"&&console.error("[deepsea-intro] overlay registration failed",n)}try{t(i.slots.inject("sidebar.panellist",()=>i.slots.register({name:"sidebar.panellist",id:dd,order:45,label:()=>"Deep-sea intro"},ld))),t(i.slots.inject("main",()=>i.slots.register({name:"main",key:dd},od)))}catch(n){typeof console<"u"&&console.error("[deepsea-intro] panel registration failed",n);for(let r of e.splice(1).reverse())try{r()}catch{}}return()=>{for(let n of e.reverse())try{n()}catch{}e.length=0}}var fy=["slots"];function py(i){if(!i||!i.slots||typeof i.slots.inject!="function")return()=>{};let e=uy(i),t=()=>{};try{t=hd()||(()=>{})}catch(s){typeof console<"u"&&console.error("[deepsea-intro] boot splash failed",s)}let n=()=>{};try{n=dy(i)}catch(s){typeof console<"u"&&console.error("[deepsea-intro] apply failed",s)}let r=()=>{try{t()}catch{}try{ud()}catch{}try{n()}catch{}try{e()}catch{}};if(typeof i.effect=="function")try{return i.effect(()=>r,"dsh-deepsea-intro: seats"),()=>{}}catch{}return r}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

    return module.exports;
  },
});
