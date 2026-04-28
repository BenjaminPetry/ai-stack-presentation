import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { BrandBox, ContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import { Brain, ClipboardList, Hammer, UserRoundCog, Users } from "lucide-react";
import "./AiAgentsSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-ai-agents",
  title: "AI-Agents",
  purpose: "Define an AI agent as a model equipped with a system prompt, tools, memory, and the ability to coordinate with other agents.",
  background: "Introduces agents as the next layer above simple chat — each component (system prompt, tools, memory, other agents) is a degree of freedom the designer controls.",
  notes: "Start with the agent icon: this is the entity that takes autonomous action.\nSystem prompt: defines the agent's role and constraints.\nTools: what it can do — APIs, code runners, file access.\nMemory: what it retains between turns or across runs.\nOther agents: coordination — one agent can delegate to another.",
  type: "content",
};

export const slideSettings: SlideSettings = {};

export function AiAgentsSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={5} settings={slideSettings}>
      <ContentLayout heading="AI-Agents">
        <div className="si-ai-agents">
          <div className="si-ai-agents__agent-icon-wrap si-ai-agents__step--1">
            <UserRoundCog className="si-ai-agents__agent-icon" />
          </div>
          <div className="si-ai-agents__items">
            <BrandBox border className="si-ai-agents__item si-ai-agents__step--2">
              <ClipboardList className="si-ai-agents__item-icon" />
              <span className="si-ai-agents__item-label">System Prompt</span>
            </BrandBox>
            <BrandBox border className="si-ai-agents__item si-ai-agents__step--3">
              <Hammer className="si-ai-agents__item-icon" />
              <span className="si-ai-agents__item-label">Tools</span>
            </BrandBox>
            <BrandBox border className="si-ai-agents__item si-ai-agents__step--4">
              <Brain className="si-ai-agents__item-icon" />
              <span className="si-ai-agents__item-label">Memory</span>
            </BrandBox>
            <BrandBox border className="si-ai-agents__item si-ai-agents__step--5">
              <Users className="si-ai-agents__item-icon" />
              <span className="si-ai-agents__item-label">Other Agents</span>
            </BrandBox>
          </div>
        </div>
      </ContentLayout>
    </Slide>
  );
}
