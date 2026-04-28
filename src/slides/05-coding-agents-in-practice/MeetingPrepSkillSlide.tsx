import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import activityBg from "../../assets/activity-bg.png";
import "./MeetingPrepSkillSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-meeting-prep-skill",
  purpose: "Show the complete meeting-prep skill — five deterministic steps that replace the fragile plain prompt.",
  background: "Payoff slide for Task 1. The five-step structure mirrors the DeterministicScriptsSlide concept: deterministic retrieval + LLM synthesis. The `/get-weather` call in step 4 demonstrates skill composability — this same pattern is what Task 2 will produce.",
  notes: "Walk through each step. Steps 1–3 are Python scripts — exact file lookups, no hallucination.\nStep 4 calls another skill (`get-weather`) — this is composability in practice.\nStep 5 is the LLM's job: synthesise the retrieved data into a readable briefing.\n\"The scripts do the searching. The agent does the thinking. Each layer does what it's good at.\"\nDemo optional: run `/meeting-prep Sarah Chen` live and show the output.",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function MeetingPrepSkillSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={5} settings={slideSettings}>
      <ImageContentLayout
        heading="Task 1: Optimized"
        imageSrc={activityBg}
        imageAlt="Activity background"
        imagePosition="left"
      >
        <div className="si-meeting-prep-skill">
          <div className="si-meeting-prep-skill__header">
            <p className="si-meeting-prep-skill__title">
              Use{" "}
              <span className="si-meeting-prep-skill__accent">Scripts</span> for
              deterministic retrieval
            </p>
            <p className="si-meeting-prep-skill__subtitle">
              e.g. add them to a skill's <code>scripts/</code> folder
            </p>
          </div>

          <ol className="si-meeting-prep-skill__list">
            <li className="si-meeting-prep-skill__item si-meeting-prep-skill__item--1">
              <code>get_contact.py "CONTACT"</code>
              <span className="si-meeting-prep-skill__arrow">→</span>
              find contact file
            </li>
            <li className="si-meeting-prep-skill__item si-meeting-prep-skill__item--2">
              <code>get_meetings.py "CONTACT"</code>
              <span className="si-meeting-prep-skill__arrow">→</span>
              get meetings with the contact
            </li>
            <li className="si-meeting-prep-skill__item si-meeting-prep-skill__item--3">
              <code>get_tasks.py "LIST_OF_MEETINGS"</code>
              <span className="si-meeting-prep-skill__arrow">→</span>
              get tasks from those meetings
            </li>
          </ol>

          <div className="si-meeting-prep-skill__or-section">
            <div className="si-meeting-prep-skill__divider">OR</div>
            <p className="si-meeting-prep-skill__or-item">
              <code>get_info.py "CONTACT"</code>
              <span className="si-meeting-prep-skill__arrow">→</span>
              returns paths to contact, meetings &amp; related tasks
            </p>
          </div>
        </div>
      </ImageContentLayout>
    </Slide>
  );
}
