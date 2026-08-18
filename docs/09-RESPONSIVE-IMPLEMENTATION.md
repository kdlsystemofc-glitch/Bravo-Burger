# 09 — RESPONSIVE EXPERIENCE RECONSTRUCTION: BRAVO BURGER
## Intentional Multi-Device Composition & Ergonomics (KDL V2)

---

## 1. RESPONSIVE ARCHITECTURE & DESIGN PHILOSOPHY

Rather than treating responsive design as mere CSS scaling or blanket `flex-direction: column` compression, **Bravo Burger** reconstructs every scene with purposeful spatial grammar and touch ergonomics tailored to each target viewport.

### Target Breakpoints & Viewport Matrix
- **1440 × 900 (Desktop Canvas)**: Full horizontal spatial canvas, maximum negative space, fluid container max-width `1380px`.
- **1024 × 768 (Tablet Landscape / Small Laptop)**: Balanced 2-column grids, condensed 380px hero product stage, 3-column review masonry.
- **768 × 1024 (Tablet Portrait / iPad)**: Sticky navigation transitions to animated hamburger drawer, narrative panels reflow with circular media on top, 2-column product and review grids.
- **390 × 844 (Mobile Standard / iPhone)**: Single-column intentional stacking, thumb-zone optimized touch targets (minimum 48px), swipeable horizontal tab bar, full-bleed marquees with touch pass-through.

---

## 2. SCENE-BY-SCENE RESPONSIVE REASONING MATRIX

| Scene | What Remains | What Reflows | What Scales | What Moves / Reorders | What Becomes Scrollable |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **00: Header & Navigation** | Brand logo, `PEDIR ONLINE` CTA | Links reflow into full-width dropdown | Logo text (`1.85rem -> 1.3rem`), CTA padding | Links move into mobile off-canvas drawer on `< 768px` | Hidden overflow; vertical link stack |
| **01: Hero Showcase & Carousel** | 3D Sticker title, burger cutout, blooming backdrop, purple fluted button | Title reflows into 2 balanced lines on `< 768px` | Burger (`370px -> 200px`), bloom ring (`560px -> 300px`), arrow buttons (`58px -> 42px`) | Carousel arrows hug burger flanks with 44px+ touch targets | Swipe & arrow click support |
| **02: Narrative Trilogy (3 Panels)** | 3 organic panels (Yellow, Purple, Green), 10-petal floral SVG rings, food photos | Alternating horizontal rows reflow into vertical top-to-bottom layout on `< 768px` | Photo masks (`320px -> 230px`), card padding (`3.5rem -> 2.25rem 1.25rem`) | Floral masked photo moves directly above the sticker title for clear visual pacing | Natural vertical page flow |
| **03: Flavor Matrix Tabs & Grid** | 4-category color tabs, product frames, ingredients label, red order CTA pills | 4-column grid reflows to 2×2 on `1024px/768px` and 1-column card stack on `390px` | Product frames (`240px -> 200px`), fonts (`1.35rem -> 1.15rem`) | Order pills expand to full width on mobile for thumb-tap conversion | Tab ribbon becomes horizontally swipeable on `< 768px` (`overflow-x: auto; scroll-snap`) |
| **04: Staggered Social Proof Masonry** | 5 color review cards with Google 4.8★ ratings, bottom floral SVG strip | 5-column masonry reflows to 3 columns (`1024px`), 2 columns (`768px`), and 1 column (`390px`) | Card padding (`2.2rem -> 1.8rem 1.4rem`), title typography | Vertical offsets collapse to 0 on `< 768px` for clean vertical rhythm | Natural vertical flow |
| **05: Monumental 3-Tier Banner** | 3 full-width ribbon tiers (Red, Purple, Green) with contrast text | Single-line ribbons maintain full bleed without text wrapping | Typography scales seamlessly via `clamp(1.35rem, 5.5vw, 3.8rem)` | Maintains visual anchor hierarchy | Full bleed width |
| **06: FAQ Accordion Stack** | 6 yellow accordion items, circular red chevron buttons | Accordion width expands to 100% of container | Question text (`1.1rem -> 0.95rem`), padding (`1.25rem -> 1rem`) | Preserves single-open accordion behavior | Natural vertical flow |
| **07 & 09: Kinetic Marquees** | Continuous scrolling ribbon texts with emoji/glyph dividers | Always full-bleed across viewport | Text scale (`2.4rem -> 1.7rem` in location marquee) | Touch pass-through (`pointer-events: none`) prevents vertical scroll blocking | Continuous autonomous marquee |
| **08: Community & Lifestyle Collage** | Real feast photo, 2 tilted badge stickers, title & caption | Full-width centered container | Photo frame height (`480px -> 280px`), sticker badges (`1.15rem -> 0.82rem`) | Sticker badges pinned securely within frame corners to prevent viewport overflow | Natural vertical flow |
| **10: Contact & Action Hub** | 3 white contact pills (WhatsApp, Goomer, Instagram), address box, floating form card | 2-column side-by-side grid reflows to 1-column stack (Action pills on top, Form card below) | Form card padding (`3rem -> 2rem 1.25rem`), pill buttons | Contact action pills sit above form for instant 1-tap mobile ordering | Natural vertical flow |
| **11: Semantic Footer** | 3 navigation link columns, brand mark, copyright & address | 4 columns (`1440px`) -> 2×2 grid (`1024px/768px`) -> 1 centered column (`390px`) | Brand mark text scale | All columns center-aligned on mobile | Natural vertical flow |

---

## 3. SCREENSHOT ARTIFACTS GENERATED

1. [`reports/phase07-1440.png`](file:///c:/cli/Bravo%20Burger/reports/phase07-1440.png) — Desktop Canvas (1440 × 900)
2. [`reports/phase07-1024.png`](file:///c:/cli/Bravo%20Burger/reports/phase07-1024.png) — Small Laptop / Tablet Landscape (1024 × 768)
3. [`reports/phase07-768.png`](file:///c:/cli/Bravo%20Burger/reports/phase07-768.png) — Tablet Portrait / iPad (768 × 1024)
4. [`reports/phase07-390.png`](file:///c:/cli/Bravo%20Burger/reports/phase07-390.png) — Mobile Standard / iPhone 14/15/16 (390 × 844)
