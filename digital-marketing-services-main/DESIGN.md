# GrowthForge — UI/UX Design System

This document is the design spec behind the live template. Use it to recreate the Figma file, or import the live site directly into Figma with the **“html.to.design”** plugin (paste the Pages URL) for an editable design in minutes.

## Brand
- **Name:** GrowthForge
- **Voice:** confident, outcome-driven, modern B2B.
- **Positioning:** full-funnel digital marketing built around revenue.

## Color tokens
| Token | Hex | Use |
|---|---|---|
| bg | #0b0f1a | Page background |
| surface | #111726 | Section / card base |
| surface-2 | #161d30 | Cards, inputs |
| text | #e7ecf5 | Primary text |
| muted | #9aa6bf | Secondary text |
| brand | #6d5efc | Primary / gradients |
| brand-2 | #22d3ee | Accent / gradients |
| accent | #ff5d8f | Errors / highlights |

Primary gradient: `linear-gradient(90deg, #6d5efc, #22d3ee)`.

## Typography
- **Display / headings:** Sora (600–800), tight letter-spacing (-0.02em).
- **Body / UI:** Manrope (400–700).
- Scale: H1 clamp 2.2–3.6rem, H2 clamp 1.8–2.6rem, body 1rem, lead 1.08rem.

## Spacing & radius
- Section padding: 84px vertical.
- Container max-width: 1160px, side padding 22px.
- Radius: 18px (cards), 12px (buttons), 999px (pills).
- Shadow: `0 20px 50px rgba(0,0,0,.35)`.

## Components
- **Buttons:** primary (gradient), ghost (surface), sizes sm/base/lg, block variant.
- **Cards:** surface-2 + 1px border (rgba white 8%) + radius 18px.
- **Sliders:** arrows + animated dots, responsive per-view (3 / 2 / 1), autoplay + swipe.
- **Pricing plan:** popular variant gets brand border, glow, badge, slight lift.
- **Form fields:** labelled, inline validation, accent error state.

## Page sections (top to bottom)
1. Sticky nav (blur) + mobile hamburger
2. Hero — headline, sub-headline, dual CTA, stats, floating proof cards
3. Client logos strip
4. Pain points (3 cards)
5. Solution / value + outcome stat cards
6. **Services carousel** (SEO, Paid Ads, Social, Branding, Content, Web/CRO)
7. **Pricing** — 4 plans (Brand Kickstart, Growth Engine, Revenue Accelerator, Infinity Enterprise)
8. Comparison table
9. Trust — result stats + testimonials carousel + logos
10. Final CTA + inquiry form
11. Footer

## Pricing
| Plan | Price | For |
|---|---|---|
| Brand Kickstart | ₹9,999/mo + 18% GST | New businesses, 1 channel |
| Growth Engine *(popular)* | ₹24,999/mo + 18% GST | Scaling traffic & leads, 3 channels |
| Revenue Accelerator | ₹49,999/mo + 18% GST | Aggressive growth, all channels |
| Infinity Enterprise | Custom | Large / multi-brand |

## Responsiveness
- Breakpoints: 980px (4→52 cols, slider 3→2), 760px (mobile nav, slider → 1, stacked grids), 480px (single-column pricing).
- Mobile-first interactions: hamburger nav, swipeable sliders, full-width CTAs.

## Accessibility
- Semantic landmarks, labelled form fields, aria on nav toggle and slider controls, visible focus outlines, sufficient contrast on dark surface.
