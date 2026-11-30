/**
 * Colour palettes shared by the boot injection, the Studio preview and manual
 * playback. A palette is deliberately just four validated hex strings: it can
 * cross localStorage and the inject bundle without depending on Three.js.
 * Renderers derive their extra shades from these roles, so every visual layer
 * follows one selection instead of applying a cosmetic CSS filter.
 */

export const PALETTE_SLOTS = ['background', 'primary', 'secondary', 'accent'];

export const PALETTE_PRESETS = [
  { id: 'original' },
  {
    id: 'ocean',
    background: '#020617', primary: '#38BDF8', secondary: '#6366F1', accent: '#E0F2FE',
  },
  {
    id: 'violet',
    background: '#0F0720', primary: '#C084FC', secondary: '#7C3AED', accent: '#F5D0FE',
  },
  {
    id: 'sunset',
    background: '#180906', primary: '#FB7185', secondary: '#F59E0B', accent: '#FFEDD5',
  },
  {
    id: 'forest',
    background: '#03130D', primary: '#34D399', secondary: '#14B8A6', accent: '#D1FAE5',
  },
  {
    id: 'candy',
    background: '#16081C', primary: '#F472B6', secondary: '#A78BFA', accent: '#FCE7F3',
  },
  {
    id: 'mono',
    background: '#080A0C', primary: '#F8FAFC', secondary: '#94A3B8', accent: '#FFFFFF',
  },
];

// The original preset is mode-specific: Ink tide keeps its paper and cinnabar,
// Singularity keeps its violet/ember disk, and so on. All other presets use the
// same four roles in every renderer, including the light-paper Canvas2D mode.
export const ORIGINAL_PALETTES = {
  nebula: { background: '#020617', primary: '#38BDF8', secondary: '#4D6BFE', accent: '#E0F2FE' },
  sonar: { background: '#020617', primary: '#38BDF8', secondary: '#818CF8', accent: '#BAE6FD' },
  synapse: { background: '#020617', primary: '#22D3EE', secondary: '#818CF8', accent: '#F0ABFC' },
  lite: { background: '#020617', primary: '#60A5FA', secondary: '#38BDF8', accent: '#DBEAFE' },
  'nebula-plus': { background: '#030712', primary: '#38BDF8', secondary: '#8B5CF6', accent: '#F0ABFC' },
  'sonar-plus': { background: '#020617', primary: '#2DD4BF', secondary: '#818CF8', accent: '#CFFAFE' },
  'synapse-plus': { background: '#020617', primary: '#22D3EE', secondary: '#A78BFA', accent: '#F5D0FE' },
  'lite-plus': { background: '#050816', primary: '#93C5FD', secondary: '#C4B5FD', accent: '#E0E7FF' },
  'event-horizon': { background: '#000000', primary: '#D94D29', secondary: '#4C1F9E', accent: '#FFF7EB' },
  'ink-wash': { background: '#F5F0E8', primary: '#1A1A1A', secondary: '#6B7280', accent: '#C8432B' },
  'aurora-loom': { background: '#020608', primary: '#34D399', secondary: '#2DD4BF', accent: '#8B5CF6' },
  'ember-forge': { background: '#070403', primary: '#F59E0B', secondary: '#EF4444', accent: '#FDE68A' },
};

const HEX = /^#[0-9a-f]{6}$/i;
const SHORT_HEX = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i;

export function normalizeHex(value, fallback = '#000000') {
  if (typeof value !== 'string') return fallback;
  const short = value.trim().match(SHORT_HEX);
  if (short) return `#${short.slice(1).map((part) => part + part).join('')}`.toUpperCase();
  const normalized = value.trim().toUpperCase();
  return HEX.test(normalized) ? normalized : fallback;
}

export function originalPalette(modeId) {
  return { preset: 'original', ...(ORIGINAL_PALETTES[modeId] || ORIGINAL_PALETTES.nebula) };
}

export function normalizePaletteEntry(modeId, entry) {
  const original = originalPalette(modeId);
  if (!entry || typeof entry !== 'object' || Array.isArray(entry)) return original;
  const preset = PALETTE_PRESETS.some((item) => item.id === entry.preset) ? entry.preset : 'custom';
  // Built-in presets always resolve from their own definition. Persisted colour
  // fields are accepted too, which makes v1 forward migration lossless.
  if (preset !== 'custom') {
    const definition = preset === 'original'
      ? original
      : PALETTE_PRESETS.find((item) => item.id === preset);
    return {
      preset,
      ...Object.fromEntries(PALETTE_SLOTS.map((slot) => [slot, normalizeHex(entry[slot], definition[slot])])),
    };
  }
  return {
    preset,
    ...Object.fromEntries(PALETTE_SLOTS.map((slot) => [slot, normalizeHex(entry[slot], original[slot])])),
  };
}

export function applyPalettePreset(modeId, preset) {
  const definition = PALETTE_PRESETS.find((item) => item.id === preset);
  const colors = preset === 'original' || !definition ? originalPalette(modeId) : definition;
  return normalizePaletteEntry(modeId, { ...colors, preset: definition ? preset : 'original' });
}

export function hexToRgb(color) {
  const hex = normalizeHex(color).slice(1);
  return [0, 2, 4].map((offset) => Number.parseInt(hex.slice(offset, offset + 2), 16) / 255);
}

export function rgba(color, alpha = 1) {
  const [r, g, b] = hexToRgb(color).map((channel) => Math.round(channel * 255));
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, Number(alpha) || 0))})`;
}

export function mixColor(a, b, amount = 0.5) {
  const t = Math.max(0, Math.min(1, Number(amount) || 0));
  const left = hexToRgb(a);
  const right = hexToRgb(b);
  return `#${left.map((channel, index) => Math.round((channel + (right[index] - channel) * t) * 255)
    .toString(16).padStart(2, '0')).join('')}`.toUpperCase();
}

/** Normalized palette plus convenient [r,g,b] vectors for shader uniforms. */
export function resolvePalette(modeId, entry) {
  const palette = normalizePaletteEntry(modeId, entry);
  return {
    ...palette,
    rgb: Object.fromEntries(PALETTE_SLOTS.map((slot) => [slot, hexToRgb(palette[slot])])),
    // Frequently used derived roles; still deterministic plain data.
    backgroundDeep: mixColor(palette.background, '#000000', 0.55),
    highlight: mixColor(palette.accent, '#FFFFFF', 0.45),
    primarySoft: mixColor(palette.primary, palette.accent, 0.45),
    secondarySoft: mixColor(palette.secondary, palette.accent, 0.45),
  };
}
