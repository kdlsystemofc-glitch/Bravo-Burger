# 08 — MOTION IMPLEMENTATION: BRAVO BURGER
## Motion Grammar, Physics Curves & Interaction Fidelity (KDL V2)

---

## 1. MOTION ARCHITECTURE & PHILOSOPHY

The motion system for **Bravo Burger** faithfully captures the kinetic energy, tactile springiness, and joyful rhythm of the approved reference (`micha.asia`). Motion serves clear narrative and functional roles:
- Providing immediate tactile feedback on interactive triggers (pill buttons, category tabs, carousel arrows).
- Introducing sections with organic spring curves (`--ease-elastic`) rather than sterile corporate fades.
- Maintaining continuous living presence through subtle ambient loops (burger floating, shadow pulsing, infinite marquees).
- Ensuring 60fps silky smooth performance with pure hardware-accelerated transforms (`transform`, `opacity`) and strict `prefers-reduced-motion` compliance.

---

## 2. TIMING & EASING TOKENS

```css
:root {
  /* Physics Timing Curves */
  --ease-elastic: cubic-bezier(0.34, 1.56, 0.64, 1);   /* For buttons, arrows, badge tilts, sticker pops */
  --ease-smooth: cubic-bezier(0.16, 1, 0.3, 1);       /* For accordions, scroll reveals, header elevation */
  
  /* Duration Constants */
  --dur-fast: 180ms;   /* Tactile hover, clicks, arrow taps */
  --dur-base: 320ms;   /* Category tab switch, accordion expand */
  --dur-slow: 600ms;   /* Viewport entry transitions */
}
```

---

## 3. SCENE-BY-SCENE MOTION SPECIFICATIONS

### Scene 00: Top Navigation Bar
- **Trigger**: Window scroll threshold (`scrollY > 30px`).
- **Target**: `#mainHeader` and `.nav-link`.
- **Property**: `box-shadow: 0 6px 20px rgba(0,0,0,0.28)`, `nav-link::after` underline slider.
- **Duration**: `320ms` (`--dur-base`).
- **Easing**: `--ease-smooth`.
- **Scroll Relationship**: Sticky at top (`position: sticky; top: 0`). Scrollspy continuously tracks section boundaries and animates the yellow underline marker to the active link.
- **Responsive Behavior**: On mobile (`<= 1024px`), hamburger toggle expands a dropdown menu with animated bar rotation.

### Scene 01: Hero Showcase & Carousel
- **Trigger 1**: Page load (Hero Entrance).
  - **Target**: `.hero-title-container`, `#mainBurgerImg`.
  - **Property**: `opacity: 0 -> 1`, `transform: scale(0.88) translateY(-20px) -> scale(1) translateY(0)`.
  - **Duration**: `650ms`.
  - **Easing**: `--ease-elastic`.
- **Trigger 2**: Continuous Ambient Idle.
  - **Target**: `#mainBurgerImg` and `.burger-contact-shadow`.
  - **Property**: `@keyframes burgerFloat` (`translateY(0px) rotate(0deg) -> translateY(-10px) rotate(1deg)`) and `@keyframes shadowPulse` (`scale(1) opacity(0.28) -> scale(0.92) opacity(0.18)`).
  - **Duration**: `4.8s` infinite ease-in-out.
- **Trigger 3**: Carousel Arrow Click (`#heroPrevBtn`, `#heroNextBtn`).
  - **Target**: `#mainBurgerImg` and `#burgerBadgeText`.
  - **Property**: Exit with `scale(0.85) translateX(±40px) rotate(±4deg) opacity(0)` (160ms), then Entry with `scale(1) translateX(0) rotate(0deg) opacity(1)` (340ms).
  - **Easing**: `--ease-elastic`.

### Scene 02: Narrative Trilogy (3 Organic Staggered Panels)
- **Trigger**: Scroll intersection (Viewport entry at 12% threshold).
- **Target**: `.narrative-card` (Panel 1, Panel 2, Panel 3).
- **Property**: `opacity: 0 -> 1`, `transform: translateY(40px) scale(0.96) -> translateY(0) scale(1)`.
- **Duration**: `600ms`.
- **Easing**: `--ease-elastic`.
- **Hover Micro-interaction**: Hovering over a card rotates its background floral SVG ring by `15deg` and scales the circular food photo to `1.05`.

### Scene 03: Product & Flavor Matrix Tabs
- **Trigger**: Tab button click (`.flavor-tab-btn`).
- **Target**: Active tab button and `.flavors-grid-container`.
- **Property**: Active tab gains solid black bottom inset bar (`box-shadow: inset 0 -4px 0 #000`); product grid executes a fast tactile scale pulse (`scale(0.98) -> scale(1)` with `opacity: 0.4 -> 1`) in 160ms.
- **Easing**: `--ease-smooth`.
- **Product Card Hover**: Floating product frame lifts `translateY(-10px) scale(1.07)` with dynamic shadow bloom.

### Scene 04: Staggered Social Proof Masonry
- **Trigger 1**: Scroll entry into viewport.
  - **Target**: `.review-card` (1 to 5).
  - **Property**: Staggered pop-in with `80ms` delay interval per column.
  - **Duration**: `500ms`.
- **Trigger 2**: Card Hover.
  - **Target**: `.review-card`.
  - **Property**: `transform: translateY(-8px) scale(1.02); box-shadow: 0 12px 0 #000000, 0 20px 30px rgba(0,0,0,0.28);`.
  - **Easing**: `--ease-elastic`.

### Scene 05: Monumental 3-Tier Banner
- **Trigger**: Cursor hover over tier strips (`.tier-red`, `.tier-purple`, `.tier-green`).
- **Target**: Individual tier band.
- **Property**: `filter: brightness(1.06)`.
- **Duration**: `180ms`.

### Scene 06: FAQ Accordion Stack
- **Trigger**: Click on `.faq-trigger`.
- **Target**: `.faq-item`, `.faq-icon-circle`, `.faq-answer`.
- **Property**:
  - Chevron icon flips `transform: rotate(180deg)` using `--ease-elastic`.
  - Accordion body smoothly interpolates `max-height: 0 -> 240px` and padding `0 -> 1.5rem`.
  - Border radius expands from pill (`9999px`) to rounded card (`28px`).
- **Duration**: `360ms`.
- **Easing**: `--ease-smooth`.

### Scenes 07 & 09: Kinetic Infinite Marquee Ribbons
- **Trigger**: Continuous autonomous scrolling.
- **Target**: `.marquee-track`.
- **Property**: Hardware-accelerated `transform: translateX(0) -> transform: translateX(-50%)` with `will-change: transform`.
- **Duration**: `25s` linear infinite.
- **Hover Micro-interaction**: Hovering over the ribbon pauses the scroll (`animation-play-state: paused`) for comfortable legibility.

### Scene 08: Community & Lifestyle Showcase
- **Trigger 1**: Scroll entry into viewport.
  - **Target**: `.community-photo-wrapper`.
  - **Property**: `opacity: 0 -> 1`, `transform: scale(0.95) -> scale(1)` (600ms).
- **Trigger 2**: Tilted Badge Sticker Hover.
  - **Target**: `.badge-left`, `.badge-right`.
  - **Property**: Left badge rotates from `-6deg` to `-2deg` with `scale(1.1) translateY(-4px)`; right badge rotates from `7deg` to `2deg` with `scale(1.1) translateY(-4px)`.
  - **Easing**: `--ease-elastic`.

### Scene 10: Contact & Action Hub
- **Trigger**: Cursor hover on action pills (`.btn-contact-pill`).
- **Target**: `.btn-contact-pill` and child `.pill-icon`.
- **Property**: Pill translates forward `translateX(8px) translateY(-3px)`; emoji icon rotates `rotate(8deg) scale(1.2)`.
- **Duration**: `180ms` (`--dur-fast`).
- **Easing**: `--ease-elastic`.

---

## 4. PERFORMANCE & REDUCED MOTION SAFEGUARDS

1. **Zero Layout Thrashing**: All animations animate GPU-composited CSS properties (`transform`, `opacity`, `filter`). No direct width/height manipulation during continuous scroll.
2. **IntersectionObserver**: Listeners are attached once and unobserved after initial viewport reveal.
3. **Passive Scroll Listeners**: Header scroll listener runs with `{ passive: true }` to maintain 60fps scrolling on both desktop and mobile devices.
4. **`prefers-reduced-motion` Enforcement**:
   - Marquee tracks stop scrolling and become accessible horizontal containers.
   - Entrance translations and scales are disabled (`opacity: 1; transform: none;`).
   - Transition durations are collapsed to `0.01ms`.

---

## 5. VERIFICATION

- Tested interactive carousel slide transitions (Forward / Backward navigation with overshoot).
- Tested FAQ accordion single-item expansion and chevron animation.
- Tested mobile hamburger menu slide and overlay.
- Verified scrolling smoothly from top to bottom on Desktop (1440px) and Mobile (390px).
