---
title: "Slide Style"
---

# Slide Style

How slides are composed visually.

## Layout preferences

- **Title slides**: full-bleed brand imagery, large headline, minimal subtitle.
- **Section openers**: one sentence stating the section's core question, plus the section number from the agenda. Generous whitespace.
- **Content-dense slides**: one primary idea per slide. Use two-column layouts (text + visual) or a single centered diagram; avoid grids of small tiles.
- **Closing / call-to-action slides**: one takeaway, one next step. No bullet list of nine points.

## Typography

- Headline weight: bold; generous size; one short line.
- Body weight: regular; clear hierarchy via size and spacing, not colour.
- Scale: generous — slides read at the back of the room.

## Density

One idea per slide. If a slide needs two ideas, it's two slides. Reference-sheet slides (diagrams, tables) are allowed but labelled explicitly as reference material.

## Imagery placement

- Full-bleed for openers, closings, mood shots; text laid over a quiet area of the image.
- Inline for content slides: image on one side, text on the other. Keep the image large enough to carry weight.
- Avoid tiny decorative images that add nothing.
- Captions only when they add information the image cannot show on its own.

## Layout guardrails

- Prefer `flex` over `grid` unless `grid` clearly solves a real layout problem better.
- Don't use `position: absolute` as a general layout tool; reserve it for bounded overlays or animations.
- Always set `width`, `height`/`min-height`, `min-width`, `box-sizing`, and `overflow` deliberately on anything that could otherwise collapse, overlap, or clip.
- For flex children, handle shrinking and growth explicitly. Use `min-width: 0` when content must be allowed to shrink.
- Do not wrap full-slide content in `BrandBox` just for a background; use `BrandBox` only for callout cards, labelled nodes, or discrete elements.

## Animations

- Default to stillness. Animate only when motion reveals sequence (before/after, step-by-step build, state change).
- When animating alternate states of the same UI block, prefer overlay techniques that preserve real content sizing — a bounded overlay grid, not absolute-positioned stacks with guessed heights.
- No decorative transitions (no fly-in, no bounce, no parallax for parallax's sake).

## Accessibility notes

- Contrast: at least WCAG AA for text over imagery. When in doubt, add a subtle dark or light overlay over the image before placing text.
- Colour-blind safety: don't rely on colour alone to distinguish categories (especially the rainbow DEI palette). Pair with shape, position, or label.
- Font size: readable at the back of a large room — body text ≥ 24 px when projected.
