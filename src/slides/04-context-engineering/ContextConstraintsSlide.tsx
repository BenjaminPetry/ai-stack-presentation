import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import contextConstraintsPhoto from "../../assets/context-constraints-photo.png";
import "./ContextConstraintsSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-context-constraints",
  purpose: "Establish why context engineering is non-trivial even with large context windows — motivates all the solutions that follow.",
  background: "This slide creates the need for the solutions. Without it, the audience might reasonably wonder why any of the complexity that follows is necessary. The three constraints are all confirmed in the research (lost-in-the-middle effects, cost/latency scaling, signal-to-noise degradation). Keep the slide clean and short — this is a pivot, not a deep dive.",
  notes: "\"You might be thinking: context windows are getting huge. GPT-4 has 128k tokens. Claude has 200k. Why not just paste everything in?\"\nClick 1 — **Long contexts lose focus**: Research consistently shows models pay less attention to information buried in the middle. This is called the 'lost in the middle' problem — the model effectively skims the middle of a very long context.\nClick 2 — **Every token costs**: Latency and API cost scale with how much you put in. 200k tokens is not free — it is also not fast. Bloated contexts slow down every single call.\nClick 3 — **Signal drowns in noise**: The more irrelevant content you add, the harder it is for the model to find what actually matters. It is not that the model cannot read it — it is that relevant facts get diluted.\n\"Bigger windows help — but they don't eliminate the problem. You still have to decide what goes in. That is what context engineering is.\"\nThis is the pivot into rules, skills, commands, and sub-agents — all of which are concrete answers to this problem.",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function ContextConstraintsSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={3} settings={slideSettings}>
      <ImageContentLayout
        heading="Why More Context Isn't Enough"
        imageSrc={contextConstraintsPhoto}
        imageAlt="Vast archive — information overload"
        imagePosition="left"
        imageFocusXPercent={50}
      >
        <ul className="si-context-constraints__list">
          <li className="si-context-constraints__item si-context-constraints__item--1">
            Long contexts lose <span className="si-context-constraints__accent">focus</span>
          </li>
          <li className="si-context-constraints__item si-context-constraints__item--2">
            Every token <span className="si-context-constraints__accent">costs</span>
          </li>
          <li className="si-context-constraints__item si-context-constraints__item--3">
            Signal drowns in <span className="si-context-constraints__accent">noise</span>
          </li>
        </ul>
      </ImageContentLayout>
    </Slide>
  );
}
