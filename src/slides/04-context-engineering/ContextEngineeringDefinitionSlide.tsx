import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageQuoteLayout } from "@benjaminpetry/ai-slides-template-netlight";
import definitionPhoto from "../../assets/context-engineering-definition-photo.png";

export const slideIntent: SlideIntent = {
  id: "SI-context-engineering-definition",
  purpose: "Anchor the section with the Karpathy CPU/RAM/OS metaphor — gives the audience a mental model that everything else in the section hangs from.",
  background: "The Karpathy metaphor (model = CPU, context window = RAM, context engineering = OS) is the most widely cited framing in the practitioner literature. It correctly captures that context engineering is a *systems* discipline — not just prompt wording. Every concept in this section (rules, skills, commands, sub-agents) is a component of that OS.\n\nThe quote uses the ImageQuoteLayout marker syntax: `**bold-purple**` for RAM, `*italic*` for OS.",
  notes: "Read the quote aloud naturally, then pause.\n\"The model is the CPU — it does the reasoning. The context window is its working memory, its RAM. Context engineering is the operating system: the layer that decides what goes into working memory, and when.\"\n\"That's what this section is about. Not how the model works — but how we engineer what it sees.\"\nMention that this framing comes from Andrej Karpathy (former OpenAI, Tesla AI) and is now widely used in the field.",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function ContextEngineeringDefinitionSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} settings={slideSettings}>
      <ImageQuoteLayout
        imageSrc={definitionPhoto}
        imageAlt="Focused craftsperson composing elements with deliberate intent"
        imagePosition="left"
        imageFocusXPercent={50}
        attribution="— Andrej Karpathy"
      >
        {"The model is the CPU. The context window is the **RAM**. Context engineering is the OS — **deciding what goes into working memory at each step.**"}
      </ImageQuoteLayout>
    </Slide>
  );
}
