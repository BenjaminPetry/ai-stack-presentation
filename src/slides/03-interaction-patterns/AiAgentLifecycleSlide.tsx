import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import { CircleCheck, ClipboardCheck, ClipboardList, Inbox, Settings2 } from "lucide-react";
import { WorkflowNode } from "../../components/WorkflowNode";
import "./AiAgentLifecycleSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-ai-agent-lifecycle",
  title: "AI-Agents – Lifecycle",
  purpose: "Walk through the agent lifecycle: receive task → plan → act → observe → reflect, with the feedback loop that enables autonomous iteration.",
  background: "Comes after introducing what agents are; makes the autonomous loop concrete before discussing assembly patterns.",
  notes: "Start with the task arriving — agents don't self-initiate.\nPlan: the agent breaks the task into steps.\nAct: it executes a step using tools.\nObserve: it reads the result.\nReflect: it updates the plan and decides whether to continue or complete.\nThe feedback arc at the top shows the loop — this is what makes agents autonomous.",
  type: "content",
};

export const slideSettings: SlideSettings = {};

export function AiAgentLifecycleSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={6} settings={slideSettings}>
      <ContentLayout heading="AI-Agents – Lifecycle">
        <div className="si-lifecycle__outer">
          <div className="si-lifecycle">

            {/* Feedback arc — revealed at step 6 */}
            <div className="si-lifecycle__upper si-lifecycle__step--6">
              <div className="si-lifecycle__spacer" />
              <div className="si-lifecycle__arc" />
            </div>

            {/* Node row */}
            <div className="si-lifecycle__nodes">
              <WorkflowNode
                icon={Inbox}
                label="Task"
                className="si-lifecycle__step--1"
              />
              <div className="si-lifecycle__arrow si-lifecycle__step--2" />
              <WorkflowNode
                icon={ClipboardList}
                label="Plan"
                className="si-lifecycle__step--2"
              />
              <div className="si-lifecycle__arrow si-lifecycle__step--3" />
              <WorkflowNode
                icon={Settings2}
                label="Act"
                className="si-lifecycle__step--3"
              />
              <div className="si-lifecycle__arrow si-lifecycle__step--4" />
              <WorkflowNode
                icon={ClipboardCheck}
                label="Observe"
                className="si-lifecycle__step--4"
              />
              <div className="si-lifecycle__arrow si-lifecycle__step--5" />
              <WorkflowNode
                icon={CircleCheck}
                label="Goal"
                className="si-lifecycle__step--5"
              />
            </div>

          </div>
        </div>
      </ContentLayout>
    </Slide>
  );
}
