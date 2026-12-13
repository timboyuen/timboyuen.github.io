// Turns the originals in media/<album>/ into web-sized files in public/media/<album>/
// and writes src/data/generated/media.json (the list the pages read).
//
//   photos (jpg/png/webp/avif/heic) -> <name>.jpg (max 1600 px) + <name>-480.jpg thumbnail
//   GIFs                            -> <name>.mp4 looping video (needs ffmpeg) + <name>.jpg poster + thumbnail
//                                      without ffmpeg: <name>.webp animated, max 720 px
//
// Runs automatically before `npm run dev` / `npm run build`. Unchanged files are skipped.
// Files or folders whose name starts with "_" are ignored (keep private things there).
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';

const SRC = 'media';
const OUT = 'public/media';
const MANIFEST = 'src/data/generated/media.json';
const PHOTO = /\.(jpe?g|png|webp|avif|tiff?)$/i;
const HEIC = /\.(heic|heif)$/i;
const GIF = /\.gif$/i;

const hasFfmpeg = (() => {
  try { execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' }); return true; } catch { return false; }
})();

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const fresh = (out, src) => fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(src).mtimeMs;
const ffmpeg = (args) => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });

// `origin` is the original file used for the up-to-date check (differs from `input` for GIF posters).
async function photo(input, base, origin = input) {
  const full = `${base}.jpg`, thumb = `${base}-480.jpg`;
  if (!fresh(full, origin)) await sharp(input).rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true }).toFile(full);
  if (!fresh(thumb, origin)) await sharp(input).rotate().resize({ width: 480, withoutEnlargement: true }).jpeg({ quality: 72, mozjpeg: true }).toFile(thumb);
  const m = await sharp(full).metadata();
  return { type: 'image', src: full, thumb, width: m.width, height: m.height, produced: [full, thumb] };
}

async function gif(input, base) {
  if (!hasFfmpeg) {
    const out = `${base}.webp`;
    if (!fresh(out, input)) await sharp(input, { animated: true }).resize({ width: 720, withoutEnlargement: true }).webp({ quality: 70, effort: 5 }).toFile(out);
    const m = await sharp(out).metadata();
    return { type: 'image', src: out, thumb: out, width: m.width, height: m.pageHeight || m.height, produced: [out] };
  }
  const mp4 = `${base}.mp4`;
  if (!fresh(mp4, input)) {
    ffmpeg(['-i', input, '-an', '-movflags', '+faststart', '-pix_fmt', 'yuv420p',
      '-vf', "scale='trunc(min(720,iw)/2)*2':-2:flags=lanczos", '-c:v', 'libx264', '-preset', 'slow', '-crf', '26', mp4]);
  }
  const still = await photo(await sharp(input, { pages: 1 }).png().toBuffer(), base, input);
  const m = await sharp(input).metadata();
  const w = Math.min(720, m.width), h = Math.round((m.pageHeight || m.height) * (w / m.width));
  return { type: 'video', src: mp4, poster: still.src, thumb: still.thumb, width: w, height: h, produced: [mp4, ...still.produced] };
}

async function heic(input, base) {
  if (!hasFfmpeg) { console.warn(`  skip ${input}: HEIC needs ffmpeg (or convert it with tools/heic2png.bat)`); return null; }
  const tmp = path.join(os.tmpdir(), `${path.basename(base)}-${process.pid}.png`);
  ffmpeg(['-i', input, '-frames:v', '1', tmp]);
  try { return await photo(tmp, base); } finally { fs.rmSync(tmp, { force: true }); }
}

const items = [];
const keep = new Set();
if (fs.existsSync(SRC)) {
  for (const album of fs.readdirSync(SRC).sort()) {
    const dir = path.join(SRC, album);
    if (album.startsWith('_') || album.startsWith('.') || !fs.statSync(dir).isDirectory()) continue;
    fs.mkdirSync(path.join(OUT, slug(album)), { recursive: true });
    for (const file of fs.readdirSync(dir).sort()) {
      if (file.startsWith('_') || file.startsWith('.')) continue;
      const input = path.join(dir, file);
      const name = slug(file.replace(/\.[^.]+$/, ''));
      const base = path.join(OUT, slug(album), name);
      let r = null;
      try {
        if (GIF.test(file)) r = await gif(input, base);
        else if (HEIC.test(file)) r = await heic(input, base);
        else if (PHOTO.test(file)) r = await photo(input, base);
        else continue;
      } catch (e) { console.warn(`  skip ${input}: ${e.message}`); continue; }
      if (!r) continue;
      r.produced.forEach((p) => keep.add(path.resolve(p)));
      const url = (p) => p && '/' + p.replace(/\\/g, '/').replace(/^public\//, '');
      items.push({ id: `${slug(album)}/${name}`, album: slug(album), type: r.type, src: url(r.src), poster: url(r.poster), thumb: url(r.thumb), width: r.width, height: r.height });
    }
  }
}

// Remove outputs whose original was deleted or renamed.
if (fs.existsSync(OUT)) {
  for (const f of fs.readdirSync(OUT, { recursive: true })) {
    const p = path.resolve(OUT, f);
    if (fs.statSync(p).isFile() && !keep.has(p)) fs.rmSync(p);
  }
}

fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
fs.writeFileSync(MANIFEST, JSON.stringify(items, null, 2) + '\n');
console.log(`media: ${items.length} item(s) in ${OUT}${hasFfmpeg ? '' : ' (no ffmpeg: GIFs kept as animated WebP)'}`);
