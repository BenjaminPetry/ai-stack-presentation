import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageSectionTitleLayout } from "@benjaminpetry/ai-slides-template-netlight";
import whatElseBg from "../../assets/what-else-could-be-done.png";

export const slideIntent: SlideIntent = {
  id: "SI-what-else-could-be-done",
  purpose: "Reflective close to the coding agents section — opens discussion about what participants could build beyond the two tasks, and surfaces the idea that agents can participate in expanding their own infrastructure.",
  notes: "Examples to discuss:\n**Connect Jira**: a skill that fetches open tickets assigned to a contact and adds them to the meeting briefing\n**Auto-send emails**: a command that drafts and sends a follow-up after a meeting is processed\n**Agent-grown capabilities**: the weather skill is an example — the agent built a reusable tool because we asked it to. What happens when it starts recognising patterns and proposing new tools itself?\nThe key idea: once the infrastructure is in place (CLAUDE.md, skills, commands), the agent can participate in expanding it. The boundary between \"human builds tools for agent\" and \"agent builds tools for itself\" is already blurring.",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function WhatElseCouldBeDoneSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} settings={slideSettings}>
      <ImageSectionTitleLayout
        title="What Else Could Your Agent Build?"
        imageSrc={whatElseBg}
      />
    </Slide>
  );
}
