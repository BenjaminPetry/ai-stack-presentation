import { Section } from "@benjaminpetry/ai-slides-core";
import type { SectionIntent } from "@benjaminpetry/ai-slides-core";
import type { ReactNode } from "react";
import { HowLlmsWorkTitleSlide } from "./HowLlmsWorkTitleSlide";
import { GenAiSubsetSlide } from "./GenAiSubsetSlide";
import { PromptDefinitionSlide } from "./PromptDefinitionSlide";
import { TokenizationSlide } from "./TokenizationSlide";
import { NextTokenPredictionSlide } from "./NextTokenPredictionSlide";
import { ContextChangesPredictionSlide } from "./ContextChangesPredictionSlide";
import { TemperaturePlaygroundSlide } from "./TemperaturePlaygroundSlide";
import { TrainingAndFineTuningSlide } from "./TrainingAndFineTuningSlide";
import { ChatMessageCreationSlide } from "./ChatMessageCreationSlide";
import { ContextAndSystemPromptSlide } from "./ContextAndSystemPromptSlide";

export const sectionIntent: SectionIntent = {
  id: "SEC-how-llms-work",
  title: "How Large Language Models Work",
  description:
    "Token prediction as the core mechanic — with its surprising strengths and structural weaknesses.",
  narrativeIntent:
    "Give the audience enough understanding of LLMs to make sense of everything that follows — without going deeper than necessary. The key insight is that LLMs predict the next token, and this simple mechanic explains both their remarkable capabilities and their consistent failure modes.",
  keyMessages: [
    "LLMs primarily predict the next token, which explains both their surprising strengths and structural weaknesses such as unreliable math and brittle exact reasoning.",
  ],
  keyPoints: [
    "What a token is and how text is broken down",
    "Next-token prediction as the core mechanism",
    "How text is generated: sampling, temperature, probabilistic output",
    "Strengths that emerge from this: language fluency, pattern recognition, synthesis",
    "Structural weaknesses: unreliable arithmetic, brittle exact recall, hallucination",
    "Brief mention of reasoning models — not a deep dive",
  ],
  transition:
    "Having established what LLMs can and cannot do on their own, transition to how they are assembled into real applications — introducing the AI stack.",
  estimatedDurationMinutes: 9,
};

export function HowLlmsWorkSection({ children }: { children?: ReactNode }) {
  return (
    <Section title={sectionIntent.title}>
      {children ?? (
        <>
          <HowLlmsWorkTitleSlide />
          <GenAiSubsetSlide />
          <PromptDefinitionSlide />
          <TokenizationSlide />
          <NextTokenPredictionSlide />
          <ContextChangesPredictionSlide />
          <TemperaturePlaygroundSlide />
          <TrainingAndFineTuningSlide />
          <ChatMessageCreationSlide />
          <ContextAndSystemPromptSlide />
        </>
      )}
    </Section>
  );
}
