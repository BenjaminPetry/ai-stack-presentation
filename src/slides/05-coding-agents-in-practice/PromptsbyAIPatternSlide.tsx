import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import { PatternInfoCard } from "../../components/PatternInfoCard";
import patternPhoto from "../../assets/prompts-by-ai-photo.png";
import "./PromptsbyAIPatternSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-prompts-by-ai-pattern",
  purpose: "Introduce the Prompts-By-AI interaction pattern — using the LLM itself to write better prompts, skills, and commands.",
  background: "Introduced before the decision framework and tasks so participants have the tool they need when they start writing skills. The pattern is intentionally simple — one instruction, one role, one ask. The Flipped Interaction connection is a natural extension for when the intent is unclear.\n\nImage: TASK-0033 (to be generated and imported as prompts-by-ai-photo.png).",
  notes: "\"You don't have to write perfect skills yourself. Use AI to write them.\"\nExplain: give the AI your rough intent, instruct it to act as a senior prompt engineer.\nTip: combine with Flipped Interaction Pattern — let it ask you questions before improving.\nThis is especially useful when creating reusable artifacts (skills, system prompts, commands).",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function PromptsbyAIPatternSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={3} settings={slideSettings}>
      <ImageContentLayout
        heading="Prompts-By-AI"
        imageSrc={patternPhoto}
        imageAlt="AI acting as a prompt engineer — refining a prompt to make it clearer"
        imagePosition="right"
      >
        <div className="si-prompts-by-ai__cards">
          <div className="si-prompts-by-ai__card si-prompts-by-ai__card--1">
            <PatternInfoCard heading="When to Use">
              Whenever you create a prompt you want to{" "}
              <span className="si-prompts-by-ai__accent">reuse</span> — e.g. a system prompt, skill,
              or command.
            </PatternInfoCard>
          </div>
          <div className="si-prompts-by-ai__card si-prompts-by-ai__card--2">
            <PatternInfoCard heading="How It Works">
              Instruct the LLM to act as a{" "}
              <span className="si-prompts-by-ai__accent">senior prompt engineer</span> and write or
              improve your prompt.
            </PatternInfoCard>
          </div>
          <div className="si-prompts-by-ai__card si-prompts-by-ai__card--3">
            <PatternInfoCard heading="Tip">
              Combine with the{" "}
              <span className="si-prompts-by-ai__accent">Flipped Interaction Pattern</span> — let the
              AI ask clarifying questions first.
            </PatternInfoCard>
          </div>
        </div>
      </ImageContentLayout>
    </Slide>
  );
}
