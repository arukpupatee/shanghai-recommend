# Shanghai Trip Invite Website

Static interactive website to invite friends to travel to Shanghai (Sep 3–8, 2026). Thai copy filled in; swap Unsplash images to `assets/` when ready.

## Goals

- Deploy to **Cloudflare Pages** (no build step; serve static files from repo root)
- **Cute + image-first** visual style (pastels, rounded UI, soft motion; photos lead, text supports)
- **Thai** UI copy; this doc stays English for Cursor context
- **Interactive** skeleton: nav, place modals, scroll reveals

## Structure

```
/
├── index.html          # Main page
├── css/style.css       # Cute theme + layout
├── js/main.js          # Place modals, scroll reveal, mobile nav
├── assets/             # Images later (optional)
└── PROJECT.md          # This file
```

## Page Sections

| Section ID   | Thai title              | Purpose                          |
|-------------|-------------------------|----------------------------------|
| `#hero`     | ไปเที่ยวเซี่ยงไฮ้กันนะ! | Hook + short invite              |
| `#why`      | ทำไมต้องเซี่ยงไฮ้?      | Reasons to visit (6 cards)       |
| `#places`   | ที่เที่ยวห้ามพลาด       | 10 attractions + modals          |
| `#food`     | อาหารต้องลอง            | 6 food cards                     |
| `#costs`    | ค่าใช้จ่าย              | Budget breakdown per category    |
| `#join`     | พร้อมไปด้วยกันไหม?     | Trip recap + invite CTA          |

## Content status

- [x] Hero subtitle and dates (3–8 Sep 2026)
- [x] 6 reason cards in `#why`
- [x] 10 place cards with modals (times, transport, tips)
- [x] 6 food items
- [x] Cost estimates (~฿23,500/person, shared room)
- [ ] Replace Unsplash images with trip photos in `assets/`
- [ ] Add contact link (Line / chat) in `#join` when ready

## Design Tokens

- Font: Sarabun (Google Fonts) — readable Thai
- Accent: soft pink `#ff8fab`, mint `#b8e0d2`, cream `#fff8f0`, sky `#a8d8ea`
- Radius: 16–24px; soft shadows
- Layout: **image-first** — hero collage, image-top cards, 2-col place/food grids; text is compact below photos
- Images: Unsplash placeholders for now → swap to `assets/` when you have real trip photos
- Decor: emoji (section headers only), floating blobs (CSS), gentle hover zoom on images

## Cloudflare Pages Deploy

1. Push repo to GitHub/GitLab
2. Cloudflare Dashboard → Pages → Create project → Connect repo
3. Build settings:
   - **Framework preset:** None
   - **Build command:** (empty)
   - **Build output directory:** `/` (root)
4. Deploy; optional custom domain

Local preview: `npx serve .` or open `index.html` in browser.

## JS Behavior

- Sticky nav + smooth scroll to sections
- Place card modals in `#places`
- Intersection Observer for fade-in on scroll

## Constraints

- No framework required (vanilla HTML/CSS/JS)
- Mobile-first responsive
- No external APIs; works offline after load except Google Fonts
