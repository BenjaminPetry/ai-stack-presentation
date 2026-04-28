import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import iterativeInstructionPatternPhoto from "../../assets/iterative-instruction-pattern-photo.png";
import { PatternInfoCard } from "../../components/PatternInfoCard";
import "./IterativeInstructionPatternSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-iterative-instruction-pattern",
  purpose: "Introduce the (Iterative) Instruction Pattern — encoding a repeatable multi-step process into a prompt",
  background: "First of two slides for the (Iterative) Instruction Pattern. Same three-card overview structure as the Flipped Interaction Pattern slide, establishing visual consistency between the two pattern pairs. Image on the right. Followed immediately by the structure slide. Image placeholder until TASK-0018 is fulfilled.",
  notes: "\"The second pattern: the iterative instruction pattern.\"\n\"You have a process — maybe you run it weekly. Instead of prompting from scratch each time, you encode the steps.\"\n\"You give the LLM the full process: step 1 do this, step 2 ask me for that, and so on.\"\n\"Investment upfront, but then it runs reliably across many uses.\"\n\"The trade-off: it takes time to write a good instruction set. Worth it only for recurring tasks.\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function IterativeInstructionPatternSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={3} settings={slideSettings}>
      <ImageContentLayout
        heading="(Iterative) Instruction Pattern"
        imageSrc={iterativeInstructionPatternPhoto}
        imageAlt="A craftsperson following a step-by-step manual"
        imagePosition="right"
      >
        <div className="si-iterative-pattern__cards">
          <div className="si-iterative-pattern__card si-iterative-pattern__card--1">
            <PatternInfoCard heading="When to Use">
              When you have an{" "}
              <span className="si-iterative-pattern__accent">
                often-occurring process
              </span>{" "}
              with{" "}
              <span className="si-iterative-pattern__accent">multiple steps</span>.
            </PatternInfoCard>
          </div>
          <div className="si-iterative-pattern__card si-iterative-pattern__card--2">
            <PatternInfoCard heading="How It Works">
              Instruct the LLM to follow the process'{" "}
              <span className="si-iterative-pattern__accent">step-by-step</span>{" "}
              instructions.
            </PatternInfoCard>
          </div>
          <div className="si-iterative-pattern__card si-iterative-pattern__card--3">
            <PatternInfoCard heading="Considerations">
              <span className="si-iterative-pattern__accent">Time-consuming</span>{" "}
              creation. Hence, most effective for re-occurring tasks.
            </PatternInfoCard>
          </div>
        </div>
      </ImageContentLayout>
    </Slide>
  );
}
