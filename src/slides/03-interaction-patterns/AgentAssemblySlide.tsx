import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import { UserRoundCog } from "lucide-react";
import "./AgentAssemblySlide.scss";

function AgentIcon({ size = "md" }: { size?: "sm" | "md" }) {
  return (
    <div className={`si-agent-assembly__agent si-agent-assembly__agent--${size}`}>
      <UserRoundCog />
    </div>
  );
}

function HierarchyConnector() {
  return (
    <div className="si-agent-assembly__hierarchy-connector">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        {/* Line down from coordinator to horizontal bar */}
        <line x1="50" y1="0" x2="50" y2="40" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        {/* Horizontal bar spanning all three agents */}
        <line x1="16.5" y1="40" x2="83.5" y2="40" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        {/* Three legs down to each agent */}
        <line x1="16.5" y1="40" x2="16.5" y2="100" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <line x1="50" y1="40" x2="50" y2="100" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <line x1="83.5" y1="40" x2="83.5" y2="100" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

function PipelineArrow() {
  return <div className="si-agent-assembly__arrow" />;
}

export const slideIntent: SlideIntent = {
  id: "SI-agent-assembly",
  title: "Agent Assembly Patterns",
  purpose: "Show the two primary patterns for composing multiple agents: hierarchical (coordinator + sub-agents) and sequential pipeline.",
  background: "Follows the agent lifecycle; shows how multiple agents collaborate as a system rather than operating in isolation.",
  notes: "The top pattern is hierarchical: a coordinator delegates to specialist sub-agents in parallel.\nThe bottom is a pipeline: output of one agent becomes input of the next.\nReal systems often combine both — a coordinator that sequences pipeline stages.",
  type: "content",
};

export const slideSettings: SlideSettings = {};

export function AgentAssemblySlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={2} settings={slideSettings}>
      <ContentLayout heading="AI-Agents">
        <div className="si-agent-assembly">

          {/* Pipeline */}
          <div className="si-agent-assembly__panel si-agent-assembly__step--1">
            <div className="si-agent-assembly__pipeline">
              <AgentIcon />
              <PipelineArrow />
              <AgentIcon />
              <PipelineArrow />
              <AgentIcon />
            </div>
            <span className="si-agent-assembly__label">Agents Pipeline</span>
          </div>

          {/* Hierarchical Multi-Agent System */}
          <div className="si-agent-assembly__panel si-agent-assembly__step--2">
            <div className="si-agent-assembly__hierarchy">
              <div className="si-agent-assembly__coordinator">
                <span className="si-agent-assembly__coordinator-label">Coordinator</span>
                <AgentIcon />
              </div>
              <HierarchyConnector />
              <div className="si-agent-assembly__sub-agents">
                <AgentIcon />
                <AgentIcon />
                <AgentIcon />
              </div>
            </div>
            <span className="si-agent-assembly__label">Hierarchical Multi-Agent System</span>
          </div>

        </div>
      </ContentLayout>
    </Slide>
  );
}
