import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import { Brain, Database, Headset, Mail } from "lucide-react";
import { WorkflowNode } from "../../components/WorkflowNode";
import "./AiWorkflowSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-ai-workflow",
  purpose: "Introduce AI workflows as structured multi-step LLM pipelines with deterministic routing between calls",
  background: "Follows ChatInteractionSlide in the interaction pattern progression. Establishes the structural difference between chat (human-directed, stateless) and workflow (flow-directed, multi-step). Uses the customer mail triage example from the section's reference material — concrete enough for a non-technical audience to follow, realistic enough to feel like actual consulting work. The animation order intentionally traces the bottom (Product Request) path first to build momentum, then reveals the top (Complaint) path as a parallel structure.",
  notes: "\"The next step up from chat: a workflow. You stop prompting manually — instead, you design the flow.\"\nWalk through the diagram as each node appears (10 animation steps).\n\"A customer email comes in. Step one: classify it. Is it a complaint or a product request?\"\n\"Each branch then retrieves the right data, runs a second LLM call with its own system prompt, and produces a different output.\"\n\"Three separate system prompts. Three distinct LLM calls. Zero human decision-making in the loop.\"\n\"This is not an agent — the model doesn't choose what to do next. The flow is deterministic. You define the branches.\"\n\"The power: it's reliable, auditable, and far more capable than a single chat turn.\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


function BranchConnector() {
  return (
    <div className="si-ai-workflow__branch-connector">
      <svg
        viewBox="0 0 40 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        {/* horizontal line in from left to fork point */}
        <line
          x1="0"
          y1="50"
          x2="20"
          y2="50"
          stroke="currentColor"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        {/* vertical spine — spread to match row icon centres (~21% and ~79% of branches height) */}
        <line
          x1="20"
          y1="21"
          x2="20"
          y2="79"
          stroke="currentColor"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        {/* horizontal line out to top (complaint) branch */}
        <line
          x1="20"
          y1="21"
          x2="40"
          y2="21"
          stroke="currentColor"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        {/* horizontal line out to bottom (product) branch */}
        <line
          x1="20"
          y1="79"
          x2="40"
          y2="79"
          stroke="currentColor"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

export function AiWorkflowSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={10} settings={slideSettings}>
      <ContentLayout heading="AI-Workflow">
        <div className="si-ai-workflow__outer">
          <div className="si-ai-workflow">
            {/* ── Left stem: Trigger → Classify ── */}
            <div className="si-ai-workflow__stem">
              <WorkflowNode
                icon={Mail}
                label="Trigger: Customer Mail"
                className="si-ai-workflow__node--step-1"
              />
              <div className="si-ai-workflow__arrow si-ai-workflow__arrow--step-2" />
              <WorkflowNode
                icon={Brain}
                label="Classify"
                systemPrompt
                className="si-ai-workflow__node--step-2"
              />
            </div>

            {/* ── Branch connector ── */}
            <BranchConnector />

            {/* ── Right side: two branching paths ── */}
            <div className="si-ai-workflow__branches">
              {/* Top path: Complaint */}
              <div className="si-ai-workflow__branch-row">
                <span className="si-ai-workflow__branch-label si-ai-workflow__branch-label--step-7">
                  Complaint
                </span>
                <div className="si-ai-workflow__arrow si-ai-workflow__arrow--step-8" />
                <WorkflowNode
                  icon={Database}
                  label="Customer History"
                  className="si-ai-workflow__node--step-8"
                />
                <div className="si-ai-workflow__arrow si-ai-workflow__arrow--step-9" />
                <WorkflowNode
                  icon={Brain}
                  label="Summarize and prepare"
                  systemPrompt
                  className="si-ai-workflow__node--step-9"
                />
                <div className="si-ai-workflow__arrow si-ai-workflow__arrow--step-10" />
                <WorkflowNode
                  icon={Headset}
                  label="Hand-over to human"
                  className="si-ai-workflow__node--step-10"
                />
              </div>

              {/* Bottom path: Product Request */}
              <div className="si-ai-workflow__branch-row">
                <span className="si-ai-workflow__branch-label si-ai-workflow__branch-label--step-3">
                  Product Request
                </span>
                <div className="si-ai-workflow__arrow si-ai-workflow__arrow--step-4" />
                <WorkflowNode
                  icon={Database}
                  label="Product Database"
                  className="si-ai-workflow__node--step-4"
                />
                <div className="si-ai-workflow__arrow si-ai-workflow__arrow--step-5" />
                <WorkflowNode
                  icon={Brain}
                  label="Generate Answer"
                  systemPrompt
                  className="si-ai-workflow__node--step-5"
                />
                <div className="si-ai-workflow__arrow si-ai-workflow__arrow--step-6" />
                <WorkflowNode
                  icon={Mail}
                  label="Send Mail to Customer"
                  className="si-ai-workflow__node--step-6"
                />
              </div>
            </div>
          </div>
        </div>
      </ContentLayout>
    </Slide>
  );
}
