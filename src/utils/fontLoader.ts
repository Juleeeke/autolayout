import { CustomFontEntry } from '../types/autolayout';

/**
 * Loads a local .ttf / .otf / .woff / .woff2 font file into the browser via FontFace API
 * so designers can immediately preview & export posters with their own commercial/brand fonts.
 */
export async function loadLocalFontFile(file: File): Promise<CustomFontEntry> {
  const buffer = await file.arrayBuffer();
  const baseName = file.name.replace(/\.(ttf|otf|woff2?|TTF|OTF|WOFF2?)$/, '');
  const cleanName = baseName.replace(/[^a-zA-Z0-9\u4e00-\u9fa5 _-]/g, '').trim() || 'LocalFont';
  const uniqueFamily = `AL_${cleanName.replace(/\s+/g, '_')}_${Date.now().toString(36)}`;

  const fontFace = new FontFace(uniqueFamily, buffer);
  await fontFace.load();
  document.fonts.add(fontFace);

  return {
    id: uniqueFamily,
    label: `${cleanName} (Local)`,
    family: `"${uniqueFamily}", "Noto Sans SC", sans-serif`,
  };
}
