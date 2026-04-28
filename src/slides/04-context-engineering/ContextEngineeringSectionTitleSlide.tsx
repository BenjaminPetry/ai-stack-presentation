import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageSectionTitleLayout } from "@benjaminpetry/ai-slides-template-netlight";
import sectionBg from "../../assets/context-engineering-section-bg.png";

export const slideIntent: SlideIntent = {
  id: "SI-context-engineering-title",
  purpose: "Open the Context Engineering section and signal a gear-shift from understanding models to engineering what they see.",
  background: "This is the section divider slide. The previous section (Interaction Patterns) ended by revealing that a system prompt mixes behavioral instructions with project knowledge, and that breaks down across a shared project. This section title opens the resolution: the problem has a name and a discipline — context engineering.\n\nThe image should feel more \"engineering\" and less \"futuristic AI\" — the talk is making a practical point about craft, not hype.",
  notes: "Section title only — no spoken explanation yet.\nLet the word \"Context Engineering\" land before moving on.\nPause briefly; this is a vocabulary shift from the previous section.",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function ContextEngineeringSectionTitleSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} settings={slideSettings}>
      <ImageSectionTitleLayout
        title="Context Engineering"
        imageSrc={sectionBg}
      />
    </Slide>
  );
}
