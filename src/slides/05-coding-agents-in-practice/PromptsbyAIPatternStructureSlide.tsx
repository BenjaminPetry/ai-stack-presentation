import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { BrandBox, ImageContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import { PatternInfoCard } from "../../components/PatternInfoCard";
import patternPhoto from "../../assets/prompts-by-ai-photo.png";
import "./PromptsbyAIPatternStructureSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-prompts-by-ai-pattern-structure",
  purpose: "Show the concrete 3-part prompt structure for the Prompts-By-AI pattern.",
  background: "Structure companion to SI-prompts-by-ai-pattern. Mirrors the visual language of SI-flipped-interaction-pattern-structure (image left, orange BrandBox steps). The three-part structure is intentionally minimal so it's easy to memorise and apply in the tasks that follow.\n\nImage: same as SI-prompts-by-ai-pattern (TASK-0033).",
  notes: "Walk through the three parts: role assignment → improvement task → the actual prompt.\nThe triple quotes delimit the prompt — makes it clear where it starts and ends.\nDemo optional: paste a rough skill draft live and watch it improve.",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function PromptsbyAIPatternStructureSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={3} settings={slideSettings}>
      <ImageContentLayout
        heading="Prompts-By-AI"
        imageSrc={patternPhoto}
        imageAlt="AI acting as a prompt engineer — refining a prompt to make it clearer"
        imagePosition="left"
      >
        <PatternInfoCard heading="Structure">
          <div className="si-prompts-by-ai-structure__steps">
            <BrandBox
              color="orange"
              shade="light"
              className="si-prompts-by-ai-structure__step si-prompts-by-ai-structure__step--1"
            >
              Act as a senior prompt engineer.
            </BrandBox>
            <BrandBox
              color="orange"
              shade="light"
              className="si-prompts-by-ai-structure__step si-prompts-by-ai-structure__step--2"
            >
              I have written the following prompt and want you to improve it.
              Make it structured and clear:
            </BrandBox>
            <BrandBox
              color="orange"
              shade="light"
              className="si-prompts-by-ai-structure__step si-prompts-by-ai-structure__step--3"
            >
              """&nbsp;&nbsp;Your Prompt&nbsp;&nbsp;"""
            </BrandBox>
          </div>
        </PatternInfoCard>
      </ImageContentLayout>
    </Slide>
  );
}
