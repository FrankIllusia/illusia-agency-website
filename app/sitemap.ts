import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

/* Indexable routes only — the client decks listed in robots.ts are
   deliberately absent, as are the noindex ones.

   `lastModified` is a literal per route rather than a file mtime: Vercel
   builds from a fresh clone, so every file's mtime is the checkout time and
   an mtime-based sitemap would claim the whole site changed on every deploy.
   Crawlers learn to ignore that. Bump the date here when a page's content
   actually changes. */
const ROUTES: Array<{
  path: string;
  lastModified: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  { path: '/',          lastModified: '2026-12-03', changeFrequency: 'weekly',  priority: 1.0 },
  { path: '/our-deck',  lastModified: '2026-12-03', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/team',      lastModified: '2026-12-03', changeFrequency: 'monthly', priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(({ path, lastModified, changeFrequency, priority }) => ({
    url: new URL(path, SITE.url).toString(),
    lastModified: new Date(lastModified),
    changeFrequency,
    priority,
  }));
}
