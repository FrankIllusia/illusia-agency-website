#!/usr/bin/env node
/* ── public/og-image.jpg ─────────────────────────────────────────────────────
   og:image and twitter:image pointed at /og-image.jpg, which 404'd — every
   link shared to LinkedIn, iMessage or Slack previewed with no image at all.

   Composites a work still, a dark scrim and the wordmark into the 1200×630
   card the platforms expect. Re-run after changing the source still:
     node scripts/build-og-image.mjs
──────────────────────────────────────────────────────────────────────────── */

import sharp from 'sharp';

const W = 1200;
const H = 630;
// A clean product/city frame rather than a premiere still: the share card
// appears on every page, and a red-carpet shot centres identifiable talent
// whose likeness Illusia does not control.
const STILL = 'public/images/work/hamilton-thumb.jpg';
const LOGO = 'public/images/illusia-logo.png';
const OUT = 'public/og-image.jpg';

// Darkened toward the bottom so the wordmark and strapline stay legible over
// whatever the still happens to be.
const scrim = Buffer.from(
  `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
     <defs>
       <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
         <stop offset="0%"  stop-color="#000" stop-opacity="0.35"/>
         <stop offset="45%" stop-color="#000" stop-opacity="0.55"/>
         <stop offset="100%" stop-color="#000" stop-opacity="0.92"/>
       </linearGradient>
     </defs>
     <rect width="${W}" height="${H}" fill="url(#g)"/>
   </svg>`
);

const caption = Buffer.from(
  `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
     <text x="64" y="520" font-family="Helvetica, Arial, sans-serif" font-size="40"
           font-weight="700" fill="#ffffff" letter-spacing="-1">
       Social-First Content Production
     </text>
     <text x="64" y="568" font-family="Helvetica, Arial, sans-serif" font-size="24"
           font-weight="500" fill="#ffffff" opacity="0.72" letter-spacing="2.2">
       HOWELL, NJ · NEW YORK CITY · NATIONWIDE
     </text>
   </svg>`
);

const logo = await sharp(LOGO).resize({ height: 72 }).png().toBuffer();

const info = await sharp(STILL)
  .resize(W, H, { fit: 'cover', position: 'centre' })
  .composite([
    { input: scrim, top: 0, left: 0 },
    { input: logo, top: 56, left: 64 },
    { input: caption, top: 0, left: 0 },
  ])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(OUT);

console.log(`${OUT}  ${info.width}×${info.height}  ${Math.round(info.size / 1024)}KB`);
