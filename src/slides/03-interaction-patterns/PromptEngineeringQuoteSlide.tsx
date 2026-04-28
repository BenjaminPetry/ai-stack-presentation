import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageQuoteLayout } from "@benjaminpetry/ai-slides-template-netlight";
import promptEngineeringQuotePhoto from "../../assets/prompt-engineering-quote-photo.png";

export const slideIntent: SlideIntent = {
  id: "SI-prompt-engineering-quote",
  purpose: "Frame the section with a definitional quote that anchors prompt engineering as a communication craft",
  background: "Opens the content of the section before the individual patterns. The quote positions prompt engineering as a craft skill — intentional, learnable, and communication-shaped — rather than a technical cheat code. This primes the audience to engage with the patterns as communication strategies rather than tricks.\n\n\"Prompt engineering\" is underlined (author-as-craftsperson framing), \"communicating\" is in purple (the key insight word). Image on the right keeps the visual weight balanced for a left-to-right reading flow. Image placeholder until TASK-0016 is fulfilled.",
  notes: "Read the quote slowly: \"Prompt engineering is the art of communicating with a generative large language model.\"\n\"Before we get into patterns — this framing matters. It's not about magic words. It's about communication.\"\n\"And like any communication, it can be done well or poorly — and it can be designed.\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function PromptEngineeringQuoteSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} settings={slideSettings}>
      <ImageQuoteLayout
        imageSrc={promptEngineeringQuotePhoto}
        imageAlt="Crafted communication — a precise, intentional exchange"
        imagePosition="right"
      >
        {"__Prompt engineering__ is the art of **communicating** with a generative large language model"}
      </ImageQuoteLayout>
    </Slide>
  );
}
