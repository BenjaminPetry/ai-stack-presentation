import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageSectionTitleLayout } from "@benjaminpetry/ai-slides-template-netlight";
import sectionBg from "../../assets/coding-agents-in-practice-section-bg.png";

export const slideIntent: SlideIntent = {
  id: "SI-coding-agents-in-practice-title",
  purpose: "Mark the transition from conceptual to hands-on — the audience now applies context engineering directly.",
  background: "Section title for \"Coding Agents in Practice\". Placed directly after Context Engineering. Sets up two tasks (meeting prep and get-weather) that apply rules, skills, and commands in a real repo context.\n\nImage: TASK-0032 (to be generated and imported as coding-agents-in-practice-section-bg.png).",
  notes: "\"You now know the levers. Let's use them.\"\nSignal the mode shift: this is the hands-on part of the session.\nParticipants should have the demo repo open (or will open it now).",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function CodingAgentsInPracticeTitleSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} settings={slideSettings}>
      <ImageSectionTitleLayout
        title="Coding Agents in Practice"
        imageSrc={sectionBg}
      />
    </Slide>
  );
}
