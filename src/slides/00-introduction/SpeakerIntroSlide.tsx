import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { SpeakerIntroLayout } from "@benjaminpetry/ai-slides-template-netlight";
import speaker from "../../assets/Benjamin-Petry.jpg";

export const slideIntent: SlideIntent = {
  id: "SI-speaker-intro",
  purpose: "Establish who Benjamin is — designer, builder, and GenAI practitioner — and connect expertise to the session's personal through-line.",
  background: "The intro comes after the demo deliberately — \"I'm a GenAI builder\" lands as confirmation after the audience has seen it, not as a claim they have to take on faith.\n\nThe through-line (\"improving people's lives through human-centered technology\") reframes the session from a technical overview to a personal mission. It signals this is a practitioner talking about something they care about, not a vendor pitch.",
  notes: "*\"So — who built that? I'm Benjamin.\"*\nUser researcher, UX designer, front-end developer at Netlight\nGenAI advocate and AI builder\n*\"The thing that drives everything I do is this: improving people's lives through human-centered technology. That's why I'm giving this talk.\"*\nTransition: *\"Let me show you how what you just saw works — and how you can build it yourself.\"*",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function SpeakerIntroSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={3} settings={slideSettings}>
      <SpeakerIntroLayout
        name="Benjamin Petry"
        role="User Researcher, UX Designer, Frontend Developer"
        fieldOfWork="GenAI Advocate and AI Builder"
        speakerImageSrc={speaker}
        tagline="Improving People's Lives through Human-Centered Technology"
      />
    </Slide>
  );
}
