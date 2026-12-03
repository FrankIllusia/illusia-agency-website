import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { DECK_REWRITES, PUBLIC_DECKS } from '../next.config';

/* Client decks (next.config.ts DECK_REWRITES, minus PUBLIC_DECKS).
   Search engines MAY crawl them: each deck answers with X-Robots-Tag: noindex
   (next.config.ts headers), and Google only obeys noindex on pages robots.txt
   lets it fetch — a Disallow could still leave a bare URL in results.
   AI crawlers stay disallowed so pricing/proposal content isn't read at all. */
const PRIVATE_DECKS = DECK_REWRITES.map(r => r.source).filter(s => !PUBLIC_DECKS.includes(s));

/* The AI crawlers and answer engines worth naming explicitly. Without an
   allow rule of their own, several of them fall back to conservative
   defaults rather than the wildcard. */
const AI_AGENTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'ClaudeBot',
  'Claude-SearchBot',
  'Google-Extended',
  'Applebot-Extended',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/'] },
      // Bing is a search engine: like Google it may fetch the decks to see their noindex.
      { userAgent: 'Bingbot', allow: '/', disallow: ['/api/'] },
      { userAgent: AI_AGENTS, allow: '/', disallow: [...PRIVATE_DECKS, '/api/'] },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
