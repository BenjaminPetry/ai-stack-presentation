import { Slide, type SlideIntent } from "@benjaminpetry/ai-slides-core";
import { ContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import jailbreaking2 from "../../assets/Jailbreaking2.png";
import "./JailbreakingSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-jailbreaking-2",
  title: "Jailbreaking (2)",
  purpose: "Second jailbreaking example — a different technique for the same goal, showing that no single defense is complete.",
  background: "Continues the jailbreaking sequence; reinforces that multiple attack vectors exist.",
  notes: "Different technique from slide 1 — notice the approach here vs. the previous one.\nThe variety of techniques is the point: defenders must anticipate many angles.",
  type: "content",
};

export function JailbreakingSlide2() {
  return (
    <Slide intentId={slideIntent.id} notes={slideIntent.notes}>
      <ContentLayout heading="Jailbreaking">
        <img
          src={jailbreaking2}
          alt="Jailbreaking example 2"
          className="si-jailbreaking__screenshot"
        />
      </ContentLayout>
    </Slide>
  );
}
