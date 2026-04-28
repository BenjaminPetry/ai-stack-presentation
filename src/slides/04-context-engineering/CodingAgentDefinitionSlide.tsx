import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageQuoteLayout } from "@benjaminpetry/ai-slides-template-netlight";
import codingAgentDefinitionPhoto from "../../assets/coding-agent-definition-photo.png";
import "./CodingAgentDefinitionSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-coding-agent-definition",
  purpose: "Ground the audience in a shared, precise definition of what a coding agent is before presenting the four ways to shape one.",
  background: "This slide is a transition anchor — it gives the audience a precise mental model before the four levers are introduced. Keep the definition short and grounded: not aspirational, not technical beyond what a consultant needs. The image should evoke readiness and precision.",
  notes: "\"Before we get into the strategies, let me make sure we are all talking about the same thing.\"\n\"A coding agent is not just a chat interface. It is an AI model that has been given hands — access to your file system, your terminal, your tools.\"\n\"It can read your codebase, write new files, run tests, install packages, and chain those actions together without you stepping in at every turn.\"\n\"The crucial part of the definition: it operates using the context you provide. Change the context — the rules, the memory, the tools — and you change what the agent can do.\"\nTransition: \"So how do we shape that context? There are four levers.\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function CodingAgentDefinitionSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={1} settings={slideSettings}>
      <ImageQuoteLayout
        imageSrc={codingAgentDefinitionPhoto}
        imageAlt="Craftsperson at a workbench, tools ready, about to begin a task"
        imagePosition="right"
        imageFocusXPercent={50}
      >
        <>
          {"A "}
          <span className="template-netlight-image-quote-layout__quote-underline">coding agent</span>
          {" is an AI model connected to your "}
          <span className="template-netlight-image-quote-layout__quote-purple">development environment</span>
          <span className="si-coding-agent-definition__reveal">
            {" — it reads files, writes code, runs commands, and completes "}
            <span className="template-netlight-image-quote-layout__quote-purple">multi-step tasks</span>
            {" autonomously."}
          </span>
        </>
      </ImageQuoteLayout>
    </Slide>
  );
}
