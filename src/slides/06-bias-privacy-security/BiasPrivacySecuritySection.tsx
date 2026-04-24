import { Section } from "@benjaminpetry/ai-slides-core";
import type { SectionIntent } from "@benjaminpetry/ai-slides-core";
import type { ReactNode } from "react";
import { BiasPrivacySecurityTitleSlide } from "./BiasPrivacySecurityTitleSlide";
import { BiasSlide } from "./BiasSlide";
import { SensitiveDataSlide } from "./SensitiveDataSlide";
import { SecuritySlide } from "./SecuritySlide";
import { JailbreakingSlide1 } from "./JailbreakingSlide1";
import { JailbreakingSlide2 } from "./JailbreakingSlide2";
import { JailbreakingSlide3 } from "./JailbreakingSlide3";
import { PromptLeakingSlide1 } from "./PromptLeakingSlide1";
import { PromptLeakingSlide2 } from "./PromptLeakingSlide2";
import { PromptInjectionSlide1 } from "./PromptInjectionSlide1";
import { PromptInjectionSlide2 } from "./PromptInjectionSlide2";
import { PromptInjectionSlide3 } from "./PromptInjectionSlide3";

export const sectionIntent: SectionIntent = {
  id: "SEC-bias-privacy-security",
  title: "Bias, Privacy & Security",
  description:
    "Agent-specific risks — brief, concrete, and placed where the stakes are felt.",
  narrativeIntent:
    "Now that the audience has seen agents call external services and make autonomous decisions, the risks are tangible rather than abstract. This section is not a compliance lecture — it is a short, grounded reality check.",
  keyMessages: [
    "Practical awareness of when AI is the wrong tool or introduces risks.",
  ],
  keyPoints: [
    "Bias: LLMs reflect patterns in training data; outputs in high-stakes decisions require scrutiny",
    "Privacy: what you put in the context window may leave your organization",
    "Agent-specific risks: tool calls can contain secrets or confidential context",
    "Prompt injection: malicious content in a document can redirect an agent mid-task",
    "Prompt leaking: system prompts can sometimes be extracted",
    "Jailbreaking: techniques that bypass model safety guidelines",
    "Practical rule: treat an agent's action surface like any other tool connected to client systems",
  ],
  transition:
    "Having acknowledged the risks, close the loop by zooming out: what does this shift to agents mean for teams, clients, and consulting work?",
  estimatedDurationMinutes: 5,
};

export function BiasPrivacySecuritySection({ children }: { children?: ReactNode }) {
  return (
    <Section title={sectionIntent.title}>
      {children ?? (
        <>
          <BiasPrivacySecurityTitleSlide />
          <BiasSlide />
          <SensitiveDataSlide />
          <SecuritySlide />
          <JailbreakingSlide1 />
          <JailbreakingSlide2 />
          <JailbreakingSlide3 />
          <PromptLeakingSlide1 />
          <PromptLeakingSlide2 />
          <PromptInjectionSlide1 />
          <PromptInjectionSlide2 />
          <PromptInjectionSlide3 />
        </>
      )}
    </Section>
  );
}
