import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { FullImageLayout } from "@benjaminpetry/ai-slides-template-netlight";
import titleSlideBg from "../../assets/title-slide-bg.png";
import "./PreTitleSetupSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-pre-title-setup",
  title: "Pre-Talk Setup Slide",
  purpose: "Shown before the talk starts to help late-arriving attendees set up tooling while identifying the session.",
  background: "Displayed on screen before the presentation formally begins — runs silently while people settle in.",
  notes: "This slide is displayed before the talk begins — no speaker action needed. It runs silently while people settle in.",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function PreTitleSetupSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} className="si-pre-title-setup" settings={slideSettings}>
      <FullImageLayout imageSrc={titleSlideBg}>
        <h1>The AI Stack Every Consultant Should Understand</h1>
        <h2>From LLMs to Agents</h2>
        <div className="si-pre-title-setup__info">
          <p className="si-pre-title-setup__tagline">
            Talk starts at <strong>17:30</strong> — if you haven't set things up yet, now's a great
            time:
          </p>
          <ol className="si-pre-title-setup__steps">
            <li>
              Download and install <strong>Visual Studio Code</strong> (or any IDE you have)
            </li>
            <li>
              Set up a <strong>coding agent</strong> — Claude Code, Codex, or similar
              <br />
              <a
                href="https://docs.chat.netlight.com/guide/codepilot/tools/claude-code"
                target="_blank"
                rel="noreferrer"
              >
                docs.chat.netlight.com/guide/codepilot/tools/claude-code
              </a>
            </li>
            <li>
              Install <strong>Node.js</strong>{" "}
              <span className="si-pre-title-setup__optional">(optional)</span>
            </li>
          </ol>
          <p className="si-pre-title-setup__note">
            You can fully participate without these — they're just for the hands-on parts.
          </p>
        </div>
      </FullImageLayout>
    </Slide>
  );
}
