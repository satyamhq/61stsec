# `image.md` — How & Where to Add Your Real Images

All images live in **`/public/images/`** as `.webp` files. Every slider, product card, product gallery, banner, and thumbnail on the site is already wired to these exact filenames, so **you do not need to edit any code**—just overwrite the placeholder `.webp` file with your final image using the exact filename below.

> **Current Status:** `img-01-logo-wordmark.webp`, `img-02-watch-hero.webp`, and `img-05-can-original-front.webp` are already generated. All other slots currently contain branded `.webp` placeholders so the site renders cleanly with zero 404s.

---

## 1. Global / Brand Assets

| File Path | Used Where | Recommended Size / Ratio | Notes |
|---|---|---|---|
| `public/images/img-01-logo-wordmark.webp` | Header logo (every page), Account login page | Wide landscape (3:1 or 16:9) | Gold `"61ST SEC"` wordmark + 61 Watch icon on black/transparent |
| `public/images/img-02-watch-hero.webp` | Hero / Watch symbol asset | Square `1:1` (1000×1000) | The 61 Watch face with second hand frozen at 61 |
| `public/images/img-03-watch-icon.webp` | Browser favicon, Homepage 0.0% proof strip | Square `1:1` (512×512) | Simple flat 61 Watch icon |
| `public/images/img-04-og-share.webp` | Social share / OpenGraph preview (`og:image`, `twitter:image`) | `1200×630` | All 3 cans under the giant 61 Watch |
| `public/images/img-49-email-popup.webp` | Email signup popup modal (every page) | Portrait `4:5` (800×1000) | Can + ringing 61 Watch |
| `public/images/img-48-404-melting-watch.webp` | 404 Not Found page | Square `1:1` (800×800) | Melting 61 Watch illustration |
| `public/images/img-50-launch-sold-out.webp` | Launch / Sold-Out announcement asset | Square `1:1` (900×900) | All 3 cans behind velvet rope |
| `public/images/img-47-gift-card.webp` | Gift card design asset (disabled at launch) | `3:2` (900×600) | Matte black gift card with gold 61 Watch |

---

## 2. Homepage (`/`) Sliders & Sections

| File Path | Used Where | Recommended Size / Ratio | Notes |
|---|---|---|---|
| `public/images/img-22-hero-original.webp` | Homepage Hero Slider — Slide 1 (Desktop) | Ultra-wide `21:9` (1680×720) | 61st Original hero banner (copy space on left third) |
| `public/images/img-22-hero-original-mobile.webp` | Homepage Hero Slider — Slide 1 (Mobile `<768px`) | Portrait `4:5` (800×1000) | Mobile crop of Slide 1 |
| `public/images/img-23-hero-red.webp` | Homepage Hero Slider — Slide 2 | Ultra-wide `21:9` (1680×720) | 61st Red hero banner |
| `public/images/img-24-hero-group.webp` | Homepage Hero Slider — Slide 3 | Ultra-wide `21:9` (1680×720) | All 3 cans + 61st Frost hero banner |
| `public/images/img-25-statement-lifestyle.webp` | Homepage Statement Section ("A MINUTE HAS 60 SECONDS...") | Portrait `4:5` (800×1000) | Concert / lifestyle shot with can & wristwatch |
| `public/images/img-26-video-poster.webp` | Homepage Video Poster & Kill Plastic Video Slot | `16:9` (1280×720) | Film poster frame with space for play button |
| `public/images/img-20-all-cans-lineup.webp` | Homepage "THE FULL MINUTE" Cross-Sell Strip | `16:9` (1280×720) | All 3 cans lined up together |
| `public/images/img-27-join-club-signup.webp` | Homepage "JOIN THE 61ST" Email Signup Section | Portrait `4:5` (800×1000) | Friends toasting on a rooftop at night |

---

## 3. Drinks Page (`/collections/beverages`) Category Tiles

| File Path | Used Where | Recommended Size / Ratio |
|---|---|---|
| `public/images/img-28-tile-original.webp` | 61st Original category tile | `4:3` (1000×750) |
| `public/images/img-29-tile-red.webp` | 61st Red category tile | `4:3` (1000×750) |
| `public/images/img-30-tile-frost.webp` | 61st Frost category tile | `4:3` (1000×750) |

---

## 4. Product Pages (`/products/61st-original`, `/products/61st-red`, `/products/61st-frost`)

Each product page displays a **5-image gallery** (front render, 3/4 condensation, in-hand lifestyle, 6-pack carrier, flavour splash) plus the shared sustainability banner.

### Drink 1 — 61st Original (`/products/61st-original` + Homepage Card)
- `public/images/img-05-can-original-front.webp` — Front render (`1:2` / `9:16`) *(also used on Homepage & Manifesto cards)*
- `public/images/img-08-can-original-3q.webp` — 3/4 condensation (`1:1`, 900×900)
- `public/images/img-11-can-original-hand.webp` — In-hand lifestyle (`4:5`, 800×1000)
- `public/images/img-14-can-original-pack.webp` — 6-pack carrier (`4:3`, 1000×750)
- `public/images/img-17-can-original-splash.webp` — Flavour splash (`1:1`, 900×900)

### Drink 2 — 61st Red (`/products/61st-red` + Homepage Card)
- `public/images/img-06-can-red-front.webp` — Front render (`1:2` / `9:16`)
- `public/images/img-09-can-red-3q.webp` — 3/4 condensation (`1:1`, 900×900)
- `public/images/img-12-can-red-hand.webp` — In-hand lifestyle (`4:5`, 800×1000)
- `public/images/img-15-can-red-pack.webp` — 6-pack carrier (`4:3`, 1000×750)
- `public/images/img-18-can-red-splash.webp` — Flavour splash (`1:1`, 900×900)

### Drink 3 — 61st Frost (`/products/61st-frost` + Homepage Card)
- `public/images/img-07-can-frost-front.webp` — Front render (`1:2` / `9:16`)
- `public/images/img-10-can-frost-3q.webp` — 3/4 condensation (`1:1`, 900×900)
- `public/images/img-13-can-frost-hand.webp` — In-hand lifestyle (`4:5`, 800×1000)
- `public/images/img-16-can-frost-pack.webp` — 6-pack carrier (`4:3`, 1000×750)
- `public/images/img-19-can-frost-splash.webp` — Flavour splash (`1:1`, 900×900)

### Shared Product Page Banner
- `public/images/img-31-sustainability-banner.webp` — Wide strip (`21:6`, 1680×480) shown on all 3 product pages

---

## 5. Other Pages (Merch, About, Kill Plastic, Club, Timewaster, Careers, Wholesale)

| File Path | Page & Slot | Recommended Size / Ratio |
|---|---|---|
| `public/images/img-32-merch-hero.webp` | `/collections/merch-store` — Merch coming-soon hero | `16:9` (1280×720) |
| `public/images/img-33-about-hero.webp` | `/pages/manifesto` — About Us video poster | `16:9` (1280×720) |
| `public/images/img-34-about-story.webp` | `/pages/manifesto` — Story / sketching photo | `4:3` (1000×750) |
| `public/images/img-35-kill-plastic-hero.webp` | `/pages/kill-plastic` — Hero graphic | `16:9` (1280×720) |
| `public/images/img-36-recycling-conveyor.webp` | `/pages/kill-plastic` — Recycling conveyor photo | `4:3` (1000×750) |
| `public/images/img-37-club-bg.webp` | `/pages/61st-club` — Full-screen background | `16:9` (1280×720) |
| `public/images/img-38-timewaster-hero.webp` | `/pages/timewaster` — Hero image | `16:9` (1280×720) |
| `public/images/img-39-video-thumb-1.webp` | `/pages/timewaster` — Video 1 thumbnail | `16:9` (1280×720) |
| `public/images/img-40-video-thumb-2.webp` | `/pages/timewaster` — Video 2 thumbnail | `16:9` (1280×720) |
| `public/images/img-41-video-thumb-3.webp` | `/pages/timewaster` — Video 3 thumbnail | `16:9` (1280×720) |
| `public/images/img-42-video-thumb-4.webp` | `/pages/timewaster` — Video 4 thumbnail | `16:9` (1280×720) |
| `public/images/img-43-video-thumb-5.webp` | `/pages/timewaster` — Video 5 thumbnail | `16:9` (1280×720) |
| `public/images/img-44-video-thumb-6.webp` | `/pages/timewaster` — Video 6 thumbnail | `16:9` (1280×720) |
| `public/images/img-45-careers-hero.webp` | `/pages/careers` — Careers hero | `16:9` (1280×720) |
| `public/images/img-21-all-cans-lifestyle.webp` | `/pages/careers` — Team lifestyle strip | `16:9` (1280×720) |
| `public/images/img-46-wholesale-banner.webp` | `/pages/sell-61st-sec` — Wholesale banner | `16:9` (1280×720) |
