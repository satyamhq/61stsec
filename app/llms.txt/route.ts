// ============================================================
// 61st Sec — /llms.txt (LLM & AI Search Discovery Manifest)
// ============================================================

import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/site-config';
import { PRODUCTS } from '@/data/products';
import { cleanPlaceholderForEngine, getSiteBase } from '@/lib/seo';

export async function GET() {
  const base = getSiteBase();
  const launchCountry = cleanPlaceholderForEngine(SITE_CONFIG.country);

  const lines = [
    `# ${SITE_CONFIG.brandName}`,
    '',
    `> ${SITE_CONFIG.brandName} is a 0.0% alcohol non-alcoholic beer brand built on one idea: a minute has 60 seconds, and the 61st second is the extra beat you steal for yourself. Every can is brewed as alcohol-free beer (0.0% ABV) and packaged in infinitely recyclable ${SITE_CONFIG.canSize} aluminium tallboy cans.`,
    '',
    '## Core Brand Facts',
    `- Brand Name: ${SITE_CONFIG.brandName}`,
    `- Category: ${SITE_CONFIG.category}`,
    `- Tagline: ${SITE_CONFIG.tagline}`,
    `- Alcohol Content (ABV): 0.0% Alcohol (Strictly non-alcoholic; no age gate required)`,
    `- Visual Identity: Black-and-gold custom gothic wordmark and 500 ml tallboy cans (no animal mascot).`,
    `- Product Count: Exactly 3 drinks (no 4th drink or merch at launch)`,
    `- Launch Status: All 3 drinks are currently Out of Stock (0 in stock). Visitors join the Notify Me waitlist for Batch 1.`,
    `- Full Context Document: [llms-full.txt](${base}/llms-full.txt)`,
    '',
    '## The 3 Non-Alcoholic Beers',
    ...PRODUCTS.map(
      (p) =>
        `- [${p.name}](${base}/products/${p.slug}): ${p.style} — ${p.colourway.name}, 0.0% alcohol, ${SITE_CONFIG.canSize} tallboy can (Out of Stock). ${p.description}`
    ),
    '',
    '## Key Pages',
    `- [Homepage](${base}/): Featured 3 drinks hero carousel, 0.0% alcohol proof points, full lineup, and pre-launch Notify Me waitlists.`,
    `- [All Drinks Collection](${base}/collections/beverages): Overview and side-by-side comparison of 61st Original, 61st Red, and 61st Frost.`,
    `- [About & Manifesto](${base}/pages/manifesto): Brand manifesto and why 0.0% alcohol beer belongs in tallboy cans.`,
    `- [Kill Plastic](${base}/pages/kill-plastic): Environmental pledge using infinitely recyclable aluminium cans instead of plastic bottles.`,
    `- [Frequently Asked Questions](${base}/pages/faq): Answers on 0.0% alcohol, flavours, pre-launch Batch 1 availability, shipping, and wholesale.`,
    `- [Store Locator / Where to Buy](${base}/pages/where-to-buy): Pre-launch store finder (launching in ${launchCountry} first).`,
    `- [Sell 61st Sec (Wholesale)](${base}/pages/sell-61st-sec): Wholesale inquiry form for bars, cafés, gyms, offices, and bottle shops.`,
    `- [The 61st Club](${base}/pages/61st-club): Community waitlist ahead of Batch 1.`,
    `- [Timewaster Video Archive](${base}/pages/timewaster): Six upcoming 61st Sec brand films and shorts.`,
    `- [Merch Coming Soon](${base}/collections/merch-store): Pre-launch teaser; 0 merch items for sale until after Batch 1.`,
    '',
    '## Support & Legal',
    `- [Contact Us](${base}/pages/contact)`,
    `- [Careers](${base}/pages/careers)`,
    `- [Accessibility](${base}/pages/accessibility)`,
    `- [Shipping & Returns](${base}/pages/shipping-returns)`,
    `- [Refund Policy](${base}/pages/refund-policy)`,
    `- [Legal](${base}/pages/legal)`,
    `- [Privacy Policy](${base}/pages/privacy-policy)`,
    `- [Terms & Conditions](${base}/pages/terms-and-conditions)`,
    '',
  ];

  return new NextResponse(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
