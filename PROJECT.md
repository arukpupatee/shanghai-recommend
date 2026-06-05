# Shanghai Trip Invite Website

Static interactive website to invite friends to travel to Shanghai. Content is placeholder for now — fill in Thai copy later.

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

## Page Sections (placeholders)

| Section ID   | Thai title              | Purpose                          |
|-------------|-------------------------|----------------------------------|
| `#hero`     | ไปเที่ยวเซี่ยงไฮ้กันนะ! | Hook + short invite              |
| `#why`      | ทำไมต้องเซี่ยงไฮ้?      | Reasons to visit                 |
| `#places`   | ที่เที่ยวห้ามพลาด       | Attractions (cards)              |
| `#food`     | อาหารต้องลอง            | Food highlights                  |
| `#costs`    | ค่าใช้จ่าย              | Budget breakdown per category    |

## Content TODO (fill later)

- [ ] Hero subtitle and dates
- [ ] 3–5 bullet reasons in `#why`
- [ ] 4–6 place cards with real names, photos, blurbs
- [ ] 4–6 food items
- [ ] Cost estimates (flight, hotel, food, activities, total per person)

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
