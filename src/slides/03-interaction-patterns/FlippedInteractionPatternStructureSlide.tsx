import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { BrandBox, ImageContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import flippedInteractionPatternPhoto from "../../assets/flipped-interaction-pattern-photo.png";
import { PatternInfoCard } from "../../components/PatternInfoCard";
import "./FlippedInteractionPatternStructureSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-flipped-interaction-pattern-structure",
  purpose: "Show the concrete prompt structure for the Flipped Interaction Pattern",
  background: "Second of two slides for the Flipped Interaction Pattern. Shows the concrete prompt structure using three orange-light BrandBox step items inside a PatternInfoCard labeled STRUCTURE. Image on the left (mirrors the overview slide's image-right to create visual rhythm across the pair). Image placeholder until TASK-0017 is fulfilled.",
  notes: "\"Here's how to write it. Three parts.\"\n\"First: state the goal — 'ask me questions to achieve X'.\"\n\"Second: set a stopping condition — 'until this condition is met', or 'one at a time'.\"\n\"Third (optional): control the pace — one question at a time keeps it manageable.\"\n\"Let's try it: [optional live exercise moment].\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function FlippedInteractionPatternStructureSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={3} settings={slideSettings}>
      <ImageContentLayout
        heading="Flipped Interaction Pattern"
        imageSrc={flippedInteractionPatternPhoto}
        imageAlt="An inverted dialogue — the system asks the questions"
        imagePosition="left"
      >
        <PatternInfoCard heading="Structure">
          <div className="si-flipped-pattern-structure__steps">
            <BrandBox color="orange" shade="light" className="si-flipped-pattern-structure__step si-flipped-pattern-structure__step--1">
              I would like you to ask me questions to achieve X.
            </BrandBox>
            <BrandBox color="orange" shade="light" className="si-flipped-pattern-structure__step si-flipped-pattern-structure__step--2">
              You should ask questions until this condition is met or to achieve
              this goal (alternatively forever).
            </BrandBox>
            <BrandBox color="orange" shade="light" className="si-flipped-pattern-structure__step si-flipped-pattern-structure__step--3">
              (Optional) ask me the questions one at a time, two at a time, etc.
            </BrandBox>
          </div>
        </PatternInfoCard>
      </ImageContentLayout>
    </Slide>
  );
}
