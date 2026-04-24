---
id: TASK-0021
title: 'Create image for: The Bigger Picture section title'
status: done
linked_slide: SI-future-bigger-picture-title
linked_section: SEC-bigger-picture
---

# Task

Generate a full-bleed background image for the section title slide. The image fills the entire slide — a wide landscape with strong depth works best.

**Art direction:** The image should evoke the edge of the known and something larger ahead — a vast horizon, the moment before a long journey begins, the tension between what is visible and what is just out of reach. The feeling is: everything we've seen is the starting point, not the destination. Cool and expansive, with a single warm light on the horizon or in the distance.

**File to place after generation:** `presentations/demo/src/assets/bigger-picture-section-bg.png`
**Replace in:** `FutureBiggerPictureTitleSlide.tsx` — add `imageSrc={biggerPictureBg}` prop

---

### Prompt 1: The Horizon at Last Light

A wide open landscape at dusk — flat land stretching to a distant horizon. The sky is a deep blue-purple gradient with the last light of the sun creating a single warm amber line at the horizon. A lone explorer stands in the far foreground, very small against the scale of the scene. The sky is vast and uncluttered. A small carved horse detail on a rock in the lower foreground.

```
A wide open landscape at dusk, flat land stretching to a distant horizon. Deep blue-purple sky gradient with a single warm amber glow at the horizon. A lone explorer very small in the far foreground. Sky vast and uncluttered. Small carved horse detail on a rock in the lower foreground. Ultra-realistic photography, cinematic natural light, expedition-atelier aesthetic, cool purple ambient tones with a single warm amber horizon light, wide angle, no text overlays, no crowded spaces, no neon lighting. --ar 16:9
```

---

### Prompt 2: The Edge of the Map

A cartographer's table at the edge of a cliff, overlooking an enormous uncharted landscape at dawn. The map on the table ends where the cliff begins — everything beyond it is unknown and vast. A single warm lantern lights the table from below. The horizon beyond glows with cool blue-purple morning light. A small bronze horse figurine anchors one corner of the map.

```
A cartographer's table at the edge of a cliff overlooking an uncharted landscape at dawn. Map on the table ending at the cliff edge. Single warm lantern lighting the table from below. Horizon glowing with cool blue-purple morning light. Small bronze horse figurine anchoring one corner of the map. Ultra-realistic photography, cinematic natural light, expedition-atelier aesthetic, cool purple ambient tones with a single warm yellow lantern accent, wide angle, no text overlays, no crowded spaces, no neon lighting. --ar 16:9
```

---

### Prompt 3: The Long Road Forward

A long empty road stretching straight into the distance, flanked by open moorland under a dramatic blue-purple sky. The road narrows to a single point on the horizon where a faint warm glow suggests something ahead. The foreground is in cool shadow. A weathered signpost with no text stands at the roadside. A horse silhouette grazes in the far middle distance.

```
A long empty road stretching to the horizon flanked by open moorland under a dramatic blue-purple sky. Road narrowing to a faint warm glow at the horizon. Cool shadow in the foreground. Weathered signpost with no text at the roadside. Horse silhouette grazing in the far middle distance. Ultra-realistic photography, cinematic natural light, expedition-atelier aesthetic, cool purple ambient tones with a single warm horizon glow, wide angle, no text overlays, no crowded spaces, no neon lighting. --ar 16:9
```
