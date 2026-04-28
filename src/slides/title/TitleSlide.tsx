import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { FullImageLayout } from "@benjaminpetry/ai-slides-template-netlight";
import titleSlideBg from "../../assets/title-slide-bg.png";
import "./TitleSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-title-slide",
  purpose: "Pre-talk atmospheric backdrop that sparks curiosity about the AI stack; doubles as the launch pad for the opening demo.",
  background: "Demo-first structure is intentional — the audience doesn't know yet who you are or what this session covers. The demo answers the three questions they need answered before they'll pay attention: _Is this real? Is it relevant? Should I be here?_\n\nThe atelier image carries the metaphor without explanation. You stand in front of it and immediately prove it.\n\nThe transcript import + Jira extension is better saved for Section 6 where the audience builds it themselves. Only include it in the opening if you have time and the retrieval demo alone feels thin — it rarely will.",
  notes: "Slide visible while people arrive — not presenting yet\nWhen ready: _\"Welcome to my generative AI atelier. Let me show you something I built.\"_\nSwitch to terminal immediately\nTell agent: \"I'm meeting Marcus Weber in five minutes\"\nAgent returns: last conversation context, current weather (MCP), private notes about Paul\n_(Optional if time)_ Say: \"Now the meeting is over.\" Import transcript → agent shows saved context, summary, action items → optionally push to Jira\nAfter demo: switch back to slides → speaker intro",
  type: "title",
};

export const slideSettings: SlideSettings = {};


export function TitleSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} className="si-title-slide" totalSteps={1} settings={slideSettings}>
      <FullImageLayout imageSrc={titleSlideBg}>
        <h1>The AI Stack Every Consultant Should Understand</h1>
        <h2>From LLMs to Agents</h2>
        <h3>Benjamin Petry, Netlight Consulting</h3>
      </FullImageLayout>
    </Slide>
  );
}
