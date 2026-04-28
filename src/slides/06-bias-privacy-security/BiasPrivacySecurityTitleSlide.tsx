import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageSectionTitleLayout } from "@benjaminpetry/ai-slides-template-netlight";
import sectionBg from "../../assets/bias-privacy-security-section-bg.png";

export const slideIntent: SlideIntent = {
  id: "SI-bias-privacy-security-title",
  purpose: "Open the Bias, Privacy & Security section — a short reality check on agent-specific risks after the audience has seen what agents can do.",
  background: "This section comes directly after the AI stack and context engineering content, where the audience has seen agents calling tools, modifying files, and making autonomous decisions. The risks are now tangible rather than abstract. Keep the title slide minimal — the image sets the tone, and the section title alone is enough.",
  notes: "\"Before we zoom out to the bigger picture, let's spend a few minutes on three things that matter every time you use AI in real work: bias, privacy, and security.\"\n\"None of this is a compliance lecture. It's a quick reality check — because the stakes are real, and you're now equipped to spot them.\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function BiasPrivacySecurityTitleSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} settings={slideSettings}>
      <ImageSectionTitleLayout
        title="Bias, Privacy & Security"
        imageSrc={sectionBg}
      />
    </Slide>
  );
}
