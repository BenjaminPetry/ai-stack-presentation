import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import { PredictionTable } from "@benjaminpetry/ai-slides-widgets";
import "./ContextChangesPredictionSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-context-changes-prediction",
  purpose: "Show that adding more context changes the probability ranking of next-word candidates.",
  background: "This slide exists because the first prediction example alone can sound too static. The change in ranking makes the mechanism feel alive: every additional word updates the distribution.",
  notes: "Add one more word to the prompt: *\"Hey, how are ...\"*\nShow that the ranking changes.\nCall out the specific swap: *\"things\" moves up, \"they\" moves down.*\nLand the point: more context makes the next-word estimate more informed.",
  type: "content",
};

export const slideSettings: SlideSettings = {};


const ROWS = [
  { label: "you", value: "65%" },
  { label: "they", value: "1%", className: "si-context-prediction__row--they" },
  { label: "things", value: "25%", className: "si-context-prediction__row--things" },
  { label: "fine", value: "0.1%" },
  { label: "animals", value: "0.1%" }
] as const;

export function ContextChangesPredictionSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={1} settings={slideSettings}>
      <ContentLayout heading="More Context Changes the Ranking">
        <div className="si-context-prediction">
          <div className="si-context-prediction__prompt">
            <p className="si-context-prediction__text">Hey, how are ...</p>
          </div>

          <PredictionTable
            className="si-context-prediction__card"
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
