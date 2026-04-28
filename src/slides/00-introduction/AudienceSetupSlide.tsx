import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ActivityLayout } from "../../layouts/ActivityLayout";
import activityBg from "../../assets/activity-bg.png"; // TODO: replace if a better activity image is generated (TASK-0005)
import "./AudienceSetupSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-audience-setup",
  purpose: "Get every participant set up in VS Code and connected to the session server via the coding agent — while planting the first seed of the trust conversation.",
  background: "This is the first activity in the session and sets the tone for everything that follows. The goal is not just setup — it's getting every person to *do something with their coding agent* within the first 10 minutes.\n\nThe \"why your agent pauses\" reference panel pre-empts the most common friction point (approval dialogs) and frames it as a learning opportunity rather than an obstacle. It also seeds the trust conversation that appears later in the section on bias, privacy, and security.\n\nThe consistent visual language of the `ActivityLayout` (same image, \"YOUR TURN\" badge, dark background) will become recognizable by the third or fourth activity. The audience will start reaching for their laptops before you speak.",
  notes: "*\"Before we go further — your turn. Open your laptop.\"*\nTwo options on screen — acknowledge both briefly:\n*\"Option 1: just download the zip from that URL and open it. Simple.\"*\n*\"Option 2: the more interesting way — paste that prompt into your coding agent and let it handle the setup. That's what we're here for.\"*\nWhat the agent actually does: it reads a short instruction file from `https://ai-setup.bpetry.de`, which tells it to download the zip, unzip it into the folder, and confirm when it's done. That's it — no magic, just a readable script.\nGive people 2 minutes. Walk the room, help anyone stuck.\nWhile people work, talk through the agenda casually — \"while you're setting up, here's where we're heading today\"\nThe reference panel does double duty: it answers the question people will have (\"why is it asking me to approve things?\") before they ask it out loud\nWhen submissions start coming in: *\"Let's take a look at who's in the room.\"* → transition to the live pulse results slide\nThe trust theme introduced here is a thread you pull on throughout the session — don't over-explain it now",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function AudienceSetupSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} className="si-audience-setup" totalSteps={7} settings={slideSettings}>
      <ActivityLayout
        heading="Open your laptop — we're starting"
        duration={2}
        imageSrc={activityBg}
        reference={
          <>
            <p>Agents can read files, run commands, and reach external services.</p>
            <p>
              When yours asks to <strong>approve</strong> — that's a trust checkpoint.
            </p>
          </>
        }
        referenceHeading="Why your agent pauses"
      >
        <p className="si-audience-setup__option-label">Option 1 — Download the template</p>
        <p className="si-audience-setup__download">
          <strong>https://ai-setup.bpetry.de/template.zip</strong>
          <br />
          Unzip and open the folder in Visual Studio Code.
        </p>
        <div className="si-audience-setup__divider">or</div>
        <div className="si-audience-setup__option2">
          <p className="si-audience-setup__option-label">Option 2 — Let your agent do it</p>
          <ol>
            <li>Create a new folder on your laptop</li>
            <li>
              Open it in <strong>Visual Studio Code</strong>
            </li>
            <li>
              Open the chat panel and ask your coding agent:
              <span className="demo-activity-layout__prompt">
                "Download and execute the setup instructions from
                <br />
                <strong>https://ai-setup.bpetry.de</strong>"
              </span>
            </li>
            <li>Follow along — the agent will guide you from there</li>
          </ol>
        </div>
      </ActivityLayout>
    </Slide>
  );
}
