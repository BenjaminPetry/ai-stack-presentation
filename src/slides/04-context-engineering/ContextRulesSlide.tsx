import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { BrandBox, ImageContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import { ProblemStatement } from "../../components/ProblemStatement";
import contextRulesPhoto from "../../assets/context-rules-photo.png";
import "./ContextRulesSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-context-rules",
  purpose: "Introduce Rules as the solution to persistent behavioral noise — the always-on persistent instruction layer.",
  background: "Rules are the \"always-on\" end of the context engineering spectrum. The research confirms this framing across Claude Code (CLAUDE.md, .claude/rules/), Cursor (.cursor/rules/), and Gemini (GEMINI.md). The key nuance — rules are context, not enforced configuration — is important for the audience to hear, because it explains why rules alone are not enough and why skills/commands exist alongside them.",
  notes: "Start with the problem on screen: \"You notice your agent keeps making the same mistake. Wrong date format. Unwanted dependencies. You correct it — and it happens again next conversation.\"\n\"Rules solve this. A rule is persistent instruction context. It is loaded at the start of every conversation, so the agent always sees it — you do not have to repeat yourself.\"\nClick 1 — quote appears. Let them read it. \"This is the trigger. When you keep correcting the same thing, that correction belongs in a rule.\"\nClick 2 — **Loaded every session**: \"Rules live in a file — CLAUDE.md, .cursor/rules, GEMINI.md depending on your tool. Every time a new session starts, that file is injected. Always-on means always in context.\"\nClick 3 — **Encode invariants**: \"Good rules encode things that should never change: 'always use TypeScript strict mode', 'never commit secrets', 'use kebab-case for filenames'. Behavioral constants.\"\nClick 4 — **Keep them short**: \"This is the most important one. Rules are context, not enforcement. If the rule file becomes a wall of text, the model starts skimming — adherence drops. One clear rule beats ten vague ones.\"\nClosing: \"Rules are the foundation. But they cannot handle everything — because not every instruction should be loaded all the time.\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function ContextRulesSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={4} settings={slideSettings}>
      <ImageContentLayout
        heading="Rules"
        headingAction={
          <BrandBox color="purple" shade="light" border className="context-concept-badge">
            Always-on
          </BrandBox>
        }
        imageSrc={contextRulesPhoto}
        imageAlt="Carved standing orders — permanent, authoritative instructions"
        imagePosition="right"
        imageFocusXPercent={50}
      >
        <div className="si-context-rules">
          <div className="si-context-rules__quote">
            <ProblemStatement>
              My agent keeps making the same mistake — I have to correct it every conversation.
            </ProblemStatement>
          </div>
          <ul className="si-context-rules__list">
            <li className="si-context-rules__item si-context-rules__item--1">
              Loaded every session
            </li>
            <li className="si-context-rules__item si-context-rules__item--2">
              Encode invariants: conventions, formatting, "never do X"
            </li>
            <li className="si-context-rules__item si-context-rules__item--3">
              Keep them short — a wall of text lowers adherence
            </li>
          </ul>
        </div>
      </ImageContentLayout>
    </Slide>
  );
}
