# 05 — REFERENCE MOTION MAP: BRAVO BURGER
## Kinetic Grammar, Transition Curves & Interactive Choreography

---

## 1. MOTION GRAMMAR & PHILOSOPHY

Motion in the reference is **tactile, energetic, springy, and playful**, perfectly mirroring the physical pop of a beverage or the hearty bite of a smash burger. It avoids slow, sterile corporate fades in favor of punchy pop-ins, buoyant hover states, and smooth continuous kinetic ribbons.

---

## 2. TIMING & EASING TOKENS

```css
:root {
  --ease-elastic: cubic-bezier(0.34, 1.56, 0.64, 1);   /* For sticker pops, buttons, badge appearances */
  --ease-smooth: cubic-bezier(0.16, 1, 0.3, 1);       /* For accordions, tab transitions, slide changes */
  --ease-linear: linear;                              /* Exclusively for infinite marquee scrolls */
  --dur-fast: 180ms;
  --dur-base: 320ms;
  --dur-slow: 600ms;
}
```

---

## 3. COMPONENT-SPECIFIC MOTION SPECIFICATIONS

### 3.1 Header Transformation
- **Initial State**: Transparent background, full-height (80px), white/red logo, pill CTA visible.
- **On Scroll (> 60px)**: Transitions background to high-opacity `rgba(13, 13, 13, 0.92)` with `backdrop-filter: blur(12px)`, border-bottom `1px solid rgba(255,255,255,0.08)`, and height smoothly shrinks to 68px (`transition: all var(--dur-base) var(--ease-smooth)`).

### 3.2 Hero Entrance Sequence
1. `0ms - 200ms`: Navbar slides down from `translateY(-100%)` to `0`.
2. `150ms - 450ms`: Massive sticker headline `"Bravo na qualidade, apaixonante na mordida"` scales up from `0.92` to `1.0` with `--ease-elastic` and opacity `0 -> 1`.
3. `300ms - 700ms`: Hero burger image (`imgi_27`) floats upward from `translateY(40px)` with subtle radial halo expansion.
4. `500ms+`: Continuous subtle idle floating animation on the hero burger:
   `@keyframes heroFloat { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-8px) rotate(1deg); } }` (Duration: 4.5s, Infinite, Ease-in-out).

### 3.3 Hero Carousel / Flavour Switch Mechanism
- Clicking `<` or `>` arrow triggers:
  - Current product: Scales down to `0.85`, blurs (`filter: blur(4px)`), and fades out (`opacity: 0`) in 180ms.
  - New product: Enters from corresponding side with slight scale overshoot (`0.9 -> 1.05 -> 1.0`) in 320ms using `--ease-elastic`.
  - Background radial gradient shifts color accent smoothly (`transition: background 400ms ease`).

### 3.4 Kinetic Infinite Marquees
- Uses pure hardware-accelerated CSS `transform: translateX(0)` to `transform: translateX(-50%)`.
- Duration: 24s for Ticker 1, 30s for Ticker 2.
- `animation: marqueeTranslate 24s linear infinite;`
- Hover state: Marquee gently slows down on hover (`animation-play-state: paused` or 2x duration).

### 3.5 Asymmetrical Narrative Blob Panels
- Staggered scroll entrance: When panel enters viewport threshold (20%), container expands with organic scale and subtle rotation correction (`transform: scale(0.96) rotate(-1deg) -> scale(1) rotate(0deg)`).
- Image inside organic mask has subtle parallax zoom on scroll (`transform: scale(1.0 + scrollOffset * 0.0005)`).

### 3.6 Interactive Product Tabs
- Clicking a tab category:
  - Active tab indicator slides smoothly to selected tab.
  - Product grid cards fade/stagger in (`opacity: 0, translateY(15px) -> opacity: 1, translateY(0)` with 40ms stagger per card).

### 3.7 Staggered Testimonial Cards
- Hover State: Card lifts upward (`transform: translateY(-8px)`), drop shadow expands (`box-shadow: 0 16px 32px rgba(0,0,0,0.25)`), and the underlying flat graphic icon executes a playful micro-tilt (`transform: rotate(6deg) scale(1.1)`).
- Timing: `var(--dur-fast)` with `--ease-elastic`.

### 3.8 FAQ Accordion Smooth Expansion
- Clicking an accordion item:
  - Active trigger background brightens; chevron rotates `180deg` (`transition: transform var(--dur-base) var(--ease-smooth)`).
  - Content container animates using CSS `grid-template-rows: 0fr -> 1fr` for buttery-smooth height interpolation without JS layout thrashing.

### 3.9 Tactile Buttons & Badges
- **Hover**: `transform: translateY(-3px) scale(1.02); box-shadow: 0 8px 20px rgba(227, 27, 35, 0.4);`
- **Active / Press**: `transform: translateY(1px) scale(0.98); box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);`

---

## 4. ACCESSIBILITY & REDUCED MOTION SAFETY

```css
@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  .marquee-track {
    animation: none !important;
    overflow-x: auto;
  }
}
```
