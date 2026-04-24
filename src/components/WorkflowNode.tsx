import { BrandBox } from "@benjaminpetry/ai-slides-template-netlight";
import "./WorkflowNode.scss";

type WorkflowNodeProps = {
  icon: React.ComponentType<{ size?: number | string; className?: string }>;
  label: string;
  /** When true, renders a "System Prompt" blue badge above the icon. */
  systemPrompt?: boolean;
  className?: string;
};

/**
 * WorkflowNode — A diagram node for AI workflow slides.
 *
 * Renders a vertically stacked: optional System Prompt badge → icon box → label.
 * Used in the AI-Workflow slide to represent LLMs, databases, and humans in a
 * multi-step workflow diagram.
 */
export function WorkflowNode({ icon: Icon, label, systemPrompt, className }: WorkflowNodeProps) {
  return (
    <div className={["workflow-node", className].filter(Boolean).join(" ")}>
      {/* Always-present top area — keeps all nodes the same height regardless of badge */}
      <div className="workflow-node__top-area">
        {systemPrompt && (
          <BrandBox color="blue" shade="light" border className="workflow-node__system-prompt">
            System Prompt
          </BrandBox>
        )}
      </div>
      <div className="workflow-node__icon-box">
        <Icon className="workflow-node__icon" />
      </div>
      <span className="workflow-node__label">{label}</span>
    </div>
  );
}
