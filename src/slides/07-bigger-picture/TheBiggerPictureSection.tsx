import { Section } from "@benjaminpetry/ai-slides-core";
import type { SectionIntent } from "@benjaminpetry/ai-slides-core";
import type { ReactNode } from "react";
import { FutureBiggerPictureTitleSlide } from "./FutureBiggerPictureTitleSlide";
import { ThankYouSlide } from "./ThankYouSlide";

export const sectionIntent: SectionIntent = {
  id: "SEC-bigger-picture",
  title: "The Bigger Picture",
  description:
    "What the shift to agentic AI means for software, teams, and the consulting work we do.",
  narrativeIntent:
    "The closing section steps back from the practical and asks: what does it mean that all of this is now possible? Not a prediction — a provocation. The audience should leave unsettled in a productive way: curious, motivated to experiment.",
  keyMessages: [
    "Agentic systems are becoming practically useful now, and this shift may change how software is built, differentiated, and valued.",
    "Software may become increasingly commoditized as AI makes creation and customization far cheaper.",
  ],
  keyPoints: [
    "Software creation is getting dramatically cheaper",
    "Differentiation shifts from 'we built it' to 'we know the problem deeply'",
    "Teams are changing: the boundary between engineering, product, and operations is blurring",
    "What this means for clients: build-vs-buy decisions and competitive assumptions may need revisiting",
    "What this means for our work: AI questions should be answered by a broader group",
    "The close: an invitation to start — what would you build for your current project?",
  ],
  estimatedDurationMinutes: 8,
};

export function TheBiggerPictureSection({ children }: { children?: ReactNode }) {
  return (
    <Section title={sectionIntent.title}>
      {children ?? (
        <>
          <FutureBiggerPictureTitleSlide />
          <ThankYouSlide />
        </>
      )}
    </Section>
  );
}
