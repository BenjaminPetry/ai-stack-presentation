import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { BrandBox, ImageContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import { ProblemStatement } from "../../components/ProblemStatement";
import contextCommandsPhoto from "../../assets/context-commands-photo.png";
import "./ContextCommandsSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-context-commands",
  purpose: "Introduce Commands as explicitly triggered, parameterized workflows — contrasting with skills (on-demand) and rules (always-on).",
  background: "Commands occupy the \"explicit activation\" slot in the taxonomy. In Claude Code, custom commands have been merged into skills (both appear as /slash invocations), but the distinction in intent — packaged expertise vs explicitly triggered workflow — remains a useful mental model for the audience.",
  notes: "Problem on screen: \"You want a specific workflow to run right now, with specific inputs. Not whenever the agent decides it is relevant — now.\"\n\"A command is a named, slash-invoked trigger. You type /review and it runs the review workflow. Every time. Predictably.\"\nClick 1 — quote appears. \"This is the trigger. When you need control over when something runs, use a command.\"\nClick 2 — **You trigger them**: \"The key difference from skills: a skill might be invoked by the agent when it seems relevant. A command is triggered by you, deliberately. You are in control of when it activates.\"\nClick 3 — **Same command, same steps**: \"Commands are predictable by design. Same inputs, same behavior. No variation. This is what makes them safe for high-stakes workflows — a release command, a deployment command, a security review.\"\nClick 4 — **High-frequency or high-stakes**: \"Use commands when you want reliability over flexibility. Routine workflows you run every day. Workflows where a mistake is expensive. Commands give you a repeatable process the agent executes on your signal.\"\nClosing: \"In Claude Code, commands and skills have merged — both appear as /slash invocations. But the activation model is still useful: always-on, on-demand, or human-triggered. Commands are the human-triggered layer.\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function ContextCommandsSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={4} settings={slideSettings}>
      <ImageContentLayout
        heading="Commands"
        headingAction={
          <BrandBox color="orange" shade="normal" border className="context-concept-badge">
            Triggered
          </BrandBox>
        }
        imageSrc={contextCommandsPhoto}
        imageAlt="Dispatcher at a control desk — precise, explicit activation"
        imagePosition="right"
        imageFocusXPercent={50}
      >
        <div className="si-context-commands">
          <div className="si-context-commands__quote">
            <ProblemStatement>
              I want this exact workflow to run — reliably, right now, with these inputs.
            </ProblemStatement>
          </div>
          <ul className="si-context-commands__list">
            <li className="si-context-commands__item si-context-commands__item--1">
              You trigger them — not the agent
            </li>
            <li className="si-context-commands__item si-context-commands__item--2">
              Same command, same steps, every time
            </li>
            <li className="si-context-commands__item si-context-commands__item--3">
              Best for high-frequency or high-stakes workflows
            </li>
          </ul>
        </div>
      </ImageContentLayout>
    </Slide>
  );
}
