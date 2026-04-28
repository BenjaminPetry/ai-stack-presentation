import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import { PredictionTable } from "@benjaminpetry/ai-slides-widgets";
import "./NextTokenPredictionSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-next-token-prediction",
  purpose: "Make next-token prediction concrete by showing candidate tokens, probabilities, and the role of temperature.",
  background: "This is the first probability slide. It introduces the idea of ranked next-word guesses in the simplest possible form before the following slides add more context and temperature.",
  notes: "Start with the very simple case: *\"How are ...\"*\nExplain that the model assigns different probabilities to possible next words based on what it has seen during training.\nStress that this is a ranking of likely continuations, not certainty.",
  type: "content",
};

export const slideSettings: SlideSettings = {};


const ROWS = [
  { label: "you", value: "50%" },
  { label: "they", value: "20%" },
  { label: "things", value: "15%" },
  { label: "fine", value: "0.1%" },
  { label: "animals", value: "0.1%" }
] as const;

export function NextTokenPredictionSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={1} settings={slideSettings}>
      <ContentLayout heading="Predicting the Next Word">
        <div className="si-next-token">
          <div className="si-next-token__prompt">
            <p className="si-next-token__text">How are ...</p>
          </div>

          <PredictionTable
            className="si-next-token__card"
            rows={ROWS}
            highlightedIndex={0}
            ellipsisAfter={2}
            sumValue="100%"
          />
        </div>
      </ContentLayout>
    </Slide>
  );
}
