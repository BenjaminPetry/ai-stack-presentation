import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ContentLayout, LabeledNode } from "@benjaminpetry/ai-slides-template-netlight";
import { ShieldCheck, Zap, Terminal, GitBranch } from "lucide-react";
import "./CodingAgentLeversSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-coding-agent-levers",
  purpose: "Show the four context engineering levers as a single overview before diving into each one individually.",
  background: "This is the map before the journey. The four nodes mirror the structure of the WhatIsContextSlide — same visual language, different layer of the story. Each box is intentionally small here; the detail comes in the slides that follow.",
  notes: "\"There are four ways to shape what a coding agent knows and how it behaves.\"\nClick 1 — **Rules**: \"Persistent behavioral constraints — the things the agent should always or never do. Think of them as the agent's standing orders.\"\nClick 2 — **Skills**: \"Reusable instruction bundles the agent can invoke on demand. You write a workflow once, and from then on the agent can follow it without you re-explaining it.\"\nClick 3 — **Commands**: \"Structured, parameterized actions — like a recipe the agent executes when triggered. Repeatable, consistent, predictable.\"\nClick 4 — **Sub-agents**: \"When a task is too large for one context window, or has parallel parts — you spin up specialized agents to handle each piece.\"\n\"Each of these is a context engineering decision. We will look at each one in turn.\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function CodingAgentLeversSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={4} settings={slideSettings}>
      <ContentLayout heading="Four Ways to Shape Your Agent">
        <div className="si-coding-agent-levers">
          <div className="si-coding-agent-levers__nodes">
            <LabeledNode icon={ShieldCheck} label="Rules" color="purple" shade="light" border shadow iconSize="5cqw" className="si-coding-agent-levers__node si-coding-agent-levers__node--1" />
            <LabeledNode icon={Zap} label="Skills" color="orange" shade="light" border shadow iconSize="5cqw" className="si-coding-agent-levers__node si-coding-agent-levers__node--2" />
            <LabeledNode icon={Terminal} label="Commands" color="purple" shade="normal" border shadow iconSize="5cqw" className="si-coding-agent-levers__node si-coding-agent-levers__node--3" />
            <LabeledNode icon={GitBranch} label="Sub-agents" color="orange" shade="normal" border shadow iconSize="5cqw" className="si-coding-agent-levers__node si-coding-agent-levers__node--4" />
          </div>
        </div>
      </ContentLayout>
    </Slide>
  );
}
