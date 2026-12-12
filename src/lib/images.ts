// Lists images in public/images/<folder>/ at build time. Files are served as-is, so GIFs stay animated.
import fs from 'node:fs';
import path from 'node:path';

const EXT = /\.(jpe?g|png|webp|avif|gif)$/i;

export type Pic = { src: string; caption: string; file: string };

export function listImages(folder: string, order: 'asc' | 'desc' = 'asc'): Pic[] {
  const dir = path.resolve('public/images', folder);
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter((f) => EXT.test(f)).sort();
  if (order === 'desc') files.reverse();
  return files.map((file) => ({
    file,
    src: `/images/${folder}/${encodeURIComponent(file)}`,
    // "02-nextech-tokyo.jpg" -> "nextech tokyo"
    caption: file.replace(EXT, '').replace(/^\d{1,3}[-_ ]+/, '').replace(/[-_]+/g, ' ').trim(),
  }));
}
