import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ContentLayout, LabeledNode } from "@benjaminpetry/ai-slides-template-netlight";
import { Monitor, TrendingUp, Cloud } from "lucide-react";
import { LlmApplicationDiagram } from "../../components/LlmApplicationDiagram";
import { ChatDisplay } from "@benjaminpetry/ai-slides-widgets";
import "./LlmWithToolsSlide.scss";

const CHAT_MESSAGES = [
  {
    id: "q",
    role: "user" as const,
    text: "What is the weather in Paris?",
  },
  {
    id: "tool-1",
    type: "tool-call" as const,
    toolName: "getWeather",
    params: [{ label: "City", value: "Paris" }],
    replyText: "Cloudy, 18°C",
  },
];

export const slideIntent: SlideIntent = {
  id: "SI-llm-with-tools",
  title: "Chat GenAI Applications with Tools",
  purpose: "Show a concrete tool-call in action inside the application diagram — the user asks about weather, the model invokes getWeather, and the result flows back into the response.",
  background: "Builds on the application diagram from LlmInApplicationSlide by populating the tools slot with real named tools and a live tool call example.",
  notes: "Point out the two tools in the tools panel — GetStockInfo and GetWeather.\nThe model doesn't call them directly; the application layer intercepts the structured call and executes it.\nThe result is injected back into context before the final answer is generated.",
  type: "content",
};

export const slideSettings: SlideSettings = {};

export function LlmWithToolsSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} settings={slideSettings}>
      <ContentLayout heading="Chat GenAI Applications">
        <div className="si-llm-with-tools">
          <LlmApplicationDiagram
            className="si-llm-with-tools__diagram"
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
              <div className="si-llm-with-tools__tools-row">
                <LabeledNode
                  icon={TrendingUp}
                  label="Get Stock Info"
                  color="orange"
                  shade="normal"
                  border
                  bold
                  iconSize="2.5cqw"
                />
                <LabeledNode
                  icon={Cloud}
                  label="Get Weather"
                  color="orange"
                  shade="normal"
                  border
                  bold
                  iconSize="2.5cqw"
                />
              </div>
            }
            chatSlot={
              <ChatDisplay
                className="demo-chat-display--solid"
                messages={CHAT_MESSAGES}
              />
            }
          />
        </div>
      </ContentLayout>
    </Slide>
  );
}
