// ============================================================
// 61st Sec — Server-Only Open Items Registry (Never Imported by Client/Routes)
// Tracks unconfirmed owner inputs without shipping [[...]] tokens to browsers.
// ============================================================

export const SERVER_OPEN_ITEMS = {
  AMAZON_URLS_PER_FLAVOUR: '[[AMAZON_URL]]',
  ENERGY_AND_MERCH_PRICES: '[[PRICE]]',
  SUBSCRIBE_DISCOUNT: '[[SUBSCRIBE_DISCOUNT]]',
  NUTRITION_TABLES: '[[NUTRITION]]',
  FREE_SHIPPING_THRESHOLD: '[[FREE_SHIPPING_THRESHOLD]]',
} as const;
