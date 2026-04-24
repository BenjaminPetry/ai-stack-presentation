import { Section } from "@benjaminpetry/ai-slides-core";
import type { SectionIntent } from "@benjaminpetry/ai-slides-core";
import type { ReactNode } from "react";
import { CodingAgentsInPracticeTitleSlide } from "./CodingAgentsInPracticeTitleSlide";
import { DemoRepoIntroSlide } from "./DemoRepoIntroSlide";
import { PromptsbyAIPatternSlide } from "./PromptsbyAIPatternSlide";
import { PromptsbyAIPatternStructureSlide } from "./PromptsbyAIPatternStructureSlide";
import { MeetingPrepChallengeSlide } from "./MeetingPrepChallengeSlide";
import { MeetingPrepSolutionSlide } from "./MeetingPrepSolutionSlide";
import { MeetingPrepSkillSlide } from "./MeetingPrepSkillSlide";
import { WeatherSkillChallengeSlide } from "./WeatherSkillChallengeSlide";
import { WhatElseCouldBeDoneSlide } from "./WhatElseCouldBeDoneSlide";

export const sectionIntent: SectionIntent = {
  id: "SEC-coding-agents-in-practice",
  title: "Coding Agents in Practice",
  description:
    "Hands-on: build the meeting processor together, connecting MCP servers, writing tools with AI, and seeing what is already possible today.",
  narrativeIntent:
    "This is the payoff section. The audience has the conceptual framework; now they use it. Working from the pre-session setup, attendees build up the meeting processor step by step — applying commands, connecting MCP servers, and writing tools with AI assistance.",
  keyMessages: [
    "Coding assistants are already powerful working systems because they can read local context, operate on files, run terminal commands, and connect to external systems.",
    "Agentic systems are becoming practically useful now, and this shift may change how software is built.",
  ],
  keyPoints: [
    "Pre-session setup recap: VS Code + Claude Code installed",
    "Step 1: Create project folder structure with the agent",
    "Step 2: Write/invoke the transcript import command",
    "Step 3: Extract personal context, actions, and meeting notes from a transcript",
    "Step 4: Add the weather MCP server",
    "Step 5: Add the Jira MCP server",
    "Conversation management: store knowledge from a session into a file",
    "You are not writing code, you are directing work",
  ],
  transition:
    "The audience has now used an agent that calls external services. This raises a question: what are the risks? Transition into bias, privacy, and security.",
  estimatedDurationMinutes: 20,
};

export function CodingAgentsInPracticeSection({ children }: { children?: ReactNode }) {
  return (
    <Section title={sectionIntent.title}>
      {children ?? (
        <>
          <CodingAgentsInPracticeTitleSlide />
          <DemoRepoIntroSlide />
          <PromptsbyAIPatternSlide />
          <PromptsbyAIPatternStructureSlide />
          <MeetingPrepChallengeSlide />
          <MeetingPrepSolutionSlide />
          <MeetingPrepSkillSlide />
          <WeatherSkillChallengeSlide />
          <WhatElseCouldBeDoneSlide />
        </>
      )}
    </Section>
  );
}
