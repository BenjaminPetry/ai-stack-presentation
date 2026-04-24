---
id: "TASK-0012"
title: "Create image for: Context Engineering definition (Karpathy quote)"
status: "done"
linked_slide: "SI-context-engineering-definition"
linked_section: "SEC-context-engineering"
---

# Task

Generate a half-slide photo for the Context Engineering definition slide (ImageQuoteLayout). The image occupies the **left half** of the slide; the right half is a white background with the quote. High contrast and a strong left-edge composition are essential — the photo must not fight for attention with the quote text.

**Art direction:** The image should evoke "working memory" and "precision selection" — what goes in, and when. Think close-up of internal hardware with light, or a focused craftsperson composing something with deliberate intent, seen from the side. Cool purple light dominates. High contrast between shadow and a single bright accent.

**File to place after generation:** `presentations/demo/src/assets/context-engineering-definition-photo.png`
**Replace in:** `ContextEngineeringDefinitionSlide.tsx` — swap `what-is-a-prompt-photo.png` placeholder

Generated image prompts for use in Midjourney, DALL-E, or similar tools. Copy any prompt from the code blocks below.

---

### Prompt 1: Silicon Memory

Extreme close-up of a RAM module — memory chips in crisp focus, circuit traces receding into shallow depth of field. Cool violet-blue light rakes across the chips from the left, casting long micro-shadows between components. A single warm yellow LED indicator glows in the far corner of the board. No text visible. The composition is abstract and architectural — the hardware is beautiful, not technical.

```
Extreme close-up of a RAM memory module, chips in sharp focus with fine circuit traces receding into shallow depth of field. Cool violet-blue light raking across the surface from the left side, casting micro-shadows between components. A single warm yellow indicator LED glowing in the far background of the board. Abstract and architectural composition. Ultra-realistic photography, cinematic macro light, expedition-atelier aesthetic, cool purple ambient tones with a single warm yellow accent, extreme shallow depth of field, no text overlays, no labels visible. --ar 16:9
```

---

### Prompt 2: The Focused Craftsperson

A craftsperson seated at a workbench, photographed from the side, hands working over a precision mechanism — small gears or components being assembled with tweezers. Eyes focused downward, entirely absorbed. Cool purple window light from the left falls across their face and hands. A warm yellow lamp positioned slightly behind illuminates the work surface. A small bronze horse figurine on the shelf in the background, out of focus.

```
A craftsperson at a wooden workbench photographed from the side, hands holding fine tweezers assembling a small precision mechanism, face focused downward. Cool purple-toned natural light from a tall window on the left illuminating face and hands. A warm yellow lamp just behind the figure lights the work surface. A small bronze horse figurine on a background shelf, softly out of focus. Ultra-realistic photography, cinematic natural light, expedition-atelier aesthetic, craft workspace, cool purple ambient tones with warm yellow accent, shallow depth of field, no text overlays, no crowded spaces. --ar 16:9
```

---

### Prompt 3: The Composition Desk

A close view of a desk surface from a low angle — a selection of handwritten index cards, some face-up, others face-down, with a careful hand placing one card into a specific position among the others. Cool purple afternoon light from the left. One card near the edge is illuminated by a warm yellow candle flame. The act of arrangement is the subject — deciding what belongs, and where.

```
Close view of a dark wooden desk surface from a low angle, handwritten index cards arranged in a deliberate pattern, one hand placing a single card into a specific position. Some cards face-up, others face-down. Cool purple afternoon light from the left. A single candle with a warm yellow flame near the right edge illuminates one card. The act of deliberate arrangement is the subject. Ultra-realistic photography, cinematic natural light, expedition-atelier aesthetic, atelier workspace, cool purple ambient tones with warm yellow candle accent, shallow depth of field, no text overlays, no readable writing. --ar 16:9
```
