import { Section } from "@benjaminpetry/ai-slides-core";
import type { SectionIntent } from "@benjaminpetry/ai-slides-core";
import type { ReactNode } from "react";
import { TheAiStackTitleSlide } from "./TheAiStackTitleSlide";
import { LlmInApplicationSlide } from "./LlmInApplicationSlide";
import { LlmWithToolsSlide } from "./LlmWithToolsSlide";
import { LlmToolsLearningSlide } from "./LlmToolsLearningSlide";
import { LlmAndToolsSlide } from "./LlmAndToolsSlide";
import { McpSlide } from "./McpSlide";
import { McpExtendedSlide } from "./McpExtendedSlide";

export const sectionIntent: SectionIntent = {
  id: "SEC-the-ai-stack",
  title: "The AI Stack",
  description:
    "The model is not the application — how real AI products are assembled from model, interface, tools, and MCP.",
  narrativeIntent:
    "Correct the most common misconception in the room: that ChatGPT, Claude, and Copilot are the same thing as 'the AI.' They are applications built on top of models, and the difference matters enormously. This section reveals the layers: model, application shell, tools, and MCP.",
  keyMessages: [
    "The model is not the application. Products such as ChatGPT or coding assistants wrap models with context, tools, memory, and execution layers.",
    "We are typically not training our own foundation models. Value comes from choosing models well and providing the right context, tools, and orchestration.",
  ],
  keyPoints: [
    "Model vs. application: the same underlying model powers very different products",
    "The anatomy of a chat application: system prompt, user message, model, response",
    "What tools are: functions the model can call, with structured input/output",
    "How tool use actually works: model generates call, application executes, result fed back",
    "MCP: what it is, why it became a standard, what it enables",
    "Examples: weather MCP, Jira MCP (both used in the opening demo)",
    "Why this matters for consulting: value is in the orchestration layer",
  ],
  transition:
    "The stack explains what's technically possible. The next question is: what are the different shapes of human-AI collaboration? Transition into interaction patterns.",
  estimatedDurationMinutes: 10,
};

export function TheAiStackSection({ children }: { children?: ReactNode }) {
  return (
    <Section title={sectionIntent.title}>
      {children ?? (
        <>
          <TheAiStackTitleSlide />
          <LlmInApplicationSlide />
          <LlmWithToolsSlide />
          <LlmToolsLearningSlide />
          <LlmAndToolsSlide />
          <LlmWithToolsSlide />
          <McpSlide />
          <McpExtendedSlide />
        </>
      )}
    </Section>
  );
}
