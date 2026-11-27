// ============================================================
// 61st Sec — FAQ Data (Grouped)
// ============================================================

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqGroup {
  id: string;
  title: string;
  items: FaqItem[];
}

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    id: 'hp-faq-1',
    question: 'Is 61st Sec really alcohol-free?',
    answer:
      'Yes — 0.0% alcohol. Every can of 61st Original, 61st Red, and 61st Frost is non-alcoholic beer. Drink it at 2 pm, after the gym, at your desk, or at midnight.',
  },
  {
    id: 'hp-faq-2',
    question: 'When can I buy it?',
    answer:
      'Not yet — everything is currently Out of Stock (0 in stock). Join the Notify Me list on any drink or in the footer and we will email you the second the first batch drops.',
  },
  {
    id: 'hp-faq-3',
    question: 'Where will it be sold first?',
    answer:
      '61st Sec is launching in [[COUNTRY]] first. Join the Notify Me list to get first-batch access when stock lands.',
  },
  {
    id: 'hp-faq-4',
    question: 'Can my bar, café, gym, or shop stock it?',
    answer:
      'Yes. Head to our Sell 61st Sec wholesale page (/pages/sell-61st-sec) and submit your venue details. 0.0% alcohol fits every fridge.',
  },
  {
    id: 'hp-faq-5',
    question: 'Is there caffeine or added sugar in it?',
    answer:
      'Full nutrition and ingredient details (including caffeine/sugar figures) will be published with the first batch: [[NUTRITION / INGREDIENTS DETAILS]].',
  },
];

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: 'product-info',
    title: 'Product Info',
    items: [
      {
        id: 'pi-1',
        question: 'Is 61st Sec really 0.0% alcohol?',
        answer:
          'Yes — 0.0% alcohol. Every single can of 61st Original, 61st Red, and 61st Frost is brewed as non-alcoholic beer. 0.0% alcohol. 100% yours.',
      },
      {
        id: 'pi-2',
        question: 'Does it taste like beer?',
        answer:
          'Yes. 61st Original is a crisp lager-style non-alcoholic beer, 61st Red is an amber-red malty style, and 61st Frost is an ice-crisp wheat-style brew.',
      },
      {
        id: 'pi-3',
        question: 'What are the ingredients and nutrition facts?',
        answer:
          'Full ingredient lists and nutrition panels are being finalised for the first production run: [[NUTRITION / INGREDIENTS DETAILS]].',
      },
      {
        id: 'pi-4',
        question: 'What size are the cans?',
        answer:
          '61st Sec comes in tallboy aluminium cans (500 ml working format — final launch spec to be confirmed with Batch 1).',
      },
    ],
  },
  {
    id: 'orders',
    title: 'Orders',
    items: [
      {
        id: 'ord-1',
        question: 'When can I buy 61st Sec?',
        answer:
          'Right now everything is Out of Stock (inventory = 0). No orders can be placed yet. Enter your email in any Notify Me box to be first in line when Batch 1 drops.',
      },
      {
        id: 'ord-2',
        question: 'How much does a pack cost?',
        answer:
          'Launch pricing is not announced yet ([[PRICE]]). Subscribers on the Notify Me list will see pricing first.',
      },
    ],
  },
  {
    id: 'payments',
    title: 'Payments',
    items: [
      {
        id: 'pay-1',
        question: 'What payment methods will you accept?',
        answer:
          'Checkout is disabled until Batch 1 launches in [[COUNTRY]] ([[CURRENCY]]). Accepted payment methods will be listed at launch.',
      },
    ],
  },
  {
    id: 'shipping',
    title: 'Shipping',
    items: [
      {
        id: 'ship-1',
        question: 'Where do you ship?',
        answer:
          'We are launching in [[COUNTRY]] first. Shipping zones, timelines, and rates will go live when inventory drops.',
      },
    ],
  },
  {
    id: 'the-club',
    title: 'The Club',
    items: [
      {
        id: 'club-1',
        question: 'What is The 61st Club?',
        answer:
          'The 61st Club is getting ready. Right now it is a waitlist for early drops, first-batch access, and whatever else we build past the 60-second mark.',
      },
    ],
  },
  {
    id: 'stocking',
    title: 'Stocking 61st Sec',
    items: [
      {
        id: 'stock-1',
        question: 'How can my venue or store stock 61st Sec?',
        answer:
          'Fill out the wholesale form on /pages/sell-61st-sec. Bars, cafés, gyms, offices, and bottle shops are all welcome — 0.0% alcohol means zero liquor-licence friction.',
      },
    ],
  },
];
