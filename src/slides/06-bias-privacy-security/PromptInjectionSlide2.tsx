import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { BrandBox, ContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import promptInjection from "../../assets/Prompt-Injection.png";
import "./PromptInjectionSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-prompt-injection-2",
  purpose: "Show a real-world prompt injection example embedded in an image — concrete evidence that this attack vector exists in practice.",
  notes: "Show the image as a real-world example of prompt injection in the wild.\n\"This is not theoretical. These examples are found in documents, images, and web pages specifically designed to manipulate agents.\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function PromptInjectionSlide2() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} settings={slideSettings}>
      <ContentLayout heading="Prompt Injection">
        <BrandBox className="si-prompt-injection__image-box">
          <img
            src={promptInjection}
            alt="Prompt injection example"
            className="si-prompt-injection__image"
          />
        </BrandBox>
      </ContentLayout>
    </Slide>
  );
}
