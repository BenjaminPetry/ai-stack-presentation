import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ContentLayout, LabeledNode } from "@benjaminpetry/ai-slides-template-netlight";
import { Monitor, Wrench } from "lucide-react";
import { LlmApplicationDiagram } from "../../components/LlmApplicationDiagram";
import { ChatDisplay } from "@benjaminpetry/ai-slides-widgets";
import "./LlmInApplicationSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-llm-in-application",
  title: "Chat GenAI Applications",
  purpose: "Correct the common misconception that the chat UI is the AI model — show that the LLM lives inside an application layer that also provides a UI and access to tools.",
  background: "Comes early in the AI stack section; sets up the mental model for everything that follows.",
  notes: "Ask first: 'What do you think of when I say ChatGPT?' Most picture the chat window.\nThe chat window is just the user interface — the model lives deeper inside.\nThe application also connects to tools (APIs, databases, code runners) that extend what the model can do.",
  type: "content",
};

export const slideSettings: SlideSettings = {};


const CHAT_MESSAGES = [
  { id: "q", role: "user" as const, text: "What is the capital of France?" },
  { id: "a", role: "assistant" as const, text: "The capital of France is Paris." }
];

export function LlmInApplicationSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={4} settings={slideSettings}>
      <ContentLayout heading="Chat GenAI Applications">
        <div className="si-llm-in-app">
          <LlmApplicationDiagram
            className="si-llm-in-app__diagram"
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
              <LabeledNode
                icon={Wrench}
                label="Tools"
                color="orange"
                shade="normal"
                border
                bold
                iconSize="4cqw"
              />
            }
            chatSlot={<ChatDisplay className="demo-chat-display--solid" messages={CHAT_MESSAGES} />}
          />
        </div>
      </ContentLayout>
    </Slide>
  );
}
