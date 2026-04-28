import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import { ChatDisplay, SystemPromptBox } from "@benjaminpetry/ai-slides-widgets";
import "./LlmAndToolsSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-llm-and-tools",
  title: "Large Language Models and Tools",
  purpose: "Show how an LLM executes a tool call in practice: system prompt declares available tools, model emits a structured call, application executes it, and the result is fed back for a final answer.",
  background: "Comes after introducing the AI stack; makes the tool-call loop concrete before agents are introduced.",
  notes: "The system prompt is where tools are declared — the model doesn't choose them.\nWatch the tool call request and reply appear as separate steps.\nOnly after the reply does the model compose its final answer.",
  type: "content",
};

export const slideSettings: SlideSettings = {};


const SYSTEM_PROMPT =
  "Tools:\n- getCustomerSales(Customer, Timespan): Returns revenue for a customer";

export function LlmAndToolsSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={4} settings={slideSettings}>
      <ContentLayout heading="Large Language Models and Tools">
        <div className="si-llm-tools">
          <SystemPromptBox className="si-llm-tools__system-prompt" text={SYSTEM_PROMPT} />

          <ChatDisplay
            className="si-llm-tools__chat"
            messages={[
              {
                id: "user-q",
                role: "user",
                text: "What was the revenue for customer XY last quarter?",
                className: "si-llm-tools__msg--step-1"
              },
              {
                id: "tool-call-1",
                type: "tool-call",
                toolName: "getCustomerSales",
                params: [
                  { label: "Customer", value: "XY" },
                  { label: "Timespan", value: "01.01.2025 – 31.03.2025" }
                ],
                replyText: "150.000",
                wrapperClassName: "si-llm-tools__msg--step-2",
                callClassName: "si-llm-tools__msg--step-2",
                replyClassName: "si-llm-tools__msg--step-3"
              },
              {
                id: "assistant-a",
                role: "assistant",
                text: "The revenue for Customer XY was 150,000 Euro in Q1.",
                className: "si-llm-tools__msg--step-4"
              }
            ]}
          />
        </div>
      </ContentLayout>
    </Slide>
  );
}
