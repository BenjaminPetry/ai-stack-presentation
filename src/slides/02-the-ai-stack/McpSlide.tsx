import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { BrandBox, ContentLayout, LabeledNode } from "@benjaminpetry/ai-slides-template-netlight";
import { Monitor } from "lucide-react";
import { LlmApplicationDiagram } from "../../components/LlmApplicationDiagram";
import "./McpSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-mcp",
  title: "Model Context Protocol (MCP)",
  purpose: "Introduce MCP as the open standard that lets any application expose tools to any model without custom integration code.",
  background: "Bridges the custom tool-call pattern to the standardized MCP ecosystem; shows the same diagram now powered by a registered MCP server.",
  notes: "MCP replaces bespoke tool definitions with a standard protocol — one integration, many models.\nThe system prompt still lists the tools, but the tool definitions now come from the MCP server dynamically.\nAny MCP-compatible client (Claude, ChatGPT, Cursor) can use the same MCP server.",
  type: "content",
};

export const slideSettings: SlideSettings = {};

export function McpSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={2} settings={slideSettings}>
      <ContentLayout heading="Model Context Protocol (MCP)">
        <div className="si-mcp">
          <LlmApplicationDiagram
            className="si-mcp__diagram"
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
                className="si-mcp__mcp-box"
              >
                <span className="si-mcp__mcp-title">Registered MCPs</span>
                <div className="si-mcp__mcp-item">
                  <span className="si-mcp__mcp-name">Outlook MCP</span>
                  <span className="si-mcp__mcp-url">https://outlook.com/mcp</span>
                </div>
              </BrandBox>
            }
            chatSlot={
              <div className="si-mcp__system-prompt">
                <span className="si-mcp__system-prompt-role">System prompt</span>
                <p className="si-mcp__system-prompt-text">You have the following tools:</p>
                <ul className="si-mcp__tool-list">
                  <li>get_events</li>
                </ul>
              </div>
            }
          />
        </div>
      </ContentLayout>
    </Slide>
  );
}
