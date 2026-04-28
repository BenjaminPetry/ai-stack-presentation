import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { BrandBox, ContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import { ChatDisplay } from "@benjaminpetry/ai-slides-widgets";
import "./TrainingAndFineTuningSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-training-and-fine-tuning",
  purpose: "Show the difference between expensive self-supervised pretraining and the smaller fine-tuning step that teaches chat-like behavior.",
  background: "This slide replaces the earlier strengths/limits framing. It keeps the section moving from next-token generation toward training and then into later topics like reasoning models and the AI stack.",
  notes: "On the left: the expensive part, where the foundation model is created.\nLarge companies usually do this stage because it needs huge amounts of data and compute.\nOn the right: fine-tuning with many chat-style examples.\nThe important simplification is that this later stage adjusts the model toward conversation behavior, especially in the later layers.",
  type: "content",
};

export const slideSettings: SlideSettings = {};


const NODES = [
  { id: "n-1", cx: 16, cy: 22, tuned: false },
  { id: "n-2", cx: 16, cy: 50, tuned: false },
  { id: "n-3", cx: 16, cy: 78, tuned: false },
  { id: "n-4", cx: 38, cy: 22, tuned: false },
  { id: "n-5", cx: 38, cy: 50, tuned: false },
  { id: "n-6", cx: 38, cy: 78, tuned: false },
  { id: "n-7", cx: 60, cy: 22, tuned: false },
  { id: "n-8", cx: 60, cy: 50, tuned: false },
  { id: "n-9", cx: 60, cy: 78, tuned: false },
  { id: "n-10", cx: 82, cy: 22, tuned: true },
  { id: "n-11", cx: 82, cy: 50, tuned: true },
  { id: "n-12", cx: 82, cy: 78, tuned: true }
] as const;

const CONNECTIONS = [
  { id: "c-1", x1: 16, y1: 22, x2: 38, y2: 22 },
  { id: "c-2", x1: 16, y1: 22, x2: 38, y2: 50 },
  { id: "c-3", x1: 16, y1: 50, x2: 38, y2: 22 },
  { id: "c-4", x1: 16, y1: 50, x2: 38, y2: 50 },
  { id: "c-5", x1: 16, y1: 50, x2: 38, y2: 78 },
  { id: "c-6", x1: 16, y1: 78, x2: 38, y2: 50 },
  { id: "c-7", x1: 16, y1: 78, x2: 38, y2: 78 },
  { id: "c-8", x1: 38, y1: 22, x2: 60, y2: 22 },
  { id: "c-9", x1: 38, y1: 22, x2: 60, y2: 50 },
  { id: "c-10", x1: 38, y1: 50, x2: 60, y2: 22 },
  { id: "c-11", x1: 38, y1: 50, x2: 60, y2: 50 },
  { id: "c-12", x1: 38, y1: 50, x2: 60, y2: 78 },
  { id: "c-13", x1: 38, y1: 78, x2: 60, y2: 50 },
  { id: "c-14", x1: 38, y1: 78, x2: 60, y2: 78 },
  { id: "c-15", x1: 60, y1: 22, x2: 82, y2: 22 },
  { id: "c-16", x1: 60, y1: 22, x2: 82, y2: 50 },
  { id: "c-17", x1: 60, y1: 50, x2: 82, y2: 22 },
  { id: "c-18", x1: 60, y1: 50, x2: 82, y2: 50 },
  { id: "c-19", x1: 60, y1: 50, x2: 82, y2: 78 },
  { id: "c-20", x1: 60, y1: 78, x2: 82, y2: 50 },
  { id: "c-21", x1: 60, y1: 78, x2: 82, y2: 78 }
] as const;

const MESSAGE_SNIPPETS = [
  { role: "user" as const, text: "Can you help?" },
  { role: "assistant" as const, text: "Of course." },
  { role: "user" as const, text: "Summarize this." },
  { role: "assistant" as const, text: "Here is a draft." }
] as const;

export function TrainingAndFineTuningSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={4} settings={slideSettings}>
      <ContentLayout heading="How the Model Learns to Chat">
        <BrandBox color="orange" shade="light" border shadow className="si-training__canvas">
          <div className="si-training__top">
            <div className="si-training__label si-training__label--foundation">
              <h2>Self-Supervised Learning</h2>
              <p>foundation model</p>
            </div>

            <div className="si-training__label si-training__label--tuning">
              <h2>Fine-Tuning</h2>
              <p>chat examples tune the last layers</p>
            </div>
          </div>

          <div className="si-training__stage">
            <div className="si-training__network-wrap" aria-hidden="true">
              <svg className="si-training__network" viewBox="0 0 100 100">
                {CONNECTIONS.map((connection, index) => (
                  <line
                    key={connection.id}
                    className="si-training__connection"
                    style={{ ["--connection-index" as string]: index }}
                    x1={connection.x1}
                    y1={connection.y1}
                    x2={connection.x2}
                    y2={connection.y2}
                  />
                ))}

                {NODES.map((node, index) => (
                  <circle
                    key={node.id}
                    className="si-training__node"
                    data-tuned={node.tuned ? "true" : "false"}
                    style={{ ["--node-index" as string]: index }}
                    cx={node.cx}
                    cy={node.cy}
                    r="4.2"
                  />
                ))}
              </svg>
            </div>

            <ChatDisplay
              className="si-training__messages"
              messages={MESSAGE_SNIPPETS.map((message, index) => ({
                ...message,
                id: `${message.role}-${String(index)}`,
                className: "si-training__message"
              }))}
            />
          </div>
        </BrandBox>
      </ContentLayout>
    </Slide>
  );
}
