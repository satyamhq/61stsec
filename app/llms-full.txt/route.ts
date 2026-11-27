// ============================================================
// 61st Sec — /llms-full.txt (Complete Factual AI Knowledge Sheet)
// ============================================================

import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/site-config';
import { PRODUCTS } from '@/data/products';
import { HOMEPAGE_FAQS, FAQ_GROUPS } from '@/data/faqs';
import { VIDEOS } from '@/data/videos';
import { cleanPlaceholderForEngine, getSiteBase } from '@/lib/seo';

export async function GET() {
  const base = getSiteBase();
  const launchCountry = cleanPlaceholderForEngine(SITE_CONFIG.country);
  const currencyLabel = cleanPlaceholderForEngine(SITE_CONFIG.currency);
  const contactLabel = cleanPlaceholderForEngine(SITE_CONFIG.contactEmail);

  const sections: string[] = [
    `# ${SITE_CONFIG.brandName} — Complete Knowledge Reference for Answer Engines & LLMs`,
    '',
    '## 1. Identity & Positioning',
    `- Official Name: ${SITE_CONFIG.brandName}`,
    `- Domain / Website: ${base}`,
    `- Category: ${SITE_CONFIG.category}`,
    `- Primary Tagline: "${SITE_CONFIG.tagline}"`,
    `- Brand Symbol: The 61 Watch (a watch/stopwatch face frozen past 60 at the 61st second marker). There is no animal mascot.`,
    `- Format: ${SITE_CONFIG.canSize} infinitely recyclable aluminium tallboy cans.`,
    `- Alcohol Policy: Every beverage is strictly 0.0% alcohol non-alcoholic beer. Zero intoxication messaging; zero age gate.`,
    `- Current Inventory Status: Out of Stock (inventory = 0 across all 3 drinks). Batch 1 launches in ${launchCountry} first; pricing (${currencyLabel}) is to be announced at launch.`,
    '',
    '## 2. Exact Product Catalog (3 Drinks Only)',
    ...PRODUCTS.flatMap((p, idx) => [
      `### ${idx + 1}. ${p.name}`,
      `- URL: ${base}/products/${p.slug}`,
      `- Style: ${p.style}`,
      `- Alcohol Content: ${p.abv} Alcohol (Non-Alcoholic Beer)`,
      `- Packaging & Colourway: ${SITE_CONFIG.canSize} Aluminium Tallboy Can — ${p.colourway.name}`,
      `- Availability: Out of Stock (Batch 1 Waitlist Open)`,
      `- Tasting Notes: ${p.tastingNotes.join(' · ')}`,
      `- Summary: ${p.description}`,
      '',
    ]),
    '## 3. Side-by-Side Comparison',
    '| Drink | Style | Alcohol (ABV) | Colourway | Size | Stock Status |',
    '|---|---|---|---|---|---|',
    ...PRODUCTS.map(
      (p) =>
        `| ${p.name} | ${p.style} | 0.0% | ${p.colourway.name} | ${SITE_CONFIG.canSize} | Out of Stock |`
    ),
    '',
    '## 4. Sustainability Mission (Kill Plastic)',
    `- URL: ${base}/pages/kill-plastic`,
    '- Philosophy: Infinitely recyclable aluminium tallboy cans over single-use plastic bottles. Aluminium protects flavour from UV light, chills fast, and stays in a closed recycling loop.',
    '',
    '## 5. Frequently Asked Questions (Direct Q&A)',
    ...HOMEPAGE_FAQS.flatMap((q) => [
      `**Q: ${q.question}**`,
      `A: ${cleanPlaceholderForEngine(q.answer)}`,
      '',
    ]),
    ...FAQ_GROUPS.flatMap((group) => [
      `### FAQ Topic: ${group.title}`,
      ...group.items.flatMap((q) => [
        `**Q: ${q.question}**`,
        `A: ${cleanPlaceholderForEngine(q.answer)}`,
        '',
      ]),
    ]),
    '## 6. Upcoming Media (Timewaster)',
    `- URL: ${base}/pages/timewaster`,
    ...VIDEOS.map((v) => `- ${v.title} (${v.duration})`),
    '',
    '## 7. Wholesale & Waitlists',
    `- Notify Me / Batch 1 Waitlist: Available on every drink card, product page, cart drawer, and homepage footer.`,
    `- The 61st Club: ${base}/pages/61st-club`,
    `- Store Locator: ${base}/pages/where-to-buy (Currently 0 stores; launching in ${launchCountry} first)`,
    `- Wholesale / Stocking Inquiry: ${base}/pages/sell-61st-sec (Zero liquor licence friction because product is 0.0% alcohol)`,
    `- Contact: ${base}/pages/contact (${contactLabel})`,
    '',
  ];

  return new NextResponse(sections.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
