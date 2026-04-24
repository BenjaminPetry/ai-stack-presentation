# Presentation Agent Guide: `demo`

- Always read `docs/context/brief.md` (or the active brief file) before any content or code changes.
- Keep slide intent and references aligned with current context docs.
- If the user did not explicitly decide something, do not decide it for them; mark it as open, `To be discussed`, or propose options separately.
- Keep brief and presentation docs grounded in user input; use questions to drive clarity and decisions rather than inferred content.
- After code changes, run lint and typecheck/build for this presentation.
- For slide layout work, prefer `flex` over `grid` unless `grid` clearly solves a real layout problem better. Do not default to `grid`.
- Do not use `position: absolute` as a general layout tool. Only use it for bounded overlays or deliberate animation states, and then give the parent an explicit sizing strategy so width and height still come from real content.
- In slide SCSS, always set `width`, `height`/`min-height`, `min-width`, `box-sizing`, and `overflow` deliberately when a component can otherwise collapse, overlap, or clip incorrectly. Do not leave these to chance.
- For flex children, explicitly handle shrinking and growth. Use `min-width: 0` when content must be allowed to shrink inside a flex row.
- Avoid shared section SCSS files for multiple slides. Each slide component should own its accompanying SCSS file.
- Keep slide text minimal. Slides support the spoken explanation; they should not restate the whole narration.
- Reusable visuals such as probability tables or chat message rendering should be extracted into shared presentation components instead of being reimplemented per slide.
- When animating alternate states of the same UI block, prefer overlay techniques that preserve real content sizing, for example a bounded overlay grid, rather than absolute-positioned stacks with guessed heights.
- Do not wrap the main slide content in a `BrandBox` container just to add a background. Slide content should either be centred in the available space or spread horizontally to fill it. Use `BrandBox` only for individual callout cards, labelled nodes, or discrete visual elements — not as a full-slide canvas.
