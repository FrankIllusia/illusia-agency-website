#!/usr/bin/env node
/* ── Re-encode the homepage's oversized raster assets ────────────────────────
   The homepage shipped ~45MB of images, almost all of it in five files that
   are only ever displayed a few hundred pixels wide. predator-thumb.png alone
   was 32MB. This rewrites each one in place at display resolution.

   Run: node scripts/optimize-images.mjs [--dry]

   Originals are copied to .image-originals/ (gitignored) before anything is
   overwritten, so a bad crop is one `cp` away from being undone.
──────────────────────────────────────────────────────────────────────────── */

import sharp from 'sharp';
import { mkdir, copyFile, stat, rename } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join, basename } from 'node:path';

const DRY = process.argv.includes('--dry');
const BACKUP = '.image-originals';

/* Each entry is sized for the largest box the asset ever occupies, times a
   2x allowance for retina — not for the source resolution. `fit: inside`
   never upscales, so an already-small file is left alone. */
const TARGETS = [
  // 16:9 work thumbnails — a full-width card is at most ~1400px.
  { file: 'public/images/work/predator-thumb.png', width: 1600, format: 'jpeg' },
  { file: 'public/images/work/joby.png',           width: 1600, format: 'jpeg' },
  { file: 'public/images/work/rove-thumb.png',     width: 1600, format: 'jpeg' },
  { file: 'public/images/work/ig-thumb-1.png',     width: 1600, format: 'jpeg' },
  // AI reel posters — 9:16 cards in a grid, ~600px wide at most.
  { file: 'public/images/ai/miami-swim-thumb.png', width: 1200, format: 'jpeg' },
  { file: 'public/images/ai/aegean-thumb.jpg',     width: 1200, format: 'jpeg' },
  { file: 'public/images/ai/f4-thumb.jpg',         width: 1200, format: 'jpeg' },
  { file: 'public/images/ai/lifetime-thumb.jpg',   width: 1200, format: 'jpeg' },
  { file: 'public/images/ai/garmany-thumb.png',    width: 1200, format: 'jpeg' },
  { file: 'public/images/ai/carmelo-thumb.png',    width: 1200, format: 'jpeg' },
  { file: 'public/images/ai/madison-thumb.jpg',    width: 1200, format: 'jpeg' },
];

const kb = n => `${Math.round(n / 1024)}KB`;

let before = 0;
let after = 0;

for (const t of TARGETS) {
  if (!existsSync(t.file)) {
    console.log(`skip   ${t.file} (missing)`);
    continue;
  }
  const src = await stat(t.file);
  before += src.size;

  // PNG photographs are the whole problem: a 32MB lossless screenshot of a
  // red carpet. Every one of these carries an alpha channel that is fully
  // opaque, so flatten on `isOpaque` rather than `hasAlpha` — otherwise an
  // unused channel keeps a photograph locked in PNG at 5x the size.
  const { isOpaque } = await sharp(t.file).stats();
  const toJpeg = t.format === 'jpeg' && isOpaque;
  const outPath = toJpeg ? t.file.replace(/\.png$/i, '.jpg') : t.file;

  const pipeline = sharp(t.file)
    .resize({ width: t.width, withoutEnlargement: true })
    .rotate(); // honour EXIF before stripping it

  const encoded = toJpeg || /\.jpe?g$/i.test(outPath)
    ? pipeline.jpeg({ quality: 78, mozjpeg: true })
    : pipeline.png({ compressionLevel: 9, palette: true });

  if (DRY) {
    const buf = await encoded.toBuffer();
    after += buf.length;
    console.log(`would  ${t.file} ${kb(src.size)} → ${kb(buf.length)}${outPath !== t.file ? ` (as ${basename(outPath)})` : ''}`);
    continue;
  }

  await mkdir(dirname(join(BACKUP, t.file)), { recursive: true });
  await copyFile(t.file, join(BACKUP, t.file));

  const tmp = `${outPath}.tmp`;
  await encoded.toFile(tmp);
  await rename(tmp, outPath);

  const out = await stat(outPath);
  after += out.size;
  console.log(`ok     ${t.file} ${kb(src.size)} → ${kb(out.size)}${outPath !== t.file ? ` (now ${basename(outPath)})` : ''}`);
}

console.log(`\ntotal  ${kb(before)} → ${kb(after)}  (${Math.round((1 - after / before) * 100)}% smaller)`);
if (!DRY) console.log(`originals kept in ${BACKUP}/`);
