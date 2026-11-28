# `image.md` — How & Where to Add Your Real Images

All images live in **`/public/images/`** as `.webp` files. Every homepage slider, mega-menu thumbnail, product card, 5-image product gallery, banner, cart icon, and video thumbnail on the site is already wired to these exact filenames, so **you do not need to edit any code**—just replace the placeholder `.webp` file with your real image using the exact filename below.

> **Current Status:** `img-01-logo-wordmark.webp`, `img-02-watch-hero.webp`, and `img-05-can-original-front.webp` are already generated. All other 48 slots contain clean artboard placeholder `.webp` files showing exact slot IDs and pixel ratios (with zero hero/headline overlap), so the site renders with zero 404s until you drop your final photos in.

---

## Quick Replacement Rules
1. Keep the exact `.webp` filename and folder (`public/images/<filename>.webp`).
2. Match the recommended orientation & dimensions below so sliders and cards crop cleanly.
3. Because HTML headlines overlay on **Homepage Hero Slides (`img-22`, `img-23`, `img-24`)** and **Full-Bleed Banners (`img-31`, `img-37`)**, keep the focal subject slightly right-weighted or centered-low with clean dark negative space on the left for text legibility.
4. No alcohol percentage above `0.0%`, no bear/animal imagery—stick to the 61 Watch symbol & tallboy cans.

---

## 1. Logo Vector Set (`assets/logo/` & `public/assets/logo/`) + Favicons

All 6 official **61st Sec** SVG logos live in both **`assets/logo/`** and **`public/assets/logo/`** (served on web at `/assets/logo/*.svg`):
- `logo-black-on-light.svg` — Light Sticky Header (`44px` desktop / `34px` mobile)
- `logo-gold-on-black.svg` — Dark Footer (`56px`) & JSON-LD Organization logo
- `logo-white.svg` — White overlay variant for dark photography
- `logo-stacked.svg` — Vertical Watch + Wordmark (`Login 90px`, `404 130px`, `Club 170px`, `Popup`)
- `watch-icon.svg` — Master 61 Watch dial (Favicon source, proof strip bullets, WatchCounter spinner, empty cart)
- `wordmark-only.svg` — Custom blackletter wordmark only

Favicon set generated from `watch-icon.svg`:
- `public/favicon.ico` + `app/favicon.ico` (16/32/48 multi-size ICO)
- `public/favicon-16x16.png`, `public/favicon-32x32.png`, `public/favicon-48x48.png`
- `public/apple-touch-icon.png` (`180×180`), `public/icon-192x192.png`, `public/icon-512x512.png`
- `public/og-image.png` & `public/images/img-04-og-share.webp` (`1200×630` with `logo-gold-on-black` + 3 cans)

---

## 2. Global / Brand Assets

| File Path | Used Where | Recommended Size / Ratio | Notes |
|---|---|---|---|
| `public/assets/logo/logo-black-on-light.svg` | Light Header (every page) | `44px` desktop / `34px` mobile | Black `"61ST SEC"` wordmark + 61 Watch |
| `public/assets/logo/logo-gold-on-black.svg` | Footer (every page) | `56px` height | Gold `"61ST SEC"` wordmark + 61 Watch |
| `public/assets/logo/logo-stacked.svg` | Account login (`90px`), 404 (`130px`), Club (`170px`), Email popup | Portrait | 61 Watch above wordmark |
| `public/assets/logo/watch-icon.svg` | Favicons, proof bullets, spinner, empty cart | Square `1:1` | Master 61 Watch symbol |
| `public/images/img-02-watch-hero.webp` | Brand mark / 61 Watch hero asset | Square `1:1` (1000×1000) | The 61 Watch face with second hand frozen at 61 *(already real)* |
| `public/images/img-04-og-share.webp` | Social share preview backup (`public/og-image.png` primary) | `1200×630` | All 3 cans + `logo-gold-on-black` |
| `public/images/img-49-email-popup.webp` | Email signup popup modal (every page after 12s) | Portrait `4:5` (800×1000) | Can + ringing 61 Watch |
| `public/images/img-48-404-melting-watch.webp` | 404 Not Found page (`/not-found`) | Square `1:1` (800×800) | Melting 61 Watch illustration |
| `public/images/img-50-launch-sold-out.webp` | Launch / Out-of-Stock announcement slot | Square `1:1` (900×900) | All 3 cans behind velvet rope |
| `public/images/img-47-gift-card.webp` | Gift card design asset (disabled until `SITE_CONFIG.giftCards = true`) | `3:2` (900×600) | Matte black gift card with gold 61 Watch |

---

## 2. Homepage (`/`) Sliders, Previews & Sections

| File Path | Used Where | Recommended Size / Ratio | Notes |
|---|---|---|---|
| `public/images/img-22-hero-original.webp` | Homepage Hero Slider — Slide 1 (Desktop) | Ultra-wide `21:9` (1680×720) | 61st Original campaign slide (keep copy clear left third) |
| `public/images/img-22-hero-original-mobile.webp` | Homepage Hero Slider — Slide 1 (Mobile `<768px`) | Portrait `4:5` (800×1000) | Mobile crop of Slide 1 |
| `public/images/img-23-hero-red.webp` | Homepage Hero Slider — Slide 2 (Desktop & Mobile) | Ultra-wide `21:9` (1680×720) | 61st Red campaign slide |
| `public/images/img-24-hero-group.webp` | Homepage Hero Slider — Slide 3 (Desktop & Mobile) | Ultra-wide `21:9` (1680×720) | 61st Frost + All 3 cans lineup slide |
| `public/images/img-25-statement-lifestyle.webp` | Homepage Editorial Statement ("A MINUTE HAS 60 SECONDS...") | Portrait `4:5` (800×1000) | Concert / lifestyle shot with can & wristwatch |
| `public/images/img-26-video-poster.webp` | Homepage Video Theater Poster & Kill Plastic Film Slot | `16:9` (1280×720) | Film poster frame with center space for play button |
| `public/images/img-20-all-cans-lineup.webp` | Homepage "THE FULL MINUTE" Cross-Sell Showcase | `16:9` (1280×720) | All 3 cans lined up together |
| `public/images/img-27-join-club-signup.webp` | Homepage "JOIN THE 61ST" Email Signup Section | Portrait `4:5` (800×1000) | Friends toasting on a rooftop at night |

---

## 3. Header Mega-Menu, Drinks Page (`/collections/beverages`) & Product Cards

- Header **Drinks Mega-Menu**, **Mobile Quick Strip**, **Cart Drawer**, and **Product Cards** pull directly from `gallery[0]` (`front render`) and hover-swap to `gallery[1]` (`3/4 condensation`).
- `/collections/beverages` category tiles use:
  - `public/images/img-28-tile-original.webp` (`4:3`, 1000×750) — 61st Original category tile
  - `public/images/img-29-tile-red.webp` (`4:3`, 1000×750) — 61st Red category tile
  - `public/images/img-30-tile-frost.webp` (`4:3`, 1000×750) — 61st Frost category tile

---

## 4. Product Detail Pages (`/products/61st-original`, `/products/61st-red`, `/products/61st-frost`)

Each product page displays a **5-image gallery** plus the shared sustainability banner. Hovering cards on Homepage / Manifesto / Cross-Sell swaps between Gallery Image 1 (Front) and Gallery Image 2 (3/4 Condensation).

### Drink 1 — 61st Original (`/products/61st-original`)
- `public/images/img-05-can-original-front.webp` — Front render (`1:2` / `9:16`) *(already real)*
- `public/images/img-08-can-original-3q.webp` — 3/4 condensation (`1:1`, 900×900) *(also hover state on card)*
- `public/images/img-11-can-original-hand.webp` — In-hand lifestyle (`4:5`, 800×1000)
- `public/images/img-14-can-original-pack.webp` — 6-pack carrier (`4:3`, 1000×750)
- `public/images/img-17-can-original-splash.webp` — Flavour splash (`1:1`, 900×900)

### Drink 2 — 61st Red (`/products/61st-red`)
- `public/images/img-06-can-red-front.webp` — Front render (`1:2` / `9:16`)
- `public/images/img-09-can-red-3q.webp` — 3/4 condensation (`1:1`, 900×900) *(also hover state on card)*
- `public/images/img-12-can-red-hand.webp` — In-hand lifestyle (`4:5`, 800×1000)
- `public/images/img-15-can-red-pack.webp` — 6-pack carrier (`4:3`, 1000×750)
- `public/images/img-18-can-red-splash.webp` — Flavour splash (`1:1`, 900×900)

### Drink 3 — 61st Frost (`/products/61st-frost`)
- `public/images/img-07-can-frost-front.webp` — Front render (`1:2` / `9:16`)
- `public/images/img-10-can-frost-3q.webp` — 3/4 condensation (`1:1`, 900×900) *(also hover state on card)*
- `public/images/img-13-can-frost-hand.webp` — In-hand lifestyle (`4:5`, 800×1000)
- `public/images/img-16-can-frost-pack.webp` — 6-pack carrier (`4:3`, 1000×750)
- `public/images/img-19-can-frost-splash.webp` — Flavour splash (`1:1`, 900×900)

### Shared Banner
- `public/images/img-31-sustainability-banner.webp` — Wide strip (`21:6`, 1680×480) shown on Homepage and all 3 Product Detail pages

---

## 5. Inner Pages (Merch, About, Kill Plastic, Club, Timewaster, Careers, Wholesale)

| File Path | Page & Slot | Recommended Size / Ratio |
|---|---|---|
| `public/images/img-32-merch-hero.webp` | `/collections/merch-store` — Merch coming-soon hero | `16:9` (1280×720) |
| `public/images/img-33-about-hero.webp` | `/pages/manifesto` — About Us video poster | `16:9` (1280×720) |
| `public/images/img-34-about-story.webp` | `/pages/manifesto` — Story / sketching photo | `4:3` (1000×750) |
| `public/images/img-35-kill-plastic-hero.webp` | `/pages/kill-plastic` — Hero graphic | `16:9` (1280×720) |
| `public/images/img-36-recycling-conveyor.webp` | `/pages/kill-plastic` — Recycling conveyor photo | `4:3` (1000×750) |
| `public/images/img-37-club-bg.webp` | `/pages/61st-club` — Full-screen background | `16:9` (1280×720) |
| `public/images/img-38-timewaster-hero.webp` | `/pages/timewaster` — Hero image | `16:9` (1280×720) |
| `public/images/img-39-video-thumb-1.webp` | `/` teaser & `/pages/timewaster` — Video 1 thumbnail | `16:9` (1280×720) |
| `public/images/img-40-video-thumb-2.webp` | `/` teaser & `/pages/timewaster` — Video 2 thumbnail | `16:9` (1280×720) |
| `public/images/img-41-video-thumb-3.webp` | `/` teaser & `/pages/timewaster` — Video 3 thumbnail | `16:9` (1280×720) |
| `public/images/img-42-video-thumb-4.webp` | `/pages/timewaster` — Video 4 thumbnail | `16:9` (1280×720) |
| `public/images/img-43-video-thumb-5.webp` | `/pages/timewaster` — Video 5 thumbnail | `16:9` (1280×720) |
| `public/images/img-44-video-thumb-6.webp` | `/pages/timewaster` — Video 6 thumbnail | `16:9` (1280×720) |
| `public/images/img-45-careers-hero.webp` | `/pages/careers` — Careers hero | `16:9` (1280×720) |
| `public/images/img-21-all-cans-lifestyle.webp` | `/pages/careers` — Team lifestyle strip | `16:9` (1280×720) |
| `public/images/img-46-wholesale-banner.webp` | `/pages/sell-61st-sec` — Wholesale banner | `16:9` (1280×720) |
