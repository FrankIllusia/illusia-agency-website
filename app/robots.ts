import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

/* Client-specific pricing and proposal decks live under public/ and are
   rewritten to pretty URLs in next.config.ts. They stay out of the index:
   listed here *and* noindexed in their own <head>. Add every new one. */
const PRIVATE_DECKS = [
  '/mediaradar-pricing-deck',
  '/salesforce-deck',
  '/oakhill-deck',
  '/oakhill-campaign-deck',
  '/devon-deck',
  '/illusia-capabilities',
  '/anne-klein-ss27',
  '/selected-work',
  '/sjv',
  '/bms-examples',
  '/experiential-examples',
];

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
  'Bingbot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: [...PRIVATE_DECKS, '/api/'] },
      { userAgent: AI_AGENTS, allow: '/', disallow: [...PRIVATE_DECKS, '/api/'] },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
