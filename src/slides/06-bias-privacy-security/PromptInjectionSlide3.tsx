import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { BrandBox, ContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import promptInjection2 from "../../assets/Prompt-Injection2.png";
import "./PromptInjectionSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-prompt-injection-3",
  purpose: "Second real-world prompt injection example — reinforces that this is a recurring, documented pattern.",
  notes: "A second documented example of prompt injection in practice.\n\"The defence: treat anything an agent reads from an external source as untrusted input. Apply the same scrutiny you would to user input in a web application.\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function PromptInjectionSlide3() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} settings={slideSettings}>
      <ContentLayout heading="Prompt Injection">
        <BrandBox className="si-prompt-injection__image-box">
          <img
            src={promptInjection2}
            alt="Prompt injection example 2"
            className="si-prompt-injection__image"
          />
        </BrandBox>
      </ContentLayout>
    </Slide>
  );
}
