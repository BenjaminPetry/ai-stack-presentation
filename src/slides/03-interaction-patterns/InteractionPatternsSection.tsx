import { Section } from "@benjaminpetry/ai-slides-core";
import type { SectionIntent } from "@benjaminpetry/ai-slides-core";
import type { ReactNode } from "react";
import { InteractionPatternsTitleSlide } from "./InteractionPatternsTitleSlide";
import { PromptEngineeringQuoteSlide } from "./PromptEngineeringQuoteSlide";
import { FlippedInteractionPatternSlide } from "./FlippedInteractionPatternSlide";
import { FlippedInteractionPatternStructureSlide } from "./FlippedInteractionPatternStructureSlide";
import { IterativeInstructionPatternSlide } from "./IterativeInstructionPatternSlide";
import { IterativeInstructionPatternStructureSlide } from "./IterativeInstructionPatternStructureSlide";
import { ChatInteractionSlide } from "./ChatInteractionSlide";
import { AiWorkflowSlide } from "./AiWorkflowSlide";
import { AiAgentsSlide } from "./AiAgentsSlide";
import { AiAgentLifecycleSlide } from "./AiAgentLifecycleSlide";
import { AgentAssemblySlide } from "./AgentAssemblySlide";
import { AiAssistantSlide } from "./AiAssistantSlide";

export const sectionIntent: SectionIntent = {
  id: "SEC-interaction-patterns",
  title: "Interaction Patterns",
  description:
    "From chat to workflow to agent to assistant — the spectrum of how humans and AI can collaborate, plus practical thinking moves.",
  narrativeIntent:
    "The audience knows chat. This section reveals that chat is only one point on a much wider spectrum of interaction patterns — each with different use cases, different trade-offs, and different levels of autonomy.",
  keyMessages: [
    "Chat is only one interaction pattern. Real work spans chat, AI workflows, agentic systems, and AI-supported processes.",
    "Agentic systems are becoming practically useful now.",
  ],
  keyPoints: [
    "Chat: one-shot or multi-turn, stateless, user-directed",
    "AI workflows: structured sequences of LLM calls with deterministic steps between them",
    "Agents: the model chooses which tools to call and in what order",
    "Lifecycle of an agent: receive goal → plan → use tools → observe result → iterate → produce output",
    "AI assistant: the simplest useful agent form — a system prompt defining role and behavioral rules",
    "Practical thinking moves: categorization, expanding concepts, surfacing hidden assumptions",
    "The assistant limitation: project context does not belong in a system prompt",
  ],
  transition:
    "The AI assistant reveals a structural gap: behavioral instructions and project context should not live in the same place. This is what context engineering solves.",
  estimatedDurationMinutes: 13,
};

export function InteractionPatternsSection({ children }: { children?: ReactNode }) {
  return (
    <Section title={sectionIntent.title}>
      {children ?? (
        <>
          <InteractionPatternsTitleSlide />
          <PromptEngineeringQuoteSlide />
          <FlippedInteractionPatternSlide />
          <FlippedInteractionPatternStructureSlide />
          <IterativeInstructionPatternSlide />
          <IterativeInstructionPatternStructureSlide />
          <ChatInteractionSlide />
          <AiWorkflowSlide />
          <AiAgentsSlide />
          <AiAgentLifecycleSlide />
          <AgentAssemblySlide />
          <AiAssistantSlide />
        </>
      )}
    </Section>
  );
}
