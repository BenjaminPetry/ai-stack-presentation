import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import { LlmMiniChat, PredictionTable } from "@benjaminpetry/ai-slides-widgets";
import "./TemperaturePlaygroundSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-temperature-playground",
  purpose: "Explain temperature as the sampling setting that makes outputs more deterministic or more varied, supported by a small interactive chat widget.",
  background: "This slide translates the probability story into a practical control people will encounter in real tools. The chat widget is configurable so it can also be reused later in the section with different controls shown or hidden.",
  notes: "*\"Temperature does not change the probabilities themselves. It changes how boldly we sample from them.\"*\nExplain temperature `0`: take the most likely option each time.\nExplain higher temperature: lower-ranked options are allowed to win more often.\nUse the mini chat on the right to demonstrate the effect live.",
  type: "content",
};

export const slideSettings: SlideSettings = {};


const ROWS = [
  { label: "you", value: "65%" },
  { label: "things", value: "25%" },
  { label: "they", value: "1%" },
  { label: "fine", value: "0.1%" },
  { label: "animals", value: "0.1%" }
] as const;

export function TemperaturePlaygroundSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={2} settings={slideSettings}>
      <ContentLayout heading="Temperature">
        <div className="si-temperature">
          <div className="si-temperature__model-view">
            <div className="si-temperature__table-stack">
              <PredictionTable
                className="si-temperature__table si-temperature__table--top-choice"
                rows={ROWS}
                highlightedIndex={0}
                ellipsisAfter={2}
                sumValue="100%"
              />
              <PredictionTable
                className="si-temperature__table si-temperature__table--second-choice"
                rows={ROWS}
                highlightedIndex={1}
                ellipsisAfter={2}
                sumValue="100%"
              />
            </div>
          </div>

          <div className="si-temperature__chat">
            <LlmMiniChat
              showTemperature
              initialInput="Write one short sentence about spring."
              storageKey="temperature-playground"
            />
          </div>
        </div>
      </ContentLayout>
    </Slide>
  );
}
