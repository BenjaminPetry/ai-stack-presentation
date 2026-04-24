---
id: TASK-0005
title: 'Create image: activity slide background (hands at the bench)'
status: done
linked_slide: SI-audience-setup
linked_section: ''
---

This image will be used as the **consistent background across all activity slides** in the presentation. It should signal "work mode" — every time this image appears, the audience knows they're about to do something themselves.

Unlike the title slide image (which shows the atelier *space*), this image shows the atelier *act* — hands in motion, craft underway. Same world, different moment.

The image is used as a full-bleed background with a semi-transparent dark overlay (`rgba(0,0,0,0.52)`) and white text + white panels on top. The image only needs to read as a mood — sharp detail is not required.

Once the image is ready, replace the placeholder in `src/slides/AudienceSetupSlide.tsx` (and all other activity slides) by importing the file and passing it as `imageSrc` to `ActivityLayout`.

---

### Prompt 1: Hands at the workbench

Hands working at an atelier workbench — the act of making, mid-process, intimate and focused.

```
Close-up of a craftsperson's hands working at a wide wooden workbench, arranging small mechanical components and copper wire, late afternoon light from a high window casting long shadows across the bench surface, cool purple ambient light mixing with warm yellow from a single desk lamp, tools laid out in order along the back edge, a partially assembled object in the centre, dust motes in the air, ultra-realistic photography, shallow depth of field, no face visible, expedition-atelier aesthetic, cinematic natural light, no text, no neon, no stock photo aesthetic
--ar 16:9
```

---

### Prompt 2: The open notebook

A craftsperson's notebook open on a workbench — blank pages, a pen mid-sentence, tools nearby — evoking the moment just before work begins.

```
An open leather notebook on a craftsperson's workbench, a fountain pen resting mid-page, handwritten sketches barely visible, small mechanical parts and copper wire at the edge of the frame, cool purple light from a window on the left, a warm yellow lantern behind the notebook casting soft shadow across the pages, shallow depth of field with background workshop shelves slightly blurred, ultra-realistic photography, atelier-expedition aesthetic, no visible text on the page, no neon, no stock photo look
--ar 16:9
```

---

### Prompt 3: The lit keyboard in the atelier

A laptop keyboard lit by a warm lamp in a craftsperson's workshop — the moment where digital craft meets the atelier world.

```
A laptop keyboard on a wide wooden workbench in a craftsperson's atelier, lit by a single warm yellow desk lamp, cool purple ambient light from a tall window on the left, small brass instruments and rolled paper in the background, the screen glow partially visible but screen content not readable, shallow depth of field, atelier-expedition aesthetic, ultra-realistic photography, cinematic light, no visible UI elements or text, no neon, no stock photo aesthetic
--ar 16:9
```
