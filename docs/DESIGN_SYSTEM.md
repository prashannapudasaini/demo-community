# Design System Specification — AURORA GROUP

## 1. Color Tokens (Creamy White & Champagne Luxury Direction)

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bg-primary` | `#F8F5EE` | Primary creamy-white canvas |
| `--bg-secondary` | `#F1EBDD` | Warm sandstone alternate bands |
| `--bg-ivory` | `#FFFDF7` | Elevated editorial paper cards & light surfaces |
| `--bg-dark` | `#1C1D18` | Occasional cinematic dark contrast bands (Flashlight & Footer) |
| `--accent-champagne` | `#D9C6A1` | Hairline rules, delicate highlights, muted borders |
| `--accent-gold` | `#B69A67` | Muted gold labels, active markers, editorial accents |
| `--accent-olive` | `#41483A` | Controlled organic accent for sustainability & civic tags |
| `--text-charcoal` | `#24251F` | Primary high-contrast body and display typography |
| `--text-warm-grey` | `#858176` | Secondary captions, metadata, muted labels |
| `--cream-gradient` | `linear-gradient(135deg, #FFFDF7 0%, #F5EEDC 48%, #EAE0CD 100%)` | Ambient editorial gradients |

## 2. Typography Scale

- **Display Serif:** `Cormorant Garamond`, `Playfair Display`, Georgia, serif — architectural headings, oversized section numbers, pull quotes.
- **Editorial Sans:** `Manrope`, `Inter`, system-ui, sans-serif — UI controls, metadata, dense specifications, body paragraphs.
- **Fluid Scale:** Controlled via CSS `clamp()` to prevent awkward wrapping on narrow viewports while preserving monumental desktop presence.

## 3. Signature Motion System (GSAP + ScrollTrigger + Lenis)

- **Silk Page Effect:** Soft mask clip-path transitions & subtle vertical silk veil on route changes and hero image reveals.
- **Flashlight Mode:** Cursor-tracked radial illumination on dark architectural canvas (`#1C1D18`), zero continuous RAF loop (event-driven CSS custom property updates via `gsap.quickTo`), static warm reveal fallback on touch/reduced motion.
- **Pond Ripple Effect:** Restrained CSS/SVG expanding concentric water ripple on pointer interaction over selected courtyard/water photography.
- **Book Flip Effect:** Interactive multi-chapter editorial folio with 3D perspective page-turn (and accessible step controls + mobile stacked fallback).
- **Liquid Glass:** Restrained translucent frosted surfaces (`backdrop-filter: blur(18px)`) with crisp 1px champagne specular edge for floating navigation pill and overlay controls.
- **Cleanup & Accessibility:** Every component isolates animations inside `gsap.context()` + `gsap.matchMedia()` and honors `prefers-reduced-motion: reduce`.
