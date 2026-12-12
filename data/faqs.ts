// ============================================================
// 61st Sec — FAQ & AEO Q&A Pairs (§1 & §12)
// Every answer uses ONLY verified §1 brand facts or directs to drink@61stsec.com.
// ============================================================

import { SITE_CONFIG } from '@/lib/site-config';

export interface FaqItem {
  id: string;
  category: 'Product & Nutrition' | 'Caffeine & Formulation' | 'Orders & Availability';
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'what-is-61st-sec',
    category: 'Product & Nutrition',
    question: 'What is 61st Sec Sparkling Energy?',
    answer: SITE_CONFIG.sharedDescription,
  },
  {
    id: 'flavours',
    category: 'Product & Nutrition',
    question: 'What flavours does 61st Sec come in?',
    answer:
      '61st Sec Sparkling Energy comes in four 12 fl. oz. (355 ml) flavours: Blood Zero (Raspberry Cream — Limited Edition), Tropical Terror (Clean-Tasting Piña Colada Flavor), Subliminal Lime (Lemon Lime Flavors), and Orange Horror (Orange Flavor with a Hint of Orange Cream).',
  },
  {
    id: 'caffeine',
    category: 'Caffeine & Formulation',
    question: 'How much caffeine is in 61st Sec?',
    answer: `100mg of unextreme caffeine per ${SITE_CONFIG.canSize} can — roughly equal to 1 cup of coffee. ${SITE_CONFIG.caffeineNote}`,
  },
  {
    id: 'sugar-calories',
    category: 'Product & Nutrition',
    question: 'How many calories and how much sugar are in each can?',
    answer:
      'Every 12 fl. oz. (355 ml) can of 61st Sec Sparkling Energy has 5 calories and zero sugar, with no corn syrup, no aspartame, and no artificial colors or dyes.',
  },
  {
    id: 'vitamins-formulation',
    category: 'Caffeine & Formulation',
    question: 'What else is inside 61st Sec Sparkling Energy?',
    answer:
      'Each can includes Essential Vitamins + L-Theanine, boosts metabolism, and is co-formulated by Board-Certified Surgeon Dr. Darshan Shah, MD. Packaging & Formula May Vary.',
  },
  {
    id: 'kosher',
    category: 'Product & Nutrition',
    question: 'Is 61st Sec Certified Kosher?',
    answer: `Yes. All four flavours of 61st Sec Sparkling Energy are ${SITE_CONFIG.kosherNote}.`,
  },
  {
    id: 'where-to-buy',
    category: 'Orders & Availability',
    question: 'Where can I buy 61st Sec Sparkling Energy?',
    answer:
      '61st Sec is currently sold out online while we prepare for our next drop and retail launch. Join the new drop list on any product page, sign up for the Country Club waitlist, check Where To Buy, or email drink@61stsec.com.',
  },
  {
    id: 'shipping-returns',
    category: 'Orders & Availability',
    question: 'What are your shipping and merch return policies?',
    answer: `Shipping and merch returns open at launch, with full shipping rates displayed at checkout. For order, retail, or general questions, contact ${SITE_CONFIG.email}.`,
  },
];
