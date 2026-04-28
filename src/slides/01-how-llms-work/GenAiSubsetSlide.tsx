import type { ReactNode } from "react";
import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { BrandBox, ContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import "./GenAiSubsetSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-genai-subset",
  purpose: "Correct the common conflation of GenAI with all of AI before narrowing into language models.",
  background: "This slide earns its place only because it dissolves an early misunderstanding that would otherwise confuse the rest of the section. It gives the audience a stable frame before the talk narrows from AI to GenAI to language models.",
  notes: "*\"The first step is to understand what we are actually talking about.\"*\nReveal the layers from outside to inside.\nEmphasize that generative AI is one subset of AI, not the whole field.\nNote why GenAI feels so dominant: it creates outputs every person can immediately relate to.",
  type: "content",
};

export const slideSettings: SlideSettings = {};


const LAYERS = [
  {
    index: "01",
    title: "Artificial Intelligence",
    shade: "light" as const,
    description: (
      <>
        Systems that simulate <strong>human-like cognitive capabilities</strong>.
      </>
    )
  },
  {
    index: "02",
    title: "Machine Learning",
    shade: "normal" as const,
    description: (
      <>
        Systems learning from <strong>data</strong>.
      </>
    )
  },
  {
    index: "03",
    title: "Deep Learning",
    shade: "dark" as const,
    description: (
      <>
        Systems consisting of <strong>neural networks</strong> with multiple layers.
      </>
    )
  },
  {
    index: "04",
    title: "GenAI",
    shade: "dark" as const,
    description: (
      <>
        Systems that create <strong>new, original human-like content</strong>.
      </>
    )
  }
] satisfies ReadonlyArray<{
  index: string;
  title: string;
  shade: "light" | "normal" | "dark";
  description: ReactNode;
}>;

export function GenAiSubsetSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={LAYERS.length} settings={slideSettings}>
      <ContentLayout heading="GenAI in the Context of AI">
        <div className="si-genai-subset__stack">
          {LAYERS.map((layer, index) => (
            <BrandBox
              key={layer.title}
              color="orange"
              shade="light"
              border
              shadow
              className={`si-genai-subset__card si-genai-subset__card--${String(index + 1)}`}
            >
              <div className="si-genai-subset__card-head">
                <span className="si-genai-subset__card-index">{layer.index}</span>
                <h2>{layer.title}</h2>
              </div>
              <p>{layer.description}</p>
            </BrandBox>
          ))}
        </div>
      </ContentLayout>
    </Slide>
  );
}
