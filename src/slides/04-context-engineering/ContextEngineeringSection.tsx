import { Section } from "@benjaminpetry/ai-slides-core";
import type { SectionIntent } from "@benjaminpetry/ai-slides-core";
import type { ReactNode } from "react";
import { ContextEngineeringSectionTitleSlide } from "./ContextEngineeringSectionTitleSlide";
import { ContextEngineeringDefinitionSlide } from "./ContextEngineeringDefinitionSlide";
import { WhatIsContextSlide } from "./WhatIsContextSlide";
import { ContextConstraintsSlide } from "./ContextConstraintsSlide";
import { KnowledgeRetrievalSlide } from "./KnowledgeRetrievalSlide";
import { CodingAgentDefinitionSlide } from "./CodingAgentDefinitionSlide";
import { CodingAgentLeversSlide } from "./CodingAgentLeversSlide";
import { ContextRulesSlide } from "./ContextRulesSlide";
import { ContextSkillsSlide } from "./ContextSkillsSlide";
import { ContextCommandsSlide } from "./ContextCommandsSlide";
import { ContextSubagentsSlide } from "./ContextSubagentsSlide";
import { DeterministicScriptsSlide } from "./DeterministicScriptsSlide";

export const sectionIntent: SectionIntent = {
  id: "SEC-context-engineering",
  title: "Context Engineering",
  description:
    "Quality scales with context — how to design the context that agents and assistants draw from, and when to use LLMs vs. deterministic logic.",
  narrativeIntent:
    "The quality of what an agent produces is directly proportional to the quality of the context it receives. This section teaches the audience how to engineer that context — from raw prompts to structured, reusable context systems. It also draws the LLM vs. deterministic boundary.",
  keyMessages: [
    "We are typically not training our own foundation models. Value comes from choosing models well and providing the right context, tools, and orchestration.",
    "Coding assistants are already powerful working systems — part of that power comes from how context is structured and provided.",
  ],
  keyPoints: [
    "Context quality determines output quality: precision in, precision out",
    "The progression: raw prompt → system prompt → retrieval → tools → structured context stores",
    "Why system prompts are not enough: they mix behavioral instructions with project knowledge",
    "Rules: persistent behavioral constraints that guide quality across all conversations",
    "Skills: reusable instruction bundles for recurring workflows",
    "Commands: structured prompts with defined inputs and steps",
    "Sub-agents: decompose work too large for one context window",
    "LLM vs. deterministic: not everything should be done by a model",
  ],
  transition:
    "Context engineering gives the conceptual framework. The next section makes it real: the audience builds the meeting processor together.",
  estimatedDurationMinutes: 13,
};

export function ContextEngineeringSection({ children }: { children?: ReactNode }) {
  return (
    <Section title={sectionIntent.title}>
      {children ?? (
        <>
          <ContextEngineeringSectionTitleSlide />
          <ContextEngineeringDefinitionSlide />
          <WhatIsContextSlide />
          <ContextConstraintsSlide />
          <KnowledgeRetrievalSlide />
          <CodingAgentDefinitionSlide />
          <CodingAgentLeversSlide />
          <ContextRulesSlide />
          <ContextSkillsSlide />
          <ContextCommandsSlide />
          <ContextSubagentsSlide />
          <DeterministicScriptsSlide />
        </>
      )}
    </Section>
  );
}
