# 06 — REFERENCE RESPONSIVE MAP: BRAVO BURGER
## Multi-Device Layout Reasoning, Viewport Adaptation & Touch Ergonomics

---

## 1. BREAKPOINT ARCHITECTURE

| TOKEN | MIN WIDTH | TARGET DEVICES | KEY LAYOUT LOGIC |
| :--- | :--- | :--- | :--- |
| `bp-desktop-xl` | `1440px` | Large Desktop / iMac / 4K Monitors | Full-fidelity spatial canvas, maximum negative space, fluid container max-width `1380px`. |
| `bp-desktop` | `1024px` | Standard Laptops / Tablets Landscape | 4-column product tabs, full horizontal narrative panels, multi-tier banners. |
| `bp-tablet` | `768px` | iPads / Tablets Portrait | 2-column product tabs, narrative panels rebalance text & image proportion, horizontal scroll for tabs. |
| `bp-mobile` | `< 768px` (Target: `390px - 430px`) | Modern Smartphones (iPhone 14/15/16, Android) | Single-column intentional stacking, touch-first carousel swipes, sticky bottom conversion anchor. |

---

## 2. SCENE-BY-SCENE RESPONSIVE REASONING (DESKTOP vs MOBILE)

```
================================================================================
SCENE 00: HEADER & NAVIGATION
- Desktop (1440px): Full horizontal navigation bar with links, logo, and order pill CTA.
- Mobile (390px): Compact header with Logo on left, direct "PEDIR" micro-button in center-right, and hamburger toggle for overlay menu on far right. Fixed height 64px.

--------------------------------------------------------------------------------
SCENE 01: HERO SHOWCASE & CAROUSEL
- Desktop: Wide horizontal composition with sticker title centered above, product floating with wide radial halo, left/right carousel arrows on flanks.
- Mobile: Vertical stacked composition. Sticker title scales to 2.4rem, hero burger occupies 45vh with touch-swipe support. Carousel indicators (dots) placed beneath burger, pill CTA full width (w-100%).

--------------------------------------------------------------------------------
SCENE 02: NARRATIVE TRILOGY (3 PANELS)
- Desktop: Alternating 2-column horizontal cards (55% / 45% split) with generous padding (64px) and large organic cutout masks.
- Mobile: Intentionally sequenced single-column cards. Die-cut masked photo sits on top (height 260px), sticker headline sits directly below with concise narrative copy. Touch padding 24px, maintaining organic rounded corners (24px radius).

--------------------------------------------------------------------------------
SCENE 03: PRODUCT MATRIX & TABS
- Desktop: 4 full-width sticky tab buttons in a single row; 4-column product grid below.
- Mobile: Horizontally scrollable swipeable tab pill bar with snap points (`overflow-x: auto`, `scroll-snap-type: x mandatory`). Product grid transitions to a 2-column compact grid or 1-column card list with clear ingredient highlights and tap-to-order buttons.

--------------------------------------------------------------------------------
SCENE 04: STAGGERED TESTIMONIAL MASONRY
- Desktop: 5 cards floating at varied staggered vertical offsets with decorative botanical/burger glyphs underneath.
- Mobile: Horizontal snap-carousel (`scroll-snap-type: x mandatory`) displaying 1.15 cards at a time so the user naturally swipes through reviews, or single-column stacked accordion with glyph badges.

--------------------------------------------------------------------------------
SCENE 05: MONUMENTAL 3-TIER TEXT BANDS
- Desktop: 3 giant horizontal ribbon strips stacked vertically, typography clamp `clamp(2.5rem, 5vw, 4.5rem)`.
- Mobile: Maintains 3-tier ribbon structure; font scales to `clamp(1.5rem, 7vw, 2.2rem)` with tight letter-spacing and `line-height: 1.1` to ensure single or 2-line wraps without overflowing viewport width.

--------------------------------------------------------------------------------
SCENE 06: FAQ ACCORDION STACK
- Desktop: Centered container (max-width: 860px), 6 wide pill accordion items.
- Mobile: Full-width container (padding: 16px), touch target height for each accordion item is minimum 56px for easy thumb tapping.

--------------------------------------------------------------------------------
SCENE 07 & 09: KINETIC MARQUEES
- Desktop: Smooth marquee scroll across full 1440px width.
- Mobile: Marquee remains full-bleed width with touch pass-through (`pointer-events: none`) so it does not interfere with vertical page scrolling.

--------------------------------------------------------------------------------
SCENE 08: COMMUNITY LIFESTYLE COLLAGE
- Desktop: Wide organic container with central lifestyle photo and overlapping tilted stickers.
- Mobile: Full-width card with image aspect ratio adjusted to 4:5 or 1:1, sticker badges pinned to top-right and bottom-left edges without obscuring faces.

--------------------------------------------------------------------------------
SCENE 10: CONTACT / COLLABORATE SPLIT HUB
- Desktop: 2-column side-by-side grid (Left: Contact pills & info; Right: Floating form card).
- Mobile: Single-column stack (Contact pills on top for instant 1-tap WhatsApp and Goomer order; followed by contact message form below).

--------------------------------------------------------------------------------
SCENE 11: FOOTER
- Desktop: 3-column link layout with large brand stamp on right.
- Mobile: Stacked layout with collapsible accordion links or centered link lists, followed by large Bravo Burger mark and neighborhood summary.
================================================================================
```

---

## 3. FLUID TYPOGRAPHY & SPACING FORMULAS

To guarantee seamless scaling across all screen sizes without awkward breakpoints, fluid CSS `clamp()` functions are established:

```css
:root {
  /* Fluid Typography */
  --font-hero-title: clamp(2.25rem, 6vw + 1rem, 5.5rem);
  --font-section-title: clamp(1.85rem, 4.5vw + 0.5rem, 3.75rem);
  --font-banner-tier: clamp(1.5rem, 5.5vw, 4.25rem);
  --font-card-title: clamp(1.25rem, 2vw + 0.5rem, 2rem);
  --font-body-lead: clamp(1.05rem, 1.2vw + 0.5rem, 1.35rem);
  --font-body: clamp(0.95rem, 0.5vw + 0.75rem, 1.05rem);
  --font-caption: clamp(0.8rem, 0.3vw + 0.65rem, 0.9rem);

  /* Fluid Spacing */
  --space-section-y: clamp(4rem, 8vw, 8.5rem);
  --space-container-px: clamp(1rem, 4vw, 3rem);
  --space-card-p: clamp(1.25rem, 3vw, 3.5rem);
  --radius-card: clamp(1.25rem, 2.5vw, 2.5rem);
}
```

---

## 4. TOUCH TARGET & ERGONOMIC STANDARDS

- **Minimum Touch Target**: All interactive controls (pills, carousel navigation, accordion headers, form inputs, tab buttons) have a minimum clickable/tappable area of **`48px × 48px`** (exceeding WCAG 2.2 AA requirement of 44x44px).
- **Thumb Zone Optimization**: Primary conversion triggers (e.g. "PEDIR NO WHATSAPP / GOOMER") are easily reachable in the lower two-thirds of the mobile screen.
- **Scroll Hijacking Prevention**: All marquees, horizontal sliders, and animated components use `pointer-events: none` on ambient overlays to prevent scroll blocking on iOS and Android devices.
