# `image.md` — Brand Visual Assets & Swap Guide

All product renders and campaign scenes live in **`/public/images/`** as `.webp` files, and the 5 wordmark-only vector logos live in **`assets/logo/`** and **`public/assets/logo/`**. Every homepage slider, mega-menu thumbnail, product card, 5-image product gallery, banner, and video thumbnail is wired to these exact filenames, so you can drop replacement photography directly over any filename below without editing code.

> **Current Status:** All **50 assets** (`img-01` through `img-50`), **5 gothic wordmark SVGs**, typographic octagon `61` favicons, and `og-image.png` are populated using **500 ml tallboy studio renders and dark-stage photography** for `61st Original`, `61st Red`, and `61st Frost`.

---

## Quick Replacement Rules
1. Keep the exact `.webp` filename and folder (`public/images/<filename>.webp`).
2. Match the recommended orientation & dimensions below so sliders and cards crop cleanly.
3. Keep focal cans right-weighted on hero/banner strips (`img-22`, `img-23`, `img-24`, `img-31`) with clean dark negative space on the left for HTML headlines.
4. Strictly `0.0% ALCOHOL` non-alcoholic beer imagery with blank can surface above the vertical `61ST SEC` lettering — no animal mascots and pure tallboy / wordmark art only.

---

## 1. Logo Vector Set (`assets/logo/` & `public/assets/logo/`) + Favicons

Exactly 5 official **61st Sec** wordmark-only SVG files live in both **`assets/logo/`** and **`public/assets/logo/`** (served at `/assets/logo/*.svg`):
- `logo-black-on-light.svg` — Light Sticky Header (`44px` desktop / `34px` mobile) black gothic `"61ST SEC"` wordmark
- `logo-gold-on-black.svg` — Dark Footer (`56px`) & JSON-LD Organization gold gothic wordmark
- `logo-white.svg` — All-white gothic wordmark for dark photography overlays
- `logo-stacked.svg` — Two-line stacked wordmark (`"61ST"` above `"SEC"`, text only) for Login (`90px`), 404 (`130px`), Club (`170px`), and Email Popup
- `wordmark-only.svg` — Primary single-line `"61ST SEC"` gold gothic wordmark

Typographic Octagon `"61"` Favicons & OG Share:
- `public/favicon.ico` + `app/favicon.ico` (16/32/48 multi-size ICO)
- `public/favicon-16x16.png`, `public/favicon-32x32.png`, `public/favicon-48x48.png`
- `public/apple-touch-icon.png` (`180×180`), `public/icon-192x192.png`, `public/icon-512x512.png`
- `public/og-image.png` & `public/images/img-04-og-share.webp` (`1200×630` studio trio lineup)

---

## 2. Global / Brand Assets

| File Path | Used Where | Recommended Size / Ratio | Notes |
|---|---|---|---|
| `public/assets/logo/logo-black-on-light.svg` | Light Header (every page) | `44px` desktop / `34px` mobile | Black gothic `"61ST SEC"` wordmark |
| `public/assets/logo/logo-gold-on-black.svg` | Footer (every page) | `56px` height | Gold gothic `"61ST SEC"` wordmark |
| `public/assets/logo/logo-stacked.svg` | Account login (`90px`), 404 (`130px`), Club (`170px`), Email popup | Square/Portrait | Stacked `"61ST"` over `"SEC"` wordmark |
| `public/images/img-01-logo-wordmark.webp` | Brand wordmark export | Wide transparent | Wide gold gothic wordmark |
| `public/images/img-02-wordmark-black.webp` | Wordmark lockup on black | `1200×420` | Gold `"61ST SEC"` centered on `#000000` |
| `public/images/img-03-monogram-61.webp` | Typographic `61` monogram | `512×512` | Gold `61` in double-bordered black octagon |
| `public/images/img-04-og-share.webp` | Social share preview backup (`public/og-image.png` primary) | `1200×630` | All 3 tallboys + `"61ST SEC"` |
| `public/images/img-49-email-popup.webp` | Email signup popup asset | Portrait `4:5` (800×1000) | Studio portrait of 61st Original |
| `public/images/img-48-404-spilled-can.webp` | 404 illustration slot | Square `1:1` (800×800) | Tipped 61st Original can on obsidian surface |
| `public/images/img-50-launch-sold-out.webp` | Launch / Out-of-Stock showcase | Square `1:1` (900×900) | All 3 tallboys behind velvet rope barrier |
| `public/images/img-47-gift-card.webp` | Gift card design asset (disabled at launch) | `3:2` (900×600) | Matte-black gold-trimmed gift card |

---

## 3. Homepage (`/`) Sliders, Previews & Sections

| File Path | Used Where | Recommended Size / Ratio | Notes |
|---|---|---|---|
| `public/images/img-22-hero-original.webp` | Homepage Hero Slider — Slide 1 (Desktop) | Ultra-wide `21:9` (1680×720) | 61st Original right-weighted gold spotlight |
| `public/images/img-22-hero-original-mobile.webp` | Homepage Hero Slider — Slide 1 (Mobile `<768px`) | Portrait `4:5` (800×1000) | Centered mobile hero crop |
| `public/images/img-23-hero-red.webp` | Homepage Hero Slider — Slide 2 | Ultra-wide `21:9` (1680×720) | 61st Red right-weighted crimson ice glow |
| `public/images/img-24-hero-group.webp` | Homepage Hero Slider — Slide 3 | Ultra-wide `21:9` (1680×720) | 61st Frost + Red + Original trio in mist |
| `public/images/img-20-all-cans-lineup.webp` | Homepage Philosophy Split & Store Locator Showcase | `16:9` (1280×720) | Clean studio trio lineup |
| `public/images/img-25-statement-lifestyle.webp` | Lifestyle Dual-Can Accent | Portrait `4:5` (800×1000) | Chilled Original & Red cans on dark stone |
| `public/images/img-26-video-poster.webp` | Homepage Video Theater & Kill Plastic Film | `16:9` (1280×720) | Widescreen 3-can cinema still |
| `public/images/img-27-join-club-signup.webp` | Club Signup Visual | Portrait `4:5` (800×1000) | Trio chilled on ice & bokeh lights |

---

## 4. Product Cards, Categories (`/collections/beverages`) & Galleries

- `/collections/beverages` category tiles:
  - `public/images/img-28-tile-original.webp` (`4:3`, 1000×750) — 61st Original spotlight tile
  - `public/images/img-29-tile-red.webp` (`4:3`, 1000×750) — 61st Red spotlight tile
  - `public/images/img-30-tile-frost.webp` (`4:3`, 1000×750) — 61st Frost spotlight tile
- Each drink (`/products/61st-original`, `/products/61st-red`, `/products/61st-frost`) displays a **5-image gallery** (`front`, `3q`, `hand`, `pack`, `splash`) using `img-05`–`img-19`, plus `img-31-sustainability-banner.webp` (`21:6`, 1680×480).

---

## 5. Inner Pages

| File Path | Page & Slot | Recommended Size / Ratio |
|---|---|---|
| `public/images/img-32-merch-hero.webp` | `/collections/merch-store` — Matte-black tee + Original can | `16:9` (1280×720) |
| `public/images/img-33-about-hero.webp` | `/pages/manifesto` — About Us video poster | `16:9` (1280×720) |
| `public/images/img-34-about-story.webp` | `/pages/manifesto` — Story spotlight shot | `4:3` (1000×750) |
| `public/images/img-35-kill-plastic-hero.webp` | `/pages/kill-plastic` — Aluminium trio hero | `16:9` (1280×720) |
| `public/images/img-36-recycling-conveyor.webp` | `/pages/kill-plastic` — Steel loop metallic cans | `4:3` (1000×750) |
| `public/images/img-37-club-bg.webp` | `/pages/61st-club` — VIP lounge neon 61ST SEC backdrop | `16:9` (1280×720) |
| `public/images/img-38-timewaster-hero.webp` | `/pages/timewaster` — Cinema archive hero | `16:9` (1280×720) |
| `public/images/img-39-video-thumb-1.webp` .. `img-44-video-thumb-6.webp` | `/pages/timewaster` — Six campaign film posters | `16:9` (1280×720) |
| `public/images/img-45-careers-hero.webp` | `/pages/careers` — Careers studio banner | `16:9` (1280×720) |
| `public/images/img-21-all-cans-lifestyle.webp` | `/pages/careers` — Night-lit trio strip | `16:9` (1280×720) |
| `public/images/img-46-wholesale-banner.webp` | `/pages/sell-61st-sec` — Wholesale bar lineup | `16:9` (1280×720) |
