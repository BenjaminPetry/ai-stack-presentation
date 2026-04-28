import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import sensitiveDataBg from "../../assets/sensitive-data-bg.png";
import "./SensitiveDataSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-sensitive-data",
  purpose: "Make the privacy risk concrete — what goes into the context window may leave the organisation, and not all tools handle data the same way.",
  background: "This slide is practical and actionable. It doesn't lecture on GDPR — it gives the audience a concrete rule they can apply tomorrow. The image should reinforce a sense of careful handling or confidentiality. Image placeholder — import when available.",
  notes: "\"Every time you write a prompt, you're sending data somewhere. The question is: where does it go?\"\n\"Tools handle data very differently — some train on your inputs, some store them, some guarantee isolation.\"\n\"The safe default at Netlight is to use Netlight Chat — it's configured for data compliance.\"\n\"And if you're ever unsure whether information belongs in a prompt: use placeholders instead of real names, company names, or client data.\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function SensitiveDataSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={5} settings={slideSettings}>
      <ImageContentLayout
        heading="Sensitive Data"
        imageSrc={sensitiveDataBg}
        imageAlt="Sensitive data concept"
        imagePosition="left"
      >
        <ul className="si-sensitive-data__list">
          <li className="si-sensitive-data__item--1">
            Be careful with <span className="si-sensitive-data__accent">sensitive data</span>!
          </li>
          <li className="si-sensitive-data__item--2">
            Tools have different ways dealing with data.
          </li>
          <li className="si-sensitive-data__item--3">
            Use <span className="si-sensitive-data__accent">Netlight Chat</span> instead of ChatGPT
          </li>
          <li className="si-sensitive-data__item--4">
            If possible, do not use information directly related to{" "}
            <span className="si-sensitive-data__accent">people, Netlight or the client</span>
          </li>
          <li className="si-sensitive-data__item--5">
            Work with <span className="si-sensitive-data__accent">placeholders</span> instead:{" "}
            CLIENT_NAME, [company_name]
          </li>
        </ul>
      </ImageContentLayout>
    </Slide>
  );
}
