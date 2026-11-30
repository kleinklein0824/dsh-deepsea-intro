/**
 * The public mode catalogue. This is the single source of truth for ordering,
 * labels, durations and preview assets; the panel, the overlay and the capture
 * script all read it, so a new mode only has to be added here and in the
 * renderer map.
 */

export const MODES = Object.freeze([
  {
    id: 'nebula',
    title: 'Deep-sea nebula',
    subtitle: '12,000 GPU particles · curl noise · spiral assembly',
    description:
      'A classic midnight nebula: curl noise breathes for 0.8s, the school spirals into the whale, then a scan band and a camera fly-through hand the screen over.',
    duration: 3.2,
    accent: '#4D6BFE',
    accentSoft: '#38BDF8',
    tech: 'WebGL · Three.js · ShaderMaterial',
    preview: 'preview-nebula.gif',
    still: 'still-nebula.png',
  },
  {
    id: 'nebula-plus',
    title: 'Abyssal awakening',
    subtitle: 'Signature · 18,000 GPU particles · luminous camera dive',
    description:
      'Two deep-water currents fold through one another. A pulse wakes the whale before the camera crosses its three-dimensional wake.',
    duration: 4.6,
    signature: true,
    accent: '#6979FF',
    accentSoft: '#69E7FF',
    tech: 'WebGL · cinematic particle shader',
    preview: 'preview-nebula-plus.gif',
    still: 'still-nebula-plus.png',
  },
  {
    id: 'sonar',
    title: 'Whale song',
    subtitle: '2 sonar fronts · wave-lit constellation · bubbles',
    description:
      'Dormant points wait in the dark. Two sonar rings sweep outward, lighting the whale only where the wavefront passes, while bubbles and link text establish the dive.',
    duration: 4.4,
    hold: true,
    holdUntil: 2.6,
    accent: '#22D3EE',
    accentSoft: '#67F5ED',
    tech: 'Canvas2D · wavefield reveal',
    preview: 'preview-sonar.gif',
    still: 'still-sonar.png',
  },
  {
    id: 'sonar-plus',
    title: 'Echo of the deep',
    subtitle: 'Signature · dual pulse · elliptical echo field',
    description:
      'Two weighted sonar pulses carve the whale out of darkness, answer with a warm-white echo, then fold its signal back into the deep.',
    duration: 4.8,
    hold: true,
    holdUntil: 3.5,
    signature: true,
    accent: '#2DD4BF',
    accentSoft: '#D7FFF3',
    tech: 'Canvas2D · cinematic wavefield',
    preview: 'preview-sonar-plus.gif',
    still: 'still-sonar-plus.png',
  },
  {
    id: 'synapse',
    title: 'Neural tide',
    subtitle: '3,000 points · 150 core nodes · proximity plexus',
    description:
      'A plexus converges out of scattered signals: nearby points link into a living mesh, 150 core nodes flare along the spine, then the whale dissolves into rising dust.',
    duration: 3.4,
    accent: '#818CF8',
    accentSoft: '#38BDF8',
    tech: 'Canvas2D · SpatialGrid plexus',
    preview: 'preview-synapse.gif',
    still: 'still-synapse.png',
  },
  {
    id: 'synapse-plus',
    title: 'Living constellation',
    subtitle: 'Signature · travelling impulses · one luminous heartbeat',
    description:
      'Electric paths learn the whale. Signals race along its spine, a violet-cyan heartbeat blooms, and the plexus opens into constellations.',
    duration: 4.4,
    signature: true,
    accent: '#A78BFA',
    accentSoft: '#67E8F9',
    tech: 'Canvas2D · routed neural impulses',
    preview: 'preview-synapse-plus.gif',
    still: 'still-synapse-plus.png',
  },
  {
    id: 'lite',
    title: 'Quiet current',
    subtitle: '2,500 points · 3 glow sprites · springs · no dependencies',
    description:
      'The dependency-free cut: three pre-rendered glow sprites, lighter blending and spring physics. Built for low-power machines and the WebGL fallback path.',
    duration: 3.0,
    accent: '#38BDF8',
    accentSoft: '#A5D8FF',
    tech: 'Canvas2D · zero dependencies',
    preview: 'preview-lite.gif',
    still: 'still-lite.png',
  },
  {
    id: 'lite-plus',
    title: 'Moonlit bloom',
    subtitle: 'Signature · silver currents · ascending light ribbons',
    description:
      'Silver currents and luminous plankton weave a moonlit whale. A soft breath of light sweeps through it before it rises as ribbons.',
    duration: 4.2,
    signature: true,
    accent: '#B5E1DF',
    accentSoft: '#F4FDFF',
    tech: 'Canvas2D · zero dependencies',
    preview: 'preview-lite-plus.gif',
    still: 'still-lite-plus.png',
  },
  {
    id: 'event-horizon',
    title: 'Singularity',
    subtitle: 'Origin · 15,000 GPU particles · accretion disk · redshift exit',
    description:
      'A black hole wakes. Orbiting matter ignites into an accretion disk, gravity remembers the whale, and the shape crosses the horizon as its light redshifts away.',
    duration: 4.8,
    origin: true,
    accent: '#B07CFF',
    accentSoft: '#FF6A3D',
    tech: 'WebGL · gravitational particle shader',
    preview: 'preview-event-horizon.gif',
    still: 'still-event-horizon.png',
  },
  {
    id: 'ink-wash',
    title: 'Ink tide',
    subtitle: 'Origin · sumi-e bleed · flying-white edges · breathing ink',
    description:
      'One brush stroke bleeds into wet paper. The ink migrates into a whale with dry-brush edges, the painting breathes once as the paper warms, then it lifts off as mist.',
    duration: 4.4,
    origin: true,
    accent: '#D9CDB8',
    accentSoft: '#C8401F',
    tech: 'Canvas2D · zero dependencies',
    preview: 'preview-ink-wash.gif',
    still: 'still-ink-wash.png',
  },
  {
    id: 'aurora-loom',
    title: 'Aurora loom',
    subtitle: 'Origin · warp curtains · weft shuttles · solar-wind unravel',
    description:
      'The polar sky becomes a loom: aurora warp threads sway, light shuttles cross them, and the knots weave a whale before a solar wind unravels it upward.',
    duration: 4.6,
    origin: true,
    accent: '#34D399',
    accentSoft: '#8B5CF6',
    tech: 'Canvas2D · zero dependencies',
    preview: 'preview-aurora-loom.gif',
    still: 'still-aurora-loom.png',
  },
  {
    id: 'ember-forge',
    title: 'Ember forge',
    subtitle: 'Origin · rising sparks · shockwave forging · white-hot to ash',
    description:
      'Sparks climb from a furnace line. An unseen hammer strike sends a shockwave that forges the whale bottom-up; it cools white-hot to ember, then crumbles to ash.',
    duration: 4.2,
    origin: true,
    accent: '#FF7A1A',
    accentSoft: '#FFC24D',
    tech: 'Canvas2D · zero dependencies',
    preview: 'preview-ember-forge.gif',
    still: 'still-ember-forge.png',
  },
]);

export const DEFAULT_MODE = 'nebula';

export function findMode(id) {
  return MODES.find((mode) => mode.id === id) || MODES[0];
}

/** Host route mounted by index.js; assets are shipped beside the client bundle. */
export const ASSET_BASE = '/dsh-deepsea-intro/assets';

export function assetUrl(file) {
  return `${ASSET_BASE}/${encodeURIComponent(file)}`;
}

/**
 * The moment worth freezing for prefers-reduced-motion.
 *
 * Not the final frame: the last third of every mode is the exit (lift, collapse
 * or fly-through), so a poster taken there is mostly empty sky. Hold modes park
 * on their lit reveal; the others are sampled at ~65% when the whale is
 * assembled and still breathing.
 */
export function stillTime(meta) {
  const duration = Number(meta && meta.duration) > 0 ? Number(meta.duration) : 3;
  const holdAt =
    meta && meta.hold && Number(meta.holdUntil) > 0
      ? Math.min(Number(meta.holdUntil), duration * 0.9)
      : null;
  return Math.min(duration - 0.15, holdAt === null ? duration * 0.65 : holdAt);
}

/**
 * How much of the opening the boot splash MUST play before it may reveal the
 * workspace. This is a full-play contract, not a parking spot: readiness can
 * only delay the reveal, never shorten the show.
 *
 * Non-hold modes play their whole timeline, including the camera pass-through
 * or rising-dust finish. Sonar reveals at `holdUntil` (the lit whale) because
 * its own collapse is the exit the runtime runs next — playing to `duration`
 * would fade twice.
 */
export function bootHoldTime(meta) {
  const duration = Number(meta && meta.duration) > 0 ? Number(meta.duration) : 3;
  if (meta && meta.hold && Number(meta.holdUntil) > 0) {
    return Math.min(Math.max(0.4, Number(meta.holdUntil)), duration);
  }
  return duration;
}

const STILL_STEP = 1 / 60;

/**
 * Renderers clamp dt (1/240..1/20) so one big render(2.1) only takes a single
 * spring step — a static poster must be reached the way motion reaches it.
 * The loop is bounded and synchronous: ~126 frames of the cheap renderers.
 */
export function advanceRendererTo(renderer, target) {
  const end = Math.max(STILL_STEP, Number(target) || 0);
  for (let t = STILL_STEP; t < end; t += STILL_STEP) renderer.render(t, null);
  renderer.render(end, null);
  return end;
}