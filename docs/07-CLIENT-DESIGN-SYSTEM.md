# BRAVO BURGER — CLIENT DESIGN SYSTEM SPECIFICATION (KDL V2)
**Document ID:** `docs/07-CLIENT-DESIGN-SYSTEM.md`  
**Phase:** 04 — Client Design System Translation  
**Law:** Reference DNA = Architecture. Client DNA = Identity.

---

## 1. CLIENT IDENTITY SYNTHESIS & SEMIOTIC FOUNDATION

Bravo Burger is an artisanal burger house and craft taproom (*Hamburgueria Artesanal & Chopperia*) operating in Saúde / Jabaquara, São Paulo. The brand identity balances:
1. **Artisanal Craftsmanship**: Hand-pressed 160g smash and blend patties, toasted artisanal brioche, melted cheddar cheese waterfalls, craft beer on tap.
2. **Playful Urban Personality**: Spaceman / Astronaut mascot (*O Bravo no Espaço*), vibrant neon salon lighting, comic-book pop energy, bold verbal tone (*"Apaixonante na mordida"*, *"O mais bravo da ZS"*).
3. **Neighborhood Gastronomic Authority**: 4.8 stars with 376 Google Maps reviews, premium local delivery, casual dine-in atmosphere.

---

## 2. COLOR SYSTEM

| Token Name | Value (HEX / RGB) | Source Evidence | Architectural Role | Strategic Rationale |
| :--- | :--- | :--- | :--- | :--- |
| `--color-brand-primary` | `#D8232A` (216, 35, 42) | Official Logo Exclamation Mark & Neon Wall Sign (`imgi_58`) | Brand Anchor, Header Bar, Key Badges, Scene Dividers | High-energy appetite stimulant; communicates passion, boldness, and flame-grilled flavor. |
| `--color-brand-secondary` | `#FFE814` (255, 232, 20) | Artisanal Brioche Crust & Melted Cheddar Layers (`imgi_27`, `imgi_52`) | Primary Hero Ground, Highlighting, Button Text | Evokes golden melted cheese and optimism; creates massive contrast against black sticker text. |
| `--color-brand-accent-purple` | `#6E3FB5` (110, 63, 181) | Salon Neon Glow & Coleslaw Purple Cabbage (`imgi_58`, `imgi_27`) | Fluted Banner CTA, Carousel Arrow Buttons, Floating Sparks | High-contrast complementary counterweight that gives the brand its modern urban edge. |
| `--color-brand-accent-green` | `#2E7D32` (46, 125, 50) | Fresh Crisp Lettuce, Jalapeño, Guacamole & Beer Hops (`imgi_45`, `imgi_47`) | Botanical Backdrops, Freshness Indicators, Organic Fruit Icons | Signals garden freshness and craft hop authenticity. |
| `--color-brand-noir` | `#0D0D0D` (13, 13, 13) | Cast-Iron Smash Griddle, Salon Industrial Wall, Logo Text | Sticker Headline Fill, Directional Shadows, Borders | Maximum legibility; anchors floating elements with tactile weight and print-comic punchiness. |
| `--color-brand-white` | `#FFFFFF` (255, 255, 255) | Brioche Sesame, Mayo Emulsion, Thick Text Outlines | Multi-directional Sticker Outlines, Header Typography | Creates sharp contrast against saturated backgrounds; defines 3D sticker contours. |
| `--color-bg-yellow-dot` | `rgba(216, 170, 0, 0.45)` | Micro-screen halftone texture on menu prints | Polka-dot Hero Texture Matrix | Elevates flat color into a tactile, retro-modern printed surface. |
| `--color-bg-red-dot` | `rgba(160, 20, 28, 0.40)` | Red halftone print pattern | Transition & Secondary Scene Dotted Texture | Seamless atmospheric continuity between scenes. |
| `--color-shadow-contact` | `rgba(0, 0, 0, 0.28)` | Natural ambient floor shadow under food photography | Burger Elliptical Ground Shadow | Grounds floating products in physical 3D space without artificial card borders. |

---

## 3. TYPOGRAPHY SYSTEM

| Role | Font Family | Weight | Scale / Geometry | Rationale |
| :--- | :--- | :--- | :--- | :--- |
| **Display (Sticker Title)** | `'Dela Gothic One', sans-serif` | 900 (Ultra Black) | `clamp(2.3rem, 4.6vw + 0.5rem, 4.2rem)`, Tracking `-0.025em` | Monumental Japanese/American pop-art grotesque. Thick ink-trap geometry holds the heavy white outline and black shadow effortlessly. |
| **Headline (Brand Logo & Subtitles)** | `'Outfit', 'Syne', sans-serif` | 800 / 900 (Heavy) | `1.85rem` (Header), `1.2rem` (Banners), Tracking `-0.02em` | Clean geometric construction that delivers instant brand recognition and bold authority. |
| **Body (Descriptions & Details)** | `'Plus Jakarta Sans', sans-serif` | 500 / 600 / 700 | `0.95rem` to `1.05rem`, Line Height `1.5` | Highly legible modern grotesque optimized for UI reading on both desktop and mobile viewports. |
| **Meta / Badges** | `'Plus Jakarta Sans', sans-serif` | 800 (Extra Bold) | `0.72rem` to `0.85rem`, Letter Spacing `0.18em` | Crisp microcopy for category labels, price tags, and operational hours. |
| **CTA / Buttons** | `'Dela Gothic One' & 'Outfit', sans-serif` | 800 / 900 | `0.95rem` to `1.15rem`, Uppercase, Spacing `0.04em` | Tactile command presence with high readability inside scalloped banner containers. |

---

## 4. IMAGE LANGUAGE

1. **Subject Isolation (Transparent Cutouts)**:
   - Primary hero showcase items must be isolated from their background using precise vector clipping paths to remove photographic clutter.
   - Products float freely in the environment, allowing background patterns and vector botanical elements to interact with them naturally.
2. **Organic Layering & Depth**:
   - Flat vector illustrations (hops, sliced tomatoes, citrus wheels, petals) bloom directly from behind the photographic product cutout.
   - The top of the product subtly overlaps the bottom edge of the headline, generating natural 3D depth without overwhelming typography.
3. **Contact Shadow Geometry**:
   - Soft elliptical radial gradient shadows (`rgba(0, 0, 0, 0.28)`) anchor the product at its base, pulsating gently in sync with the levitation cycle.
4. **Photo Quality & Authenticity**:
   - Real client assets only: 100% verified Bravo Burger photography (Brioche buns, melted cheddar, double smash patties, cold chopp).

---

## 5. GRAPHIC LANGUAGE

1. **Halftone Dotted Matrix**: Regular `26px x 26px` dotted grid texture on saturated color grounds (`#FFE814` and `#D8232A`), creating a tactile graphic novel aesthetic.
2. **3D Sticker Extrusion**: Multi-directional 8-point white contour stroke (`-4px` to `+4px`) followed by directional solid black extrusion (`0 8px 0 #000`) and soft ambient blur (`0 16px 24px rgba(0,0,0,0.28)`).
3. **Fluted / Scalloped Banner Geometry**: Custom pill banner containers flanked by three-lobed floral notch ends, framing primary CTA triggers.
4. **Straddling Boundary Icons**: Sliced citrus wheels, ripe tomato cross-sections, hop cones, bacon slices, and beer mugs straddling horizontal section boundaries at the 50% line.

---

## 6. UI LANGUAGE & INTERACTIVE STATES

1. **Header Navigation Bar**:
   - Fixed height (`64px` desktop / `58px` mobile), full-bleed solid coral-red ground (`#D8232A`).
   - Links hover with smooth opacity transitions (`opacity: 0.8`), active link marked with a clean white underline (`2px`).
2. **Pill Action Triggers**:
   - Header CTA: Pure white rounded pill with bold `#D8232A` text, translating upward (`translateY(-2px)`) on hover with drop shadow elevation.
   - Banner CTA: Deep purple container with `#FFE814` text and scalloped notch ears, translating `translateY(-3px)` on hover with solid 9px black shadow.
3. **Carousel Navigation Controls**:
   - 58px circular buttons in `#6E3FB5` with 3.5px yellow chevron arrows (`#FFE814`), scaling to `1.1` on hover and `0.95` on click.

---

## 7. MOTION PERSONALITY

- **Hero Levitation**: Smooth `4.8s` continuous floating keyframe cycle (`translateY(-10px)`) paired with inverse contact shadow scaling (`scale(0.92)`).
- **Interactive Carousel Switching**: Spring-loaded cubic-bezier entrance (`all 280ms cubic-bezier(0.34, 1.56, 0.64, 1)`) with horizontal translation glide and scale pop.
- **Button Micro-Interactions**: Snappy 180ms elastic press response with tangible mechanical depth.
- **Accessibility / Reduced Motion**: Complete animation suppression via `@media (prefers-reduced-motion: reduce)`.

---

## 8. CODE TOKEN ENFORCEMENT

All design tokens are codified in `style.css` under `:root` and applied consistently across desktop (1440px) and mobile (390px) viewports.
