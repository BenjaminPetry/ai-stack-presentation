import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { BrandBox, ImageContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import activityBg from "../../assets/activity-bg.png";
import { PatternInfoCard } from "../../components/PatternInfoCard";
import "./MeetingPrepSolutionSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-meeting-prep-solution",
  purpose: "Reveal the plain-prompt solution and immediately surface its limitations to motivate the skill-based approach.",
  background: "Intentionally brief — the point is not to celebrate the solution but to expose its weakness. The muted footer note (\"fragile\") plants the question the next slide answers.",
  notes: "Show the prompt. \"Something like this — clean, readable, works in a fresh repo.\"\n\"But what happens as the repo grows? 50 contacts, 200 tasks, 3 years of meetings?\"\n\"The agent guesses paths. It might search the wrong folder. It might miss half the tasks.\"\nTransition: \"How do we make this robust?\" → next slide.",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function MeetingPrepSolutionSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={3} settings={slideSettings}>
      <ImageContentLayout
        heading="Task 1: Solution"
        imageSrc={activityBg}
        imageAlt="Activity background"
        imagePosition="right"
      >
        <div className="si-meeting-prep-solution">
          <p className="si-meeting-prep-solution__decision">
            A <span className="si-meeting-prep-solution__accent">skill</span> —{" "}
            <code>meeting-prep</code>
            <br />
            <span className="si-meeting-prep-solution__description">
              Reusable, composable, invoked by name.
            </span>
          </p>
          <BrandBox
            color="orange"
            shade="light"
            border
            className="si-meeting-prep-solution__prompt"
          >
            Given a contact name, find their contact file, look up past meetings with them, list
            open tasks resulted from those meetings, and write a one-screen briefing: who they are,
            last conversation topic, open actions, what they care about, and a suggested opener.
          </BrandBox>
          <div className="si-meeting-prep-solution__problem">
            <PatternInfoCard heading="The Problem">
              The agent{" "}
              <span className="si-meeting-prep-solution__accent">
                guesses file paths
              </span>
              , searches inconsistently, and breaks as the repo grows. The
              result varies every session.
            </PatternInfoCard>
          </div>
        </div>
      </ImageContentLayout>
    </Slide>
  );
}
