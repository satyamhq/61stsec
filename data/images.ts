// ============================================================
// 61st Sec — Image Manifest (IMG-01 through IMG-50)
// Wordmark-only brand SVGs & photorealistic 500 ml tallboy assets.
// ============================================================

export interface ImageAsset {
  id: string;
  src: string;
  alt: string;
  mobileSrc?: string;
}

export const IMAGES = {
  IMG_01: {
    id: 'IMG-01',
    src: '/assets/logo/logo-black-on-light.svg',
    alt: '61st Sec gothic black wordmark logo',
  },
  LOGO_GOLD_BLACK: {
    id: 'LOGO-GOLD-ON-BLACK',
    src: '/assets/logo/logo-gold-on-black.svg',
    alt: '61st Sec gothic gold wordmark logo on black',
  },
  LOGO_BLACK_LIGHT: {
    id: 'LOGO-BLACK-ON-LIGHT',
    src: '/assets/logo/logo-black-on-light.svg',
    alt: '61st Sec gothic black wordmark logo',
  },
  LOGO_WHITE: {
    id: 'LOGO-WHITE',
    src: '/assets/logo/logo-white.svg',
    alt: '61st Sec gothic white wordmark logo',
  },
  LOGO_STACKED: {
    id: 'LOGO-STACKED',
    src: '/assets/logo/logo-stacked.svg',
    alt: '61st Sec stacked two-line gothic wordmark logo',
  },
  WORDMARK_SVG: {
    id: 'WORDMARK-SVG',
    src: '/assets/logo/wordmark-only.svg',
    alt: '61st Sec custom blackletter gothic wordmark',
  },
  IMG_02: {
    id: 'IMG-02',
    src: '/images/img-02-wordmark-black.webp',
    alt: '61st Sec gothic gold wordmark centered on black background for non-alcoholic beer',
  },
  IMG_03: {
    id: 'IMG-03',
    src: '/images/img-03-monogram-61.webp',
    alt: '61st Sec typographic gold 61 monogram in a black octagonal seal',
  },
  IMG_04: {
    id: 'IMG-04',
    src: '/images/img-04-og-share.webp',
    alt: '61st Sec Original, Red, and Frost 0.0% non-alcoholic beer tallboy cans',
  },
  IMG_05: {
    id: 'IMG-05',
    src: '/images/img-05-can-original-front.webp',
    alt: '61st Original non-alcoholic beer tallboy can front render in matte black and gold',
  },
  IMG_06: {
    id: 'IMG-06',
    src: '/images/img-06-can-red-front.webp',
    alt: '61st Red non-alcoholic beer tallboy can front render in deep crimson and gold',
  },
  IMG_07: {
    id: 'IMG-07',
    src: '/images/img-07-can-frost-front.webp',
    alt: '61st Frost non-alcoholic beer tallboy can front render in ice teal and brushed silver',
  },
  IMG_20: {
    id: 'IMG-20',
    src: '/images/img-20-all-cans-lineup.webp',
    alt: 'All three 61st Sec non-alcoholic beer cans — Original, Red, and Frost — lined up in studio lighting',
  },
  IMG_21: {
    id: 'IMG-21',
    src: '/images/img-21-all-cans-lifestyle.webp',
    alt: '61st Sec Original, Red, and Frost chilled non-alcoholic beer cans under warm night lights',
  },
  IMG_22: {
    id: 'IMG-22',
    src: '/images/img-22-hero-original.webp',
    mobileSrc: '/images/img-22-hero-original-mobile.webp',
    alt: '61st Original 0.0% non-alcoholic beer matte black tallboy can in gold spotlight mist',
  },
  IMG_23: {
    id: 'IMG-23',
    src: '/images/img-23-hero-red.webp',
    alt: '61st Red 0.0% non-alcoholic beer crimson tallboy can framed by cracked ice',
  },
  IMG_24: {
    id: 'IMG-24',
    src: '/images/img-24-hero-group.webp',
    alt: '61st Frost and all three 61st Sec 0.0% non-alcoholic beer cans in cold stage fog',
  },
  IMG_25: {
    id: 'IMG-25',
    src: '/images/img-25-statement-lifestyle.webp',
    alt: 'Chilled 61st Original and 61st Red non-alcoholic beer cans lit on dark basalt',
  },
  IMG_26: {
    id: 'IMG-26',
    src: '/images/img-26-video-poster.webp',
    alt: '61st Sec 0.0% non-alcoholic beer launch film poster starring Original, Red, and Frost tallboys',
  },
  IMG_27: {
    id: 'IMG-27',
    src: '/images/img-27-join-club-signup.webp',
    alt: 'Ice-cold trio of 61st Sec non-alcoholic beer cans amidst bokeh stage glow',
  },
  IMG_28: {
    id: 'IMG-28',
    src: '/images/img-28-tile-original.webp',
    alt: '61st Original matte-black and gold non-alcoholic beer can spotlight portrait',
  },
  IMG_29: {
    id: 'IMG-29',
    src: '/images/img-29-tile-red.webp',
    alt: '61st Red deep crimson non-alcoholic beer can spotlight portrait',
  },
  IMG_30: {
    id: 'IMG-30',
    src: '/images/img-30-tile-frost.webp',
    alt: '61st Frost ice-teal non-alcoholic beer can spotlight portrait',
  },
  IMG_31: {
    id: 'IMG-31',
    src: '/images/img-31-sustainability-banner.webp',
    alt: 'Recyclable aluminium 61st Sec non-alcoholic beer tallboy cans in dark industrial lighting',
  },
  IMG_32: {
    id: 'IMG-32',
    src: '/images/img-32-merch-hero.webp',
    alt: 'Heavyweight matte-black 61st Sec apparel tee alongside a chilled 61st Original non-alcoholic beer can',
  },
  IMG_33: {
    id: 'IMG-33',
    src: '/images/img-33-about-hero.webp',
    alt: '61st Sec Red, Original, and Frost non-alcoholic beer tallboy lineup under gold manifesto spotlight',
  },
  IMG_34: {
    id: 'IMG-34',
    src: '/images/img-34-about-story.webp',
    alt: 'Close-up profile of a 61st Original 500 ml aluminium non-alcoholic beer can',
  },
  IMG_35: {
    id: 'IMG-35',
    src: '/images/img-35-kill-plastic-hero.webp',
    alt: 'Aluminium 61st Sec non-alcoholic beer tallboy cans representing the Kill Plastic mission',
  },
  IMG_36: {
    id: 'IMG-36',
    src: '/images/img-36-recycling-conveyor.webp',
    alt: '61st Original and 61st Frost aluminium non-alcoholic beer cans in brushed steel light',
  },
  IMG_37: {
    id: 'IMG-37',
    src: '/images/img-37-club-bg.webp',
    alt: 'Dark VIP lounge spotlight with neon 61ST SEC sign and chilled non-alcoholic beer cans for The 61st Club',
  },
  IMG_38: {
    id: 'IMG-38',
    src: '/images/img-38-timewaster-hero.webp',
    alt: '61st Original and 61st Red non-alcoholic beer cans lit for the Timewaster archive',
  },
  IMG_45: {
    id: 'IMG-45',
    src: '/images/img-45-careers-hero.webp',
    alt: 'All three 61st Sec 0.0% non-alcoholic beer cans arranged for the Careers studio banner',
  },
  IMG_46: {
    id: 'IMG-46',
    src: '/images/img-46-wholesale-banner.webp',
    alt: '61st Sec Original, Red, and Frost non-alcoholic beer cans lined across a dark bar surface',
  },
  IMG_47: {
    id: 'IMG-47',
    src: '/images/img-47-gift-card.webp',
    alt: 'Matte-black 61st Sec 0.0% non-alcoholic beer gift card design in gold',
  },
  IMG_48: {
    id: 'IMG-48',
    src: '/images/img-48-404-spilled-can.webp',
    alt: 'Tipped 61st Original 0.0% non-alcoholic beer can on obsidian concrete for 404 page',
  },
  IMG_49: {
    id: 'IMG-49',
    src: '/images/img-49-email-popup.webp',
    alt: 'Studio portrait of 61st Original 0.0% non-alcoholic beer tallboy can',
  },
  IMG_50: {
    id: 'IMG-50',
    src: '/images/img-50-launch-sold-out.webp',
    alt: 'All three 61st Sec non-alcoholic beer cans behind a velvet barrier for Batch 1 Out of Stock alert',
  },
} as const;
