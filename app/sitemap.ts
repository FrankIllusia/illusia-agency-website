import type { MetadataRoute } from 'next';
import { execFileSync } from 'node:child_process';
import { PAGES, canonicalFor, type PageKey } from '@/lib/seo';

/* Indexable routes only. Private decks carry X-Robots-Tag: noindex
   (next.config.ts) and are deliberately absent; /our-deck is the one public
   deck and stays in.

   `changefreq` and `priority` are omitted on purpose — Google ignores both. */
const ROUTES: Array<{ path: PageKey; source: string }> = [
  { path: '/', source: 'app/page.tsx' },
  { path: '/work', source: 'app/work/page.tsx' },
  { path: '/services', source: 'app/services/page.tsx' },
  { path: '/about', source: 'app/about/page.tsx' },
  { path: '/team', source: 'app/team/page.tsx' },
  { path: '/contact', source: 'app/contact/page.tsx' },
  { path: '/our-deck', source: 'public/our-deck/index.html' },
  { path: '/services/event-video-production', source: 'app/services/event-video-production/page.tsx' },
  { path: '/services/social-media-content', source: 'app/services/social-media-content/page.tsx' },
  { path: '/services/white-label-agency-production', source: 'app/services/white-label-agency-production/page.tsx' },
  { path: '/new-jersey-video-production', source: 'app/new-jersey-video-production/page.tsx' },
  { path: '/nyc-video-production', source: 'app/nyc-video-production/page.tsx' },
  { path: '/faq', source: 'app/faq/page.tsx' },
  { path: '/social-first-content', source: 'app/social-first-content/page.tsx' },
  { path: '/content-creation-agency-nyc', source: 'app/content-creation-agency-nyc/page.tsx' },
  { path: '/guides', source: 'app/guides/page.tsx' },
  {
    path: '/guides/how-to-choose-a-content-agency-nyc',
    source: 'app/guides/how-to-choose-a-content-agency-nyc/page.tsx',
  },
  { path: '/studio', source: 'app/studio/page.tsx' },
  {
    path: '/los-angeles-video-production',
    source: 'app/los-angeles-video-production/page.tsx',
  },
  { path: '/national-video-production', source: 'app/national-video-production/page.tsx' },
  { path: '/work/tyson-2-0-nyc-launch', source: 'app/work/tyson-2-0-nyc-launch/page.tsx' },
  {
    path: '/work/carmelo-anthony-stayme7o-brooklyn',
    source: 'app/work/carmelo-anthony-stayme7o-brooklyn/page.tsx',
  },
  { path: '/work/the-odyssey-premiere', source: 'app/work/the-odyssey-premiere/page.tsx' },
  {
    path: '/work/ready-or-not-2-premiere-bts',
    source: 'app/work/ready-or-not-2-premiere-bts/page.tsx',
  },
  {
    path: '/work/the-mummy-clipping-campaign',
    source: 'app/work/the-mummy-clipping-campaign/page.tsx',
  },
  { path: '/work/joby-project-nexus', source: 'app/work/joby-project-nexus/page.tsx' },
];

/* Real last-modified dates, from git rather than the filesystem: Vercel builds
   from a fresh clone, so every mtime is the checkout time and an mtime-based
   sitemap would claim the whole site changed on every deploy. Crawlers learn
   to ignore that. Falls back to build time if git isn't available. */
function lastCommit(path: string): Date {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', path], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (out) return new Date(out);
  } catch {
    /* no git in the build image — fall through */
  }
  return new Date();
}

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(({ path, source }) => ({
    url: canonicalFor(path),
    lastModified: lastCommit(source),
  }));
}

export const dynamic = 'force-static';
