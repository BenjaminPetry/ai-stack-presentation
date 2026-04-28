import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { BrandBox, ImageContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import { ProblemStatement } from "../../components/ProblemStatement";
import contextSkillsPhoto from "../../assets/context-skills-photo.png";
import "./ContextSkillsSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-context-skills",
  purpose: "Introduce Skills as packaged, on-demand expertise — the key mechanism for keeping context lean while making knowledge available.",
  background: "Progressive disclosure is the central insight of the Agent Skills standard and the main reason skills outperform \"just put everything in CLAUDE.md.\" The on-demand loading pattern directly demonstrates the context management principle: keep metadata visible, load details when needed.",
  notes: "Problem on screen: \"Every new session — you start from scratch. You explain how your commit process works, what the PR template looks like, how to run the release checklist. Again.\"\n\"A skill packages that knowledge into a named unit. But here is the key — and this is the central insight of context engineering — the agent does not load the full skill all the time.\"\nClick 1 — quote appears. \"This is the problem skills solve.\"\nClick 2 — **Loaded on demand**: \"The agent keeps only a short index in context: the skill name and a one-line description. The full instructions, templates, and scripts are only loaded when the skill is actually invoked. Context stays lean.\"\nClick 3 — **Bundle steps, templates, scripts**: \"A skill is not just a prompt. It can include reference files the agent should read, scripts it should run, even instructions to spawn sub-agents. One named unit bundles everything needed for a workflow.\"\nClick 4 — **Invoked explicitly**: \"You call it by name: /commit, /review, /build-slides. The agent loads the full skill at that moment. You can have dozens of skills without bloating every conversation.\"\nClosing: \"Skills are how you give an agent a deep playbook without paying the context cost upfront.\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function ContextSkillsSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={4} settings={slideSettings}>
      <ImageContentLayout
        heading="Skills"
        headingAction={
          <BrandBox color="orange" shade="light" border className="context-concept-badge">
            On demand
          </BrandBox>
        }
        imageSrc={contextSkillsPhoto}
        imageAlt="Named tool rack — organized, on-demand expertise"
        imagePosition="right"
        imageFocusXPercent={50}
      >
        <div className="si-context-skills">
          <div className="si-context-skills__quote">
            <ProblemStatement>
              I keep explaining the same workflow from scratch — every new session.
            </ProblemStatement>
          </div>
          <ul className="si-context-skills__list">
            <li className="si-context-skills__item si-context-skills__item--1">
              Full instructions loaded on demand, not always in context
            </li>
            <li className="si-context-skills__item si-context-skills__item--2">
              Bundle steps, templates, and scripts into one named unit
            </li>
            <li className="si-context-skills__item si-context-skills__item--3">
              Invoked explicitly: <code>/skill-name</code>
            </li>
          </ul>
        </div>
      </ImageContentLayout>
    </Slide>
  );
}
