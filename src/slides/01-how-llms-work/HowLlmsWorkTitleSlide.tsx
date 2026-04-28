import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageSectionTitleLayout } from "@benjaminpetry/ai-slides-template-netlight";
import howLlmsWorkTitleBg from "../../assets/how-llms-work-title-bg.png";

export const slideIntent: SlideIntent = {
  id: "SI-how-llms-work-title",
  purpose: "Mark the shift from the opening material into the conceptual foundation: what LLMs are actually doing.",
  background: "This section title comes immediately after the intro and agenda material. Its job is to slow the pace slightly and tell the audience that the next few minutes are about understanding the mechanism, not just admiring outcomes.",
  notes: "*\"We just saw what feels like magic. Now let me show you what we're actually dealing with.\"*\nKeep this brief.\nPromise a practical mental model: no math, no transformer deep dive, just enough to explain both strengths and weird failures.",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function HowLlmsWorkTitleSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} settings={slideSettings}>
      <ImageSectionTitleLayout
        title="How Large Language Models Work"
        imageSrc={howLlmsWorkTitleBg}
      />
    </Slide>
  );
}
