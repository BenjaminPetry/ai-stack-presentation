import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { BrandBox, ContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import { Wrench } from "lucide-react";
import "./LlmToolsLearningSlide.scss";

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
  { id: "n-12", cx: 82, cy: 78, tuned: true },
] as const;

const CONNECTIONS = [
  { id: "c-1",  x1: 16, y1: 22, x2: 38, y2: 22 },
  { id: "c-2",  x1: 16, y1: 22, x2: 38, y2: 50 },
  { id: "c-3",  x1: 16, y1: 50, x2: 38, y2: 22 },
  { id: "c-4",  x1: 16, y1: 50, x2: 38, y2: 50 },
  { id: "c-5",  x1: 16, y1: 50, x2: 38, y2: 78 },
  { id: "c-6",  x1: 16, y1: 78, x2: 38, y2: 50 },
  { id: "c-7",  x1: 16, y1: 78, x2: 38, y2: 78 },
  { id: "c-8",  x1: 38, y1: 22, x2: 60, y2: 22 },
  { id: "c-9",  x1: 38, y1: 22, x2: 60, y2: 50 },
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
  { id: "c-21", x1: 60, y1: 78, x2: 82, y2: 78 },
] as const;

// zigzag offsets: left, right, left, right
const ZIGZAG = ["left", "right", "left", "right"] as const;

export const slideIntent: SlideIntent = {
  id: "SI-llm-tools-learning",
  title: "How the Model Learns to Use Tools",
  purpose: "Explain that tool use is a learned capability — the base model develops pattern recognition through self-supervised pre-training, then tool calling is refined via fine-tuning on tool-use examples.",
  background: "Follows the tool-call loop demonstration; gives the mechanism behind why models can call tools at all.",
  notes: "The left columns are the foundation model — general knowledge from pre-training.\nThe highlighted right column is fine-tuned specifically on tool-use examples.\nFine-tuning is cheap relative to pre-training — this is why tool use can be added after the fact.",
  type: "content",
};

export const slideSettings: SlideSettings = {};

export function LlmToolsLearningSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={2} settings={slideSettings}>
      <ContentLayout heading="How the Model Learns to Use Tools">
        <BrandBox color="orange" shade="light" border shadow className="si-tools-learning__canvas">

          <div className="si-tools-learning__top">
            <div className="si-tools-learning__label si-tools-learning__label--foundation">
              <h2>Self-Supervised Learning</h2>
              <p>foundation model</p>
            </div>
            <div className="si-tools-learning__label si-tools-learning__label--tuning">
              <h2>Fine-Tuning</h2>
              <p>tool-use examples tune the last layers</p>
            </div>
          </div>

          <div className="si-tools-learning__stage">
            <div className="si-tools-learning__network-wrap" aria-hidden="true">
              <svg className="si-tools-learning__network" viewBox="0 0 100 100">
                {CONNECTIONS.map((c) => (
                  <line
                    key={c.id}
                    className="si-tools-learning__connection"
                    x1={c.x1} y1={c.y1}
                    x2={c.x2} y2={c.y2}
                  />
                ))}
                {NODES.map((n, index) => (
                  <circle
                    key={n.id}
                    className="si-tools-learning__node"
                    data-tuned={n.tuned ? "true" : "false"}
                    style={{ ["--node-index" as string]: index }}
                    cx={n.cx} cy={n.cy}
                    r="4.2"
                  />
                ))}
              </svg>
            </div>

            <div className="si-tools-learning__tools">
              {ZIGZAG.map((side, i) => (
                <Wrench
                  key={i}
                  className={`si-tools-learning__tool-icon si-tools-learning__tool-icon--${side}`}
                />
              ))}
            </div>
          </div>

        </BrandBox>
      </ContentLayout>
    </Slide>
  );
}
