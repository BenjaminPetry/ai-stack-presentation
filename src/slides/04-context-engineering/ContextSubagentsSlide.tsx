import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { BrandBox, ImageContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import { ProblemStatement } from "../../components/ProblemStatement";
import contextSubagentsPhoto from "../../assets/context-subagents-photo.png";
import "./ContextSubagentsSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-context-subagents",
  purpose: "Introduce Sub-agents as context isolation and parallelism — the scaling strategy when one context window is not enough.",
  background: "Sub-agents are the context scaling mechanism. The research confirms that multiple sources treat sub-agent delegation as a context management strategy, not just a parallelism feature. The \"write outside the window, reload selectively\" pattern is the clearest example.",
  notes: "Problem on screen: \"Your task is too big. Or it has independent parts that do not need to see each other. One context window is not enough.\"\n\"A sub-agent is a separate agent instance — its own context window, its own tools, its own instructions. The lead agent delegates to it and gets a summary back.\"\nClick 1 — quote appears. \"This is the trigger. When you hit the limits of a single context window, or when work can run in parallel, sub-agents are the answer.\"\nClick 2 — **Isolated context window**: \"Each sub-agent starts fresh. It does not inherit the noise, the history, or the half-finished thoughts of the lead. It gets a focused brief and executes against that. Clean context, clean output.\"\nClick 3 — **Delegate large or parallel work**: \"Two uses: work too large for one window — a full codebase audit, a multi-file refactor — and work that can run simultaneously. Research, writing, and review can happen in parallel with three sub-agents rather than sequentially in one.\"\nClick 4 — **Results summarized back**: \"The lead agent gets a compact summary, not the full sub-agent transcript. The main thread stays clean. This is how you do large work without paying the cost of carrying everything in context.\"\nCaution: \"Sub-agents add coordination overhead. Be careful with parallel write-heavy workflows — conflicts can occur. Use them for read-heavy or clearly isolated tasks first.\"\nClosing: \"Rules, skills, commands, sub-agents — each is a different answer to the same question: what should be in context, and when?\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function ContextSubagentsSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={5} settings={slideSettings}>
      <ImageContentLayout
        heading="Sub-agents"
        headingAction={
          <BrandBox color="purple" shade="light" border className="context-concept-badge">
            Isolated
          </BrandBox>
        }
        imageSrc={contextSubagentsPhoto}
        imageAlt="Lead figure delegating briefs to specialist workers"
        imagePosition="right"
        imageFocusXPercent={50}
      >
        <div className="si-context-subagents">
          <div className="si-context-subagents__quote">
            <ProblemStatement>
              The task is too large for a single context window — or it has parallel parts.
            </ProblemStatement>
          </div>
          <ul className="si-context-subagents__list">
            <li className="si-context-subagents__item si-context-subagents__item--1">
              Each gets a clean, isolated context window
            </li>
            <li className="si-context-subagents__item si-context-subagents__item--2">
              Use when the task is too large for one window
            </li>
            <li className="si-context-subagents__item si-context-subagents__item--3">
              Parallel parts can run independently
            </li>
            <li className="si-context-subagents__item si-context-subagents__item--4">
              Results summarized back — the lead thread stays clean
            </li>
          </ul>
        </div>
      </ImageContentLayout>
    </Slide>
  );
}
