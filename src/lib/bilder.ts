import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const datei = (src: string) => path.join(process.cwd(), 'public', src);

/** Echte Bildmaße für width/height, damit der Browser den Platz vorab reserviert. */
export async function bildmasse(src?: string): Promise<{ width?: number; height?: number }> {
  if (!src || !src.startsWith('/')) return {};
  try {
    const { width, height } = await sharp(datei(src)).metadata();
    return { width, height };
  } catch {
    return {};
  }
}

/** Kleine Vorschau aus public/images/vorschau/; gibt es keine, wird das Originalbild verwendet. */
export function vorschaubild(src: string): string {
  const klein = src.replace(/^\/images\//, '/images/vorschau/').replace(/\.\w+$/, '.webp');
  return fs.existsSync(datei(klein)) ? klein : src;
}
