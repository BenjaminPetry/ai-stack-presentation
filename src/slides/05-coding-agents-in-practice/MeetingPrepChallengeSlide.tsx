import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ActivityLayout } from "../../layouts/ActivityLayout";
import activityBg from "../../assets/activity-bg.png";
import "./MeetingPrepChallengeSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-meeting-prep-challenge",
  purpose: "Give participants a concrete task: write a meeting prep prompt that gathers context from the repo.",
  background: "First hands-on task. Participants experience firsthand how powerful — and fragile — a plain prompt can be when operating on local files. The \"fragile\" experience sets up the optimization slide that follows. The reference panel provides just enough scaffolding without giving the answer away.",
  notes: "\"Open your demo repo. You have five minutes.\"\nThe task is intentionally open-ended — let them figure out what to ask and how to structure the prompt.\nWalk the room. Common patterns to watch for: asking for all four pieces of info, vs just one or two.\nAfter 5 min, ask: \"Did it work? What did it find? What did it miss?\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function MeetingPrepChallengeSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={9} settings={slideSettings}>
      <ActivityLayout
        heading="Task 1: Meeting Briefing"
        duration={7}
        imageSrc={activityBg}
        reference={
          <>
            <p>
              <strong>Rule</strong> — <code>CLAUDE.md</code>
              <br />
              Always loaded. Use for conventions and constraints that apply to every interaction.
              Never invoked explicitly.
            </p>
            <p>
              <strong>Skill</strong> — <code>.claude/skills/</code>
              <br />
              Reusable capability, invoked by name. Use for focused tasks you want to call
              repeatedly or compose into commands.
            </p>
            <p>
              <strong>Command</strong> — <code>.claude/commands/</code>
              <br />
              Multi-step workflow, invoked explicitly. Use when a task requires a defined sequence
              of skills and reasoning steps.
            </p>
          </>
        }
        referenceHeading="Rule, Skill, or Command?"
      >
        <p>
          <strong>Goal:</strong> Given a person's name, instantly know:
        </p>
        <ol>
          <li>Who are they and what do they do?</li>
          <li>What did we last talk about?</li>
          <li>What tasks are still open?</li>
          <li>What's a good opener?</li>
        </ol>
        <span className="demo-activity-layout__prompt">
          Decide: skill, rule, or command? Then tell your coding agent to build it.
        </span>
      </ActivityLayout>
    </Slide>
  );
}
