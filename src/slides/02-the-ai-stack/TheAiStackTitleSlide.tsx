import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageSectionTitleLayout } from "@benjaminpetry/ai-slides-template-netlight";
import theAiStackBg from "../../assets/the-ai-stack-section-bg.png";

export const slideIntent: SlideIntent = {
  id: "SI-the-ai-stack-title",
  title: "The AI Stack",
  purpose: "Mark the transition into the AI stack section — how LLMs are assembled into production applications.",
  background: "Section title slide; follows the core LLM concepts and opens the layer above: applications, tools, and MCP.",
  type: "structure",
};

export const slideSettings: SlideSettings = {};

export function TheAiStackTitleSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} settings={slideSettings}>
      <ImageSectionTitleLayout
        title="The AI Stack"
        imageSrc={theAiStackBg}

      />
    </Slide>
  );
}
