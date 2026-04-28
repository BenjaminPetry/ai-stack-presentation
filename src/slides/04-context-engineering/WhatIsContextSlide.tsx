import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ContentLayout, LabeledNode } from "@benjaminpetry/ai-slides-template-netlight";
import { BookOpen, Clock, Database, Wrench, Brain } from "lucide-react";
import "./WhatIsContextSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-what-is-context",
  purpose: "Show that 'context' is much more than a prompt — establish the five components that make up what the model sees at inference time.",
  background: "The five-category decomposition (Instructions, Task State, Evidence, Tools, Memory) is synthesized from multiple authoritative sources in the research: Anthropic, LangChain, Thoughtworks, and the academic context engineering survey. The \"compiled per step\" framing is from Google's production multi-agent architecture (sources → processors → working context).\n\nThe visual is a row of five LabeledNode components (using BrandBox + Lucide icons) flowing down to a single \"Context Window\" BrandBox. This is the most diagram-heavy slide in the section and is the conceptual foundation for the rest.",
  notes: "\"Before we talk about how to engineer context, let's be precise about what context actually is.\"\nWalk through each node: Instructions (rules, system prompts, skills), Task State (the conversation so far, intermediate plans), Evidence (retrieved documents, search results), Tools (what the agent can do, and the results it gets back), Memory (stored outputs from earlier steps).\n\"All of this gets *compiled* per step — you decide what makes it into the window and what stays out.\"\n\"Prompt engineering is only one part of this: the 'instructions' node. Everything else is often invisible — but it's where most of the performance comes from.\"\nKey contrast to draw: fine-tuning changes the model's weights (training-time); context engineering changes what the fixed model sees (inference-time).",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function WhatIsContextSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={5} settings={slideSettings}>
      <ContentLayout heading="Context Is More Than a Prompt">
        <div className="si-what-is-context">
          <div className="si-what-is-context__nodes">
            <LabeledNode icon={BookOpen} label="Instructions" color="purple" shade="light" border shadow iconSize="5cqw" className="si-what-is-context__node si-what-is-context__node--1" />
            <LabeledNode icon={Clock} label="Task State" color="orange" shade="light" border shadow iconSize="5cqw" className="si-what-is-context__node si-what-is-context__node--2" />
            <LabeledNode icon={Database} label="Evidence" color="purple" shade="normal" border shadow iconSize="5cqw" className="si-what-is-context__node si-what-is-context__node--3" />
            <LabeledNode icon={Wrench} label="Tools" color="orange" shade="normal" border shadow iconSize="5cqw" className="si-what-is-context__node si-what-is-context__node--4" />
            <LabeledNode icon={Brain} label="Memory" color="purple" shade="dark" border shadow iconSize="5cqw" className="si-what-is-context__node si-what-is-context__node--5" />
          </div>
        </div>
      </ContentLayout>
    </Slide>
  );
}
