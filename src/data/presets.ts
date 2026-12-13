import { StylePreset, TextLibraryKey } from '../types/autolayout';

export interface FontOption {
  label: string;
  family: string;
  category: 'serif' | 'sans' | 'condensed' | 'mono' | 'script' | 'zh-serif' | 'zh-sans' | 'zh-brush';
}

export const EN_FONTS: FontOption[] = [
  { label: 'Playfair Display', family: '"Playfair Display", Georgia, serif', category: 'serif' },
  { label: 'Cormorant Garamond', family: '"Cormorant Garamond", Georgia, serif', category: 'serif' },
  { label: 'Bodoni Moda', family: '"Bodoni Moda", Georgia, serif', category: 'serif' },
  { label: 'Instrument Serif', family: '"Instrument Serif", Georgia, serif', category: 'serif' },
  { label: 'DM Serif Display', family: '"DM Serif Display", Georgia, serif', category: 'serif' },
  { label: 'Fraunces', family: '"Fraunces", Georgia, serif', category: 'serif' },
  { label: 'Syne', family: '"Syne", sans-serif', category: 'sans' },
  { label: 'Space Grotesk', family: '"Space Grotesk", sans-serif', category: 'sans' },
  { label: 'Bricolage Grotesque', family: '"Bricolage Grotesque", sans-serif', category: 'sans' },
  { label: 'Oswald', family: '"Oswald", sans-serif', category: 'condensed' },
  { label: 'Archivo Narrow', family: '"Archivo Narrow", sans-serif', category: 'condensed' },
  { label: 'Bebas Neue', family: '"Bebas Neue", sans-serif', category: 'condensed' },
  { label: 'JetBrains Mono', family: '"JetBrains Mono", monospace', category: 'mono' },
  { label: 'Space Mono', family: '"Space Mono", monospace', category: 'mono' },
  { label: 'IBM Plex Mono', family: '"IBM Plex Mono", monospace', category: 'mono' },
  { label: 'Courier Prime', family: '"Courier Prime", monospace', category: 'mono' },
];

export const ZH_FONTS: FontOption[] = [
  { label: 'Noto Serif SC · 思源宋体', family: '"Noto Serif SC", "Songti SC", serif', category: 'zh-serif' },
  { label: 'Noto Sans SC · 思源黑体', family: '"Noto Sans SC", "PingFang SC", sans-serif', category: 'zh-sans' },
  { label: 'ZCOOL XiaoWei · 站酷小薇', family: '"ZCOOL XiaoWei", "Noto Serif SC", serif', category: 'zh-serif' },
  { label: 'Ma Shan Zheng · 马善政楷', family: '"Ma Shan Zheng", "Kaiti SC", cursive', category: 'zh-brush' },
  { label: 'Long Cang · 龙藏体', family: '"Long Cang", "Kaiti SC", cursive', category: 'zh-brush' },
];

export const ALL_FONTS: FontOption[] = [...EN_FONTS, ...ZH_FONTS];

const F = {
  playfair: '"Playfair Display", "Noto Serif SC", serif',
  cormorant: '"Cormorant Garamond", "Noto Serif SC", serif',
  bodoni: '"Bodoni Moda", "Noto Serif SC", serif',
  instrument: '"Instrument Serif", "Noto Serif SC", serif',
  dmSerif: '"DM Serif Display", "Noto Serif SC", serif',
  fraunces: '"Fraunces", "Noto Serif SC", serif',
  syne: '"Syne", "Noto Sans SC", sans-serif',
  spaceGrotesk: '"Space Grotesk", "Noto Sans SC", sans-serif',
  bricolage: '"Bricolage Grotesque", "Noto Sans SC", sans-serif',
  oswald: '"Oswald", "Noto Sans SC", sans-serif',
  archivo: '"Archivo Narrow", "Noto Sans SC", sans-serif',
  bebas: '"Bebas Neue", "Noto Sans SC", sans-serif',
  jetbrains: '"JetBrains Mono", "Noto Sans SC", monospace',
  spaceMono: '"Space Mono", "Noto Sans SC", monospace',
  ibmMono: '"IBM Plex Mono", "Noto Sans SC", monospace',
  courier: '"Courier Prime", "Noto Serif SC", monospace',
  notoSerifSC: '"Noto Serif SC", "Cormorant Garamond", serif',
  notoSansSC: '"Noto Sans SC", "Space Grotesk", sans-serif',
  xiaowei: '"ZCOOL XiaoWei", "Noto Serif SC", serif',
  mashan: '"Ma Shan Zheng", "Noto Serif SC", cursive',
  longcang: '"Long Cang", "Noto Serif SC", cursive',
};

export const ENGLISH_PRESETS: StylePreset[] = [
  { id: 'en-eleg-serif', name: 'Eleg Serif', lang: 'en', displayFont: F.playfair, displayWeight: 500, supportFont: F.cormorant, supportWeight: 400, supportItalic: true, metaFont: F.ibmMono, preferredToneId: 'terracotta-red', gridModeHint: 'orthogonal' },
  { id: 'en-mag-serif', name: 'Mag. Serif', lang: 'en', displayFont: F.bodoni, displayWeight: 600, supportFont: F.spaceGrotesk, supportWeight: 300, metaFont: F.ibmMono, preferredToneId: 'dusty-lavender', gridModeHint: 'non-orthogonal' },
  { id: 'en-heavy-sans', name: 'Heavy Sans', lang: 'en', displayFont: F.syne, displayWeight: 800, displayCase: 'upper', displayTracking: -0.03, supportFont: F.spaceGrotesk, supportWeight: 400, metaFont: F.jetbrains, preferredToneId: 'obsidian', gridModeHint: 'orthogonal' },
  { id: 'en-institute', name: 'Institute', lang: 'en', displayFont: F.spaceGrotesk, displayWeight: 500, displayTracking: -0.02, supportFont: F.ibmMono, supportWeight: 400, metaFont: F.ibmMono, preferredToneId: 'paper-white', gridModeHint: 'orthogonal' },
  { id: 'en-tech-mono', name: 'Tech Mono', lang: 'en', displayFont: F.jetbrains, displayWeight: 400, displayTracking: -0.02, supportFont: F.spaceGrotesk, supportWeight: 300, metaFont: F.jetbrains, preferredToneId: 'forest-moss', gridModeHint: 'non-orthogonal' },
  { id: 'en-structural', name: 'Structural', lang: 'en', displayFont: F.bricolage, displayWeight: 700, displayTracking: -0.03, supportFont: F.spaceMono, supportWeight: 400, metaFont: F.spaceMono, preferredToneId: 'charcoal-ink', gridModeHint: 'orthogonal' },
  { id: 'en-condensed', name: 'Condensed', lang: 'en', displayFont: F.oswald, displayWeight: 600, displayCase: 'upper', displayLeading: 0.96, supportFont: F.archivo, supportWeight: 400, metaFont: F.ibmMono, preferredToneId: 'charcoal-ink', gridModeHint: 'orthogonal' },
  { id: 'en-geo-modern', name: 'Geo Modern', lang: 'en', displayFont: F.spaceGrotesk, displayWeight: 700, displayTracking: -0.04, supportFont: F.bricolage, supportWeight: 300, metaFont: F.jetbrains, preferredToneId: 'cobalt-ink', gridModeHint: 'math-curve' },
  { id: 'en-sharp-disp', name: 'Sharp Disp', lang: 'en', displayFont: F.bebas, displayWeight: 400, displayCase: 'upper', displayTracking: 0.04, displayLeading: 0.92, supportFont: F.spaceGrotesk, supportWeight: 400, metaFont: F.ibmMono, preferredToneId: 'obsidian', gridModeHint: 'non-orthogonal' },
  { id: 'en-edit-serif', name: 'Edit Serif', lang: 'en', displayFont: F.cormorant, displayWeight: 500, displayItalic: true, displayCase: 'upper', displayLeading: 0.98, supportFont: F.cormorant, supportWeight: 400, metaFont: F.ibmMono, preferredToneId: 'burnt-sienna', gridModeHint: 'math-curve' },
  { id: 'en-solid-body', name: 'Solid Body', lang: 'en', displayFont: F.bricolage, displayWeight: 800, supportFont: F.spaceGrotesk, supportWeight: 400, metaFont: F.spaceMono, preferredToneId: 'warm-ivory', gridModeHint: 'orthogonal' },
  { id: 'en-industrial', name: 'Industrial', lang: 'en', displayFont: F.archivo, displayWeight: 700, displayCase: 'upper', supportFont: F.ibmMono, supportWeight: 400, metaFont: F.jetbrains, preferredToneId: 'charcoal-ink', gridModeHint: 'orthogonal' },
  { id: 'en-var-exp', name: 'Var. Exp', lang: 'en', displayFont: F.fraunces, displayWeight: 600, displayItalic: true, supportFont: F.spaceGrotesk, supportWeight: 300, metaFont: F.ibmMono, preferredToneId: 'plum-slate', gridModeHint: 'math-curve' },
  { id: 'en-funnel-mod', name: 'Funnel Mod', lang: 'en', displayFont: F.syne, displayWeight: 700, supportFont: F.ibmMono, supportWeight: 300, metaFont: F.ibmMono, preferredToneId: 'petrol-slate', gridModeHint: 'non-orthogonal' },
  { id: 'en-corporate', name: 'Corporate', lang: 'en', displayFont: F.spaceGrotesk, displayWeight: 500, supportFont: F.spaceGrotesk, supportWeight: 300, metaFont: F.ibmMono, preferredToneId: 'paper-white', gridModeHint: 'orthogonal' },
  { id: 'en-fash-art', name: 'Fash. Art', lang: 'en', displayFont: F.bodoni, displayWeight: 400, displayItalic: true, displayTracking: 0.02, supportFont: F.cormorant, supportWeight: 300, metaFont: F.ibmMono, preferredToneId: 'obsidian', gridModeHint: 'math-curve' },
  { id: 'en-lit-serif', name: 'Lit. Serif', lang: 'en', displayFont: F.dmSerif, displayWeight: 400, displayCase: 'upper', displayLeading: 0.96, supportFont: F.cormorant, supportWeight: 500, metaFont: F.ibmMono, preferredToneId: 'paper-white', gridModeHint: 'orthogonal' },
  { id: 'en-engineer', name: 'Engineer', lang: 'en', displayFont: F.ibmMono, displayWeight: 600, displayCase: 'upper', supportFont: F.ibmMono, supportWeight: 300, metaFont: F.jetbrains, preferredToneId: 'cyan-mist', gridModeHint: 'orthogonal' },
  { id: 'en-city-post', name: 'City Post', lang: 'en', displayFont: F.oswald, displayWeight: 700, displayCase: 'upper', supportFont: F.spaceGrotesk, supportWeight: 400, metaFont: F.spaceMono, preferredToneId: 'warm-ochre', gridModeHint: 'orthogonal' },
  { id: 'en-narrow-tit', name: 'Narrow Tit', lang: 'en', displayFont: F.archivo, displayWeight: 600, displayLeading: 0.95, supportFont: F.archivo, supportWeight: 400, metaFont: F.ibmMono, preferredToneId: 'olive-sage', gridModeHint: 'non-orthogonal' },
  // Expanded English presets
  { id: 'en-news-inst', name: 'News Inst', lang: 'en', displayFont: F.playfair, displayWeight: 800, supportFont: F.cormorant, supportWeight: 500, metaFont: F.courier, preferredToneId: 'warm-ivory', gridModeHint: 'orthogonal' },
  { id: 'en-modern-brd', name: 'Modern Brd', lang: 'en', displayFont: F.syne, displayWeight: 600, displayTracking: 0.04, supportFont: F.spaceGrotesk, supportWeight: 300, metaFont: F.ibmMono, preferredToneId: 'petrol-slate', gridModeHint: 'non-orthogonal' },
  { id: 'en-readable', name: 'Readable', lang: 'en', displayFont: F.bricolage, displayWeight: 500, supportFont: F.spaceGrotesk, supportWeight: 400, metaFont: F.ibmMono, preferredToneId: 'paper-white', gridModeHint: 'orthogonal' },
  { id: 'en-class-seri', name: 'Class Seri', lang: 'en', displayFont: F.instrument, displayWeight: 400, displayLeading: 1.0, supportFont: F.cormorant, supportWeight: 400, supportItalic: true, metaFont: F.ibmMono, preferredToneId: 'warm-ivory', gridModeHint: 'orthogonal' },
  { id: 'en-ultra-wide', name: 'Ultra Wide', lang: 'en', displayFont: F.syne, displayWeight: 800, displayCase: 'upper', displayTracking: 0.08, supportFont: F.spaceMono, supportWeight: 400, metaFont: F.jetbrains, preferredToneId: 'plum-slate', gridModeHint: 'math-curve' },
  { id: 'en-refined-se', name: 'Refined Se', lang: 'en', displayFont: F.cormorant, displayWeight: 300, displayTracking: 0.04, supportFont: F.cormorant, supportWeight: 400, supportItalic: true, metaFont: F.ibmMono, preferredToneId: 'dusty-lavender', gridModeHint: 'math-curve' },
  { id: 'en-clean-mode', name: 'Clean Mode', lang: 'en', displayFont: F.spaceGrotesk, displayWeight: 300, displayTracking: -0.02, supportFont: F.ibmMono, supportWeight: 300, metaFont: F.ibmMono, preferredToneId: 'paper-white', gridModeHint: 'orthogonal' },
  { id: 'en-poster-hea', name: 'Poster Hea', lang: 'en', displayFont: F.bebas, displayWeight: 400, displayCase: 'upper', displayLeading: 0.9, supportFont: F.oswald, supportWeight: 300, metaFont: F.jetbrains, preferredToneId: 'terracotta-red', gridModeHint: 'orthogonal' },
  { id: 'en-grand-seri', name: 'Grand Seri', lang: 'en', displayFont: F.bodoni, displayWeight: 800, supportFont: F.playfair, supportWeight: 400, supportItalic: true, metaFont: F.ibmMono, preferredToneId: 'obsidian', gridModeHint: 'orthogonal' },
  { id: 'en-editorial', name: 'Editorial', lang: 'en', displayFont: F.instrument, displayWeight: 400, displayItalic: true, supportFont: F.spaceGrotesk, supportWeight: 300, metaFont: F.ibmMono, preferredToneId: 'plum-slate', gridModeHint: 'math-curve' },
  { id: 'en-wide-post', name: 'Wide Post', lang: 'en', displayFont: F.syne, displayWeight: 700, displayCase: 'upper', supportFont: F.archivo, supportWeight: 400, metaFont: F.spaceMono, preferredToneId: 'burnt-sienna', gridModeHint: 'non-orthogonal' },
  { id: 'en-modern-ser', name: 'Modern Ser', lang: 'en', displayFont: F.fraunces, displayWeight: 400, supportFont: F.spaceGrotesk, supportWeight: 400, metaFont: F.ibmMono, preferredToneId: 'forest-moss', gridModeHint: 'orthogonal' },
  { id: 'en-newspaper', name: 'Newspaper', lang: 'en', displayFont: F.dmSerif, displayWeight: 400, supportFont: F.courier, supportWeight: 400, metaFont: F.courier, preferredToneId: 'warm-ivory', gridModeHint: 'orthogonal' },
  { id: 'en-poetic-ser', name: 'Poetic Ser', lang: 'en', displayFont: F.cormorant, displayWeight: 500, displayItalic: true, supportFont: F.cormorant, supportWeight: 300, metaFont: F.ibmMono, preferredToneId: 'olive-sage', gridModeHint: 'math-curve' },
  { id: 'en-minimal-se', name: 'Minimal Se', lang: 'en', displayFont: F.instrument, displayWeight: 400, supportFont: F.ibmMono, supportWeight: 300, metaFont: F.ibmMono, preferredToneId: 'paper-white', gridModeHint: 'orthogonal' },
  { id: 'en-mono-moder', name: 'Mono Moder', lang: 'en', displayFont: F.spaceMono, displayWeight: 700, supportFont: F.spaceMono, supportWeight: 400, metaFont: F.jetbrains, preferredToneId: 'charcoal-ink', gridModeHint: 'orthogonal' },
  { id: 'en-roman-slan', name: 'Roman Slan', lang: 'en', displayFont: F.playfair, displayWeight: 600, displayItalic: true, supportFont: F.cormorant, supportWeight: 400, metaFont: F.ibmMono, preferredToneId: 'cobalt-ink', gridModeHint: 'math-curve' },
  { id: 'en-retro-px', name: 'Retro Px', lang: 'en', displayFont: F.spaceMono, displayWeight: 700, displayCase: 'upper', displayTracking: 0.06, supportFont: F.jetbrains, supportWeight: 400, metaFont: F.jetbrains, preferredToneId: 'obsidian', gridModeHint: 'orthogonal' },
  { id: 'en-typewriter', name: 'Typewriter', lang: 'en', displayFont: F.courier, displayWeight: 700, supportFont: F.courier, supportWeight: 400, supportItalic: true, metaFont: F.courier, preferredToneId: 'warm-ivory', gridModeHint: 'non-orthogonal' },
  { id: 'en-floral-ser', name: 'Floral Ser', lang: 'en', displayFont: F.fraunces, displayWeight: 300, displayItalic: true, supportFont: F.cormorant, supportWeight: 400, metaFont: F.ibmMono, preferredToneId: 'forest-moss', gridModeHint: 'math-curve' },
];

export const CHINESE_PRESETS: StylePreset[] = [
  { id: 'zh-minimal-li', name: 'Minimal Li', lang: 'zh', displayFont: F.notoSansSC, displayWeight: 300, displayTracking: 0.08, supportFont: F.notoSerifSC, supportWeight: 300, metaFont: F.ibmMono, preferredToneId: 'paper-white', gridModeHint: 'orthogonal' },
  { id: 'zh-ink-trace', name: 'Ink Trace', lang: 'zh', displayFont: F.mashan, displayWeight: 400, displayTracking: 0.06, supportFont: F.notoSerifSC, supportWeight: 400, metaFont: F.ibmMono, preferredToneId: 'warm-ivory', gridModeHint: 'math-curve', writingDirectionHint: 'vertical' },
  { id: 'zh-new-chines', name: 'New Chines', lang: 'zh', displayFont: F.notoSerifSC, displayWeight: 900, displayTracking: 0.04, supportFont: F.notoSansSC, supportWeight: 300, metaFont: F.ibmMono, preferredToneId: 'charcoal-ink', gridModeHint: 'orthogonal' },
  { id: 'zh-rationality', name: 'Rationality', lang: 'zh', displayFont: F.notoSansSC, displayWeight: 300, displayTracking: 0.06, supportFont: F.spaceGrotesk, supportWeight: 400, metaFont: F.ibmMono, preferredToneId: 'cyan-mist', gridModeHint: 'orthogonal' },
  { id: 'zh-uied-old', name: 'UI/Ed Old', lang: 'zh', displayFont: F.xiaowei, displayWeight: 400, supportFont: F.notoSerifSC, supportWeight: 300, metaFont: F.ibmMono, preferredToneId: 'paper-white', gridModeHint: 'orthogonal' },
  { id: 'zh-couplet', name: 'Couplet', lang: 'zh', displayFont: F.notoSerifSC, displayWeight: 700, displayTracking: 0.12, supportFont: F.xiaowei, supportWeight: 400, metaFont: F.ibmMono, preferredToneId: 'terracotta-red', gridModeHint: 'orthogonal', writingDirectionHint: 'vertical' },
  { id: 'zh-finelx-old', name: 'FineLx Old', lang: 'zh', displayFont: F.notoSerifSC, displayWeight: 600, displayTracking: 0.08, supportFont: F.cormorant, supportWeight: 400, supportItalic: true, metaFont: F.ibmMono, preferredToneId: 'obsidian', gridModeHint: 'math-curve' },
  { id: 'zh-clamp-brd', name: 'Clamp Brd', lang: 'zh', displayFont: F.notoSansSC, displayWeight: 900, displayTracking: -0.02, supportFont: F.notoSansSC, supportWeight: 400, metaFont: F.jetbrains, preferredToneId: 'warm-ochre', gridModeHint: 'orthogonal' },
  { id: 'zh-retro-stat', name: 'Retro Stat', lang: 'zh', displayFont: F.xiaowei, displayWeight: 400, displayTracking: 0.1, supportFont: F.courier, supportWeight: 400, metaFont: F.courier, preferredToneId: 'burnt-sienna', gridModeHint: 'non-orthogonal' },
  { id: 'zh-contempora', name: 'Contempora', lang: 'zh', displayFont: F.notoSansSC, displayWeight: 500, supportFont: F.spaceGrotesk, supportWeight: 400, metaFont: F.ibmMono, preferredToneId: 'dusty-lavender', gridModeHint: 'non-orthogonal' },
  { id: 'zh-negative-s', name: 'Negative S', lang: 'zh', displayFont: F.notoSansSC, displayWeight: 200, displayTracking: 0.14, supportFont: F.notoSansSC, supportWeight: 300, metaFont: F.ibmMono, preferredToneId: 'paper-white', gridModeHint: 'orthogonal' },
  { id: 'zh-lux-brand', name: 'Lux. Brand', lang: 'zh', displayFont: F.notoSerifSC, displayWeight: 400, displayTracking: 0.12, supportFont: F.bodoni, supportWeight: 400, supportItalic: true, metaFont: F.ibmMono, preferredToneId: 'plum-slate', gridModeHint: 'math-curve' },
  { id: 'zh-floral-nat', name: 'Floral Nat', lang: 'zh', displayFont: F.longcang, displayWeight: 400, displayTracking: 0.08, supportFont: F.notoSerifSC, supportWeight: 300, metaFont: F.ibmMono, preferredToneId: 'forest-moss', gridModeHint: 'math-curve' },
  { id: 'zh-futura', name: 'Futura', lang: 'zh', displayFont: F.notoSansSC, displayWeight: 700, displayTracking: 0.04, supportFont: F.spaceGrotesk, supportWeight: 500, metaFont: F.jetbrains, preferredToneId: 'cobalt-ink', gridModeHint: 'orthogonal' },
  { id: 'zh-typewriter', name: 'Typewriter', lang: 'zh', displayFont: F.notoSerifSC, displayWeight: 400, displayTracking: 0.06, supportFont: F.courier, supportWeight: 400, metaFont: F.courier, preferredToneId: 'warm-ivory', gridModeHint: 'orthogonal' },
  { id: 'zh-light-edit', name: 'Light Edit', lang: 'zh', displayFont: F.notoSerifSC, displayWeight: 300, displayTracking: 0.05, supportFont: F.notoSansSC, supportWeight: 300, metaFont: F.ibmMono, preferredToneId: 'paper-white', gridModeHint: 'non-orthogonal' },
  { id: 'zh-old-paper', name: 'Old Paper', lang: 'zh', displayFont: F.xiaowei, displayWeight: 400, displayTracking: 0.08, supportFont: F.notoSerifSC, supportWeight: 300, metaFont: F.ibmMono, preferredToneId: 'warm-ivory', gridModeHint: 'orthogonal' },
  { id: 'zh-jap-book', name: 'Jap. Book', lang: 'zh', displayFont: F.notoSerifSC, displayWeight: 400, displayTracking: 0.15, supportFont: F.notoSerifSC, supportWeight: 300, metaFont: F.ibmMono, preferredToneId: 'olive-sage', gridModeHint: 'orthogonal', writingDirectionHint: 'vertical' },
  { id: 'zh-round-geo', name: 'Round Geo', lang: 'zh', displayFont: F.notoSansSC, displayWeight: 500, displayTracking: 0.04, supportFont: F.bricolage, supportWeight: 400, metaFont: F.ibmMono, preferredToneId: 'petrol-slate', gridModeHint: 'math-curve' },
  { id: 'zh-modern-hei', name: 'Modern Hei', lang: 'zh', displayFont: F.notoSansSC, displayWeight: 700, displayTracking: 0.02, supportFont: F.notoSansSC, supportWeight: 300, metaFont: F.jetbrains, preferredToneId: 'charcoal-ink', gridModeHint: 'orthogonal' },
  // Expanded Chinese presets
  { id: 'zh-anc-neo', name: 'Anc. Neo', lang: 'zh', displayFont: F.mashan, displayWeight: 400, supportFont: F.xiaowei, supportWeight: 400, metaFont: F.ibmMono, preferredToneId: 'charcoal-ink', gridModeHint: 'math-curve' },
  { id: 'zh-fine-lux', name: 'Fine Lux', lang: 'zh', displayFont: F.notoSerifSC, displayWeight: 600, displayTracking: 0.1, supportFont: F.cormorant, supportWeight: 400, metaFont: F.ibmMono, preferredToneId: 'obsidian', gridModeHint: 'non-orthogonal' },
  { id: 'zh-fine-art', name: 'Fine Art', lang: 'zh', displayFont: F.xiaowei, displayWeight: 400, displayTracking: 0.12, supportFont: F.playfair, supportWeight: 400, supportItalic: true, metaFont: F.ibmMono, preferredToneId: 'plum-slate', gridModeHint: 'math-curve' },
  { id: 'zh-youth-song', name: 'Youth Song', lang: 'zh', displayFont: F.notoSerifSC, displayWeight: 400, displayTracking: 0.06, supportFont: F.notoSansSC, supportWeight: 300, metaFont: F.ibmMono, preferredToneId: 'cyan-mist', gridModeHint: 'orthogonal' },
  { id: 'zh-magazine', name: 'Magazine', lang: 'zh', displayFont: F.notoSerifSC, displayWeight: 900, supportFont: F.bodoni, supportWeight: 500, supportItalic: true, metaFont: F.ibmMono, preferredToneId: 'terracotta-red', gridModeHint: 'non-orthogonal' },
  { id: 'zh-elegance', name: 'Elegance', lang: 'zh', displayFont: F.notoSerifSC, displayWeight: 300, displayTracking: 0.1, supportFont: F.cormorant, supportWeight: 400, supportItalic: true, metaFont: F.ibmMono, preferredToneId: 'dusty-lavender', gridModeHint: 'math-curve' },
  { id: 'zh-urban', name: 'Urban', lang: 'zh', displayFont: F.notoSansSC, displayWeight: 900, supportFont: F.oswald, supportWeight: 500, metaFont: F.jetbrains, preferredToneId: 'obsidian', gridModeHint: 'orthogonal' },
  { id: 'zh-soft-femin', name: 'Soft Femin', lang: 'zh', displayFont: F.longcang, displayWeight: 400, supportFont: F.notoSerifSC, supportWeight: 300, metaFont: F.ibmMono, preferredToneId: 'warm-ivory', gridModeHint: 'math-curve' },
  { id: 'zh-japanese-m', name: 'Japanese M', lang: 'zh', displayFont: F.notoSerifSC, displayWeight: 300, displayTracking: 0.16, supportFont: F.ibmMono, supportWeight: 300, metaFont: F.ibmMono, preferredToneId: 'paper-white', gridModeHint: 'orthogonal' },
  { id: 'zh-refined-fe', name: 'Refined Fe', lang: 'zh', displayFont: F.xiaowei, displayWeight: 400, displayTracking: 0.08, supportFont: F.notoSansSC, supportWeight: 200, metaFont: F.ibmMono, preferredToneId: 'dusty-lavender', gridModeHint: 'non-orthogonal' },
  { id: 'zh-forest-ser', name: 'Forest Ser', lang: 'zh', displayFont: F.notoSerifSC, displayWeight: 600, displayTracking: 0.08, supportFont: F.notoSansSC, supportWeight: 300, metaFont: F.ibmMono, preferredToneId: 'forest-moss', gridModeHint: 'non-orthogonal' },
  { id: 'zh-oriental-r', name: 'Oriental R', lang: 'zh', displayFont: F.mashan, displayWeight: 400, displayTracking: 0.1, supportFont: F.notoSerifSC, supportWeight: 400, metaFont: F.ibmMono, preferredToneId: 'terracotta-red', gridModeHint: 'math-curve', writingDirectionHint: 'vertical' },
];

export interface CopyGroupPool {
  large: Array<{ eyebrow: string; headline: string; support: string }>;
  small: Array<{ eyebrow: string; headline: string; support: string }>;
  poetry: string[][];
}

export const TEXT_LIBRARIES: Record<Exclude<TextLibraryKey, 'custom'>, CopyGroupPool> = {
  'modern-en': {
    large: [
      { eyebrow: 'C-05', headline: 'Quiet\nGeometry', support: 'IMPRESSION ONE' },
      { eyebrow: '01 / FORM STUDY', headline: 'Nothing\nWithout\nMeasure', support: 'Counting the signatures' },
      { eyebrow: 'AUTOLAYOUT SYSTEM', headline: 'Leave\nThe\nLayout\nRoom', support: 'Structure meets chance' },
      { eyebrow: 'MEASURE · RATIO · ORDER', headline: 'NUMBERS SET PROPORTION\nTHE PAGE ANSWERS\nWITH A DIFFERENT RHYTHM', support: 'MATHEMATICAL GRID SYSTEM' },
      { eyebrow: 'EDITION 1.1', headline: 'TYPE\nMEETS\nGRID', support: 'RATIO AND SCALE' },
      { eyebrow: 'STUDIO ARCHIVE', headline: 'EXPORT\nIN\nONE\nCLICK', support: 'Mathematical Grid System' },
      { eyebrow: 'VISUAL POETICS', headline: 'MARGIN AS BREATH\nTYPE AS VOICE\nIMAGE AS PAUSE', support: 'LIGHT · SHADOW · SPACE' },
      { eyebrow: 'SERIES IV', headline: 'Every\nClick\nA\nNew\nPage', support: 'Layout as Language' },
      { eyebrow: 'FORM & SILENCE', headline: 'Sharp\nImpression', support: 'THE SINGULAR AND THE MULTIPLE' },
      { eyebrow: 'PROPORTION', headline: 'Hold\nthe Space', support: 'Where structure meets chance' },
    ],
    small: [
      { eyebrow: '02 / NOTE', headline: 'Follow\nthe\nGrain', support: 'TYPE GRID · 01' },
      { eyebrow: 'STRUCTURE & EDITORIAL SCALE', headline: 'Ink\nLines', support: 'Quiet tension' },
      { eyebrow: 'NOTE · A', headline: 'A\nPage\nIn\nProgress', support: 'Drafted by chance' },
      { eyebrow: 'MODULE 04', headline: 'STRUCTURAL\nVARIATIONS', support: 'PRESS AND KEEP' },
      { eyebrow: 'INDEX', headline: 'Form\nFollows\nthe\nMargin', support: 'INTERVAL AND MEANING' },
      { eyebrow: 'GRID LAB', headline: 'Drawn\nOrder', support: 'Keep the page' },
      { eyebrow: 'SECTION B', headline: 'A\nNEW\nGRID\nEVERY\nDRAW', support: 'AutoLayout 1.0' },
    ],
    poetry: [
      ['AutoLayout does not decide for you', 'it offers only a beginning', 'you lock what works for you', 'the next draw', 'evolves another world'],
      ['Ink opens to draw', 'order quietly reshapes the grid', 'image finds its place', 'type settles in balance', 'the page becomes itself'],
      ['Every beginning deserves margin', 'structure holds the silence', 'chance shifts the weight', 'until the eye rests'],
      ['Grid is not a cage', 'it is a listening room', 'where proportion waits', 'for a single accidental turn'],
    ],
  },
  'minimal-zh': {
    large: [
      { eyebrow: '序 · 01', headline: '版式灵\n感引擎', support: '抽一次 · 网格重排 · 偶然就到了' },
      { eyebrow: '结构研究', headline: '边距守\n住边界', support: '每一次开始，都值得被留白' },
      { eyebrow: 'AUTOLAYOUT 1.0', headline: '给版式\n一点余地', support: '在秩序中发现偶然' },
      { eyebrow: '秩序 · 比例', headline: '结构之中\n自有偶然', support: '把版式、色彩、文字交给一次抽卡' },
      { eyebrow: '视觉诗学', headline: '留白呼吸\n文字发声', support: '图片落在格上，节奏自然生发' },
      { eyebrow: '实验版式', headline: '网格重排\n瞬间成页', support: '无需从零开始，直抵构图张力' },
    ],
    small: [
      { eyebrow: '注记 01', headline: '边界说', support: '图片落在格上' },
      { eyebrow: '注记 02', headline: '版式会自己说话', support: '余白 · 尺度 · 秩序' },
      { eyebrow: '模块 · 乙', headline: '抽一次\n网格重排\n偶然就到了', support: '结构即节奏' },
      { eyebrow: '留白', headline: '让眼睛\n有处安放', support: '静默的张力' },
      { eyebrow: '尺度', headline: '字与格\n相互回应', support: 'AutoLayout Studio' },
    ],
    poetry: [
      ['版式不是束缚', '它是容纳偶然的容器', '留白守住呼吸的边界', '下一次抽取', '便是另一个世界'],
      ['墨迹落于网格', '秩序悄然重塑画面', '图片找到归属的位置', '文字在失衡与平衡间', '成为它自己'],
      ['每一次开始', '都值得被留白', '结构给予定力', '偶然赋予灵魂'],
      ['不必急于定稿', '让算法替你试错十次', '在结构与直觉之间', '留住最动人的那一帧'],
    ],
  },
  'poetic-bi': {
    large: [
      { eyebrow: 'FINDING CHANCE IN STRUCTURE', headline: '边距守\n住边界', support: 'MARGIN AS BREATH · TYPE AS VOICE' },
      { eyebrow: 'AUTOLAYOUT · 生成式版式引擎', headline: '版式灵\n感引擎', support: 'Every Click A New Page' },
      { eyebrow: '01 / 秩序与偶然', headline: 'Quiet\n留白', support: '在结构中发现偶然' },
      { eyebrow: 'EDITION · 拾壹', headline: '给版式\n一点余地', support: 'LEAVE THE LAYOUT ROOM' },
      { eyebrow: 'TYPE MEETS GRID', headline: '网格与\n直觉之间', support: 'Mathematical Grid System' },
    ],
    small: [
      { eyebrow: 'C-05', headline: 'A\nNEW\nGRID\nEVERY\nDRAW', support: '版式会自己说话' },
      { eyebrow: 'NOTE · 02', headline: '图片落在格上', support: 'Image as Pause' },
      { eyebrow: 'FORM STUDY', headline: 'Drawn\nOrder', support: '抽一次 · 偶然就到了' },
      { eyebrow: 'RHYTHM', headline: '边界说', support: 'Keep the Page' },
    ],
    poetry: [
      ['AutoLayout does not decide for you', '它只提供一个起点', '锁定你偏爱的基因', '下一次演化，便是另一个世界'],
      ['每一次开始，都值得被留白', 'Margin as Breath', 'Type as Voice', 'Image as Pause'],
      ['结构是理性的骨架', 'Chance is the quiet spark', '在秩序与偶然的交界处', '看见新的版面语言'],
    ],
  },
  'swiss-grid': {
    large: [
      { eyebrow: 'KUNSTHALLE · 2026', headline: 'SWISS\nSYSTEM\nNO. 11', support: 'OBJECTIVE TYPOGRAPHY & RATIO' },
      { eyebrow: 'ARCHIVE 04', headline: 'MODULAR\nORDER', support: 'ASYMMETRIC BALANCE STUDY' },
      { eyebrow: 'EXHIBITION', headline: 'GRID\nFORM\nSPACE', support: 'CONSTRUCTIVE GRAPHIC DESIGN' },
      { eyebrow: 'PROPORTION 1:1.618', headline: 'GOLDEN\nINTERVAL', support: 'MATHEMATICAL STRUCTURE' },
    ],
    small: [
      { eyebrow: 'SPEC 01', headline: 'COLUMN\nDIVISION', support: 'HARMONIC AXIS' },
      { eyebrow: 'SPEC 02', headline: 'NEGATIVE\nVOLUME', support: 'CONTROLLED TENSION' },
      { eyebrow: 'INDEX', headline: 'ZERO\nDECOR', support: 'PURE HIERARCHY' },
    ],
    poetry: [
      ['Typography is a two-dimensional architecture', 'based on experience and imagination', 'guided by rules and broken by intuition'],
      ['Proportion defines clarity', 'asymmetry creates vitality', 'contrast leads the eye'],
    ],
  },
};

export const UI_ACCENT_DOTS = [
  { id: 'jade', hex: '#3CE09B', label: 'AutoLayout Jade' },
  { id: 'cyan', hex: '#38BDF8', label: 'Atelier Cyan' },
  { id: 'amber', hex: '#F59E0B', label: 'Studio Amber' },
  { id: 'coral', hex: '#F46A55', label: 'Editorial Coral' },
];
