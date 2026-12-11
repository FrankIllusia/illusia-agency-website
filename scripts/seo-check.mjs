#!/usr/bin/env node
/* ── SEO check (SL-014) ──────────────────────────────────────────────────────
   Fetches every URL in the sitemap and asserts the rules the sitelinks brief
   sets. Exits non-zero on any failure so it can gate a deploy.

   Usage: node scripts/seo-check.mjs [origin]
          node scripts/seo-check.mjs http://localhost:3311
──────────────────────────────────────────────────────────────────────────── */

import { readFileSync } from 'node:fs';

const ORIGIN = (process.argv[2] || 'https://illusiaagency.com').replace(/\/$/, '');

/* Read the headcount out of lib/site.ts rather than restating it here: this
   check exists to catch the schema drifting from the roster, and it cannot do
   that if it carries its own copy of the number. */
const TEAM_SIZE = Number(
  readFileSync(new URL('../lib/site.ts', import.meta.url), 'utf8').match(
    /export const TEAM_SIZE = (\d+)/
  )?.[1]
);
if (!TEAM_SIZE) {
  console.error('seo-check: could not read TEAM_SIZE from lib/site.ts');
  process.exit(2);
}
const TABS = ['/work', '/services', '/about', '/team', '/contact'];

const pick = (html, re) => (html.match(re) || [])[1]?.trim();
const decode = s =>
  (s || '')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&nbsp;/g, ' ');

const failures = [];
const fail = (url, msg) => failures.push(`${url}: ${msg}`);

const sitemapXml = await (await fetch(`${ORIGIN}/sitemap.xml`)).text();
/* The sitemap always carries absolute production URLs. When checking a
   preview or localhost, rebase each onto the origin under test — otherwise
   this silently audits the live site instead. `canonical` is still compared
   against the production URL, which is what it should always be. */
const urls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const toOrigin = u => ORIGIN + new URL(u).pathname;
if (!urls.length) {
  console.error('no <loc> entries in sitemap.xml');
  process.exit(1);
}

console.log(`SEO check — ${ORIGIN} — ${urls.length} URLs from sitemap\n`);

for (const url of urls) {
  const res = await fetch(toOrigin(url), { redirect: 'manual' });
  const path = new URL(url).pathname;

  if (res.status !== 200) {
    fail(path, `status ${res.status} (sitemap URLs must be 200, not redirects)`);
    continue;
  }
  const html = await res.text();

  const title = decode(pick(html, /<title>([^<]*)<\/title>/));
  const desc = decode(pick(html, /<meta name="description" content="([^"]*)"/));
  const canonical = pick(html, /<link rel="canonical" href="([^"]*)"/);
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)]
    .map(m => decode(m[1].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim());
  const ld = (html.match(/application\/ld\+json/g) || []).length;
  const ogUrl = pick(html, /<meta property="og:url" content="([^"]*)"/);

  if (!title) fail(path, 'no <title>');
  else if (title.length > 60) fail(path, `title ${title.length} chars (max 60): "${title}"`);

  if (!desc) fail(path, 'no meta description');
  else if (desc.length < 145 || desc.length > 160)
    fail(path, `description ${desc.length} chars (want 145-160)`);

  if (h1s.length !== 1) fail(path, `${h1s.length} <h1> tags (want exactly 1)`);
  if (canonical !== url) fail(path, `canonical "${canonical}" != sitemap loc "${url}"`);
  if (ogUrl && ogUrl !== canonical) fail(path, `og:url "${ogUrl}" != canonical "${canonical}"`);
  if (/<meta name="robots"[^>]*noindex/i.test(html)) fail(path, 'noindex page is in the sitemap');
  if (res.headers.get('x-robots-tag')?.includes('noindex'))
    fail(path, 'X-Robots-Tag noindex but listed in sitemap');

  // No X/Twitter: Illusia has no profile there (Parker, 2026-12-03)
  if (/twitter:site|twitter:creator/i.test(html)) fail(path, 'has twitter:site/creator');
  if (/x\.com\/illusia|twitter\.com\/illusia/i.test(html)) fail(path, 'links an X/Twitter profile');
  if (!/twitter:card/i.test(html)) fail(path, 'missing twitter:card');

  // Team size
  const emp = pick(html, /"numberOfEmployees":\{[^}]*"value":(\d+)/);
  if (emp && emp !== String(TEAM_SIZE)) fail(path, `numberOfEmployees ${emp} (want ${TEAM_SIZE})`);
  /* Any headcount stated in visible copy has to be the real one. Written
     generically rather than as a blocklist of last year's wrong number: when
     the roster grows, the only thing that should need editing is TEAM_SIZE. */
  for (const m of html.matchAll(/(\d+)[\s-]person/gi)) {
    if (m[1] !== String(TEAM_SIZE)) fail(path, `copy says ${m[1]}-person (want ${TEAM_SIZE})`);
  }

  // Nav: real links, no fragments
  const hrefs = [...html.matchAll(/href="(\/[^"#]*)"/g)].map(m => m[1]);
  const missing = TABS.filter(t => !hrefs.includes(t));
  if (missing.length) fail(path, `no link to ${missing.join(', ')}`);
  const fragNav = [...html.matchAll(/href="\/#(work|services|about|contact)"/g)];
  if (fragNav.length) fail(path, `${fragNav.length} nav links still use /#fragments`);

  console.log(
    `  ${path.padEnd(11)} ${String(res.status)}  t=${String(title.length).padStart(2)}  ` +
    `d=${String(desc.length).padStart(3)}  h1=${h1s.length}  ld=${ld}  ` +
    `tabs=${TABS.length - missing.length}/${TABS.length}`
  );
  console.log(`              h1: ${h1s[0] ?? '—'}`);
}

console.log('');
if (failures.length) {
  console.error(`FAILED (${failures.length}):`);
  for (const f of failures) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log(`PASS — ${urls.length} URLs, all checks green`);
