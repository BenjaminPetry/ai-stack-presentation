import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ContentLayout, LabeledNode } from "@benjaminpetry/ai-slides-template-netlight";
import { Brain } from "lucide-react";
import { ChatDisplay, PredictionTable } from "@benjaminpetry/ai-slides-widgets";
import "./ChatMessageCreationSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-chat-message-creation",
  purpose:
    "Show step by step that a chat response is generated token by token, with the full context re-fed into the model each time, bridging into the context window concept.",
  background:
    "This slide bridges from token prediction into the chat abstraction people actually use. It shows that the familiar chat interface is still driven by repeated next-token selection, and sets up the context window concept naturally.",
  notes:
    '1. **User message + first prediction**\nAssume the user sends "How are you?". That message goes into the language model as input. The model runs its probability table and decides the first token is "I".\n2. **Context grows with each token**\nNow both messages — "How are you?" and "I" — are given back to the large language model together. Based on those two messages it predicts the next most likely token: "am". So "am" is appended.\n3. **Loop continues**\nThe full context so far — user message plus the growing assistant reply — is fed in again. The model might decide "I am going", so "going" (or "fine" after sampling) is added.\n4. **Closing the response**\nThis repeats until the model produces the end token that signals it is done. Each step the context window gets a little longer. **That is how a chat response is created — not in one shot, but token by token, always re-reading the entire conversation so far.**\n5. **Transition**\nEverything we have seen on this slide — the user message, the assistant reply, and every intermediate token — was part of what the model was given as input at each step. That entire input is called the **context window**, and the next slide is about exactly that.',
  type: "content",
};

export const slideSettings: SlideSettings = {
  pdfSteps: true,
};

// ── Token probability tables ──────────────────────────────────────────────────
//
// Each entry corresponds to one prediction step. The model samples the
// highlighted row on that step.

const TABLE_STATES = [
  // Step 2 — predicting the 1st token after "How are you?"
  [
    { label: "I", value: "60%" },
    { label: "we", value: "20%" },
    { label: "thank", value: "10%" },
    { label: "robots", value: "0.1%" },
    { label: "animals", value: "0.1%" }
  ],
  // Step 3 — predicting after "I"
  [
    { label: "am", value: "80%" },
    { label: "don't", value: "15%" },
    { label: "can", value: "3%" },
    { label: "robots", value: "0.1%" },
    { label: "animals", value: "0.1%" }
  ],
  // Step 4 — predicting after "I am" (top token is "good", but "fine" is sampled)
  [
    { label: "good", value: "45%" },
    { label: "fine", value: "40%" },
    { label: "doing", value: "8%" },
    { label: "robots", value: "0.1%" },
    { label: "animals", value: "0.1%" }
  ],
  // Step 5 — predicting after "I am fine"
  [
    { label: ".", value: "50%" },
    { label: "!", value: "20%" },
    { label: ",", value: "15%" },
    { label: "robots", value: "0.1%" },
    { label: "animals", value: "0.1%" }
  ],
  // Step 6 — predicting after "I am fine." (end-of-sequence wins)
  [
    { label: "<|end|>", value: "85%" },
    { label: "I", value: "6%" },
    { label: "How", value: "4%" },
    { label: "robots", value: "0.1%" },
    { label: "animals", value: "0.1%" }
  ]
] as const;

// Which row is highlighted (sampled) for each table state.
// State 3 (fine table) samples the second option to show temperature / sampling.
const TABLE_HIGHLIGHTED = [0, 0, 1, 0, 0] as const;

// ── Chat conversation states ──────────────────────────────────────────────────
//
// One overlay state per animation step that changes the chat panel.

const CHAT_STATES = [
  // State 0 (steps 0-2): only the user message
  [{ role: "user" as const, text: "How are you?" }],
  // State 1 (step 3): assistant starts with "I"
  [
    { role: "user" as const, text: "How are you?" },
    { role: "assistant" as const, text: "I …", className: "demo-chat-display__message--draft" }
  ],
  // State 2 (step 4): "am" added
  [
    { role: "user" as const, text: "How are you?" },
    { role: "assistant" as const, text: "I am …", className: "demo-chat-display__message--draft" }
  ],
  // State 3 (step 5): "fine" added (sampled from table state 3)
  [
    { role: "user" as const, text: "How are you?" },
    {
      role: "assistant" as const,
      text: "I am fine",
      className: "demo-chat-display__message--draft"
    }
  ],
  // State 4 (step 6): "." added
  [
    { role: "user" as const, text: "How are you?" },
    {
      role: "assistant" as const,
      text: "I am fine.",
      className: "demo-chat-display__message--draft"
    }
  ],
  // State 5 (step 7): <|end|> sampled → message is complete, no draft border
  [
    { role: "user" as const, text: "How are you?" },
    { role: "assistant" as const, text: "I am fine." }
  ]
] as const;

export function ChatMessageCreationSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={11} settings={slideSettings}>
      <ContentLayout heading="How Chat Messages Are Created">
        <div className="si-chat-creation__layout">
          {/* Chat panel — overlay grid, one state visible at a time */}
          <div className="si-chat-creation__chat-stack">
            {CHAT_STATES.map((messages, index) => (
              <ChatDisplay
                key={`chat-state-${String(index)}`}
                className={`si-chat-creation__chat si-chat-creation__chat--state-${String(index)}`}
                messages={messages.map((message, messageIndex) => ({
                  ...message,
                  id: `${message.role}-${String(index)}-${String(messageIndex)}`
                }))}
              />
            ))}
          </div>

          {/* LLM node — appears at step 1 */}
          <LabeledNode
            icon={Brain}
            label="LLM"
            color="purple"
            shade="normal"
            border
            bold
            orientation="vertical"
            iconSize="3cqw"
            className="si-chat-creation__model"
          />

          {/* Probability table — overlay grid, one state visible at a time */}
          <div className="si-chat-creation__table-stack">
            {TABLE_STATES.map((rows, index) => (
              <PredictionTable
                key={`table-state-${String(index)}`}
                className={`si-chat-creation__table si-chat-creation__table--state-${String(index + 1)}`}
                rows={rows}
                highlightedIndex={TABLE_HIGHLIGHTED[index]}
                ellipsisAfter={2}
                sumValue="100%"
              />
            ))}
          </div>
        </div>
      </ContentLayout>
    </Slide>
  );
}
