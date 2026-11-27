// ============================================================
// 61st Sec — Robots.txt (Search Engines + AI Answer Engines)
// Allows Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, ClaudeBot, etc.
// ============================================================

import type { MetadataRoute } from 'next';
import { getSiteBase } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  const base = getSiteBase();

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/llms.txt', '/llms-full.txt'],
        disallow: ['/api/'],
      },
      {
        userAgent: [
          'Googlebot',
          'Google-Extended',
          'Bingbot',
          'Applebot',
          'Applebot-Extended',
          'DuckDuckBot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'GPTBot',
          'PerplexityBot',
          'Perplexity-User',
          'ClaudeBot',
          'Claude-SearchBot',
          'Anthropic-ai',
        ],
        allow: ['/', '/llms.txt', '/llms-full.txt'],
        disallow: ['/api/'],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
