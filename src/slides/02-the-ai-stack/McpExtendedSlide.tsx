import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { BrandBox, ContentLayout, LabeledNode } from "@benjaminpetry/ai-slides-template-netlight";
import { Monitor } from "lucide-react";
import { LlmApplicationDiagram } from "../../components/LlmApplicationDiagram";
import "./McpExtendedSlide.scss";


export const slideIntent: SlideIntent = {
  id: "SI-mcp-extended",
  title: "Model Context Protocol (MCP) — Extended",
  purpose: "Show that MCP servers can perform write operations (not just reads), using createIssue as a concrete example of an agent acting on an external system.",
  background: "Extends the basic MCP slide with multiple MCP servers and an emphasis on write actions; prepares the audience for the idea that agents can act, not just answer.",
  notes: "Notice that createIssue is included alongside read-only tools like getDesignScreenshot.\nMCP servers are not limited to reading data — they can also perform write operations.\nThis is key: MCP-enabled agents can act on external systems, not just answer questions.",
  type: "content",
};

export const slideSettings: SlideSettings = {};

export function McpExtendedSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={1} settings={slideSettings}>
      <ContentLayout heading="Model Context Protocol (MCP)">
        <div className="si-mcp-ext">
          <LlmApplicationDiagram
            className="si-mcp-ext__diagram"
            uiSlot={
              <LabeledNode
                icon={Monitor}
                label="User Interface"
                color="orange"
                shade="normal"
                border
                bold
                iconSize="4cqw"
              />
            }
            toolsSlot={
              <BrandBox
                color="orange"
                shade="normal"
                border
                className="si-mcp-ext__mcp-box"
              >
                <span className="si-mcp-ext__mcp-title">Registered MCPs</span>
                <div className="si-mcp-ext__mcp-item">
                  <span className="si-mcp-ext__mcp-name">Outlook MCP</span>
                  <span className="si-mcp-ext__mcp-url">https://outlook.com/mcp</span>
                </div>
                <div className="si-mcp-ext__mcp-item">
                  <span className="si-mcp-ext__mcp-name">Figma MCP</span>
                  <span className="si-mcp-ext__mcp-url">https://figma.com/mcp</span>
                </div>
                <div className="si-mcp-ext__mcp-item">
                  <span className="si-mcp-ext__mcp-name">Atlassian MCP</span>
                  <span className="si-mcp-ext__mcp-url">https://atlassian.com/mcp</span>
                </div>
              </BrandBox>
            }
            chatSlot={
              <div className="si-mcp-ext__system-prompt">
                <span className="si-mcp-ext__system-prompt-role">System prompt</span>
                <p className="si-mcp-ext__system-prompt-text">You have the following tools:</p>
                <ul className="si-mcp-ext__tool-list">
                  <li>get_events</li>
                  <li>getDesignScreenshot</li>
                  <li>getDesignStructure</li>
                  <li>createIssue</li>
                  <li>findIssue</li>
                </ul>
              </div>
            }
          />
        </div>
      </ContentLayout>
    </Slide>
  );
}
