import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { BrandBox, ContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import { ChatDisplay, LlmMiniChat, SystemPromptBox } from "@benjaminpetry/ai-slides-widgets";
import "./ContextAndSystemPromptSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-context-and-system-prompt",
  purpose: "Introduce the context window concept and show how a system prompt shapes model behaviour, using a live demo to let the audience experience it directly.",
  background: "This slide turns the abstract chat-generation story into the concrete request-payload mental model that people need before moving into tools, agents, and the broader AI stack. The live demo is the anchor: it makes the system prompt tangible and memorable.",
  notes: "1. **Initial state — the chat we just saw**\nThe conversation we just built — \"How are you?\" and \"I am fine.\" — is exactly what was sent to the model on every token prediction step. Everything the model sees at once is called the **context window**.\n2. **Step 1 — system prompt appears**\nWhat you often do not see in a chat interface is that at the very top of the context window sits a **system prompt**. It is written by whoever builds the product, not by the user. It can define the model's behaviour, tone, persona, constraints — anything. For example: \"You are a helpful assistant.\"\n3. **Step 2 — live demo**\nHere we have a live demo. The system prompt and the user message are editable. Try changing the system prompt — for example make the model respond only in bullet points, or pretend it is a pirate — and you will see immediately how the same user question gets a very different answer. That is the power of the system prompt.",
  type: "content",
};

export const slideSettings: SlideSettings = {};


const CHAT_MESSAGES = [
  { role: "user" as const, text: "How are you?" },
  { role: "assistant" as const, text: "I am fine." }
];

const SYSTEM_PROMPT = "You are a helpful assistant.";

export function ContextAndSystemPromptSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={2} settings={slideSettings}>
      <ContentLayout heading="Context and System Prompt">
        <div className="si-context-system">

          {/* Context window box — always visible */}
          <BrandBox
            border
            className="si-context-system__window"
          >
            <span className="si-context-system__window-label">Context window</span>

            {/* System prompt — appears at step 1 */}
            <div className="si-context-system__system-prompt">
              <SystemPromptBox text={SYSTEM_PROMPT} />
            </div>

            <ChatDisplay
              className="si-context-system__chat"
              messages={CHAT_MESSAGES.map((m, i) => ({ ...m, id: `ctx-${String(i)}` }))}
            />
          </BrandBox>

          {/* Live demo — appears at step 2 */}
          <div className="si-context-system__demo">
            <LlmMiniChat
              showSystemPrompt
              initialSystemPrompt={SYSTEM_PROMPT}
              initialInput="Who are you?"
              storageKey="context-and-system-prompt"
            />
          </div>

        </div>
      </ContentLayout>
    </Slide>
  );
}
