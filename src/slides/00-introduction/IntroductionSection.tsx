import { Section } from "@benjaminpetry/ai-slides-core";
import type { SectionIntent } from "@benjaminpetry/ai-slides-core";
import type { ReactNode } from "react";
import { SpeakerIntroSlide } from "./SpeakerIntroSlide";
import { AudienceSetupSlide } from "./AudienceSetupSlide";
import { PulseResultsSlide } from "./PulseResultsSlide";
import { AgendaSlide } from "./AgendaSlide";

export const sectionIntent: SectionIntent = {
  id: "SEC-opening-demo",
  title: "Introduction",
  description: "Speaker intro, audience warm-up, and agenda — setting the stage after the opening demo.",
  narrativeIntent:
    "Orient the audience after the live demo: introduce the speaker, calibrate the room with a quick poll, and lay out the arc for the session. This brief section bridges the high-energy opening to the conceptual foundation.",
  keyMessages: [
    "Coding assistants are already powerful working systems that can read context, operate on files, run commands, and connect to external systems.",
    "Agentic systems are becoming practically useful now.",
  ],
  keyPoints: [
    "Speaker intro: background and why this talk",
    "Audience setup: quick poll on current AI usage",
    "Pulse results: read the room, calibrate",
    "Agenda: show the arc for the session",
  ],
  transition:
    "After framing the session, transition into the foundational sections that explain how everything in the demo actually works.",
  estimatedDurationMinutes: 7,
};

export function IntroductionSection({ children }: { children?: ReactNode }) {
  return (
    <Section title={sectionIntent.title}>
      {children ?? (
        <>
          <SpeakerIntroSlide />
          <AudienceSetupSlide />
          <PulseResultsSlide />
          <AgendaSlide />
        </>
      )}
    </Section>
  );
}
