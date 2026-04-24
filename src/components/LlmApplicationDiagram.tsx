import type { ReactNode } from "react";
import { BrandBox, LabeledNode } from "@benjaminpetry/ai-slides-template-netlight";
import "./LlmApplicationDiagram.scss";
import { Brain } from "lucide-react";

type LlmApplicationDiagramProps = {
  /** Content rendered inside the User Interface panel. */
  uiSlot?: ReactNode;
  /** Content rendered inside the Tools panel. */
  toolsSlot?: ReactNode;
  /** Content rendered below the LLM panel (e.g. a chat display). */
  chatSlot?: ReactNode;
  /** Additional CSS class names applied to the root element. */
  className?: string;
};

/**
 * LlmApplicationDiagram — Visual layout showing an LLM inside an application.
 *
 * Renders three panels (User Interface | LLM | Tools) inside an "Application"
 * branded container. An optional chatSlot is rendered below the LLM panel and
 * overlaps slightly into the application box to show the conversation channel.
 */
export function LlmApplicationDiagram({
  uiSlot,
  toolsSlot,
  chatSlot,
  className
}: LlmApplicationDiagramProps) {
  return (
    <div className={["llm-app-diagram", className].filter(Boolean).join(" ")}>
      <span className="llm-app-diagram__app-label">Application</span>
      <div className="llm-app-diagram__row">
        <div className="llm-app-diagram__ui-slot">{uiSlot}</div>
        <LabeledNode
          icon={Brain}
          label="LLM"
          color="orange"
          shade="light"
          border
          bold
          iconSize="4cqw"
          className="llm-app-diagram__llm-node"
        />
        <div className="llm-app-diagram__tools-slot">{toolsSlot}</div>
      </div>
      {chatSlot && (
        <BrandBox color="blue" shade="light" border className="llm-app-diagram__chat">
          {chatSlot}
        </BrandBox>
      )}
    </div>
  );
}
