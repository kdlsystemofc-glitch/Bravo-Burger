# 03 — REFERENCE LOCK: MICHA.ASIA
## Structural Target & Visual Grammar Specification

---

## 1. ARCHITECTURAL TARGET IDENTIFICATION

- **Reference URL**: `https://micha.asia/`
- **Visual Capture**: `referencia/reference-full.png.png`
- **Design Archetype**: High-Craft Maximalist Pop-Editorial with Tactile Sticker Grammar, Organic Asymmetrical Containers, Monumental Typographic Banners, and Kinetic Marquee Dividers.
- **Core Emotional Tone**: Energetic, bold, tactile, delightfully unpretentious, high-flavor, and modern.

---

## 2. STATIC SCENE DECONSTRUCTION

```
================================================================================
[00] FLOATING HEADER (H: 80px)
     Logo Left | Nav Links Center-Right | High-Contrast Pill CTA Right
--------------------------------------------------------------------------------
[01] HERO SCENE (H: ~100vh / ~920px)
     Bright Vibrant Ground | Massive Sticker Headline ("Sparkles of Goodness")
     Center Hero Floating Product with Radial Halo
     Flanking Circular Carousel Navigation (< / >) | Bottom Pill CTA ("View More")
     Scalloped Organic Bottom Divider
--------------------------------------------------------------------------------
[02] CORE NARRATIVE TRILOGY — 3 STAGGERED ORGANIC PANELS (H: ~2400px)
     Continuous High-Saturation Contrast Canvas with Floating Micro-Elements
     • Panel 1 (Yellow Blob): Organic Floral Photo Cutout Left | Sticker Title + Copy Right
     • Panel 2 (Purple Blob): Sticker Title + Copy Left | Oval Photo Cutout Right
     • Panel 3 (Green Blob): Multi-Scalloped Photo Cutout Left | Sticker Title + Copy Right
--------------------------------------------------------------------------------
[03] PRODUCT FLAVOUR MATRIX & TAB BAR (H: ~900px)
     4-Segment Color-Coded Full-Width Tab Strip
     4-Column Grid on Dot-Pattern Neutral Substrate
     Floating Can Visuals -> Bold Color Title -> Ingredient Breakdown
--------------------------------------------------------------------------------
[04] STAGGERED TESTIMONIAL MASONRY (H: ~850px)
     5 High-Contrast Asymmetrical Rounded Cards with Varied Vertical Offsets
     Each Card Anchored by Stylized Flat Botanical / Subject Graphics Below
--------------------------------------------------------------------------------
[05] MONUMENTAL 3-TIER CONTRAST TEXT BANDS (H: ~450px)
     3 Full-Width Stacked High-Impact Color Strips
     Massive Condensed/Grotesque Uppercase Headlines Creating Rhythm Break
--------------------------------------------------------------------------------
[06] FAQ ACCORDION STACK (H: ~800px)
     Sticker Section Title | Wavy Header Transition
     6 Rounded Pill Accordion Triggers with Crisp Contrast Chevrons
--------------------------------------------------------------------------------
[07] KINETIC MARQUEE TICKER 1 (H: ~90px)
     Full-Width High-Speed Continuous Text Ribbon with Floral Graphic Glyphs
--------------------------------------------------------------------------------
[08] COMMUNITY & LIFESTYLE COLLAGE (H: ~950px)
     Staggered Headline ("Micha Brings People Together")
     Large Organic Lifestyle Photo Montage with Overlapping Tilted Sticker Badges
--------------------------------------------------------------------------------
[09] KINETIC MARQUEE TICKER 2 (H: ~120px)
     Eyebrow Pill Anchor + Monumental Hollow/Filled Marquee Text Strip
--------------------------------------------------------------------------------
[10] CONTACT / COLLABORATE SPLIT HUB (H: ~900px)
     Left: Sticker Headline + Value Prop + 3 Tactile White Pill Contact Channels + Address
     Right: Elevated White Form Card with Rounded Corners & Decorative Scalloped CTA
--------------------------------------------------------------------------------
[11] FOOTER (H: ~400px)
     Light Substrate | 3 Semantic Link Columns | Large Brand Identity Lockup
================================================================================
```

---

## 3. DESIGN GRAMMAR TAXONOMY

### 3.1 Composition Grammar
- **Rhythm**: Alternating between full-viewport saturated colored sections, multi-tone organic cards, Dot-grid neutral air sections, and full-width monumental horizontal bars.
- **Asymmetry**: Zigzag staggered content flows within the narrative trilogy; uneven vertical heights in the testimonial grid; tilted badge overlays on lifestyle imagery.
- **Layering & Depth**: Floating stickers with heavy drop shadows; overlapping badge stamps on image corners; floating particles and background polka dots.

### 3.2 Typography Geometry
- **Sticker Display Titles**: Monumental scale (font-size: `clamp(2.5rem, 6vw, 5.5rem)`), extra-bold/black weight, tight letter-spacing (`-0.03em`), thick contour/stroke (`4px - 8px white border or text-shadow`), solid directional drop shadow (`0 8px 0px rgba(0,0,0,0.8)`).
- **Monumental Banner Type**: Ultra-bold condensed sans (`clamp(2rem, 5vw, 4.5rem)`), uppercase, zero margin, line-height `1.05`.
- **Body / Narrative Typography**: Highly legible geometric grotesque or clean sans-serif with comfortable line-height (`1.6`), high contrast against dark or light containers.

### 3.3 Border & Radius Grammar
- **Sticker & Card Radii**: Large organic curves (`border-radius: 28px - 44px` on cards; `border-radius: 9999px` on pills and tickers).
- **Organic Cutouts**: Non-standard CSS `clip-path` masks (scalloped, floral, cloud, and rounded polygonal cutouts for images).
- **Borders**: Chunky solid borders (`3px - 6px`) on buttons, badge stickers, and form controls.

---

## 4. SIGNATURE MEMORABLE DEVICES (MINIMUM 5)

1. **Sticker-Contour Headline Architecture**: Every major section title looks like an extruded die-cut vinyl sticker with white contours and deep drop shadows.
2. **Organic Die-Cut Photo Framing**: Images live inside custom organic shapes (flowers, scallops, rounded organic blobs) rather than sterile rectangular cards.
3. **Stacked 3-Tier Monumental Typographic Ribbon**: Three full-width color-blocked strips carrying single giant sentences that completely dominate the viewport horizontally.
4. **Staggered Floating Testimonial Cards with Graphic Glyphs**: Testimonials float in varied heights with distinct background colors, each anchored at the base by a bold flat graphic icon.
5. **Dual Infinite Marquee Tickers with Graphic Separators**: High-velocity scrolling horizontal text ribbons serving as energetic section dividers.
6. **Tactile Pill Contact Stack**: Contact channels presented as elevated, pill-shaped tactile buttons stacked cleanly beside an elevated form card.

---

## 5. REFERENCE FIDELITY LOCK MATRIX

| Classification | Rules & Target Behaviors |
| :--- | :--- |
| **MUST PRESERVE** | • Exact 11-scene macro silhouette & spatial narrative order.<br>• Sticker-contour typography geometry on all primary titles.<br>• Organic die-cut image framing and asymmetrical staggered cards.<br>• 3-tier monumental horizontal banner block.<br>• Staggered masonry testimonials anchored with bold graphic icons.<br>• Dual kinetic infinite marquees.<br>• High-contrast, tactile pill buttons and interactive states. |
| **SHOULD PRESERVE** | • Background texture details (polka-dot grid accents on neutral sections, subtle ambient particle float).<br>• Hero central product showcase with carousel/flavor switching mechanism.<br>• Accordion FAQ with rounded pill triggers and animated chevrons.<br>• Lifestyle collage with tilted badge overlays. |
| **MAY ADAPT** | • Color palette strictly mapped to Bravo Burger brand colors (`Bravo Red`, `Midnight Noir`, `Cheddar Gold`, `Kraft Paper`, `Neon Cyan/White`).<br>• Graphic icons adapted from kombucha fruits to burger icons (burgers, fries, skull beer mugs, astronaut helmets, hops).<br>• Text copy and products strictly sourced from verified Bravo Burger intelligence. |
| **MUST NOT COPY** | • The `MiCha` logo, trademark, brand name, kombucha flavors, proprietary illustrations, or Singapore corporate contact details.<br>• Any generic SaaS/template shortcuts that dilute the reference's bold visual energy. |
