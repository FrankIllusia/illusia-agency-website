#!/usr/bin/env node
/* ── Re-encode the scroll-sequence frames to WebP ────────────────────────────
   LogoParallax scrubs a 358-frame flipbook through a canvas. At ~51KB per
   JPEG that is ~18MB — more than every other asset on the homepage put
   together, and the single largest thing a visitor downloads.

   WebP at q80 is visually indistinguishable once the frame is drawn
   cover-fit to a canvas, and lands about a third smaller. Frame count and
   dimensions are untouched, so the animation is unchanged.

   Run: node scripts/optimize-frames.mjs [--dry]
   Originals are copied to .image-originals/ (gitignored) first.
──────────────────────────────────────────────────────────────────────────── */

import sharp from 'sharp';
import { readdir, mkdir, copyFile, stat, unlink } from 'node:fs/promises';
import { join } from 'node:path';

const DRY = process.argv.includes('--dry');
const DIR = 'public/images/blade-frames';
const BACKUP = join('.image-originals', DIR);

const frames = (await readdir(DIR)).filter(f => f.endsWith('.jpg')).sort();
if (!frames.length) {
  console.log('nothing to do — no .jpg frames found');
  process.exit(0);
}

if (!DRY) await mkdir(BACKUP, { recursive: true });

let before = 0;
let after = 0;

for (const name of frames) {
  const src = join(DIR, name);
  before += (await stat(src)).size;

  const buf = await sharp(src).webp({ quality: 80, effort: 5 }).toBuffer();
  after += buf.length;

  if (DRY) continue;

  await copyFile(src, join(BACKUP, name));
  const { writeFile } = await import('node:fs/promises');
  await writeFile(src.replace(/\.jpg$/, '.webp'), buf);
  await unlink(src);
}

const mb = n => `${(n / 1024 / 1024).toFixed(1)}MB`;
console.log(
  `${DRY ? 'would re-encode' : 're-encoded'} ${frames.length} frames: ${mb(before)} → ${mb(after)} ` +
  `(${Math.round((1 - after / before) * 100)}% smaller)`
);
if (!DRY) console.log(`originals kept in ${BACKUP}/ — remember to switch the extension in LogoParallax.tsx`);
