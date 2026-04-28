import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import deterministicScriptsPhoto from "../../assets/deterministic-scripts-photo.png";
import "./DeterministicScriptsSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-deterministic-scripts",
  purpose: "Establish when NOT to use a language model — deterministic logic is faster, cheaper, and more reliable for predictable transformations.",
  background: "This slide establishes the LLM/deterministic boundary before the applied example. It directly sets up the next slide (the meeting processor). The key insight for a non-developer audience: you don't need coding skills to benefit from this — AI writes the scripts and agents call them. The section's worked example (the meeting processor) is the payoff.",
  notes: "\"Before we apply all of this — one more principle. Not everything in a workflow should go through a language model.\"\n\"If a step always produces the same output from the same input — parse this transcript format, split by speaker, remove duplicates, format a date — write a script.\"\n\"Scripts are predictable, fast, and cheap. They don't hallucinate. They don't fail because the model had a bad day.\"\nKey message: \"The good news: you don't have to be a developer. You can ask your coding agent to write the script for you. And then the same agent can call that script as part of a larger workflow.\"\n\"So the question for each step is: does this require reasoning, or transformation? Reasoning → model. Transformation → script.\"\nClose: \"This is exactly how the meeting processor is built. Let's look at it.\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function DeterministicScriptsSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={8} settings={slideSettings}>
      <ImageContentLayout
        heading="Not Every Step Should Go Through a Model"
        imageSrc={deterministicScriptsPhoto}
        imageAlt="Deterministic tools alongside intelligent models"
        imagePosition="left"
        imageFocusXPercent={50}
      >
        <div className="si-deterministic-scripts">

          <div className="si-deterministic-scripts__group">
            <h3 className="si-deterministic-scripts__group-heading si-deterministic-scripts__group-heading--script">
              Use a script when…
            </h3>
            <ul className="si-deterministic-scripts__list">
              <li className="si-deterministic-scripts__item si-deterministic-scripts__item--2">
                Output is <span className="si-deterministic-scripts__accent--script">always the same</span> from the same input
              </li>
              <li className="si-deterministic-scripts__item si-deterministic-scripts__item--3">
                No reasoning needed — <span className="si-deterministic-scripts__accent--script">pure transformation</span>
              </li>
              <li className="si-deterministic-scripts__item si-deterministic-scripts__item--4">
                Speed, cost, or <span className="si-deterministic-scripts__accent--script">reliability</span> matter
              </li>
            </ul>
          </div>

          <div className="si-deterministic-scripts__group">
            <h3 className="si-deterministic-scripts__group-heading si-deterministic-scripts__group-heading--model">
              Use a model when…
            </h3>
            <ul className="si-deterministic-scripts__list">
              <li className="si-deterministic-scripts__item si-deterministic-scripts__item--6">
                <span className="si-deterministic-scripts__accent--model">Ambiguity</span> or <span className="si-deterministic-scripts__accent--model">judgment</span> is required
              </li>
              <li className="si-deterministic-scripts__item si-deterministic-scripts__item--7">
                Input varies in ways you <span className="si-deterministic-scripts__accent--model">can't enumerate</span>
              </li>
              <li className="si-deterministic-scripts__item si-deterministic-scripts__item--8">
                The answer requires <span className="si-deterministic-scripts__accent--model">reasoning</span> from context
              </li>
            </ul>
          </div>

        </div>
      </ImageContentLayout>
    </Slide>
  );
}
