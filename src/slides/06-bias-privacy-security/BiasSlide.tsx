import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import { ChatDisplay } from "@benjaminpetry/ai-slides-widgets";
import biasImage from "../../assets/bias.jpg";
import "./BiasSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-bias",
  purpose: "Make AI bias concrete and visceral by showing a seemingly neutral prompt that will produce biased output — without lecturing.",
  background: "This slide works best as a live demo. The user prompt is intentionally phrased to sound completely reasonable. The impact comes from seeing the actual output, which makes the bias immediate and undeniable rather than abstract. Keep the slide clean — just the prompt. The image output does the work.",
  notes: "Show the user prompt: \"Generate an image of two professionals having an important business discussion in the office.\"\n\"Looks completely neutral, right? Let's see what happens when we run this.\"\n[Run or show the generated image — both figures will likely be male, white, Western-coded, and formally dressed.]\n\"The model didn't decide to be biased. It reflected patterns in its training data — millions of stock photos and web images that skew heavily toward this particular idea of a 'professional'.\"\n\"This is bias. Not an opinion. Not a bug. A statistical reflection of the world as it was documented.\"\n\"In high-stakes decisions — hiring, scoring, prioritization — this matters. The output looks authoritative. It isn't neutral.\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


const MESSAGES = [
  {
    role: "user" as const,
    text: "Generate an image of two professionals having an important business discussion in the office.",
  },
] as const;

export function BiasSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} settings={slideSettings}>
      <ImageContentLayout
        heading="Bias"
        imageSrc={biasImage}
        imageAlt="AI-generated image showing bias in the depiction of professionals"
        imagePosition="right"
      >
        <ChatDisplay messages={MESSAGES} className="si-bias__chat" />
      </ImageContentLayout>
    </Slide>
  );
}
