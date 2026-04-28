import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import demoRepoIntro from "../../assets/demo-repo-intro.png";
import { PatternInfoCard } from "../../components/PatternInfoCard";
import "./DemoRepoIntroSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-demo-repo-intro",
  title: "Your Toolkit",
  purpose: "Introduce the demo repository participants just received and give them a moment to orient before the first task begins.",
  background: "Shown immediately before the first hands-on task; sets expectations for what is already built vs. what participants will build.",
  notes: "Point out that the transcript import problem is already solved — the `process-transcript` command handles it. The audience's job today is to build the *missing* skills: meeting-prep and get-weather.\nLet participants ask questions about the repo structure before moving on to Task 1.",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function DemoRepoIntroSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={1} settings={slideSettings}>
      <ImageContentLayout
        heading="Your Toolkit"
        imageSrc={demoRepoIntro}
        imageAlt="A well-prepared craftsperson's workbench — tools ready"
        imagePosition="right"
        imageFocusXPercent={100}
      >
        <div className="si-demo-repo-intro">
          <PatternInfoCard heading="Folder Structure">
            <ul className="si-demo-repo-intro__folder-list">
              <li>inbox/</li>
              <li>contacts/</li>
              <li>meetings/</li>
              <li>tasks/</li>
            </ul>
          </PatternInfoCard>
          <div className="si-demo-repo-intro__already-built">
            <PatternInfoCard heading="Already Built">
              <ul className="si-demo-repo-intro__commands">
                <li>CLAUDE.md — rules pre-configured</li>
                <li>/process-transcript — imports meeting notes</li>
                <li>clean-vtt — clean up a transcript</li>
              </ul>
            </PatternInfoCard>
          </div>
        </div>
      </ImageContentLayout>
    </Slide>
  );
}
