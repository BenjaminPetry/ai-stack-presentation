import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import securityBg from "../../assets/security-bg.png";
import "./SecuritySlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-security",
  purpose: "Name the three main security attack vectors — jailbreaking, prompt leaking, and prompt injection — so consultants can recognise and discuss them.",
  background: "Three concrete security concepts, revealed one at a time to give each its moment. Image placeholder — import the security image (unicorn at the fence) when available.",
  notes: "Click 1 — **Jailbreaking**: techniques designed to bypass the model's alignment and safety guidelines. The model is trained to refuse certain requests — jailbreaks try to route around that training.\nClick 2 — **Prompt Leaking**: a determined user can sometimes extract the system prompt through clever questioning. If your system prompt contains business logic or confidential instructions, that is a real risk.\nClick 3 — **Prompt Injection**: malicious content in a document, email, or web page that an agent reads can redirect the agent's behaviour mid-task. The agent follows the injected instruction as if it came from the user.\n\"These aren't theoretical. They're documented, reproducible, and happening now. The practical rule: treat an agent's action surface the same way you'd treat any tool you connect to client systems.\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function SecuritySlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={3} settings={slideSettings}>
      <ImageContentLayout
        heading="Security"
        imageSrc={securityBg}
        imageAlt="Security — unicorn at the fence"
        imagePosition="right"
      >
        <ul className="si-security__list">
          <li className="si-security__item si-security__item--1">
            Jailbreaking (bypass alignment)
          </li>
          <li className="si-security__item si-security__item--2">
            Prompt Leaking
          </li>
          <li className="si-security__item si-security__item--3">
            Prompt Injection
          </li>
        </ul>
      </ImageContentLayout>
    </Slide>
  );
}
