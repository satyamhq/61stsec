// ============================================================
// 61st Sec — Image Manifest (IMG-01 through IMG-50)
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
    alt: '61st Sec non-alcoholic beer wordmark logo with 61 Watch icon',
  },
  LOGO_GOLD_BLACK: {
    id: 'LOGO-GOLD-ON-BLACK',
    src: '/assets/logo/logo-gold-on-black.svg',
    alt: '61st Sec gold wordmark and 61 Watch logo on black',
  },
  LOGO_BLACK_LIGHT: {
    id: 'LOGO-BLACK-ON-LIGHT',
    src: '/assets/logo/logo-black-on-light.svg',
    alt: '61st Sec black wordmark and 61 Watch logo',
  },
  LOGO_WHITE: {
    id: 'LOGO-WHITE',
    src: '/assets/logo/logo-white.svg',
    alt: '61st Sec white wordmark and 61 Watch logo',
  },
  LOGO_STACKED: {
    id: 'LOGO-STACKED',
    src: '/assets/logo/logo-stacked.svg',
    alt: '61st Sec stacked 61 Watch and gothic wordmark logo',
  },
  WATCH_SVG: {
    id: 'WATCH-SVG',
    src: '/assets/logo/watch-icon.svg',
    alt: '61st Sec 61 Watch symbol showing second hand frozen past 60 at 61',
  },
  WORDMARK_SVG: {
    id: 'WORDMARK-SVG',
    src: '/assets/logo/wordmark-only.svg',
    alt: '61st Sec custom blackletter gothic wordmark',
  },
  IMG_02: {
    id: 'IMG-02',
    src: '/images/img-02-watch-hero.webp',
    alt: 'The 61 Watch symbol for 61st Sec non-alcoholic beer showing the second hand frozen at 61',
  },
  IMG_03: {
    id: 'IMG-03',
    src: '/assets/logo/watch-icon.svg',
    alt: '61st Sec 61 Watch icon',
  },
  IMG_04: {
    id: 'IMG-04',
    src: '/images/img-04-og-share.webp',
    alt: '61st Sec Original, Red, and Frost non-alcoholic beer cans under the giant 61 Watch',
  },
  IMG_05: {
    id: 'IMG-05',
    src: '/images/img-05-can-original-front.webp',
    alt: '61st Original non-alcoholic beer tallboy can front render in matte black and gold',
  },
  IMG_06: {
    id: 'IMG-06',
    src: '/images/img-06-can-red-front.webp',
    alt: '61st Red non-alcoholic beer tallboy can front render in deep red and black',
  },
  IMG_07: {
    id: 'IMG-07',
    src: '/images/img-07-can-frost-front.webp',
    alt: '61st Frost non-alcoholic beer tallboy can front render in ice teal and silver',
  },
  IMG_20: {
    id: 'IMG-20',
    src: '/images/img-20-all-cans-lineup.webp',
    alt: 'All three 61st Sec non-alcoholic beer cans — Original, Red, and Frost — in a lineup',
  },
  IMG_21: {
    id: 'IMG-21',
    src: '/images/img-21-all-cans-lifestyle.webp',
    alt: '61st Sec Original, Red, and Frost non-alcoholic beer cans at a house gathering',
  },
  IMG_22: {
    id: 'IMG-22',
    src: '/images/img-22-hero-original.webp',
    mobileSrc: '/images/img-22-hero-original-mobile.webp',
    alt: '61st Original non-alcoholic beer tallboy can on stage in front of a giant glowing 61 Watch',
  },
  IMG_23: {
    id: 'IMG-23',
    src: '/images/img-23-hero-red.webp',
    alt: '61st Red non-alcoholic beer tallboy can smashing through cracked ice',
  },
  IMG_24: {
    id: 'IMG-24',
    src: '/images/img-24-hero-group.webp',
    alt: 'All three 61st Sec non-alcoholic beer cans charging forward under a giant 61st second street clock',
  },
  IMG_25: {
    id: 'IMG-25',
    src: '/images/img-25-statement-lifestyle.webp',
    alt: 'Concertgoer holding a 61st Sec non-alcoholic beer can and pointing at a wristwatch',
  },
  IMG_26: {
    id: 'IMG-26',
    src: '/images/img-26-video-poster.webp',
    alt: '61st Sec non-alcoholic beer film poster with the 61 Watch and all three cans',
  },
  IMG_27: {
    id: 'IMG-27',
    src: '/images/img-27-join-club-signup.webp',
    alt: 'Friends on a rooftop at night toasting with 61st Sec non-alcoholic beer cans',
  },
  IMG_28: {
    id: 'IMG-28',
    src: '/images/img-28-tile-original.webp',
    alt: '61st Original non-alcoholic beer can close-up with gold sparks and foam',
  },
  IMG_29: {
    id: 'IMG-29',
    src: '/images/img-29-tile-red.webp',
    alt: '61st Red non-alcoholic beer can close-up with deep amber-red splash',
  },
  IMG_30: {
    id: 'IMG-30',
    src: '/images/img-30-tile-frost.webp',
    alt: '61st Frost non-alcoholic beer can close-up with frost and ice',
  },
  IMG_31: {
    id: 'IMG-31',
    src: '/images/img-31-sustainability-banner.webp',
    alt: 'Mountain of crushed aluminium cans under a giant 61 Watch for 61st Sec non-alcoholic beer',
  },
  IMG_32: {
    id: 'IMG-32',
    src: '/images/img-32-merch-hero.webp',
    alt: 'Single black t-shirt with gold 61 Watch on a rail for 61st Sec non-alcoholic beer merch coming soon',
  },
  IMG_33: {
    id: 'IMG-33',
    src: '/images/img-33-about-hero.webp',
    alt: 'Founders silhouettes in front of stacked 61st Sec non-alcoholic beer cases and a wall clock',
  },
  IMG_34: {
    id: 'IMG-34',
    src: '/images/img-34-about-story.webp',
    alt: 'Hands sketching 61 Watch and 61st Sec non-alcoholic beer can designs next to a prototype can',
  },
  IMG_35: {
    id: 'IMG-35',
    src: '/images/img-35-kill-plastic-hero.webp',
    alt: 'Giant 61 Watch monument on crushed plastic bottles beside an aluminium 61st Sec non-alcoholic beer can',
  },
  IMG_36: {
    id: 'IMG-36',
    src: '/images/img-36-recycling-conveyor.webp',
    alt: '61st Sec Original non-alcoholic beer aluminium can on a recycling conveyor belt',
  },
  IMG_37: {
    id: 'IMG-37',
    src: '/images/img-37-club-bg.webp',
    alt: 'Night-time rooftop lounge with neon gold 61 Watch sign for The 61st Club',
  },
  IMG_38: {
    id: 'IMG-38',
    src: '/images/img-38-timewaster-hero.webp',
    alt: 'Giant 61 Watch prop in a cinema seat with popcorn and a 61st Sec non-alcoholic beer can',
  },
  IMG_45: {
    id: 'IMG-45',
    src: '/images/img-45-careers-hero.webp',
    alt: 'Team around a table with 61st Sec non-alcoholic beer cans and a wall clock showing 61',
  },
  IMG_46: {
    id: 'IMG-46',
    src: '/images/img-46-wholesale-banner.webp',
    alt: 'Bartender placing 61st Sec Original, Red, and Frost non-alcoholic beer cans on a bar counter',
  },
  IMG_47: {
    id: 'IMG-47',
    src: '/images/img-47-gift-card.webp',
    alt: 'Matte black 61st Sec non-alcoholic beer gift card design with gold 61 Watch',
  },
  IMG_48: {
    id: 'IMG-48',
    src: '/images/img-48-404-melting-watch.webp',
    alt: 'Melting 61 Watch illustration for 61st Sec 404 page',
  },
  IMG_49: {
    id: 'IMG-49',
    src: '/images/img-49-email-popup.webp',
    alt: '61st Original non-alcoholic beer can next to a ringing 61 Watch',
  },
  IMG_50: {
    id: 'IMG-50',
    src: '/images/img-50-launch-sold-out.webp',
    alt: 'All three 61st Sec non-alcoholic beer cans behind a velvet rope under a giant 61 Watch',
  },
} as const;
