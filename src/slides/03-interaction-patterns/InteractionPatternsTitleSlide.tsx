import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageSectionTitleLayout } from "@benjaminpetry/ai-slides-template-netlight";
import interactionPatternsSectionBg from "../../assets/interaction-patterns-section-bg.png";

export const slideIntent: SlideIntent = {
  id: "SI-interaction-patterns-title",
  purpose: "Open the Interaction Patterns section with a visual chapter break",
  background: "Section opener for SEC-interaction-patterns. Uses ImageSectionTitleLayout — full-bleed image with gradient overlay. Image placeholder until TASK-0016 is fulfilled.",
  notes: "\"Chat is where most of you started — but it's only one point on a much wider spectrum.\"\n\"This section is about that spectrum: the different ways you can interact with an LLM, and when each makes sense.\"\nPause briefly to let the section title land before proceeding.",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function InteractionPatternsTitleSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} settings={slideSettings}>
      <ImageSectionTitleLayout
        title="Interaction Patterns"
        imageSrc={interactionPatternsSectionBg}
      />
    </Slide>
  );
}
