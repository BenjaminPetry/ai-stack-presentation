import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import flippedInteractionPatternPhoto from "../../assets/flipped-interaction-pattern-photo.png";
import { PatternInfoCard } from "../../components/PatternInfoCard";
import "./FlippedInteractionPatternSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-flipped-interaction-pattern",
  purpose: "Introduce the Flipped Interaction Pattern — when and why to let the LLM ask the questions",
  background: "First of two slides for the Flipped Interaction Pattern. This overview slide uses three PatternInfoCard components (WHEN TO USE, HOW IT WORKS, CONSIDERATIONS) to give a quick scannable overview of the pattern. Image on the right. Followed immediately by the structure slide. Image placeholder until TASK-0017 is fulfilled.",
  notes: "\"Most of the time, you ask the LLM questions. But what if you flipped that?\"\n\"The flipped interaction pattern: you instruct the model to ask *you* questions — until it has enough context to help.\"\n\"This works best when you're new to a domain and don't yet know what information matters.\"\n\"The catch: you still need a clear goal, or it will ask you questions forever.\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function FlippedInteractionPatternSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={3} settings={slideSettings}>
      <ImageContentLayout
        heading="Flipped Interaction Pattern"
        imageSrc={flippedInteractionPatternPhoto}
        imageAlt="An inverted dialogue — the system asks the questions"
        imagePosition="right"
      >
        <div className="si-flipped-pattern__cards">
          <div className="si-flipped-pattern__card si-flipped-pattern__card--1">
            <PatternInfoCard heading="When to Use">
              When you have{" "}
              <span className="si-flipped-pattern__accent">
                little knowledge about a task's domain.
              </span>
            </PatternInfoCard>
          </div>
          <div className="si-flipped-pattern__card si-flipped-pattern__card--2">
            <PatternInfoCard heading="How It Works">
              <span className="si-flipped-pattern__accent">
                Invert the interaction
              </span>{" "}
              by instructing the LLM to ask you questions.
            </PatternInfoCard>
          </div>
          <div className="si-flipped-pattern__card si-flipped-pattern__card--3">
            <PatternInfoCard heading="Considerations">
              <span className="si-flipped-pattern__accent">Clear goal</span> is
              needed to avoid unnecessary questioning.
            </PatternInfoCard>
          </div>
        </div>
      </ImageContentLayout>
    </Slide>
  );
}
