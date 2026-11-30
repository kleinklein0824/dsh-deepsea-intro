import * as React from 'react';
import { applyPalettePreset, normalizeHex, PALETTE_PRESETS, PALETTE_SLOTS } from '../core/palette.js';
import { createTranslator } from './locale.js';

const h = React.createElement;
const t = createTranslator();

/** Controlled palette editor: persistence and preview updates belong to the caller. */
export function PaletteEditor({ modeId, entry, onChange, onReset }) {
  const id = React.useId();
  const [drafts, setDrafts] = React.useState(() => Object.fromEntries(
    PALETTE_SLOTS.map((slot) => [slot, entry[slot]]),
  ));

  React.useEffect(() => {
    setDrafts(Object.fromEntries(PALETTE_SLOTS.map((slot) => [slot, entry[slot]])));
  }, [modeId, entry.background, entry.primary, entry.secondary, entry.accent]);

  const updateColor = (slot, value) => {
    const color = normalizeHex(value, '');
    if (!color) return;
    onChange({ preset: 'custom', ...Object.fromEntries(PALETTE_SLOTS.map((name) => [name, entry[name]])), [slot]: color });
  };

  const commitDraft = (slot) => {
    const color = normalizeHex(drafts[slot], '');
    if (color) updateColor(slot, color);
    else setDrafts((current) => ({ ...current, [slot]: entry[slot] }));
  };

  return h('section', { className: 'dsi-palette', 'aria-labelledby': `${id}-title` },
    h('div', { className: 'dsi-section-head' },
      h('h3', { className: 'dsi-label', id: `${id}-title` }, t('palette.title')),
      h('span', {
        className: 'dsi-palette-status',
        'data-custom': entry.preset === 'custom',
      }, entry.preset === 'custom' ? t('palette.custom') : t(`palette.preset.${entry.preset}`)),
    ),
    h('p', { className: 'dsi-hint' }, t('palette.hint')),
    h('div', { className: 'dsi-palette-presets', role: 'group', 'aria-label': t('palette.presets') },
      PALETTE_PRESETS.map((preset) => {
        const colors = applyPalettePreset(modeId, preset.id);
        const selected = entry.preset === preset.id;
        return h('button', {
          key: preset.id,
          type: 'button',
          className: 'dsi-palette-preset',
          'aria-pressed': selected,
          onClick: () => onChange(applyPalettePreset(modeId, preset.id)),
        },
        h('span', { className: 'dsi-palette-swatches', 'aria-hidden': 'true' },
          PALETTE_SLOTS.map((slot) => h('span', {
            key: slot,
            className: 'dsi-palette-swatch',
            style: { backgroundColor: colors[slot] },
          })),
        ),
        h('span', { className: 'dsi-palette-preset-name' }, t(`palette.preset.${preset.id}`)),
        selected ? h('span', { className: 'dsi-palette-check', 'aria-hidden': 'true' }, '✓') : null);
      }),
    ),
    h('fieldset', { className: 'dsi-palette-custom' },
      h('legend', { className: 'dsi-palette-legend' }, t('palette.customColors')),
      h('div', { className: 'dsi-palette-fields' },
        PALETTE_SLOTS.map((slot) => h('div', { className: 'dsi-palette-field', key: slot },
          h('label', { htmlFor: `${id}-${slot}-color` }, t(`palette.slot.${slot}`)),
          h('div', { className: 'dsi-palette-inputs' },
            h('input', {
              id: `${id}-${slot}-color`,
              className: 'dsi-palette-color',
              type: 'color',
              value: entry[slot],
              'aria-label': `${t(`palette.slot.${slot}`)} ${t('palette.colorPicker')}`,
              onChange: (event) => updateColor(slot, event.target.value),
            }),
            h('input', {
              id: `${id}-${slot}-hex`,
              className: 'dsi-palette-hex',
              type: 'text',
              value: drafts[slot],
              inputMode: 'text',
              autoComplete: 'off',
              spellCheck: false,
              maxLength: 7,
              'aria-label': `${t(`palette.slot.${slot}`)} HEX`,
              'aria-describedby': `${id}-hex-hint`,
              onChange: (event) => setDrafts((current) => ({ ...current, [slot]: event.target.value })),
              onBlur: () => commitDraft(slot),
              onKeyDown: (event) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  event.currentTarget.blur();
                }
              },
            }),
          ),
        )),
      ),
      h('p', { className: 'dsi-palette-input-hint', id: `${id}-hex-hint` }, t('palette.hexHint')),
    ),
    h('button', { type: 'button', className: 'dsi-btn dsi-palette-reset', onClick: () => onReset() },
      t('palette.reset')),
  );
}

export default PaletteEditor;
