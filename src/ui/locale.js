/**
 * Chinese-first strings with an English fallback. The Harness locale service is
 * used when present (so the panel follows the app's language), but the UI never
 * depends on it: a missing service, a missing namespace or a failed lookup all
 * resolve to the same dictionary, and a lookup that misses in both languages
 * returns the key rather than throwing.
 */

export const NS = 'dsh-deepsea-intro';

export const DICTS = {
  'zh-CN': {
    'panel.title': '深海开场',
    'panel.subtitle': '替换 DSH 启动加载面板；即使工作区已就绪，也会完整播放动画。',
    'panel.live': '实时预览',
    'panel.still': '静帧',
    'panel.liveHint': '移动指针可扰动粒子；这里是真实渲染器，不是录像。',
    'panel.gallery': '模式图库',
    'panel.galleryHint': '4 个原版、4 个 Signature 重构版与 4 个 Origin 全新创作；动图均来自真实渲染的逐帧录制。',
    'panel.play': '播放',
    'panel.setDefault': '设为默认',
    'panel.active': '默认模式',
    'panel.coldStart': '开机动画',
    'panel.bootNote': '开机动画始终完整播放后才进入工作区；仅“始终开启”减少动态效果时显示静帧。',
    'panel.reducedMotion': '减少动态效果',
    'panel.reducedAuto': '跟随系统',
    'panel.reducedOn': '始终开启',
    'panel.reducedOff': '始终关闭',
    'panel.density': '粒子密度',
    'panel.skipHint': '加载中按 Esc 或点击任意位置可跳过；跳过后直接进入工作区。',
    'panel.previewUnavailable': '动图尚未生成',
    'panel.previewUnavailableHint': '运行 pnpm preview:capture 生成真实录制。',
    'panel.mode': '模式',
    'palette.title': '动画调色盘',
    'palette.hint': '为当前动画选择预设，或自定义四个色号；预览、启动与手动播放共用。',
    'palette.presets': '调色盘预设',
    'palette.custom': '自定义',
    'palette.customColors': '自定义色号',
    'palette.colorPicker': '颜色选择器',
    'palette.hexHint': '输入 #RGB 或 #RRGGBB，按 Enter 或失焦提交；非法值会自动恢复。',
    'palette.reset': '重置当前动画原色',
    'palette.preset.original': '原色',
    'palette.preset.ocean': '海洋',
    'palette.preset.violet': '紫罗兰',
    'palette.preset.sunset': '落日',
    'palette.preset.forest': '森林',
    'palette.preset.candy': '糖果',
    'palette.preset.mono': '单色',
    'palette.slot.background': '背景',
    'palette.slot.primary': '主色',
    'palette.slot.secondary': '辅色',
    'palette.slot.accent': '强调色',
    'overlay.skip': '跳过 · Esc',
    'overlay.loading': '正在下潜…',
    'boot.phase': '正在唤醒工作区',
    'boot.waking': '工作区即将就绪…',
    'overlay.hint': '按 Esc 或点击跳过',
    'overlay.phase': '阶段',
  },
  en: {
    'panel.title': 'Deep-sea intro',
    'panel.subtitle': 'Replaces the DSH boot panel and plays the full opening, even after the workspace is ready.',
    'panel.live': 'Live preview',
    'panel.still': 'Still frame',
    'panel.liveHint': 'Move the pointer to disturb the particles; this is the real renderer, not a recording.',
    'panel.gallery': 'Demo recordings',
    'panel.galleryHint': 'Four classics, four Signature reimaginings and four original Origin creations, captured frame by frame from the real renderers.',
    'panel.play': 'Play',
    'panel.setDefault': 'Set default',
    'panel.active': 'Default',
    'panel.coldStart': 'Launch animation',
    'panel.bootNote': 'The launch opening always plays in full before revealing the workspace. A static poster is used only when reduced motion is explicitly always on.',
    'panel.reducedMotion': 'Reduced motion',
    'panel.reducedAuto': 'Follow system',
    'panel.reducedOn': 'Always on',
    'panel.reducedOff': 'Always off',
    'panel.density': 'Particle density',
    'panel.skipHint': 'During launch, Esc or click skips straight into the workspace.',
    'panel.previewUnavailable': 'Recording not captured yet',
    'panel.previewUnavailableHint': 'Run pnpm preview:capture to record the real render.',
    'panel.mode': 'Mode',
    'palette.title': 'Animation palette',
    'palette.hint': 'Choose a preset or four custom colours for this animation, shared by preview, launch and manual playback.',
    'palette.presets': 'Palette presets',
    'palette.custom': 'Custom',
    'palette.customColors': 'Custom colours',
    'palette.colorPicker': 'colour picker',
    'palette.hexHint': 'Enter #RGB or #RRGGBB, then press Enter or leave the field. Invalid values are restored.',
    'palette.reset': 'Reset this animation to its original colours',
    'palette.preset.original': 'Original',
    'palette.preset.ocean': 'Ocean',
    'palette.preset.violet': 'Violet',
    'palette.preset.sunset': 'Sunset',
    'palette.preset.forest': 'Forest',
    'palette.preset.candy': 'Candy',
    'palette.preset.mono': 'Mono',
    'palette.slot.background': 'Background',
    'palette.slot.primary': 'Primary',
    'palette.slot.secondary': 'Secondary',
    'palette.slot.accent': 'Accent',
    'overlay.skip': 'Skip · Esc',
    'overlay.loading': 'Descending…',
    'boot.phase': 'Waking the workspace',
    'boot.waking': 'Workspace almost ready…',
    'overlay.hint': 'Esc or click to skip',
    'overlay.phase': 'Phase',
  },
};

export function detectLocale() {
  try {
    const lang = (typeof document !== 'undefined' && document.documentElement.lang) || '';
    if (lang) return lang.toLowerCase().startsWith('zh') ? 'zh-CN' : 'en';
    const nav = typeof navigator !== 'undefined' ? navigator.language || '' : '';
    return nav.toLowerCase().startsWith('zh') ? 'zh-CN' : 'en';
  } catch {
    return 'zh-CN';
  }
}

export function translate(key, locale = detectLocale()) {
  const dict = DICTS[locale] || DICTS['zh-CN'];
  return dict[key] ?? DICTS.en[key] ?? key;
}

/** Bind once for the lifetime of a panel instance. */
export function createTranslator(locale) {
  const active = locale || detectLocale();
  return (key) => translate(key, active);
}