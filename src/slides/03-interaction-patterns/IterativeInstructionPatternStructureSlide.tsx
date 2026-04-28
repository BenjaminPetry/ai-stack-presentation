import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { BrandBox, ImageContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import iterativeInstructionPatternPhoto from "../../assets/iterative-instruction-pattern-photo.png";
import { PatternInfoCard } from "../../components/PatternInfoCard";
import "./IterativeInstructionPatternStructureSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-iterative-instruction-pattern-structure",
  purpose: "Show the concrete prompt structure for the (Iterative) Instruction Pattern",
  background: "Second of two slides for the (Iterative) Instruction Pattern. Same structure-slide pattern as the Flipped pattern: image on the left, structure box on the right, three orange-light step items inside. The visual pairing (overview + structure, image alternating sides) is consistent across both patterns. Image placeholder until TASK-0018 is fulfilled.",
  notes: "\"The structure: three blocks.\"\n\"First: describe the goal and the steps. 'To create X, follow these steps: Step 1 do Y, ask me for Z…'\"\n\"Second (optional): add a revision loop — 'ask me if I want to revise or start again'.\"\n\"Third: kick it off — 'now let's start with step 1'.\"\n\"That last line is important. Without it, the model just reads the instructions and waits.\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function IterativeInstructionPatternStructureSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={3} settings={slideSettings}>
      <ImageContentLayout
        heading="(Iterative) Instruction Pattern"
        imageSrc={iterativeInstructionPatternPhoto}
        imageAlt="A craftsperson following a step-by-step manual"
        imagePosition="left"
      >
        <PatternInfoCard heading="Structure">
          <div className="si-iterative-pattern-structure__steps">
            <BrandBox color="orange" shade="light" className="si-iterative-pattern-structure__step si-iterative-pattern-structure__step--1">
              To create X, follow these steps: Step 1: (Do Y). Ask me for Z. I
              will provide A. Step 2: etc.
            </BrandBox>
            <BrandBox color="orange" shade="light" className="si-iterative-pattern-structure__step si-iterative-pattern-structure__step--2">
              (Optional) Ask me if I want to revise the output (then go to Step
              C) or if I want to start again (go to step 1).
            </BrandBox>
            <BrandBox color="orange" shade="light" className="si-iterative-pattern-structure__step si-iterative-pattern-structure__step--3">
              Now let's start with step 1.
            </BrandBox>
          </div>
        </PatternInfoCard>
      </ImageContentLayout>
    </Slide>
  );
}
