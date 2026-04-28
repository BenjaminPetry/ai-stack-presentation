import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import { ChatDisplay, SystemPromptBox } from "@benjaminpetry/ai-slides-widgets";
import chatInteractionPhoto from "../../assets/chat-interaction-photo.png";
import "./ChatInteractionSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-chat-interaction",
  purpose: "Introduce Chat as the first and most familiar AI interaction pattern, grounded in a concrete consulting example",
  background: "First content slide of the Chat/Workflow/Agents sub-sequence within the Interaction Patterns section. Sets the baseline: chat is familiar, but framing it as a designed interaction (not just typing into a box) primes the audience for the progression to workflows and agents. Image placeholder until TASK-0019 is fulfilled.",
  notes: "\"Let's start with the one everyone knows: chat.\"\n\"Chat is a stateless, turn-based dialogue. You send a message, the model responds.\"\n\"But what makes it work well is this — \" (point to system prompt) \"— the system prompt. It defines who the model is and how it should behave.\"\n\"Click to reveal: user asks a consulting question. Click again: the model responds with something actually useful — because the system prompt shaped it.\"\n\"The same model, with a different system prompt, would give a completely different answer.\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


const MESSAGES = [
  {
    id: "u1",
    role: "user" as const,
    text: "What should I consider when approaching a new client in a transformation project?",
    className: "si-chat-interaction__msg--step-1",
  },
  {
    id: "a1",
    role: "assistant" as const,
    text: "Focus on understanding their current state before proposing solutions. Start by mapping the pain points, stakeholders, and constraints — the right solution follows from that.",
    className: "si-chat-interaction__msg--step-2",
  },
];

export function ChatInteractionSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={2} settings={slideSettings}>
      <ImageContentLayout
        heading="Chat Interaction"
        imageSrc={chatInteractionPhoto}
        imageAlt="A structured dialogue — intentional, crafted communication"
        imagePosition="left"
      >
        <div className="si-chat-interaction">
          <SystemPromptBox
            text="You are a helpful assistant for Netlight consultants. Answer concisely and practically."
            className="si-chat-interaction__system-prompt"
          />
          <ChatDisplay messages={MESSAGES} className="si-chat-interaction__chat" />
        </div>
      </ImageContentLayout>
    </Slide>
  );
}
