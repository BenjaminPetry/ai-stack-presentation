import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageQuoteLayout } from "@benjaminpetry/ai-slides-template-netlight";
import promptPhoto from "../../assets/what-is-a-prompt-photo.png";

export const slideIntent: SlideIntent = {
  id: "SI-what-is-a-prompt",
  purpose: "Briefly define a prompt in plain language before going deeper into tokens and prediction.",
  background: "The prompt concept is already familiar to many people in the room, so this slide is intentionally lightweight. It acts as a bridge between everyday user behavior and the more technical explanation that follows.",
  notes: "*\"A prompt is simply natural language that tells the system what task to perform.\"*\nGive one or two familiar examples.\nMove on quickly if the room already feels comfortable with the concept.",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function PromptDefinitionSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} settings={slideSettings}>
      <ImageQuoteLayout
        imageSrc={promptPhoto}
        imageAlt="Atelier scene showing a spoken instruction becoming action"
        imagePosition="left"
        imageFocusXPercent={42}
      >
        {"A __prompt__ is **natural language text** describing the task that an AI should perform."}
      </ImageQuoteLayout>
    </Slide>
  );
}
